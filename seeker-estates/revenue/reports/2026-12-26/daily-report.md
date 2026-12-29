# Seeker Estates - Daily revenue report, 2026-12-26 (Saturday, Boxing Day)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-26/kpi_pack.json` and `kpi_summary.md`. Headline last 30: 146 n / £33,150.78 / 34.8% / ADR £227.06 / RevPAR £78.93.
  - **Failing check lines:** paid-vs-price on **P06 (-20%)** and **P20 (-19%)**; **P06 "26% of open nights at the £200 minimum"** (was 43%: the new booking took 7 floor nights); **new: P14 "60 nights differ by more than £2"** (PriceLabs £536 vs Smoobu £565 after Reyhan's minimum-price save, section 2); "not in PriceLabs" on P15-P19. Warnings: P04 paid-vs-price (-8%), P11 paid-vs-price (-7%), P11 booked vs market (24% vs 34%), P13 booked vs market (24% vs 32%).
  - The paid-vs-price lines use today's `booked_price`, which PriceLabs moves daily (channel §9). They are not new leaks or gains.
  - kpi_pack still lists `market.csv`, `comps.csv` and `channel_checks.csv` as "empty": the pack was built before the agents wrote them. ARI, RGI and price percentiles are null.
- All seven sections in `reports/2026-12-26/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-25/daily-report.md` (yesterday; same structure used here), the dashboard action list (26 Dec, before this step: **64 open**), the full id list (**196 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-26 Dec are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 25 -> 26 Dec: **+1 row, -1 row (723)**: the new P06 Booking.com stay 13-21 Jan in, the P12 21-25 Dec 2025 stay out of the 365-day file window (occupancy). No cancellation.
  - `prices.csv` 25 vs 26 Dec on the 27 Dec-23 Feb overlap (pricelabs, market, comp sections). **`prices.csv` today starts 27 Dec**: tonight (26 Dec) comes from the Smoobu live pull (occupancy, channel) or `get_listing_prices` (comp-east for P12).
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (comp-west 2,155 + comp-central 3,461 + comp-east 1,368 rows = 6,984 data rows) and `channel_checks.csv` (55 Airbnb rows, channel).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" and "adults" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date. Its Smoobu block still starts **31 Jan 2027** (modified 23 Dec 16:33:57 Smoobu, unchanged). The reopened 4-30 Jan **sold its first stay (13-21 Jan, Booking.com)**. The reopening stays with you as "confirm or revert" (day 18). No P06 price is proposed.
  - **P14** gets numbers only (special setup), including Reyhan's new £536 minimum (it stays above the policy's £500 reference; whether you want it is yours to confirm).
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). They are identical on 10-24 Jan today (comp-west); row 17 keeps them distinct on every changed night.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** No min 1 or 2 is proposed on any P04 night, including the unsellable 13-14 Jan. **The unsynced copy 1455 still accepts 2-night stays** (channel, comp-east; row 1).
- **`darts_override_24oct`: not re-raised.**
- **Not raised again:** the Booking.com +15% markup and derived plans; the Visibility Booster (asked only where policy does not record it: P06 in January); the 15% weekly / 20% monthly stay discounts (only the gaps beyond them); Booking.com promotion stacking (size only: the P06 stay is sized, not called unexplained); P20 max 4 guests.
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **Reyhan saved 15 listing-level entries on 25 Dec** (pricelabs; 0 group / account entries): **14 at 12:25:30-12:27:55Z from one IP address and 1 at 21:17:40Z from a second: two different IP addresses on one login.** No base, max or sync change.
  - Each goes to you as **"confirm or revert"** under **a-reyhan-2312** (updated, no duplicate id). Where the evidence supports the edit it is recognised as such (EW13 27-28 Dec, P12 soft nights, P06 26 Dec; section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night.
- Live price = PriceLabs `pricelabs_price` in `prices.csv` 26 Dec. It equals Smoobu on every mapped open night checked except **P14 (60 nights at £536 vs £565)** (pricelabs M1).
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Scratch arithmetic: `/tmp/claude-0/s/091863761857/scratchpad/strategy26/ev.py`.
- Bounds: `listings.csv` 26 Dec. Base, max and sync are unchanged on all 23 listings; **min changed only on P14 (565 -> 536)**; PriceLabs recommended base moved only on P04 (200 -> 199).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **One record suggests Smoobu displays UTC+1** (P11 block, 20 Dec: PriceLabs `cancelled_on` 11:18:11Z vs Smoobu 12:18:10).
- **Where it matters today: the P06 Booking.com stay was created 25 Dec 21:18 (Smoobu).** Read as UTC or as UTC+1 (20:18Z), it came after the P06 save push at 12:27:26Z (about 8 h 51 min or 7 h 51 min later), so the 12:26-12:28Z wave was not triggered by it, and the price in force was the £1,606 pushed at 12:27:26Z.
- London is on GMT in December, so "23:00 London" = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-26 Dec are in the container; nothing older.
   - Smoobu: **one availability change: P06 13-20 Jan (the sale).** Min-stay changes on open nights: **EW13 26 Dec 3 -> 2** (Reyhan's 25 Dec save); P12 25 Dec 3 -> 2 and P11 25 Dec 2 -> 1 (after the fact, lapsed); P12 and P14 23 Feb 4 -> 3 (window edge) (occupancy).
   - P20 26 Dec (tonight) is still Blocked in Smoobu (£567, min 1) and PriceLabs (+100% min 1 DSO since 18 Nov): **tonight is the last night it matters** (row 18).
2. **Pickup: +1 booking / +8 n / +£1,030.88 room, no cancellation** (reservations.csv, live Smoobu and PriceLabs `get_pms_reservations` agree): **P06 Booking.com 13-21 Jan, £128.86 / n incl. VAT, made 25 Dec 21:18 (Smoobu), lead 19 days.** Cleaning £129.00 on top; commission £208.78. Scott Ellis / EW13 / EW19 record counts unchanged (4 / 4 / 3): no unmapped sale.
3. **PriceLabs activity log since 25 Dec 07:00Z: 15 listing-level entries, all on Reyhan's login: 14 at 12:25:30-12:27:55Z from one IP address, 1 (P14 minimum price) at 21:17:40Z from a second IP address. Two different IP addresses on one login. 0 group-level and 0 account-level entries** (pricelabs, market, comp-central agree; comp-west and comp-east find 0 / 2 entries on their listings, consistent).
   - Reads leave no log entry; this run made no write.
4. **Push waves since yesterday's pull (pricelabs):**
   - **(a) 25 Dec 07:31:28-07:34:02Z (+ P20 08:02:15Z, SEG 08:17:41Z, Vrbo P13 copy 10:29:34Z): automatic, no save at any level** (first log entry 12:25:30Z). P13 x2, P05, P14, P07, P10, P01, P09 came **24h07m40s-24h07m55s after their 24 Dec push, in the same order**. **EW19, P04 and P08 skipped it.**
   - **(b) 25 Dec 12:26:01-12:28:17Z: a person.** Each push came 21-47 s after Reyhan's last save on that listing. **Not the P06 booking** (made about 9 h later).
   - **(c)** P14 21:17:44Z: a refresh 4 s after the minimum-price save, **not a push**. P02 26 Dec 00:11:44Z, P03 Channex 05:29:02Z, EW19 06:44:22Z, P04 06:45:20Z, P08 06:51:39Z: automatic, no save.
   - **Today's wave (pricelabs, read at about 07:03Z): 06:44:22-07:01:27Z so far, 23h27m24s-23h27m32s after 25 Dec, same order, no save; it pushed listings nobody read today** (P13, P07, P10, P01, P09, P04, P08, EW19). P14 was pushed at 07:00:24Z, so Smoobu should now hold £536 (Smoobu not re-read: NOT CHECKED).
5. **Process.**
   - **Every PriceLabs call today went one per message; no write, sync or refresh was made.** The occupancy analyst used the read-only `get_pms_reservations` only to confirm the new booking (no output copied).
   - **P06 commission, two bases (reconciled once):** occupancy and channel give **18.0% of room plus cleaning (£208.78 / £1,159.88)**; the PriceLabs auditor gives **20.3% of room only (£208.78 / £1,030.88)**. Both are the same £208.78. **This report uses 18.0% of the gross**, the basis the other commission checks use (t-cleaning-commission).
   - **Booking.com live: AWS WAF challenge at 07:01:45Z (channel)**; not retried, not bypassed. Vrbo was refused by the proxy (403, 07:01:49Z). Agoda was not tried. Direct has no URL.
   - `get_listing_neighborhood_market` (bedroom-matched daily bands) was used by market (10 calls), comp-central, comp-east and comp-west, so daily market figures are like-for-like with 25 Dec. No comp was replaced (central 80/80, east 31/31, west 26/26 pages HTTP 200).
6. **Smoobu pagination fault, day 30.** The full pull missed 4 ids; month pulls recovered them; every affected record is outside every window (occupancy).

## 1. Overnight: one Booking.com sale on reopened P06 nights; Reyhan saved 15 more entries; P14's minimum fell to £536

| Change | Detail | View |
|---|---|---|
| Booking | **P06 Booking.com 13-21 Jan (8 n, lead 19), room £1,030.88 = £128.86 / n = 0.642 of the £1,606 Smoobu / PriceLabs price (7 of 8 nights at the £200 floor)**; commission £208.78 = 18.0% of gross; no cancellation | section 7 |
| PriceLabs log | **15 saves by Reyhan, 25 Dec**: P12 25-27 Dec and 10-14 Jan -10%; P11 25 Dec +15% min 1 and 3-14 Jan -10%; P06 25-26 Dec -10%; EW13 25-29 Dec -10% min 2; **P14 minimum 565 -> 536**; two different IP addresses on one login | section 2 |
| Push waves | **07:31-08:17Z job (EW19 / P04 / P08 skipped, about 47 h without a push); 12:26-12:28Z = Reyhan's saves; P14 refresh without a push; today's job at 06:44-07:01Z** | section 4 |
| P04 in PriceLabs | **15-17 Jan now Booked** (refresh 26 Dec 06:45:19Z); next_30 37% -> 40% is that sale | section 9 |
| P06 in PriceLabs | **13-20 Jan still open at £200 / £206** (not registered; last refresh 25 Dec 12:27:25Z) | section 7 |
| 1455 | **still on sale over booked 2-3 Jan and booked 15-17 Jan, same totals as 22-25 Dec** (channel and comp-east agree; day 57) | section 9 |
| Engine, no setting change | **P05 -£277** (29 Dec blocker £2,154 -> £1,979; 4-9 Jan -£154); **P20 -£182** (16-23 Jan -£19 to -£22 a night, OBA -10% on 16 Jan); P04 -£106; P11 -£45; P13 3064856 -£36; P06 -£21; SEG -£14 (NYE +£17); rises EW19 +£65, 3090701 +£21 | section 5 |
| Airbnb | No new Airbnb booking (ledger unchanged); P13 Monthly still 25% on both (sixth day on 3090701); SEG offer still on (card 0.720, day 35); **EW13 3-4 Jan card room £143.28, £6.72 under the £150 floor** | sections 6, 10, Eagle Wharf |

- **Lapsed unsold, 25 Dec (handback-aware): P06 £233 -> £207, P11 £169 -> £204, P14 £565; unmapped EW13 £205 -> £207.** Continuing adds P12 £212 -> £244. Stored price "before -> after" is the 25 Dec pull vs the after-the-fact read (occupancy).
- **Tonight (26 Dec): nothing sold where open** (occupancy, channel, comp-central agree): **P06 £219 (min 2, one night before the 27 Dec check-in: unsellable), P14 £565 (min 4), EW13 £221 (min 2; sells only as 26-28 Dec, 3 n room £714)**; continuing adds **P12 £259 (min 2)**. SEG, P05, P11, EW19, P04, P13 are booked; P20 is blocked.
- **No sale on 25 or 26 Dec at EW13, P12, P11, P06 or P14** (25 Dec lapsed unsold on all five; P11 26 Dec is an older stay made 21 Sep; P06 26 Dec unsellable).
- **`listing_data` occupancy moves are window rolls except the P04 calendar change** (occupancy, pricelabs M8, comp-east agree):
  - window roll: P12 next_7 43% -> 57%, P11 71% -> 86%, P06 57% -> 71%, EW13 29% -> 43%, SEG 71% -> 57%; next_30 EW13 80% -> 83%; small next_30 / next_60 falls on P13, P05, P20;
  - **sale now registered:** P04 next_30 37% -> 40% (the 15-17 Jan sale of 24 Dec, picked up at 06:45:19Z today);
  - **sale not counted:** P06 next_30 stays 27% (13-20 Jan not in PriceLabs; with it next_60 would be 65%, occupancy).
- **Orphans:** 0 orphan nights between bookings in the next 60, mapped or unmapped, either P12 view. **Unsellable arrivals** (run shorter than its min): EW13 28 Dec; SEG 2 Jan; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; P11 30-31 Jan; **new: P06 10, 11 and 12 Jan** (min 4 / 3 / 3 before the 13 Jan arrival, £600 of list price); policy / numbers only: P04 13-14 Jan, P12 27 Dec, P06 26 Dec and 29-30 Jan (row 20).

## 2. Reyhan's 25 Dec saves: the call on each. Yesterday's Top 5: one item applied

**Source:** pricelabs (activity log, C1, C2, H1-H3, H6); channel; market §2; comp-central; comp-east. All under **a-reyhan-2312** (updated).

| Time (25 Dec, Z) | Listing | Saved (was) | Price effect | Evidence | **Call** |
|---|---|---|---|---|---|
| 12:25:30 | **P12** 2699998 + Vrbo copy | 25-27 Dec **-10% min 2** (24-25 Dec -20% min 3) | 25 Dec back from -20% (lapsed unsold); **27 Dec £281 -> £262, a one-night run before the 28 Dec check-in: unsellable** | `handbacks.P12` last night 13 Dec; Mile End 27 Dec 57.3% (-25.0 vs STLY); comp-east 26-28 Dec band n 3: not contradicted | **Conflicts with a standing decision: confirm or revert with the P12 decision (row 2).** Recognised as with the market on the soft nights |
| 12:25:38 | **P12** + Vrbo copy | 10-14 Jan **-5% -> -10% min 2** | **£922 -> £881 (-£41)** | comp-east: 10-13 Jan P33 -> **P17 / -15.1%**, room £175.67 now just under the supported range (176-207); market: Mile End 10-14 Jan -11.1 to -18.9 vs STLY | **Confirm or revert with row 2; if P12 continues, revert to 0% (row 23)** |
| 12:26:01 | **P11** 3064196 + Vrbo copy | 25 Dec **+15% min 1** (-2% min 2) | night passed unsold (after the fact £204, min 1) | the t-gapfill-2012 min 1 plus a raise | **Moot (lapsed)** |
| 12:26:14 | **P11** + Vrbo copy | 3-7 Jan **-8% -> -10%** min 2 | **£747 -> £731 (-£16)**; yesterday's ask was back to -5% | comp-central: 3-8 Jan list £197.93 = kept P25 / -17%; `recommend` fix-listing on every January stay; NL 5 of 5 nights under the 2-BR P25; market: Camden 3-7 Jan -5.8 to -11.8 vs STLY, 3 Jan (darts final) £3.9 under F | **Confirm or revert; recommended: revert to -5% (conflict 2, row 15)** |
| 12:26:21 | **P11** + Vrbo copy | 8-9 Jan **-5% -> -10% min 3** (prior -5% per pricelabs) | £327 -> £318 | same `recommend` (fix-listing) | **Confirm or revert; recommended: revert to -5% (row 15)** |
| 12:26:27 | **P11** + Vrbo copy | 10-14 Jan **-5% -> -10% min 2** | **£744 -> £708 (-£36)** | market: **Masters snooker 10-17 Jan (verified); Camden 10 / 12 / 13 Jan +3.0 / +2.5 / +1.9 vs STLY, 12 Jan compressed, P11 12 Jan £12.3 under F; every night under the 2-BR P25**; comp-central: fix-listing | **Confirm or revert; recommended: revert to -5% (conflict 2, row 15)** |
| 12:27:04 | **P06** 3288517 | 25-26 Dec **-18% -> -10%** min 2 | 26 Dec £304 -> £219, but 27 Dec is booked: **cannot sell at min 2** | policy intentional block; Marylebone 26 Dec 72.6% (-15.3 vs STLY) | **Numbers only; confirm or revert with row 3** (moot after tonight) |
| 12:27:55 | **EW13** 3593000 | 25-29 Dec **-10% min 2** (24-26 Dec -12% min 3; 28 Dec -2% min 2) | **26 Dec min 3 -> 2: yesterday's ask, applied.** 27 / 28 Dec £242 / £296 -> **£223 / £270 (-£45)**; 28 Dec still min 2 | market: N1 27 / 28 Dec -14.8 / -2.5 vs STLY, still £2 / £21 over the 1-BR P75 ("consistent with the market"); comp-central: fix-listing, back to -2% (+£45) | **The min 2 follows the evidence (recognised). The -10% on 27-28 Dec is recognised (conflict 3): hold, no further cut. 28 Dec min 2 -> 1 still to do (row 5)** |
| 21:17:40 | **P14** 3267077 | **Minimum price 565 -> 536** (second IP address) | PriceLabs £536 vs Smoobu £565 on 60 open nights at 06:55Z (£29 a night, £1,740); pushed 07:00:24Z today | special setup (numbers only); PriceLabs refreshed 21:17:44Z without a push | **Special setup: numbers only. Confirm or revert the £536; check that Smoobu now shows £536 (NOT CHECKED)** |

- **Login (for you; no names or addresses needed):** today's 15 entries came from **two different IP addresses on one login** (14 from one, the P14 minimum from a second, nine hours later). Does anyone else use Reyhan's PriceLabs login? (row 7)
- **Net effect of the 25 Dec saves on open nights:** P11 3-14 Jan £1,818 -> £1,757 (-£61); P12 10-14 Jan -£41 and 27 Dec -£19; EW13 27-28 Dec -£45; P14 -£29 a night in PriceLabs on 60 nights.

**Yesterday's Top 5: applied or not** (pricelabs H6; occupancy; channel)

| Yesterday's item | Status 26 Dec | Evidence | Day count |
|---|---|---|---|
| 1. 1455: close 2-4 and 15-18 Jan | **Not done; same totals as 22-25 Dec** | channel §6; comp-east | day 57 |
| 2a. P12 handback decision | **Undecided, day 23; cut again by hand** (10-14 Jan -10%) | section 3 | day 23 |
| 2b. P06 reopening | **Not decided; the reopened nights sold 13-21 Jan** at 0.642 | section 7 | day 18 |
| 2c. Hidden Airbnb layers | **Not changed; no new Airbnb booking** | channel §2 | day 58 |
| 2d. Both P13 Monthly 25% -> 20% | **Not done** (-£234.95 / -£242.30) | channel §5 | sixth day on 3090701 |
| 3a. SEG NYE one call (about £2,798) | **Not applied**; engine moved the run to £2,755 | pricelabs H4 | - |
| 3b. SEG Booking Recency off | **Not applied** (ON, default) | pricelabs H4 | - |
| 3c. SEG offer | **Still on, day 35** (card 0.720) | channel §4 | day 35 |
| 4a. EW13 26 Dec min 2 | **Applied** (12:27:55Z, inside a -10% save) | pricelabs H3; occupancy | done |
| 4b. EW13 28 Dec min 1 | **Not applied** (min 2; one-night run) | pricelabs H3 | fifth day |
| 4c. P11 3-7 Jan back to -5% | **Not applied; cut to -10%** (and 8-14 Jan -10%) | pricelabs H1 | - |
| 4d. P11 30 Jan min 2 / 31 Jan min 1 | **Not applied** (min 3 / 3) | pricelabs H1 | fifth day |
| 4e. P20 26 Dec block | **No change** (blocked tonight, +100% min 1 DSO) | channel §10; comp-west | sixth day off Airbnb |
| 4f. Push-wave trigger | **Not answered**; the 25 Dec job skipped EW19 / P04 / P08 | section 4 | day 39 |
| 5. a-discount-cut | **No cut removed; new or deeper cuts on P11, P12, EW13** | pricelabs H6 | - |
| 5. a-reyhan-2012 (P05 January, P04 February, P13 10-14 Jan) | **Not reverted** (P05 4 Jan reason shows DSO -8%; P04 1-23 Feb min 4; P13 10 Jan £153 both) | pricelabs H6 | sixth day |
| 5. a-reyhan-2112 EW13 February 0% | **Not applied** (8-28 Feb -3% live) | pricelabs H3 | fifth day |
| 5. t-feb-compression-2312 | **Not applied** (P05 17-18 Feb £401 / £402; P13 15-16 Feb £181 / £181 and £176 / £175) | pricelabs H6 | fourth day |

## 3. P12 Mile End: post-handback day 23, cut again by hand (CRITICAL)

**Source:** pricelabs H2; occupancy (P12); comp-east Priority 2; channel §8; market §2.

- **Policy:** last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block. Day 23, undecided. Owner agreement NOT CHECKED.
- **25 Dec: someone priced the flat again.** Reyhan saved **25-27 Dec -10% min 2 (12:25:30Z)** and **10-14 Jan -5% -> -10% min 2 (12:25:38Z)**, both copied to the Vrbo copy `_386e…`. The 12:26:01Z P12 push followed 23 s later. **The 2-9 Jan -10% of 24 Dec is still live** (6-9 Jan £800 after an engine +£21).
- **Open inventory (comp-east, pricelabs): 51 nights 27 Dec-24 Feb, £10,369**, plus tonight £259 (min 2). Smoobu = PriceLabs on all 51.
  - **25 Dec lapsed unsold; tonight £259 open, unsold.** 27 Dec £262 min 2 is a one-night run before the 28 Dec check-in (unsellable).
- **On sale:** Airbnb 1414703602412646285 is bookable on **13 of 19 stays** (comp-east); 10-13 Jan card £403.14 room = 0.765 x £527 (channel). Booking.com and Vrbo: NOT CHECKED.

| View | Next 30 (26 Dec-24 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | **-10 n / -£1,709.69 / -48.0%** (25 Dec -45.9%; STLY side moved) | 26-27 Dec 2 n £521; 6-24 Jan 19 n £3,618 |

- **Decision (row 2, critical, day 23):**
  - **(A) Handed back:** revert Reyhan's P12 saves (24 Dec 2-9 Jan -10%; 25 Dec 25-27 Dec and 10-14 Jan -10%; moot once closed) and close P12 everywhere except the booked 28 Dec-6 Jan: Smoobu "Blocked channel" on 2699998; Airbnb calendar; Booking.com calendar; PriceLabs 2699998 and `_386e…` > Sync off.
  - **(B) Continuing:** update `policy.json handbacks.P12` (that confirms or replaces Reyhan's saves), then row 23.
- **If continuing (comp-east; conflict 6):** **6-9 Jan -10% -> 0% (£800 -> about £889, +£89; P0 / -19.9% vs comps, range +6% to +25%)**; **10-14 Jan -10% -> 0% (£881 -> about £979, +£98; 10-13 Jan P17 / -15.1%, room just under the range)**; 26-28 Dec and from 15 Jan hold (inside the range; 26-28 Dec band n 3 does not contradict the -10%). `recommend` 30 d raise +5%, 60 d fix-listing.
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 39): 19/19 under 24 h at 07:00Z; interval 8/19; the 25 Dec job skipped three listings

**Source:** pricelabs (waves, refresh rule, morning wave check).

| Wave | Listings | Push (Z) | Since previous push | Trigger |
|---|---|---|---|---|
| **(a) 25 Dec** | P13 x2, P05, P14, P07, P10, P01, P09; then P20, SEG, Vrbo P13 copy | 07:31:28-07:34:02; P20 08:02:15; SEG 08:17:41; Vrbo 10:29:34 | **24h07m40s-24h07m55s, same order as 24 Dec** (P20 23h51m23s; SEG 17h16m48s after its save push; Vrbo 27h04m15s) | **no save at any level** (first log entry 12:25:30Z) |
| skipped (a) | **EW19, P04, P08** | next push 26 Dec 06:44:22 / 06:45:20 / 06:51:39 | **47h27m55s / 47h27m29s / 47h25m07s (upper bounds)** | automatic; why they were skipped: UNKNOWN |
| **(b) 25 Dec** | P12, P12 Vrbo, P11, P11 Vrbo, P06, EW13 | 12:26:01-12:28:17 | - | **Reyhan's saves, 21-47 s before each push**; not the P06 booking (about 9 h later) |
| **(c)** | P14 refresh; P02; P03 Channex | 21:17:44 (refresh, no push); 26 Dec 00:11:44; 05:29:02 | -; 23h59m49s; 23h35m14s | P14: the minimum-price save; others nightly |
| **26 Dec (today, so far)** | EW19, P04, P08, then P13 x2, P05, P14, P07, P10, P01, P09 | 06:44:22-07:01:27 | **23h27m24s-23h27m32s after 25 Dec** (the P13-P09 block) | no save; pushed listings nobody read today |
| P02 Vrbo `_ca1c…` | - | 24 Feb 2026 07:31:33 | **304 days 23 h** | push on, not pushing (t-p02-vrbo) |

- **Rule today:** at 07:00Z **all 19 non-Vrbo listings were pushed within 24 h** (oldest P13 3064856 23h28m32s). **Interval test: 8 of 19 pass** (P02, P03, P06, P11, P12, P20, SEG, EW13; 25 Dec 18/19). The wave listings fail by 7m40s-7m55s (24h07m+); **EW19, P04 and P08 at about 47h26m.** The wave start drifts (23 Dec about 08:00Z, 24 Dec 07:16Z, 25 Dec 07:31Z, 26 Dec 06:44Z), so a fixed "by 07:00Z" rule fails on every day the job runs late.
- **Effect of the skip:** the P04 15-18 Jan booking (made 24 Dec) reached PriceLabs only at 26 Dec 06:45:19Z (pricelabs H5). The P06 13-21 Jan booking is still not in PriceLabs (P06 was last refreshed at the 12:27:25Z save).
- **Read coincidence (evidence, not a conclusion):** the job pushed P13, P07, P10, P01, P09, P04, P08 and EW19, which no agent read today, and P05 was refreshed at 06:59:29Z in its place in the job's order. Other agents' call times today: NOT CHECKED.
- **Sync is clean except P14:** 0 open nights with a gap over £2 on P12 (51), P11 (47), P13 3064856 (53), P04 (49), P20 (38), P05 (35), P06 (27, incl. 13-20 Jan); **P14 60 nights, £29 each** (pricelabs M1, C2). Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex).
- **What to ask (row 8):**
  - **PriceLabs support:** "What schedules the morning job that pushed P13, P05, P14, P07, P10, P01, P09 at 07:31-07:34Z on 25 Dec, 24h07m after 24 Dec in the same order, with no log entry, and today at 06:58-07:01Z? Why were EW19, P04 and P08 skipped on 25 Dec (about 47 h without a push)? Why did the P14 minimum-price save at 21:17:40Z refresh the listing without pushing it? Are Sync Now / Refresh All logged anywhere we can read?"
  - **You:** state the rule: (a) a fixed nightly time, or (b) every listing pushed within 24 h.

## 5. Engine moves overnight (not edits): what to check

**Source:** pricelabs H7 (engine only: open nights on both days, 27 Dec-23 Feb, excluding the dates saved on 25 Dec); occupancy (Smoobu list diff on all open nights, incl. saved dates); market §2 (lead-time steps); comp-west and pricelabs (`reason` pulls).

| Listing | Engine-only move (pricelabs) | All moves on open nights (occupancy) | Notable nights | Check |
|---|---|---|---|---|
| **P05** | **-£277 on 30 nights** | -£277 | **29 Dec blocker £2,154 -> £1,979**; **4-9 Jan £2,322 -> £2,168 (-£154)**: 4 Jan `reason` seasonality -24%, demand +2%, **OBA -15%, DSO -8%** -> £351 (refreshed 06:59:29Z, pushed 06:59:30Z) | rows 11, 18, 19 |
| **P20** | **-£182 on 34 nights** | -£182 | **16-23 Jan -£19 to -£22 a night** (16 Jan 239 -> 217); 16 Jan `reason` base 330, seasonality -26%, demand +7%, **OBA -10%**, DSO -8% (OBA about 0% yesterday: inference) | rows 12, 19 |
| P04 | -£106 | -£106 | 4-8 Jan -£7 to -£10 (4 Jan 141 -> 131); 9-10 Jan +£13 (lead-14 step); 24-25 Jan -£9 / -£10 | row 9 sized on today's prices |
| P11 | -£45 | -£106 (incl. the 3-14 Jan saves) | small falls on 3-14 Jan beyond the saves | row 15 |
| P13 | 3064856 -£36; 3090701 +£21 | same | 3 Jan £160 vs £185 (gap £25, was £27-£29); 3090701 3 Jan OBA -6% -> -10% (178 pending); 9 Jan 165 -> 192 | row 25 |
| P06 | -£21 | -£106 (incl. 26 Dec 304 -> 219, a save) | 4-30 Jan £5,642 -> £5,621 on 27 PriceLabs-open nights | section 7 |
| SEG | -£14 | -£14 | **NYE +£17** (29 Dec +9, 30 Dec +18, 31 Dec +1, 1 Jan -2, 2 Jan -9); 24 Jan 230 -> 310 (lead-29 step); 7 Feb 296 -> 275 | section 6 |
| P12 / EW13 / EW19 | +£4 / +£2 / **+£65** | -£73 / -£37 / +£65 (incl. saves) | EW19 30 Dec 327 -> 340 | Eagle Wharf |
| P03 (blocked) | -£97 | - | 3 Jan 218 -> 201 | numbers only |

- **The pattern (market, pricelabs; inference):** the lead-time steps moved one day: **lead-14 step now 9 Jan, lead-29 step now 24 Jan**; 23 Feb drops are the far edge of yesterday's file.
- **Unlogged cuts on sellable open nights today: about £681** (P05 -£277, P20 -£182, P04 -£106, P11 -£45, P13 -£36, P06 -£21, SEG -£14), against **+£92** of rises (EW19 +£65, 3090701 +£21, P12 +£4, EW13 +£2). Yesterday about £623.
- **Two of today's cuts are the Occupancy Based Adjustment acting as a discount:** **P20 OBA -10% on 16 Jan** with P20 next 30 at 51.7% vs market 27% (comp-west), and **P05 OBA -15% on 4 Jan** with P05 next 30 at 56.7% vs 39% (pricelabs). Both flats are ahead of their market, so the OBA is cutting where the comps reject the price (rows 11, 12, 19).

## 6. Scott Ellis Gardens (3588993, unmapped): New Year arrival in 3 days, no booking for 27 days

**Source:** occupancy; pricelabs H4; channel §4; comp-central SEG (incl. `reason`, refresh 25 Dec 08:17:40Z); market §1, §4.

- **No Scott Ellis Airbnb booking for 27 days** (last created 29 Nov). Next 30: **24/30 = 80.0%, £5,009.48** (window roll). Next 60: 24/60 = 40.0%.
- **NYE run (open 29 Dec-2 Jan, min 4 / 3 / 3 / 2 / 2): 589 / 545 / 593 / 524 / 504 = £2,755** (25 Dec £2,738; +£17 engine; no save since 24 Dec 15:00:26Z).
- **`reason` (comp-central):** 29 Dec demand +47% / OBA +9% / DSO -8% -> 589; 30 Dec +57% / +9% / -8% -> 545; 31 Dec +59% / +9% / none -> 593; 1 Jan +54% / +9% / -8% -> 524; 2 Jan +49% / +9% / -8% -> 504. **Engine without DSOs £2,943. Still no Booking Recency line on any NYE night** (recency ON, default, per `get_customizations`).

| Stay (lead) | Smoobu 26 Dec (25 Dec) | Airbnb card room (channel, 0.720) | comp-central position | Market (NW8 3-BR, bedroom-matched) |
|---|---|---|---|---|
| **29 Dec-3 Jan (3)** | **£2,755 (£2,738)** | **£1,983.60 (-£771.40)** | P17 / -32% vs 3-bed band (n 6); kept n 0 | rooms **between P50 and P75 on 5 of 5 nights** (P75 634 / 632 / 608 / 559 / 520) |
| 29 Dec-2 Jan (3) | £2,251 (£2,225) | £1,620.72 | P25 / -48% band (n 4) | 29 Dec 76.1% (+0.7 vs STLY), 30 Dec -4.4 |
| 31 Dec-3 Jan (5) | £1,621 (£1,631) | £1,167.12 | P17 / -48% band; P0 / -30% rated wider (n 1) | **31 Dec 73.6% (+4.5 vs STLY), compressed; SEG 593 vs F 476.5** |
| 1-3 Jan (6) | £1,028 (£1,039) | £740.16 | P33 / -55% (n 3) | **1 / 2 Jan +2.9 / +2.7 vs STLY (yesterday +5.3 / +4.1: narrowed)** |

**SEG NYE, one call (conflict 1): 29 Dec -8% -> -5% only (589 -> about 608); hold 30 Dec (-8%, 545), 31 Dec (no DSO, 593), 1 Jan (-8%, 524) and 2 Jan (-8%, 504).** £2,755 -> **about £2,774 (+£19, estimate)**.
- **Why this figure:** the sizing rule moved. `recommend(0.57, 0.67)` turned from hold to **fix-listing** (next 7 57% vs market 67%, by window roll), which supports no raise; the 31 Dec +2% would leave £3 under the P75 (605 vs 608); and the 1 Jan lead over STLY narrowed from +5.3 to +2.9 overnight. Undoing the 24 Dec cut on the arrival night is supported by both sections (market 29 Dec +0.7 vs STLY; comp-central NL P50-P75; neither reading asks for a cut). market's about £2,814 and yesterday's £2,798 are withdrawn.
- **Booking Recency off on 3588993 (row 19):** prevention, not a NYE price lift. It is ON at the default (5% after 15 days without a booking, rising to 15% at 45 days), and SEG has had no booking for 27 days; no recency line shows yet.
- **The 20% Special offer (day 35) stays your separate call. Do not stack.** If you end it (card 0.720 -> 0.900 x Smoobu), skip this DSO change: the offer alone is worth about 0.18 x £2,755 x 0.800 = **£397** (alternative, not additive).
- **24 Jan-16 Feb (a-reyhan-2011):** comp-central P0 kept on every stay (24-28 Jan -36%, 29 Jan-2 Feb -31%, 12-16 Feb -31%, half term 15-18 Feb -34%), P14-P40 wider; NL 20 of 24 open nights under the 3-bed P50, 0 under P25; `recommend` raise +10%. **DSO -4% -> +5%: 24 n £6,450 -> about £7,055 (+£605)** (row 10).
- **Booking.com (t-seg-bcom-1812):** NOT CHECKED (WAF). Expected Standard = ceil(Smoobu x 1.15) for 29 / 30 / 31 Dec / 1 Jan: **£678 / £627 / £682 / £603**. Airbnb cleaning £165 vs £150 elsewhere (t-seg-fee-1312, day 14).
- **Min stays:** 29 Dec min 4, 30-31 Dec min 3, 1-2 Jan min 2; **2 Jan is a one-night run (£504), unsellable** (row 20). 14 open SEG nights have min 4 inside two months (pricelabs M4).

## 7. P06 Marylebone: the reopened January sold 13-21 Jan on Booking.com at 0.642; PriceLabs has not registered it (CRITICAL, day 18)

**Source:** occupancy (P06 table); channel §1, §9; pricelabs C1, M2; comp-central call 3; market §2.

- **The block is unchanged:** the Smoobu "Blocked channel" record on 3288517 still starts **31 Jan 2027** (`modifiedAt` 23 Dec 16:33:57 Smoobu). Who changed it on 23 Dec: NOT CHECKED. Policy `intentional_blocks` lists P06 with no date, so the reopened 4-30 Jan stays unconfirmed.

| P06 Booking.com 13-21 Jan (8 n, lead 19, made 25 Dec 21:18 Smoobu) | £ (8 n) | £ / n | Ratio |
|---|---|---|---|
| PriceLabs `uncustomized_price` | £1,545 | £193.13 | - |
| **Smoobu = PriceLabs price at booking** (200 / 200 / 200 / 206 / 200 / 200 / 200 / 200; 7 of 8 at the £200 minimum) | **£1,606** | £200.75 | 1.000 |
| Booking.com Standard = ceil(Smoobu x 1.15) (estimate) | £1,847 | £230.88 | 1.150 |
| Policy weekly 15%, Smoobu basis | £1,365.10 | £170.64 | 0.850 |
| **Paid room (`basePrice`, incl. VAT £171.81)** | **£1,030.88** | **£128.86** | **0.642 of Smoobu; about 0.558 of Standard (estimate)** |

- **Against policy:** **£334.22 below the weekly-15% figure.** That extra comes from stacked Booking.com promotions, which policy keeps (`booking_stacked_promotions`): this is their size, not an unexplained leak. Which plan and promotions stacked: NOT CHECKED (no reservation breakdown; Booking.com WAF). No combination of the known promotion sizes reproduces 0.558 exactly (channel).
- **The £200 PriceLabs floor does not hold on Booking.com:** the guest room rate is £128.86 a night, £71.14 under it.
- **Commission £208.78 = 18.0% of room plus cleaning (£1,159.88)** (20.3% of room alone; section 0). Policy explains commission above 15% only where the Visibility Booster is on, and the booster is recorded for Camden and Shepherd's Bush, **not for P06. Ask: is the Visibility Booster on for P06 in January?** (not assumed).
- **Net:** about £845.32 to the owner (£52.64 per £100 Smoobu). An Airbnb sale of the same 8 nights at the 0.765 tier would have netted about **£192.84 more** (estimate; channel §1). On this stay "Booking.com nets at least Airbnb" fails.
- **Against comps:** guest-paid £144.99 / n incl. cleaning = **kept P0 (median £253, n 4) and wider P5 (median £325, n 61)**; room £128.86 is about 54% of the Marylebone 2-BR P25 (£238.5) for those nights (comp-central, market).
- **Closed elsewhere?** Smoobu 13-20 Jan unavailable; **Airbnb closed** (not returned for 13-21, 13-16, 15-19 or 18-21 Jan, while 9-13 and 21-24 Jan were returned; channel). Booking.com display, Vrbo, Agoda: NOT CHECKED. **PriceLabs still prices 13-20 Jan as open at £200 / £206** (pricelabs C1; a-tidy).
- **Remaining 4-30 Jan:** **19 open nights, £4,015** (4-12 Jan 9 n £1,850; 21-30 Jan 10 n £2,165); **5 at the £200 minimum** (7, 10, 11, 12, 21 Jan; `at_min_share` 0.263); **all 19 under the 2-BR P25** (£230-£249; comp-central); Airbnb cards kept P0-P29 (-14% to -31%).
  - **New unsellable arrivals: 10 Jan (min 4), 11 Jan (min 3), 12 Jan (min 3)** before the 13 Jan check-in, plus 29-30 Jan (min 4 into the 31 Jan block). PriceLabs does not know the booking, so its min stays do not see these gaps.
  - **Why the floor binds (pricelabs `get_customizations`):** OBA "Aggressive" (0-15 days out -20% at 30-40% occupancy) and Booking Recency ON (default). Once PriceLabs ingests the booking, occupancy rises and recency resets, so these cuts should shrink (inference).
- **Channel economics on P06 today:** Booking.com 0.642 of Smoobu on this stay vs Airbnb 0.765 within 28 days and 0.900 beyond (channel §1, §7).
- Next 30 (Smoobu): **16/30 = 53.3%**, £3,115.88, vs market 38% (was 26.7%). Class Soft.
- **Decision (row 3):**
  - **(A) Confirm the reopening:** record in `policy.json intentional_blocks` that P06 is blocked from 31 Jan 2027 only; **state the floor you want for 4-30 Jan as a guest-paid floor** (the £200 Smoobu floor became £128.86 room on Booking.com); say whether OBA and Booking Recency should act on these nights; answer the Visibility Booster question; confirm or revert Reyhan's 25-26 Dec -10%.
  - **(B) Revert:** re-block the unsold 4-12 and 21-30 Jan in Smoobu, honour the 13-21 Jan stay, remove the 25-26 Dec DSO.
  - Either way: make PriceLabs show 13-20 Jan as booked (refresh is for you or Reyhan). Numbers only: no P06 price is proposed (policy).

## 8. P11 Camden: Reyhan cut 3-14 Jan to -10%; revert to -5%; February stays a raise

**Source:** occupancy (P11); comp-central P11 and call 4; market §2-§4; pricelabs H1, M4.

- **Forward:** next 30 **8/30 = 26.7%** vs market 34% (Soft). Next 60 14/60 = 23.3%. **Pace 30: -19 n / -£1,792.88 / -44.4%** (STLY incomplete). No P11 booking since 21 Dec; tonight booked by an older stay (26 Dec-3 Jan, made 21 Sep).
- **25 Dec saves (Reyhan, copied to the Vrbo copy):** 3-7 Jan -8% -> **-10%** (£747 -> £731); 8-9 Jan -5% -> **-10% min 3** (£327 -> £318); 10-14 Jan -5% -> **-10% min 2** (£744 -> £708). 12 nights **£1,818 -> £1,757 (-£61)**. 25 Dec +15% min 1: lapsed unsold (moot).
- **3-14 Jan, one call per range (conflict 2): revert to -5% on all three ranges.**
  - **3-7 Jan:** 145 / 142 / 149 / 144 / 151 -> **153 / 150 / 157 / 152 / 159; £731 -> about £771 (+£40)**.
  - **8-9 Jan:** £318 -> **about £336 (+£18)**.
  - **10-14 Jan:** 138 / 135 / 145 / 145 / 145 -> **146 / 143 / 153 / 153 / 153; £708 -> about £747 (+£39)**.
  - Evidence: comp-central `recommend` fix-listing on every January stay (next 30 27% vs 34%) supports no price move, and the cut is a move; list positions kept P14-P30 (3-8 Jan £197.93 = P25 / -17%); NL 2-bed 5 of 5 nights on 3-7 Jan under the P25. market adds the Masters snooker (Camden 10-13 Jan +0.8 to +3.0 vs STLY, 12 Jan compressed, £12.3 under F). Your direction (cut PriceLabs discounts) points the same way.
  - market's 10-13 Jan to 0% (+£62) is **not taken**: under fix-listing nothing above the pre-save setting is supported, and P11 is 7 points behind its market on the next 30.
- **February: DSO 7-16 Feb -2% -> +3%** (10 n **£1,947 -> about £2,046, +£99**). comp-central: 7-10 Feb P12 / -25% kept (wider P48 / -1%), 12-15 Feb P17 / -25%, half term 15-18 Feb P25 / -22%; `recommend` raise +5%; market: Camden February +5.1 vs STLY (row 15).
- **30-31 Jan (unsellable arrivals):** min 3 on a 2-night run (£214 / £174) before the 1-7 Feb stay. **Set 30 Jan min 2 and 31 Jan min 1** (fifth day asked; a-reyhan-2112 / t-gapfill-2012).
- Closest to the floor: 11 Jan £135 vs £120 (1.12x). Booking.com live NOT CHECKED (WAF). Gate: t-p11-block2029-2311 (Camden not handed back) is still unrecorded (row 26).

## 9. P04 Barking: PriceLabs now holds the 15-18 Jan sale; 1455 still sells both booked windows (day 57); the January raise holds

**Source:** occupancy; channel §6, §9; comp-east Priority 1 and 1455; market §1, §3, §4; pricelabs H5.

- **PriceLabs registered the 15-18 Jan booking at 26 Dec 06:45:19Z** (15 Jan "Booked (Check-In)", 16-17 Jan "Booked"). `occupancy_next_30` 37% -> 40% is this sale. It took two days because P04 skipped the 25 Dec job (section 4). **The a-tidy point on the P04 calendar is fixed** (a-tidy stays open for its other parts).
- **Forward:** next 30 **12/30 = 40.0%** vs market 20% (-1 n: window roll). `recommend` 30 d raise +10%, 60 d raise +5% (median comp percentile P25, n 10). Quality -0.15 (cap; 4.33 (12) vs 4.83 (30)).
- **No P04 save since 20 Dec 11:22:09Z.** Engine: 4-8 Jan -£7 to -£10 (4 Jan 141 -> 131), 9-10 Jan +£13, 24-25 Jan -£9 / -£10. **19-31 Jan now 12 of 13 nights under the market P25** (25 Dec: 4 of 13; our nights fell while P25 rose £2-6).
- 13-14 Jan stay unsellable arrivals (min 3 on a 2-night run before 15 Jan; £122 / £124). **No change proposed** (policy 3-night rule).

| Open stay | Today (DSO) | comp-east | Market | Sized here |
|---|---|---|---|---|
| **4-14 Jan and 18 Jan** | 12 n **£1,517** (-10% min 3) | 4-7 Jan P25 / -24.9% (range +13% to +33%); 8-11 Jan P29 / -24.0% (+12% to +32%); 12-15 Jan P25 / -31.2% (+24% to +45%); 18-21 Jan P20 / -12.2% (-3% to +14%) | Barking 2-BR 4-18 Jan 11.0% vs STLY 14.3%; **EAG360 14 Jan 19.8% (+8.4 vs STLY)**, P04 14 Jan £2.2 under F | **DSO -10% -> +5%: £1,517 -> about £1,770 (+£252)** |
| **19-31 Jan** | 13 n **£1,672** (-10%) | 21-24 Jan P33 / -27.1% (+17% to +37%); 22-25 Jan P25 / -26.4% (+15% to +36%); 25-28 Jan P43 / -11.7% (-4% to +13%); 29 Jan-1 Feb P29 / -13.3% (-2% to +15%) | 19-31 Jan 10.4% vs STLY 12.0% (gap narrowed 3.2 -> 1.6 points) | **DSO -10% -> 0%: £1,672 -> about £1,858 (+£186)** |
| **1-17 Feb** | 17 n **£2,426** (-5% min 4, Reyhan 20 Dec) | 5-9 Feb **P20 / -12.3%** (n 5), range -3% to +14% | Cisco Live ExCeL 8-12 Feb: Barking compressed 8-10 / 12 Feb; P04 10 Feb £0.8 under F | **DSO -5% -> -2%: £2,426 -> about £2,503 (+£77)** |
| **18-20 Feb** | 166 / 167 / 168 (-5%) | 16-20 Feb **-23.6% vs band (n 13; comp n 1, thin)**, range +11% to +31% | **Barking 29.9 / 29.9 / 28.6% (+23.2 / +22.9 / +21.3 vs STLY): half term + Charli XCX (O2)**; P04 under the 2-BR P50 (182 / 182 / 177) | **DSO -5% -> +5%: £501 -> about £554 (+£53)**, still under P75 (227 / 223 / 214) |

- **Stated override (unchanged):** positioning supports +12% to +45% on 4-15 Jan; I stop at **+5% DSO on 4-14 / 18 Jan and 0% on 19-31 Jan**, because Barking January is still below STLY (11.0% vs 14.3%; 10.4% vs 12.0%), the 4.0-rated comp 1561622457725657732 prices at £109-£124 / n, and P04's quality line is at the -15% cap. 18 Jan alone sits inside its stay's range; at +5% it lands just above the top (about £20); include or leave it, your call.
- **February (compatible, comp-east and market):** -2% on 1-17 Feb and +5% on 18-20 Feb.
- **Min 4 on 1-23 Feb (Reyhan, 20 Dec): 23 open nights at min 4 inside two months** (pricelabs M4), above the P04 3-night floor; 12-15 Feb (half-term weekend, comp median £205.67, n 4) cannot sell as a Fri-Mon. **Confirm or revert to min 3** (row 9).
- `rate_leak_next_30` -23.9% -> -19.0% is window roll plus PriceLabs lowering `booked_price` on sold nights (-£67) plus the newly registered 0.765 booking: **not a gain** (channel §9).

### Unsynced 1455: on sale over both booked windows (t-p04-doublebook, CRITICAL, day 57)

| Stay | channel (06:59:40-07:00:32Z, 2 and 4 search guests) | comp-east targeted 0.15 km (06:57:30-06:57:45Z) | Booked nights it overlaps |
|---|---|---|---|
| 2-5 / 2-4 / 3-5 Jan | £599.41 / £451.77 / £419.64 | £600 / £452 / £420 | 2-3 Jan (Airbnb 27 Dec-4 Jan) |
| **15-18 Jan** | **£543.57** | **£544** | **15, 16, 17 Jan** |
| 14-17 / 15-17 / 16-18 / 17-20 Jan | £542.80 / £402.81 / £404.34 / £539.75 | £543 / £403 / £405 / £540 (+ 16-19 Jan £544) | 15-17 Jan |

- **The two sections agree** (rounding only; conflict 7). Totals identical to 22, 24 and 25 Dec: 1455 does not follow Smoobu. **The synced 1657 is correctly closed on every stay touching 2-3 and 15-17 Jan.** 1455 also accepts 2-night stays (2-4, 3-5, 15-17, 16-18 Jan) against the 3-night rule, and double-lists open dates (4-7 Jan £561.16 on 1455 vs £441.11 on 1657).
- **Checkout: NOT VERIFIED** (room pages HTTP 200 at 07:01:56Z / 07:01:58Z; the widget is client-side; the 15-18 Jan page still carries "Save £74 with a last-minute discount").
- 1455 has no PriceLabs listing, so PriceLabs cannot close it (pricelabs M5).
- **Fix (row 1):** block **2-4 Jan and 15-18 Jan today** on Airbnb 1455876748739910219; then block every night booked on 3562176; then unlist 1455 or map it to 3562176 so Barking has one calendar (it keeps its 26 reviews, 4.69).

## 10. P13 Shepherd's Bush: hold January except Reyhan's extra cuts; 15-18 Jan at P0 for a tenth day; the 21-24 Jan fall is the Airbnb layer

**Source:** comp-west P13; channel §5; occupancy; market §3-§4; pricelabs H6, H7.
- **Booked to 2 Jan; no booking change.** Next 30 **8/30 = 26.7%** (market 32%), Soft. Pace **-11.9%** (-6 n / -£261.34; STLY incomplete).
- **No P13 save since 21 Dec.** Engine: 3064856 3 Jan 167 -> 160; 3090701 3 Jan 195 -> 185 (178 pending; OBA -6% -> -10%, so the twins' OBA gap narrows); 3090701 9 Jan 165 -> 192. Twins identical on 10-24 Jan.
- **`recommend` is fix-listing on every priced stay (lead -8 points, 15% vs 23% at 60 days).** The one exception, **"lower -7%" on 3090701 5-7 Jan (P83), is rejected**: the same flat is on sale at P33 through 3064856 on that stay, so a cut would only undercut our own twin (comp-west).
- **Stated override (comp-west):** fix-listing means no price move, but the moves below only undo Reyhan's extra PriceLabs discounts (your direction) and leave every changed stay **under** its quality line on flat same-id comps. Nothing above 0% is proposed in January.
  - **3-7 Jan: hold** (both twins 14-23% over their lines).
  - **10-14 Jan: DSO -8% -> -5% on 3064856** (+3.3%; 10-13 Jan P22 / -19.3%, 5.1% under the line) **and -8% -> -6% on 3090701**: **+£26** list.
  - **15-20 Jan: 3064856 -5% -> 0%; 3090701 -5% -> -1%** (+5.3% / +4.2%): **+£54** list. 15-18 Jan is **P0 / -25.4% for a tenth day**, 12.3% / 15.3% under the line.
  - **21-24 Jan: hold in PriceLabs.** It fell 4.7% on both twins (P25 -> P12) with no PriceLabs cut: 23 Jan entered the Airbnb 28-day last-minute layer (x0.765). **The fix is a-airbnb-rules, not PriceLabs.**
  - 25-28 Jan and 28-31 Jan hold (P50-P64, 8-35% over the line).
- **February / March events (market):** half term 15-16 Feb **+5% on both twins** (3064856 181 / 181 -> about 190 / 190; 3090701 176 / 175 -> about 185 / 184; **+£36**; SB 18.1 / 14.9% vs F 11.2; comp-west: "not contradicted"). **20 Feb (England v Italy): +5% on both twins** (3064856 189 -> about 198; **3090701 183 -> about 192**; +£18; SB +3.1 vs F, 3090701 now £7.0 under F). The twins stay £6 apart. 14 Mar (+£10) is optional and outside the 60-day window.
- **Airbnb Monthly is still 25% on both listings** (sixth day on 3090701): 3-31 Jan **3064856 -£234.95, 3090701 -£242.30 vs policy 20%** (channel §5). One flat: one exposure of about £240 per 28-night stay; none on the books (row 14).
- **Reviews:** 3090701 4.46 (13), 3064856 4.21 (14); comp median 4.76 (17). `quality_premium` -0.12 / -0.15 (cap).
- **a-p13-base-0312: keep base 270 (sixteenth day).** 10-13 Jan P22 and 15-18 Jan P0 at today's base leave no room for 250.

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **January after Reyhan's -8% and a new OBA -15%** | open 4-11 Jan 8 n £2,963; 21-24 Jan £1,613 (start of the 21-28 Jan run); **4-9 Jan -£154 overnight** | comp-central (own cards): **4-7 Jan P0 / -9%, 4-11 P0 / -7%, 7-11 P0 / -9%, 8-11 P0 / -7% kept**; at 0% every stay sits inside the **+9.6% quality line** (4.74 (43) vs 4.50 (17)); NL 4-bed 6 of 6 nights on 4-9 Jan under the P50; market SJW 2-31 Jan 29.5% (+3.1 vs STLY); 4 Jan `reason` OBA -15% + DSO -8% | **Row 11: 4-9 Jan and 24-28 Jan -8% -> 0%: 11 n £3,932 -> about £4,274 (+£342)** (4-9 Jan +£188, 24-28 Jan +£153); **21-23 Jan hold -8%** |
| P05 | Valentine 13-16 Feb | 421 / 397 / 395 / 396 (-2%) | comp-central: **12-16 Feb £417.50 = P0 / -29% kept (n 2), P20 / -3% wider (n 5); 13-17 Feb P0 / -30%, P40 / -4%**; NL 4 of 4 nights under P50 (444-461), market 9-17 points above STLY; **P05 14 Feb £6.4 under F** (England v France) | **Row 13: -2% -> +10%: £1,609 -> about £1,806 (+£197)** |
| P05 | Half term **17-18 Feb** | 401 / 402 (-2%) | market: SJW 4-BR 23.8 / 24.4% (+1.6 / +0.1 vs STLY), 9-14% under the 4-BR P50 | **Row 16: -2% -> +3%: 401 / 402 -> about 421 / 422 (+£41)** |
| P05 | 29 Dec gap-blocker | **£1,979** (+300%, min 1; engine -£175); card £1,513.93 (0.765) | kept n 0 | confirm intent (row 18) |
| P05 | Base 580 | +3.0% vs 4-BR P50 £563; PriceLabs rec 546; next 30 56.7% vs 39% (Soft by window roll) | first stay made at 580 (24 Dec) | record it (a-reyhan-1312; Base review) |
| P20 | **3-7 Jan** | **224 / 228 / 204 / 205 / 202 = £1,063 (-10%, Reyhan 23 Dec)** | comp-west: **3-6 Jan P22 / -22.7%, 9.0% under the x0.85 line** (same-id median flat 281.00); market: CW 3-6 Jan **+8.5 / +4.6 / +5.2 / +2.9 vs STLY**, 3 Jan compressed | **Row 12: -10% -> 0%: about £1,181 (+£118)** (249 / 253 / 227 / 228 / 224) |
| P20 | **16-21 Jan** | 6 n **£1,248** (-8%; engine -£125 overnight, OBA -10%) | comp-west: **16-19 Jan P25 / -28.4%, 15.8% under the line** (was -9.1%), same-id flat; market CW 16-17 Jan +5.2 / +3.4 (aespa O2 16 Jan) | **Row 12: -8% -> 0%: about £1,357 (+£109)** (16 Jan 217 -> 236, 17 Jan 198 -> 215) |
| P20 | **22-23 Jan** | £452 (-8%; OBA -10%) | comp-west: 21-24 Jan P62 / +6.8% -> **P25 / -13.8%**; range -4% to 0% | **Row 12: -8% -> 0%: about £491 (+£39)** |
| P20 | **24-27 Jan** | -8% | comp-west: -8% -> -4% (range -8% to 0%; 25-28 Jan P56 / +1.9% at -8%); market: **27 Jan Genomics ExCeL / Arsenal v Sabah, CW +1.9 vs STLY, compressed** | **Row 12: 24-26 Jan -8% -> -4% (about +£26, estimate); 27 Jan -8% -> 0% (211 -> about 229, +£18)** (conflict 4) |
| P20 | OBA -10% on 9-23 Jan | engine, no save | comp-west: offsetting it as well is supported (+20.8% on 16-21 Jan in total, 16-19 Jan still 2.7% under the line) | **not a DSO: OBA setting question (row 19)**; upper bound about +£205 list |
| P20 | 26 Dec (tonight) | **Blocked in Smoobu (£567) and PriceLabs (+100% min 1 DSO since 18 Nov); sixth day off Airbnb** | comp-west: like-for-like n 0; wider one-night median £392.50 (n 14); CW 26 Dec 58% (STLY 72%) | **Say whether the block is intended; moot after tonight (row 18)** |
| P20 | status | next 30 **15/29 = 51.7%** vs 27% (window roll); class Soft; 5.0 (6); capacity 6 (day 38); rec base 335 | comp-west; occupancy; pricelabs | rows 24, 35 |
| P01 | handed back | pushed in wave (a) (07:33:44Z) and today (07:01:15Z) with no save | policy | off the agenda |
| P14 | all nights | **PriceLabs £536 (new minimum) vs Smoobu £565 on 60 of 60 open nights**; 0% booked next 7 / 30 / 60; 25 Dec and tonight unsold; only bookable searched stay 11-15 Jan = P100 / +168% vs kept (£211, n 4) | comp-central; pricelabs C2 | **numbers only; confirm or revert the £536 (row 7)** |
| P02 / P03 / P07 | blocked | P02 1-BR below P25 on 27 Dec, 31 Dec, 1, 8 and 10 Jan; P03 below the 3-BR P25 on 11 of 12 dates (n 28, indicative); P07 1-BR band £169-£232.50 | intentional blocks | numbers only; **P02 Vrbo copy push on, last push 24 Feb 2026 (304 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5); comps 49956451 / 52679401 unpriced (sixth day) and now 1501211872839579235 | numbers only | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H3, M4; channel §3; market §2-§4; comp-central EW (incl. `reason` 27-28 Dec and 3 Jan).

**EW13 did not sell on 24, 25 or 26 Dec (as of 06:57Z)** (Smoobu: no reservation touching 24-28 Dec; `next_7` 29% -> 43% is the window roll onto booked 29-31 Dec). **Tonight £221, min 2 (applied), open.** The open run is 26-28 Dec (3 n, room £714, min 2 / 2 / 2) before the 29 Dec arrival; 26-28 Dec is now offered on Airbnb (card £355.20 room at lead 0, 0.800) (channel).
- Reyhan's 25 Dec save: **25-29 Dec -10% min 2**. 26 Dec min 3 -> 2 (yesterday's ask) applied; 25-26 Dec -12% -> -10% (lighter); **27-28 Dec -2% -> -10%: 242 / 296 -> 223 / 270 (-£45)**. `reason` 27 Dec seasonality -15% / demand +5% / OBA -5% / DSO -10% -> 223; 28 Dec -18% / +31% / -5% / -10% -> 270.
- Next 30: EW13 **26/30 = 86.7%** (Compressed by window roll onto the 35-night stay); EW19 **29/30 = 96.7%** (rests on the 52-night stay). Both readings come from long stays sold at 0.68, not short-stay demand (occupancy).
- Market: N1 1-BR tonight 61.8% (-17.0 vs STLY, +7.6 pickup); 27-28 Dec 63.8 / 71.0% (-14.8 / -2.5); **February 18.9% (-12.0 vs STLY)**, the weakest cell.

**Long stays: the 0.68 leak is unchanged** (channel §3)

| Flat | Stay (Smoobu) | Room | Per night | Paid / 18 Dec reference | Gap vs policy 0.80 |
|---|---|---|---|---|---|
| **EW13** | 4 Jan-8 Feb, 35 n (arrives in 9 days) | £4,251.36 | £121.47 | **0.6800 of £6,252** | **-£750.24, exact** |
| **EW19** | 31 Dec-21 Feb, 52 n (arrives in 5 days) | £6,704.80 | £128.94 | 0.68 (estimate) | -£1,183.20, estimate |

- Both payouts are fixed. Short EW cards: 0.720 at lead 1-8 (hidden 0.9 x Special offer 20%), 0.800 at lead 0.
- **EW13 3-4 Jan (min 1): Smoobu £199 (was £204), card room part 0.72 x £199 = £143.28: £6.72 under the £150 floor** (yesterday £3.12). `reason` 3 Jan: orphan -20%, OBA -5%, DSO +20%.

**27-28 Dec (arrival of the 27-29 Dec stay is tomorrow; conflict 3): hold every price; fix the 28 Dec min stay.**
- **market:** Reyhan's -10% is consistent with the market: 27 / 28 Dec still £2 / £21 over the 1-BR P75 (221 / 249) while N1 is -14.8 / -2.5 vs STLY.
- **comp-central:** `recommend(0.43, 0.64)` fix-listing on all 9 readings; back to -2% (+£45) because the comps did not ask for the cut; 28 Dec min 2 -> 1.
- **Call: recognise the -10% (no further cut, no raise), and set 28 Dec min 2 -> 1** (opens 28-29 Dec at about £344 card vs the wider median £362, n 6). Undoing a cut one day out on nights already over P75 and below STLY is not supported by the market; the comps say price is not what holds these nights (0 reviews), and the lever both sections accept is the min stay.
- **EW19 30 Dec £340 min 1: hold** (wider P60 / +4%, n 5; one-night orphan; cleaning-led).
- **EW13 3 Jan: DSO +20% -> +26% (199 -> about 209), the smallest step that puts the card's room part over the £150 floor (£150.48; +£10 list).** `recommend(0.83, 0.38, P91-P100)` raise +5% (comp-central). The floor itself (150 -> 165) stays in row 22.

**EW13 February (conflict 8):** Reyhan's -3% on 8-28 Feb is still live (21 Dec 11:15:55Z).
- comp-central: 8-11 Feb P14 / -24% kept, P53 / +7% wider, 1-bed P72 / +29%; 12-16 Feb P20 / -27%; half term 15-18 Feb P20 / -26%, 1-bed P74 / +26%; `recommend(0.67, 0.28)` raise +10% on the mixed set, not carried by the 1-bed evidence (NL P75-P90 on 15 of 15 nights).
- market: N1 February -12.0 vs STLY.
- **Call: revert to 0% only: 8-22 Feb, 15 open nights, £3,261 -> about £3,362 (+£101).** +10% is not taken.

**Recommended setup (rows 5 and 22, a-reyhan-2112 / a-eaglewharf-0212, day 25)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 25-29 Dec price | -10% min 2 (Reyhan 25 Dec 12:27:55Z) | **hold (recognised; no further cut, no raise)** | market N1 27 / 28 Dec -14.8 / -2.5 vs STLY, over P75; comp-central fix-listing |
| 2 | EW13 26 Dec min stay | **2 (applied 25 Dec)** | done | occupancy; pricelabs H3 |
| 3 | EW13 28 Dec | -10% min 2 (one-night run before 29 Dec, £270) | **min 1; price hold** | 29 Dec check-in; comp-central 28-29 Dec est. £344 vs wider £362 |
| 4 | EW13 3 Jan | +20% min 1 (£199; card room £143.28) | **+26% (about £209)** | comp-central raise +5%; floor |
| 5 | EW13 8-28 Feb | -3% (Reyhan 21 Dec) | **0%** | comp-central P14-P20 kept |
| 6 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | lowest open EW night is £199; the floor never protects the card |
| 7 | 20% Special offer | on (both) | **End** (your call; visible discount) | every short EW card 0.720; EW13 3-4 Jan card under the floor |
| 8 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays (0.68) | **Remove** (row 4) | channel §2-§3 |
| 9 | Occupancy profile / recency | recency on, OBA -5% in the 27-28 Dec and 3 Jan `reason`; orphan -20% on 3 Jan | **recency off; Orphan factor off; OBA Market Driven** (row 19) | comp-central `reason` |
| 10 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price` changed on no listing; max and sync did not change either; min changed only on P14 (565 -> 536, Reyhan 25 Dec 21:17:40Z)** (`listings.csv` 25 vs 26 Dec). PriceLabs recommended base moved only on **P04 (200 -> 199)**.
- Base vs bedroom-matched P50 uses **today's `market.csv`** (market §1). The open-night average vs P50 is pricelabs M3 (27 Dec-25 Jan, on the 25 Dec P50, carried; P50 moved -£2 to +£2).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / **199** | next 30 40.0% vs 20%; +14.3% vs 2-BR P50 £175; **open average £126.05, -27.6% vs P50**; January P20-P43 vs comps; 19-31 Jan 12 of 13 nights under market P25 | **Confirm 200 and record, or revert to 220.** The levers are the DSOs and the OBA (rows 9, 19) |
| **P05** | **580** / 546 | next 30 56.7% vs 39%; q +0.096; **+3.0% vs 4-BR P50 £563**; first stay made at 580 (29 Apr-8 May) | **Hold 580 and record it** (a-reyhan-1312). The rec 546 cut is not supported: at -8% the comps sit P0 / -6% to -9% kept and every 0% stay is inside the +9.6% line. The levers are Reyhan's -8% and the OBA -15% (rows 11, 19) |
| P06 | 357 / 357 | reopening unconfirmed; open average £204.23, **-51.5% vs the 25 Dec P50 £421**; -14.8% vs today's P50 £419; first reopened stay sold at £128.86 / n room on Booking.com | **Hold** (numbers only; the floor is part of the a-p06-reopen-0912 decision) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 277 | 26.7% vs 34% (next 60 23.3% vs 27%); +0.4% vs P50 £285; **open average £155.30, -45.9% vs the 25 Dec P50 £287**; January `recommend` fix-listing | **Hold 286**; the rec 277 cut is not supported (fix-listing = no price move) |
| P12 | 299 / 290 | +45.9% vs 2-BR P50 £205; continuing 30.0% vs 33%; open average £194.24 (-5.2%) | **Hold; handback decision first** |
| **P13** | **270** / 250 (3064856), 254 (3090701) | 26.7% vs 32%; +26.8% vs P50 £213; open average £164.61 / £172.22, -22.0% / -18.4% vs the 25 Dec P50 £211; January P0-P83 | **Keep 270 and record it (sixteenth day). 250 not supported** |
| P14 | **565 / min now 536** / rec 524 | 0% vs 28%; 60 of 60 at the minimum in PriceLabs | **Numbers only** |
| P20 | 330 (your 350) / 335 | 51.7% vs 27%; +31.0% vs P50 £252; open average £210.87, -16.0% vs the 25 Dec P50 £251 (after Reyhan's cuts and the new OBA -10%); January P22-P83 | **Conflict: confirm 350 or record 330.** The January levers are the DSOs and the OBA (rows 12, 19) |
| Scott Ellis | 450 / 450 | +16.0% vs 3-BR P50 £388; next 30 80.0% vs 35%; late January / February cards P0 kept (0.720 layer) | **Hold 450; record it** |
| Eagle Wharf 13 | 295 / 292 | +70.5% vs 1-BR P50 £173; next 30 86.7%; 0 reviews; open average £230.67 (3 nights) | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 308 | +70.5% vs P50 £173; next 30 96.7% | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **SEG NYE (one call).**
   - comp-central: 29 Dec -8% -> -5% only, hold 30 Dec-2 Jan: **£2,774 (+£19)**; `recommend` turned to fix-listing; 31 Dec +2% and 1 Jan -3% withdrawn.
   - market: 29 Dec -5%, 31 Dec +2%, 1 Jan -3%: **about £2,814 (+£59)**. pricelabs: the same proposal, about £2,814.
   - yesterday's one call: about £2,798.
   - **Call: 29 Dec -5% only = about £2,774 (row 6).** The sizing rule is `recommend`, and it now reads fix-listing (no raise). The two raises that separate market from comp-central rest on headroom that shrank overnight: 31 Dec +2% leaves £3 under the 3-BR P75, and market's own 1 Jan reading narrowed from +5.3 to +2.9 vs STLY. With arrival in 3 days and no SEG booking for 27 days, I take the figure both sections support. market's 31 Dec compression (+4.5 vs STLY) is real; it is why 31 Dec is held at its engine price (593, already £116.5 over its fortnight) and not cut.
2. **P11 3-14 Jan (one call per range).** comp-central: 3-7 and 10-14 Jan back to -5% (+£40 / +£39), 8-9 Jan confirm or revert. market: 10-13 Jan -10% -> 0% (+£62, Masters snooker), hold 14 Jan; 3-9 Jan not supported on occupancy, though £11-£32 under P25.
   - **3-7 Jan: back to -5% (+£40).** **8-9 Jan: back to -5% (+£18;** prior -5% per pricelabs). **10-14 Jan: back to -5% (+£39), not 0%.**
   - Why: `recommend` is fix-listing on every January stay, which supports no move in either direction; the 25 Dec cuts are moves, so they go back to the pre-save -5%. market's 0% on 10-13 Jan would be a raise past the pre-save setting while P11 is 7 points behind its market, so it is not taken; the Masters compression and the P25 position are why the revert is safe. The below-STLY reading on 3-9 and 14 Jan is why this stays "confirm or revert" for you, not a raise.
3. **EW13 27-28 Dec.** comp-central: back to -2% (+£45) with 28 Dec min 1. market: Reyhan's -10% still over P75 with N1 below STLY: recognise.
   - **Call: recognise the -10% (hold), set 28 Dec min 1 (row 5).** The nights are over the 1-BR P75 and below STLY (-14.8 on 27 Dec), arrival is tomorrow, and comp-central's own reading is that price is not what blocks them (fix-listing, 0 reviews). Both sections accept the min-stay fix.
4. **P20 January.** comp-west: 16-21 Jan -8% -> 0% at least (up to +20.8% offsetting the OBA), 22-23 Jan -8% -> 0%, 24-27 Jan -8% -> -4%, 3-7 Jan -10% -> 0%; EV £129 core / £218 upper. market: 3-6 Jan 0% (+£96), 16-17 Jan 0% (+£36), 27 Jan 0% (+£18).
   - **Call: 3-7 Jan 0% (+£118), 16-21 Jan 0% (+£109), 22-23 Jan 0% (+£39), 24-26 Jan -4% (about +£26), 27 Jan 0% (+£18): list about +£310 (row 12).** The two sections agree on 3-7 and 16-17 Jan; comp-west's 18-23 Jan moves stand because market gives no case either way there; 27 Jan takes market's 0% (inside comp-west's -8% to 0% range; the only night of 24-27 Jan with a verified event and a compressed reading).
   - **The OBA offset is not taken as a DSO:** it is a listing customization, so it goes to the OBA setting question (row 19), with comp-west's +£89 expected as the upper bound.
5. **P06 commission.** occupancy / channel: 18.0% of £1,159.88 (room plus cleaning); pricelabs: 20.3% of £1,030.88 (room only, cleaning blank in its file). **Same £208.78; 18.0% of the gross is used**, the basis of every other commission check (t-cleaning-commission).
6. **P12 continuing.** comp-east: 6-9 Jan -10% -> 0% (+£89), 10-14 Jan -10% -> 0% (+£98), hold 26-28 Dec and from 15 Jan. market: Reyhan's cuts are consistent with Mile End below STLY (numbers only).
   - **Handback-aware: nothing; Reyhan's 25 Dec P12 saves go to you as confirm or revert (row 2).** If you confirm P12 continues, comp-east's list applies (row 23): the sizing rule is the comp positioning (`recommend` 30 d raise +5%), and market's reading applies only once the flat is ours again.
7. **1455 (P04 unsynced copy):** channel £599.41 / £451.77 / £419.64 and £543.57 / £542.80 / £402.81 / £404.34 / £539.75 vs comp-east £600 / £452 / £420 and £544 / £543 / £403 / £405 / £540 (+ 16-19 Jan £544). **Same stays, same prices (rounding only): they agree.** Critical, day 57 (row 1).
8. **EW13 February.** comp-central: minimum 0% (+£101), upper +10% dropped on the 1-bed evidence; market: N1 February -12.0 vs STLY. **0% only (row 5).**
9. **P14 prices.** pricelabs / market: PriceLabs now £536 on every open night; comp-central: "prices unchanged at £565". **Both are right on their source:** comp-central read Smoobu (£565 at 06:55Z), pricelabs read PriceLabs (£536). The P14 push at 07:00:24Z should carry £536 to Smoobu: NOT CHECKED.
10. **P06 booking time.** pricelabs: "Smoobu creation time NOT CHECKED"; occupancy / channel read it: **25 Dec 21:18 (Smoobu), modified 21:21:34.** The occupancy / channel reading is used; either clock reading puts it after the 12:27:26Z push.
11. **P13 `recommend` fix-listing vs comp-west's supported moves.** comp-west used as a stated override (row 17): the moves only take back Reyhan's extra PriceLabs cuts, every changed stay stays under its quality line on flat same-id comps, and nothing goes above 0% in January. The tool's one "lower -7%" (3090701 5-7 Jan) is rejected: the same flat sells at P33 on its twin.
12. **`rate_leak_next_30`.** kpi_pack P04 -23.9% -> -19.0%, P11 -18.4% -> -20.7%, P06 -31.4% -> -31.7% (it leaves out the 13-20 Jan booking; about -33.3% with it). channel: PriceLabs moved `booked_price` on sold nights (P04 -£67, P11 +£58) and newly counts the P04 0.765 booking. **Not a gain or a loss.**

## Executive summary

1. **The reopened P06 January sold its first stay, on Booking.com at 0.642 of our price.**
   - **P06 13-21 Jan: £1,030.88 room = £128.86 / n vs £1,606 Smoobu / PriceLabs (7 of 8 nights at the £200 floor); £334.22 below the policy weekly-15% figure, from stacked Booking.com promotions (kept per policy); commission £208.78 = 18.0% of gross with no Visibility Booster recorded for P06.** About £192.84 less net than an Airbnb sale (estimate).
   - PriceLabs has not registered it (13-20 Jan still open at £200 / £206). 19 nights remain open at £4,015, all under the 2-BR P25. Confirm the reopening and set a guest-paid floor, or revert (critical, day 18).
   - Last 30: 146 n / 34.8% / ADR £227.06 / RevPAR £78.93 (window roll only). **Next 30 handback-aware 76/209 = 36.4%** (72 - 4 rolled out + 8 sold).
2. **The unsynced Barking copy 1455 still sells over two paid stays:** 2-3 Jan and 15-17 Jan, same totals as 22-25 Dec (channel and comp-east agree). Block 2-4 and 15-18 Jan on 1455 today (critical, day 57).
3. **Reyhan saved 15 more entries on 25 Dec (two different IP addresses on one login).** One of yesterday's asks was applied (EW13 26 Dec min 2); the rest went the other way. Calls (a-reyhan-2312, confirm or revert):
   - **P12 (handback day 23): 25-27 Dec -10% and 10-14 Jan -10% (£922 -> £881). Decide: P12 continues (update policy) or close.**
   - **P11 3-14 Jan to -10% (-£61, including the Masters snooker week): revert all three ranges to -5% (+£97 list).**
   - **EW13 27-28 Dec -10%: recognised (over P75, below STLY); set 28 Dec min 1.**
   - **P14 minimum 565 -> 536 (special setup): confirm or revert; Smoobu still showed £565 at 06:55Z.** P06 25-26 Dec: numbers only.
4. **Scott Ellis NYE (arrival in 3 days, no booking for 27 days): one call, 29 Dec back to -5% only (£2,755 -> about £2,774).** The comp tool now reads fix-listing, so yesterday's 31 Dec / 1 Jan raises are withdrawn. The offer stays your separate call.
5. **The 25 Dec PriceLabs job skipped EW19, P04 and P08 (about 47 h without a push)**, which is why P04's 24 Dec sale reached PriceLabs only this morning. Today's job ran at 06:44-07:01Z and pushed listings nobody read. Ask PriceLabs support (row 8).
6. **The comps still reject the PriceLabs discounts, and the OBA is now cutting flats that are ahead of their market** (P20 -10% on 9-23 Jan, P05 -15% on 4 Jan). List, today's prices: **P04 January +£252 / +£186** and February +£77 / +£53; SEG 24 Jan-16 Feb +£605; P05 January +£342 and Valentine +£197; **P20 +£310**; P11 3-14 Jan +£97 and February +£99; EW13 February +£101 and 3 Jan +£10; P13 10-20 Jan +£80 (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb.

**Last 30 nights (26 Nov-25 Dec, 14 units with Smoobu history):** occupancy **34.8%**, ADR **£227.06**, RevPAR **£78.93**, revenue **£33,150.78**, **146 nights** (kpi_pack `portfolio_last30`; 25 Dec: 151 / £33,890.20 / 36.0% / £224.44 / £80.69).
- **Reconciliation (occupancy): window roll only.**
  - **25 Nov out: 9 n / £1,873.42** (P01 £152.13, P04 £150.99, P05 £621.47, P06 £201.96, P09 £102.71, P11 £140.34, P12 £202.47, P13 £127.08, P20 £174.27).
  - **25 Dec in: 4 n / £1,134.00** (P04 £115.00, P05 £646.85, P13 £168.15, P20 £204.00).
  - 151 - 9 + 4 = 146; £33,890.20 - £1,873.42 + £1,134.00 = £33,150.78 (exact).
  - Lapsed unsold 25 Dec: P06 £207, P11 £204, P14 £565 (continuing P12 £244; unmapped EW13 £207).
- **Last 365 (26 Dec 2025-25 Dec 2026): 2,324 n, £439,721.83**, occupancy 49.0%, ADR £189.21, RevPAR £92.67 (25 Dec: 2,323 / £439,017.08 / 49.0% / £188.99 / £92.52).
  - 25 Dec 2025 out: 2 n / £314.24. 25 Dec 2026 in (excl. P04, null in the pack): 3 n / £1,019.00.
  - 2,323 - 2 + 3 = 2,324; £439,017.08 - £314.24 + £1,019.00 = £439,721.84 (pack £439,721.83, 1p rounding).

**Next 30 (26 Dec-24 Jan), handback-aware: 76/209 = 36.4%, £18,764.09; ADR £246.90, RevPAR £89.78** (25 Dec: 72/209 = 34.4%, £18,867.22).
- 72 - 4 (25 Dec rolled out) + 8 (P06 sale) = 76; 209 - 7 + 7 = 209; £18,867.22 - £1,134.00 + £1,030.88 = £18,764.10 (1p rounding).
- **Continuing: 85/239 = 35.6%, £20,617.16** (25 Dec 81/239 = 33.9%).

**Next 60 (26 Dec-23 Feb), handback-aware: 98/395 = 24.8%, £23,381.44; ADR £238.59, RevPAR £59.19** (25 Dec: 94/396 = 23.7%).
- 94 - 4 + 8 = 98; 396 - 7 + 6 (23 Feb; P06 blocked) = 395.
- **Continuing: 107/455 = 23.5%, £25,234.51** (25 Dec 103/456 = 22.6%).

**Pickup: +1 booking / +8 n / +£1,030.88 room since 25 Dec, no cancellation** (reservations.csv, live Smoobu and PriceLabs agree): P06 Booking.com 13-21 Jan (£128.86 / n incl. VAT, made 25 Dec 21:18 Smoobu, lead 19 days). `total_gbp` is room only; cleaning (£129.00) is on top; commission £208.78.
- **7 days (made 20-26 Dec, mapped): 5 bookings / 29 n / £6,314.82** (P04 2 / 6 n / £630.35; P05 1 / 9 / £3,819.12; P06 1 / 8 / £1,030.88; P11 1 / 6 / £834.47), = kpi_pack `pickup_7d`. No cancellation in the window; unmapped 0.
- Net next 30: +8 n / +£1,030.88 (P06 only).

## What changed since 25 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): changed today by the P06 stay

**Method (unchanged, occupancy):**
- Stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` from `data/snapshots/2026-12-26/reservations.csv`, joined to the 26 Dec Smoobu pull.
- Cumulative. Handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (26 Dec) | 25 Dec |
|---|---|---|
| **Raised group, continuing** | **+105 n / +£25,476.45** | +97 n / +£24,445.57 |
| **Raised group, handback-aware** | **+95 n / +£23,434.35** | +87 n / +£22,403.47 |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, now 42 n / £8,986.55) | +53 n / +£14,447.80 (unchanged) | +53 n / +£14,447.80 |
| Raised, like-for-like, continuing | +63 n / +£16,489.90 (unchanged) | +63 n / +£16,489.90 |
| Unraised (P02, P08, P10, P14, P20) | +70 n / +£12,699.57 (P20 +61 / +£11,497.97, P08 +9 / +£1,201.60) | same |
| P04 (comparison) | +63 n / +£7,725.28 | same |
| P13 (comparison) | +31 n / +£4,992.51 | same |
| **Change since 25 Dec** | **+8 n / +£1,030.88 (P06 13-21 Jan, all on reopened nights), both views** | - |

| Ref | Net since 18 Oct (26 Dec) | Change vs 25 Dec |
|---|---|---|
| P01 | 0 / £0 | none; handed back after 20 Dec |
| P05 | +36 / +£12,400.07 | none |
| **P06** | **+48 / +£10,332.32** (like-for-like +6 / +£1,345.77) | **+8 / +£1,030.88** (Booking.com 13-21 Jan, £128.86 per night, reopened nights) |
| P09 | -3 / -£244.70 | none (handed back) |
| P11 | +3 / -£693.08 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** All of today's raised-group gain sits on reopened P06 nights, sold at the floor and below it after Booking.com's layers; like-for-like is unchanged. P11's net £ is still negative.
- **Context only (occupancy; 68 days each, by `booked_on`, current status):** raised group made **46 bookings / 213 n / £47,065.26** on 19 Oct-25 Dec (32 / 154 n / £34,507.69 still confirmed), vs **93 / 525 n / £113,374.99 on 12 Aug-18 Oct (70 / 382 n / £86,000.50)**. Not handback-aware and different seasons, so this does not isolate the price rise.

### Per property
| Ref | Change since 25 Dec |
|---|---|
| P01 | Handed back; pushed in wave (a) (07:33:44Z) and today (07:01:15Z) with no save |
| P02 | Intentional block; nightly push 26 Dec 00:11:44Z (23h59m49s); engine 25 Jan -£13, 10 Jan -£12; **Vrbo copy last push 24 Feb 2026 (304 days)** |
| P03 | Intentional block; Channex push 05:29:02Z (23h35m14s); engine -£97; below the 3-BR P25 on 11 of 12 dates (n 28, indicative) |
| P04 | **PriceLabs now holds the 15-18 Jan sale (06:45:19Z refresh)**; skipped the 25 Dec job (about 47 h without a push); **1455 still on sale over booked 2-3 Jan and 15-17 Jan (day 57)**; engine -£106; 19-31 Jan 12 of 13 nights under market P25; next 30 40.0%; rec base 200 -> 199; no save since 20 Dec |
| P05 | **Engine -£277: 29 Dec blocker £2,154 -> £1,979; 4-9 Jan -£154 (OBA -15%, DSO -8%)**; next 30 56.7% (Soft by window roll) |
| P06 | **Sold 13-21 Jan on Booking.com (£1,030.88 room = 0.642 of £1,606; 18.0% commission)**; not registered in PriceLabs; 19 open nights £4,015, 5 at £200; new unsellable 10-12 Jan; Reyhan 25-26 Dec -10% (26 Dec £219, unsellable); next 30 53.3% |
| P07 | Intentional block; wave (a) 07:33:30Z; today 07:00:57Z; numbers only |
| P08 | Handed back; skipped the 25 Dec wave; pushed 06:51:39Z |
| P09 | Handed back; wave (a) 07:34:02Z; three comps unpriced |
| P10 | Handed back; wave (a) 07:33:38Z |
| P11 | **Reyhan 3-7 Jan -8% -> -10%, 8-9 Jan and 10-14 Jan -5% -> -10% (£1,818 -> £1,757)**; 25 Dec +15% min 1, lapsed (£204); 30-31 Jan still min 3; pace -44.4% |
| P12 | Day 23; **Reyhan 25-27 Dec -10% min 2 and 10-14 Jan -10% (£922 -> £881)**, copied to the Vrbo copy; 25 Dec lapsed (£244); tonight £259 open; 51 open nights £10,369 |
| P13 | No save; engine 3064856 -£36 / 3090701 +£21; twins 3 Jan £160 vs £185 (OBA gap narrowing); 15-18 Jan P0 tenth day; 21-24 Jan -4.7% from the Airbnb 28-day layer; Monthly 25% on both (sixth day on 3090701) |
| P14 | **Minimum 565 -> 536 (Reyhan, 21:17:40Z, second IP address)**; PriceLabs £536 vs Smoobu £565 on 60 nights at 06:55Z; pushed 07:00:24Z; 25 Dec and tonight unsold |
| P15 | Not connected (t-unmapped); comp 1528442618668335413 unpriced 11 of 11 |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £158-£194 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | No save; **engine OBA -10% on 9-23 Jan (16-21 Jan £1,373 -> £1,248)**; 16-19 Jan P25 / -28.4%; 21-24 Jan P62 -> P25; **tonight still Blocked (£567)**; next 30 51.7% (roll) |
| Scott Ellis | No save; NYE £2,738 -> £2,755 (engine +£17); offer day 35 (card £1,983.60); recency on, no recency line; `recommend` now fix-listing; no Airbnb booking for 27 days |
| Eagle Wharf 13 | **26 Dec min 2 applied**; Reyhan 25-29 Dec -10% (27-28 Dec 242 / 296 -> 223 / 270); 25 Dec unsold; 28 Dec still min 2; 3-4 Jan card room £143.28 (< floor by £6.72); next 30 86.7% |
| Eagle Wharf 19 | Skipped the 25 Dec wave; pushed 06:44:22Z; 30 Dec 327 -> 340 (min 1); next 30 96.7% |

### Open plan items: status today
| Item | Status 26 Dec (evidence) |
|---|---|
| t-p04-doublebook | **Not fixed, day 57:** 1455 on sale over booked 2-3 Jan and 15-17 Jan, same totals (channel and comp-east agree) |
| a-p12-handback-0412 | **Day 23, undecided; cut again by hand** (25-27 Dec -10%, 10-14 Jan -10%); 51 open nights £10,369 |
| a-p06-reopen-0912 | **Day 18, unconfirmed; first reopened stay sold** (Booking.com 13-21 Jan, 0.642, 18.0% commission, booster question); PriceLabs has not registered it; 19 open nights £4,015 |
| a-airbnb-rules | **Day 58;** no new Airbnb booking; ledger £6,754.97 / £9,353.83; 13 of 14 |
| a-reyhan-2312 | **Updated:** 15 more entries on 25 Dec (P12, P11, P06, EW13, P14 minimum); two different IP addresses on one login |
| a-reyhan-2112 | **Partly applied:** EW13 26 Dec min 2 done; 28 Dec min 1, EW13 February 0%, P11 30-31 Jan not (fifth day) |
| a-reyhan-2012 | **Not reverted (sixth day)** |
| a-eaglewharf-0212 | **Day 25;** 26 Dec min 2 done; 28 Dec min 1, 3 Jan +26%, floor 165, offer, mapping still to do |
| t-scott-ellis-2011 | **Not applied; one call now about £2,774** (29 Dec -5% only) |
| a-p20-dec-0212 / a-reyhan-1912 | **Unchanged since 23 Dec; strengthened by the new OBA cut:** 3-7 / 16-23 / 27 Jan to 0%, 24-26 Jan -4% |
| a-discount-cut | **No cut removed; new or deeper cuts on P11 (3-14 Jan), P12 (10-14 Jan), EW13 (27-28 Dec)** |
| t-pl-push-1811 | **Day 39: 19/19 under 24 h at 07:00Z; interval 8/19; EW19 / P04 / P08 skipped the 25 Dec job (about 47 h)** |
| t-pl-1819dec-0412 | SEG recency still on; **OBA now cuts P20 (-10%) and P05 (-15%)**, both ahead of their market; P06 OBA Aggressive |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (sixth day on 3090701) |
| t-feb-compression-2312 | **Not applied (fourth day);** P13 20 Feb now on both twins |
| t-gapfill-2012 | Not applied; **P06 10-12 Jan added (numbers only)**; P11 25 Dec gap-fill done and lapsed |
| a-p12-hold | 6-9 Jan -10% -> 0% (+£89); **10-14 Jan now -10% -> 0% (+£98)** |
| a-tidy | **P04 calendar part fixed**; new: P06 13-20 Jan not in PriceLabs; P14 Smoobu / PriceLabs gap |

- **Closed today: 0.** The P04 calendar part of a-tidy and the EW13 26 Dec min-stay part of a-reyhan-2112 / a-eaglewharf-0212 are fixed, but each id stays open for its other parts. No open item is fully fixed or moot on today's data.
- **New today: 0.** Reyhan's 25 Dec entries, including the P14 minimum, are added to **a-reyhan-2312**; the P06 booking questions to **a-p06-reopen-0912**; the skipped wave to **t-pl-push-1811**; the P20 / P05 OBA cuts to **t-pl-1819dec-0412**. No done, dismissed or dropped id was reused.
- **Open: 64.**

## Actions - 2026-12-26

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (the double booking, P12, P06, hidden layers, EW13 tomorrow, SEG NYE in 3 days, Reyhan's saves, the push job). The rest follow by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 26 Dec, handback-aware). These are upper bounds; elasticity is not measured.
- **Channel factors** (channel §2, §7; comp-west 24 of 24 card fits):
  - Airbnb **0.765** with the night at lead 1-28 (to 23 Jan) and **0.900** at lead 29+ (from 24 Jan);
  - Scott Ellis and Eagle Wharf **0.720**;
  - **P11 (Booking.com only) 0.844** (the 1-7 Feb booking);
  - P04 sells on both channels, so it gets the booked share only.
- **Booked shares** (occupancy 26 Dec):
  - next 30: P04 0.400, P05 0.567, P11 0.267, P13 0.267, P20 0.517, Scott Ellis 0.800, EW13 0.867;
  - next 60: P04 0.200, P05 0.433, P11 0.233, P13 0.133, P20 0.373, Scott Ellis 0.400, EW13 0.667.

**Bounds** (`listings.csv` 26 Dec): P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; **P14 £536-2,000**; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 22 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P04 | **t-p04-doublebook (critical, day 57): block 2-4 Jan and 15-18 Jan on 1455 today**, then every night booked on 3562176, then unlist 1455 (or block every night) and map it to 3562176. Its 2-night stays break the 3-night rule. | Airbnb host > listing 1455876748739910219 > Calendar | **channel: 2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64 and 15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan £543.57 / £542.80 / £402.81 / £404.34 / £539.75 (06:59:40-07:00:32Z); comp-east: the same stays at £600 / £452 / £420 and £544 / £543 / £403 / £405 / £540 (06:57:30-06:57:45Z)** (conflict 7); Smoobu booked 24 Dec-4 Jan and 15-17 Jan; checkout not run | Not quantified (exposure: relocation on two booked, paid stays) | Corentin | 2026-12-26 |
| 2 | P12 | **a-p12-handback-0412 (critical, day 23) + a-reyhan-2312 (P12 part): decide today.** (A) Handed back: revert Reyhan's 2-9 Jan -10% (24 Dec), 25-27 Dec -10% and 10-14 Jan -10% (25 Dec; moot once closed); block 2699998 from tonight except the booked 28 Dec-6 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; Sync off on 2699998 and `_386e…`. (B) Continuing: update `policy.json handbacks.P12`, then row 23. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs 2699998 / `_386e…` > DSO / Sync; `policy.json` | pricelabs H2: **25-27 Dec -10% min 2 (12:25:30Z), 10-14 Jan -5% -> -10% min 2 (12:25:38Z), £922 -> £881; 27 Dec £262 unsellable; 25 Dec lapsed unsold; 51 open nights**; comp-east: bookable on 13 of 19 stays; occupancy continuing pace -48.0% | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 to next 30 | Corentin | 2026-12-26 |
| 3 | P06 | **a-p06-reopen-0912 (critical, day 18) + a-reyhan-2312 (P06 part): confirm or revert the reopening now that it has sold.** (A) Confirm: record in `policy.json intentional_blocks` that P06 is blocked from 31 Jan 2027 only; **state a guest-paid floor for 4-12 and 21-30 Jan** (the £200 Smoobu floor sold at £128.86 room on Booking.com); say whether OBA ("Aggressive") and Booking Recency act on these nights; **answer: is the Visibility Booster on for P06 in January?** (commission 18.0% of gross); confirm or revert Reyhan's 25-26 Dec -10%. (B) Revert: re-block the unsold 4-12 and 21-30 Jan in Smoobu, honour 13-21 Jan, remove the 25-26 Dec DSO. **Either way: refresh PriceLabs 3288517 so 13-20 Jan read booked.** | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > Min price / Customizations / DSO; Booking.com extranet > Reservations / Opportunities (booster) | occupancy / channel: **13-21 Jan room £1,030.88 = 0.642 of £1,606 (7 of 8 nights at £200), £334.22 below the weekly-15% figure, commission £208.78 = 18.0% of £1,159.88**; channel: about £192.84 less net than an Airbnb sale (estimate); comp-central: guest-paid £144.99 / n = kept P0 / wider P5; pricelabs C1: 13-20 Jan still open in PriceLabs; 19 open nights £4,015, 5 at £200, all under the 2-BR P25; new unsellable 10-12 Jan | Not quantified (a decision; P06 numbers only). At stake: 19 open nights, £4,015 list | Corentin | 2026-12-26 |
| 4 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 58) + t-ew-longstay-1812.** (a) Read the Airbnb breakdowns of P05 29 Apr-8 May, P04 15-18 Jan, EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan. (b) Read the Smoobu Airbnb Default pricing rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. (c) Then remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%; on EW13 / EW19 stop any last-minute rule on 28+ night stays. Keep visible weekly / monthly discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §2: no new Airbnb booking; **cards 0.765 within 28 days on P04 1657, P05, P06, P12, P13 x2, P20; 0.807 straddling; 0.900 at lead 29+**; comp-west 24 of 24 fits; **P13 21-24 Jan -4.7% on both twins with no PriceLabs cut (23 Jan entered the 28-day layer)**; 13 of 14 post-21 Oct Airbnb bookings below policy | **Realised £6,754.97 confirmed; £9,353.83 incl. estimates** (unchanged today) | Corentin | 2026-12-28 |
| 5 | EW13 P11 | **a-reyhan-2112 + a-eaglewharf-0212 (fifth day): today.** **EW13: hold 25-29 Dec at -10% (recognised); 28 Dec min 2 -> 1; 3 Jan DSO +20% -> +26% (199 -> about 209); 8-28 Feb -3% -> 0%** (8-22 Feb £3,261 -> about £3,362; e.g. 8 Feb 213 -> 220). **P11: 30 Jan min 2, 31 Jan min 1.** | PriceLabs 3593000 > DSO 28 Dec / 3 Jan / 8-28 Feb; PriceLabs 3064196 (+Vrbo copy) > DSO 30-31 Jan | market: **N1 27 / 28 Dec -14.8 / -2.5 vs STLY, £2 / £21 over the 1-BR P75; N1 February -12.0**; comp-central: **fix-listing on all 9 Christmas readings; 28-29 Dec est. £344 vs wider £362; 3 Jan raise +5%, card room £143.28 under the £150 floor; February P14-P20 kept, at least 0%**; occupancy: 28 Dec, P11 30-31 Jan unsellable | **£101 x 0.720 x 0.667 = £48** (February) + **£10 x 0.720 x 0.867 = £6** (3 Jan); min stays not quantified (28 Dec £270 list) | Corentin / Reyhan | 2026-12-26 |
| 6 | SEG | **t-scott-ellis-2011 + a-reyhan-2312 (SEG part), one call: DSO 29 Dec -8% -> -5% (589 -> about 608); hold 30 Dec (-8%, 545), 31 Dec (no DSO, 593), 1 Jan (-8%, 524), 2 Jan (-8%, 504).** NYE run £2,755 -> **about £2,774 (estimate)**, inside the 3-BR P75 on all five nights. The 20% Special offer (day 35) is your separate call; do not stack (if ended, skip this DSO change). | PriceLabs 3588993 > DSO 29 Dec; Airbnb 1823298025501355473 > Pricing > Discounts > Special offer | comp-central: **`recommend(0.57, 0.67)` fix-listing (was hold); NL P50-P75 on 5 of 5 nights (P75 634 / 632 / 608 / 559 / 520)**; market: **NW8 29 Dec 76.1% (+0.7 vs STLY), 31 Dec +4.5, 1 / 2 Jan +2.9 / +2.7 (narrowed)**; channel §4: card £1,983.60 vs Smoobu £2,755 (-£771.40); no SEG booking for 27 days (conflict 1) | **£19 x 0.720 x 0.800 = £11** (upper bound). Offer alternative, not additive: 0.18 x £2,755 x 0.800 = £397 | Corentin | 2026-12-27 |
| 7 | P12 P11 P06 EW13 P14 SEG P20 | **a-reyhan-2312 (updated): Reyhan's saves of 23, 24 and 25 Dec, confirm or revert.** **25 Dec (15 entries):** P12 25-27 Dec and 10-14 Jan -10% (row 2); **P11 3-7 Jan -10%, 8-9 Jan -10% min 3, 10-14 Jan -10% min 2 -> revert all to -5%** (row 15); P11 25 Dec +15% min 1 (moot); P06 25-26 Dec -10% (row 3); **EW13 25-29 Dec -10% min 2 (recognised; 28 Dec min 1 in row 5)**; **P14 minimum 565 -> 536 (special setup: confirm or revert; check Smoobu now shows £536)**. **24 Dec (carried):** P12 2-9 Jan -10%; SEG 29-30 Dec -8% (row 6). **23 Dec (carried):** P20 3-7 Jan -10% / 15-27 Jan -8% (row 12); SEG 31 Dec 0% / 1-2 Jan -8%. **Ask who else uses Reyhan's login (two different IP addresses on one login on 25 Dec).** | PriceLabs 2699998 / 3064196 / 3288517 / 3593000 / 3267077 / 3588993 / 3547481 > DSO / Min price; PriceLabs account users; Smoobu > Rates > 3267077 | pricelabs activity log (15 entries 25 Dec; 0 group / account); each 12:25-12:28Z save preceded its listing's push by 21-47 s; **P14 PriceLabs £536 vs Smoobu £565 on 60 nights at 06:55Z (kpi_pack sync line), pushed 07:00:24Z** | Sized in rows 6, 12 and 15 (SEG £11, P20 £120, P11 £22) | Corentin | 2026-12-26 |
| 8 | Portfolio | **t-pl-push-1811 (high, day 39).** (a) **Ask PriceLabs support what schedules the morning job** (25 Dec 07:31:28-07:34:02Z, 24h07m after 24 Dec in the same order, no log entry; today 06:44:22-07:01:27Z, 23h27m later) **and why EW19, P04 and P08 were skipped on 25 Dec (about 47 h without a push)**; why the P14 minimum-price save refreshed without pushing; whether Sync Now / Refresh All are logged. (b) State the rule: fixed nightly time, or every listing within 24 h. | PriceLabs support; PriceLabs > Account > Sync settings; `policy.json` | pricelabs: **19/19 under 24 h at 07:00Z; interval 8/19; EW19 / P04 / P08 47h27m55s / 47h27m29s / 47h25m07s (upper bounds); the skip delayed the P04 sale into PriceLabs by two days**; today's job pushed listings nobody read | Not quantified (the unlogged job moved about £681 off open nights today) | Corentin / Reyhan | 2026-12-28 |
| 9 | P04 | **a-p04-dec-0912 + a-reyhan-1912 + a-reyhan-2012 (P04).** **(a) DSO 4-14 Jan and 18 Jan -10% -> +5%** (12 n £1,517 -> **about £1,770**; e.g. 4 Jan 131 -> 153, 14 Jan 124 -> 145); **19-31 Jan -10% -> 0%** (13 n £1,672 -> **about £1,858**); min 3 kept. **(b) February: 1-17 Feb -5% -> -2%** (£2,426 -> about £2,503), **18-20 Feb -5% -> +5%** (166 / 167 / 168 -> **about 184 / 185 / 186**). **(c) 1-23 Feb min 4 -> 3: confirm or revert Reyhan's min 4.** **Stated override:** positioning supports +12% to +45% on 4-15 Jan; I stop at +5% / 0% (Barking January below STLY, 11.0% vs 14.3% and 10.4% vs 12.0%; the 4.0-rated comp at £109-£124 / n; quality line at the -15% cap). | PriceLabs 3562176 > DSO / min stay | comp-east: **4-15 Jan P25-P29, -24.0% to -31.2% vs comp median, ranges +12% to +45%; 21-25 Jan P25-P33 (+15% to +37%); 19-31 Jan 12 of 13 nights under market P25; 5-9 Feb P20 / -12.3%; 16-20 Feb -23.6% vs band**; `recommend` +10% / +5%; market: **Barking 18-20 Feb 29.9 / 29.9 / 28.6% (+23.2 / +22.9 / +21.3 vs STLY); EAG360 14 Jan +8.4**; pricelabs M4: 23 open nights at min 4 | (£252 + £86) x 0.400 + £100 x 0.200 + (£77 + £53) x 0.200 = **£181** (upper bound; 19-31 Jan split 6 nights in the 30-day window, 7 beyond) | Corentin / Reyhan | 2026-12-28 |
| 10 | SEG | **a-reyhan-2011 (SEG -4%): DSO 24 Jan-16 Feb -4% -> +5%** (24 n **£6,450 -> about £7,055**), with recency off (row 19). Do not stack with ending the offer. Also carried, confirm or revert: P05 / P20 February -2% (hold), P20 min 180. | PriceLabs 3588993 > DSO | comp-central: **24-28 Jan P0 / -36% kept (n 5), 29 Jan-2 Feb P0 / -31%, 12-16 Feb P0 / -31%, half term 15-18 Feb P0 / -34%; P14-P40 wider; NL 20 of 24 nights under the 3-bed P50, 0 under P25**; `recommend` raise +10% | £605 x 0.720 x 0.400 = **£174** (upper bound) | Corentin | 2026-12-28 |
| 11 | P05 | **a-reyhan-2012 (P05 January): DSO 4-9 Jan -8% -> 0%** (6 n, +£188) and **24-28 Jan -8% -> 0%** (5 n, +£153): 11 n **£3,932 -> about £4,274 (+£342)**. **21-23 Jan hold -8%.** Min stays as set. With row 19 (OBA -15% on 4 Jan). | PriceLabs 3166592 > DSO | comp-central (own cards): **4-7 Jan P0 / -9%, 4-11 P0 / -7%, 7-11 P0 / -9%, 8-11 P0 / -7% kept; at 0% every stay inside the +9.6% line (4.74 (43) vs 4.50 (17))**; NL 6 of 6 nights on 4-9 Jan under the 4-bed P50; market SJW January +3.1 vs STLY; pricelabs H7: engine -£154 on 4-9 Jan overnight (OBA -15%) | £188 x 0.765 x 0.567 + £153 x 0.900 x 0.433 = **£141** (upper bound) | Corentin | 2026-12-28 |
| 12 | P20 | **a-p20-dec-0212 + a-reyhan-1912 + a-reyhan-2312 (P20): DSO 3-7 Jan -10% -> 0%** (224 / 228 / 204 / 205 / 202 -> **249 / 253 / 227 / 228 / 224**; £1,063 -> about £1,181); **16-21 Jan -8% -> 0%** (£1,248 -> **about £1,357**; 16 Jan 217 -> 236, 17 Jan 198 -> 215); **22-23 Jan -8% -> 0%** (£452 -> about £491); **24-26 Jan -8% -> -4%**; **27 Jan -8% -> 0%** (211 -> about 229). 28-30 Jan hold. List about +£310. The OBA -10% on 9-23 Jan goes to row 19, not a DSO. | PriceLabs 3547481 > DSO | comp-west: **3-6 Jan P22 / -22.7%, 9.0% under the x0.85 line (same-id flat 281.00); 16-19 Jan P25 / -28.4%, 15.8% under; 21-24 Jan P62 -> P25 / -13.8%; 25-28 Jan P56 / +1.9% at -8%**; 16 Jan `reason` OBA -10%; market: **CW 3-6 Jan +8.5 / +4.6 / +5.2 / +2.9 vs STLY, 16-17 Jan +5.2 / +3.4, 27 Jan Genomics / Sabah +1.9 (compressed)** (conflict 4) | (£118 + £109 + £39) x 0.765 x 0.517 + (£26 + £18) x 0.900 x 0.373 = **£120** (upper bound) | Corentin | 2026-12-28 |
| 13 | P05 | **t-p05-valentine-2211 (stage 1, day 35): DSO 13-16 Feb -2% -> +10%** (421 / 397 / 395 / 396 -> about 473 / 446 / 443 / 445; **£1,609 -> about £1,806**). Min 4 kept. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central: **12-16 Feb £417.50 = P0 / -29% kept (n 2), P20 / -3% wider (n 5); 13-17 Feb P0 / -30%, P40 / -4%**; NL 4 of 4 nights under P50; market: SJW 13 / 14 Feb +17.3 / +11.7 vs STLY, **P05 14 Feb £6.4 under F** | £197 x 0.900 x 0.433 = **£77** (upper bound) | Corentin | 2026-12-28 |
| 14 | P13 | **t-p13-monthly25-0512 (high): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §5: 3-31 Jan **3064856 -£234.95, 3090701 -£242.30 vs 20%** (both 25.0%; sixth day on 3090701) | **About -£240 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-26 |
| 15 | P11 | **a-discount-cut (P11) + a-reyhan-2312 (P11): DSO 3-7 Jan -10% -> -5%** (145 / 142 / 149 / 144 / 151 -> **153 / 150 / 157 / 152 / 159**; £731 -> about £771); **8-9 Jan -10% -> -5%** (£318 -> about £336); **10-14 Jan -10% -> -5%** (138 / 135 / 145 / 145 / 145 -> **146 / 143 / 153 / 153 / 153**; £708 -> about £747); **7-16 Feb -2% -> +3%** (£1,947 -> **about £2,046**). Gated by row 26. | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **3-31 Jan `recommend` fix-listing (next 30 27% vs 34%): the 25 Dec cuts are not supported; 3-8 Jan list P25 / -17% kept; NL 5 of 5 nights 3-7 Jan under P25; 7-10 Feb P12 / -25%, 12-15 Feb P17 / -25%, 15-18 Feb P25 / -22%; raise +5%**; market: Masters snooker 10-17 Jan, Camden 12 Jan compressed, P11 £12.3 under F; Camden 3-7 Jan below STLY (conflict 2) | (£40 + £18 + £39) x 0.844 x 0.267 + £99 x 0.844 x 0.233 = **£41** (upper bound) | Corentin | 2026-12-28 |
| 16 | P05 P13 | **t-feb-compression-2312 (fourth day): price the compressed February nights only.** **P05 17-18 Feb DSO -2% -> +3%** (401 / 402 -> about 421 / 422); **P13 15-16 Feb +5% on both twins** (3064856 181 / 181 -> about 190 / 190; 3090701 176 / 175 -> about 185 / 184); **P13 20 Feb +5% on both twins** (3064856 189 -> about 198; 3090701 183 -> about 192). P04 18-20 Feb is in row 9. | PriceLabs 3166592 / 3064856 / 3090701 > DSO | market §4: **SJW 4-BR 17-18 Feb 23.8 / 24.4% (+1.6 / +0.1 vs STLY), 9-14% under the 4-BR P50; SB 15-16 Feb 18.1 / 14.9% vs F 11.2; SB 20 Feb 13.8 vs 11.8 (compressed), 3090701 £7.0 / 3064856 £4.9 under F**; comp-west: half term +5% not contradicted | £41 x 0.900 x 0.433 + (£36 + £18) x 0.900 x 0.133 = **£22** (upper bound) | Corentin / Reyhan | 2026-12-28 |
| 17 | P13 | **a-reyhan-2012 (P13) + a-reyhan-1612 (P13), twins distinct.** **Both: 3-7 Jan hold.** **3064856: 10-14 Jan -8% -> -5%; 15-20 Jan -5% -> 0%.** **3090701: 10-14 Jan -8% -> -6%; 15-20 Jan -5% -> -1%.** 21-31 Jan hold in PriceLabs (the 21-24 Jan fall is the Airbnb layer, row 4). Keep base 270. **Reject the tool's "lower -7%" on 3090701 5-7 Jan.** **Stated override of fix-listing:** see conflict 11. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: **10-13 Jan P22 / -19.3%, 5.1% under the line; 15-18 Jan P0 / -25.4% (tenth day), 12.3% / 15.3% under; 3-6 Jan P33 / P67, 14-23% over the line**; `recommend` fix-listing (lead -8); twins identical on 10-24 Jan today (policy `twin_listings`) | (£26 + £54) x 0.765 x 0.267 = **£16** (upper bound; £5 under a-reyhan-2012, £11 under a-reyhan-1612) | Corentin | 2026-12-28 |
| 18 | P20 P05 | **a-reyhan-0912. P20 26 Dec (tonight): say whether the block is intended** (Blocked in Smoobu £567 and PriceLabs +100% min 1 since 18 Nov; sixth day off Airbnb); after tonight it is moot, but remove the +100% DSO so it cannot recur. **P05 29 Dec (£1,979) +300% min 1 gap-blocker: confirm intent** (open on Airbnb at £1,513.93 room). | Smoobu > Calendar > 3547481; PriceLabs 3547481 / 3166592 > DSO | comp-west: wider one-night median £392.50 (n 14), CW 26 Dec 58% (STLY 72%); channel §10; pricelabs M7 | Not quantified | Corentin | 2026-12-26 |
| 19 | SEG EW13 EW19 P05 P11 P13 P20 P04 P06 | **t-pl-1819dec-0412 (engine layers).** (a) **SEG: Booking Recency off** (ON default; no booking for 27 days; no recency line yet: prevention). (b) **OBA -> Market Driven (or off) on 3547481 and 3166592 first: P20 OBA -10% on 9-23 Jan (next 30 51.7% vs 27%) and P05 OBA -15% on 4 Jan (56.7% vs 39%)**, then 3593000 / 3593001, 3064196, 3064856, 3090701, 3562176, 3288517 (P06 "Aggressive", part of row 3). (c) Booking Recency off on EW13, EW19, P11, 3064856, 3090701. (d) Orphan factor off on EW (3 Jan orphan -20%). (e) SEG min-stay profile (14 open nights at min 4 inside 2 months): does the pack rule apply? | PriceLabs > each listing > Customizations | comp-west 16 Jan `reason` (OBA -10%); pricelabs 4 Jan `reason` (OBA -15%) and `get_customizations` 3588993 / 3288517; comp-central EW `reason`; **about £681 of unlogged cuts on open nights overnight** (P05 -£277, P20 -£182, P04 -£106) | Not quantified (removes engine cuts the comps reject; P20 OBA offset upper bound about £205 list, about £81 expected = £205 x 0.765 x 0.517) | Corentin / Reyhan | 2026-12-28 |
| 20 | P11 EW13 SEG P20 P05 | **t-gapfill-2012.** Min stay 1 on the last open night of a run when the next night is a check-in (price unchanged): **P11 30 Jan min 2 / 31 Jan min 1 (row 5), EW13 28 Dec (row 5), SEG 2 Jan, P20 7 Jan and 30 Jan, P05 11 Jan, 28 Jan and 5 Feb; P05 27 Jan min 3 -> 2.** Not on P04 (policy min 3; 13-14 Jan), P06 (numbers only; 26 Dec, 10-12 Jan, 29-30 Jan), P12 (handback) or P14. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy unsellable-arrival table (0 true orphans); pricelabs M4 | Not quantified (each night sells only as a single; e.g. P20 7 Jan £202, SEG 2 Jan £504, P05 11 Jan £393) | Corentin / Reyhan | 2026-12-28 |
| 21 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan (record carries "Cancellation Host Fee" / "Cancellation Payout" elements while typed as a booking; occupancy); EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 4) | Corentin | 2026-12-28 |
| 22 | EW13 EW19 | **a-eaglewharf-0212 (day 25), rest of the setup.** Minimum price 150 -> 165 on both; end the 20% offer (your call); EW19 30 Dec £340 min 1: hold; map 3593000 / 3593001 as P21 / P22. | PriceLabs 3593000 / 3593001 > Min price; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts; `id_map.json` | channel §3: **EW13 3-4 Jan card room £143.28, £6.72 under the floor**; comp-central EW19 30 Dec wider P60 / +4% (n 5) | Not quantified (setup; DSO effect in row 5) | Corentin | 2026-12-28 |
| 23 | P12 | **a-p12-hold (only if row 2 = continuing), updated.** **6-9 Jan -10% -> 0%** (£800 -> about £889; +£89); **10-14 Jan -10% -> 0%** (£881 -> about £979; +£98); 26-28 Dec and from 15 Jan hold. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: **6-9 Jan P0 / -19.9% (range +6% to +25%); 8-11 Jan P0 / -21.6%; 10-13 Jan P17 / -15.1% (room £175.67 just under 176-207); `recommend` 30 d raise +5%**; market: Mile End 10-14 Jan -11.1 to -18.9 vs STLY (conflict 6) | Not quantified (conditional; if continuing, (£89 + £98) x 0.765 x 0.300 = £43 upper bound) | Corentin | 2026-12-26 |
| 24 | P20 | **t-p20-guests-1911 (confirm or revert, day 38).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | comp-west: Airbnb capacity 6 | Not quantified | Corentin | 2026-12-28 |
| 25 | P11 P20 P13 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec; P20 base 330 vs policy 350; P13 base 250 not in policy; the OBA prices the P13 twins as separate listings (3 Jan £160 vs £185; gap narrowing as 3090701's OBA moved -6% -> -10%). | `policy.json` | pricelabs M3; comp-west 3 Jan `reason` pull | Not quantified (record) | Corentin | 2026-12-28 |
| 26 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 15. | `policy.json` | 1-7 Feb booking; 3-24 Jan 22 open nights | Not quantified (decision) | Corentin | 2026-12-28 |
| 27 | SEG | **t-seg-bcom-1812 + t-seg-bcom-1112 + t-seg-fee-1312 (day 14).** Booking.com test on **29 Dec-2 Jan, 2 adults** (expected Standard £678 / £627 / £682 / £603 before promotions); if missing: Room 1770470801 rate plans (min stay, min stay from arrival, max stay, min advance, CTA / CTD); Smoobu resend availability; Partner Support. Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §4, §10, §12: WAF 07:01:45Z; SEG card cleaning £165 vs £150 | Not quantified (Booking.com); £15 per stay (fee) | Corentin | 2026-12-27 |
| 28 | P11 P12 P04 P06 | **a-p11-bcom-stack + t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the **P06 13-21 Jan** and P11 1-7 Feb reservations (which plan and promotions stacked to 0.558 / 0.733 of Standard; whether the 8-night P06 stay sold on the Weekly plan) and the P11 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu); the cancelled P12 20-28 Dec (fee or payout); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans | channel §1, §12: **P06 0.642 of Smoobu, £52.64 net per £100**; P11 0.844 of Smoobu, £71.72 net per £100; Booking.com since 24 Oct 37 / 20 / 17 (yesterday 36 / 19 / 17 plus the P06 stay; recount NOT CHECKED) | Not quantified | Corentin | 2026-12-28 |
| 29 | SEG P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 29 / 30 / 31 Dec / 1 Jan £678 / £627 / £682 / £603; P06 13-20 Jan £230 x 7 + £237 (the reservation's per-night Standard).** | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §12: **0 of 5** (WAF 07:01:45Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-28 |
| 30 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-28 |
| 31 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2026-12-28 |
| 32 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-28 |
| 33 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (sixteenth day); 250 not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 10-13 Jan P22, 15-18 Jan P0 at 270 with DSOs; +26.8% vs P50 £213 | Not quantified | Corentin | 2026-12-28 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (live: 3-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; **1-24 Feb min 4**, 17 open nights at min 4 inside two months; half term 15-18 Feb not offered, comp median £281.00 (n 11)). 7 Jan and 30 Jan are unsellable arrivals (row 20). | `policy.json`; PriceLabs 3547481 | pricelabs M4; comp-west | Not quantified | Corentin | 2026-12-28 |
| 35 | P06 P13 P20 | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)** (review gaps -3 / -4); read **P20's sixth review (5.0 from 6)**; send review requests after the December stays. | Airbnb > Reviews | comp-central / comp-west: comp medians 4.675 / 4.76 / 4.705 | Not quantified | Corentin | 2026-12-28 |
| 36 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 4) | Corentin | 2026-12-28 |
| 37 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? The P05 29 Apr-8 May booking paid 0.7225, which fits a hidden early-bird 15% (row 4), not the visible 12%. | Airbnb P05 > Discounts; Smoobu > Channel Manager > Airbnb > 3166592 | channel §7: 0.7225 = 0.85 x 0.85 (carried) | carried per stay; -£673.98 on that booking (inside row 4) | Corentin | 2026-12-28 |
| 38 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 4, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 24 of 24 cards fit 0.765 / 0.900 + £150 | About £87 per 5-night stay (carried) | Corentin | 2026-12-28 |
| 39 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0% (it took £88.13 off the 15-18 Jan booking). | Airbnb > 1657859794156786222 > Discounts | channel §2: 1657 4-7 / 12-15 / 19-22 Jan 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-28 |
| 40 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, 304 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-28 |
| 41 | Portfolio | **t-comps.** No replacement today (all pages HTTP 200); P09 49956451 / 52679401 (sixth day) and 1501211872839579235, and P15 1528442618668335413 unpriced (no inventory, not replaced). Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-west; comp-east; comp-central; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-28 |
| 42 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission (P06 13-21 Jan: £208.78 = 18.0% of £1,159.88), a-reyhan-1312 (P05 base 580; P04 200 vs 220; P20 330 vs 350), t-p20-delivery, a-p04-monthly, a-amenities, a-tidy (P06 13-20 Jan not in PriceLabs; P14 Smoobu / PriceLabs gap; pack timing), a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried; occupancy; pricelabs C1, C2, M5 (a-tidy) | Not quantified | Corentin | 2026-12-28 |

- **a-tidy:** P04 calendar now holds 15-18 Jan (fixed); **P06 13-20 Jan sold but open in PriceLabs** (`occupancy_next_30` 27% understated; `rate_leak_next_30` misses it); P14 PriceLabs £536 vs Smoobu £565; kpi_pack P12 check still says "no PriceLabs prices pulled" (prices.csv has P12 rows); the pack was built before market / comps / channel_checks were written; Smoobu pagination fault day 30; SEG / EW13 / EW19 still not in `id_map` / `reservations.csv`; seven `pricelabs_other` ids in `id_map` no longer exist in PriceLabs.

## Top 5 for today
1. **Close the double booking now: block 2-4 Jan and 15-18 Jan on the unsynced Barking listing 1455** (day 57; both sections found it bookable at the same totals as 22-25 Dec), then unlist or map it.
2. **Decide the critical items:** P12 day 23 (cut again: 10-14 Jan -10%; continues or close); **P06 day 18: the reopened nights sold 13-21 Jan on Booking.com at 0.642 (£128.86 / n, 18.0% commission, no booster recorded): confirm and set a guest-paid floor, or revert; make PriceLabs show 13-20 Jan booked**; read the Airbnb rules behind 0.765 / 0.7225 / 0.68 (day 58); set both P13 Monthly discounts to 20%.
3. **Scott Ellis NYE (arrival in 3 days, no booking for 27 days): one call, 29 Dec -8% -> -5% only (£2,755 -> about £2,774); hold 30 Dec-2 Jan.** The comp tool now reads fix-listing, so 31 Dec +2% and 1 Jan -3% are withdrawn. The 20% offer is your separate call; do not stack.
4. **Reyhan's 25 Dec saves (a-reyhan-2312): confirm or revert all 15; P11 3-14 Jan back to -5% (+£97 list, Masters week included); EW13 -10% recognised, 28 Dec min 1 (arrival tomorrow); P14 minimum 536 (special setup) and check Smoobu got it; P11 30 Jan min 2 / 31 Jan min 1.** Ask PriceLabs why the 25 Dec job skipped EW19 / P04 / P08 and who else uses the login (two different IP addresses on one login).
5. **Undo the PriceLabs discounts the comps reject, and stop the OBA cutting flats ahead of their market:** P04 January +5% / 0% (+£252 / +£186) and February -2% / +5% on 18-20 Feb; SEG 24 Jan-16 Feb +5% (+£605); P05 January 0% (+£342) and Valentine +10% (+£197); P20 3-7 / 16-23 / 27 Jan 0% and 24-26 Jan -4% (+£310); EW13 February 0% (+£101) and 3 Jan +26%; P11 February +3% (+£99); P13 10-20 Jan (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb; OBA Market Driven on P20 and P05.


## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §2, §7; comp-west 24 of 24 card fits):
    - **0.765** with every night inside 28 days;
    - **0.807** on a stay that crosses the 28-day line (P05 22-25 Jan);
    - **0.900** at lead 29-60;
    - **0.7225** at lead 126 on a 9-night stay (carried);
    - **0.800 at lead 0** (EW13 26-28 Dec);
    - **0.720** Scott Ellis and both Eagle Wharf flats (hidden 0.9 x Special offer 20%);
    - **0.680** paid on the EW long stays;
    - **0.750** on P13 28-night stays on both listings (Monthly 25%).
  - **The layer now also moves our comp position on its own:** P13 21-24 Jan fell 4.7% (P25 -> P12) with no PriceLabs change as 23 Jan entered the 28-day window (comp-west).
  - **Owner net per £100 Smoobu** (channel §9): Airbnb model £84.50; observed £76.05 / £68.19 / £67.60 / £64.64 / £60.84 at 0.900 / 0.807 / 0.800 / 0.765 / 0.720; P05 long-lead booking £61.05; EW long stays £57.46; Booking.com model £97.75, **paid on P06 13-21 Jan £52.64** and on P11 1-7 Feb £71.72; Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, weekly stays at exactly 0.85 and monthly at 0.80, by 2026-12-31** (rows 4, 14, 21, 37-39).
- **Engine-side and manual discounts (your direction).**
  - Overnight, with no setting change, the engine took **about £681** off sellable open nights (P05 -£277, P20 -£182, P04 -£106, P11 -£45, P13 -£36, P06 -£21, SEG -£14; +£92 of rises). **The OBA is now a discount on two flats ahead of their market** (P20 -10%, P05 -15%). Reyhan's 25 Dec saves cut a further **£61 on P11 3-14 Jan, £60 on P12, £45 on EW13 27-28 Dec** and £29 a night on P14 in PriceLabs.
  - **Live PriceLabs cuts:** -10% P04 4-31 Jan, P20 3-7 Jan, P12 2-9 / 10-14 / 25-27 Dec, P11 3-14 Jan, EW13 25-29 Dec, P06 25-26 Dec; -8% P05 4-9 / 12-31 Jan, P13 3-7 / 10-14 Jan, P20 15-27 Jan, SEG 29-30 Dec and 1-2 Jan; -6% P20 10-14 Jan; -5% P04 1-23 Feb, P13 15-20 Jan, P12 15 Jan-28 Feb, P20 31 Jan; -4% SEG 4 Jan-28 Feb, EW13 4-7 / 10-14 Jan; -3% EW13 8-28 Feb; -2% P11 15 Jan-28 Feb, P05 / P20 February, EW13 8-9 / 15-31 Jan. Booking Recency ON on SEG and P06; OBA "Aggressive" on P06; OBA -10% / -15% seen on P20 / P05.
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2026-12-31 (rows 7-19).
- **Mid-term (28+ nights) pipeline.**
  - EW sold 87 nights into N1's softest month (February now **-12.0 vs STLY**).
  - The same holes exist on **P04 4-14 / 18-31 Jan (Barking January 10.4-11.0%), P11 3-24 Jan (22 open n), P13 January (22 open n), P05 21-28 Jan**, and **P06 4-12 / 21-30 Jan if confirmed (19 n)**.
  - **Play:** once row 4 stops the inside-28-days and early-bird layers and row 14 sets both P13 Monthly discounts to 20%, keep the policy monthly 20% visible and add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on P04 or P13 by 2027-01-15.
  - 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.**
  - **New: P06 13-21 Jan at 0.642 of Smoobu (about 0.558 of Standard), the first Booking.com booking since the P11 1-7 Feb stay (21 Dec).** It netted £52.64 per £100 against £64.64 on a 0.765 Airbnb card: on this stay the stacked promotions cancelled the +15% markup and more (break-even 1/1.15 = 0.870 of Standard). Policy keeps the promotions. **The play is the extranet breakdown (row 28)** and, for P06, the booster answer (row 3).
  - **Target:** cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 27-29).
- **Distribution.** Nights offered that are not ours or not sellable:
  - **1455 sells two booked stays (2-3 Jan and 15-17 Jan) and takes 2-night stays (row 1)**;
  - P12: 51 open nights on Airbnb (13 of 19 stays bookable), still being cut by hand (row 2);
  - **P06: 19 reopened nights unconfirmed; 13-20 Jan sold but open in PriceLabs (row 3)**;
  - **unsellable arrivals** (row 20): P11 30-31 Jan; EW13 28 Dec; SEG 2 Jan; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; policy / numbers only: P04 13-14 Jan, P12 27 Dec, **P06 10-12 Jan (new)**, 26 Dec and 29-30 Jan;
  - P20 26 Dec (tonight) closed by an unexplained block (row 18).
  - **Target: 0 by 2026-12-28.**
- **Airbnb monitoring** (made in the last 14 days vs the 14 before, mapped; channel §11): **5 / 30 n / £212.08 per n vs 6 / 36 / £201.33.** The rise is mix (one 9-night April P05 stay). **Excluding P05: £121.11 vs £174.68 per night (-30.7%).** No Airbnb booking was created on 25 Dec. Scott Ellis none for 27 days. Unsynced 1455: NOT CHECKED (its bookings are not in Smoobu).
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median.
  - **Today:** SEG NYE P17 / -32% band (kept n 0); SEG late January / February P0 kept (-31% to -36%); EW13 26-28 Dec wider P67 / +23%; EW13 3-4 Jan card wider P91 / +47% but room part under the floor; EW February P14-P20 kept; EW monthly sold at 0.68.
  - **Target:** -10% or better and no card under the floor, by 2026-12-31 (rows 5, 6, 10, 22). Then 3 reviews each by 2027-01-31.
- **Review score** (Airbnb, ours vs comp median; no rating changed today):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.80 (25) |
  | P13 3090701 / 3064856 | 4.46 (13) / 4.21 (14) | 4.76 (17) |
  | P06 | 4.36 (14) | 4.675 (36.5) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | **P05** | **4.74 (43)** | 4.50 (17) |
  | **P20** | **5.0 (6)** | 4.705 (20) |
  | Scott Ellis | 0 reviews | 4.88 (36) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.81 (35.5) |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 quality cap binds** on P12, synced P04 and 3064856; 3090701 -0.12; P06 -0.126. **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its January reverts stop at 0% and 21-23 Jan holds (row 11). **P13's and P11's `recommend` is fix-listing on every January stay: the rating gap and conversion, not price, is what the tool says to fix.**
  - **Fixes:** read and answer the recent reviews (row 35); map 1455 to keep its 26 reviews (row 1); send review requests after the December stays (P13, P04, EW13, P06, P05, P11, P20, EW19 from 31 Dec).
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - EW13's Christmas gap is 0 reviews plus min stays (fix-listing on all 9 readings; row 5). P11 January, P13 every stay and SEG NYE are fix-listing in `recommend`.
  - P13: twin visibility rotation continues (3090701 not returned on 10-13 Jan; cause NOT CHECKED), and the OBA prices the twins apart (row 25). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 24); P04 / P20 February weekends not offered at min 4 (rows 9, 34).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60** (occupancy; mapped and unmapped).
  - **Min 4+ on open nights inside 2 months** (pricelabs M4): **P04 23 (1-23 Feb; row 9)**, P20 17, SEG 14, P05 14, P06 11, P13 9 each, EW13 4; 24 Feb min 3-4 vs the policy's 5 from 2+ months ahead.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £52.64 on today's P06 Booking.com stay and £64.64 on a 0.765 Airbnb card.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£73.7 over 14 unit-nights** (25 Dec £64.0 / 15); **£50.7 over 12 excluding the two N1 lines below STLY.** Largest: **EW13 27 Dec £16.3 (below STLY: no raise), P11 12 Jan Masters £12.3 (row 15 restores -5%), 3090701 20 Feb £7.0 (row 16), P05 14 Feb £6.4 (row 13)**, P13 14 Mar £5.0 / £5.0 (optional), 3064856 20 Feb £4.9 (row 16), P11 3 Jan £3.9 (row 15), P04 14 Jan £2.2 (row 9).
  - **Half term (same test): £96.2 over 13 unit-nights** (25 Dec £102.4 / 12); rows 9, 13, 16 price the compressed ones.
  - **Higher-than-default list (market): £419** (SEG £59 + P11 £62 + P04 £53 + P20 £150 + P05 £41 + P13 £54), before occupancy and channel factors. The rows above take less on SEG (£19) and P11 10-13 Jan (-5%, not 0%) for the reasons in conflicts 1 and 2.
  - **Next (verified 26 Dec):** darts R3-R4 27-30 Dec; **NYE (NW8 73.6% vs F 53.8, +4.5 vs STLY; SEG 593 vs F 476.5)**; darts QF / SF 1-2 Jan and Arsenal v Ipswich 2 Jan; darts final 3 Jan; Arsenal v Brentford 5 Jan 19:30; **Masters snooker, Alexandra Palace 10-17 Jan**; EAG360 ExCeL 12-14 Jan; Anirudh / aespa O2 15-16 Jan; MegaCon / Arsenal v Newcastle 23 Jan; Genomics / Arsenal v Sabah 27 Jan; BLOK3 O2 29 Jan; **Jack Whitehall O2 Sat 30 Jan (conflict resolved)**; Arsenal v Liverpool 7 Feb; Cisco Live 8-12 Feb; England v France 14 Feb; half term 15-19 Feb; Charli XCX O2 19-20 Feb; England v Italy 20 Feb; Tech Show 10-11 Mar; **C2C O2 12-14 Mar; England v Scotland 13 Mar; St Patrick's Festival 14 Mar (new, listed)**; Carabao Cup final 21 Mar; Easter holidays from 26 Mar.
  - **UNVERIFIED (dropped):** Disney On Ice, Five Finger Death Punch, Two Door Cinema Club (not re-found today), exact ExCeL motoring-launch dates, Lunar New Year 2027, UCL knockouts. wst.tv, theo2.co.uk, excel.london and sixnationsrugby.com are outside the network allowlist (search summaries only).

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (26 Nov-25 Dec, 14 units) | **34.8%** (146 n; 25 Dec 36.0%, 151 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£227.06** (25 Dec £224.44) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£78.93** (25 Dec £80.69) | £129 | 2026-12-31 |
| Revenue, last 30 | **£33,150.78** (146 n; window roll: 25 Nov out 9 n / £1,873.42, 25 Dec in 4 n / £1,134.00) | - | - |
| Last 365 | **2,324 n / £439,721.83** / 49.0%, ADR £189.21, RevPAR £92.67 (25 Dec 2,323 / £439,017.08 / 49.0% / £188.99 / £92.52) | - | - |
| Booked next 30 (Smoobu, occupancy) | **36.4%** (76/209, £18,764.09) handback-aware (25 Dec 34.4%); continuing **35.6% (85/239, £20,617.16)** | each unit at least market + 10 pts | 2026-12-31 |
| Booked next 60 (Smoobu) | **24.8%** (98/395, £23,381.44; 25 Dec 23.7%); continuing **23.5% (107/455, £25,234.51)** | at least market + 10 pts | 2026-12-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£246.90 / £89.78**; next 60 £238.59 / £59.19 | RevPAR up with occupancy held | 2026-12-31 |
| Pickup | **+1 booking / +8 n / +£1,030.88 room since 25 Dec (P06 Booking.com), no cancellation**; 7-day **5 bookings / 29 n / £6,314.82** | at least 10 bookings a week, net positive | 2026-12-30 |
| P04 forward | **40.0% (12/30), Soft** vs market 20% (PriceLabs now includes the 15-17 Jan sale) | 60%+ | 2026-12-31 |
| P05 forward | **56.7% (17/30), Soft** vs 39% (window roll) | 65%+ | 2026-12-31 |
| P11 forward | **26.7% (8/30), Soft** vs 34%; next 60 23.3%; pace 30 **-44.4%** (STLY incomplete) | at least market + 10 pts | 2026-12-31 |
| P13 forward | **26.7% (8/30), Soft** vs 32%; 15-18 Jan P0 (tenth day); pace -11.9% | 3-24 Jan at least market + 10 pts | 2026-12-31 |
| P20 forward | **51.7% (15/29), Soft** vs 27% (26 Dec blocked) | 60%+ at ADR not below P25 | 2026-12-31 |
| P06 (reopened) | **16/30 = 53.3%** vs market 38%; 13-21 Jan sold at 0.642 (£128.86 / n, 18.0% commission); 19 open nights £4,015, 5 at £200; unconfirmed | decision recorded | 2026-12-26 |
| Scott Ellis forward (unmapped) | **80.0% (24/30)** vs NW8 35%; NYE £2,755 open (card £1,983.60) | NYE sold at about £2,774 | 2026-12-29 |
| Eagle Wharf forward (unmapped) | **EW13 86.7% (26/30); EW19 96.7% (29/30)** (both on long stays at 0.68) | EW13 26-28 Dec run sold | 2026-12-28 |
| Lapsed unsold | 25 Dec: mapped P06 £207, P11 £204, P14 £565; continuing P12 £244; unmapped EW13 £207. Tonight open: EW13 £221 (min 2), P06 £219 (unsellable), P14 £565; P12 £259 (continuing) | 0 avoidable | 2026-12-27 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -48.0% (30 d)** | decision recorded | 2026-12-26 |
| 18 Oct raised flats, net since rise | **+105 n / +£25,476.45 continuing; +95 / +£23,434.35 handback-aware** (+8 / +£1,030.88 today, P06 reopened nights); like-for-like +53 / +£14,447.80 and +63 / +£16,489.90 (unchanged); P04 +63 / +£7,725.28; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57 | positive without P05 and reopened P06 | 2026-12-31 |
| Booking.com since 24 Oct | **37 / 20 / 17** (36 / 19 / 17 plus the P06 stay; recount NOT CHECKED) | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com paid vs Smoobu | **P06 13-21 Jan 0.642 (about 0.558 of Standard, £52.64 net per £100); P11 1-7 Feb 0.844 (0.733 of Standard)** | size recorded per promotion | 2026-12-28 |
| Booking.com markup applied | **NOT CHECKED (WAF 07:01:45Z); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-28 |
| Airbnb hidden layers | **£6,754.97 confirmed / £9,353.83 incl. estimates, day 58** (no new Airbnb booking); 13 of 14 post-21 Oct bookings below policy | 1.00x before visible discounts; weekly 0.85; monthly 0.80 | 2026-12-31 |
| P13 Monthly discount | **25% on both listings** (sixth day on 3090701) | 20% (policy) | 2026-12-26 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-28 |
| Engine cuts with no setting change (overnight) | **about £681** (P05 -£277, P20 -£182, P04 -£106, P11 -£45, P13 -£36, P06 -£21, SEG -£14) | £0 (Market Driven, recency off) | 2026-12-31 |
| Manual cuts saved 25 Dec (a-reyhan-2312) | **15 entries**: P11 3-14 Jan -£61, P12 -£60, EW13 27-28 Dec -£45, P14 minimum -£29 a night; EW13 26 Dec min 2 (applied ask) | each confirmed or reverted | 2026-12-26 |
| PriceLabs refresh | **t-pl-push-1811 day 39: 19/19 under 24 h at 07:00Z; interval 8/19; EW19 / P04 / P08 about 47 h**; wave (a) unlogged (24h07m, then 23h27m) | rule decided; trigger explained; 3 clean mornings | 2026-12-28 |
| PriceLabs = Smoobu (mapped open nights) | **P14 60 nights £29 apart (£536 vs £565 at 06:55Z)**; 0 elsewhere over £2; **P06 13-20 Jan booked in Smoobu, open in PriceLabs**; 3090701 / SEG / EW unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 10-24 Jan; £25 apart on 3 Jan (OBA)**; rows 16-17 make them distinct on every changed night | always different (policy) | 2026-12-28 |
| Unsellable nights (next 60) | **0 orphans; 11 unsellable arrivals outside policy / numbers-only nights** (+ P04 13-14 Jan policy; P06 26 Dec, 10-12 and 29-30 Jan numbers only) | 0 outside policy | 2026-12-28 |
| Barking two-listing risk | **1455 sells booked 2-3 Jan and 15-17 Jan and takes 2-night stays (day 57; two sections agree)** | 0 | 2026-12-26 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-31 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P17 / -32% band; SEG late January P0 kept; EW13 26-28 Dec wider P67; EW13 3-4 Jan room part £143.28 (< floor); EW February P14-P20 kept; EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-31 |
| Missed compression | **£73.7 / 14 unit-nights** (£50.7 / 12 excluding N1 below STLY); half term £96.2 / 13 | under 5 nights and under £30 | 2026-12-31 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-31; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; P20 5.0 (6); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:01:45Z; not retried, not bypassed). Unverified: **which plan and promotions made the P06 13-21 Jan stay 0.558 of Standard**, whether the Visibility Booster is on for P06, the promotions behind P11's 0.733, Scott Ellis bookability, Standard vs Smoobu (+15%), plan minimums and fees, how P06 4-30 Jan displays. Source: Booking.com extranet > Reservations, Opportunities and Room 1770470801 rate plans (rows 3, 27-29).
2. **Schedule of the morning job** (25 Dec 07:31:28-07:34:02Z, 24h07m after 24 Dec; 26 Dec 06:44:22-07:01:27Z, 23h27m later) and **why EW19 / P04 / P08 were skipped on 25 Dec**: UNKNOWN. `get_user_logs` does not list Sync Now / Refresh All. Why the P14 minimum-price save refreshed without a push: UNKNOWN. Source: PriceLabs support (row 8).
3. **P06:** PriceLabs has not ingested the 13-21 Jan stay (last refresh 25 Dec 12:27:25Z). Who moved the Smoobu block on 23 Dec (16:33:57 Smoobu): NOT CHECKED. What the 27 Dec-4 Jan record's cancellation price elements mean: NOT CHECKED. What "modification of booking" on the new stay modified (21:21:34 Smoobu): NOT CHECKED. Booking.com display of 13-20 Jan, Vrbo, Agoda: NOT CHECKED. Source: PriceLabs 3288517 after the next refresh; Smoobu activity / you; Booking.com extranet (row 3).
4. **P14:** whether Smoobu now holds £536 after the 07:00:24Z push: NOT CHECKED (60-night gap of £29 seen at 06:55Z). Source: Smoobu > Rates > 3267077 (row 7).
5. **Engine causes:** `reason` was pulled on SEG 29 Dec-2 Jan, EW13 27 Dec-3 Jan, P05 4 Jan, P20 16 Jan and 3090701 3 Jan only. That the P20 OBA -10% covers 9-23 Jan and was about 0% yesterday is an inference from the uniform move. P04 -£106, P11 -£45, P13 3064856 -£36 and the lead-14 / lead-29 steps: NOT CHECKED. Source: PriceLabs `get_listing_prices` with `reason`; Customizations (row 19).
6. **Other authors not in the data:** who changed P13 3090701 Monthly 20% -> 25%; who created the P20 26 Dec Smoobu block; whether anyone besides Reyhan uses the PriceLabs login (25 Dec: two different IP addresses on one login). Source: Airbnb host activity; Smoobu activity; PriceLabs account users / you (rows 7, 14, 18).
7. **1455:** checkout step not run (client-side widget), so bookability is NOT VERIFIED; its fees, its own bookings (not in Smoobu) and why 1-4 Jan and 2-3 Jan are not returned: NOT CHECKED. Source: Airbnb host > 1455 calendar (a one-line screenshot of 2-5 and 15-18 Jan settles it) (row 1).
8. **EW long stays and the Airbnb layer:** no open EW 28-night run to reproduce the 0.68; EW19's -£1,183.20 is an estimate; the 0.765 / 0.807 / 0.900 / 0.800 / 0.7225 tiers are inferred from exact fits, not read as settings. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb > Default pricing rules (row 4).
9. **Refresh:** `last_date_pushed` keeps only the latest push, so every interval (including the 47 h on EW19 / P04 / P08) is an upper bound. Whether the Vrbo copies are live: NOT CHECKED. Other agents' PriceLabs call times today: NOT CHECKED, so the read-coincidence test is partial. Source: PriceLabs > Account > Sync settings; Vrbo host dashboard (rows 8, 40).
10. **P12:** owner agreement on the handback date; Booking.com and Vrbo status. NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (row 2).
11. **Vrbo** (proxy refused, 403), **Agoda** (not tried) and **Direct** (no URL): NOT CHECKED. The Vrbo +8% and Direct -10% figures are unconfirmed defaults.
12. **Comps:** SEG kept n 0 on NYE (rated n 0-1); EW13 27-29 Dec kept n 1; P20 26 Dec like-for-like n 0; P05 kept n 1-5 (Valentine n 2); P04 16-20 Feb comp n 1 (band used); P12 26-28 Dec comp n 0, band n 3 (recomposed overnight). P09 49956451 / 52679401 / 1501211872839579235 and P15 1528442618668335413 unpriced. Guest-favourite flag changes on two P04 comps NOT VERIFIED.
13. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete.
14. **Events:** search-result summaries from official domains; wst.tv, theo2.co.uk, excel.london and sixnationsrugby.com could not be fetched directly (outside the network allowlist); no attendance figures. UNVERIFIED events dropped (Disney On Ice, Five Finger Death Punch, Two Door Cinema Club, ExCeL motoring-launch dates, Lunar New Year 2027, UCL knockouts). Kick-offs TBC or subject to change: Carabao Cup, Arsenal 20 Feb / 20 Mar.
15. **Tonight's prices:** `prices.csv` starts 27 Dec; 26 Dec prices come from Smoobu (occupancy, channel) and `get_listing_prices` (P12). The 180-night floor / ceiling share is NOT CHECKED (60-night files).
16. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
17. **Process note:** every PriceLabs call today went one per message, read-only; no write, sync or refresh was made. The occupancy analyst used `get_pms_reservations` only to confirm the new booking (no output copied).
18. **Data hygiene:** kpi_pack `missing` lists market / comps / channel_checks as "empty" (built before those files were written); P12 check still says "no PriceLabs prices pulled"; `booked_price` moves daily, so the paid-vs-price and `rate_leak_next_30` lines drift without a booking; Smoobu pagination fault day 30; the Smoobu UTC+1 offset rests on one record; the Booking.com 37 / 20 / 17 count is yesterday's count plus today's stay, not a recount (a-tidy).

```json
{
 "scoreboard": {
  "note": "26 Dec 2026. Last 30 nights = 26 Nov-25 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 151 - 9 + 4 = 146; £33,890.20 - £1,873.42 + £1,134.00 = £33,150.78, exact). Last 365 from kpi_pack portfolio_last365 (2,323 - 2 + 3 = 2,324; £439,017.08 - £314.24 + £1,019.00 = £439,721.84, pack £439,721.83; P04 null in pack). Forward and pickup from occupancy.md (live Smoobu 26 Dec 06:57Z, 26 Dec-24 Jan / 23 Feb), handback-aware per policy, continuing-P12 view alongside; next 30 72 - 4 + 8 = 76 nights; £18,867.22 - £1,134.00 + £1,030.88 = £18,764.10 (pack-style 1p rounding). total_gbp is room only (Smoobu basePrice; Booking.com incl. VAT); cleaning is on top. Pickup +1 booking / +8 n / +£1,030.88 (P06 Booking.com 13-21 Jan). P06 commission £208.78 = 18.0% of room plus cleaning (20.3% of room only). Scott Ellis and Eagle Wharf are unmapped and not counted. Hidden-layer ledger from channel.md. Refresh from the pricelabs push table. Engine moves from pricelabs (engine only) and occupancy (all moves). Missed compression from market §4. Booking.com live NOT CHECKED (WAF). RGI unknown: no comp occupancy. Clock UTC (Z); Smoobu times marked (Smoobu), which appears to run at UTC+1 on one record.",
  "items": [
   {
    "label": "Occupancy, last 30 (26 Nov-25 Dec, 14 units)",
    "value": "34.8% (146 n; 25 Dec 36.0%, 151 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£227.06 (25 Dec £224.44)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£78.93 (25 Dec £80.69)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£33,150.78 (146 n; window roll: 25 Nov out 9 n / £1,873.42, 25 Dec in 4 n / £1,134.00)"
   },
   {
    "label": "Last 365",
    "value": "2,324 n / £439,721.83 / 49.0%, ADR £189.21, RevPAR £92.67 (25 Dec 2,323 / £439,017.08 / 49.0% / £188.99 / £92.52)"
   },
   {
    "label": "Booked next 30 (Smoobu, occupancy)",
    "value": "36.4% (76/209, £18,764.09) handback-aware (25 Dec 34.4%); continuing 35.6% (85/239, £20,617.16)"
   },
   {
    "label": "Booked next 60 (Smoobu)",
    "value": "24.8% (98/395, £23,381.44; 25 Dec 23.7%); continuing 23.5% (107/455, £25,234.51)"
   },
   {
    "label": "Forward ADR / RevPAR on the books (next 30, handback-aware)",
    "value": "£246.90 / £89.78; next 60 £238.59 / £59.19"
   },
   {
    "label": "Pickup",
    "value": "+1 booking / +8 n / +£1,030.88 room since 25 Dec (P06 Booking.com), no cancellation; 7-day 5 bookings / 29 n / £6,314.82"
   },
   {
    "label": "P04 forward",
    "value": "40.0% (12/30), Soft vs market 20% (PriceLabs now includes the 15-17 Jan sale)"
   },
   {
    "label": "P05 forward",
    "value": "56.7% (17/30), Soft vs 39% (window roll)"
   },
   {
    "label": "P11 forward",
    "value": "26.7% (8/30), Soft vs 34%; next 60 23.3%; pace 30 -44.4% (STLY incomplete)"
   },
   {
    "label": "P13 forward",
    "value": "26.7% (8/30), Soft vs 32%; 15-18 Jan P0 (tenth day); pace -11.9%"
   },
   {
    "label": "P20 forward",
    "value": "51.7% (15/29), Soft vs 27% (26 Dec blocked)"
   },
   {
    "label": "P06 (reopened)",
    "value": "16/30 = 53.3% vs market 38%; 13-21 Jan sold at 0.642 (£128.86 / n, 18.0% commission); 19 open nights £4,015, 5 at £200; unconfirmed"
   },
   {
    "label": "Scott Ellis forward (unmapped)",
    "value": "80.0% (24/30) vs NW8 35%; NYE £2,755 open (card £1,983.60)"
   },
   {
    "label": "Eagle Wharf forward (unmapped)",
    "value": "EW13 86.7% (26/30); EW19 96.7% (29/30) (both on long stays at 0.68)"
   },
   {
    "label": "Lapsed unsold",
    "value": "25 Dec: mapped P06 £207, P11 £204, P14 £565; continuing P12 £244; unmapped EW13 £207. Tonight open: EW13 £221 (min 2), P06 £219 (unsellable), P14 £565; P12 £259 (continuing)"
   },
   {
    "label": "P12 pace vs STLY",
    "value": "handback-aware: no inventory; continuing -48.0% (30 d)"
   },
   {
    "label": "18 Oct raised flats, net since rise",
    "value": "+105 n / +£25,476.45 continuing; +95 / +£23,434.35 handback-aware (+8 / +£1,030.88 today, P06 reopened nights); like-for-like +53 / +£14,447.80 and +63 / +£16,489.90 (unchanged); P04 +63 / +£7,725.28; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "37 / 20 / 17 (36 / 19 / 17 plus the P06 stay; recount NOT CHECKED)"
   },
   {
    "label": "Booking.com paid vs Smoobu",
    "value": "P06 13-21 Jan 0.642 (about 0.558 of Standard, £52.64 net per £100); P11 1-7 Feb 0.844 (0.733 of Standard)"
   },
   {
    "label": "Booking.com markup applied",
    "value": "NOT CHECKED (WAF 07:01:45Z); 0 of 5 evidenced"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£6,754.97 confirmed / £9,353.83 incl. estimates, day 58 (no new Airbnb booking); 13 of 14 post-21 Oct bookings below policy"
   },
   {
    "label": "P13 Monthly discount",
    "value": "25% on both listings (sixth day on 3090701)"
   },
   {
    "label": "Airbnb gaps beyond the public card",
    "value": "£1,637.68 (partly estimates; carried)"
   },
   {
    "label": "Engine cuts with no setting change (overnight)",
    "value": "about £681 (P05 -£277, P20 -£182, P04 -£106, P11 -£45, P13 -£36, P06 -£21, SEG -£14)"
   },
   {
    "label": "Manual cuts saved 25 Dec (a-reyhan-2312)",
    "value": "15 entries: P11 3-14 Jan -£61, P12 -£60, EW13 27-28 Dec -£45, P14 minimum -£29 a night; EW13 26 Dec min 2 (applied ask)"
   },
   {
    "label": "PriceLabs refresh",
    "value": "t-pl-push-1811 day 39: 19/19 under 24 h at 07:00Z; interval 8/19; EW19 / P04 / P08 about 47 h; wave (a) unlogged (24h07m, then 23h27m)"
   },
   {
    "label": "PriceLabs = Smoobu (mapped open nights)",
    "value": "P14 60 nights £29 apart (£536 vs £565 at 06:55Z); 0 elsewhere over £2; P06 13-20 Jan booked in Smoobu, open in PriceLabs; 3090701 / SEG / EW unverifiable"
   },
   {
    "label": "P13 twins distinct",
    "value": "Identical on 10-24 Jan; £25 apart on 3 Jan (OBA); rows 16-17 make them distinct on every changed night"
   },
   {
    "label": "Unsellable nights (next 60)",
    "value": "0 orphans; 11 unsellable arrivals outside policy / numbers-only nights (+ P04 13-14 Jan policy; P06 26 Dec, 10-12 and 29-30 Jan numbers only)"
   },
   {
    "label": "Barking two-listing risk",
    "value": "1455 sells booked 2-3 Jan and 15-17 Jan and takes 2-night stays (day 57; two sections agree)"
   },
   {
    "label": "Unmapped live listings",
    "value": "3 (Scott Ellis; Eagle Wharf 13 / 19)"
   },
   {
    "label": "Eagle Wharf / SEG card vs like-for-like",
    "value": "SEG NYE P17 / -32% band; SEG late January P0 kept; EW13 26-28 Dec wider P67; EW13 3-4 Jan room part £143.28 (< floor); EW February P14-P20 kept; EW monthly 0.68"
   },
   {
    "label": "Missed compression",
    "value": "£73.7 / 14 unit-nights (£50.7 / 12 excluding N1 below STLY); half term £96.2 / 13"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy; kpi_pack RGI null)"
   },
   {
    "label": "Rating (Airbnb, 9+ reviews)",
    "value": "4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; P20 5.0 (6); SEG / EW 0 reviews"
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
   "title": "Unchanged 26 Dec (row 42): before Agoda goes live, size its commission against the Booking.com net (today's P06 Booking.com stay netted £52.64 per £100 Smoobu)",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 58 (row 4): no new Airbnb booking; ledger unchanged £6,754.97 confirmed / £9,353.83 incl. estimates; 13 of 14 post-21 Oct bookings below policy; today's cards 0.765 within 28 days, 0.807 straddling, 0.900 at lead 29+; P13 21-24 Jan fell 4.7% (P25 -> P12) with no PriceLabs cut as 23 Jan entered the 28-day layer. Read breakdowns and Smoobu Default pricing rules, then remove hidden layers; change nothing until read",
   "gbp": 6754.97
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 42): free Airbnb fixes (lift P13 / P04 / P12; view / balcony); P13 twin rotation continues (3090701 not returned 10-13 Jan; cause NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Updated 26 Dec (row 28): since 24 Oct 37 / 20 / 17 (36 / 19 / 17 plus the P06 13-21 Jan stay; recount NOT CHECKED); read the cancelled P12 20-28 Dec record (fee or payout)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 42): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 26 Dec (row 15): no cut removed; new or deeper cuts on P11 3-14 Jan, P12 10-14 Jan, EW13 27-28 Dec. P11 3-7 Jan -10% -> -5% (£731 -> £771), 8-9 Jan -10% -> -5% (£318 -> £336), 10-14 Jan -10% -> -5% (£708 -> £747), 7-16 Feb -2% -> +3% (£1,947 -> £2,046). Expected (£40 + £18 + £39) x 0.844 x 0.267 + £99 x 0.844 x 0.233 = £41",
   "gbp": 41.0
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 25 (rows 5, 22): EW13 26 Dec min 2 applied (25 Dec 12:27:55Z); 25-29 Dec -10% recognised (over the 1-BR P75, N1 below STLY); still to do: 28 Dec min 1, 3 Jan DSO +20% -> +26% (199 -> 209, card room part £143.28 -> £150.48 over the floor), minimum price 150 -> 165 on both, end the 20% offer (your call), map 3593000 / 3593001",
   "gbp": 6.0
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 42): extra-guest fees carried (P04 £120, P06 £80, P20 +£40 at 6 guests)",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 26 Dec (row 9): PriceLabs now holds the 15-18 Jan sale; 19-31 Jan 12 of 13 nights under market P25 after engine falls. DSO 4-14 Jan and 18 Jan -10% -> +5% (12 n £1,517 -> £1,770, +£252); 19-31 Jan -10% -> 0% (13 n £1,672 -> £1,858, +£186). Stated override stops at +5% / 0% (Barking January below STLY 11.0% vs 14.3%, 10.4% vs 12.0%; quality cap -0.15). Expected (£252 + £86) x 0.400 + £100 x 0.200 = £155",
   "gbp": 155.0
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 42): Booking.com Monthly-plan 28-night minimum not evidenced as enforced",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 37): visible 12% early booking not in policy: yours, or 0%; the P05 29 Apr-8 May booking paid 0.7225, which fits a hidden early-bird 15% (row 4)",
   "gbp": null
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 18 (row 3): the reopened January sold 13-21 Jan on Booking.com: room £1,030.88 = £128.86 / n = 0.642 of the £1,606 Smoobu / PriceLabs price (7 of 8 nights at the £200 floor), £334.22 below the policy weekly-15% figure (stacked Booking.com promotions, kept); commission £208.78 = 18.0% of room plus cleaning, no Visibility Booster recorded for P06: ask; about £192.84 less net than an Airbnb sale (estimate). PriceLabs has not registered it (13-20 Jan open at £200 / £206). 19 open nights £4,015, 5 at £200, all under the 2-BR P25; new unsellable 10-12 Jan. (A) confirm, record and state a guest-paid floor, OBA / recency, booster; or (B) revert. Numbers only",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Updated 26 Dec (row 28): no Booking.com discount change proposed (policy); open the P11 1-7 Feb and the new P06 13-21 Jan reservations to see which plan and promotions stacked (0.733 / about 0.558 of Standard; £71.72 / £52.64 net per £100)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 23, decide today (row 2): cut again by Reyhan 25 Dec: 25-27 Dec -10% min 2 (12:25:30Z; 27 Dec £262 unsellable), 10-14 Jan -5% -> -10% min 2 (12:25:38Z; £922 -> £881); 2-9 Jan -10% still live; 25 Dec lapsed unsold; tonight £259 open; 51 open nights £10,369; continuing pace -48.0%. (A) close everywhere except booked 28 Dec-6 Jan and Sync off on 2699998 / _386e..., or (B) update policy.handbacks.P12 and apply row 23",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (row 23): 6-9 Jan -10% -> 0% (£800 -> £889, +£89; P0 / -19.9%, range +6% to +25%); 10-14 Jan -10% -> 0% (£881 -> £979, +£98; P17 / -15.1%, room just under the range); 26-28 Dec and from 15 Jan hold. Conditional expected (£89 + £98) x 0.765 x 0.300 = £43",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Sixteenth day (row 33): keep base 270 on both twins and record it; 250 not supported (10-13 Jan P22 and 15-18 Jan P0 at 270 with DSOs; +26.8% vs P50 £213)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 26 Dec (row 25): record darts_override_24oct scope; P20 base 330 vs policy 350; P13 base 250 not in policy; the OBA prices the P13 twins as separate listings (3 Jan £160 vs £185; gap narrowing as 3090701 OBA moved -6% -> -10%)",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 35): 5.0 (6) vs comp median 4.705 (20); read and answer the sixth review; capacity question in t-p20-guests-1911",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 26 Dec (row 12), strengthened by the new OBA -10% on 9-23 Jan: DSO 3-7 Jan -10% -> 0% (£1,063 -> £1,181), 16-21 Jan -8% -> 0% (£1,248 -> £1,357), 22-23 Jan -8% -> 0% (£452 -> £491), 24-26 Jan -8% -> -4%, 27 Jan -8% -> 0% (Genomics / Arsenal v Sabah). comp-west 3-6 Jan P22 / -22.7%, 16-19 Jan P25 / -28.4% (15.8% under the line); market CW 3-6 Jan +8.5 to +2.9 vs STLY. List about +£310. Expected (£118 + £109 + £39) x 0.765 x 0.517 + (£26 + £18) x 0.900 x 0.373 = £120",
   "gbp": 120.0
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 26 Dec (row 18): P20 26 Dec (tonight) still Blocked in Smoobu (£567) and PriceLabs (+100% min 1 DSO since 18 Nov; sixth day off Airbnb): say whether intended; moot after tonight, remove the DSO so it cannot recur; P05 29 Dec gap-blocker £1,979 (+300% min 1, engine -£175): confirm intent",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Updated 26 Dec (row 42): P05 base 580: record it; P04 base 200 vs your 220 (PriceLabs rec 200 -> 199) and P20 330 vs 350: confirm or record (Base review)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 26 Dec (row 17): P13 15-18 Jan at P0 / -25.4% for a tenth day; 3064856 15-20 Jan -5% -> 0%, 3090701 -5% -> -1%, twins distinct; stated override of fix-listing (lead -8): moves only undo PriceLabs cuts and stay under the quality line. Expected £54 x 0.765 x 0.267 = £11",
   "gbp": 11.0
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Updated 26 Dec (rows 9, 12): P04 4-31 Jan -10% still live (row 9); P20 3-7 Jan -10% / 15-27 Jan -8% unchanged since 23 Dec, now with an OBA -10% under them on 9-23 Jan (row 12)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Updated 26 Dec (row 10): SEG 24 Jan-16 Feb -4% -> +5% (24 n £6,450 -> £7,055, +£605); comp-central P0 kept on every stay (-31% to -36%), NL 20 of 24 nights under the 3-bed P50, 0 under P25; raise +10% supported. Expected £605 x 0.720 x 0.400 = £174. Other parts carried: P05 / P20 February -2% hold, P20 min 180",
   "gbp": 174.0
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Sixth day, not reverted (rows 9, 11, 17): P05 4-9 and 24-28 Jan -8% -> 0% (£3,932 -> £4,274, +£342; 21-23 Jan hold; engine also took -£154 off 4-9 Jan with OBA -15%); P04 1-17 Feb -5% -> -2% (+£77), 18-20 Feb -5% -> +5% (+£53), 1-23 Feb min 4 -> 3 confirm or revert; P13 10-14 Jan -8% -> -5% / -6% (twins distinct). Expected P05 £141 + P04 £26 + P13 £5 = £172 (upper bound)",
   "gbp": 172.0
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Fifth day, partly applied (row 5): EW13 26 Dec min 2 done (25 Dec 12:27:55Z); still to do: EW13 28 Dec min 2 -> 1, EW13 8-28 Feb -3% -> 0% (8-22 Feb £3,261 -> £3,362, +£101), P11 30 Jan min 2 / 31 Jan min 1. Expected £101 x 0.720 x 0.667 = £48",
   "gbp": 48.0
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06 P11",
   "priority": "high",
   "title": "Updated 26 Dec (row 7): 15 more entries on 25 Dec (14 at 12:25:30-12:27:55Z from one IP address, P14 minimum at 21:17:40Z from a second: two different IP addresses on one login): P12 25-27 Dec and 10-14 Jan -10%; P11 25 Dec +15% min 1 (moot), 3-7 / 8-9 / 10-14 Jan -10% (revert to -5%); P06 25-26 Dec -10%; EW13 25-29 Dec -10% min 2 (recognised; 26 Dec min 2 was the ask); P14 minimum 565 -> 536 (special setup: confirm or revert; Smoobu £565 vs PriceLabs £536 on 60 nights at 06:55Z). Plus the 23 / 24 Dec P20, SEG, P12 saves. Confirm or revert each; ask who else uses the login",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 26 Dec: P04 calendar part fixed (15-18 Jan Booked in PriceLabs since 06:45:19Z); new: P06 13-20 Jan sold but open in PriceLabs; P14 PriceLabs / Smoobu gap; kpi_pack P12 check still says no PriceLabs prices; pack built before market / comps / channel_checks; Smoobu pagination fault day 30; add SEG, EW13, EW19 to id_map / reservations.csv",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 42): titles for Barking and Camden; P05 Airbnb title",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 36): identified extra 15% £318.33 on P20 27 Dec-3 Jan; Flexible-test comparison overdue",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Updated 26 Dec (row 28): P11 Booking.com 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu): NOT CHECKED (WAF); add the P06 13-21 Jan breakdown",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 07:01:45Z) (row 29): screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £678 / £627 / £682 / £603; P06 13-20 Jan £230 x 7 + £237 (about £136.02 room, estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 28): not verified (WAF 07:01:45Z); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat; which plan the 8-night P06 stay used",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Updated 26 Dec (row 42): P06 13-21 Jan commission £208.78 = 18.0% of £1,159.88 (room + cleaning; 20.3% of room only); P11 1-7 Feb 15.0% of £983.47; P04 15-18 Jan 15.5% of £428.87",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 26 Dec (row 41): no replacement today (all pages HTTP 200); P09 49956451 / 52679401 (sixth day) and 1501211872839579235 unpriced, P15 1528442618668335413 unpriced; enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 4): EW13 4 Jan-8 Feb 35 n £4,251.36 = 0.6800 of £6,252 (-£750.24 exact); EW19 31 Dec-21 Feb 52 n £6,704.80 (-£1,183.20 estimate); payouts fixed, arrivals in 9 and 5 days",
   "gbp": 750.24
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Fourth day, not applied (row 16): P05 17-18 Feb -2% -> +3% (401 / 402 -> 421 / 422, +£41); P13 15-16 Feb +5% on both twins (+£36); P13 20 Feb +5% on both twins now (3064856 189 -> 198, 3090701 183 -> 192, +£18). Expected £41 x 0.900 x 0.433 + (£36 + £18) x 0.900 x 0.133 = £22",
   "gbp": 22.0
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Updated 26 Dec, not applied (row 20): 0 orphans; min stay 1 on the last open night before a check-in: P11 30 Jan min 2 / 31 Jan min 1, EW13 28 Dec, SEG 2 Jan, P20 7 and 30 Jan, P05 11 Jan, 28 Jan, 5 Feb; P05 27 Jan min 3 -> 2; numbers only: P06 10-12 Jan (new), P04 13-14 Jan (policy 3-night rule); P11 25 Dec gap-fill saved and lapsed",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 40): Notting Hill Vrbo copy push on, last push 24 Feb 2026 (304 days): keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 57, not fixed (row 1): unsynced 1455 on sale over booked 2-3 Jan (2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64) and booked 15-17 Jan (15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan £543.57 / £542.80 / £402.81 / £404.34 / £539.75), same totals as 22-25 Dec; comp-east finds the same stays at £600 / £452 / £420 and £544 / £543 / £403 / £405 / £540; takes 2-night stays; checkout NOT VERIFIED. Block 2-4 and 15-18 Jan on 1455 today, then unlist or map it to 3562176",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 39): Barking 1657 Weekly 18% -> 15% (policy; £244.33 realised, carried); last-minute 15% within 28 days: keep and record, or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 42): St John's Wood 6-9 Nov paid 0.639x PriceLabs: send the price breakdown",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 26 Dec (row 21): check only: Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan (record carries cancellation price elements while typed as a booking); EW19 22 Dec; £1,637.68 beyond the public cards (partly estimates, inside a-airbnb-rules)",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 37): long stay 10% from 5 nights live; keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 35, stage 1 (row 13): DSO 13-16 Feb -2% -> +10% (£1,609 -> £1,806, +£197); comp-central 12-16 Feb £417.50 = P0 / -29% kept (n 2), P20 / -3% wider; NL 4 of 4 nights under P50; market SJW 13 / 14 Feb +17.3 / +11.7 vs STLY, P05 14 Feb £6.4 under F. Expected £197 x 0.900 x 0.433 = £77",
   "gbp": 77.0
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 35): P06 4.36 (14) vs comp median 4.675; q -0.126",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 26): confirm Camden is not handed back and record it; gates the P11 moves (row 15)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 32): payout on the cancelled 9-14 Dec stay and Standard terms NOT CHECKED (£863.61 at stake); your call on stricter terms inside 14 days",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 30): Booking.com 9-14 Dec stay, £502.80 for 5 n: open the reservation for 12-13 Dec price and any modification charge (about £345-£521 at stake, estimate)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 31): Airbnb 28 Nov-1 Dec reduced after check-out; check Earnings > Transaction history (£260.30 at stake, not verified)",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 42): Shepherd's Bush 12-16 Oct commission 26.3%: re-test",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 38): long stay 10% on 5+ nights on both twins: keep and record, or 0% (about £87 per 5-night stay)",
   "gbp": null
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 26 Dec (sixth day on 3090701) (row 14): Airbnb Monthly 25% on both P13 listings: 3-31 Jan -£234.95 (3064856) / -£242.30 (3090701) vs policy 20%; one flat, about £240 per 28-night stay, none on the books. Set both to 20%; ask who changed 3090701",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 35): 3090701 4.46 (13), 3064856 4.21 (14) vs comp median 4.76 (17); recommend fix-listing on every stay (lead -8); read and answer",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 42): delivery date (or cancelled) not given; update policy",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 38 (row 24): Airbnb capacity 6 vs policy max 4 guests: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 34): live 3-7 Jan min 2, 15-27 Jan min 3, 28-30 Jan min 2, 1-24 Feb min 4 (17 open nights at min 4 inside two months; half term 15-18 Feb not offered, comp median £281.00 n 11); 7 and 30 Jan unsellable arrivals: state the rule",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 26 Dec (row 19): the OBA now cuts flats ahead of their market: P20 OBA -10% on 9-23 Jan (16 Jan reason; next 30 51.7% vs 27%) and P05 OBA -15% on 4 Jan (56.7% vs 39%): Market Driven (or off) on 3547481 and 3166592 first; SEG Booking Recency still ON (prevention; no booking 27 days); P06 OBA Aggressive + recency on; Orphan factor off on EW (3 Jan orphan -20%); about £681 of unlogged engine cuts on open nights overnight. P20 OBA offset upper bound £205 x 0.765 x 0.517 = £81",
   "gbp": 81.0
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 39 (row 8): 19/19 under 24 h at 07:00Z; interval 8/19. The 25 Dec job (07:31:28-07:34:02Z, 24h07m after 24 Dec, same order, no save) skipped EW19, P04 and P08 (about 47 h without a push), delaying the P04 sale into PriceLabs to 26 Dec 06:45:19Z; today's job 06:44:22-07:01:27Z (23h27m later) pushed listings nobody read; the P14 minimum-price save refreshed without a push. Ask PriceLabs support what schedules the job and why three listings were skipped; state the rule",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Updated 26 Dec (row 6), arrival in 3 days: NYE 29 Dec-2 Jan £2,755 (589 / 545 / 593 / 524 / 504; engine +£17; no save since 24 Dec). recommend turned to fix-listing (next 7 57% vs 67%), so one call: 29 Dec -8% -> -5% only (589 -> 608), hold 30 Dec-2 Jan = about £2,774 (estimate), inside the 3-BR P75; yesterday's 31 Dec +2% / 1 Jan -3% withdrawn; offer separate, not stacked (0.18 x £2,755 x 0.800 = £397, alternative); no booking 27 days. Expected £19 x 0.720 x 0.800 = £11",
   "gbp": 11.0
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 27): NOT CHECKED (WAF 07:01:45Z): Scott Ellis Booking.com bookability and rate-plan restrictions",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 26 Dec (row 27): NOT CHECKED (Booking.com WAF 07:01:45Z); test 29 Dec-2 Jan, 2 adults, expected Standard £678 / £627 / £682 / £603; else read Room 1770470801 rate-plan restrictions",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 14 (row 27): every Scott Ellis Airbnb card = 0.720 x Smoobu + £165 per stay vs £150 cleaning elsewhere: find the extra £15",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Unchanged 26 Dec (row 42): connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "critical",
   "ref": "P06",
   "title": "New Booking.com stay 13-21 Jan (8 n, lead 19, made 25 Dec 21:18 Smoobu) on reopened nights: room £1,030.88 = £128.86/n incl. VAT = 0.642 of the stored £1,606 (7 of 8 nights at the £200 minimum); £334.22 below the policy weekly-15% figure (Booking.com promotions, kept); commission £208.78 = 18.0% of £1,159.88; new unsellable arrivals 10-12 Jan; 19 open nights £4,015, 5 at £200",
   "evidence": "Smoobu reservations + price elements 26 Dec 06:57:09Z; reservations.csv; PriceLabs get_pms_reservations; raw/prices_3288517.json 25/26 Dec"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Next 30 handback-aware 76/209 = 36.4% (£18,764.09) = 72 - 4 rolled out + 8 sold; next 60 98/395 = 24.8%; last 30 146 n / 34.8% / ADR £227.06 / RevPAR £78.93 (window roll only); 7-day pickup 5 / 29 n / £6,314.82",
   "evidence": "kpi_pack portfolio_last30; Smoobu 26 Dec 06:57Z; reservations.csv"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "EW13 P12 P11 P06 P14",
   "title": "No sale on 25 or 26 Dec: 25 Dec lapsed unsold on P06 (£207), P11 (£204), P14 (£565), EW13 (£207), P12 continuing (£244); tonight open P06 £219 (unsellable), P14 £565, EW13 £221 min 2, P12 £259; next_7 moves are window roll",
   "evidence": "Smoobu /api/rates and reservations 26 Dec 06:57Z; pl_kpis 25 vs 26 Dec"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P05 EW13",
   "title": "Class changes by window roll only: P05 60.0% -> 56.7% (Soft); EW13 86.7% (Compressed) rests on the 35-night stay sold at 0.68",
   "evidence": "Smoobu 26 Dec; kpi_pack"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P06",
   "title": "13-21 Jan booking not in PriceLabs: 13-20 Jan still open at £200 x7 + £206 (last refresh 25 Dec 12:27:25Z); paid £71.14/n under the £200 floor; commission 20.3% of room (18.0% of gross); OBA Aggressive and Booking Recency on keep the floor binding",
   "evidence": "get_listing_prices 3288517; get_customizations 3288517; reservations.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P14",
   "title": "Reyhan's login changed the minimum 565 -> 536 at 25 Dec 21:17:40Z (second IP address); refresh 21:17:44Z without a push; 60 open nights PriceLabs £536 vs Smoobu £565 at 06:55Z; pushed 26 Dec 07:00:24Z (Smoobu not re-read). Special setup: numbers only; confirm or revert",
   "evidence": "get_user_logs; listings.csv; raw/listing_data.json; prices.csv; kpi_pack sync_issues"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "EW19 P04 P08",
   "title": "Skipped the 25 Dec automatic wave: about 47h26m without a push (upper bounds); the P04 15-18 Jan sale reached PriceLabs only at 26 Dec 06:45:19Z; interval rule 8/19 pass",
   "evidence": "raw/listing_data.json 25 vs 26 Dec; raw/prices_3562176.json"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Logs since 25 Dec 07:00Z: 15 listing entries on Reyhan's login, two different IP addresses on one login; 0 group / account. Waves: (a) 07:31:28-07:34:02Z automatic, 24h07m after 24 Dec; (b) 12:26:01-12:28:17Z person, 21-47 s after saves, not the P06 booking; (c) P14 refresh without push, nightly P02 / P03; today's job 06:44:22-07:01:27Z, 23h27m later, pushed listings nobody read",
   "evidence": "get_user_logs listing/group/account; raw/listing_data.json; get_listing_data about 07:03Z"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P11",
   "title": "Reyhan 25 Dec: 3-7 Jan -8% -> -10%, 8-9 Jan -5% -> -10% min 3, 10-14 Jan -5% -> -10% min 2: 3-14 Jan £1,818 -> £1,757 (-£61); yesterday's ask (3-7 Jan -5%) not applied; 30-31 Jan still min 3",
   "evidence": "get_user_logs; get_listing_date_overrides 3064196"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P12",
   "title": "Handback day 23: 25-27 Dec -10% min 2 (27 Dec £262 unsellable); 10-14 Jan -5% -> -10% (£922 -> £881); 2-9 Jan -10% still live; no new P12 booking",
   "evidence": "get_user_logs; get_listing_date_overrides 2699998"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "3593000",
   "title": "EW13 25-29 Dec -10% min 2: 26 Dec min 2 applied (yesterday's ask); 28 Dec min 1 not; 27-28 Dec £538 -> £493 (-£45); 8-28 Feb -3% still live",
   "evidence": "get_user_logs; get_listing_date_overrides 3593000"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "3588993",
   "title": "SEG NYE unchanged since 24 Dec 15:00:26Z; £2,755 (+£17 engine); Booking Recency ON (default); 2 Jan min 2 one-night run unsellable",
   "evidence": "get_listing_date_overrides 3588993; get_customizations 3588993"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P05 P20 P04",
   "title": "Unlogged engine moves: P05 -£277 (29 Dec blocker £2,154 -> £1,979; 4-9 Jan -£154, 4 Jan reason OBA -15% DSO -8%); P20 -£182 (16-23 Jan -£19 to -£22/n); P04 -£106; about £681 of cuts on sellable open nights",
   "evidence": "raw/prices_*.json 25 vs 26 Dec; get_listing_prices reason 3166592 4 Jan"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Unsellable arrivals and min 4+ inside 2 months: P04 23, P20 17, SEG 14, P05 14, P06 11, P13 9 each, EW13 4; 24 Feb min 3-4 vs policy 5",
   "evidence": "raw/prices_*.json"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P02 P11 P12 1455",
   "title": "P02 Vrbo last push 24 Feb 2026 (304 days); Vrbo copies of P11 / P12 carry every 25 Dec save; 1455 has no PriceLabs listing",
   "evidence": "raw/listing_data.json; data/id_map.json"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced 1455 still on sale over booked 2-3 Jan and 15-17 Jan at the same totals as 22-25 Dec (2-5 Jan £599.41 ... 17-20 Jan £539.75); takes 2-night stays; checkout NOT VERIFIED; day 57",
   "evidence": "live airbnb.co.uk searches 06:59:40-07:00:32Z; room pages 07:01:56Z / 07:01:58Z; Smoobu rates 06:57:17Z"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04 P05 P06 P12 P13 P20 EW SEG",
   "title": "a-airbnb-rules day 58: no new Airbnb booking; ledger £6,754.97 / £9,353.83; cards 0.765 within 28 days, 0.807 straddling, 0.900 at lead 29+; 13 of 14 post-21 Oct bookings below policy",
   "evidence": "channel_checks.csv 55 rows 06:58:28-07:01:09Z"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P06",
   "title": "Booking.com 13-21 Jan: 0.642 of Smoobu, about 0.558 of Standard (estimate); £1,030.88 x 0.82 = £845.32 net (£52.64 per £100); about £192.84 less than an Airbnb sale at 0.765 (estimate); commission 18.0% of gross with no Visibility Booster recorded for P06: ask; Airbnb closed on 13-21 Jan; Booking.com display NOT CHECKED",
   "evidence": "Smoobu reservations + price-elements 06:57:17Z / 06:57:37Z; p06w_* searches 07:00:40-07:01:07Z"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "3588993",
   "title": "Scott Ellis NYE card 29 Dec-3 Jan £1,983.60 vs Smoobu £2,755 (-£771.40; 0.720 = hidden 0.9 x Special offer 20%), offer day 35, no booking 27 days; DSOs -8% stacked on the offer",
   "evidence": "se4_* searches 06:58:28-06:58:39Z"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW long stays 0.68 unchanged (-£750.24 exact / -£1,183.20 estimate); EW13 3-4 Jan card room £143.28, £6.72 under the £150 floor",
   "evidence": "ew2_* searches 06:58:42-06:58:56Z; Smoobu reservations"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Airbnb Monthly 25% on both listings (sixth day on 3090701): 3-31 Jan -£234.95 / -£242.30 vs policy 20%",
   "evidence": "p13n_01-03_01-31 06:59:13Z"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P04 P06 P11",
   "title": "rate_leak_next_30 moves are not gains: P04 -23.9% -> -19.0% (window roll, booked_price -£67, 0.765 booking now counted); P11 -18.4% -> -20.7% (booked_price +£58); P06 leaves out the 13-20 Jan booking (about -33.3% with it)",
   "evidence": "kpi_pack; raw/prices_*.json"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "3588993",
   "title": "NYE: NW8 29 Dec 76.1% (+0.7 vs STLY), 31 Dec 73.6% (+4.5, compressed), 1 / 2 Jan lead over STLY narrowed +5.3 / +4.1 -> +2.9 / +2.7; P75 634 / 632 / 608 / 559 / 520; market call about £2,814",
   "evidence": "get_listing_neighborhood_market 3588993; market.csv 26 Dec"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P11",
   "title": "Masters snooker (Alexandra Palace 10-17 Jan, verified): Camden 10 / 12 / 13 Jan +3.0 / +2.5 / +1.9 vs STLY, 12 Jan compressed; P11 12 Jan £12.3 under F after Reyhan's -10%; every night under the 2-BR P25",
   "evidence": "get_listing_neighborhood_market 3064196; prices.csv; wst.tv via search summary"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P20",
   "title": "CW 3-6 Jan +8.5 / +4.6 / +5.2 / +2.9 vs STLY, 16-17 Jan +5.2 / +3.4 (aespa O2), 27 Jan +1.9 compressed; P20 16-23 Jan -£163 overnight with no save",
   "evidence": "get_listing_neighborhood_market 3547481; prices.csv 25 vs 26 Dec"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Missed compression £73.7 over 14 unit-nights (£50.7 / 12 excluding N1 below STLY); half term £96.2 / 13; higher-than-default list £419; Jack Whitehall resolved to 30 Jan; new: C2C 12-14 Mar, St Patrick's 14 Mar; several events UNVERIFIED (official sites outside the network allowlist)",
   "evidence": "market.csv; prices.csv; official-domain search summaries"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "3593000 P12 P06",
   "title": "Reyhan's 25 Dec cuts with the market: EW13 27-28 Dec still £2 / £21 over the 1-BR P75 with N1 -14.8 / -2.5 vs STLY; P12 Mile End 10-14 Jan -11.1 to -18.9; P06 Marylebone 26 Dec -15.3",
   "evidence": "get_listing_neighborhood_market 3593000 / 2699998 / 3288517"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 bookable on 2-4 / 2-5 / 3-5 Jan (£452 / £600 / £420) and six stays over 15-17 Jan (£403-£544), totals identical to 25 Dec; synced 1657 correctly closed",
   "evidence": "targeted 0.15 km searches 06:57:30-06:57:45Z"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "January call holds after the sale: 4-15 Jan P25-P29 (-24.0% to -31.2%), 19-31 Jan 12 of 13 nights under market P25 after engine falls; 4-14 + 18 Jan -10% -> +5% (+£252), 19-31 Jan -10% -> 0% (+£186), 1-17 Feb -5% -> -2% (+£77), 18-20 Feb -5% -> +5% (+£53); PriceLabs now holds 15-18 Jan",
   "evidence": "comps.csv comp-east 26 Dec; prices.csv; get_listing_neighborhood_market 3562176"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P12",
   "title": "Continuing case: 6-9 Jan P0 / -19.9% (range +6% to +25%), 10-13 Jan P33 -> P17 / -15.1% after Reyhan's new -10%; 6-9 Jan 0% +£89, 10-14 Jan 0% +£98; 26-28 Dec band n 3 does not contradict the -10%",
   "evidence": "comps.csv comp-east; get_listing_date_overrides 2699998"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "3588993",
   "title": "SEG NYE recommend(0.57, 0.67) turned from hold to fix-listing; NL P50-P75 on 5 of 5 nights; supported call 29 Dec -8% -> -5% only, £2,755 -> about £2,774; 31 Dec +2% and 1 Jan -3% withdrawn; 24 Jan-16 Feb -4% -> +5% (+£605)",
   "evidence": "comps.csv comp-central; get_listing_prices 3588993 reason; get_listing_neighborhood_market 3588993"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "3-31 Jan recommend fix-listing: Reyhan's 25 Dec -10% not supported; back to -5% on 3-7 Jan (+£40) and 10-14 Jan (+£39); 8-9 Jan confirm or revert; February raise +5% (+£99)",
   "evidence": "comps.csv comp-central; Smoobu rates"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "3593000",
   "title": "EW13 27-29 Dec fix-listing on all 9 readings; the 25 Dec -10% not asked for (back to -2%, +£45) with 28 Dec min 1; 3 Jan DSO +20% -> +26% clears the £150 floor (+£10); February 0% (+£101)",
   "evidence": "comps.csv comp-central; get_listing_prices 3593000 reason"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "4-9 and 24-28 Jan -8% -> 0% still supported (+£342; inside the +9.6% quality line); Valentine 13-16 Feb -2% -> +10% (+£197); engine -£154 on 4-9 Jan overnight",
   "evidence": "comps.csv comp-central; get_listing_neighborhood_market 3166592"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P06",
   "title": "13-21 Jan guest-paid £144.99/n incl. cleaning = kept P0 / wider P5 (-43% / -55%); 19 remaining open nights all under the NL 2-bed P25, 5 at the £200 floor",
   "evidence": "comps.csv comp-central; get_listing_neighborhood_market 3288517"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "New engine OBA -10% on 9-23 Jan with no save (16 Jan reason): 16-21 Jan £1,373 -> £1,248; 16-19 Jan P25 / -28.4%, 15.8% under the x0.85 line; supported 3-7 Jan 0%, 16-21 Jan 0% (up to +20.8% offsetting the OBA), 22-23 Jan 0%, 24-27 Jan -4%; EV £129 core / £218 upper",
   "evidence": "get_listing_prices 3547481 16 Jan reason; comps.csv comp-west; prices.csv 25 vs 26 Dec"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "recommend fix-listing on every stay (lead -8); 10-14 Jan +3.3% and 15-20 Jan +5.3% / +4.2% supported as undoing Reyhan's cuts; 15-18 Jan P0 tenth day; 21-24 Jan -4.7% from the Airbnb 28-day layer, not PriceLabs; 'lower -7%' on 3090701 5-7 Jan rejected (twin at P33)",
   "evidence": "comps.csv comp-west; get_listing_prices 3090701 3 Jan reason"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "No PriceLabs save on P20, P13 or P02 since 25 Dec 07:00Z (0 listing / group / account entries): the wave (a) and nightly pushes on these listings had no logged save; P20 26 Dec still Blocked",
   "evidence": "get_user_logs; get_listing_date_overrides 3547481"
  }
 ],
 "top5": [
  "Close the double booking now: block 2-4 Jan and 15-18 Jan on the unsynced Barking listing 1455 (day 57; both sections found it bookable at the same totals as 22-25 Dec), then unlist or map it.",
  "Decide the critical items: P12 day 23 (cut again: 10-14 Jan -10%; continues or close); P06 day 18: the reopened nights sold 13-21 Jan on Booking.com at 0.642 (£128.86 / n, 18.0% commission, no booster recorded): confirm and set a guest-paid floor, or revert; make PriceLabs show 13-20 Jan booked; read the Airbnb rules behind 0.765 / 0.7225 / 0.68 (day 58); set both P13 Monthly discounts to 20%.",
  "Scott Ellis NYE (arrival in 3 days, no booking for 27 days): one call, 29 Dec -8% -> -5% only (£2,755 -> about £2,774); hold 30 Dec-2 Jan. The comp tool now reads fix-listing, so 31 Dec +2% and 1 Jan -3% are withdrawn. The 20% offer is your separate call; do not stack.",
  "Reyhan's 25 Dec saves (a-reyhan-2312): confirm or revert all 15; P11 3-14 Jan back to -5% (+£97 list, Masters week included); EW13 -10% recognised, 28 Dec min 1 (arrival tomorrow); P14 minimum 536 (special setup) and check Smoobu got it; P11 30 Jan min 2 / 31 Jan min 1. Ask PriceLabs why the 25 Dec job skipped EW19 / P04 / P08 and who else uses the login (two different IP addresses on one login).",
  "Undo the PriceLabs discounts the comps reject, and stop the OBA cutting flats ahead of their market: P04 January +5% / 0% (+£252 / +£186) and February -2% / +5% on 18-20 Feb; SEG 24 Jan-16 Feb +5% (+£605); P05 January 0% (+£342) and Valentine +10% (+£197); P20 3-7 / 16-23 / 27 Jan 0% and 24-26 Jan -4% (+£310); EW13 February 0% (+£101) and 3 Jan +26%; P11 February +3% (+£99); P13 10-20 Jan (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb; OBA Market Driven on P20 and P05."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed in wave (a) (07:33:44Z) and today (07:01:15Z) with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; nightly push 26 Dec 00:11:44Z (23h59m49s); engine 25 Jan -£13, 10 Jan -£12; Vrbo copy last push 24 Feb 2026 (304 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 05:29:02Z (23h35m14s); engine -£97; below the 3-BR P25 on 11 of 12 dates (n 28, indicative)"
  },
  {
   "ref": "P04",
   "change": "PriceLabs now holds the 15-18 Jan sale (06:45:19Z refresh); skipped the 25 Dec job (about 47 h without a push); 1455 still on sale over booked 2-3 Jan and 15-17 Jan (day 57); engine -£106; 19-31 Jan 12 of 13 nights under market P25; next 30 40.0%; rec base 200 -> 199; no save since 20 Dec"
  },
  {
   "ref": "P05",
   "change": "Engine -£277: 29 Dec blocker £2,154 -> £1,979; 4-9 Jan -£154 (OBA -15%, DSO -8%); next 30 56.7% (Soft by window roll)"
  },
  {
   "ref": "P06",
   "change": "Sold 13-21 Jan on Booking.com (£1,030.88 room = 0.642 of £1,606; 18.0% commission); not registered in PriceLabs; 19 open nights £4,015, 5 at £200; new unsellable 10-12 Jan; Reyhan 25-26 Dec -10% (26 Dec £219, unsellable); next 30 53.3%"
  },
  {
   "ref": "P07",
   "change": "Intentional block; wave (a) 07:33:30Z; today 07:00:57Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; skipped the 25 Dec wave; pushed 06:51:39Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; wave (a) 07:34:02Z; three comps unpriced"
  },
  {
   "ref": "P10",
   "change": "Handed back; wave (a) 07:33:38Z"
  },
  {
   "ref": "P11",
   "change": "Reyhan 3-7 Jan -8% -> -10%, 8-9 Jan and 10-14 Jan -5% -> -10% (£1,818 -> £1,757); 25 Dec +15% min 1, lapsed (£204); 30-31 Jan still min 3; pace -44.4%"
  },
  {
   "ref": "P12",
   "change": "Day 23; Reyhan 25-27 Dec -10% min 2 and 10-14 Jan -10% (£922 -> £881), copied to the Vrbo copy; 25 Dec lapsed (£244); tonight £259 open; 51 open nights £10,369"
  },
  {
   "ref": "P13",
   "change": "No save; engine 3064856 -£36 / 3090701 +£21; twins 3 Jan £160 vs £185 (OBA gap narrowing); 15-18 Jan P0 tenth day; 21-24 Jan -4.7% from the Airbnb 28-day layer; Monthly 25% on both (sixth day on 3090701)"
  },
  {
   "ref": "P14",
   "change": "Minimum 565 -> 536 (Reyhan, 21:17:40Z, second IP address); PriceLabs £536 vs Smoobu £565 on 60 nights at 06:55Z; pushed 07:00:24Z; 25 Dec and tonight unsold"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); comp 1528442618668335413 unpriced 11 of 11"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £158-£194"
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
   "change": "No save; engine OBA -10% on 9-23 Jan (16-21 Jan £1,373 -> £1,248); 16-19 Jan P25 / -28.4%; 21-24 Jan P62 -> P25; tonight still Blocked (£567); next 30 51.7% (roll)"
  },
  {
   "ref": "Scott Ellis",
   "change": "No save; NYE £2,738 -> £2,755 (engine +£17); offer day 35 (card £1,983.60); recency on, no recency line; `recommend` now fix-listing; no Airbnb booking for 27 days"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "26 Dec min 2 applied; Reyhan 25-29 Dec -10% (27-28 Dec 242 / 296 -> 223 / 270); 25 Dec unsold; 28 Dec still min 2; 3-4 Jan card room £143.28 (< floor by £6.72); next 30 86.7%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "Skipped the 25 Dec wave; pushed 06:44:22Z; 30 Dec 327 -> 340 (min 1); next 30 96.7%"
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
   "recommendation": "Confirm 200 and record, or revert to 220. The levers are the DSOs and the OBA (rows 9, 19)",
   "reason": "next 30 40.0% vs 20%; +14.3% vs 2-BR P50 £175; open average £126.05, -27.6% vs P50; January P20-P43 vs comps; 19-31 Jan 12 of 13 nights under market P25"
  },
  {
   "ref": "P05",
   "base": "580 / 546",
   "recommendation": "Hold 580 and record it (a-reyhan-1312). The rec 546 cut is not supported: at -8% the comps sit P0 / -6% to -9% kept and every 0% stay is inside the +9.6% line. The levers are Reyhan's -8% and the OBA -15% (rows 11, 19)",
   "reason": "next 30 56.7% vs 39%; q +0.096; +3.0% vs 4-BR P50 £563; first stay made at 580 (29 Apr-8 May)"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only; the floor is part of the a-p06-reopen-0912 decision)",
   "reason": "reopening unconfirmed; open average £204.23, -51.5% vs the 25 Dec P50 £421; -14.8% vs today's P50 £419; first reopened stay sold at £128.86 / n room on Booking.com"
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
   "recommendation": "Hold 286; the rec 277 cut is not supported (fix-listing = no price move)",
   "reason": "26.7% vs 34% (next 60 23.3% vs 27%); +0.4% vs P50 £285; open average £155.30, -45.9% vs the 25 Dec P50 £287; January `recommend` fix-listing"
  },
  {
   "ref": "P12",
   "base": "299 / 290",
   "recommendation": "Hold; handback decision first",
   "reason": "+45.9% vs 2-BR P50 £205; continuing 30.0% vs 33%; open average £194.24 (-5.2%)"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (3064856), 254 (3090701)",
   "recommendation": "Keep 270 and record it (sixteenth day). 250 not supported",
   "reason": "26.7% vs 32%; +26.8% vs P50 £213; open average £164.61 / £172.22, -22.0% / -18.4% vs the 25 Dec P50 £211; January P0-P83"
  },
  {
   "ref": "P14",
   "base": "565 / min now 536 / rec 524",
   "recommendation": "Numbers only",
   "reason": "0% vs 28%; 60 of 60 at the minimum in PriceLabs"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 335",
   "recommendation": "Conflict: confirm 350 or record 330. The January levers are the DSOs and the OBA (rows 12, 19)",
   "reason": "51.7% vs 27%; +31.0% vs P50 £252; open average £210.87, -16.0% vs the 25 Dec P50 £251 (after Reyhan's cuts and the new OBA -10%); January P22-P83"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+16.0% vs 3-BR P50 £388; next 30 80.0% vs 35%; late January / February cards P0 kept (0.720 layer)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 292",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs 1-BR P50 £173; next 30 86.7%; 0 reviews; open average £230.67 (3 nights)"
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
