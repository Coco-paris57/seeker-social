## PriceLabs audit (D = 2026-12-26)

**Sources**
- Snapshot `data/snapshots/2026-12-26/`: `prices.csv` and `raw/prices_<id>.json` (27 Dec-24 Feb; **26 Dec, tonight, is not in the files**), `listings.csv`, `reservations.csv`, `raw/listing_data.json` (23 listings). Day-on-day comparison is against `data/snapshots/2026-12-25/raw/` on the overlap 27 Dec-23 Feb.
- Market: `data/snapshots/2026-12-25/market.csv` (**carried**; there is no 26 Dec file and `kpi_pack.missing.market` = "empty"). `market_percentiles` is null on every ref in `reports/2026-12-26/kpi_pack.json`.
- **Live PriceLabs reads today, all read-only, one per message:** `get_user_logs` listing / group / account (from 25 Dec); `get_listing_prices` P06 4-30 Jan; DSOs P06, P20, P11, P12, EW13, SEG; customizations SEG and P06; price reason P05 4 Jan; `get_listing_data` last (wave check). No write, sync, refresh or nudge tool was called.

### Activity log since 25 Dec 07:00Z: 15 listing entries, all on Reyhan's login; 0 group, 0 account
- 14 entries on 25 Dec 12:25:30-12:27:55Z came from **one IP address**; the P14 minimum-price change at 21:17:40Z came from **a different IP address**. So: **two different IP addresses on one login** in the day. No base, max or sync change (`listings.csv` 25 vs 26 Dec differs only in P14 min, the push times and P04 recommended base 200 -> 199).

| Time (25 Dec, Z) | Listing | Dates | Saved (live DSO confirms) | Before |
|---|---|---|---|---|
| 12:25:30 | P12 2699998 + Vrbo copy `_386e…` | 25-27 Dec | -10%, min 2 | 24-25 Dec -20% min 3 (24 Dec 14:57:30Z); 27 Dec £281 -> **£262** |
| 12:25:38 | P12 + Vrbo copy | 10-14 Jan | **-10%**, min 2 | -5% (9 Dec). £922 -> **£881** (-£41) |
| 12:26:01 | P11 3064196 + Vrbo copy `_7fd3…` | 25 Dec | **+15%, min 1** | -2% min 2 (24 Dec) |
| 12:26:14 | P11 + Vrbo copy | 3-7 Jan | **-10%**, min 2 | -8% (24 Dec). £747 -> **£731** (-£16) |
| 12:26:21 | P11 + Vrbo copy | 8-9 Jan | **-10%**, min 3 | -5% (carried in yesterday's M7). £327 -> **£318** |
| 12:26:27 | P11 + Vrbo copy | 10-14 Jan | **-10%**, min 2 | -5%. £744 -> **£708** (-£36) |
| 12:27:04 | P06 3288517 | 25-26 Dec | -10%, min 2 | 24-25 Dec -18% (24 Dec 14:58:54Z); 26 Dec had no DSO % |
| 12:27:55 | EW13 3593000 | 25-29 Dec | -10%, **min 2** | 24-26 Dec -12% min 3; 28 Dec -2% min 2. 27-28 Dec £538 -> **£493** (-£45) |
| 21:17:40 | P14 3267077 | all dates | **Minimum price 565 -> 536** | 565 (a-reyhan-2011 carried "P14 565 / 565") |

- **Who changed P14 565 -> 536:** Reyhan's login, 25 Dec 21:17:40Z, web, from the second IP address. PriceLabs refreshed P14 4 s later (21:17:44Z).
- **Net effect of 25 Dec saves on open nights:** P11 3-14 Jan £1,818 -> £1,757 (-£61); P12 10-14 Jan -£41, 27 Dec -£19; EW13 27-28 Dec -£45; P14 -£29 a night on 60 open nights in PriceLabs (not in Smoobu, see C2).

### The push waves (`listing_data` 25 vs 26 Dec, plus the logs)
**(a) 25 Dec 07:31:28-07:34:02Z (+ P20 08:02:15Z, SEG 08:17:41Z, Vrbo P13 10:29:34Z): automatic. No save at any level** (first log entry 12:25:30Z).
- P13 x2, P05, P14, P07, P10, P01, P09 were pushed **24h07m40s-24h07m55s after their 24 Dec push**, in the same order as 24 Dec. P20 at 23h51m23s. SEG at 17h16m48s after its 24 Dec 15:00:53Z save push. Vrbo P13 copy at 27h04m15s (refresh 10:23:03Z).
- **EW19, P04 and P08 were not in the 25 Dec wave** (they led the 24 Dec wave). Their next push was **26 Dec 06:44:22Z / 06:45:20Z / 06:51:39Z: 47h27m55s / 47h27m29s / 47h25m07s after 24 Dec** (upper bounds; `last_date_pushed` keeps only the latest).
- Our 25 Dec reads ended 07:04:17Z (yesterday's section), 27 min before this wave.

**(b) 25 Dec 12:26:01-12:28:17Z: a person (Reyhan's saves), not the P06 booking.** Each push followed the last save on that listing:

| Listing | Last save | Push | Gap |
|---|---|---|---|
| P12 | 12:25:38 | 12:26:01 | 23 s |
| P12 Vrbo copy | 12:25:38 | 12:26:25 | 47 s |
| P11 | 12:26:27 | 12:26:48 | 21 s |
| P11 Vrbo copy | 12:26:27 | 12:27:13 | 46 s |
| P06 | 12:27:04 | 12:27:26 | 22 s |
| EW13 | 12:27:55 | 12:28:17 | 22 s |

- The P06 refresh at 12:27:25Z did **not** pick up the 13-21 Jan Booking.com booking (still open today), so the booking either reached Smoobu after 12:27Z or PriceLabs has not ingested it (inference; Smoobu creation time NOT CHECKED, `booked_on` is a date only).

**(c) Nightly / other: automatic, except P14.**
- **P14 21:17:44Z: a refresh caused by Reyhan's min-price save (4 s later), but NOT a push**: `last_date_pushed` is still 25 Dec 07:33:00Z (`listings.csv`, `raw/listing_data.json`).
- P02 26 Dec 00:11:44Z (23h59m49s after its previous push); P03 Channex 05:29:02Z (23h35m14s); EW19 06:44:22Z, P04 06:45:20Z, P08 06:51:39Z: no save. These three ran 10 min before our 06:54Z snapshot pulls. Whether any read of ours preceded them: NOT CHECKED (I have no timestamps for other agents' calls today).
- Price reason P05 4 Jan (my read, about 07:00Z) shows **P05 `last_refreshed_at` 26 Dec 06:59:29Z**, with price 351 but last pushed 376: P05 was refreshed this morning without (yet) a push. See the wave check at the end.

### Refresh rule (t-pl-push-1811, day 39)
- **Age at 07:00Z today:** all 19 non-Vrbo listings under 24 h. Oldest: P13 3064856 23h28m32s, P13 3090701 23h28m30s, P05 23h27m59s, P14 23h27m00s, P07 / P10 / P01 / P09 23h25m58s-23h26m30s. They were re-pushed at 06:58:57-07:01:27Z today (wave check), 23h27m24s-23h27m32s later.
- **Interval since the previous push (24 -> 25/26 Dec):** **8 of 19 pass** (P02, P03, P06, P11, P12, P20, SEG, EW13; 24 Dec: 18/19). Fails: P13 x2, P05, P14, P07, P10, P01, P09 by 7m40s-7m55s (24h07m+); **EW19, P04, P08 at about 47h26m (upper bound)**. Vrbo P13 copy 27h04m.
- The wave start drifts: 23 Dec ~08:00Z, 24 Dec 07:16Z, 25 Dec 07:31Z. A fixed "by 07:00Z" rule is failed by every wave listing on days the job runs after 07:00Z.
- **Check:** PriceLabs > Account > Sync settings; ask PriceLabs support what schedules the morning job and why EW19 / P04 / P08 skipped 25 Dec. Corentin to state the rule.

---

### CRITICAL

**C1. P06: the 13-21 Jan Booking.com booking is not in PriceLabs, and the paid rate is 0.642 of the PriceLabs / Smoobu price.** Numbers only (`intentional_blocks`; a-p06-reopen-0912).
- `reservations.csv`: P06 Booking.com 13-21 Jan, 8 n, room £1,030.88 = **£128.86 / n**, commission £208.78, booked 25 Dec, confirmed.
- **PriceLabs live (my read today, `last_refreshed_at` 25 Dec 12:27:25Z): 13-20 Jan still open at £200 / £200 / £200 / £206 / £200 / £200 / £200 / £200 = £1,606**, Smoobu the same (`prices.csv`). The same nights were £1,606 in the 25 Dec file, so this is the price on the day it was booked.
- **Paid vs price:** £1,030.88 / £1,606 = **0.642 of Smoobu**; vs Booking.com Standard at Smoobu x 1.15 (£1,846.90, estimate) = **0.558**. Policy weekly 15% would give £1,365.10 (Smoobu basis), so **£334.22 beyond the stay discount**. Booking.com promotions stack (policy): this is their size, not unexplained; keep them. It is **£71.14 / n under the £200 PriceLabs floor**.
- Commission £208.78 = 20.3% of room (cleaning blank in the file). Above 15%: Visibility Booster on these dates? Ask (policy).
- **4-30 Jan now:** 27 PriceLabs-open nights £5,621 (25 Dec: £5,642); **12 at the £200 min** (7, 10-15, 17-21 Jan). Net of the booking: 19 open nights **£4,015**, **5 at the min (7, 10, 11, 12, 21 Jan) = 26.3%** (`kpi_pack` `at_min_share` 0.263). All under the 2-BR P50 £421.
- **Why the floor binds:** customizations today: **Occupancy Based Adjustment "Aggressive"** (0-15 days out: -20% at 30-40% occupancy; 16-30 days: -15% at 30%) and **Booking Recency ON, default** (5% after 15 days without a booking up to 15% at 45 days). Once the booking is ingested, occupancy rises and recency resets, so these cuts should shrink (inference).
- **Min stay vs the booking (PriceLabs does not know it):** 10 Jan min 4, 11-12 Jan min 3 are unsellable arrivals before the 13 Jan check-in; 29-30 Jan min 4 on a 2-night run before the 31 Jan block (£246 / £247).
- **Also:** 26 Dec (tonight) DSO -10% min 2 (12:27:04Z) on a one-night run before the 27 Dec check-in: **cannot be booked**.
- **Check:** PriceLabs P06 > Sync Now is a write (not done): ask Corentin / Reyhan to confirm the booking shows on the P06 calendar and that 13-20 Jan is closed on Airbnb / Vrbo (Smoobu GET NOT CHECKED here). Decide a-p06-reopen-0912 (A) keep open and record the floor, OBA and recency, or (B) revert.
- Sources: `reservations.csv`; `get_listing_prices` 3288517 4-30 Jan; `get_listing_date_overrides` 3288517; `get_customizations` 3288517; `prices.csv`; `kpi_pack` P06.

**C2. P14: Smoobu did not receive the new minimum. 60 open nights 27 Dec-24 Feb: PriceLabs £536, Smoobu £565 (+£29 a night, £1,740 in total).** Special setup: numbers only.
- `kpi_pack` P14 `sync_issues`: 60 dates, gap £29.00 each; `prices.csv` the same.
- PriceLabs refreshed at 21:17:44Z after the min change, but **`last_date_pushed` stayed 25 Dec 07:33:00Z**: no push recorded since the change.
- Likely causes (none picked): push failure; PriceLabs does not push on that refresh; a manual Smoobu rate or Smoobu minimum holding 565 (not evidenced). The next push should carry £536 (see wave check).
- **Confirm or record:** the min change 565 -> 536 is Reyhan's, on a special setup (still above the policy's £500). Whether Corentin wants 536: confirm or revert.
- **Check:** PriceLabs P14 > Sync status / last push; Smoobu P14 rates 27 Dec.
- Sources: `get_user_logs`; `listings.csv`; `raw/listing_data.json`; `prices.csv`; `kpi_pack`.

**C3. Refresh rule: EW19, P04 and P08 went about 47h26m without a recorded push (24 Dec 07:16-07:26Z -> 26 Dec 06:44-06:51Z).** 
- Effect: the P04 15-18 Jan booking (made 24 Dec) reached PriceLabs only at **26 Dec 06:45:19Z** (H5).
- 8 of 19 listings pass the interval rule today (24 Dec: 18/19). See the refresh-rule block. Upper bounds.
- **Check:** PriceLabs support: why the 25 Dec job skipped these three.

### HIGH

**H1. P11 Camden: cut again by Reyhan on 25 Dec, now -10% on 3-14 Jan.** Confirm or revert. Refs: a-discount-cut, a-reyhan-2312 (asked 3-7 Jan back to -5%).
- 3-7 Jan -8% -> **-10%** (£747 -> £731); 8-9 Jan -5% -> **-10% min 3** (£327 -> £318); 10-14 Jan -5% -> **-10% min 2** (£744 -> £708). 12 nights **£1,818 -> £1,757 (-£61)**. Copied to the Vrbo copy.
- 25 Dec +15% min 1 (12:26:01Z): this is the t-gapfill-2012 min 1 plus a raise. Not sold per `reservations.csv` (no new P11 booking).
- Still unchanged: **30-31 Jan -2% min 3** on a 2-night run before the 1 Feb check-in (£214 / £174), unsellable.
- Closest to the floor: 11 Jan £135 vs £120 (1.12x).
- **Check:** 3064196 > DSOs 3-14 Jan and 30-31 Jan.

**H2. P12 Mile End, handback day 23: two new -10% saves.** Confirm or revert. Refs: a-p12-handback-0412, a-p12-hold (asked 6-9 Jan 0% and 10-14 Jan 0%).
- 25-27 Dec -10% min 2 (was 24-25 Dec -20% min 3): tonight's 25 Dec night moved from -20% back to -10%; **27 Dec £281 -> £262**, a one-night run before the 28 Dec check-in with min 2: **cannot be booked**.
- **10-14 Jan -5% -> -10% min 2: £922 -> £881 (-£41)** (177 / 175 / 175 / 177 / 177).
- 2-9 Jan -10% (24 Dec) still live: open 6-9 Jan £800 (engine +£21 vs £779).
- Open: 51 nights 27 Dec-24 Feb. `kpi_pack` P12 still says "no PriceLabs prices" (a-tidy). Smoobu = PriceLabs on all 51.
- Did 25 or 26 Dec sell? `reservations.csv` has no new P12 booking; `occupancy_next_7` 43% -> 57% is the window roll (25-31 Dec, 28-31 booked = 4/7). PriceLabs last refreshed P12 at 12:26:01Z on 25 Dec.
- **Check:** 2699998 > DSOs 26-27 Dec, 2-9 Jan, 10-14 Jan. Decide continue (update `policy.handbacks.P12`) or close.

**H3. EW13: 26 Dec min 2 applied, 28 Dec min 1 not; Christmas cut moved to -10% on 25-29 Dec.** Refs: a-reyhan-2112, a-eaglewharf-0212.
- 12:27:55Z: 25-29 Dec -10% min 2. **26 Dec min 3 -> 2: applied.** 25-26 Dec -12% -> -10% (lighter). **27 Dec £242 -> £223 and 28 Dec £296 -> £270 (-£45), deeper** (28 Dec was -2%).
- **28 Dec min 2, not min 1**: as an arrival it is a one-night run before the 29 Dec check-in, so it can only sell as part of 26/27-28 Dec.
- Did 24-26 Dec sell? `occupancy_next_7` 29% -> 43% and `next_30` 80% -> 83% are window rolls (29-31 Dec booked = 3/7). EW13 is not in `reservations.csv`: Smoobu GET NOT CHECKED here.
- Still live: 8-28 Feb -3% (21 Dec), 3 Jan +20% min 1 (£199), 4-7 / 10-14 Jan -4% min 3, 8-9 / 15-31 Jan -2%.
- **Check:** 3593000 > DSO 28 Dec (min 1) and 8-28 Feb.

**H4. SEG New Year: nothing changed; Booking Recency still on.** Arrival 29 Dec is in 3 days. Refs: t-scott-ellis-2011, t-pl-1819dec-0412.
- DSOs unchanged since 24 Dec 15:00:26Z: 29 Dec -8% min 4, 30 Dec -8% min 3, 31 Dec min 3 (no %), 1-2 Jan -8% min 2, 4 Jan-28 Feb -4%.
- **29 Dec-2 Jan: 589 / 545 / 593 / 524 / 504 = £2,755** (25 Dec £2,738; **+£17 unlogged engine**: 29 Dec +9, 30 Dec +18, 31 Dec +1, 1 Jan -2, 2 Jan -9). Proposal on today's engine prices (29 Dec -5%, 31 Dec +2%, 1 Jan -3%, hold 30 Dec / 2 Jan) is about **£2,814** (estimate).
- **Booking Recency: ON, default** (5% after 15 days without a booking up to 15% at 45 days, next 30 days). OBA Market Driven. Last-minute: no discount within 28 days.
- 2 Jan min 2 on a one-night run before the 3 Jan check-in (£504): cannot be booked.
- **Check:** 3588993 > DSOs 29 Dec-2 Jan; Customizations > Booking Recency off.

**H5. P04: PriceLabs now has the 15-18 Jan booking** (answered).
- 26 Dec 06:45:19Z refresh: 15 Jan "Booked (Check-In)", 16-17 Jan "Booked" (`raw/prices_3562176.json`). `occupancy_next_30` 37% -> 40% is this sale. 
- It took from 24 Dec (booking) to 26 Dec 06:45Z because P04 was not refreshed on 25 Dec (C3).
- New side effect: **13-14 Jan min 3** on a 2-night run before the 15 Jan check-in (£122 / £124); `listing_facts.P04` 3-night rule: no change proposed (carried).
- Unlogged engine: 4-8 Jan -£8 to -£10 a night (e.g. 4 Jan 141 -> 131), 9-10 Jan +£13; net -£106 on 39 open nights. 1-23 Feb still **min 4 on 23 open nights** (a-reyhan-2012 not applied).

**H6. Yesterday's proposals: what the logs and prices show.**

| Proposal | Status | Evidence |
|---|---|---|
| EW13 26 Dec min 2 | **Applied** (within a -10% save) | DSO 26 Dec -10% min 2, 12:27:55Z |
| EW13 28 Dec min 1 | **Not applied** (min 2; -2% -> -10%) | DSO 28 Dec |
| P11 3-7 Jan back to -5% | **Not applied; cut to -10%** (+ 8-14 Jan -10%) | H1 |
| P11 30 Jan min 2 / 31 Jan min 1 | **Not applied** (min 3, DSO 21 Dec 12:06:38Z) | H1 |
| SEG 29 Dec -5% / 31 Dec +2% / 1 Jan -3% | **Not applied** | H4 |
| SEG Booking Recency off | **Not applied** (on, default) | `get_customizations` |
| a-reyhan-2312 P12 | **Partly**: 25 Dec -20% -> -10% min 2; 2-9 Jan -10% kept; 10-14 Jan made deeper | H2 |
| a-reyhan-2312 P06 24-25 Dec -18% | **Partly reverted** to -10% on 25 Dec (and 26 Dec -10%) | log 12:27:04Z |
| a-reyhan-2312 SEG 29-30 Dec -8% | **Not reverted** | H4 |
| a-reyhan-2312 EW13 24-26 Dec -12% min 3 | **Partly**: -10% min 2 on 25-26 Dec | H3 |
| a-reyhan-2312 P11 (24 Dec items) | 25 Dec -2% -> +15% min 1 (reversed); 3-7 Jan deeper | H1 |
| a-reyhan-2312 P20 (23 Dec saves) | **Not reverted**: 3-7 Jan -10% min 2, 15-27 Jan -8% (DSO 23 Dec 21:02:46 / 21:02:52Z) | `get_listing_date_overrides` 3547481 |
| P20 26 Dec block | **No change**: DSO 26 Dec +100% min 1 still live (updated 18 Nov 12:17:57Z). Tonight's Smoobu status NOT CHECKED (26 Dec not in today's files) | DSO 3547481 |
| a-reyhan-2112 | EW13 26 Dec min 2 done; 28 Dec min 1, EW13 8-28 Feb -3% -> 0% and P11 30-31 Jan **not applied** | H3, H1 |
| a-reyhan-2012 | **Not applied**: P05 4-9 Jan DSO -8% (reason 4 Jan); P04 1-23 Feb min 4; P13 10 Jan £153 on both twins; no log | price reason P05; raw files |
| a-discount-cut | **No cut removed; new or deeper**: P11 3-14 Jan, P12 10-14 Jan, P12 26-27 Dec, EW13 27-28 Dec, P06 26 Dec | log table |
| t-p13-monthly25-0512 | **Not visible in PriceLabs** (Airbnb / Smoobu setting) | - |
| t-feb-compression-2312 | **Not applied**: P05 17-18 Feb £401 / £402; P13 15-16 Feb £181 / £181 (3064856), £176 / £175 (3090701); 3064856 20 Feb £189 | raw files |

Carried, also no log: a-p04-dec-0912, a-p20-dec-0212 (P20 3-7 Jan £1,063), a-reyhan-1612, t-p05-valentine-2211 (P05 13 Feb £421).

**H7. Unlogged engine moves, 25 -> 26 Dec** (open nights on both days, excluding the date ranges saved on 25 Dec; `raw/prices_*.json`)
- **P05: -£277 on 30 nights.** **29 Dec blocker £2,154 -> £1,979** (+300% min 1, a-reyhan-0912); **4-9 Jan £2,322 -> £2,168 (-£154)**. Price reason 4 Jan: seasonality -24%, demand +2%, **OBA -15%**, **DSO -8%** (a-reyhan-2012) -> £351 at the 06:59:29Z refresh today (last pushed £376).
- **P20: -£182 on 34 nights.** **16-23 Jan -£19 to -£22 a night** (16 Jan 239 -> 217; 12 nights 16-27 Jan £2,658 -> £2,510, -£148) under the unchanged -8% DSO.
- **P04: -£106** (H5). **P03 (Channex): -£97** (3 Jan 218 -> 201, 10 Jan 242 -> 218).
- **P11 -£45, P13 3064856 -£36, P06 -£21, SEG -£14 (24 Jan 230 -> 310, 7 Feb 296 -> 275), P12 +£4, EW13 +£2, P13 3090701 +£21 (9 Jan 165 -> 192), EW19 +£65** (30 Dec 327 -> 340; 23 Feb 219 -> 267).
- **P13 twins on 3 Jan: £160 vs £185 (gap £25;** yesterday £27-£29). Policy: narrow the gap, never identical.
- 23 Feb dropped on most listings (P12 212 -> 200, P11 212 -> 194, P13 218 -> 185 / 180, P05 440 -> 393, P20 229 -> 206, P04 162 -> 136, SEG 331 -> 268): the far-edge night of yesterday's file, now one day nearer (lead-time step, inference).
- P01, P02, P07, P08, P09, P10: no open nights.

### MEDIUM

**M1. Sync: 60 open nights over £2, all P14** (C2). 0 elsewhere.
- Checked: P12 (51 open), P11 (47), P13 3064856 (53), P04 (49), P20 (38), P05 (35), P06 (27, incl. 13-20 Jan).
- Not verifiable: 3090701 (53), SEG (37), EW13 (20), EW19 (5) have no Smoobu column; P03 is Channex.
- P05 4 Jan: PriceLabs £351 vs £376 in `prices.csv` (06:55Z) after the 06:59:29Z refresh; P05 was pushed at 06:59:30Z (wave check), so Smoobu should now hold £351 (not re-read).

**M2. Floor and ceiling (60 nights, 27 Dec-24 Feb; the 180-night share is NOT CHECKED)**
- **P14: 60/60 at the £536 minimum** (special setup: numbers only).
- **P06: 12 of 27 PriceLabs-open nights (44.4%) at £200; 5 of 19 (26.3%) net of the 13-21 Jan booking** - over 20%: the floor sets the price (C1).
- Every other listing: 0 at min, 0 at max (`kpi_pack` `bounds`; own count). Closest: P20 18 Jan £196 vs £180 (1.09x), P11 11 Jan £135 vs £120 (1.12x), P04 11 Jan £117 vs £90 (1.30x).

**M3. Base vs market** (`data/snapshots/2026-12-25/market.csv`, carried; bedroom-matched; bases unchanged)

| Listing | Base | P50 | P75 | Base vs P50 | vs P75 | Avg open price 27 Dec-25 Jan (`kpi_pack` avg_open_price_next30) | Avg vs P50 |
|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 173 | 209 | +70.5% | +41.1% | EW13 £230.67 (3 n) | +33.3% |
| P12 | 299 | 205 | 240 | +45.9% | +24.6% | £194.24 (21 n) | -5.2% |
| P20 | 330 | 251 | 319 | +31.5% | +3.4% | £210.87 (£211.57) | **-16.0%** |
| P13 | 270 | 211 | 259 | +28.0% | +4.2% | £164.61 / £172.22 (£164.00) | **-22.0% / -18.4%** |
| SEG (3-bed) | 450 | 389 | 479 | +15.7% | -6.1% | £469.86 (7 n, New Year) | +20.8% |
| P04 | 200 | 174 | 217 | +14.9% | -7.8% | £126.05 (£126.17) | **-27.6%** |
| P05 (4-bed) | 580 | 563 | 693 | +3.0% | -16.3% | £491.86 (£504.23; incl. the £1,979 blocker) | -12.6% |
| P11 | 286 | 287 | 327 | -0.3% | -12.5% | **£155.30** (£154.82) | **-45.9%** |
| P06 | 357 | 421 | 529 | -15.2% | -32.5% | **£204.23** (£206.15) | **-51.5%** |

- P01-P03, P07-P10, P14 have no market row: UNKNOWN (`market.csv`).

**M4. Min stay** (`raw/prices_*.json`; policy 2-3 nights; 5 from 2+ months ahead, which reaches only 24 Feb in this file)
- **Unsellable as an arrival** (run shorter than its min stay): P06 26 Dec (tonight) and 29-30 Jan, plus 10-12 Jan against the unregistered booking; P12 27 Dec (£262); EW13 28 Dec (£270); SEG 2 Jan (£504); P11 30-31 Jan (£214 / £174); P20 7 Jan (£202) and 30 Jan (£236); P05 11 Jan (£393), 27-28 Jan (£351 / £363), 5 Feb (£417); P04 13-14 Jan (policy 3-night rule, no change).
- **Gap-fill rule (t-gapfill-2012)** would sell: P11 30 Jan min 2 / 31 Jan min 1, EW13 28 Dec min 1, SEG 2 Jan min 1, P20 7 and 30 Jan, P05 11 Jan, 28 Jan, 5 Feb; P05 27 Jan min 3 -> 2. `kpi_pack` `gaps`: empty on every ref.
- **Min 4+ on open nights inside 2 months:** P04 23 (1-23 Feb, vs its 3-night rule), P20 17, SEG 14, P05 14, P06 11, P13 9 each, EW13 4; P14 25 (special setup).
- **24 Feb (60 days out):** min 3-4 on every open listing against the policy's 5.
- **Min 1:** P05 29 Dec £1,979 (+300% blocker), EW13 3 Jan £199 (+20%), EW19 30 Dec £340.

**M5. Listing hygiene** (`raw/listing_data.json` vs `data/id_map.json`)
- 23 listings: all push on, none hidden.
- **P02 Vrbo `_ca1c…`**: push on, last push 24 Feb 2026 07:31:33Z (304 days 23 h at 07:00Z). Held medium (P02 blocked on purpose; t-p02-vrbo): keep or remove?
- **Vrbo copies push separately and inherit DSOs:** P11 `_7fd3…` and P12 `_386e…` carry every 25 Dec save ("copied from parent"); P13 `_3d48…` was pushed 25 Dec 10:29:34Z. Are they live on Vrbo?
- Duplicate coordinates: P13 3064856 / 3090701 one flat (policy); EW13 / EW19 two flats (carried).
- P03 is priced via Channex (`confidence: check`).
- `_unmatched`: the three Marylebone Vrbo ids are absent from PriceLabs. id_map `pricelabs_other` ids no longer in PriceLabs: P01 `d1f3…`, P04 `_20df…`, P08 `10339b41…`, P09 `e36c…`, P10 `babe…`, P13 `_d0a5…` / `_125c…` (a-tidy).
- P15-P19: no PriceLabs listing (t-unmapped). SEG, EW13, EW19: in PriceLabs, not in `id_map` (a-tidy).
- **1455 (unsynced Barking Airbnb copy), day 57:** no PriceLabs listing, so PriceLabs cannot close 2-4 Jan or the newly registered 15-18 Jan on it (t-p04-doublebook).

**M6. Min / base vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 07:42Z; out of date)
- **Min ("low") differs only on P14: 536 vs 400** (was 565; special setup).
- Base differs on P01 253 / 230, P04 200 / 220, P05 580 / 455, P06 357 / 340, P09 176 / 160, P11 286 / 260, P12 299 / 270, P13 270 / 235, P14 565 / 475. The pack's "high" column is a seasonal range, not the PriceLabs max: not compared. P20, SEG, EW13, EW19 are not in the pack.

**M7. Overrides that pin prices or floors** (DSOs read live on P06, P20, P11, P12, EW13, SEG)
- All DSOs are percentages; no fixed prices.
- Pins: P05 29 Dec +300% min 1 (£1,979); P20 26 Dec +100% min 1 behind the block; EW13 3 Jan +20% min 1; P06 27 Dec-3 Jan +15% (booked); P14 floor (now £536) and P06 floor (£200).
- Long-running cuts still live: SEG 4 Jan-28 Feb -4%; EW13 8-28 Feb -3%; P11 15 Jan-28 Feb -2%; P12 15 Jan-28 Feb -5%; P20 1-28 Feb -2% min 4, 10-14 Jan -6%, 15-27 Jan -8%.

**M8. `listing_data` occupancy changes since 25 Dec, classified**
- **Window roll:** P12 next_7 43% -> 57%; P11 71% -> 86% (26-31 Dec booked); P06 57% -> 71% (27-31 Dec booked) and next_60 50% -> 52% (does not include 13-21 Jan); EW13 next_7 29% -> 43%, next_30 80% -> 83%; SEG next_7 71% -> 57% (25-28 Dec booked, 29-31 open); P13, P05, P20 next_30 / next_60 falls.
- **Sale:** P04 next_30 37% -> 40% (15-17 Jan now Booked).
- **Calendar change:** none seen in PriceLabs. **P06 13-21 Jan sold but not in PriceLabs** (C1).
- **P12, P11, EW13 sold 25 or 26 Dec?** No new P12 or P11 booking in `reservations.csv`; EW13 is not in that file (Smoobu GET NOT CHECKED). PriceLabs last saw them at 12:26-12:28Z on 25 Dec with 25-28 Dec open.

### Morning wave check (one `get_listing_data` call, my last call, about 07:03Z; evidence only)
- **Today's wave (a) so far: 26 Dec 06:44:22-07:01:27Z, no save at any level** (no log entry after 25 Dec 21:17:40Z).
  - EW19 06:44:22, P04 06:45:20, P08 06:51:39 (already in the 06:54Z snapshot);
  - **P13 3064856 06:58:57, P13 3090701 06:58:59, P05 06:59:30, P14 07:00:24, P07 07:00:57, P10 07:01:10, P01 07:01:15, P09 07:01:27**: the same order as on 25 Dec, each **23h27m24s-23h27m32s** after its 25 Dec push. Each push came 1-3 s after a refresh.
  - Vrbo P13 copy: refreshed 07:03:06Z, not pushed at read time.
  - Not yet pushed today at read time: P12, P11, P06, EW13 (last 25 Dec 12:26-12:28Z, the save pushes), P20 (25 Dec 08:02:15Z), SEG (25 Dec 08:17:41Z), Vrbo P11 / P12 copies, P02 Vrbo (24 Feb 2026). P02 00:11:44Z and P03 05:29:02Z ran overnight.
- **Start times:** 23 Dec ~08:00Z, 24 Dec 07:16:27Z, 25 Dec 07:31:28Z, **26 Dec 06:44:22Z** (EW19; the P13-P09 block at 06:58:57Z). The job is ahead of our 07:00Z mark today for the first time this week.
- **Read coincidence:** I did not read P13, P07, P10, P01, P09, P04, P08 or EW19 today, yet they were pushed. My first PriceLabs call today was `get_user_logs`; my P05 reason read returned `last_refreshed_at` 06:59:29Z, i.e. P05 was refreshed in the same minute as my read but in its place in the job's order, 32 s after the P13 twins. Evidence against read-triggered pushes; other agents' call times today NOT CHECKED.
- **Rule at about 07:03Z:** age under 24 h on all 19 non-Vrbo listings (oldest SEG 22h45m, P20 23h01m). P20 passes 24 h at 08:02:15Z and SEG at 08:17:41Z today unless pushed.

```json
{"findings":[
{"ref":"P06","severity":"critical","finding":"Booking.com 13-21 Jan (8 n, room £1,030.88 = £128.86/n, booked 25 Dec) not in PriceLabs: live read shows 13-20 Jan open at £1,606 (200x7 + 206), last refresh 25 Dec 12:27:25Z; paid 0.642 of Smoobu / 0.558 of Standard (x1.15, estimate), £334.22 beyond the 15% weekly (Booking.com promotions stack: size, keep); £71.14/n under the £200 floor; commission 20.3% (booster? ask). 4-30 Jan now £5,621 on 27 PL-open nights, 12 at £200; net of booking 19 n £4,015, 5 at min (26.3%); OBA Aggressive + Booking Recency on (default); 26 Dec -10% min 2 one-night run unsellable; 10-12 Jan and 29-30 Jan unsellable arrivals. Numbers only; decide a-p06-reopen-0912","source":"reservations.csv; get_listing_prices 3288517 4-30 Jan; get_listing_date_overrides 3288517; get_customizations 3288517; prices.csv; kpi_pack"},
{"ref":"P14","severity":"critical","finding":"Reyhan's login changed min price 565 -> 536 on 25 Dec 21:17:40Z (second IP address); PriceLabs refreshed 21:17:44Z but last_date_pushed stayed 25 Dec 07:33:00Z: 60 open nights 27 Dec-24 Feb PriceLabs £536 vs Smoobu £565 (£29/n, £1,740) at 06:55Z; pushed 26 Dec 07:00:24Z (Smoobu not re-read). Special setup: numbers only; confirm or revert the min change","source":"get_user_logs; listings.csv; raw/listing_data.json; prices.csv; kpi_pack sync_issues; get_listing_data 26 Dec ~07:03Z"},
{"ref":"EW19 P04 P08","severity":"critical","finding":"Skipped the 25 Dec automatic wave: pushes 24 Dec 07:16:27/07:17:51/07:26:32Z -> 26 Dec 06:44:22/06:45:20/06:51:39Z = 47h27m55s/47h27m29s/47h25m07s (upper bounds); P04 15-18 Jan booking reached PriceLabs only at 26 Dec 06:45:19Z. Interval rule 8/19 pass (P13 x2, P05, P14, P07, P10, P01, P09 at 24h07m40-55s); ask PriceLabs support","source":"raw/listing_data.json 25 vs 26 Dec; raw/prices_3562176.json"},
{"ref":"P11","severity":"high","finding":"Reyhan 25 Dec 12:26:14-12:26:27Z: 3-7 Jan -8% -> -10% min 2, 8-9 Jan -5% -> -10% min 3, 10-14 Jan -5% -> -10% min 2; 3-14 Jan £1,818 -> £1,757 (-£61), copied to Vrbo; proposal 3-7 Jan back to -5% not applied; 25 Dec +15% min 1 (12:26:01Z, gap-fill done, unsold per reservations.csv); 30-31 Jan still min 3 (£214/£174) unsellable; confirm or revert","source":"get_user_logs; get_listing_date_overrides 3064196; raw/prices_3064196.json 25 vs 26 Dec"},
{"ref":"P12","severity":"high","finding":"Handback day 23: Reyhan 25 Dec 12:25:30Z 25-27 Dec -10% min 2 (25 Dec back from -20%), 27 Dec £281 -> £262 one-night run unsellable; 12:25:38Z 10-14 Jan -5% -> -10% min 2 £922 -> £881 (-£41); 2-9 Jan -10% kept (6-9 Jan £800); a-p12-hold 0% not applied; no new P12 booking (next_7 43->57% window roll); confirm or revert, decide continue or close","source":"get_user_logs; get_listing_date_overrides 2699998; raw/prices_2699998.json"},
{"ref":"3593000","severity":"high","finding":"EW13 Reyhan 25 Dec 12:27:55Z 25-29 Dec -10% min 2: 26 Dec min 2 applied; 28 Dec min 1 not (min 2, one-night arrival run); 27-28 Dec £538 -> £493 (-£45, deeper; 28 Dec was -2%); 8-28 Feb -3% still live; next_7 29->43% and next_30 80->83% window roll; 24-26 Dec sale per Smoobu NOT CHECKED","source":"get_user_logs; get_listing_date_overrides 3593000; raw/prices_3593000.json; raw/listing_data.json"},
{"ref":"3588993","severity":"high","finding":"SEG NYE unchanged since 24 Dec 15:00:26Z (29-30 Dec -8%, 1-2 Jan -8%); 29 Dec-2 Jan 589/545/593/524/504 = £2,755 (+£17 unlogged engine); proposal (29 Dec -5%, 31 Dec +2%, 1 Jan -3%) about £2,814 (estimate) not applied; Booking Recency still ON (default); 2 Jan min 2 one-night run £504 unsellable; arrival in 3 days","source":"get_listing_date_overrides 3588993; get_customizations 3588993; raw/prices_3588993.json"},
{"ref":"P04","severity":"high","finding":"15-18 Jan booking now registered (15 Jan Booked Check-In, 16-17 Booked) at 26 Dec 06:45:19Z; next_30 37->40% = this sale; 13-14 Jan min 3 on a 2-night run (£122/£124, 3-night rule, no change); 1-23 Feb min 4 on 23 nights (a-reyhan-2012 not applied); engine -£106 (4-8 Jan -£8 to -£10/n)","source":"raw/prices_3562176.json 25 vs 26 Dec; raw/listing_data.json"},
{"ref":"P20 P05 P13 Portfolio","severity":"high","finding":"Proposals not applied: P20 26 Dec +100% min 1 DSO still live (18 Nov), 3-7 Jan -10% / 15-27 Jan -8% (23 Dec) kept; a-reyhan-2012 (P05 4-9 Jan -8% live per reason; P04 Feb min 4; P13 10 Jan £153); a-reyhan-2112 EW13 Feb -3% and P11 30-31 Jan; a-discount-cut no cut removed, new/deeper on P11, P12, EW13, P06; t-feb-compression-2312 (P05 17-18 Feb £401/£402; P13 15-16 Feb £181/£181 and £176/£175; 3064856 20 Feb £189); t-p13-monthly25-0512 not visible in PriceLabs. Partly applied: P06 25 Dec -18% -> -10%, P12 25 Dec -20% -> -10%, EW13 26 Dec min 2","source":"get_user_logs; get_listing_date_overrides P20/P12/P11/EW13/SEG/P06; raw/prices_*.json"},
{"ref":"P05 P20 P04 P03","severity":"high","finding":"Unlogged engine moves 25 -> 26 Dec: P05 -£277 (29 Dec blocker £2,154 -> £1,979; 4-9 Jan £2,322 -> £2,168, reason 4 Jan: seasonality -24%, OBA -15%, DSO -8%); P20 -£182 (16-27 Jan £2,658 -> £2,510 under unchanged -8%); P04 -£106; P03 -£97; P13 twins 3 Jan £160 vs £185; 23 Feb far-edge drops on most listings (lead-time step, inference)","source":"raw/prices_*.json 2026-12-25 vs 2026-12-26; get_listing_prices reason 3166592 4 Jan"},
{"ref":"Portfolio","severity":"high","finding":"Logs since 25 Dec 07:00Z: 15 listing entries, all Reyhan's login (14 on 25 Dec 12:25:30-12:27:55Z from one IP address; P14 min at 21:17:40Z from a different IP address = two different IP addresses on one login); 0 group, 0 account. Waves: (a) 25 Dec 07:31:28-07:34:02Z (+P20 08:02:15, SEG 08:17:41, Vrbo P13 10:29:34) automatic, 24h07m40-55s after 24 Dec; (b) 12:26:01-12:28:17Z person (21-47 s after Reyhan's saves), not the P06 booking; (c) P14 21:17:44Z refresh without push; P02 00:11:44Z, P03 05:29:02Z, EW19/P04/P08 06:44-06:51Z automatic. Today's wave 06:44:22-07:01:27Z so far, same order, 23h27m24-32s after 25 Dec, includes listings never read today","source":"get_user_logs listing/group/account; raw/listing_data.json 25/26 Dec; get_listing_data ~07:03Z"},
{"ref":"Portfolio","severity":"medium","finding":"Sync: 60 nights over £2, all P14 (£29); 0 on P12, P11, P13 3064856, P04, P20, P05, P06; unverifiable on 3090701, SEG, EW13, EW19, P03. Floor: P14 60/60 at £536 (special setup), P06 26.3% net of booking; others 0 at min/max. Avg open price 27 Dec-25 Jan vs P50 (25 Dec market.csv): P06 -51.5%, P11 -45.9%, P04 -27.6%, P13 -22.0%/-18.4%, P20 -16.0%; bases EW +70.5%, P12 +45.9%","source":"prices.csv; kpi_pack; raw/prices_*.json; data/snapshots/2026-12-25/market.csv; listings.csv"},
{"ref":"Portfolio","severity":"medium","finding":"Unsellable arrivals: P06 26 Dec, 29-30 Jan (+10-12 Jan vs unregistered booking); P12 27 Dec; EW13 28 Dec; SEG 2 Jan; P11 30-31 Jan; P20 7/30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb. Min 4+ inside 2 months: P04 23, P20 17, SEG 14, P05 14, P06 11, P13 9 each, EW13 4; 24 Feb min 3-4 vs policy 5","source":"raw/prices_*.json"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 1455","severity":"medium","finding":"23 listings push on, none hidden; P02 Vrbo last push 24 Feb 2026 (304 d); Vrbo copies of P11/P12 carry every 25 Dec save; _unmatched Marylebone Vrbo ids and 7 pricelabs_other ids absent; SEG/EW13/EW19 not in id_map; P15-P19 no listing; 1455 day 57 has no PriceLabs listing so cannot close 2-4 Jan or 15-18 Jan","source":"raw/listing_data.json; data/id_map.json"}
],
"gaps":["26 Dec (tonight) not in prices files; P20 26 Dec block status in Smoobu NOT CHECKED","No market.csv for 26 Dec; 25 Dec file carried; get_listing_neighborhood_market not called today","180-night floor/ceiling NOT CHECKED (60-night files)","last_date_pushed keeps only the latest push: intervals are upper bounds","Smoobu not re-read after the 07:00:24Z P14 push or the 06:59:30Z P05 push","P06 booking creation time and channel closure of 13-20 Jan NOT CHECKED (Smoobu GET)","EW13 / SEG / EW19 sales per Smoobu NOT CHECKED (not in reservations.csv)","No Smoobu column for 3090701, SEG, EW13, EW19","DSOs not re-read on P04, P05, P13, EW19 (no log entry); customizations read on SEG and P06 only","Other agents' PriceLabs call times today NOT CHECKED (read-coincidence test is partial)","Airbnb Monthly discount (t-p13-monthly25-0512) not visible in PriceLabs","Pack 'high' column is a seasonal range, not PriceLabs max: max not compared"]}
```

Data gaps:
1. 26 Dec (tonight) is not in the price files; the P20 26 Dec block status in Smoobu is NOT CHECKED.
2. There is no `market.csv` for 26 Dec; the 25 Dec file was carried. `get_listing_neighborhood_market` was not called today.
3. The 180-night floor/ceiling share is NOT CHECKED: the files cover 60 nights.
4. `last_date_pushed` keeps only the latest push, so every interval is an upper bound.
5. Smoobu was not re-read after the P14 push (07:00:24Z) or the P05 push (06:59:30Z).
6. P06 13-21 Jan: booking creation time and whether 13-20 Jan is closed on the other channels are NOT CHECKED (Smoobu GET).
7. EW13, SEG and EW19 sales per Smoobu are NOT CHECKED (not in `reservations.csv`).
8. No Smoobu column for 3090701, SEG, EW13, EW19, so sync is unverifiable there; P03 is Channex.
9. DSOs were not re-read on P04, P05, P13 and EW19 (no log entry on them); customizations were read on SEG and P06 only.
10. Other agents' PriceLabs call times today are NOT CHECKED, so the read-coincidence test is partial.
11. The Airbnb Monthly discount (t-p13-monthly25-0512) is not visible in PriceLabs.
12. The info pack's "high" column is a seasonal range, not the PriceLabs max, so max was not compared.
