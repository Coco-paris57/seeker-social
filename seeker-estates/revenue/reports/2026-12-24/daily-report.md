# Seeker Estates - Daily revenue report, 2026-12-24 (Thursday, Christmas Eve)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-24/kpi_pack.json` and `kpi_summary.md`. Headline last 30: 153 n / £34,164.01 / 36.4% / ADR £223.29 / RevPAR £81.34.
  - **9 check lines failing (9 yesterday):** paid-vs-price on P04 (-20%), P06 (-31%), P13 (-42%) and P20 (-18%); "not in PriceLabs" on P15-P19. Warnings: P11 booked vs market (28% vs 35%) and paid-vs-price (-9%); **P20 "3% of next 30 nights blocked (reason unknown)"** = the 26 Dec block (a-reyhan-0912).
  - These paid-vs-price lines use today's `booked_price`, which PriceLabs moved on 159 of 204 booked nights overnight (channel §9). They are not new leaks.
- All seven sections in `reports/2026-12-24/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-23/daily-report.md` (yesterday), the dashboard action list (24 Dec, before this step: **63 open**), the full id list (**195 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-24 Dec are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 23 -> 24 Dec: **no new row** (721 rows). The only change is a P11 Airbnb 19-23 Dec 2025 stay that aged out (no KPI effect; it moves P11's channel mix to Booking.com 56.4% / Airbnb 41.6%; occupancy).
  - `prices.csv` 23 vs 24 Dec on the 25 Dec-21 Feb overlap (pricelabs, market, comp sections).
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (comp-west 2,026 + comp-central 2,594 + comp-east 1,121 rows = 5,741) and `channel_checks.csv` (45 Airbnb rows). So the pack still lists all three as missing, and ARI, RGI and price percentiles are null.
- **`prices.csv` today starts 25 Dec.** Tonight (24 Dec) comes from the Smoobu live pull (occupancy, channel) or PriceLabs `get_listing_prices` (EW13 £200, P12 £233). These are marked.
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" and "adults" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date. **Its Smoobu block was shortened on 23 Dec: it now starts 31 Jan 2027, not 4 Jan** (occupancy). 24-26 Dec and 4-30 Jan count as inventory in the Smoobu view. The reopening, now 30 nights, stays with you as "confirm or revert" (day 16). No P06 price is proposed.
  - P14 gets numbers only (special setup).
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). Today they are identical on 8-21 Jan (prices.csv) and £22 apart on 7 Jan (171 vs 193, engine). Row 16 keeps them distinct on every changed night.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** No min 1 or 2 is proposed on any P04 night. **The unsynced copy 1455 still accepts 2-night stays** (channel, comp-east), on a listing PriceLabs cannot reach (row 3).
- **`darts_override_24oct`: not re-raised.** Only its recorded scope is asked (row 25).
- **Not raised again:** the Booking.com +15% markup and derived plans (only whether +15% is live); the Visibility Booster; the 15% weekly / 20% monthly stay discounts (only the gaps beyond them: EW long stays at 0.68, P13 Monthly 25%); Booking.com promotion stacking (size only); P20 max 4 guests (the capacity-6 display stays "confirm or revert").
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **Reyhan saved 25 date-specific overrides on 23 Dec, 10:38:41Z-21:04:22Z** (pricelabs; no base, min or max change). They came after yesterday's run, which is why it reported 0 entries.
  - Edits that conflict with a standing decision (P12 handback, P06 block) or with the evidence (SEG New Year, P20 January) go to you as **"confirm or revert"** under the new id **a-reyhan-2312**. The one that follows the evidence (EW13 24-26 Dec -8% on soft nights) is recognised (section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night.
- Live price = PriceLabs `pricelabs_price` in `prices.csv` 24 Dec. It equals Smoobu on every mapped open night: 0 mismatches over £2 today (pricelabs M1).
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Per-night results are in the rows. Scratch script: `/tmp/claude-0/s/091863761857/scratchpad/strategy24/size.py`.
- Bounds: `listings.csv` 24 Dec. Base, min and max are unchanged on all 23 listings (pricelabs; file diff 23 vs 24 Dec identical).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **One record suggests Smoobu displays UTC+1** (P11 block, 20 Dec: PriceLabs `cancelled_on` 11:18:11Z vs Smoobu 12:18:10).
- **Where it matters today: the P06 block change is stamped 23 Dec 16:33:57 (Smoobu).** At UTC+1 that is **15:33:57Z, about six minutes after Reyhan's 15:28:05Z P06 save** (24-25 Dec -5%). Read as UTC it is 16:33:57Z, about an hour later. Either way it falls between Reyhan's afternoon and evening sessions on the same login. **Who changed the block is NOT CHECKED** (Smoobu GET returns no author).
- London is on GMT in December, so "23:00 London" = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-24 Dec are in the container; nothing older.
   - Smoobu: **one availability change: P06 4-30 Jan opened** (27 nights, £7,738 list, min 3-4; block now from 31 Jan). Min-stay changes on open nights: P06 24 Dec 3 -> 2, Scott Ellis 30 Dec 4 -> 3, P14 21 Feb 5 -> 4 (occupancy). No other unit changed availability.
   - P20 26 Dec is still Blocked in Smoobu and PriceLabs (£595, min 1; +100% DSO behind it).
2. **No booking since 23 Dec on any channel, mapped or unmapped, second day running.** reservations.csv, the live Smoobu pull (06:56:51Z) and PriceLabs `get_pms_reservations` (0 rows, booked 23-24 Dec) agree. No cancellation. The newest record is still P11 Booking.com 1-7 Feb (created 21 Dec 13:03 Smoobu); the last Airbnb booking was created 20 Dec 13:49 (Smoobu).
3. **PriceLabs activity log since 23 Dec 07:00Z: 25 listing-level entries, all Reyhan's login, all `add_custom_pricing` (DSO) or its "copied from parent" twin on the P12 Vrbo copy. 0 group-level and 0 account-level entries** (pricelabs). They came from **three different IP addresses on one login**, two of which share one network prefix, alternating within seconds (e.g. SEG 21:03:14 / 21:03:19 / 21:03:26 / 21:03:32Z).
4. **Two new push waves on 23 Dec (pricelabs):**
   - **(a) 08:00:10-08:18:30Z: no save behind it.** No log entry at any level before 10:38:41Z. Each listing was pushed 13h20m27s-13h26m29s after its 22 Dec evening-wave push, **in the same order** (EW19, P04, P13 x2, P05, P14, P07, P10, P01, P09, P08, P11, P13 Vrbo, P11 Vrbo). That fits a queued automatic job (inference). Whether a dashboard Sync Now started it is UNKNOWN: `get_user_logs` has no Sync Now action. Our 23 Dec run was in progress then and made only get_* calls.
   - **(b) 21:02:10-21:05:28Z: a person.** Each push came 13-66 s after one of Reyhan's saves on the same listing (P12 21:01:50 -> 21:02:10; P06 21:02:27 -> 21:02:41; P20 21:02:52 -> 21:03:05; P12 Vrbo 21:01:50 -> 21:03:52; SEG 21:03:32 -> 21:04:06; EW13 21:04:22 -> 21:05:28).
   - Nightly: only P02 ran (24 Dec 00:13:11Z, 24h01m16s after its last push); P03 Channex 05:56:21Z (23h20m32s).
5. **Process.**
   - Every PriceLabs call was read-only and **every agent kept to one PriceLabs call per message**: pricelabs 7, market 16, comp-west 6, comp-east 6, comp-central 4, channel 1, occupancy 1. No write, sync, refresh or nudge tool was used.
   - **Tool change:** PriceLabs `get_neighbourhood_data` is no longer available. The agents used `get_listing_neighborhood_market` (bedroom-matched daily bands). **Daily market figures are not like-for-like with 23 Dec; the summary percentiles are** (P50 moved £0-2).
   - **Booking.com live: AWS WAF challenge at 07:02:06Z (channel)**; not retried, not bypassed. Vrbo was refused by the proxy (403). Agoda was not tried. Direct has no URL.
   - No comp was replaced today (central 80/80, east 31/31, west 26/26 pages HTTP 200).
6. **Smoobu pagination fault, day 28.** The full pull missed 3 ids and duplicated 3; month pulls recovered them; every affected record is outside every window (occupancy).

## 1. Overnight: no booking; Reyhan cut five listings by hand; P06's block moved to 31 Jan

| Change | Detail | View |
|---|---|---|
| Bookings | **None** on any channel since 23 Dec 06:58Z (second day). 7-day pickup (made 18-24 Dec, mapped) **2 bookings / 9 n / £1,177.95** in both views (the P12 17 Dec cancellation left the window) | KPI scoreboard |
| PriceLabs log | **25 DSO saves by Reyhan, 23 Dec 10:38:41-21:04:22Z** on P12 (+Vrbo copy), P06, SEG, EW13, P20; three different IP addresses on one login | section 2 |
| Push waves | **08:00-08:18Z no save (queued job, inference); 21:02-21:05Z = Reyhan's saves** | section 4 |
| **P06 Smoobu block** | **now from 31 Jan (was 4 Jan); modified 23 Dec 16:33:57 (Smoobu); 4-30 Jan open (27 n, £7,738 list) and live on Airbnb; PriceLabs still holds those nights unavailable (occupancy 1)** | section 7 |
| Engine, no setting change (08:00Z wave) | **P05 -£144** (29 Dec blocker 2,181 -> 2,116), **P11 -£87** (25 Dec 227 -> 215, 22 Jan 203 -> 179), **P04 -£44** (7 Jan 117 -> 140, 21 Feb 182 -> 152), P13 3064856 -£37 / 3090701 +£95 (7 Jan 171 vs 193), SEG 24 Jan-21 Feb -£5 to -£15 a night | section 5 |
| Airbnb | 1455 returned in stay-specific searches over booked 2-3 Jan (channel and comp-east now agree); P13 Monthly still 25% on both; SEG offer still on (card 0.720) **on top of the new SEG cuts**; lead-0 cards 0.850 with no hidden 0.9 (new) | sections 6, 9, 10 |

- **Lapsed unsold, 23 Dec (handback-aware): P11 £219, P14 £565.** Continuing adds P12 £263. **Unmapped: EW13 23 Dec did not sell** (no reservation covers it; it was £184 min 3, Reyhan cut it to -15% at 15:29:30Z).
- **Tonight (24 Dec) open:** mapped **P11 £205 (min 2; 24-25 Dec £420, exact-only)**, P14 £565, **P06 £310 (numbers only; min 2, 24-26 Dec £1,014)**; continuing adds **P12 £233 (min 3, not bookable)**; **unmapped EW13 £200 (min 3; 24-28 Dec 5 n £1,121, min 3/3/3/2/2)**.
- **next_7 moves are window rolls, not sales or cancellations** (occupancy, pricelabs, comp-central agree):
  - EW13 0% -> 14% = the 29 Dec check-in (stay made 1 Dec) entering a 23-29 Dec window.
  - SEG and P05 100% -> 86% = the already-open 29 Dec entering the window (SEG NYE run; P05 +300% gap-blocker).
- **Orphans:** 0 orphan nights between bookings in the next 60, mapped or unmapped, either P12 view. **Unsellable arrivals** (run shorter than its min): P11 25 Dec, 30-31 Jan; EW13 28 Dec; SEG 2 Jan; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; P12 27 Dec (handback); P06 26 Dec and **new P06 29-30 Jan** (numbers only) (row 20).

## 2. Reyhan's 23 Dec saves: what each does, and the call on each. Yesterday's Top 5: none applied

**Source:** pricelabs (activity log, H1-H5); market §2; comp-central, comp-east, comp-west, channel (their log pulls agree).

| Time (23 Dec, Z) | Listing | Final DSO | Price effect (prices.csv / Smoobu) | Evidence | **Call** |
|---|---|---|---|---|---|
| 10:38:41 then **21:01:39 / 21:01:50** | **P12** 2699998 + Vrbo copy | 23-25 Dec -5% then **-12%** min 3; **26-27 Dec -3%** min 2 | 24 Dec 268 -> 233; **25 Dec 266 -> 232**; 26 Dec 281 -> 276; 27 Dec 290 -> 286 (min 2 on a one-night run) | `handbacks.P12` last night 13 Dec; 51 open nights £10,618; Mile End 25-27 Dec -14.2 / -13.4 / -24.0 vs STLY | **Conflicts with a standing decision: confirm or revert (critical, row 1)** |
| 10:40:07-15:28:31 then **21:03:14-21:03:32** | **SEG** 3588993 | 29 Dec -5% min 4; 30 Dec -5% min 3; **31 Dec 0% (was +10%)**; **1-2 Jan -8% (was -5%)** | **29 Dec-2 Jan £3,043 -> £2,821 (-£222)**; 30 Dec min 4 -> 3 | market: NW8 3-BR 31 Dec / 1 / 2 Jan +3.5 / +7.7 / +5.1 vs STLY ("against the market"); comp-central `recommend(0.86, 0.62)` raise +10%; channel: the 20% offer is still on top (card £2,031.12) | **Against the evidence: confirm or revert to the single figure in row 6** |
| 15:29:30-15:29:40 then **21:04:16 / 21:04:22** | **EW13** 3593000 | 23 Dec -15%; **24-26 Dec -8% min 3**; **27-28 Dec -2% min 2** | 24 Dec 220 -> **200**; 25-26 Dec 222 / 229 -> 204 / 211; 27 Dec 237 -> 227; 28 Dec 273 -> 279 (engine up); 24-28 Dec run £1,181 -> £1,121 | market: N1 1-BR 25-27 Dec -14.3 / -21.6 / -13.8 vs STLY, 25-26 Dec at P50 + £28-30, under P75; comp-central: 24-28 Dec P50 / +7% kept, fix-listing, "no further cut, hold -8%" | **-8% recognised (follows the soft market). Min 3 re-saved three times: confirm intent; the evidence says min 2 (row 5)** |
| 21:02:46 / **21:02:52** | **P20** 3547481 | **3-7 Jan -5% -> -10%** min 2; **15-27 Jan -5% -> -8%** min 3 | 3-7 Jan **£1,151 -> £1,056**; 16-27 Jan **£2,712 -> £2,635**; 24 Jan £195 vs £180 floor (1.08x) | comp-west: 3-6 Jan P36 -> **P27 / -22.0%, 8.2% under the x0.85 line**; 16-19 Jan **P22 / -20.9%**; same-id comps flat; market: CW 3-6 Jan +6.7 / +4.1 / +2.4 / +0.8 vs STLY, 16-17 Jan +3.0 / +2.7 | **Against the evidence: confirm or revert (row 10)** |
| 10:39:37 / 15:28:05 / **21:02:27** | **P06** 3288517 | 24-25 Dec **-10%** min 2 | 24 Dec 351 -> 310; 25 Dec 361 -> **320** (under the 2-BR P25 £343) | policy intentional block; reopening unconfirmed | **Numbers only; conflicts with a standing decision: confirm or revert with row 2** |

- **Recognised (the evidence supports them):** EW13 24-26 Dec -8% (market and comp-central compatible, see conflict 3); carried: P11 15 Jan-28 Feb -2%, P13 3-7 Jan -8%, P11 23-25 Dec 0%, EW13 3 Jan +20%.
- **EW13 23 Dec -15%: moot** (the night lapsed unsold).
- **Login question (for you; no names or addresses needed): does anyone else use Reyhan's PriceLabs login?** The 25 saves came from three different IP addresses on one login, alternating within seconds. Whether that is one person on two connections or two people is UNKNOWN (eleventh day of the question).

**Yesterday's Top 5: applied or not** (pricelabs H5; occupancy; channel)

| Yesterday's item | Status 24 Dec | Evidence | Day count |
|---|---|---|---|
| 1a. EW13 23-26 Dec min 3 -> 2 | **Not applied; cut to -8% instead, min 3 re-saved** | live DSO 24-26 Dec -8% min 3 (21:04:16Z); channel: 24-26 Dec not offered | third day asked |
| 1b. EW13 28 Dec min 1 | **Not applied** | 28 Dec -2% min 2 (21:04:22Z), £279, one-night run | third day |
| 1c. EW13 23 Dec keep -10% | **Cut to -15%, lapsed unsold** | occupancy | moot |
| 1d. EW13 24-27 Dec no cut | **Did not hold: -8% / -2%** (24-27 Dec £908 -> £842 in Smoobu) | pricelabs H2 | recognised today |
| 1e. P11 30 Jan min 2 / 31 Jan min 1 | **Not applied** | still min 3 on a 2-night run (£214 / £174) | third day |
| 2a. P12 handback decision | **Undecided, day 21; now cut by hand** | section 3 | day 21 |
| 2b. 1455: close 2-3 Jan | **Not done, day 55** | section 9 | day 55 |
| 2c. P06 reopening | **Not decided; the block was shortened to 31 Jan instead** | section 7 | day 16 |
| 2d. Hidden Airbnb layers | **Not changed, day 56** | channel §1 | day 56 |
| 2e. Both P13 Monthly 25% -> 20% | **Not done** (fourth day on 3090701) | channel §4 | fourth day |
| 3a. SEG NYE revert (about £3,159) | **Reversed the other way: £2,821** | section 6 | - |
| 3b. SEG Booking Recency off | **Not applied** (`booking_factor_on` true) | pricelabs H7 | - |
| 4a. a-reyhan-2112 EW13 February -3% -> 0% | **Not applied** (8 Feb still £215) | pricelabs H5 | third day |
| 4b. a-reyhan-2012 (P05 January, P04 February, P13 10-14 Jan) | **Not reverted** (P05 4 Jan £404; P04 1-22 Feb min 4) | pricelabs H5 | fourth day |
| 4c. Wave trigger question | **Not answered; a second unlogged wave ran at 08:00Z** | section 4 | - |
| 5. a-discount-cut | **No cut removed; three new cuts (P20, P12, P06)** | pricelabs H3, C1, H4 | - |
| 5. t-feb-compression-2312 | **Not applied** (no February log entry) | pricelabs H5 | second day |


## 3. P12 Mile End: post-handback day 21, now priced by hand (CRITICAL)

**Source:** pricelabs C1; occupancy (P12); comp-east Priority 2; channel §6; market §2.

- **Policy:** last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block. Day 21, undecided. Owner agreement NOT CHECKED.
- **New on 23 Dec: someone is actively pricing the flat.** Reyhan saved three DSOs on 2699998, copied to the Vrbo copy `_386e…`: 23-25 Dec -5% (10:38:41Z), then **-12% min 3 (21:01:39Z)**, and **26-27 Dec -3% min 2 (21:01:50Z)**. The 21:02:10Z P12 push followed 20 s later.
- **Open inventory (pricelabs): 51 nights, £10,618** = 25-27 Dec £794 + 6 Jan-22 Feb 48 n £9,824. Smoobu = PriceLabs on every night.
  - Tonight: £233 (PriceLabs user price £252), min 3, not bookable. 27 Dec £286 min 2 is a one-night run before the 28 Dec check-in.
- **On sale:** Airbnb 1414703602412646285 is bookable on **14 of 19 stays** (comp-east). The 24-27 Dec card shows the "originally £891" strikethrough again (channel).
  - comp-east now reads strikethroughs as unreliable: on four of our cards the strike flipped overnight with the total unchanged. **So yesterday's "lost visible discount" step is withdrawn.**
  - Card vs room tonight: 24-28 Dec minus 25-28 Dec puts 24 Dec at about £265 on the card vs £233 room (inference, NOT VERIFIED).
  - Booking.com and Vrbo: NOT CHECKED.

| View | Next 30 (24 Dec-22 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | -9 n / -£1,666.96 / **-47.4%** | 24-27 Dec 4 n £1,027 (min 3/3/2/2); 6-22 Jan 17 n £3,287 |

- **Decision (row 1, critical, day 21):**
  - **(A) Handed back:** revert Reyhan's three P12 saves (moot once closed) and close P12 everywhere from tonight except the booked 28 Dec-5 Jan: Smoobu "Blocked channel" on 2699998; Airbnb calendar; Booking.com calendar; PriceLabs 2699998 and `_386e…` > Sync off.
  - **(B) Continuing:** update `policy.json handbacks.P12` (that also confirms Reyhan's saves), then row 23.
- **If continuing (comp-east, conflict 7):** Christmas now sits inside the band range after Reyhan's -12% / -3% (24-27 Dec room £247 in £224-263; 25-28 Dec £264.67 in £237-279; Mile End 24-27 Dec 49.2% vs STLY 64.9%), so **hold; no further cut**. The remaining lever is min stay: **24 Dec min 3 -> 1, 25 Dec min 3 -> 2**. January: **6-9 Jan -5% -> 0%** (211 / 210 / 196 / 190 -> 222 / 221 / 206 / 200, **+£42**); **10-14 Jan -5% -> 0%** (185 / 184 / 186 / 189 / 189 -> 195 / 194 / 196 / 199 / 199, **+£50**); 15-16 Jan 0% optional (+£21); from 18 Jan hold the room (28-day layer).
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 37): 15/19 on recorded data; a second unlogged wave

**Source:** pricelabs (waves, push freshness, M1).

| Listing | Previous push (Z) | This push (Z) | Interval (upper bound) | Trigger | Strict rule |
|---|---|---|---|---|---|
| 13 morning-wave listings (EW19, P04, P13 x2, P05, P14, P07, P10, P01, P09, P08, P11) | 22 Dec 18:39-18:50 | 23 Dec 08:00:10-08:11:04 | 13h20m27s-13h26m29s | **no save (queued job, inference)** | pass; **22h36m-22h55m old at 06:55Z: they breach 24 h at 08:00-08:18Z today unless the job repeats** |
| P02 2999946 | 23 Dec 00:11:55 | 24 Dec 00:13:11 | 24h01m16s | nightly | pass on the by-07:00Z test, just over 24 h |
| **SEG** 3588993 | 22 Dec 18:38:57 | 23 Dec 21:04:06 | **26h25m09s** | Reyhan's save | fail (upper bound) |
| **EW13** 3593000 | 22 Dec 18:41:06 | 23 Dec 21:05:28 | **26h24m22s** | Reyhan's save | fail (upper bound) |
| **P20** 3547481 | 22 Dec 18:41:01 | 23 Dec 21:03:05 | **26h22m04s** | Reyhan's save | fail (upper bound) |
| **P06** 3288517 | 22 Dec 18:45:10 | 23 Dec 21:02:41 | **26h17m31s** | Reyhan's save | fail (upper bound) |
| P12 2699998 | 23 Dec 00:21:48 | 23 Dec 21:02:10 | 20h40m22s | Reyhan's save | pass |
| P03 Channex | 23 Dec 06:35:49 | 24 Dec 05:56:21 | 23h20m32s | Channex | pass |
| P12 Vrbo `_386e…` | - | 23 Dec 21:03:52 | 26h23m48s | save (copied from parent) | over 24 h |
| P02 Vrbo `_ca1c…` | - | 24 Feb 2026 | **302 days** | none | push on, not pushing (t-p02-vrbo) |

- **Strict rule (pushed by 07:00Z and under 24 h since the previous push): 15 of 19 non-Vrbo listings pass on recorded data** (yesterday 14/19).
  - The four fails (SEG, EW13, P20, P06) are **upper bounds**: the 10:38Z / 15:28Z saves on those listings probably pushed too, and `last_date_pushed` keeps only the latest push (pricelabs, inference).
- **Is pushing now a ~12-24 h per-listing cycle? Not uniformly** (pricelabs). P02 and P03 run on about 24 h; the 08:00Z wave came 13h21m after the 22 Dec evening wave, which was itself unexplained; the 21:02Z wave was saves.
- **Sync is clean:** 0 open nights with a gap over £2 on P12 (51), P11 (46), P13 3064856 (51), P05 (33), P14 (60), P06 (2), P20 (36), P04 (50) (pricelabs M1). Both waves reached Smoobu (P11 25 Dec £215 / £215; P20 3 Jan £230 / £230; P12 25 Dec £232 / £232). Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex). **P06 4-30 Jan is not in this check: PriceLabs does not price those nights** (section 7).
- **What to ask (row 8):**
  - **PriceLabs support:** "What triggered the 23 Dec 08:00:07Z refresh on 3593001 and the sequence to 08:18:30Z, which repeated the 22 Dec 18:38:56Z order 13h20m-13h26m later? Is a queued job re-running? Are Sync Now, Refresh All or account-level saves logged anywhere we can read?"
  - **The team:** did anyone press Sync Now or save an account setting at about 08:00Z or 18:38Z (22 Dec)? Who uses Reyhan's login from the third IP address?
  - **Check tomorrow** whether the morning-wave listings were pushed again before their 24-hour mark (08:00-08:18Z today).
  - State the rule: (a) fixed nightly time, or (b) every listing pushed within 24 h.

## 5. Engine moves overnight (not edits): what to check

**Source:** pricelabs H6 (prices 23 vs 24 Dec, listings with no log entry); occupancy (Smoobu list diff incl. tonight); market §2 (lead-time steps); comp-central / comp-west / comp-east (engine notes). **No setting changed on these listings. The prices moved at the 08:00Z wave through the uncustomized price.**

| Listing | Move on open nights | Notable nights | Check |
|---|---|---|---|
| **P05** | **-£144 on 32 nights** | **29 Dec blocker 2,181 -> 2,116**; 7 Jan 396 -> 373; **22 Jan 368 -> 406**; 21 Feb 444 -> 401 | `reason` on 3166592 29 Dec (row 19); blocker intent (row 20) |
| **P11** | **-£87 on 45 nights** (Smoobu incl. tonight -£100) | **25 Dec 227 -> 215**; 3-6 Jan -£39; 7 Jan 152 -> 162; **22 Jan 203 -> 179**; 21 Feb 203 -> 184 | `reason` on 3064196 22 Jan (row 19) |
| **P04** | **-£44 on 49 nights** | 4-6 Jan -£7-8 each; **7 Jan 117 -> 140**; 22 Jan 135 -> 127; **21 Feb 182 -> 152** | `reason` (row 19) |
| **P13** | 3064856 **-£37**; 3090701 **+£95** | 3064856 3-6 Jan -£42 (189 / 182 / 177 / 177 -> 178 / 171 / 167 / 167); **7 Jan 171 vs 193 on the twins (£22 apart)**; 21 Feb -£30 / -£37 | twins row 16 |
| **SEG** | **24 Jan-21 Feb -£5 to -£15 a night** (DSO unchanged since 7 Dec) | 7 Feb 336 -> 320; 21 Feb 344 -> 285 | row 9 is sized on today's lower prices |
| EW19 | -£10 | 30 Dec 326 -> 316 (min 1) | hold |
| P20 | engine part only: 22 Jan +£17 (243), 28 Jan -£5, 21 Feb -£19 | the rest of P20's -£222 is Reyhan's DSOs | row 10 |

- **The pattern (pricelabs, market; inference):** the dates that jump sit at the same lead times on every listing: **up around 14 days out (7 Jan)**, **shifted around 29 days out (22 Jan)**, **down at the far edge (21 Feb)**. That is lead-time logic, not a setting change.
- **Unlogged cuts on open nights, summed here: about £275** (P05 -£144, P11 -£87, P04 -£44), against about £163 yesterday. Unlogged rises: 3090701 +£95 (and 3064856's 7 Jan +£11). SEG's February slide is a further cut on unmapped inventory.
- **P11 25 Dec -£12 (engine): hold.** Camden 25 Dec is -15.8 vs STLY; at lead 1 on a soft night there is no market case to raise it (market), and comp-central makes no 25 Dec call (24-26 Dec no longer bookable as a stay; 26 Dec booked).

## 6. Scott Ellis Gardens (3588993, unmapped): New Year cut by hand while the offer stays on; arrival in 5 days

**Source:** occupancy; pricelabs H1, H7; channel §3; comp-central SEG (incl. `reason` breakdown); market §2, §4.

- **No Scott Ellis Airbnb booking for 25 days** (last created 29 Nov). Next 30: **25/30 = 83.3%, £5,419.87** (window roll). Next 60: 26/60 = 43.3%.
- **NYE run (open 29 Dec-2 Jan, min 4 / 3 / 3 / 2 / 2): 608 / 599 / 579 / 525 / 510 = £2,821** (yesterday £3,043). The uncustomized price barely moved (29 Dec 558 -> 552): the -£222 is Reyhan's 21:03Z DSOs.
- **`reason` breakdown (comp-central, refresh 23 Dec 21:04:05Z):** demand factor +31% to +50%, OBA +10%, seasonality -2% to -24%, DSO -5% / -5% / none / -8% / -8%. **No Booking Recency line yet on any of the five nights.** Engine price without DSOs: 640 / 630 / 579 / 570 / 555 = £2,974.

| Stay (lead) | Smoobu 24 Dec (23 Dec) | Airbnb card room (channel, 0.720) | comp-central position | Market (NW8 3-BR, bedroom-matched) |
|---|---|---|---|---|
| **29 Dec-3 Jan (5)** | **£2,821 (£3,043)** | **£2,031.12 (-£789.88)** | P14 / -35% vs 3-bed band (n 7); kept n 0 | rooms between P50 and P75 on 5 of 5 nights (yesterday above P75 on 5 of 5) |
| 29 Dec-2 Jan (5) | £2,311 (£2,524) | £1,663.92 | P20 / -48% band (n 5) | 29-30 Dec +0.5 / -4.5 vs STLY |
| 31 Dec-3 Jan (7) | £1,614 (£1,718) | £1,162.08 | P17 / -45% band; P0 / -30% rated wider (n 1) | **31 Dec 71.5% vs 54.5 (+3.5 vs STLY): compressed; SEG 579 vs F 494.6 (+£84.4, yesterday +£171.3)** |
| 1-3 Jan (8) | £1,035 (£1,044) | £745.20 | P33 / -55% (n 3) | **1 / 2 Jan +7.7 / +5.1 vs STLY** |

**SEG NYE, one call (conflict 1): 31 Dec 0% -> +5%, 1 Jan -8% -> -3%, hold 29-30 Dec (-5%) and 2 Jan (-8%).**
- Per night: 608 / 599 / **579 -> about 608** / **525 -> about 554** / 510. **£2,821 -> about £2,879 (+£58, estimate).**
- **Why this figure, not comp-central's £2,974 or yesterday's £3,159:** all three sources point up (comp-central `recommend(0.86, 0.62)` raise +10%; market "against the market on 31 Dec-2 Jan"; NW8 above STLY on 31 Dec-2 Jan). The ceiling is the size. SEG has 0 reviews and the rated sample is n 0-1, so both comp-central and market cap the call, and the cap that holds on every night is the bedroom-matched **3-BR P75 (637 / 636 / 610 / 559 / 519)**. comp-central's 0% target (640 / 630 / 579 / 570 / 555) sits **above that P75 on 29 Dec, 1 Jan and 2 Jan**, despite its "inside P75" note. Yesterday's £3,159 is above it on all three New Year nights. Market's figure is the only one inside P75 on all five nights.
- **Booking Recency: turn it off on SEG before it starts** (still ON, default; latest booked_date 10 Dec, so it starts about 25 Dec, inference; no recency line yet in the `reason` read). Row 19.
- **The 20% Special offer (day 33) stays your separate call. Do not stack.** Today the DSO cuts and the offer are stacked: the guest pays £159.84 less than yesterday for 29 Dec-3 Jan. If you end the offer (card 0.720 -> 0.900 x Smoobu), skip this DSO change: the offer alone is worth about 0.18 x £2,821 x 0.833 = **£423** (alternative, not additive).
- **24 Jan-16 Feb (a-reyhan-2011):** comp-central P0 kept on every stay (24-28 Jan -36%, 29 Jan-2 Feb -26%, 12-16 Feb -27%, half term 15-18 Feb -32%), P13-P38 wider, 18 of 24 nights under the date's 3-bed P50 and 0 under P25; `recommend(0.45, 0.25)` raise +10%. **DSO -4% -> +5%: 24 n £6,596 -> £7,215 (+£619)** on today's (engine-lowered) prices (row 9).
- **Booking.com (t-seg-bcom-1812):** NOT CHECKED (WAF). Expected Standard = ceil(Smoobu x 1.15) for 29 / 30 / 31 Dec / 1 Jan: **£700 / £689 / £666 / £604** (yesterday £770 / £755 / £776 / £604). Airbnb cleaning £165 vs £150 elsewhere (t-seg-fee-1312, day 12).
- **Min-stay profile** (pricelabs H7): 14 open SEG nights have min 4 inside two months. Whether the pack rule applies to SEG is your call (row 19).

## 7. P06 Marylebone: the block was shortened to 31 Jan; 30 nights now unconfirmed; PriceLabs is not pricing them (CRITICAL, day 16)

**Source:** occupancy (P06, "What changed"); pricelabs M5, H4; channel §6; comp-central P06; market §2.

- **What changed:** the Smoobu "Blocked channel" record on 3288517 (created 13 Jun 2026) **now starts 31 Jan 2027 instead of 4 Jan**, `modifiedAt` **23 Dec 16:33:57 (Smoobu)** (15:33:57Z if Smoobu runs at UTC+1). **Who changed it: NOT CHECKED.**
  - **4-30 Jan is now open in Smoobu: 27 nights, £7,738 list, min 3-4.** With 24-26 Dec, **30 open nights are unconfirmed** under policy `intentional_blocks` (yesterday 3).
  - Same day: 24 Dec min 3 -> 2, and Reyhan's 24-25 Dec -10% (351 / 361 -> 310 / 320).
  - **New unsellable arrivals: 29-30 Jan** (min 4 on a 2-night run up to the 31 Jan block; £345 / £347).
- **It is on sale on Airbnb:** channel's 4-7 Jan card (2 search guests) is room **£593.64 = 0.765 x Smoobu £776**; comp-central's own card in its 4-7 Jan search was **£783 total (£261 / n), P50 / +4% kept (n 4), P43 / -8% wider (n 61)**. 8-10 Jan no card (min 3). Booking.com: NOT CHECKED.
- **PriceLabs has not picked up the opening** (occupancy, pricelabs M5): in `raw/prices_3288517.json` (refresh 23 Dec 21:02:40Z) 4-30 Jan went from "Blocked" to blank status with `user_price` -1, `available` False and **occupancy 1**. So **PriceLabs is not pricing or pushing nights that are on sale**, it counts them as occupied (feeding OBA), and its P06 `occupancy_next_30` (90%) is stale. Smoobu still holds the last list prices pushed before the block.
- Next 30 (Smoobu view): **8/30 = 26.7%**, £2,085.00 (8/11 = 72.7% on the old block); market 38%. Class Soft only because of the opening.
- **Decision (row 2):**
  - **(A) Confirm the reopening:** record in `policy.json intentional_blocks` that P06 is blocked from 31 Jan 2027 only; **then get PriceLabs to price 4-30 Jan** (the nights read unavailable with occupancy 1: check the calendar sync for 3288517 and why the block type change did not clear in PriceLabs); confirm Reyhan's 24-25 Dec -10%.
  - **(B) Revert:** re-block 4-30 Jan (and 24-26 Dec) in Smoobu, honour any booked stay, remove the 24-25 Dec DSO.
  - Numbers only either way: no P06 price is proposed (policy).

## 8. P11 Camden: no pickup; the January raise is withdrawn; February stays a raise

**Source:** occupancy (P11); comp-central P11; market §1, §4; pricelabs H6, M4.

- **Forward:** next 30 **8/30 = 26.7%** vs market 35% (Soft; unchanged, 23 Dec lapsed open). Next 60 14/60 = 23.3%. **Pace 30: -19 n / -£1,830.06 / -44.9%** (23 Dec -43.3%; the move is on the STLY side: 22 Jan 2026 entered, booked 19 Dec 2025; STLY incomplete, not used for the class).
- Open in the next 30: 24-25 Dec (205 / 215 = £420, min 2, exact-only; 25 Dec unsellable as an arrival) and 3-22 Jan (20 n, £3,127). Booking.com live NOT CHECKED (WAF): expected Standard 24 / 25 Dec **£236 / £248**.
- **January: hold, no move (conflict 6).** comp-central's horizon-matched `recommend` now returns **fix-listing on every 3-23 Jan stay**: next 30 fell 30% -> 27% vs market 35%, across the tool's -5% line. List positions are P20-P50 kept / P14-P53 wider (3-5 Jan P25 / -6%; 8-11 Jan P20 / -7%; 10-12 Jan P25 / -12%). **The January part of a-discount-cut (+£204 yesterday) is withdrawn.** The live -5% (3-14 Jan) and -2% (from 15 Jan) DSOs hold. 24 Jan-1 Feb: hold (P67).
- **February: DSO 7-16 Feb -2% -> +3%** (187 / 184 / 187 / 179 / 192 / 218 / 227 / 191 / 193 / 194 -> 197 / 193 / 197 / 188 / 202 / 229 / 239 / 201 / 203 / 204; **£1,952 -> £2,053, +£101**). comp-central: 7-10 Feb P29 / -23% kept (wider P45), 12-15 Feb P12 / -17% (wider P40), half term 15-18 Feb P25 / -22% (wider P44); `recommend` raise +5% on both sets (row 17).
- **Half term 17-18 Feb: withdrawn from t-feb-compression-2312** (market: 17 Feb not compressed, 17.2 vs 16.3; 18 Feb already over F, 205 vs 199.7). 7-16 Feb above covers 15-16 Feb.
- **30-31 Jan (unsellable arrivals):** min 3 on a 2-night run (£214 / £174) before the 1-7 Feb stay. **Set 30 Jan min 2 and 31 Jan min 1** (third day asked; a-reyhan-2112 / t-gapfill-2012).
- **P11 24 Dec +5% (market's optional tonight call): withdrawn** (Camden 2-BR tonight 58.1%, -10.5 vs STLY on the bedroom-matched data).

## 9. P04 Barking: 1455 still on sale over booked 2-3 Jan (day 55); January and February cuts still not supported

**Source:** occupancy; channel §5, §6; comp-east Priority 1 and 1455; market §3, §4.

- **Forward:** next 30 **11/30 = 36.7%** vs market 21% (Soft; -1 n window roll). Booked 21 Dec-3 Jan, tonight included. `recommend` 30 d raise +10% / 60 d raise +5% (median comp percentile P27, n 10). Quality -0.15 (cap; 4.33 (12) vs 4.83 (30)).
- **No P04 save since 20 Dec 11:22:09Z** (comp-east log and overrides). Engine moves with no save: 7 Jan 117 -> 140, 21 Feb 182 -> 152 (section 5).
- **60-day market position (comp-east, new series):** 4-18 Jan **11 of 15 nights strictly under P25** (our median £122 vs P50 £156); 19-31 Jan 4 of 13 under P25; 1-20 Feb 0 of 20.

| Open stay | Today (DSO) | comp-east | Market | Sized here |
|---|---|---|---|---|
| **4-18 Jan** | 15 n **£1,883** (-10% min 3) | 4-7 Jan P25 / -21.0% (range +8% to +27%); 8-11 Jan P29 / -29.5% (+21% to +42%); 12-15 Jan P25 / -31.2% (+24% to +45%); 15-18 Jan P33 / -28.6% (+19% to +40%) | Barking 2-BR 4-18 Jan 10.4% vs STLY 13.3%; EAG360 ExCeL 14 Jan +7.7 vs STLY | **DSO -10% -> +5%: £1,883 -> £2,194 (+£311)** (e.g. 4 Jan 141 -> 164, 8 Jan 116 -> 135, 15 Jan 124 -> 145) |
| **19-31 Jan** | 13 n **£1,687** (-10%) | 21-24 Jan P33 / -20.3% (+7% to +25%); 22-25 Jan P25 / -18.5% (+4% to +23%); 25-28 Jan P43 / -11.3% (-4% to +13%); 29 Jan-1 Feb P29 / -13.4% (-2% to +16%) | 19-31 Jan 8.4% vs STLY 12.0% | **DSO -10% -> 0%: £1,687 -> £1,874 (+£187)** (e.g. 22 Jan 127 -> 141, 29 Jan 135 -> 150) |
| **1-17 Feb** | 17 n **£2,430** (-5% min 4, Reyhan 20 Dec) | 5-9 Feb **P20 / -11.9%** (n 5), range -4% to +14% | Cisco Live ExCeL 8-12 Feb: Barking 9.6-13.3% vs 8.4 | **DSO -5% -> -2%: £2,430 -> £2,506 (+£76)** |
| **18-20 Feb** | 169 / 170 / 170 (-5%) | 16-20 Feb **-22.5% vs band (n 13; comp n 1, thin)**, range +10% to +29% | **Barking 28.7 / 28.7 / 27.5% (+22.1 / +21.8 / +20.2 vs STLY) vs a February mean 9.2%: half term + Charli XCX (O2)**; P04 under the 2-BR P50 (181 / 184 / 177) | **DSO -5% -> +5%: 169 / 170 / 170 -> 187 / 188 / 188 (+£54)**, still under P75 (225 / 219 / 214) |

- **Stated override (unchanged):** positioning supports +4% to +45% on the 4-24 Jan stays. I stop at **+5% DSO on 4-18 Jan and 0% on 19-31 Jan** (comp-east's own split): Barking January is below STLY (10.4% vs 13.3%; 8.4% vs 12.0%), comp 1561622457725657732 (4.0) prices at £111-125/n, and P04's quality line is at the -15% cap.
- **February, one call (conflict 9): -2% on 1-17 Feb (comp-east) and +5% on 18-20 Feb (comp-east band + market) are compatible.** The 16-20 Feb range (+10% to +29%) contains +5% on all three nights; the 5-9 Feb range (-4% to +14%) contains -2%.
- **Min 4 on 1-22 Feb (Reyhan, 20 Dec): 22 open nights at min 4 inside two months** (pricelabs M4), above the policy 2-3 band and the P04 3-night floor; 12-15 Feb (half-term weekend) is not bookable as a Fri-Mon (comp median £205.67, n 4). **Confirm or revert to min 3** (row 11).

## 10. P13 Shepherd's Bush: 15-18 Jan at P0 for an eighth day; `recommend` flipped to fix-listing on a boundary

**Source:** comp-west P13; channel §4; occupancy; market §4.
- **Booked to 2 Jan; no booking change.** Next 30 **10/30 = 33.3%** (market 32%), Soft. **Pace flipped +7.9% -> -11.3% (-6 n / -£288.90): the STLY cut-off moved to 24 Dec 2025 and picked up 1-3 Jan 2026 (3 n, £480.18, booked 24 Dec 2025). It is not a demand signal** (occupancy).
- **No P13 save since 21 Dec.** Engine: 3064856 3-6 Jan -£10-11 a night; 7 Jan +£11 / +£33 (twins 171 vs 193).
- **`recommend` now returns fix-listing (0%) on every stay**: the 60-day lead is -5.0 points (18% vs 23%, rounded `pl_kpis`), exactly on the tool's line; a one-point move flips it back to raise / hold (comp-west gap 10). The supported moves below come from the quality line and same-id comps, which did not move; they are narrower than yesterday.
  - **3-7 Jan: hold (0%), range -3% to 0%.** 3064856 3-6 Jan P75 -> **P33 / -6.2%** (engine -4.4%; median up on composition), still 10.4% over its line; 3090701 5-7 Jan P83 / +25% over its line. **Recognise Reyhan's -8%.**
  - **10-14 Jan: +3.3% (DSO -8% -> -5%), range 0% to +5%** (10-13 Jan P25 / -17.9%, -3.4% vs flat same-id comps).
  - **15-18 Jan: +5.3% (remove the 9 Dec -5%), range now 0% to +5%** (P0 / -23.8%, eighth day; 10.3% under the line; same-id flat at £240.50). 16-19 Jan is now at the line (P29 / -14.1%).
  - 21-27 Jan hold (range 0 to +5%); 28-31 Jan hold (range -3% to +3%).
- **Twins (row 16), distinct on every changed night:** 3064856 10-14 Jan -8% -> -5% (153 / 154 / 157 / 158 / 160 -> 158 / 159 / 162 / 163 / 165), 15-20 Jan -5% -> 0% (£1,021 -> £1,075); 3090701 10-14 Jan -8% -> -6% (-> 156 / 157 / 160 / 161 / 163), 15-20 Jan -5% -> -1% (£1,021 -> £1,063).
- **February events (market):** half term 15-16 Feb (SB 17.2 / 14.0% vs 10.3) **+5% on both twins** (3064856 181 / 181 -> 190 / 190; 3090701 175 / 174 -> 184 / 183; **+£36**); **20 Feb England v Italy: 3064856 +5%** (189 -> 198, +£9; SB 12.9 vs 10.9, at the 2-BR P50 £194.5); 3090701 20 Feb hold (182 vs F 180.7). 14 Feb is now priced over F on both twins (cleared). comp-west: half-term +5% "not contradicted" (3090701 15-18 Feb P57 / +0.5%).
- **Airbnb Monthly is still 25% on both listings** (fourth day on 3090701): 3-31 Jan **3064856 -£239.35, 3090701 -£242.10 vs policy 20%** (channel §4). One flat: one exposure of about £240 per 28-night stay; none on the books (row 18).
- **Twin rotation (a-amenities):** 3090701 missing on 3-6, 15-18 and 21-24 Jan; 3064856 missing on 15-18 Feb; cause NOT CHECKED.
- **Reviews:** 3090701 4.46 (13), 3064856 4.21 (14); comp median 4.75 (16). `quality_premium` -0.116 / -0.15 (cap).
- **a-p13-base-0312: keep base 270 (fourteenth day).** 10-13 Jan at P25 and 15-18 Jan at P0 with today's base and DSOs leave no room for 250.

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **January after Reyhan's -8%** | open 4-11 Jan 8 n £3,131; 21-28 Jan run (21-22 Jan £801; 24-28 Jan £1,721) | comp-central (own cards): **4-7 Jan P0 / -4%, 7-11 P0 / -5%, 8-11 P0 / -3% kept**; at 0% every stay is inside the **+9.6% quality line** (4.74 (43) vs 4.50 (17)) **except 21-24 / 22-25 Jan (+11.3% / +11.5%: the engine raised 22 Jan +10% overnight)**; market SJW 2-31 Jan 28.6% (+3.2 vs STLY) | **Row 12: 4-9 Jan -8% -> 0%** (404 / 379 / 373 / 373 / 403 / 406 -> 439 / 412 / 405 / 405 / 438 / 441); **24-28 Jan -8% -> 0%** (338 / 329 / 343 / 350 / 361 -> 367 / 358 / 373 / 380 / 392); **21-23 Jan hold -8%**. **£4,059 -> £4,410 (+£351)** (comp-central +£351; yesterday +£463 included 10-11 and 22 Jan) |
| P05 | Valentine 13-16 Feb | 424 / 395 / 390 / 393 = £1,602 (-2%) | comp-central: **12-16 Feb £416.75 = P0 / -30% kept (n 2), P20 / -3% wider (n 5); +10% supported**; market SJW 14 Feb +10.8 vs STLY, P05 £8.6 under F (England v France) | **Row 13: -2% -> +10%: £1,602 -> £1,798 (+£196)** |
| P05 | Half term **17-18 Feb** (was 18-19 Feb) | 396 / 405 (-2%) | market: SJW 4-BR 24.1 / 24.1% (+1.9 / +0.4 vs STLY), 12-16% under the 4-BR P50; **19 Feb now over F (415 vs 408.5): dropped** | **Row 15: -2% -> +3%: 396 / 405 -> 416 / 426 (+£41)** |
| P05 | 29 Dec gap-blocker | **£2,116** (+300%, min 1; engine -£65); card £1,618.74 (0.765) | kept n 0 | confirm intent (row 20) |
| P05 | Base 580 | +2.1% vs 4-BR P50 £568 (market.csv 24 Dec); PriceLabs rec 546 (unchanged); next 30 63.3% vs 40% | still no stay made at the 580 base | hold and record (a-reyhan-1312) |
| P20 | **3-7 Jan** | **230 / 226 / 201 / 200 / 199 = £1,056 (-10%, Reyhan 23 Dec)** | comp-west: **P27 / -22.0%, 8.2% under the x0.85 line** (comps -0.7%); 5-7 Jan P29 / -7.5%; market CW 3-6 Jan +6.7 / +4.1 / +2.4 / +0.8 vs STLY, 3 Jan compressed (32.1 vs 17.6); 7 Jan -5.5 vs STLY | **Row 10: -10% -> 0%: £1,056 -> £1,173** (256 / 251 / 223 / 222 / 221) |
| P20 | **16-27 Jan** | **12 n £2,635 (-8%, Reyhan 23 Dec, from 15 Jan)** | comp-west: **16-19 Jan P22 / -20.9%, 6.9% under the line**; 21-24 Jan P45 / -3.0%; market: 16-17 Jan +3.0 / +2.7 vs STLY, 18-21 Jan -2.9 to -7.4, 24-28 Jan -2.3 to +0.4 | **Row 10: -8% -> 0%: £2,635 -> £2,864** (16-21 Jan £1,372 -> £1,492; 22-27 Jan £1,263 -> £1,372) |
| P20 | 26 Dec | **Blocked in Smoobu and PriceLabs (£595, +100% min 1 DSO since 18 Nov)**; fourth day off Airbnb | comp-west: like-for-like n 0 (20th day); wider one-night median £453 (n 16) | **Say whether the block is intended (row 20)** |
| P20 | status | next 30 **17/29 = 58.6%** vs 28% (window roll: 23 Dec booked left, 22 Jan open entered; nothing lost); class Unclassifiable -> **Soft**; **sixth review: 5.0 (6)**; capacity 6 (day 36) | comp-west; occupancy | rows 24, 35 |
| P01 | handed back | pushed in the 08:00Z wave (08:08:56Z) with no save | policy | off the agenda |
| P14 | all nights | **£565 = min; 60 of 60 open nights at the floor**; 0% booked next 7 / 30 / 60; 21 Feb min 5 -> 4 | comp-central: +117% to +166% vs kept median (£212-£260) | **numbers only** |
| P02 / P03 / P07 | blocked | P02 1-BR: below P25 on 25-26 Dec, 31 Dec, 1 and 8 Jan; **P03: below the 3-BR P25 on 12 of 13 dates, a method change (3-BR daily bands now), not a price change** (comp-west); P07 1-BR band £172-£233 | intentional blocks | numbers only; **P02 Vrbo copy push on, last push 24 Feb 2026 (302 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5); comps 49956451 / 52679401 unpriced (fourth day) | numbers only | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H2, M4; channel §2; market §1, §2, §4; comp-central EW (incl. `get_listing_prices` 24-28 Dec).

**23 Dec: EW13 lapsed unsold** (no reservation covers it; Reyhan's -15% did not sell it). **Tonight EW13 is open at £200, min 3**: the 24-28 Dec run is 5 n, £1,121 (200 / 204 / 211 / 227 / 279), min 3/3/3/2/2, before the 29 Dec arrival. `occupancy_next_7` 0% -> 14% is the window roll onto 29 Dec, not a sale.
- Next 30: EW13 **24/30 = 80.0%** (the booked 22 Jan entered); EW19 **29/30 = 96.7%** (compressed; it rests on the 52-night stay sold at 0.68).
- Market: N1 1-BR tonight 48.7% (-13.1 vs STLY); 25 Dec-1 Jan 63.5% (-6.1); **February 18.2% (-12.0 vs STLY)**, the weakest cell.

**Long stays: the 0.68 leak is unchanged** (channel §2)

| Flat | Stay (Smoobu) | Room | Per night | Paid / 18 Dec reference | Gap vs policy 0.80 |
|---|---|---|---|---|---|
| **EW13** | 4 Jan-8 Feb, 35 n (arrives in 11 days) | £4,251.36 | £121.47 | **0.6800 of £6,252** | **-£750.24, exact** |
| **EW19** | 31 Dec-21 Feb, 52 n (arrives in 7 days) | £6,704.80 | £128.94 | 0.68 (estimate) | -£1,183.20, estimate |

- Both payouts are now fixed. Short EW cards still show **no last-minute line**: 0.720 at lead 3-10 (hidden 0.9 x Special offer 20%), 0.800 at lead 0. "Last-minute 15% on 28+ nights" stays an estimate; there is no open EW 28-night run to test.
- **EW13 3-4 Jan (min 1): Smoobu £193 (was £183), card £138.96: £11.04 under the £150 floor** (yesterday £18.24 under). The floor applies before Airbnb's layers, so the fix is the offer and the hidden layer, not the floor.

**Tonight and Christmas (conflict 3): recognise Reyhan's -8%; fix the min stay.**
- **comp-central:** `recommend(0.14, 0.57, P50-P60)` -> fix-listing on 5 of 6 readings. 24-28 Dec own card £206.00 = **P50 / +7% kept (n 4), P53 / +4% wider (n 19)**; 25-28 Dec £204.33 = P50 / -11%. **No further cut; hold the -8%** (undoing it on arrival day is not worth it).
- **market:** soft nights (N1 25-27 Dec -14.3 / -21.6 / -13.8 vs STLY); 25-26 Dec at P50 + £28-30, under P75; **"recognise the -8%; it supersedes the a-eaglewharf-0212 -5% trigger."**
- **Compatible:** both say the price is now right. The remaining lever is the min stay, which neither source contradicts:
  - **24-26 Dec min 3 -> 2** (opens 24-26, 25-27, 26-28 Dec; the 2-night cards would sit P50-P70 wider, P31-P57 at adults 4, so they are sellable). Reyhan re-saved min 3 three times, so **confirm intent**; the evidence says 2.
  - **28 Dec min 2 -> 1** (29 Dec is a check-in; £279; N1 69.9%, -0.3 vs STLY, darts). Optional: 28 Dec -2% -> 0% (about £285, +£6; market).
  - Tonight's 1-night release at min 1 would be about P94 / +66% wider (it sells on cleaning, not price): optional, not proposed.
- **EW19 30 Dec £316 min 1: hold** (wider P100 / +24%, n 4; a one-night orphan; the card is led by cleaning).
- **EW13 3 Jan +20% min 1 (£193): hold** (1-night, cleaning-led).

**EW13 February (conflict 10):** Reyhan's -3% on 8-28 Feb is still live (21 Dec 11:15:55Z).
- comp-central: 8-11 Feb P38 / -21% kept, P54 / +5% wider; 12-16 Feb P20 / -27%, P48 / -3%; half term 15-18 Feb P30 / -26%, P50 / -4%; `recommend(0.67, 0.29)` raise +10%; "minimum -3% -> 0%".
- market: N1 February -12.0 vs STLY (weaker than yesterday's -10.4).
- **Call: revert to 0% only: 8-22 Feb, 15 open nights, £3,267 -> £3,369 (+£102)** (e.g. 8 Feb 215 -> 222, 13 Feb 231 -> 238). **+10% is not taken:** N1 February is the softest cell and worsening, and the comp raise rests on 1-2 bed kept comps (vs 1-bed-only wider, EW13 is +18% to +29%).

**Recommended setup (rows 5-6, a-reyhan-2112 / a-eaglewharf-0212, day 23)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 24-26 Dec price | -8% min 3 (Reyhan 23 Dec 21:04:16Z) | **keep -8% (recognised)** | market: soft nights; comp-central P50 / +7% kept, no further cut |
| 2 | EW13 24-26 Dec min stay | 3 (re-saved three times) | **2** (confirm intent) | comp-central: 2-night stays not offered, cards would be P50-P70 wider |
| 3 | EW13 27-28 Dec | -2% min 2 | **28 Dec min 1**; 0% optional (+£6) | 29 Dec check-in; N1 28 Dec 69.9% |
| 4 | EW13 8-28 Feb | -3% (Reyhan 21 Dec) | **0%** | comp-central P20-P38 kept |
| 5 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | lowest open EW night is £193; the floor never protects the card |
| 6 | 20% Special offer | on (both) | **End** (your call; visible discount) | every EW card 0.720; EW13 3-4 Jan card £138.96 < floor |
| 7 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays (0.68) | **Remove** (row 4) | channel §1-§2 |
| 8 | Occupancy profile / recency | not re-read today (carried: recency on, OBA Market Driven per t-pl-1819dec-0412) | **recency off; Orphan factor off** (row 19) | pricelabs (carried) |
| 9 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |


## Base review

**`base_price` changed on no listing; min and max did not change either** (pricelabs; `listings.csv` 23 vs 24 Dec identical on base / min / max / sync). PriceLabs recommended base is unchanged on every listing (pricelabs M3).
- Base vs bedroom-matched P50 uses **today's `market.csv`** (market §1; computed here). The open-night average vs P50 is pricelabs M3 (on the 23 Dec P50, carried; P50 moved £0-2).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 200 | next 30 36.7% vs 21%; +14.9% vs 2-BR P50 £174; **open average £125.95, -26.8% vs P50**; January P25-P43 vs comps; `recommend` +10% / +5% | **Confirm 200 and record, or revert to 220.** The levers are the DSOs and the OBA (rows 11, 19) |
| **P05** | **580** / 546 | next 30 63.3% vs 40%; q +0.096; **+2.1% vs 4-BR P50 £568**; no stay made at 580 yet | **Hold 580 and record it.** The rec 546 cut is not supported: at -8% the comps sit P0 / -3% to -5% and every 0% stay but 21-25 Jan is inside the +9.6% line. The lever is Reyhan's -8% (row 12) |
| P06 | 357 / 357 | reopening unconfirmed (30 nights); q -0.126; -15.4% vs P50 £422 | **Hold** (numbers only) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 277 | 26.7% vs 35% (next 60 23.3% vs 27%); -1.0% vs P50 £289; **open average £161.50, -44.1% vs P50**; January `recommend` fix-listing | **Hold 286**; the rec 277 cut is not supported (a base cut is a price move the tool does not ask for: fix-listing = 0) |
| P12 | 299 / 290 | +45.1% vs 2-BR P50 £206; continuing 30.0% vs 34% | **Hold; handback decision first** |
| **P13** | **270** / 250 (3064856), 254 (3090701) | 33.3% vs 32%; +25.0% vs P50 £216; open average £167.71 / £172.62, -22.4% / -20.1% vs P50; January P0-P83 | **Keep 270 and record it (fourteenth day). 250 not supported** |
| P14 | **565** / 524 | 0% vs 29%; 60 of 60 at £565 | **Numbers only** |
| P20 | 330 (your 350) / 331 | 58.6% vs 28%; +31.0% vs P50 £252; open average £222.62, -11.0% vs P50 (after Reyhan's cuts); January P22-P67 | **Conflict: confirm 350 or record 330.** The January lever is the DSOs (row 10) |
| Scott Ellis | 450 / 450 | +15.4% vs 3-BR P50 £390; next 30 83.3% vs 36%; late January / February cards P0 kept (0.720 layer) | **Hold 450; record it** |
| Eagle Wharf 13 | 295 / 292 | +70.5% vs 1-BR P50 £173; next 30 80.0%; 0 reviews; open average £222.80 (+28.8%) | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 308 | +70.5% vs P50 £173; next 30 96.7% | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **SEG NYE (one call).**
   - comp-central: revert to 0% DSO on 29 Dec-2 Jan, 640 / 630 / 579 / 570 / 555 = **£2,974 (+£153)**, said to be "inside market P75 on 5 of 5".
   - market: **31 Dec +5% (about £608), 1 Jan -3% (about £554), hold 29-30 Dec and 2 Jan: about £2,879 (+£58)**, capped at the 3-BR P75.
   - yesterday: revert to about £3,159.
   - **market's figure used (row 6).** All three agree on direction (up); the disagreement is size. The 3-BR P75 is 637 / 636 / 610 / 559 / 519 (market, comp-central's own NL read). comp-central's £2,974 is **above** it on 29 Dec (640), 1 Jan (570) and 2 Jan (555), so its "inside P75" note does not hold; yesterday's £3,159 is above it on all three New Year nights. With 0 reviews and a rated sample of n 0-1, P75 is the ceiling both sections themselves invoke. Not stacked with the offer decision.
2. **P06 4-30 Jan.**
   - occupancy: open in Smoobu since the block moved to 31 Jan (27 n, £7,738).
   - channel: live Airbnb card 4-7 Jan, room **£593.64** (= 0.765 x Smoobu £776; cleaning excluded; 2 search guests).
   - comp-central: own Airbnb card 4-7 Jan **£783 total = £261 / n** (cleaning included, taxes excluded, comp-central's own search party).
   - pricelabs: 4-30 Jan still `available` False, `user_price` -1, occupancy 1 (status Blocked -> blank).
   - **All four describe one fact: the nights are on sale on Airbnb and PriceLabs is not pricing them.** The two Airbnb figures are different bases, not a disagreement: £593.64 + £129 P06 cleaning = £722.64; the remaining £60.36 most likely comes from comp-central's larger search party (P06's extra-guest fee, a-extra-guest) or another fee line (inference, NOT CHECKED). **channel's £593.64 is used for the card/Smoobu ratio; comp-central's £261 / n for the comp percentile.** PriceLabs' "unavailable" is a stale calendar state, not proof the nights are closed (row 2).
3. **EW13 24-28 Dec.**
   - comp-central: no further cut, hold -8%, 24-26 Dec min 3 -> 2, 28 Dec min 2 -> 1.
   - market: recognise the -8%; it replaces the -5% trigger in a-eaglewharf-0212.
   - **Compatible: both say the price is now right; neither objects to the min-stay fix.** Recognise -8%, retire the -5% trigger, set min 2 / min 1 (row 5).
4. **P20 overrides.**
   - comp-west: both DSOs (3-7 Jan -10%, 15-27 Jan -8%) back to 0%; upper bound about **+£156** (comp-west, on `pl_kpis` 63% / 43%).
   - market: 0% on **3-6 and 16-17 Jan only** (+£95 / +£40 = **£135** list); 7 Jan and 18-27 Jan "left to the comps" (market at or below STLY there).
   - **Both DSOs to 0% (comp-west), because market does not oppose it:** on 7 Jan and 18-27 Jan market gives "no case either way", and the sizing rule is the comp positioning (16-19 Jan P22 / -20.9%, 6.9% under the line on flat comps). Sized here on Smoobu booked shares: **£146** upper bound (row 10). Market's narrower version is the fallback (£61).
5. **1455 (P04 unsynced copy): channel £599.41 / £451.77 / £419.64 vs comp-east £600 / £452 / £420 for 2-5 / 2-4 / 3-5 Jan.** Same stays, rounding only. **They agree** (yesterday's channel "not returned" came from over-wide search boxes). comp-east also saw them in 0.15 km targeted searches (06:58:05-06:58:59Z) at the same totals as 22 and 23 Dec. Critical, day 55 (row 3).
6. **P11 January.** comp-central withdraws the January part of a-discount-cut (`recommend` = fix-listing; next 30 27% vs market 35%) vs yesterday's +£204 total. **Withdrawn: hold the January DSOs.** Under the sizing rule, fix-listing = no price move, and nothing in today's data argues for a raise (Camden 2-31 Jan -0.4 vs STLY). February 7-16 Feb +3% (+£101) stays (row 17).
7. **P12 Christmas (continuing case only).** comp-east: hold prices (now inside the band range after Reyhan's cuts); 24 Dec min 1, 25 Dec min 2; 6-9 Jan 0% (+£42), 10-14 Jan 0% (+£49); **the strikethrough-restore step is withdrawn** (strikethroughs flip with unchanged totals). Handback-aware: nothing. **Nothing is proposed unless you confirm P12 continues;** if you do, comp-east's list applies (row 23).
8. **P05 half-term part of t-feb-compression-2312: 18-19 Feb (yesterday) vs 17-18 Feb (market today).** **17-18 Feb used:** 19 Feb is now priced over its fortnight (415 vs 408.5), 17-18 Feb are 12-16% under the 4-BR P50 with SJW above STLY (row 15).
9. **P04 January / February.** comp-east: 4-18 Jan +5% (+£314), 19-31 Jan 0% (+£187), 1-17 Feb -2% (+£77), 18-20 Feb +5% (+£54); market: 18-20 Feb +5% (+£54). **Compatible.** Sized here per night: +£311 / +£187 / +£76 / +£54 (rounding). No P04 save since 20 Dec 11:22:09Z (row 11).
10. **EW13 February size.** comp-central: minimum 0% (+£102, 8-22 Feb) vs upper +10%; market: N1 February -12.0 vs STLY. **0% only** (row 5).
11. **Engine sums.** occupancy (Smoobu incl. tonight: P11 -£100, P20 -£222 incl. DSOs) vs pricelabs (PriceLabs file 25 Dec-21 Feb, no-log listings: P11 -£87). The P11 difference is tonight (218 -> 205). **occupancy for the £ totals of all moves; pricelabs / market for the engine-only figures and causes** (section 5).
12. **P13 `recommend` fix-listing vs comp-west's supported moves.** The tool flipped only because our 60-day occupancy sits exactly on its -5-point line (18% vs 23%, rounded). comp-west keeps the moves that rest on the quality line and flat same-id comps, narrowed. **comp-west used, narrowed** (15-18 Jan range now 0 to +5%; row 16). Stated reason: the flip is a rounding-boundary artefact; the comp evidence did not change.
13. **P05 January size.** comp-central +£351 (4-9 and 24-28 Jan) vs yesterday's +£463 (which included 10-11 and 22 Jan). **comp-central used:** the engine raised 22 Jan +10% overnight, which takes 21-25 Jan outside the +9.6% line at 0%; sized here +£351 (row 12).
14. **`rate_leak_next_30`.** kpi_pack P20 -30.8% -> -30.4%, P05 -9.3% -> -10.4%. channel: window roll and PriceLabs lowering booked nights (159 of 204 changed). **Not a gain or a loss; no booking behind it.**


## Executive summary

1. **No booking since yesterday on any channel (second day); the drop in forward occupancy is window roll plus P06 inventory.**
   - Last 30: 153 n / 36.4% / ADR £223.29 / RevPAR £81.34 (window roll only).
   - **Next 30 handback-aware 73/209 = 34.9%** (yesterday 40.8%): 23 Dec left with 5 booked nights (£1,386.86), and the P06 opening added 18 nights of inventory. **With P06 at its 23 Dec block, next 30 would be 73/190 = 38.4%. No booking was lost.**
   - 7-day pickup 2 bookings / 9 n / £1,177.95 in both views.
2. **Reyhan saved 25 date overrides on 23 Dec (10:38:41-21:04:22Z, three different IP addresses on one login), and they explain the 21:02-21:05Z push wave.** The 08:00-08:18Z wave had no save behind it (queued job, inference). Each edit, with the call:
   - **P12 (handback day 21): 23-25 Dec -12%, 26-27 Dec -3% (25 Dec 266 -> 232; 51 open nights £10,618): someone is pricing a flat policy says is handed back. Critical: P12 continues (update policy) or close it.**
   - **SEG NYE: 31 Dec +10% -> 0%, 1-2 Jan -8%: £3,043 -> £2,821, with the 20% offer still on top and Booking Recency still on.** Confirm or revert to one figure: about £2,879 (31 Dec +5%, 1 Jan -3%), capped at the 3-BR P75.
   - **EW13 24-26 Dec -8%: recognised** (soft market; comps say no further cut). Min 3 kept: confirm intent, the evidence says min 2; 28 Dec min 1.
   - **P20 3-7 Jan -10%, 15-27 Jan -8%: against the comps (P27 / P22) and the market (3-6 / 16-17 Jan above STLY).** Revert both to 0% (+£290 list).
   - P06 24-25 Dec -10%: numbers only, with the P06 decision.
3. **P06's Smoobu block was shortened to 31 Jan (23 Dec 16:33:57 Smoobu; who: NOT CHECKED).** 30 nights are now open and unconfirmed (4-7 Jan is live on Airbnb), and **PriceLabs still holds 4-30 Jan as unavailable with occupancy 1, so it is not pricing nights that are on sale.** Critical, day 16.
4. **Still critical:** 1455 on sale over the booked 2-3 Jan (day 55; channel and comp-east now agree on the totals); hidden Airbnb layers (day 56; 0.765 inside 28 days, 0.900 at 29+, per-night 15% confirmed; new: 0.850 at lead 0 with no hidden 0.9; ledger £5,992.86 / £8,591.72).
5. **None of yesterday's Top 5 was applied**, and three edits went the other way (EW13 cut instead of min fix, SEG cut instead of revert, new cuts on P20 / P12 / P06). Each is carried with its day count.
6. **The comps still reject the PriceLabs discounts** (sized on today's prices, list): P04 January +£311 / +£187 and February +£76 / +£54; SEG 24 Jan-16 Feb +£619; P05 January +£351 and Valentine +£196; P20 +£346; EW13 February +£102; P11 February +£101 (**January withdrawn: fix-listing**); P13 10-20 Jan (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb.

**Last 30 nights (24 Nov-23 Dec, 14 units with Smoobu history):** occupancy **36.4%**, ADR **£223.29**, RevPAR **£81.34**, revenue **£34,164.01**, **153 nights** (kpi_pack `portfolio_last30`; 23 Dec: 154 / £34,105.42 / 36.7% / £221.46 / £81.20).
- **Reconciliation (occupancy): window roll only.**
  - **23 Nov out: 6 n / £1,328.26** (P01 £152.13, P04 £122.40, P05 £621.47, P09 £102.71, P12 £202.47, P13 £127.08).
  - **23 Dec in: 5 n / £1,386.86** (P04 £114.49, P05 £646.85, P06 £253.37, P13 £168.15, P20 £204.00).
  - 154 - 6 + 5 = 153; £34,105.42 - £1,328.26 + £1,386.86 = £34,164.02 (pack £34,164.01, 1p rounding).
  - Lapsed unsold 23 Dec: P11 £219, P14 £565 (continuing P12 £263; unmapped EW13 £184).
- **Last 365 (24 Dec 2025-23 Dec 2026): 2,323 n, £438,545.53**, occupancy 49.0%, ADR £188.78, RevPAR £92.42 (23 Dec: 2,321 / £437,688.32 / 48.9% / £188.58 / £92.24).
  - 23 Dec 2025 out: 2 n / £415.15. 23 Dec 2026 in (excl. P04, null in the pack): 4 n / £1,272.37.
  - 2,321 - 2 + 4 = 2,323; £437,688.32 - £415.15 + £1,272.37 = £438,545.54 (1p rounding).

**Next 30 (24 Dec-22 Jan), handback-aware: 73/209 = 34.9%, £19,714.35; ADR £270.06, RevPAR £94.33** (23 Dec: 78/191 = 40.8%, £21,101.21).
- 78 - 5 = 73; 191 - 7 (23 Dec left) + 7 (22 Jan entered) + 18 (P06 4-21 Jan opened) = 209; £21,101.21 - £1,386.86 = £19,714.35.
- **With P06 at its 23 Dec block: 73/190 = 38.4%.**
- **Continuing: 82/239 = 34.3%, £21,567.42** (23 Dec 87/221 = 39.4%).

**Next 60 (24 Dec-21 Feb), handback-aware: 95/397 = 23.9%, £24,331.70; ADR £256.12, RevPAR £61.29** (23 Dec: 100/371 = 27.0%).
- 100 - 5 = 95; 371 - 7 + 6 (21 Feb) + 27 (P06 4-30 Jan) = 397.
- **Continuing: 104/457 = 22.8%, £26,184.77.**

**Pickup: none since 23 Dec** (reservations.csv, live Smoobu and PriceLabs agree), second day running.
- **7 days (made 18-24 Dec, mapped): 2 bookings / 9 n / £1,177.95** (P04 Airbnb 21-24 Dec, 3 n / £343.48; P11 Booking.com 1-7 Feb, 6 n / £834.47), = kpi_pack `pickup_7d`. **Net +9 n / +£1,177.95 in both views** (the P12 17 Dec cancellation left the window).
- Unmapped, made 18-24 Dec: 0 (the EW long stays, made 17 Dec, left the window).
- Last booking on any channel: 21 Dec 13:03 (Smoobu).

## What changed since 23 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged since 23 Dec

**Method (unchanged, occupancy):**
- Stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` from `data/snapshots/2026-12-24/reservations.csv`, joined to the 24 Dec Smoobu pull (721 of 721 rows matched).
- Cumulative. Handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (24 Dec) | 23 Dec |
|---|---|---|
| **Raised group, continuing** | **+88 n / +£20,626.45** | same |
| **Raised group, handback-aware** | **+78 n / +£18,584.35** | same |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 34 n / £7,955.67) | +44 n / +£10,628.68 | same |
| Raised, like-for-like, continuing | +54 n / +£12,670.78 | same |
| Unraised (P02, P08, P10, P14, P20) | +70 n / +£12,699.57 (P20 +61 / +£11,497.97, P08 +9 / +£1,201.60) | same |
| P04 (comparison) | +60 n / +£7,438.41 | same |
| P13 (comparison) | +31 n / +£4,992.51 | same |
| **Change since 23 Dec** | **none (no booking, no cancellation)** | - |

| Ref | Net since 18 Oct (24 Dec) | Change vs 23 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none; handed back after 20 Dec |
| **P05** | **+27 / +£8,580.95** (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44** (like-for-like +6 / +£1,345.77) | none; 27 more nights opened (4-30 Jan), unsold |
| P09 | -3 / -£244.70 | none (handed back) |
| **P11** | **+3 / -£693.08** (made 49 / £8,299.06, cancelled 46 / £8,992.14) | none |
| **P12** | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** Nothing moved. P11's net £ is still negative. The last raised-group booking is still P11 1-7 Feb (21 Dec).
- **Context only (occupancy; 66 days each, by `booked_on`, current status):** raised group made 44 bookings / 196 n / £42,215.26 on 19 Oct-23 Dec (30 / 137 n / £29,657.69 still confirmed), vs **93 / 525 n / £113,374.99 on 14 Aug-18 Oct (70 / 382 n / £86,000.50)**. The "before" window now starts 14 Aug and gained 4 bookings / 15 n / £4,785.46; P13 and unraised unchanged. These windows sell different seasons and are not handback-aware, so this does not isolate the price rise.

### Per property
| Ref | Change since 23 Dec |
|---|---|
| P01 | Handed back; pushed in the 08:00Z wave (08:08:56Z) with no save |
| P02 | Intentional block; nightly push 24 Dec 00:13:11Z (24h01m); engine 8 Jan 140 -> 128, 23 Jan 167 -> 153; **Vrbo copy last push 24 Feb 2026 (302 days)** |
| P03 | Intentional block; Channex push 24 Dec 05:56:21Z (23h20m); **now below the 3-BR P25 on 12 of 13 dates: a method change (bedroom-matched bands), not a price change** |
| P04 | No save; engine -£44 (7 Jan 117 -> 140, 21 Feb 182 -> 152); pushed 08:01:27Z (morning wave, no save); **1455 on sale over booked 2-3 Jan, day 55 (channel and comp-east agree)**; next 30 36.7% (roll); 1-22 Feb min 4 (22 nights) |
| P05 | Engine -£144 (29 Dec blocker 2,181 -> 2,116; 22 Jan 368 -> 406); next 30 63.3% (roll); next_7 86% = the open 29 Dec entering the window, not a cancellation |
| P06 | **Smoobu block moved 4 Jan -> 31 Jan (23 Dec 16:33:57 Smoobu); 4-30 Jan open and live on Airbnb (4-7 Jan card £593.64); PriceLabs still unavailable / occupancy 1 on those nights**; Reyhan 24-25 Dec -10% (25 Dec 361 -> 320); 24 Dec min 3 -> 2; new unsellable 29-30 Jan; class Soft (inventory) |
| P07 | Intentional block; morning wave 08:08:45Z; numbers only |
| P08 | Handed back; morning wave 08:09:38Z |
| P09 | Handed back; morning wave 08:09:14Z; two comps unpriced (fourth day) |
| P10 | Handed back; morning wave 08:08:47Z |
| P11 | Engine -£87 (25 Dec 227 -> 215, 22 Jan 203 -> 179) at the 08:11:04Z push, no save; **January raise withdrawn (fix-listing at 27% vs 35%)**; pace -44.9% (STLY side); one Dec 2025 Airbnb stay aged out (channel mix Booking.com 56.4%) |
| P12 | Day 21; **Reyhan 23-25 Dec -12%, 26-27 Dec -3% (copied to the Vrbo copy)**; push 21:02:10Z after the save; 51 open nights £10,618; comp-east withdraws the strikethrough step |
| P13 | No save; engine 3064856 -£37 / 3090701 +£95 (7 Jan 171 vs 193); **pace flip +7.9% -> -11.3% is the STLY cut-off**; `recommend` fix-listing (boundary); Monthly 25% on both (fourth day on 3090701); next 30 33.3% |
| P14 | No edit; 60 of 60 at £565; 23 Dec lapsed; 21 Feb min 5 -> 4 |
| P15 | Not connected (t-unmapped); comp 1528442618668335413 unpriced 8 of 8 |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £161-£222 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | **Reyhan 3-7 Jan -10%, 15-27 Jan -8% (21:02:46-52Z)**: 3-7 Jan £1,151 -> £1,056, 16-27 Jan £2,712 -> £2,635; **sixth review 5.0 (6)**; 26 Dec still Blocked; capacity 6 day 36; next 30 58.6% (roll), class Soft |
| Scott Ellis | **Reyhan NYE cuts: £3,043 -> £2,821**; 30 Dec min 4 -> 3; offer still on (day 33); recency on, no recency line yet; engine February -£5 to -£15 a night; no Airbnb booking for 25 days |
| Eagle Wharf 13 | **23 Dec lapsed unsold (after -15%)**; tonight £200 min 3 unsold; 24-26 Dec -8% min 3, 27-28 Dec -2% min 2; February -3% still live; 3-4 Jan card £138.96 < floor; next 30 80.0% |
| Eagle Wharf 19 | 30 Dec 326 -> 316 (min 1); next 30 96.7% |

### Open plan items: status today
| Item | Status 24 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 21, undecided; now priced by hand** (Reyhan -12% / -3%); 51 open nights £10,618 |
| a-p06-reopen-0912 | **Day 16, unconfirmed and widened: block now from 31 Jan; 30 open nights; PriceLabs not pricing 4-30 Jan** |
| t-p04-doublebook | **Not fixed, day 55;** 1455 on sale 2-4 / 2-5 / 3-5 Jan over booked 2-3 Jan (two sections agree) |
| a-airbnb-rules | **Day 56;** ledger unchanged; per-night 15% confirmed again; new: lead-0 cards 0.850 (no hidden 0.9) |
| a-reyhan-2112 | **Not applied (third day):** EW13 February -3% live; EW13 min 3 re-saved; P11 30-31 Jan min 3 |
| a-reyhan-2012 | **Not reverted (fourth day);** SEG part made deeper (moved to a-reyhan-2312 / t-scott-ellis-2011) |
| a-eaglewharf-0212 | **Day 23;** the -5% trigger is superseded by Reyhan's -8% (recognised); min 2 / 28 Dec min 1 still to do |
| t-scott-ellis-2011 | **Reversed by Reyhan: £2,821;** one call now about £2,879 |
| a-p20-dec-0212 / a-reyhan-1912 | **Made deeper by Reyhan** (-10% / -8%); revert to 0% |
| a-discount-cut | **No cut removed; new cuts on P20 / P12 / P06; P11 January withdrawn (fix-listing); P11 February kept** |
| t-pl-push-1811 | **Day 37: 15/19 strict;** second unlogged wave (08:00Z, queued pattern) |
| t-pl-1819dec-0412 | SEG recency still on (no recency line yet); engine moves at lead ~14 / ~29 days (inference) |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (fourth day on 3090701) |
| t-feb-compression-2312 | **Not applied; revised:** P05 to 17-18 Feb; P11 17-18 Feb and P20 20 Feb withdrawn; P13 20 Feb +5% (was +6%) |
| t-gapfill-2012 | Not applied; P06 29-30 Jan added (numbers only) |
| a-p12-hold | Strikethrough step withdrawn (comp-east); min stay is the lever (continuing only) |
| a-p20-conversion | **Sixth review: 5.0 (6)** |
| **a-reyhan-2312 (new)** | Reyhan's 23 Dec saves: confirm or revert (P12, SEG, P20, P06) / recognise (EW13 -8%) |

- **Closed today: 0.** No open item is fixed or moot on today's data. EW13 23 Dec is moot (lapsed) but its ids stay open for their other parts; the January part of a-discount-cut (P11) is withdrawn but the id stays open for P11 February.
- **New today: 1 (a-reyhan-2312;** checked: not in the 195-id list). No done, dismissed or dropped id was reused.
- **Open: 64** (63 + 1).


## Actions - 2026-12-24

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (P12, P06, double booking, hidden layers, EW13 tonight, SEG NYE, Reyhan's 23 Dec saves, the refresh waves). The rest follow by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 24 Dec, handback-aware). These are upper bounds; elasticity is not measured.
- **Channel factors** (channel §1, §7; comp-west 18 of 18 card fits):
  - Airbnb **0.765** with the night at lead 1-28 (to 21 Jan) and **0.900** at lead 29+ (from 22 Jan);
  - Scott Ellis and Eagle Wharf **0.720**;
  - **P11 (Booking.com only) 0.844** (the 1-7 Feb booking);
  - P04 sells on both channels, so it gets the booked share only.
- **Booked shares** (occupancy 24 Dec):
  - next 30: P04 0.367, P05 0.633, P11 0.267, P13 0.333, P20 0.586, Scott Ellis 0.833, EW13 0.800;
  - next 60: P04 0.183, P05 0.467, P11 0.233, P13 0.167, P20 0.407, Scott Ellis 0.433, EW13 0.667.

**Bounds** (`listings.csv` 24 Dec, unchanged): P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 5 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 21) + a-reyhan-2312 (P12 part): decide today.** (A) Handed back: revert Reyhan's 23-25 Dec -12% and 26-27 Dec -3% (moot once closed); block 2699998 from tonight (24 Dec) except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; Sync off on 2699998 and `_386e…`. (B) Continuing: update `policy.json handbacks.P12` (that confirms Reyhan's saves), then row 23. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs 2699998 / `_386e…` > DSO / Sync; `policy.json` | pricelabs C1: **Reyhan 23-25 Dec -5% (10:38:41Z) then -12% (21:01:39Z), 26-27 Dec -3% (21:01:50Z); 25 Dec 266 -> 232; 51 open nights £10,618**; comp-east: bookable on 14 of 19 stays | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 to next 30 | Corentin | 2026-12-24 |
| 2 | P06 | **a-p06-reopen-0912 (critical, day 16): the block was shortened; confirm or revert the whole reopening (24-26 Dec + 4-30 Jan, 30 nights).** (A) Confirm: record in `policy.json intentional_blocks` that P06 is blocked from 31 Jan 2027 only; then make PriceLabs price 4-30 Jan (the nights read unavailable with occupancy 1: check the 3288517 calendar sync and why the changed block did not clear); confirm Reyhan's 24-25 Dec -10%. (B) Revert: re-block 4-30 Jan and 24-26 Dec in Smoobu, honour booked stays, remove the 24-25 Dec DSO. Tell us who moved the block (23 Dec 16:33:57 Smoobu). | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > calendar / DSO | occupancy: **block now from 31 Jan; 4-30 Jan open, 27 n £7,738 list**; channel: **4-7 Jan Airbnb card £593.64 (0.765)**; comp-central: own card £783 (P50 / +4% kept); pricelabs M5: **4-30 Jan `available` False, occupancy 1, status Blocked -> blank** (conflict 2) | Not quantified (a decision; P06 numbers only). At stake: £1,014 + £7,738 list on sale without PriceLabs pricing | Corentin | 2026-12-24 |
| 3 | P04 | **t-p04-doublebook (critical, day 55). Close 2-3 Jan on 1455 now**, then 24 Dec-4 Jan, then unlist 1455 (or block every night) and map it to 3562176. Its 2-night stays break the 3-night rule. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | **channel: 2-5 Jan £599.41, 2-4 Jan £451.77, 3-5 Jan £419.64 returned in stay-specific searches (06:59:48-07:00:10Z); comp-east: bookable 06:58:05-06:58:59Z at £600 / £452 / £420 in wide and 0.15 km searches** (conflict 5); Smoobu 3562176 booked through 3 Jan; checkout not run | Not quantified (exposure: relocation on a booked, paid stay) | Corentin | 2026-12-24 |
| 4 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 56) + t-ew-longstay-1812.** (a) Read the Airbnb breakdowns of EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan, P04 21-24 Dec. (b) Read the Smoobu Airbnb Default pricing rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. (c) Then remove the hidden 0.9 and the per-night 15% within 28 days; on EW13 / EW19 stop any last-minute rule on 28+ night stays. Keep visible discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1: **0.765 all-inside-28-day cards (P04 1657, P05, P06, P12, P13 x2, P20); 0.900 at lead 29+ (P05, P06, P13 x2, P20); per night: P04 20-23 Jan 0.811, P05 21-24 Jan 0.854; new: lead 0 = 0.850 (P06, P12), no hidden 0.9**; comp-west 18 of 18 fit incl. mixed-lead 21-24 Jan; 11 of 12 post-21 Oct Airbnb bookings below policy | **Realised £5,992.86 confirmed; £8,591.72 incl. estimates (unchanged)** | Corentin | 2026-12-24 |
| 5 | EW13 P11 | **a-reyhan-2112 + a-eaglewharf-0212 (third day): today.** **EW13: recognise 24-26 Dec -8% and retire the -5% trigger; 24-26 Dec min 3 -> 2 (confirm your intent on min 3 first); 28 Dec min 2 -> 1 (0% optional, about £285); 8-28 Feb -3% -> 0%** (8-22 Feb £3,267 -> £3,369; e.g. 8 Feb 215 -> 222, 13 Feb 231 -> 238). **P11: 30 Jan min 2, 31 Jan min 1.** | PriceLabs 3593000 > DSO 24-28 Dec / 8-28 Feb; PriceLabs 3064196 (+Vrbo copy) > DSO 30-31 Jan | comp-central: **24-28 Dec P50 / +7% kept, fix-listing, no further cut; 2-night cards P50-P70 wider; February P20-P38 kept, at least 0%**; market: **recognise -8% (N1 25-27 Dec -14.3 / -21.6 / -13.8 vs STLY); N1 February -12.0**; channel: 24-26 Dec not offered (min 3); occupancy: P11 30-31 Jan £214 / £174 unsellable | £102 x 0.720 x 0.667 = **£49** (upper bound; EW13 February). Christmas min stays: not quantified (24-28 Dec £1,121 open) | Corentin / Reyhan | 2026-12-24 |
| 6 | SEG | **t-scott-ellis-2011 + a-reyhan-2312 (SEG part), one call: DSO 31 Dec 0% -> +5% (579 -> about 608), 1 Jan -8% -> -3% (525 -> about 554); hold 29-30 Dec at -5% (608 / 599) and 2 Jan at -8% (510).** NYE run £2,821 -> **about £2,879 (estimate)**, inside the 3-BR P75 on all five nights. **Booking Recency off on 3588993 today** (row 19). The 20% Special offer (day 33) is your separate call; do not stack (if ended, skip this DSO change). | PriceLabs 3588993 > DSO / Customizations; Airbnb 1823298025501355473 > Pricing > Discounts > Special offer | market: **NW8 31 Dec 71.5% vs 54.5 (+3.5 vs STLY), 1 / 2 Jan +7.7 / +5.1; capped at P75 637 / 636 / 610 / 559 / 519**; comp-central: `recommend(0.86, 0.62)` raise +10%, capped (0 reviews, rated n 0-1); channel §3: **29 Dec-3 Jan card £2,031.12 vs Smoobu £2,821 (-£789.88)**; no SEG Airbnb booking for 25 days (conflict 1) | £58 x 0.720 x 0.833 = **£35** (upper bound). Offer alternative, not additive: 0.18 x £2,821 x 0.833 = £423 | Corentin | 2026-12-24 |
| 7 | P12 SEG EW13 P20 P06 | **a-reyhan-2312 (NEW): Reyhan's 25 saves of 23 Dec, confirm or revert.** Revert or confirm: **P12** 23-25 Dec -12% / 26-27 Dec -3% (row 1); **SEG** 29-30 Dec -5%, 31 Dec 0%, 1-2 Jan -8% (row 6); **P20** 3-7 Jan -10%, 15-27 Jan -8% (row 10); **P06** 24-25 Dec -10% (row 2). **Recognise:** EW13 24-26 Dec -8% (row 5). Moot: EW13 23 Dec -15%. **Ask who else uses Reyhan's login** (three different IP addresses on one login, alternating within seconds). | PriceLabs 2699998 / 3588993 / 3547481 / 3288517 / 3593000 > DSO; PriceLabs account users | pricelabs activity log (25 entries 10:38:41-21:04:22Z; 0 group / account); each save preceded its listing's 21:02-21:05Z push by 13-66 s | Sized in rows 6 and 10 (SEG £35, P20 £146) | Corentin | 2026-12-24 |
| 8 | Portfolio | **t-pl-push-1811 (high, day 37).** (a) **Ask PriceLabs support what triggered the 23 Dec 08:00:07Z refresh on 3593001 and the sequence to 08:18:30Z (13h20m-13h26m after the 22 Dec 18:38:56Z wave, same order, no log entry)**, and the 22 Dec wave; ask whether Sync Now / Refresh All / account-level saves are logged anywhere. (b) Ask the team about Sync Now at about 08:00Z on 23 Dec and 18:38Z on 22 Dec. (c) State the rule: fixed nightly time, or every listing within 24 h. (d) Check tomorrow whether the morning-wave listings were pushed again before 08:00-08:18Z today. | PriceLabs support; PriceLabs > Account > Sync settings; `policy.json` | pricelabs: **strict 15/19** (fails SEG 26h25m, EW13 26h24m, P20 26h22m, P06 26h17m: upper bounds); nightly only P02 (24h01m) and P03 Channex; M1: 0 sync gaps over £2 | Not quantified (the 08:00Z wave moved about £275 off open nights with no setting change) | Corentin / Reyhan | 2026-12-28 |
| 9 | SEG | **a-reyhan-2011 (SEG -4%): DSO 24 Jan-16 Feb -4% -> +5%** (24 n **£6,596 -> £7,215**; e.g. 24 Jan 238 -> 260, 5 Feb 316 -> 346, 13 Feb 309 -> 338), with recency off (row 19). Do not stack with ending the offer. Also confirm or revert: P05 / P20 February -2% (hold), P14 565 / 565, P20 min 180. | PriceLabs 3588993 > DSO | comp-central: **24-28 Jan P0 / -36% kept (n 6), 29 Jan-2 Feb P0 / -26%, 12-16 Feb P0 / -27%, half term 15-18 Feb P0 / -32%; P13-P38 wider**; `recommend(0.45, 0.25)` raise +10%; engine took -£5 to -£15 a night overnight | £619 x 0.720 x 0.433 = **£193** (upper bound) | Corentin | 2026-12-28 |
| 10 | P20 | **a-p20-dec-0212 + a-reyhan-1912 + a-reyhan-2312 (P20): DSO 3-7 Jan -10% -> 0%** (230 / 226 / 201 / 200 / 199 -> **256 / 251 / 223 / 222 / 221**; £1,056 -> £1,173); **15-27 Jan -8% -> 0%** (16-27 Jan £2,635 -> **£2,864**; 16 Jan 239 -> 260, 19 Jan 226 -> 246, 24 Jan 195 -> 212). 28-30 Jan hold. Fallback if you want only market-backed nights: 3-6 and 16-17 Jan (£135 list). | PriceLabs 3547481 > DSO | comp-west: **3-6 Jan P27 / -22.0%, 8.2% under the x0.85 line; 16-19 Jan P22 / -20.9%, 6.9% under; same-id comps flat (-0.7% / 0%)**; market: CW 3-6 Jan +6.7 / +4.1 / +2.4 / +0.8 vs STLY, 3 Jan compressed, 16-17 Jan +3.0 / +2.7 (conflict 4) | £117 x 0.765 x 0.586 + £120 x 0.765 x 0.586 + £109 x 0.900 x 0.407 = **£146** (upper bound) | Corentin | 2026-12-28 |
| 11 | P04 | **a-p04-dec-0912 + a-reyhan-1912 + a-reyhan-2012 (P04).** **(a) DSO 4-18 Jan -10% -> +5%** (£1,883 -> **£2,194**; e.g. 4 Jan 141 -> 164, 8 Jan 116 -> 135, 15 Jan 124 -> 145); **19-31 Jan -10% -> 0%** (£1,687 -> **£1,874**; e.g. 22 Jan 127 -> 141); min 3 kept. **(b) February: 1-17 Feb -5% -> -2%** (£2,430 -> £2,506), **18-20 Feb -5% -> +5%** (169 / 170 / 170 -> **187 / 188 / 188**). **(c) 1-22 Feb min 4 -> 3: confirm or revert Reyhan's min 4.** **Stated override:** positioning supports +4% to +45% on 4-24 Jan; I stop at +5% / 0% (Barking January below STLY, 10.4% vs 13.3%; the 4.0-rated comp at £111-125/n; quality line at the -15% cap). | PriceLabs 3562176 > DSO / min stay | comp-east: **4-18 Jan P25-P33, -21.0% to -31.2% vs comp median, ranges start at +8% to +24%; 19-31 Jan ranges start at -4% to +7%; 5-9 Feb P20 / -11.9% (range -4% to +14%); 16-20 Feb -22.5% vs band (+10% to +29%)**; `recommend` +10% / +5%; market: **Barking 18-20 Feb 28.7 / 28.7 / 27.5% (+22.1 / +21.8 / +20.2 vs STLY)**; pricelabs M4: **22 open nights at min 4 inside two months** | £311 x 0.367 + £56 x 0.367 + £131 x 0.183 + (£76 + £54) x 0.183 = **£183** (upper bound; £159 under a-p04-dec-0912, £24 under a-reyhan-2012) | Corentin / Reyhan | 2026-12-28 |
| 12 | P05 | **a-reyhan-2012 (P05 January): DSO 4-9 Jan -8% -> 0%** (404 / 379 / 373 / 373 / 403 / 406 -> **439 / 412 / 405 / 405 / 438 / 441**); **24-28 Jan -8% -> 0%** (338 / 329 / 343 / 350 / 361 -> **367 / 358 / 373 / 380 / 392**); **21-23 Jan hold -8%** (10-11 Jan and 22 Jan dropped from yesterday's list). 11 n **£4,059 -> £4,410 (+£351)**. Min stays as set. | PriceLabs 3166592 > DSO | comp-central (own cards): **4-7 Jan P0 / -4%, 7-11 P0 / -5%, 8-11 P0 / -3% kept; at 0% every stay inside the +9.6% line (4.74 (43) vs 4.50 (17)) except 21-24 / 22-25 Jan (+11.3% / +11.5%) after the engine's 22 Jan +10%**; market SJW January +3.2 vs STLY; next 30 63.3% vs 40% (conflict 13) | £202 x 0.765 x 0.633 + £149 x 0.900 x 0.467 = **£160** (upper bound) | Corentin | 2026-12-28 |
| 13 | P05 | **t-p05-valentine-2211 (stage 1, day 33): DSO 13-16 Feb -2% -> +10%** (424 / 395 / 390 / 393 = £1,602 -> **476 / 443 / 438 / 441 = £1,798**). Min 4 kept. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central: **12-16 Feb card £416.75 = P0 / -30% kept (n 2), P20 / -3% wider (n 5); +10% supported**; market: SJW 14 Feb +10.8 vs STLY, P05 £8.6 under F (England v France) | £196 x 0.900 x 0.467 = **£82** (upper bound) | Corentin | 2026-12-28 |
| 14 | P13 | **t-p13-monthly25-0512 (high): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §4: 3-31 Jan **3064856 -£239.35, 3090701 -£242.10 vs 20%** (both 25.0%; fourth day on 3090701) | **About -£240 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-24 |
| 15 | P05 P13 | **t-feb-compression-2312 (revised): price the compressed February nights only.** **P05 17-18 Feb DSO -2% -> +3%** (396 / 405 -> 416 / 426); **P13 15-16 Feb +5% on both twins** (3064856 181 / 181 -> 190 / 190; 3090701 175 / 174 -> 184 / 183); **P13 3064856 20 Feb (England v Italy) +5%** (189 -> 198; 3090701 182 hold). **Withdrawn today:** P11 17-18 Feb, P20 20 Feb +3%, P05 19 Feb. P04 18-20 Feb is in row 11. | PriceLabs 3166592 / 3064856 / 3090701 > DSO | market §4: **SJW 4-BR 17-18 Feb 24.1 / 24.1% (+1.9 / +0.4 vs STLY), 12-16% under the 4-BR P50; SB 15-16 Feb 17.2 / 14.0% vs 10.3; SB 20 Feb 12.9 vs 10.9 (C), 3064856 £9.6 under F**; comp-west: P13 half-term +5% not contradicted (conflict 8) | £41 x 0.900 x 0.467 + (£18 + £9) x 0.900 x 0.167 = **£21** (upper bound) | Corentin / Reyhan | 2026-12-28 |
| 16 | P13 | **a-reyhan-2012 (P13) + a-reyhan-1612 (P13), twins distinct.** **Both: 3-7 Jan hold -8% (recognise).** **3064856: 10-14 Jan -8% -> -5%** (153 / 154 / 157 / 158 / 160 -> 158 / 159 / 162 / 163 / 165); **15-20 Jan -5% -> 0%** (£1,021 -> £1,075). **3090701: 10-14 Jan -8% -> -6%** (-> 156 / 157 / 160 / 161 / 163); **15-20 Jan -5% -> -1%** (£1,021 -> £1,063). Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: **3-7 Jan P33-P83, hold (range -3% to 0%)**; **10-13 Jan P25 / -17.9% (-3.4% vs same-id), +3.3% (range 0 to +5%)**; **15-18 Jan P0 / -23.8% (eighth day), +5.3% (range 0 to +5%)**; `recommend` fix-listing only on the rounding boundary (conflict 12); policy `twin_listings` | (£25 + £54) x 0.765 x 0.333 = **£20** (upper bound; one flat, 3064856 deltas; £6 under a-reyhan-2012, £14 under a-reyhan-1612) | Corentin | 2026-12-28 |
| 17 | P11 | **a-discount-cut (P11): DSO 7-16 Feb -2% -> +3%** (£1,952 -> **£2,053**; 12 Feb 218 -> 229, 13 Feb 227 -> 239). **January: hold (withdrawn; fix-listing).** Christmas 24-25 Dec hold. Gated by row 26. | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **7-10 Feb P29 / -23% kept (wider P45); 12-15 Feb P12 / -17% (wider P40); 15-18 Feb P25 / -22% (wider P44); `recommend` raise +5% on both sets; 3-23 Jan fix-listing at next 30 27% vs 35%** (conflict 6) | £101 x 0.844 x 0.233 = **£20** (upper bound) | Corentin | 2026-12-28 |
| 18 | P20 P05 | **a-reyhan-0912.** **P20 26 Dec: say whether the block is intended** (Blocked in Smoobu and PriceLabs, £595, +100% min 1 DSO since 18 Nov; fourth day off Airbnb). If not: remove it in Smoobu and set the DSO to 0% before reopening. **P05 29 Dec (£2,116) +300% min 1 gap-blocker: confirm intent.** | Smoobu > Calendar > 3547481; PriceLabs 3547481 / 3166592 > DSO | occupancy; comp-west: like-for-like n 0 (20th day), wider one-night median £453 (n 16); channel: P05 29-30 Dec card £1,618.74; kpi_summary P20 "3% blocked (reason unknown)" | Not quantified | Corentin | 2026-12-24 |
| 19 | SEG EW13 EW19 P05 P11 P13 P20 P04 P06 | **t-pl-1819dec-0412 (engine layers).** (a) **SEG: Booking Recency off now** (ON default; latest booking 10 Dec; starts about 25 Dec, inference; no recency line in the 23 Dec 21:04Z `reason`). (b) **SEG min-stay profile (3/4 within 90 n ... 6/7 within 365; 14 open nights at min 4 inside 2 months): does the pack rule apply to SEG?** (c) Booking Recency off on EW13, EW19, P11, 3064856, 3090701. (d) OBA -> Market Driven on 3593000 / 3593001, 3166592, 3064196, 3064856, 3547481, 3562176, 3288517. (e) Orphan factor off on EW. (f) `reason` on P11 22 Jan, P05 29 Dec, P04 7 Jan (lead ~14 / ~29 steps). | PriceLabs > each listing > Customizations | pricelabs H6-H7 (live `get_customizations` 3588993); **about £275 of unlogged cuts on open nights at the 08:00Z wave** (P05 -£144, P11 -£87, P04 -£44; yesterday £163); comp-central SEG `reason` | Not quantified (removes engine cuts the comps reject) | Corentin / Reyhan | 2026-12-24 |
| 20 | P11 EW13 SEG P20 P05 | **t-gapfill-2012.** Min stay 1 on the last open night of a run when the next night is a check-in (price unchanged): **P11 30 Jan min 2 / 31 Jan min 1 (row 5), EW13 28 Dec (row 5), SEG 2 Jan, P11 25 Dec, P20 7 Jan and 30 Jan, P05 11 Jan, 28 Jan and 5 Feb; P05 27 Jan min 3 -> 2.** Not on P04 (policy min 3), P06 (numbers only; new 29-30 Jan), P12 (handback) or P14. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy orphan table (0 true orphans); pricelabs M4 | Not quantified (each night sells only as a single; e.g. P11 25 Dec £215, P20 7 Jan £199, SEG 2 Jan £510) | Corentin / Reyhan | 2026-12-24 |
| 21 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan (record touched 22 Dec 02:04 Smoobu), 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 4) | Corentin | 2026-12-28 |
| 22 | EW13 EW19 | **a-eaglewharf-0212 (day 23), rest of the setup.** Minimum price 150 -> 165 on both; end the 20% offer (your call); EW13 3 Jan +20% min 1 (£193) and EW19 30 Dec £316 min 1: hold; map 3593000 / 3593001 as P21 / P22. | PriceLabs 3593000 / 3593001 > Min price; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts; `id_map.json` | channel §2: **EW13 3-4 Jan card £138.96, £11.04 under the floor**; comp-central EW19 30 Dec P100 / +24% wider (n 4) | Not quantified (setup; DSO effect in row 5) | Corentin | 2026-12-28 |
| 23 | P12 | **a-p12-hold (only if row 1 = continuing), updated.** **Hold Christmas prices** (now inside the band range); **24 Dec min 3 -> 1, 25 Dec min 3 -> 2**; **6-9 Jan -5% -> 0%** (+£42); **10-14 Jan -5% -> 0%** (+£50); 15-16 Jan 0% optional (+£21); from 18 Jan hold the room. **The strikethrough-restore step is withdrawn.** | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: **24-27 Dec room £247 in £224-263; 25-28 Dec £264.67 in £237-279 (band n 6-7, comp n 1); Mile End 24-27 Dec 49.2% vs STLY 64.9%; strikethroughs flipped on four cards with totals unchanged**; 6-9 / 8-11 Jan P0 / -18.7% / -24.3% (conflict 7) | Not quantified (conditional) | Corentin | 2026-12-24 |
| 24 | P20 | **t-p20-guests-1911 (confirm or revert, day 36).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | comp-west: Airbnb capacity 6 | Not quantified | Corentin | 2026-12-28 |
| 25 | P11 P20 P13 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec (0%, recognised); P20 base 330 vs policy 350; P13 base 250 not in policy. | `policy.json` | pricelabs M3; market Camden 25 Dec -15.8 vs STLY | Not quantified (record) | Corentin | 2026-12-28 |
| 26 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 17. | `policy.json` | 1-7 Feb booking; 3-22 Jan 20 open nights | Not quantified (decision) | Corentin | 2026-12-28 |
| 27 | SEG | **t-seg-bcom-1812 + t-seg-bcom-1112 + t-seg-fee-1312 (day 12).** Booking.com test on **29 Dec-2 Jan, 2 adults** (expected Standard £700 / £689 / £666 / £604 before promotions); if missing: Room 1770470801 rate plans (min stay, min stay from arrival, max stay, min advance, CTA / CTD); Smoobu resend availability; Partner Support. Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §3, §10: WAF 07:02:06Z; SEG card cleaning £165 vs £150 | Not quantified (Booking.com); £15 per stay (fee) | Corentin | 2026-12-28 |
| 28 | P11 P12 P04 | **a-p11-bcom-stack + t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the P11 1-7 Feb reservation (which promotions stacked to 0.733 of Standard) and the P11 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu); the cancelled P12 20-28 Dec (fee or payout); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans | channel §12: P11 paid 0.844 of Smoobu, 0.733 of Standard, £71.72 net per £100; no Booking.com booking since 21 Dec; since 24 Oct 36 / 19 / 17 continuing (unchanged) | Not quantified | Corentin | 2026-12-28 |
| 29 | SEG P11 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 29 / 30 / 31 Dec / 1 Jan £700 / £689 / £666 / £604; P11 24 / 25 Dec £236 / £248.** | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §12: **0 of 5** (WAF 07:02:06Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-28 |
| 30 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-28 |
| 31 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2026-12-28 |
| 32 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-28 |
| 33 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (fourteenth day); 250 not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 10-13 Jan P25, 15-18 Jan P0 at 270 with DSOs; +25.0% vs P50 £216 | Not quantified | Corentin | 2026-12-28 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (live: 3-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; **7-21 Feb min 4**, 16 open nights at min 4 inside two months; half term 15-18 Feb not offered, comp median £281). 7 Jan and 30 Jan are unsellable arrivals (row 20). | `policy.json`; PriceLabs 3547481 | pricelabs M4; comp-west | Not quantified | Corentin | 2026-12-28 |
| 35 | P06 P13 P20 | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)**; read **P20's sixth review (5.0 from 6)**; send review requests after the December stays. | Airbnb > Reviews | comp-central / comp-west: comp medians 4.675 / 4.75 / 4.70 | Not quantified | Corentin | 2026-12-28 |
| 36 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 4) | Corentin | 2026-12-28 |
| 37 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? | Airbnb P05 > Discounts | carried; channel P05 23-26 Jan card 0.900 at lead 30 | carried per stay | Corentin | 2026-12-28 |
| 38 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 4, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 18 of 18 cards fit 0.765 / 0.900 + £150 | About £87 per 5-night stay (carried) | Corentin | 2026-12-28 |
| 39 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0% (per night within 28 days). | Airbnb > 1657859794156786222 > Discounts | channel §1: 1657 4-7 / 12-15 / 19-22 Jan 0.765; 20-23 Jan 0.811 | **£244.33 realised** (carried) | Corentin | 2026-12-28 |
| 40 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, 302 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-28 |
| 41 | Portfolio | **t-comps.** No replacement today (all pages HTTP 200); P09 49956451 / 52679401 (fourth day) and P15 1528442618668335413 unpriced (no inventory, not replaced). Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-west; comp-east; comp-central; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-28 |
| 42 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312, t-p20-delivery, a-p04-monthly, a-amenities, a-tidy, a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-28 |

- **a-tidy gains:** kpi_pack P12 check still says "no PriceLabs prices pulled" (prices.csv has 60 P12 rows); the pack was built before market / comps / channel_checks were written; PriceLabs P06 `occupancy_next_30` (90%) is stale after the opening; Smoobu pagination fault day 28; `booked_price` moved on 159 of 204 booked nights; P13 rate-leak line still leaves out 3090701; SEG / EW13 / EW19 still not in `id_map` / `reservations.csv`.

## Top 5 for today
1. **Tonight and Christmas: EW13 24-26 Dec min 3 -> 2 and 28 Dec min 1 (keep Reyhan's -8%: recognised); P11 30 Jan min 2 / 31 Jan min 1.** Third day asked. EW13 24-28 Dec is £1,121 open and unsold; 23 Dec lapsed even at -15%.
2. **Decide the critical items:** P12 day 21 (now priced by hand: -12% / -3%; continues or close); **P06's block now ends 31 Jan, 30 nights unconfirmed and PriceLabs is not pricing 4-30 Jan** (confirm and fix the PriceLabs calendar, or revert); close 1455 on 2-3 Jan now (day 55; both sections found it bookable); read the Airbnb rules behind 0.765 / 0.900 / 0.850 / 0.68 (day 56); set both P13 Monthly discounts to 20%.
3. **Scott Ellis NYE (arrival in 5 days, no Airbnb booking for 25 days): one call, 31 Dec 0% -> +5% and 1 Jan -8% -> -3% (£2,821 -> about £2,879, inside the 3-BR P75), Booking Recency off today.** The 20% offer is your separate call; do not stack.
4. **Reyhan's 23 Dec saves (a-reyhan-2312): confirm or revert** P12, SEG, P20 (-10% / -8% -> 0%, +£346 list) and P06; recognise EW13 -8%. Ask who else uses the login (three IP addresses), and ask PriceLabs what triggered the 08:00Z wave.
5. **Undo the PriceLabs discounts the comps reject:** P04 January +5% / 0% (+£311 / +£187) and February -2% / +5% on 18-20 Feb; SEG 24 Jan-16 Feb +5% (+£619); P05 January 0% (+£351) and Valentine +10% (+£196); EW13 February 0% (+£102); P11 February +3% (+£101; January withdrawn); P13 10-20 Jan (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb.


## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §1, §7; comp-west 18 of 18 card fits):
    - **0.765** with every night inside 28 days;
    - **per night** on a stay that crosses the 28-day line (P04 20-23 Jan 0.811, P05 21-24 Jan 0.854);
    - **0.900** at lead 29+;
    - **0.850 at lead 0 (new: P06, P12; no hidden 0.9)**;
    - **0.720** Scott Ellis and both Eagle Wharf flats (hidden 0.9 x Special offer 20%);
    - **0.680** paid on the EW long stays;
    - **0.750** on P13 28-night stays on both listings (Monthly 25%).
  - **Owner net per £100 Smoobu** (channel §9, carried): Airbnb model £84.50; observed £76.05 / £64.64 / £60.84 at 0.900 / 0.765 / 0.720; EW long stays £57.46; Booking.com model £97.75, paid on P11 1-7 Feb £71.72; Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, and monthly stays at exactly 0.80, by 2026-12-31** (rows 4, 14, 21, 38).
- **Engine-side and manual discounts (your direction).**
  - Overnight, with no setting change, the 08:00Z wave took **about £275** off open nights (P05 -£144, P11 -£87, P04 -£44; yesterday £163). Reyhan's 23 Dec saves cut a further **£222 on SEG NYE, £172 on P20 (3-7 / 16-27 Jan), £34 on P12 25 Dec and £82 on P06 24-25 Dec**, plus EW13 24-26 Dec -8% and 27-28 Dec -2% (£ not computed here).
  - **Live PriceLabs cuts:** -12% P12 23-25 Dec; -10% P04 4-31 Jan, P20 3-7 Jan, P06 24-25 Dec; -8% P05 4-9 / 12-31 Jan, P13 3-7 / 10-14 Jan, P20 15-27 Jan, SEG 1-2 Jan, EW13 24-26 Dec; -5% P04 1-22 Feb, P11 3-14 Jan, P13 15-20 Jan, SEG 29-30 Dec, P12 January; -4% SEG 4 Jan-28 Feb; -3% EW13 8-28 Feb, P12 26-27 Dec; -2% P11 15 Jan-28 Feb, P05 / P20 February, EW13 27-28 Dec. Booking Recency ON on SEG.
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2026-12-31 (rows 7-19).
- **Mid-term (28+ nights) pipeline.**
  - EW sold 87 nights into N1's softest month (February now **-12.0 vs STLY**).
  - The same holes exist on **P04 4-31 Jan (28 open n; Barking January 8.4-10.4%), P11 3-22 Jan (20 open n), P13 January, P05 21-28 Jan**, and now **P06 4-30 Jan if confirmed (27 n)**.
  - **Play:** once row 4 stops the inside-28-days layer and row 14 sets both P13 Monthly discounts to 20%, keep the policy monthly 20% visible and add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on P04 or P13 by 2027-01-15.
  - 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.**
  - **No booking since the P11 1-7 Feb stay (21 Dec).** Since 24 Oct: **36 bookings / 19 confirmed / 17 cancelled** (unchanged).
  - The P11 booking showed the stack cancels the +15% markup and more (0.733 of Standard, below the 1/1.15 = 0.870 break-even). Policy keeps the promotions. **The play is the extranet breakdown** (row 28), so the markup can be sized against the stack you keep.
  - **Target:** cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 27-29).
- **Distribution.** Nights offered that are not ours or not sellable:
  - P12: 51 open nights on Airbnb (14 of 19 stays bookable), now priced by hand (row 1);
  - **P06: 30 open nights unconfirmed, live on Airbnb, not priced by PriceLabs (row 2)**;
  - 1455 sells booked 2-3 Jan and takes 2-night stays (row 3);
  - **unsellable arrivals** (row 20): P11 25 Dec, 30-31 Jan; EW13 28 Dec; SEG 2 Jan; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; numbers only: P12 27 Dec, P06 26 Dec, P06 29-30 Jan (new);
  - EW13 24-26 Dec 2-night stays blocked by min 3 (row 5);
  - P20 26 Dec closed by an unexplained block (row 18).
  - **Target: 0 by 2026-12-28.**
- **Airbnb monitoring** (made in the last 14 days vs the 14 before, mapped; channel §11): **3 / 18 n / £125.35 per n vs 9 / 44 / £204.57: £ per night -38.7%.** No Airbnb booking created on 23 Dec. Scott Ellis none for 25 days. Unsynced 1455: NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median.
  - **Today:** SEG NYE P14 / -35% band (rated n 0-1); SEG late January / February P0 kept (-26% to -36%); EW13 Christmas P50 / +7% kept; EW13 3-4 Jan card £138.96 (under the floor); EW February P20-P38 kept; EW monthly sold at 0.68.
  - **Target:** -10% or better and no card under the floor, by 2026-12-31 (rows 5, 6, 9, 22). Then 3 reviews each by 2027-01-31.
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.79 (24) |
  | P13 3090701 / 3064856 | 4.46 (13) / 4.21 (14) | 4.75 (16) |
  | P06 | 4.36 (14) | 4.675 (36) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | **P05** | **4.74 (43)** | 4.50 (17) |
  | **P20** | **5.0 (6) (+1 review today)** | 4.70 (20) |
  | Scott Ellis | 0 reviews | 4.88 |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.81 |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 quality cap binds** on P12, synced P04 and 3064856; 3090701 -0.116; P06 -0.126. **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its January reverts stop at 0% and 21-23 Jan holds (row 12).
  - **Fixes:** read and answer the recent reviews (row 35); map 1455 to keep its 26 reviews (row 3); send review requests after the December stays (P13, P04, EW13, P06, P05, P11, P20, EW19 from 30 Dec).
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - EW13's Christmas gap is 0 reviews plus min 3 (fix-listing; min 2 in row 5). P11 January and P13 are now fix-listing in `recommend` (P13 on a rounding boundary).
  - P13: twin visibility rotation continues (3090701 missing on 3-6, 15-18 and 21-24 Jan; 3064856 on 15-18 Feb; cause NOT CHECKED). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 24); P04 / P20 February weekends not offered at min 4 (rows 11, 34).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60** (occupancy; mapped and unmapped).
  - **Min 4+ on open nights inside 2 months** (pricelabs): **P04 22 (1-22 Feb; row 11)**, P20 16, SEG 14, P05 13, P13 9 each, EW13 4.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £71.72 on the P11 Booking.com stay and £64.64 on a 0.765 Airbnb booking.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£49.1 over 11 unit-nights; £39.1 over 10 without the notional EW13 3 Jan line** (yesterday £54.2 / 9; the bands changed, so not like-for-like). P11 3 Jan misses by £0.9; P04 13-14 Jan (EAG360) by £2.9 / £0.9.
  - **Half term (same test): £141.1 over 16 unit-nights** (rows 11, 13, 15 price the compressed ones).
  - **Next (verified 24 Dec):** darts R3-R4 27-30 Dec (priced over F); **NYE (NW8 71.5 vs 54.5; SEG +£84.4 over F, halved by Reyhan's edit; row 6)**; darts QF / SF 1-2 Jan and Arsenal v Ipswich 2 Jan; darts final and holiday tail 3 Jan; EAG360 ExCeL 12-14 Jan; O2 15-16 Jan; MegaCon / Arsenal 23 Jan.
  - **Corrections today:** Cisco Live is 8-12 Feb; Arsenal v Liverpool is Sun 7 Feb 16:30; Arsenal v Fulham is 20 Feb 12:30. UNVERIFIED events were dropped.
  - **Market overnight:** percentiles moved £0-£2 at P50 and market occ_30 by 0 to -2 points. Nothing structural. **N1 February weakened to -12.0 vs STLY.**

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (24 Nov-23 Dec, 14 units) | **36.4%** (153 n; 23 Dec 36.7%, 154 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£223.29** (23 Dec £221.46) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£81.34** (23 Dec £81.20) | £129 | 2026-12-31 |
| Revenue, last 30 | **£34,164.01** (153 n; window roll: 23 Nov out 6 n / £1,328.26, 23 Dec in 5 n / £1,386.86) | - | - |
| Last 365 | **2,323 n / £438,545.53** / 49.0%, ADR £188.78, RevPAR £92.42 (23 Dec 2,321 / £437,688.32 / 48.9% / £188.58 / £92.24) | - | - |
| Booked next 30 (Smoobu, occupancy) | **34.9%** (73/209, £19,714.35) handback-aware (23 Dec 40.8%; **38.4% on the old P06 block**); continuing **34.3% (82/239, £21,567.42)** | each unit at least market + 10 pts | 2026-12-31 |
| Booked next 60 (Smoobu) | **23.9%** (95/397, £24,331.70; 23 Dec 27.0%); continuing **22.8% (104/457, £26,184.77)** | at least market + 10 pts | 2026-12-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£270.06 / £94.33**; next 60 £256.12 / £61.29 | RevPAR up with occupancy held | 2026-12-31 |
| Pickup | **none since 23 Dec (second day)**; 7-day **2 bookings / 9 n / £1,177.95** (both views); last booking 21 Dec (Smoobu) | at least 10 bookings a week, net positive | 2026-12-30 |
| P04 forward | **36.7% (11/30), Soft** vs market 21% | 60%+ | 2026-12-31 |
| P05 forward | **63.3% (19/30)** vs 40% | 65%+ | 2026-12-31 |
| P11 forward | **26.7% (8/30), Soft** vs 35%; next 60 23.3%; pace 30 **-44.9%** (STLY side) | at least market + 10 pts | 2026-12-31 |
| P13 forward | **33.3% (10/30), Soft** vs 32%; 15-18 Jan P0 (eighth day); pace -11.3% (STLY cut-off) | 3-21 Jan at least market + 10 pts | 2026-12-31 |
| P20 forward | **58.6% (17/29), Soft** vs 28% (26 Dec blocked) | 60%+ at ADR not below P25 | 2026-12-31 |
| P06 (reopened) | **8/30 = 26.7%** vs market 38% (8/11 = 72.7% on the old block); 30 open nights unconfirmed; PriceLabs not pricing 4-30 Jan | decision recorded | 2026-12-24 |
| Scott Ellis forward (unmapped) | **83.3% (25/30)** vs NW8 36%; NYE £2,821 open (card £2,031.12) | NYE sold at about £2,879 | 2026-12-29 |
| Eagle Wharf forward (unmapped) | **EW13 80.0% (24/30); EW19 96.7% (29/30)** | EW13 Christmas run sold | 2026-12-28 |
| Lapsed unsold | 23 Dec: mapped P11 £219, P14 £565; continuing P12 £263; unmapped EW13 £184. Tonight open: EW13 £200 (min 3), P11 £205 (min 2), P14 £565, P06 £310 (numbers only); P12 £233 (continuing, min 3) | 0 avoidable | 2026-12-25 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -47.4% (30 d)** | decision recorded | 2026-12-24 |
| 18 Oct raised flats, net since rise | **+88 n / +£20,626.45 continuing; +78 / +£18,584.35 handback-aware (unchanged)**; like-for-like +44 / +£10,628.68 and +54 / +£12,670.78; P04 +60 / +£7,438.41; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57 | positive without P05 | 2026-12-31 |
| Booking.com since 24 Oct | **36 / 19 / 17** (unchanged) | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com paid vs Smoobu | **P11 1-7 Feb 0.844 (0.733 of Standard)** | size recorded per promotion | 2026-12-28 |
| Booking.com markup applied | **NOT CHECKED (WAF 07:02:06Z); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-28 |
| Airbnb hidden layers | **£5,992.86 confirmed / £8,591.72 incl. estimates (unchanged), day 56**; 11 of 12 post-21 Oct bookings below policy; lead 0 = 0.850 (new) | 1.00x before visible discounts; monthly at 0.80 | 2026-12-31 |
| P13 Monthly discount | **25% on both listings** (fourth day on 3090701) | 20% (policy) | 2026-12-24 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-28 |
| Engine cuts with no setting change (overnight) | **about £275** (P05 -£144, P11 -£87, P04 -£44; 23 Dec £163) | £0 (Market Driven, recency off) | 2026-12-31 |
| Manual cuts saved 23 Dec (a-reyhan-2312) | **25 saves**: SEG -£222, P20 -£172, P06 -£82, P12 -£34 (25 Dec); EW13 -8% / -2% (£ not computed) | each confirmed or reverted | 2026-12-24 |
| PriceLabs refresh | **t-pl-push-1811 day 37: strict 15/19** (23 Dec 14/19); unlogged 08:00-08:18Z wave; saves explain 21:02-21:05Z | rule decided; trigger explained; 3 clean mornings | 2026-12-28 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights differ by more than £2**; 3090701 / SEG / EW unverifiable; P06 4-30 Jan not priced by PriceLabs | 0 | daily |
| P13 twins distinct | **Identical on 8-21 Jan (prices.csv); £22 apart on 7 Jan (171 vs 193)**; row 16 makes them distinct on every changed night | always different (policy) | 2026-12-28 |
| Unsellable nights (next 60) | **0 orphans; 10 unsellable arrivals outside numbers-only flats** (+ P06 29-30 Jan new) | 0 outside policy | 2026-12-28 |
| Barking two-listing risk | **1455 sells booked 2-3 Jan and takes 2-night stays (day 55; two sections agree)** | 0 | 2026-12-24 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-31 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P14 / -35% band; SEG late January P0 kept; EW13 Christmas P50 / +7%; EW13 3-4 Jan card £138.96 (< floor); EW February P20-P38 kept; EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-31 |
| Missed compression | **£49.1 / 11 unit-nights** (£39.1 / 10 without notional EW13 3 Jan); half term £141.1 / 16 | under 5 nights and under £30 | 2026-12-31 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-31; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; **P20 5.0 (6)**; SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:02:06Z; not retried, not bypassed). Unverified: the promotions behind P11's 0.733 of Standard, Scott Ellis bookability, Standard vs Smoobu (+15%), plan minimums and fees, and the P11 26 Dec-3 Jan record touch. Source: Booking.com extranet > Reservations and Room 1770470801 rate plans (rows 27-29).
2. **Trigger of the 23 Dec 08:00:07-08:18:30Z refresh wave** (and the 22 Dec 18:38:56Z wave): UNKNOWN. `get_user_logs` does not list Sync Now / Refresh All or account-level saves. The "queued job" reading is an inference. Source: PriceLabs support; the team (row 8).
3. **P06 block change:** who moved the Smoobu block from 4 Jan to 31 Jan (23 Dec 16:33:57 Smoobu, about 6 minutes after Reyhan's 15:28:05Z P06 save if Smoobu runs at UTC+1): NOT CHECKED. Why PriceLabs still reads 4-30 Jan as unavailable with occupancy 1: NOT CHECKED. Booking.com status of those nights: NOT CHECKED. Source: Smoobu activity / you; PriceLabs calendar sync for 3288517 (row 2).
4. **P06 Airbnb residual:** comp-central's £783 vs channel's £593.64 + £129 cleaning leaves £60.36 unexplained (extra-guest fee at a larger search party is the likely cause; NOT CHECKED). Source: Airbnb P06 > Pricing > Fees (a-extra-guest).
5. **Other authors not in the data:** who changed P13 3090701 Monthly 20% -> 25%; who created the P20 26 Dec Smoobu block; who is behind the second and third IP addresses on Reyhan's login (eleventh day). Source: Airbnb host activity; Smoobu activity; PriceLabs account users / you (rows 7, 14, 18).
6. **Engine causes:** no `reason` pull today. The P05 -£144, P11 -£87, P04 -£44 and 3090701 +£95 moves and the lead ~14 / ~29 steps are NOT CHECKED (inference). SEG recency start (about 25 Dec) is inferred from `booked_date`. Source: PriceLabs `get_listing_prices` with `reason`; Customizations (row 19).
7. **1455:** checkout step for 2-5 Jan not run (client-side widget); its fees, own bookings and min stay NOT VERIFIED. Source: Airbnb host 551951609 > 1455 calendar (a one-line screenshot of 2-5 Jan settles it) (row 3).
8. **EW long stays and the Airbnb layer:** no open EW 28-night run to reproduce the 0.68; EW19's -£1,183.20 is an estimate; the 0.765 / 0.900 / 0.850 tiers are inferred from exact card fits, not read as a setting; why the hidden 0.9 is absent at lead 0 is NOT CHECKED. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb > Default pricing rules (row 4).
9. **Refresh:** `last_date_pushed` keeps only the latest push, so the four fails are upper bounds. Whether the P12 / P02 Vrbo copies are live: NOT CHECKED. Source: PriceLabs > Account > Sync settings; Vrbo host dashboard (rows 8, 40).
10. **P12:** owner agreement on the handback date; Booking.com and Vrbo status; the 24 Dec card-vs-room split (about £265 vs £233, inference). All NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (row 1).
11. **Vrbo** (proxy refused, 403), **Agoda** (not tried) and **Direct** (no URL): NOT CHECKED. The Vrbo +8% and Direct -10% figures are unconfirmed defaults.
12. **Comps:** SEG rated n 0-1 on NYE; P20 26 Dec like-for-like n 0 (20th day); P05 kept n 2-4; P06 kept n 4; P12 Christmas comp n 1; P04 16-20 Feb comp n 1 (band used); EW13 Christmas kept n 4. Strikethroughs are unreliable (comp-east: flipped on four cards with totals unchanged). P09 49956451 / 52679401 and P15 1528442618668335413 unpriced.
13. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete; P13's flip today is the STLY cut-off.
14. **Market method change:** `get_neighbourhood_data` is no longer available. Agents used `get_listing_neighborhood_market` (bedroom-matched daily bands), so **daily market figures are not like-for-like with 23 Dec** (summary percentiles are). P03's "below the 3-BR P25 on 12 of 13 dates" and the missed-compression change (£54.2 -> £49.1) are partly this method change.
15. **Events:** search-result summaries from official domains; no attendance figures. Conflicts: Disney On Ice also listed 9-10 Jan; Arsenal v Brentford 19:30 vs 19:15; Arsenal v Newcastle 17:30 vs 15:00. Corrected today: Cisco Live 8-12 Feb, Arsenal v Liverpool 7 Feb 16:30, Arsenal v Fulham 20 Feb 12:30. UNVERIFIED events dropped.
16. **Tonight's prices:** `prices.csv` starts 24 Dec; 23 Dec prices come from Smoobu (occupancy, channel). The 180-night floor / ceiling share is NOT CHECKED (60-night files).
17. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
18. **Process note:** **all seven agents kept to one PriceLabs call per message** (pricelabs 7, market 16, comp-west 6, comp-east 6, comp-central 4, channel 1, occupancy 1). All read-only; no write, sync, refresh or nudge tool was used. `get_neighbourhood_data` is no longer available (item 14).
19. **Data hygiene:** kpi_pack `missing` lists market / comps / channel_checks as "empty" (the pack was built before those files were written); P12 check still says "no PriceLabs prices pulled" (prices.csv has 60 P12 rows); PriceLabs P06 `occupancy_next_30` stale; `booked_price` moved on 159 of 204 booked nights; Smoobu pagination fault day 28; the Smoobu UTC+1 offset rests on one record (a-tidy).


```json
{
 "scoreboard": {
  "note": "24 Dec 2026. Last 30 nights = 24 Nov-23 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 154 - 6 + 5 = 153; £34,105.42 - £1,328.26 + £1,386.86 = £34,164.02, pack £34,164.01). Last 365 from kpi_pack portfolio_last365 (2,321 - 2 + 4 = 2,323; £437,688.32 - £415.15 + £1,272.37 = £438,545.54, pack £438,545.53; P04 null in pack). Forward and pickup from occupancy.md (live Smoobu, 24 Dec-22 Jan / 21 Feb), handback-aware per policy, continuing-P12 view alongside; next 30 fell 40.8% -> 34.9% by window roll plus 18 P06 nights of new inventory (38.4% on the old P06 block); no booking lost. No booking since 21 Dec (second day without pickup). Scott Ellis and Eagle Wharf are unmapped and not counted. Hidden-layer ledger from channel.md. Refresh from the pricelabs push table. Engine moves from occupancy (sums) and pricelabs / market (causes). Missed compression from market §4 (bedroom-matched bands: not like-for-like with 23 Dec). Booking.com live NOT CHECKED (WAF). RGI unknown: no comp occupancy. Clock UTC (Z); Smoobu times marked (Smoobu), which appears to run at UTC+1 on one record.",
  "items": [
   {
    "label": "Occupancy, last 30 (24 Nov-23 Dec, 14 units)",
    "value": "36.4% (153 n; 23 Dec 36.7%, 154 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£223.29 (23 Dec £221.46)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£81.34 (23 Dec £81.20)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£34,164.01 (153 n; window roll: 23 Nov out 6 n / £1,328.26, 23 Dec in 5 n / £1,386.86)"
   },
   {
    "label": "Last 365",
    "value": "2,323 n / £438,545.53 / 49.0%, ADR £188.78, RevPAR £92.42 (23 Dec 2,321 / £437,688.32 / 48.9% / £188.58 / £92.24)"
   },
   {
    "label": "Booked next 30 (Smoobu, occupancy)",
    "value": "34.9% (73/209, £19,714.35) handback-aware (23 Dec 40.8%; 38.4% on the old P06 block); continuing 34.3% (82/239, £21,567.42)"
   },
   {
    "label": "Booked next 60 (Smoobu)",
    "value": "23.9% (95/397, £24,331.70; 23 Dec 27.0%); continuing 22.8% (104/457, £26,184.77)"
   },
   {
    "label": "Forward ADR / RevPAR on the books (next 30, handback-aware)",
    "value": "£270.06 / £94.33; next 60 £256.12 / £61.29"
   },
   {
    "label": "Pickup",
    "value": "none since 23 Dec (second day); 7-day 2 bookings / 9 n / £1,177.95 (both views); last booking 21 Dec (Smoobu)"
   },
   {
    "label": "P04 forward",
    "value": "36.7% (11/30), Soft vs market 21%"
   },
   {
    "label": "P05 forward",
    "value": "63.3% (19/30) vs 40%"
   },
   {
    "label": "P11 forward",
    "value": "26.7% (8/30), Soft vs 35%; next 60 23.3%; pace 30 -44.9% (STLY side)"
   },
   {
    "label": "P13 forward",
    "value": "33.3% (10/30), Soft vs 32%; 15-18 Jan P0 (eighth day); pace -11.3% (STLY cut-off)"
   },
   {
    "label": "P20 forward",
    "value": "58.6% (17/29), Soft vs 28% (26 Dec blocked)"
   },
   {
    "label": "P06 (reopened)",
    "value": "8/30 = 26.7% vs market 38% (8/11 = 72.7% on the old block); 30 open nights unconfirmed; PriceLabs not pricing 4-30 Jan"
   },
   {
    "label": "Scott Ellis forward (unmapped)",
    "value": "83.3% (25/30) vs NW8 36%; NYE £2,821 open (card £2,031.12)"
   },
   {
    "label": "Eagle Wharf forward (unmapped)",
    "value": "EW13 80.0% (24/30); EW19 96.7% (29/30)"
   },
   {
    "label": "Lapsed unsold",
    "value": "23 Dec: mapped P11 £219, P14 £565; continuing P12 £263; unmapped EW13 £184. Tonight open: EW13 £200 (min 3), P11 £205 (min 2), P14 £565, P06 £310 (numbers only); P12 £233 (continuing, min 3)"
   },
   {
    "label": "P12 pace vs STLY",
    "value": "handback-aware: no inventory; continuing -47.4% (30 d)"
   },
   {
    "label": "18 Oct raised flats, net since rise",
    "value": "+88 n / +£20,626.45 continuing; +78 / +£18,584.35 handback-aware (unchanged); like-for-like +44 / +£10,628.68 and +54 / +£12,670.78; P04 +60 / +£7,438.41; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "36 / 19 / 17 (unchanged)"
   },
   {
    "label": "Booking.com paid vs Smoobu",
    "value": "P11 1-7 Feb 0.844 (0.733 of Standard)"
   },
   {
    "label": "Booking.com markup applied",
    "value": "NOT CHECKED (WAF 07:02:06Z); 0 of 5 evidenced"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£5,992.86 confirmed / £8,591.72 incl. estimates (unchanged), day 56; 11 of 12 post-21 Oct bookings below policy; lead 0 = 0.850 (new)"
   },
   {
    "label": "P13 Monthly discount",
    "value": "25% on both listings (fourth day on 3090701)"
   },
   {
    "label": "Airbnb gaps beyond the public card",
    "value": "£1,637.68 (partly estimates; carried)"
   },
   {
    "label": "Engine cuts with no setting change (overnight)",
    "value": "about £275 (P05 -£144, P11 -£87, P04 -£44; 23 Dec £163)"
   },
   {
    "label": "Manual cuts saved 23 Dec (a-reyhan-2312)",
    "value": "25 saves: SEG -£222, P20 -£172, P06 -£82, P12 -£34 (25 Dec); EW13 -8% / -2% (£ not computed)"
   },
   {
    "label": "PriceLabs refresh",
    "value": "t-pl-push-1811 day 37: strict 15/19 (23 Dec 14/19); unlogged 08:00-08:18Z wave; saves explain 21:02-21:05Z"
   },
   {
    "label": "PriceLabs = Smoobu (mapped open nights)",
    "value": "0 nights differ by more than £2; 3090701 / SEG / EW unverifiable; P06 4-30 Jan not priced by PriceLabs"
   },
   {
    "label": "P13 twins distinct",
    "value": "Identical on 8-21 Jan (prices.csv); £22 apart on 7 Jan (171 vs 193); row 16 makes them distinct on every changed night"
   },
   {
    "label": "Unsellable nights (next 60)",
    "value": "0 orphans; 10 unsellable arrivals outside numbers-only flats (+ P06 29-30 Jan new)"
   },
   {
    "label": "Barking two-listing risk",
    "value": "1455 sells booked 2-3 Jan and takes 2-night stays (day 55; two sections agree)"
   },
   {
    "label": "Unmapped live listings",
    "value": "3 (Scott Ellis; Eagle Wharf 13 / 19)"
   },
   {
    "label": "Eagle Wharf / SEG card vs like-for-like",
    "value": "SEG NYE P14 / -35% band; SEG late January P0 kept; EW13 Christmas P50 / +7%; EW13 3-4 Jan card £138.96 (< floor); EW February P20-P38 kept; EW monthly 0.68"
   },
   {
    "label": "Missed compression",
    "value": "£49.1 / 11 unit-nights (£39.1 / 10 without notional EW13 3 Jan); half term £141.1 / 16"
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
   "title": "Unchanged 24 Dec (row 42): advice carried: before Agoda goes live, size its commission against the Booking.com net",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04",
   "priority": "critical",
   "title": "Day 56, not fixed (row 4): 0.765 on all-inside-28-day cards, 0.900 at lead 29+, per-night 15% confirmed (P04 20-23 Jan 0.811, P05 21-24 Jan 0.854); NEW lead 0 = 0.850 (P06, P12) with no hidden 0.9; comp-west 18 of 18 fits; ledger £5,992.86 confirmed / £8,591.72 incl. estimates (unchanged; no Airbnb booking since 21 Dec). Read the Smoobu Airbnb Default pricing rules and breakdowns, then remove the hidden layers; change nothing until read",
   "gbp": 5992.86
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 42): free Airbnb fixes (lift P13 / P04 / P12; view / balcony); P13 twin rotation (3090701 missing 3-6, 15-18, 21-24 Jan; 3064856 15-18 Feb; cause NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 28): since 24 Oct 36 bookings / 19 confirmed / 17 cancelled; read the cancelled P12 20-28 Dec record (fee or payout)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 42): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 24 Dec (row 17): no cut removed; new cuts on P20, P12, P06 (a-reyhan-2312). P11 January part withdrawn: comp-central recommend = fix-listing on every 3-23 Jan stay (next 30 27% vs market 35%), hold. P11 7-16 Feb -2% -> +3% (£1,952 -> £2,053, +£101; P12-P29 kept, raise +5%). Expected £101 x 0.844 x 0.233 = £20",
   "gbp": 20
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 23 (rows 5, 22): EW13 23 Dec lapsed unsold after -15%; tonight £200 min 3 unsold; the -5% trigger is superseded by Reyhan's 24-26 Dec -8% (recognised: comp-central P50 / +7% kept, market soft nights); still to do: min 2 on 24-26 Dec, 28 Dec min 1, minimum price 150 -> 165 on both, end the 20% offer (your call; EW13 3-4 Jan card £138.96, £11.04 under the floor), map 3593000 / 3593001",
   "gbp": null
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06",
   "priority": "high",
   "gbp": null,
   "title": "NEW 24 Dec (row 7): Reyhan's 25 date-override saves of 23 Dec (10:38:41-21:04:22Z; three different IP addresses on one login): confirm or revert P12 23-25 Dec -12% / 26-27 Dec -3% (handback flat), SEG 29-30 Dec -5% / 31 Dec 0% / 1-2 Jan -8% (£3,043 -> £2,821; row 6), P20 3-7 Jan -10% / 15-27 Jan -8% (against comps and market; row 10), P06 24-25 Dec -10% (numbers only; row 2); recognise EW13 24-26 Dec -8% (row 5); EW13 23 Dec -15% moot (lapsed). Sized in rows 6 and 10"
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Updated 24 Dec (row 42): extra-guest fees carried (P04 £120, P06 £80, P20 +£40 at 6 guests); P06 4-7 Jan comp-central card £60.36 above channel room + cleaning, likely an extra-guest fee at a larger search party (NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 24 Dec (row 11): no P04 save since 20 Dec 11:22:09Z; DSO 4-18 Jan -10% -> +5% (£1,883 -> £2,194, +£311), 19-31 Jan -10% -> 0% (£1,687 -> £1,874, +£187); comp-east 4-18 Jan P25-P33 / -21.0% to -31.2% (ranges from +8% to +24%), 11 of 15 nights under P25; stated override stops at +5% / 0% (Barking January below STLY, quality cap -0.15). Expected £311 x 0.367 + £56 x 0.367 + £131 x 0.183 = £159",
   "gbp": 159
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 42): Booking.com Monthly-plan 28-night minimum not evidenced as enforced",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 37): visible 12% early booking not in policy: yours, or 0%",
   "gbp": null
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 16, unconfirmed and widened (row 2): Smoobu block now starts 31 Jan 2027 (was 4 Jan; modified 23 Dec 16:33:57 Smoobu, author NOT CHECKED); 4-30 Jan open (27 n, £7,738 list) plus 24-26 Dec = 30 unconfirmed nights; 4-7 Jan live on Airbnb (channel room £593.64 = 0.765 x £776; comp-central card £783 total, P50 / +4% kept); PriceLabs still holds 4-30 Jan unavailable with occupancy 1, so it is not pricing nights on sale. (A) confirm and record block from 31 Jan, then fix the PriceLabs calendar, or (B) revert. New unsellable arrivals 29-30 Jan. Numbers only",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 28): no Booking.com discount change proposed (policy); open the P11 1-7 Feb reservation to see which promotions stacked to 0.733 of Standard (0.844 of Smoobu, £71.72 net per £100)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 21, decide today (row 1): P12 still on sale after the policy handback (13 Dec) and now priced by hand: Reyhan 23-25 Dec -5% then -12% min 3 (21:01:39Z), 26-27 Dec -3% min 2 (21:01:50Z), copied to the Vrbo copy; 25 Dec 266 -> 232; 51 open nights £10,618; Airbnb bookable on 14 of 19 stays (comp-east). (A) close everywhere except booked 28 Dec-5 Jan and Sync off on 2699998 / _386e..., or (B) update policy.handbacks.P12 and apply row 23",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (row 23; comp-east 24 Dec): hold Christmas prices (now inside the band after Reyhan's cuts: 24-27 Dec £247 in £224-263); 24 Dec min 3 -> 1, 25 Dec min 3 -> 2; 6-9 Jan 0% (+£42), 10-14 Jan 0% (+£50); strikethrough-restore step withdrawn (strikethroughs flip with totals unchanged)",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Fourteenth day (row 33): keep base 270 on both twins and record it; 250 not supported (10-13 Jan P25 and 15-18 Jan P0 at 270 with DSOs; +25.0% vs P50 £216)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 25): record whether darts_override_24oct was meant to cover 23-25 Dec (0%, recognised; Camden 25 Dec -15.8 vs STLY); P20 base 330 vs policy 350; P13 base 250 not in policy",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Updated 24 Dec (row 35): sixth review 5.0 (6) vs comp median 4.70 (20); read and answer; capacity question in t-p20-guests-1911",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Made deeper by Reyhan 23 Dec 21:02:46-52Z (row 10): 3-7 Jan -10% (£1,056) and 15-27 Jan -8% (16-27 Jan £2,635); comp-west 3-6 Jan P27 / -22.0%, 8.2% under the x0.85 line, 16-19 Jan P22 / -20.9%; market CW 3-6 Jan +6.7 to +0.8 vs STLY, 16-17 Jan +3.0 / +2.7. Both DSOs to 0%: £1,056 -> £1,173 and £2,635 -> £2,864. Expected £117 x 0.765 x 0.586 + £120 x 0.765 x 0.586 + £109 x 0.900 x 0.407 = £146 (market-only fallback £61)",
   "gbp": 146
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 24 Dec (row 18): P20 26 Dec still Blocked in Smoobu and PriceLabs (£595, +100% min 1 DSO since 18 Nov; fourth day off Airbnb; kpi_summary 3% blocked, reason unknown): say whether intended; P05 29 Dec gap-blocker £2,116 (+300% min 1; engine -£65): confirm intent",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 24 Dec: P05 base 580 recognise and record (+2.1% vs 4-BR P50 £568; no stay made at 580 yet); P04 base 200 vs your 220 and P20 330 vs 350: confirm or record (Base review)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 24 Dec (row 16): P13 15-18 Jan at P0 / -23.8% for an eighth day; 3064856 15-20 Jan -5% -> 0% (£1,021 -> £1,075), 3090701 -5% -> -1% (£1,021 -> £1,063), twins distinct; range now 0 to +5% (recommend fix-listing only on the -5.0 point boundary). Expected £54 x 0.765 x 0.333 = £14",
   "gbp": 14
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Updated 24 Dec (rows 10, 11): made deeper on P20 by Reyhan 23 Dec (3-7 Jan -10%, 15-27 Jan -8%; revert to 0%, row 10 / a-reyhan-2312); P04 4-31 Jan -10% still live (row 11); SEG and EW13 parts in rows 5-6",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Updated 24 Dec (row 9): SEG 24 Jan-16 Feb -4% (7 Dec) -> +5% (24 n £6,596 -> £7,215, +£619 on today's engine-lowered prices); comp-central P0 kept on every stay (-26% to -36%), P13-P38 wider, recommend(0.45, 0.25) raise +10%. Expected £619 x 0.720 x 0.433 = £193. Other parts carried: P05 / P20 February -2% hold, P14 565 / 565, P20 min 180",
   "gbp": 193
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Fourth day, not reverted (rows 11, 12, 16): P05 January 4-9 and 24-28 Jan -8% -> 0% (£4,059 -> £4,410, +£351; 21-23 Jan hold); P04 1-17 Feb -5% -> -2% (+£76), 18-20 Feb -5% -> +5% (+£54), 1-22 Feb min 4 -> 3 confirm or revert; P13 10-14 Jan (twins distinct). Expected P05 £160 + P04 £24 + P13 £6 = £190 (upper bound). SEG part moved to a-reyhan-2312",
   "gbp": 190
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Third day, not applied (row 5): EW13 8-28 Feb -3% still live (21 Dec 11:15:55Z) -> 0% (8-22 Feb £3,267 -> £3,369, +£102; +10% not taken, N1 February -12.0 vs STLY); EW13 24-26 Dec min 3 re-saved three times -> min 2 (confirm intent); 28 Dec min 2 -> 1; P11 30 Jan min 2 / 31 Jan min 1 (£214 / £174 unsellable). Expected £102 x 0.720 x 0.667 = £49",
   "gbp": 49
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 24 Dec: kpi_pack P12 check still says no PriceLabs prices (prices.csv has 60 P12 rows); pack built before market / comps / channel_checks; PriceLabs P06 occupancy_next_30 stale after the opening; Smoobu pagination fault day 28; booked_price moved on 159 of 204 booked nights; add SEG, EW13, EW19 to id_map / reservations.csv",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 42): titles for Barking and Camden; P05 Airbnb title",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 36): identified extra 15% £318.33 on P20 27 Dec-3 Jan; Flexible-test comparison overdue",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 28): P11 Booking.com 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu): what changed NOT CHECKED (WAF)",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 07:02:06Z) (row 29): screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £700 / £689 / £666 / £604; P11 24 / 25 Dec £236 / £248 (about £136.02 room, estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 28): not verified (WAF 07:02:06Z); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 42): P11 1-7 Feb commission £147.52 = 15.0% of £983.47 (room + cleaning)",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 24 Dec (row 41): no replacement today (all pages HTTP 200); P09 49956451 / 52679401 unpriced (fourth day), P15 1528442618668335413 unpriced; enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 4): EW13 4 Jan-8 Feb 35 n £4,251.36 = 0.6800 of £6,252 (-£750.24 exact); EW19 31 Dec-21 Feb 52 n £6,704.80 (-£1,183.20 estimate); both payouts fixed, arrivals in 7 and 11 days; no open EW 28-night run to test the inside-28-days reading",
   "gbp": 750.24
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Revised 24 Dec, not applied (row 15): P05 half term moved to 17-18 Feb -2% -> +3% (396 / 405 -> 416 / 426, +£41; 19 Feb now over F, dropped); P13 15-16 Feb +5% on both twins (+£36); 3064856 20 Feb +5% (189 -> 198, +£9). Withdrawn: P11 17-18 Feb, P20 20 Feb +3%. Expected £41 x 0.900 x 0.467 + (£18 + £9) x 0.900 x 0.167 = £21",
   "gbp": 21
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Updated 24 Dec, not applied (row 20): 0 true orphans in the next 60; min stay 1 on the last open night before a check-in: P11 30 Jan min 2 / 31 Jan min 1, EW13 28 Dec, SEG 2 Jan, P11 25 Dec, P20 7 and 30 Jan, P05 11 Jan, 28 Jan, 5 Feb; P05 27 Jan min 3 -> 2; P06 29-30 Jan new (numbers only)",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 40): Notting Hill Vrbo copy push on, last push 24 Feb 2026 (302 days): keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 55, not fixed (row 3): unsynced 1455 on sale over booked 2-3 Jan: channel 2-5 Jan £599.41 / 2-4 Jan £451.77 / 3-5 Jan £419.64 and comp-east £600 / £452 / £420 (same stays, rounding; 0.15 km searches 06:58Z); takes 2-night stays against the P04 3-night rule. Close 2-3 Jan now, then unlist or block 1455 and map it to 3562176",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 39): Barking 1657 Weekly 18% -> 15% (policy; £244.33 realised, carried); last-minute 15% within 28 days: keep and record, or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 42): St John's Wood 6-9 Nov paid 0.639x PriceLabs: send the price breakdown",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 24 Dec (row 21): check only: Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan (0.854, -£195.51); P06 27 Dec-4 Jan; EW19 22 Dec; £1,637.68 beyond the public cards (partly estimates, inside a-airbnb-rules)",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 37): long stay 10% from 5 nights live; keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 33, stage 1 (row 13): DSO 13-16 Feb -2% -> +10% (£1,602 -> £1,798, +£196); comp-central 12-16 Feb card £416.75 = P0 / -30% kept (n 2), P20 / -3% wider (n 5); market SJW 14 Feb +10.8 vs STLY, P05 £8.6 under F. Expected £196 x 0.900 x 0.467 = £82",
   "gbp": 82
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 35): P06 4.36 (14) vs comp median 4.675 (36); q -0.126",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 26): confirm Camden is not handed back and record it; gates the P11 February raise (row 17)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 32): payout on the cancelled 9-14 Dec stay and Standard terms NOT CHECKED (£863.61 at stake); your call on stricter terms inside 14 days",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 30): Booking.com 9-14 Dec stay, £502.80 for 5 n: open the reservation for 12-13 Dec price and any modification charge (about £345-£521 at stake, estimate)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 31): Airbnb 28 Nov-1 Dec reduced after check-out; check Earnings > Transaction history (£260.30 at stake, not verified)",
   "gbp": 260.3
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 42): Shepherd's Bush 12-16 Oct commission 26.3%: re-test",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 38): long stay 10% on 5+ nights on both twins: keep and record, or 0% (about £87 per 5-night stay)",
   "gbp": null
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 24 Dec (fourth day on 3090701) (row 14): Airbnb Monthly still 25% on both P13 listings: 3-31 Jan -£239.35 (3064856) / -£242.10 (3090701) vs policy 20%; one flat, about £240 per 28-night stay, none on the books. Set both to 20%; ask who changed 3090701",
   "gbp": 239.35
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 35): 3090701 4.46 (13), 3064856 4.21 (14) vs comp median 4.75 (16); read and answer",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 42): delivery date (or cancelled) not given; update policy",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 36 (row 24): Airbnb capacity 6 vs policy max 4 guests: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 34): live 3-7 Jan min 2, 15-27 Jan min 3, 28-30 Jan min 2, 7-21 Feb min 4 (16 open nights at min 4 inside two months; half term 15-18 Feb not offered, comp median £281); 7 and 30 Jan unsellable arrivals: state the rule",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 24 Dec (row 19): SEG Booking Recency still ON (latest booking 10 Dec; starts about 25 Dec, inference; no recency line in the 23 Dec 21:04Z reason) -> off now; SEG min-stay profile (14 open nights at min 4 inside 2 months) needs your rule; about £275 of unlogged engine cuts on open nights at the 08:00Z wave (P05 -£144, P11 -£87, P04 -£44); recency off and OBA Market Driven on the listed flats; reason pulls on P11 22 Jan, P05 29 Dec, P04 7 Jan",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 37 (row 8): strict rule 15/19 on recorded data (23 Dec 14/19); fails SEG 26h25m, EW13 26h24m, P20 26h22m, P06 26h17m are upper bounds. 21:02-21:05Z wave = Reyhan's saves (13-66 s after each); 08:00:10-08:18:30Z wave had no save at any level, 13h20m-13h26m after the 22 Dec evening wave in the same order (queued job, inference). Ask PriceLabs support for the trigger; state the rule; check whether the morning-wave listings were re-pushed before 08:00-08:18Z today",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Reversed by Reyhan 23 Dec 21:03Z (row 6): NYE 29 Dec-2 Jan £3,043 -> £2,821 (608 / 599 / 579 / 525 / 510); one call: 31 Dec 0% -> +5% (about 608), 1 Jan -8% -> -3% (about 554), hold 29-30 Dec and 2 Jan -> about £2,879 (estimate), inside the 3-BR P75 (637 / 636 / 610 / 559 / 519) on all five nights; comp-central's £2,974 is above P75 on 29 Dec, 1 and 2 Jan. Recency off today; offer separate, not stacked (offer alone 0.18 x £2,821 x 0.833 = £423, alternative). Expected £58 x 0.720 x 0.833 = £35",
   "gbp": 35
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 27): NOT CHECKED (WAF 07:02:06Z): Scott Ellis Booking.com bookability and rate-plan restrictions",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 24 Dec (row 27): NOT CHECKED (Booking.com WAF 07:02:06Z); test 29 Dec-2 Jan, 2 adults, expected Standard £700 / £689 / £666 / £604; else read Room 1770470801 rate-plan restrictions",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 12 (row 27): every Scott Ellis Airbnb card = 0.720 x Smoobu + £165 per stay vs £150 cleaning elsewhere: find the extra £15",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "",
   "priority": "medium",
   "title": "Unchanged 24 Dec (row 42): connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04 P05 P06 P12 P13 P20",
   "title": "Hidden Airbnb layers day 56: 0.765 on all-inside-28-day stays, 0.900 at lead 29+ (P05, P06, P13 x2, P20), per-night 15% confirmed (P04 1657 20-23 Jan 0.811; P05 21-24 Jan 0.854 with no line; P04 19-22 Jan now 0.765); NEW: lead 0 cards 0.850 with no hidden 0.9 (P06 24-26 Dec, P12 24-27 Dec); ledger unchanged £5,992.86 / £8,591.72; 11 of 12 post-21 Oct Airbnb bookings below policy",
   "evidence": "live airbnb.co.uk p04x_*, p04t*_*, p05_*, p06w_*, p12_*, p13n_*, p20_* 2026-12-24T06:59:03Z-07:00:30Z; Smoobu rates 06:57:07Z; channel_checks.csv"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced 1455 is on sale over booked 2-3 Jan: returned in stay-specific searches (2 and 4 guests) at 2-5 Jan £599.41, 2-4 Jan £451.77, 3-5 Jan £419.64 while Smoobu 3562176 is booked 24 Dec-3 Jan; also duplicates Barking on open dates (4-7 Jan £561.16 vs 1657 £464.05) and accepts 2-night stays; checkout step not run (widget client-side); day 55",
   "evidence": "live airbnb.co.uk p04t4_*/p04t2_* 2026-12-24T06:59:48Z-07:00:18Z; airbnb.co.uk/rooms/1455876748739910219 07:00:46Z/07:00:49Z; Smoobu rates 06:57:07Z"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "Handback day 21: still on sale and now hand-cut by Reyhan: 23-25 Dec -5% (10:38:41Z) then -12% min 3 (21:01:39Z), 26-27 Dec -3% min 2 (21:01:50Z), copied to Vrbo copy; 25 Dec 266->232, 26 Dec 281->276, 27 Dec 290->286 (min 2 one-night run); 51 open nights £10,618 (25-27 Dec £794; 6 Jan-22 Feb £9,824); confirm or revert: P12 continues (update policy.handbacks.P12) or close",
   "evidence": "get_user_logs; prices.csv; raw/prices_2699998.json 23 vs 24 Dec"
  },
  {
   "agent": "occupancy",
   "severity": "critical",
   "ref": "P06",
   "title": "Smoobu Blocked-channel record on 3288517 now starts 31 Jan 2027 (was 4 Jan), modifiedAt 23 Dec 16:33:57 (Smoobu); 4-30 Jan open (27 n, £7,738 list); 30 nights unconfirmed under intentional_blocks; next 30 8/30 = 26.7%; new unsellable arrivals 29-30 Jan; author NOT CHECKED",
   "evidence": "Smoobu blocked-channel record; occupancy P06 table"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 bookable 2-4 / 2-5 / 3-5 Jan at £452 / £600 / £420 in wide and 0.15 km searches (06:58:05-06:58:59Z), same totals as 22 and 23 Dec, over Smoobu-booked 2-3 Jan (day 55)",
   "evidence": "Airbnb searches; Smoobu 3562176"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "3588993",
   "title": "Scott Ellis Airbnb Special offer 20% still on (day 33) and Reyhan's 23 Dec 21:03Z DSOs (29-30 Dec -5%, 31 Dec +10% -> no %, 1-2 Jan -8%) cut Smoobu 29 Dec-3 Jan £3,043 -> £2,821; Airbnb card £2,031.12 (0.720), -£789.88 vs Smoobu and £159.84 below yesterday's card; offer and DSO cuts now stacked; no Scott Ellis Airbnb booking for 25 days; Corentin to confirm or revert",
   "evidence": "live airbnb.co.uk se4_* 2026-12-24T06:58:29Z-06:58:40Z; Smoobu rates 06:57:07Z; PriceLabs get_user_logs 23 Dec 10:40Z-21:03Z; data/snapshots/2026-12-24/channel_checks.csv"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW long stays 0.68 unchanged (-£750.24 exact / -£1,183.20 estimate), both arrivals now within 11 days; short EW cards still 0.720 (lead 3-10) / 0.800 (lead 0) with no last-minute line; EW13 3-4 Jan card £138.96, £11.04 under the £150 floor",
   "evidence": "live airbnb.co.uk ew2_* 2026-12-24T06:58:43Z-06:59:00Z; Smoobu reservations and rates 06:57:07Z"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Airbnb Monthly discount still 25% on both P13 listings: 3-31 Jan -£1,196.75 (3064856) / -£1,210.50 (3090701) = -£239.35 / -£242.10 vs policy 20% (one flat, about £240 per 28-night stay)",
   "evidence": "live airbnb.co.uk p13n_01-03_01-31 2026-12-24T06:59:20Z; Smoobu rates 06:57:07Z"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "3588993",
   "title": "SEG NYE moved opposite to the revert (Reyhan 21:03:14-21:03:32Z): 29 Dec -5% min 4, 30 Dec -5% min 3, 31 Dec +10%->0%, 1-2 Jan -5%->-8%; 29 Dec-2 Jan £3,043 -> £2,821 (-£222; about £338 under the ~£3,159 revert, estimate); Booking Recency still ON default (latest booked_date 10 Dec, starts about 25 Dec, inference); confirm or revert",
   "evidence": "get_user_logs; get_listing_date_overrides 3588993; get_customizations 3588993; raw/prices_3588993.json"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "3593000",
   "title": "EW13: cut instead of min-stay fix: 23 Dec -15%, 24-26 Dec -8% min 3, 27-28 Dec -2% min 2 (Reyhan 15:29Z / 21:04Z); 24 Dec £200 open unsold (was £220); 24-28 Dec run £1,181 -> £1,121; 28 Dec min 2 one-night run £279 unsellable; 23 Dec unsold at 21:05Z refresh (occupancy_next_7 1/7 = 29 Dec check-in, inference); confirm or revert",
   "evidence": "get_user_logs; get_listing_date_overrides 3593000; get_listing_prices 3593000"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P20",
   "title": "Reyhan 21:02:46-52Z: 3-7 Jan -5%->-10% min 2 (£1,151 -> £1,056, -£95; proposal 0% £1,211), 15-27 Jan -5%->-8% min 3 (16-27 Jan £2,712 -> £2,635, -£77); 24 Jan £195 vs £180 floor (1.08x); confirm or revert",
   "evidence": "get_user_logs; raw/prices_3547481.json 23 vs 24 Dec"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P06",
   "title": "Reyhan 24-25 Dec -5% (15:28:05Z) then -10% min 2 (21:02:27Z): 25 Dec 361->320; numbers only (intentional block, reopening unconfirmed); confirm or revert",
   "evidence": "get_user_logs; raw/prices_3288517.json"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Push waves: 21:02:10-21:05:28Z = person (each push 13-66 s after a Reyhan DSO save on that listing); 08:00:10-08:18:30Z = no save at any level (first log 10:38:41Z), 13h20m-13h26m after the 22 Dec evening wave in the same order (queued job, inference; Sync Now unloggable); nightly only P02 24 Dec 00:13:11Z (24h01m), P03 05:56:21Z (23h20m). Rule 15/19 on recorded data: SEG 26h25m, EW13 26h24m, P20 26h22m, P06 26h17m (upper bounds); morning-wave listings 22h36m-22h55m old at 06:55Z, breach at 08:00-08:18Z unless repeated. 25 log entries from three different IP addresses on one login, alternating within seconds",
   "evidence": "raw/listing_data.json 23 vs 24 Dec; get_user_logs listing/group/account"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "EW13 P11 SEG P05 P04 P13 P20",
   "title": "None of yesterday's proposals applied: EW13 min 2 / 28 Dec min 1 not set (cut instead); P11 30-31 Jan still min 3 (£214/£174); SEG revert reversed; SEG recency still on; a-reyhan-2112 EW13 Feb -3% live; a-reyhan-2012 not reverted (P05 4 Jan £404, P04 1-22 Feb min 4); a-discount-cut: no cut removed, new cuts on P20/P12/P06; t-feb-compression-2312 not applied; t-p13-monthly25-0512 not visible in PL",
   "evidence": "get_user_logs; get_listing_date_overrides; prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P05 P11 P04 P13 SEG",
   "title": "Unlogged engine moves at the 08:00Z wave: P05 -£144 (29 Dec blocker 2,181->2,116; 22 Jan +38); P11 -£87 (25 Dec 227->215, 22 Jan 203->179, 3-6 Jan -£39); P04 -£44 (7 Jan 117->140, 21 Feb 182->152); P13 3064856 -£37 / 3090701 +£95 (7 Jan 171 vs 193); SEG 24 Jan-21 Feb -£5 to -£15/night; lead-time pattern at ~14 / ~29 days (inference)",
   "evidence": "raw/prices_*.json 2026-12-23 vs 2026-12-24"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "No booking or cancellation since 23 Dec (second day); next 30 handback-aware 73/209 = 34.9% (£19,714.35) from 40.8%: window roll (5 booked nights, £1,386.86, left) plus P06 inventory (18 nights in next 30); 38.4% on the old P06 block; no booking lost",
   "evidence": "reservations.csv 23 -> 24 Dec no new row; 78 - 5 = 73; 191 - 7 + 7 + 18 = 209; £21,101.21 - £1,386.86 = £19,714.35"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "3588993",
   "title": "SEG NYE after Reyhan's cuts: 29 Dec-3 Jan P14 / -35% vs 3-bed band (n 7), kept n 0; reason breakdown shows no Booking Recency line yet; engine without DSOs 640 / 630 / 579 / 570 / 555 = £2,974; recommend(0.86, 0.62) raise +10%, capped by 0 reviews",
   "evidence": "get_listing_prices 3588993 with reason (refresh 23 Dec 21:04:05Z); Airbnb own cards"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "3588993",
   "title": "SEG 24 Jan-16 Feb at P0 kept on every stay (24-28 Jan -36%, 29 Jan-2 Feb -26%, 12-16 Feb -27%, half term -32%); 18 of 24 nights under the 3-bed P50; recommend(0.45, 0.25) raise +10%",
   "evidence": "Airbnb own cards vs kept comps; market.csv 24 Dec"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P06",
   "title": "P06 4-7 Jan own Airbnb card £783 total (£261 / n) = P50 / +4% kept (n 4), P43 / -8% wider (n 61): the reopened nights are on sale",
   "evidence": "Airbnb search 4-7 Jan, comp-central party"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 January 4-18 Jan 11 of 15 nights strictly under P25 (median £122 vs P50 £156); stays P25-P33 / -21.0% to -31.2% vs comps; recommend 30 d +10% / 60 d +5%; 16-20 Feb -22.5% vs band; no P04 save since 20 Dec 11:22:09Z",
   "evidence": "get_listing_neighborhood_market; Airbnb comp cards; PriceLabs log"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P12",
   "title": "P12 bookable on 14 of 19 Airbnb stays; Christmas now inside the band after Reyhan's cuts (24-27 Dec £247 in £224-263); strikethroughs unreliable (flipped on four cards with totals unchanged), so the strikethrough step is withdrawn",
   "evidence": "Airbnb listing 1414703602412646285 cards; band n 6-7"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "P20 after Reyhan's cuts: 3-6 Jan P27 / -22.0%, 8.2% under the x0.85 line; 16-19 Jan P22 / -20.9%, 6.9% under; same-id comps flat (-0.7% / 0%): revert both DSOs to 0%",
   "evidence": "Airbnb 4-adult cards; comp sets"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "P13 15-18 Jan at P0 / -23.8% for an eighth day (10.3% under the line); 10-13 Jan P25 / -17.9%; 3-7 Jan P33-P83 (hold); recommend fix-listing only because the 60-day lead sits exactly on the -5.0 point line (18% vs 23%)",
   "evidence": "Airbnb cards; pl_kpis rounded"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "3588993",
   "title": "NW8 31 Dec 71.5% vs 54.5 (+3.5 vs STLY) and 1 / 2 Jan +7.7 / +5.1: SEG 31 Dec +5%, 1 Jan -3%, capped at the 3-BR P75 (637 / 636 / 610 / 559 / 519); SEG 31 Dec premium over F halved (+£84.4 vs +£171.3) after Reyhan's edit",
   "evidence": "get_listing_neighborhood_market 3-BR NW8; market.csv 24 Dec"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "EW13",
   "title": "EW13 23 Dec lapsed unsold; 24-26 Dec cut -5% (15:29Z) then -8% (21:04Z) with min 3 kept, so 2-night Christmas stays still not offered (24-26 Dec not returned; 24-27 Dec card £492.00, 0.800); ask was min 3 -> 2 with no cut; Corentin to confirm or revert",
   "evidence": "PriceLabs get_user_logs 3593000 23 Dec; Smoobu rates and reservations 2026-12-24T06:57:07Z; live airbnb ew2_12-24_* 06:58:43Z-06:58:49Z"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P06",
   "title": "P06 Smoobu Blocked-channel record start moved 4 Jan -> 31 Jan (modified 23 Dec 16:33:57 Smoobu clock): 4-30 Jan open and live on Airbnb (4-7 Jan card £593.64, 0.765); 24 Dec min 3 -> 2 and 24-25 Dec -10% DSO; policy block, numbers only, confirm under a-p06-reopen-0912",
   "evidence": "Smoobu reservations modifiedFrom 23 Dec 2026-12-24T06:57:07Z; Smoobu rates; live airbnb p06w_* 07:00:24Z-07:00:30Z; PriceLabs get_user_logs 3288517"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Airbnb bookings made 10-23 Dec vs 26 Nov-9 Dec: mapped 3 / 18 n / £2,256.38 (£125.35/n) vs 9 / 44 / £9,001.10 (£204.57/n), -38.7% per night; Scott Ellis 0 vs 1; EW 3 / 90 / £127.05 vs 4 / 26 / £157.78; no booking on any channel since 21 Dec 13:03",
   "evidence": "Smoobu all reservations 2026-12-24T06:57:07Z; data/snapshots/2026-12-24/reservations.csv"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P20 P05",
   "title": "rate_leak_next_30 moves are not gains: P20 -30.8% -> -30.4% and P05 -9.3% -> -10.4% from window roll and PriceLabs lowering booked nights (159 of 204 booked nights changed booked_price overnight); no booking behind any line",
   "evidence": "reports/2026-12-24/kpi_pack.json vs reports/2026-12-23/kpi_pack.json; data/snapshots/2026-12-23 and 2026-12-24 prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P06",
   "title": "P06 4-30 Jan (27 nights) status Blocked -> blank with occupancy 1, still unavailable; no Smoobu reservation in those dates; PriceLabs now counts them as occupied; Smoobu block type change NOT CHECKED",
   "evidence": "raw/prices_3288517.json 23 vs 24 Dec; reservations.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Sync: 0 open nights over £2 on P12, P11, P13 3064856, P05, P14, P06, P20, P04; both waves reached Smoobu (P11 25 Dec £215/£215; P20 3 Jan £230/£230); unverifiable on 3090701 (51), SEG (35), EW13 (20), EW19 (3), P03",
   "evidence": "prices.csv; kpi_pack sync_issues"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P11 P04 P13 P20",
   "title": "Average open price 25 Dec-23 Jan vs 23 Dec bedroom P50: P11 £161.50 vs £289 -44.1%, P04 £125.95 vs £172 -26.8%, P13 £167.71 vs £216 -22.4%, P20 £222.62 vs £250 -11.0%; bases EW +70.5%, P12 +45.9%, P20 +32.0% vs P50",
   "evidence": "prices.csv; data/snapshots/2026-12-23/market.csv; listings.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Unsellable arrivals: P11 25 Dec, 30-31 Jan; EW13 28 Dec £279; SEG 2 Jan £510; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; P12 27 Dec; P06 26 Dec. Min 4 inside 2 months: P04 22 (1-22 Feb, vs 3-night rule), P20 16, SEG 14, P05 13, P13 9 each, EW13 4",
   "evidence": "raw/prices_*.json"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P14",
   "title": "60/60 open nights at £565 min (special setup, numbers only); all others 0 at min/max in 60 nights; closest P20 24 Jan £195 vs £180",
   "evidence": "prices.csv; kpi_pack bounds"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P02 P12 P13 P11 _unmatched SEG EW13 EW19 P15-P19 1455",
   "title": "P02 Vrbo push on, last push 24 Feb 2026 (302 days; held medium, P02 blocked on purpose); Vrbo copies push separately (P12 copy receives DSOs copied from parent); three _unmatched Marylebone Vrbo ids absent from PL; SEG/EW13/EW19 not in id_map; P15-P19 no PL listing; 1455 day 55 no PL listing; kpi_pack P12 check fault",
   "evidence": "raw/listing_data.json; data/id_map.json; kpi_pack"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P13",
   "title": "P13 pace flipped +7.9% -> -11.3% (-6 n / -£288.90) because the STLY cut-off moved to 24 Dec 2025 and picked up 1-3 Jan 2026 (3 n, £480.18, booked 24 Dec 2025): not a demand signal",
   "evidence": "occupancy pace table, STLY reservations"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 next 30 17/29 = 58.6% (window roll: booked 23 Dec left, open 22 Jan entered; nothing lost); class Unclassifiable -> Soft; 26 Dec still Blocked",
   "evidence": "Smoobu 24 Dec; kpi_pack P20"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P11",
   "title": "P11 January: recommend = fix-listing on every 3-23 Jan stay (next 30 27% vs market 35%); January part of a-discount-cut withdrawn; February 7-16 Feb P12-P29 kept, raise +5%",
   "evidence": "recommend horizon-matched; Airbnb cards"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P05",
   "title": "P05 January at -8%: 4-7 Jan P0 / -4%, 7-11 P0 / -5%, 8-11 P0 / -3% kept; at 0% every stay inside the +9.6% quality line except 21-25 Jan after the engine's 22 Jan +10%; Valentine 12-16 Feb P0 / -30% kept, +10% supported",
   "evidence": "own Airbnb cards; quality line 4.74 (43) vs 4.50 (17)"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW13",
   "title": "EW13 24-28 Dec own card £206.00 = P50 / +7% kept (n 4), P53 / +4% wider (n 19); recommend(0.14, 0.57) fix-listing on 5 of 6 readings: no further cut; 24-26 Dec min 2 and 28 Dec min 1 are the levers; February P20-P38 kept",
   "evidence": "get_listing_prices 3593000 24-28 Dec; Airbnb cards"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 sixth review 5.0 (6) vs comp median 4.70 (20); Airbnb capacity 6 vs policy 4 (day 36); 26 Dec like-for-like n 0 (20th day)",
   "evidence": "Airbnb listing 1791529331262420081"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P03",
   "title": "P03 now below the 3-BR P25 on 12 of 13 dates: a method change (bedroom-matched daily bands), not a price change; numbers only",
   "evidence": "get_listing_neighborhood_market"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Missed compression £49.1 over 11 unit-nights (£39.1 / 10 without notional EW13 3 Jan); half term £141.1 over 16; not like-for-like with 23 Dec (bedroom-matched bands)",
   "evidence": "market §4"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P04 P05 P13",
   "title": "February compression: Barking 18-20 Feb 28.7 / 28.7 / 27.5% (+22.1 / +21.8 / +20.2 vs STLY; half term + Charli XCX); SJW 17-18 Feb 24.1%; SB 15-16 Feb 17.2 / 14.0% and 20 Feb 12.9 (England v Italy); N1 February -12.0 vs STLY (weakest cell)",
   "evidence": "market §3-§4"
  },
  {
   "agent": "market",
   "severity": "low",
   "ref": "Portfolio",
   "title": "Event corrections: Cisco Live 8-12 Feb; Arsenal v Liverpool Sun 7 Feb 16:30; Arsenal v Fulham 20 Feb 12:30; UNVERIFIED events dropped (P11 17-18 Feb, P20 20 Feb +3%, P11 24 Dec +5% withdrawn)",
   "evidence": "official-domain search summaries, verified 24 Dec"
  }
 ],
 "top5": [
  "Tonight and Christmas: EW13 24-26 Dec min 3 -> 2 and 28 Dec min 1 (keep Reyhan's -8%: recognised); P11 30 Jan min 2 / 31 Jan min 1. Third day asked. EW13 24-28 Dec is £1,121 open and unsold; 23 Dec lapsed even at -15%.",
  "Decide the critical items: P12 day 21 (now priced by hand: -12% / -3%; continues or close); P06's block now ends 31 Jan, 30 nights unconfirmed and PriceLabs is not pricing 4-30 Jan (confirm and fix the PriceLabs calendar, or revert); close 1455 on 2-3 Jan now (day 55; both sections found it bookable); read the Airbnb rules behind 0.765 / 0.900 / 0.850 / 0.68 (day 56); set both P13 Monthly discounts to 20%.",
  "Scott Ellis NYE (arrival in 5 days, no Airbnb booking for 25 days): one call, 31 Dec 0% -> +5% and 1 Jan -8% -> -3% (£2,821 -> about £2,879, inside the 3-BR P75), Booking Recency off today. The 20% offer is your separate call; do not stack.",
  "Reyhan's 23 Dec saves (a-reyhan-2312): confirm or revert P12, SEG, P20 (-10% / -8% -> 0%, +£346 list) and P06; recognise EW13 -8%. Ask who else uses the login (three IP addresses), and ask PriceLabs what triggered the 08:00Z wave.",
  "Undo the PriceLabs discounts the comps reject: P04 January +5% / 0% (+£311 / +£187) and February -2% / +5% on 18-20 Feb; SEG 24 Jan-16 Feb +5% (+£619); P05 January 0% (+£351) and Valentine +10% (+£196); EW13 February 0% (+£102); P11 February +3% (+£101; January withdrawn); P13 10-20 Jan (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed in the 08:00Z wave (08:08:56Z) with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; nightly push 24 Dec 00:13:11Z (24h01m); engine 8 Jan 140 -> 128, 23 Jan 167 -> 153; Vrbo copy last push 24 Feb 2026 (302 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 24 Dec 05:56:21Z (23h20m); now below the 3-BR P25 on 12 of 13 dates: a method change (bedroom-matched bands), not a price change"
  },
  {
   "ref": "P04",
   "change": "No save; engine -£44 (7 Jan 117 -> 140, 21 Feb 182 -> 152); pushed 08:01:27Z (morning wave, no save); 1455 on sale over booked 2-3 Jan, day 55 (channel and comp-east agree); next 30 36.7% (roll); 1-22 Feb min 4 (22 nights)"
  },
  {
   "ref": "P05",
   "change": "Engine -£144 (29 Dec blocker 2,181 -> 2,116; 22 Jan 368 -> 406); next 30 63.3% (roll); next_7 86% = the open 29 Dec entering the window, not a cancellation"
  },
  {
   "ref": "P06",
   "change": "Smoobu block moved 4 Jan -> 31 Jan (23 Dec 16:33:57 Smoobu); 4-30 Jan open and live on Airbnb (4-7 Jan card £593.64); PriceLabs still unavailable / occupancy 1 on those nights; Reyhan 24-25 Dec -10% (25 Dec 361 -> 320); 24 Dec min 3 -> 2; new unsellable 29-30 Jan; class Soft (inventory)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; morning wave 08:08:45Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; morning wave 08:09:38Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; morning wave 08:09:14Z; two comps unpriced (fourth day)"
  },
  {
   "ref": "P10",
   "change": "Handed back; morning wave 08:08:47Z"
  },
  {
   "ref": "P11",
   "change": "Engine -£87 (25 Dec 227 -> 215, 22 Jan 203 -> 179) at the 08:11:04Z push, no save; January raise withdrawn (fix-listing at 27% vs 35%); pace -44.9% (STLY side); one Dec 2025 Airbnb stay aged out (channel mix Booking.com 56.4%)"
  },
  {
   "ref": "P12",
   "change": "Day 21; Reyhan 23-25 Dec -12%, 26-27 Dec -3% (copied to the Vrbo copy); push 21:02:10Z after the save; 51 open nights £10,618; comp-east withdraws the strikethrough step"
  },
  {
   "ref": "P13",
   "change": "No save; engine 3064856 -£37 / 3090701 +£95 (7 Jan 171 vs 193); pace flip +7.9% -> -11.3% is the STLY cut-off; `recommend` fix-listing (boundary); Monthly 25% on both (fourth day on 3090701); next 30 33.3%"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 at £565; 23 Dec lapsed; 21 Feb min 5 -> 4"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); comp 1528442618668335413 unpriced 8 of 8"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £161-£222"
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
   "change": "Reyhan 3-7 Jan -10%, 15-27 Jan -8% (21:02:46-52Z): 3-7 Jan £1,151 -> £1,056, 16-27 Jan £2,712 -> £2,635; sixth review 5.0 (6); 26 Dec still Blocked; capacity 6 day 36; next 30 58.6% (roll), class Soft"
  },
  {
   "ref": "Scott Ellis",
   "change": "Reyhan NYE cuts: £3,043 -> £2,821; 30 Dec min 4 -> 3; offer still on (day 33); recency on, no recency line yet; engine February -£5 to -£15 a night; no Airbnb booking for 25 days"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "23 Dec lapsed unsold (after -15%); tonight £200 min 3 unsold; 24-26 Dec -8% min 3, 27-28 Dec -2% min 2; February -3% still live; 3-4 Jan card £138.96 < floor; next 30 80.0%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "30 Dec 326 -> 316 (min 1); next 30 96.7%"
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
   "base": "200 (your 220) / 200",
   "recommendation": "Confirm 200 and record, or revert to 220. The levers are the DSOs and the OBA (rows 11, 19)",
   "reason": "next 30 36.7% vs 21%; +14.9% vs 2-BR P50 £174; open average £125.95, -26.8% vs P50; January P25-P43 vs comps; `recommend` +10% / +5%"
  },
  {
   "ref": "P05",
   "base": "580 / 546",
   "recommendation": "Hold 580 and record it. The rec 546 cut is not supported: at -8% the comps sit P0 / -3% to -5% and every 0% stay but 21-25 Jan is inside the +9.6% line. The lever is Reyhan's -8% (row 12)",
   "reason": "next 30 63.3% vs 40%; q +0.096; +2.1% vs 4-BR P50 £568; no stay made at 580 yet"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed (30 nights); q -0.126; -15.4% vs P50 £422"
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
   "recommendation": "Hold 286; the rec 277 cut is not supported (a base cut is a price move the tool does not ask for: fix-listing = 0)",
   "reason": "26.7% vs 35% (next 60 23.3% vs 27%); -1.0% vs P50 £289; open average £161.50, -44.1% vs P50; January `recommend` fix-listing"
  },
  {
   "ref": "P12",
   "base": "299 / 290",
   "recommendation": "Hold; handback decision first",
   "reason": "+45.1% vs 2-BR P50 £206; continuing 30.0% vs 34%"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (3064856), 254 (3090701)",
   "recommendation": "Keep 270 and record it (fourteenth day). 250 not supported",
   "reason": "33.3% vs 32%; +25.0% vs P50 £216; open average £167.71 / £172.62, -22.4% / -20.1% vs P50; January P0-P83"
  },
  {
   "ref": "P14",
   "base": "565 / 524",
   "recommendation": "Numbers only",
   "reason": "0% vs 29%; 60 of 60 at £565"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 331",
   "recommendation": "Conflict: confirm 350 or record 330. The January lever is the DSOs (row 10)",
   "reason": "58.6% vs 28%; +31.0% vs P50 £252; open average £222.62, -11.0% vs P50 (after Reyhan's cuts); January P22-P67"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+15.4% vs 3-BR P50 £390; next 30 83.3% vs 36%; late January / February cards P0 kept (0.720 layer)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 292",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs 1-BR P50 £173; next 30 80.0%; 0 reviews; open average £222.80 (+28.8%)"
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
