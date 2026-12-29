## PriceLabs audit (D = 2026-12-28)

**Sources**
- Snapshot `data/snapshots/2026-12-28/`: `prices.csv` and `raw/prices_<id>.json` (29 Dec-26 Feb; **28 Dec, tonight, is not in the files**), `listings.csv`, `reservations.csv`, `raw/listing_data.json`. Day-on-day comparison: `data/snapshots/2026-12-27/raw/` on the overlap 29 Dec-25 Feb.
- Market: `data/snapshots/2026-12-27/market.csv` (pulled 27 Dec 06:57-06:59Z, one day old). There is no 28 Dec file; `kpi_pack.missing.market` = "empty" and `market_percentiles` is null on every ref.
- **Live PriceLabs reads today (read-only, one call per message):**
  - `get_user_logs` listing / group / account, from 27 Dec
  - `get_listing_prices` P05 16-25 Apr and EW13 28-29 Dec
  - `get_listing_date_overrides` P13 3090701
  - `get_customizations` P20, P05, P13 3064856
  - `get_listing_data` as my last call (about 06:59Z)
- No write, sync, refresh or nudge tool was called.

### Activity log since 27 Dec 06:00Z: 12 listing entries, all on Reyhan's login, one IP address on one login; 0 group, 0 account
- All 12 were saved on 27 Dec on the web, between 19:59:07Z and 20:03:06Z. Nothing was saved between 27 Dec 06:00Z and 19:59Z, and nothing after 20:03:06Z.
- No base, min, max or sync change: `listings.csv` 27 vs 28 Dec differs only in push times.

| Time (27 Dec, Z) | Listing | Dates | Saved | Effect on open nights (27 -> 28 Dec files) |
|---|---|---|---|---|
| 19:59:07 | P05 3166592 | 4-7 Jan | **-15%, min 3** (was -10%, 26 Dec) | **£1,328 -> £1,245 (-£83)** |
| 19:59:19 | P05 | 24-28 Jan | **-15%, min 3** (was -10%) | **£1,761 -> £1,698 (-£63)** |
| 19:59:31 | P05 | 2-3 Feb | **-8%, min 3** (was -2%) | **£762 -> £717 (-£45)** |
| 19:59:49 | P05 | 11-25 Feb | **-1%, min 3** (was -2% min 4) | £6,103 -> £6,129 (+£26). 13-16 Feb £1,612 -> £1,636; 17-18 Feb £803 -> £811 |
| 20:00:15 | P06 3288517 | 4-10 Jan | **-2%, min 3** | £1,516 -> £1,480 (-£36); 10 Jan £205 -> **£200, the floor** |
| 20:00:24 | P06 | 21-30 Jan | **-2%, min 3** | £2,468 -> £2,464 (engine +£32 on 26 Jan inside) |
| 20:01:02, then 20:01:14 | P20 3547481 | 16 Jan | **+25% min 1, then +50% min 1** | **£213 min 3 -> £303 min 1** (uncustomized £278) |
| 20:01:25 | P20 | 18-21 Feb | min 3 only (fixed type, no price) | £923 -> £997 (+£74, mostly engine: uncustomized also +£17 a night) |
| 20:02:19 | SEG 3588993 | 2-30 Jan | **-5%, min 3** | 24-30 Jan (open on both days) **£1,948 -> £1,758 (-£190)**. 2 Jan min 2 -> **3** at £404. 3-23 Jan reopened (cancellation): 2-30 Jan open **£7,524** (29 n) |
| 20:02:51 | EW13 3593000 | 27-28 Dec | **-15%, min 2** | 28 Dec (tonight) **£270 -> £229, min 2**. Live: 28 Dec open, 29 Dec check-in, so it still can't be sold |
| 20:03:06 | EW13 | 8-28 Feb | **-5%, min 3** (was -3%) | 8-25 Feb **£3,909 -> £3,638 (-£271)** on 18 nights |

**Confirm or revert. These saves conflict with open actions and with "keep Booking.com discounts, cut PriceLabs discounts":**
- **P05 4-7 Jan and 24-28 Jan at -15%; 2-3 Feb at -8%.**
  - a-reyhan-2712 and a-reyhan-2012 asked for 0% / -8% / 0%. These saves go further the other way: **-£191 list on 11 nights**.
  - P05 is 57% booked for the next 30 days against a 36% market (`get_listing_data`).
- **P05 11-25 Feb -1%.** t-p05-valentine-2211 asked for +10% on 13-16 Feb (£1,636 now) and t-feb-compression-2312 for +3% on 17-18 Feb (£811 now). Both are still not applied.
- **SEG 2-30 Jan -5% min 3.** t-seg-cancel-2712 asked to hold every price on 2 Jan-16 Feb and set 2 Jan to min 1. Instead there is a new cut, and 2 Jan went to **min 3**. 2 Jan is no longer an orphan, because 3-23 Jan is open again.
- **EW13 28 Dec -15% min 2.** a-reyhan-2112 and a-eaglewharf-0212 asked for min 1 with the price held at £270. The price was cut by £41, and tonight is still unsellable at min 2.
- **EW13 8-28 Feb -5%.** a-reyhan-2112 asked for 0% (+£101). The save went the other way: **-£271**.
- **P20 16 Jan +50% min 1.** The min 1 is applied (a-p20-dec-0212, t-gapfill-2012). But +50% (£303) on a one-night orphan works against selling it. The proposal was 0% (about £235-£253). Confirm the price.
- **P06 4-10 / 21-30 Jan -2%.** These are new PriceLabs cuts. Numbers only (`intentional_blocks` P06; a-p06-reopen-0912).

### Push waves (`listing_data` 27 vs 28 Dec, plus the logs)
**(a) 27 Dec 07:30:06-08:55:38Z: automatic. No save at any level.**
- P11 07:30:06 (23h47m00s after 26 Dec)
- P13 3090701 08:10:35, P12 08:10:36, P13 3064856 08:10:37 (12h14m after the 26 Dec save pushes)
- Vrbo P11 07:46:43, Vrbo P12 08:26:52, Vrbo P13 08:55:38

**(b) 27 Dec 20:00:11-20:03:25Z: a person (Reyhan's saves).** Each push followed the last save on that listing:

| Listing | Last save | Push | Gap |
|---|---|---|---|
| P05 | 19:59:49 | 20:00:11 | 22 s |
| P06 | 20:00:24 | 20:00:56 | 32 s |
| P20 | 20:01:25 | 20:01:46 | 21 s |
| SEG | 20:02:19 | 20:02:35 | 16 s |
| EW13 | 20:03:06 | 20:03:25 | 19 s |

**(c) 28 Dec 00:12:39-06:57:06Z: automatic, no save** (no log entry after 27 Dec 20:03:06Z).
- P02 00:12:39 (24h00m45s)
- P03 Channex 04:59:43 (23h42m56s)
- EW19 06:31:54 (24h00m00s)
- P04 06:32:59 (24h00m08s)
- P08 06:38:23 (23h59m26s)
- P07 06:39:45, P10 06:39:49, P01 06:39:52, P09 06:40:06 (23h41m47s-23h41m58s)
- Vrbo P11 06:57:06 (refresh 06:51:46)

### Refresh rule (t-pl-push-1811, day 41)
- **Five listings skipped the 27 Dec automatic job.** They were pushed only because Reyhan saved at about 20:00Z:

| Listing | Previous push | Push | Interval |
|---|---|---|---|
| P20 | 26 Dec 07:25:21 | 27 Dec 20:01:46 | **36h36m25s** |
| EW13 | 26 Dec 07:43:08 | 27 Dec 20:03:25 | **36h20m17s** |
| P05 | 26 Dec 19:57:01 | 27 Dec 20:00:11 | 24h03m10s |
| P06 | 26 Dec 19:57:25 | 27 Dec 20:00:56 | 24h03m31s |
| SEG | 27 Dec 06:56:50 | 27 Dec 20:02:35 | 13h05m45s |

  Yesterday's pattern repeats: P12 and P06 skipped the 26 Dec job.
- **The P20 bookings reached PriceLabs only with that save push.** Without Reyhan's 20:01Z save, P20 would still have been without the 17-22 Jan and 22-28 Feb stays.
- **Interval check (26/27 -> 27/28 Dec):** 13 of 19 non-Vrbo listings are at or under 24 h. The failures:
  - P20 36h36m25s and EW13 36h20m17s
  - P05 24h03m10s and P06 24h03m31s
  - P02 24h00m45s, P04 24h00m08s (EW19 exactly 24h00m00s)
- **Age at 06:58:55Z today: P14 is CRITICAL.** Its last push was 27 Dec 06:52:31Z, **24h06m24s ago, over the 24-hour line**. It is not in this morning's job so far.
  - Due next: P11 (07:30:06Z), P13 x2 and P12 (08:10:35-37Z).
  - Vrbo P12 is due at 08:26:52Z and Vrbo P13 at 08:55:38Z.
  - P02 Vrbo has not pushed since 24 Feb 2026 (307 days).
- **Start of the morning job:** 25 Dec 07:31Z, 26 Dec 06:44:22Z, 27 Dec 06:31:54Z, **28 Dec 06:31:54Z** (EW19 again). The order matches 27 Dec: EW19, P04, P08, then P07 / P10 / P01 / P09.
- **Check:** ask PriceLabs support why P20, EW13, P05 and P06 skipped the 27 Dec job, and why P14 is late today. Corentin to state the refresh rule.

---

### CRITICAL

**C1. P14 push is stale: 24h06m at 06:58:55Z** (last push 27 Dec 06:52:31Z; refresh 27 Dec 06:52:30Z).
- Smoobu still equals PriceLabs: 60 of 60 open nights are at £536 (`prices.csv`; `kpi_pack` P14 sync_issues empty).
- So nothing is mispriced yet. But any sale or calendar change since 06:52Z yesterday is not in PriceLabs.
- **Check in PriceLabs:** P14 > Sync status. Re-read P14 after 07:00Z.

**C2. EW13 28 Dec (tonight) still can't be sold.**
- Live `get_listing_prices` (refresh 27 Dec 20:03:24Z): 28 Dec is open at **£229** (user_price £243; uncustomized £262), **min 2**. 29 Dec is "Booked (Check-In)".
- This is a one-night gap with a two-night minimum. Reyhan's 20:02:51Z save cut the price by £41 but kept min 2.
- Proposal a-reyhan-2112 / t-gapfill-2012 (min 1): **not applied**. It lapses tonight.
- **Check in PriceLabs:** EW13 > DSO 27-28 Dec, min stay field.

### HIGH

**H1. Reyhan's 27 Dec saves: confirm or revert** (see the table above). Refs: a-reyhan-2712, a-reyhan-2012, a-reyhan-2112, t-seg-cancel-2712, a-discount-cut, t-p05-valentine-2211.
- New or deeper PriceLabs cuts:
  - P05 -£191 (4-7 Jan, 24-28 Jan, 2-3 Feb)
  - SEG 24-30 Jan -£190, plus -5% across the reopened 3-23 Jan
  - EW13 8-25 Feb -£271
  - EW13 28 Dec -£41
  - P06 -£36
- Under the bedroom-matched market:
  - P05 4-7 Jan is £308-£319 a night, against the 4-BR P25 £440 and P50 £559.
  - SEG 24-25 Jan is £223 / £216, against the 3-BR P25 £311.

**H2. Has PriceLabs registered the new bookings?**

| Booking | Registered? | Evidence |
|---|---|---|
| **P20 17-22 Jan** (Airbnb, made 26 Dec) | **Yes**, at the 27 Dec 20:01:45Z refresh (about 36 h after the booking) | `raw/prices_3547481.json`: 17 Jan "Booked (Check-In)", 18-21 Jan "Booked", booked_date 26 Dec, ADR £173.74 |
| **P20 22-28 Feb** (Booking.com, made 27 Dec) | **Yes**, same refresh | 22 Feb Check-In, 23-26 Feb Booked (27 Feb is beyond the file), booked_date 27 Dec, ADR **£145.44 = £174.53 / 1.20** (room £1,047.20 / 6) |
| **P05 18-24 Apr** (Airbnb, made 28 Dec) | **No**: last refresh 27 Dec 20:00:09Z, before the booking | Live `get_listing_prices` 16-25 Apr: 18-23 Apr open, min 5 |

- **P20 22-28 Feb, paid vs price.** The pre-booking prices (27 Dec file, which Smoobu held) for 22-25 Feb were £210 / £212 / £215 / £241 = **£878**. Paid for those 4 nights: 4 x £174.53 = £698.13, which is **0.795 of Smoobu** and **0.691 of Standard at x1.15** (£1,009.70).
  - 26-27 Feb were outside the 27 Dec file, so the 6-night comparison is NOT CHECKED.
  - These are Booking.com layers, kept per policy. The breakdown is for the channel agent.
- **P20 17-22 Jan.** The booking is registered, and the engine then raised P20's open nights (H4). 16 Jan is now the +50% orphan (H1).
- **P20 20-21 Feb is a new two-night run that can't be sold.** It sits between the open 18-19 Feb and the 22 Feb check-in. 20 Feb is £252 at min 3 (run of 2); 21 Feb is £239 at min 3 (run of 1). The min 3 comes from Reyhan's 18-21 Feb save.
  - Gap-fill would sell it: 20 Feb min 2, 21 Feb min 1.
- **P05 18-24 Apr, paid vs price.** The live prices for 18-23 Apr are £526 / £527 / £532 / £547 / £656 / £949 = **£3,737**. Paid room £2,858.79 = **0.765**.
  - This is the price Smoobu held, if the 27 Dec 20:00:11Z push carried it (inference; Smoobu April rates are not in `prices.csv`).
  - 6 nights is under 7, so no policy weekly discount applies.
  - The visible 12% early booking (a-p05-earlybird) x long stay 10% from 5 nights (t-p05-los) = 0.792 = £2,959.70. That leaves **£100.91 unexplained (estimate)**. The Airbnb breakdown is NOT CHECKED (a-airbnb-rules).
  - The min-stay band is right: 111 days out, the P05 far-out rule gives 5 (weekday and weekend) beyond 90 nights, and policy says 5 at 2+ months.
  - 23 Apr is £949 (uncustomized £1,418; "High Demand").

**H3. Proposals: what the logs and prices show**

| Proposal | Status | Evidence |
|---|---|---|
| Top 5 (1): close 1455 on 2-4 / 15-18 Jan; unlist or map | **Not visible**: 1455 has no PriceLabs listing (day 59) | `get_listing_data` (23 listings) |
| (2) SEG: hold prices, 2 Jan min 1; keep the 20% offer | **Not applied; opposite**: 2-30 Jan -5% min 3; 2 Jan min 3 at £404. The 20% offer is not visible in PriceLabs | log 20:02:19Z; `raw/prices_3588993.json` |
| (3) P12 handback decision | **No PriceLabs action** since 26 Dec. Base 299 / min 100 unchanged; no new P12 DSO | logs; `listings.csv` |
| (3) P06 reopening | **New -2% cuts** on 4-10 / 21-30 Jan; floor still £200, binding on 10 Jan | log 20:00:15Z / 20:00:24Z |
| (3) P20 17-22 Jan Airbnb breakdown; a-airbnb-rules | Booking registered; breakdown **not visible in PriceLabs** | H2 |
| (3) Both P13 Monthly to 20% (t-p13-monthly25-0512) | **Not visible in PriceLabs** (Airbnb setting) | - |
| (4) a-reyhan-2712: P05 Jan 0% / -8% / 0% | **Not applied; deeper** (-15% on 4-7 and 24-28 Jan) | log 19:59:07Z / 19:59:19Z |
| (4) t-p13-parent-2712: give 3090701 its own DSOs | **Not applied.** 3090701's DSO rows carry the parent's save times (8-9 Jan 26 Dec 19:56:12Z; 15-31 Jan 19:56:16Z). **16 open nights priced identically, 12 Jan-26 Feb** (e.g. 12 Jan £157 / £157, 15 Jan £163 / £163) | `get_listing_date_overrides` 3090701; raw files |
| (4) EW13 28 Dec min 1 | **Not applied**: min 2 at £229 (C2) | live prices; log 20:02:51Z |
| (4) P11 3-14 Jan back to -5% | **Not applied**: no log; 3-14 Jan £1,782 (12 n; £1,765 yesterday, engine +£17) | `raw/prices_3064196.json` |
| (4) P11 30-31 Jan min 2 / min 1 | **Not applied**: min 3 / 3 (£218 / £177) | raw file |
| (4) P20 16 Jan min 1 | **Applied, with +50%** (£303) | log 20:01:14Z |
| (5) Cut PriceLabs discounts the comps reject | **Not applied**. New or deeper cuts on P05, SEG, EW13, P06. P04 4-14 Jan £1,357, P20 3-7 Jan £1,047 unchanged in setting | logs; raw files |
| (5) OBA Market Driven on P05 / P20 | **Not applied**: both still show **"Aggressive"** (custom 0-15 / 16-30 / 31-60-day tables, -30% at 10% occupancy in 0-15 days) | `get_customizations` 3166592 / 3547481 |
| a-discount-cut | **No cut removed**; 9 new or deeper DSO rows on 27 Dec | logs |

Applied, carried: P14 £536 is in Smoobu (60 / 60 equal). Corentin's confirmation is still not recorded (a-reyhan-2312).

**H4. Unlogged engine moves, 27 -> 28 Dec** (open nights on both days, outside the ranges saved on 27 Dec)

| Listing | Move | Detail |
|---|---|---|
| **P20** | **+£277 on 23 nights** | 22-30 Jan +£11 to +£20 a night (22 Jan £222 -> £241); 7-17 Feb +£10 to +£17 a night. Uncustomized rose by the same amount after the two bookings were registered, so this fits OBA Aggressive at the higher occupancy (next_30 53% -> 67%; inference). |
| **P13 3064856** | **-£193** | **3-11 Jan £1,348 -> £1,236 (-£112)**, e.g. 3 Jan £149 -> £138, 11 Jan £155 -> £135. Uncustomized moved only -£2 to -£4 a night, and the DSOs are unchanged since 21 / 26 Dec. Settings that fit (inference): OBA Aggressive 0-15-day band (-20% to -25% at 20-30% occupancy; next_30 27% -> 23%) and Booking Recency default (5%-15%; booking_pickup_past_30 = 0). |
| **P13 3090701** | **-£163** | 3-11 Jan £1,584 -> £1,523, but 11 Jan £155 -> £166. Twins on 3 Jan: **£138 vs £170 (gap £32**; yesterday £30). |
| **P03 Channex** | -£160 | 29 Dec-2 Jan -£10 to -£16 a night |
| **EW19** | -£93 | 21-25 Feb -£19 to -£20 a night |
| P04 | -£55 | |
| P05 | -£49 | 11 Jan £392 -> £333 |
| P06 | -£33 | 11 Jan £240 -> £205 |
| SEG (31 Jan-25 Feb) | -£33 | 25 Feb £338 -> £296 |
| P12 | -£17 | 11 Jan £176 -> £197; 26 Jan £200 -> £190 |
| P11 | -£17 | 26 Jan £176 -> £156 |

- 25 Feb fell on most listings (the far edge of yesterday's file; lead-time step, inference).
- P01, P02, P07, P08, P09, P10, P14: no move.

**H5. Calendar changes that are not PriceLabs saves**
- **P05 29 Dec is now Blocked.** It was open yesterday as the £1,788 +300% min 1 gap-blocker (a-reyhan-0912). There is no PriceLabs log entry, so it was blocked outside PriceLabs (Smoobu or a channel; who did it is NOT CHECKED). The a-reyhan-0912 "open on Airbnb at £1,367.82" part is now moot. Smoobu GET is needed to confirm it is a block and not a booking.
- **EW13 3 Jan is now Blocked.** It was open at £200, +20% min 1. There is no log entry; NOT CHECKED in Smoobu. The 3 Jan +26% proposal (a-eaglewharf-0212) is moot if the block stays.
- **SEG 3-23 Jan is open in PriceLabs** (the cancellation is registered). **Nothing has sold into 2-25 Jan** as of the 27 Dec 20:02:34Z refresh: 2-25 Jan is open at **£6,205 for 24 nights** (ctx yesterday: £6,265).

### MEDIUM

**M1. Sync: 0 open nights differ by more than £2** on every listing with a Smoobu column. Open nights per listing: P12 52, P11 49, P13 3064856 55, P05 36, P14 60, P06 19, P20 30, P04 51. P02 and P07-P10 are blocked (`prices.csv`; `kpi_pack` sync_issues empty on every ref).
- Can't be verified: 3090701, SEG, EW13 and EW19 have no Smoobu column, and P03 is Channex.
- P05 18-24 Apr and P20 26-28 Feb are outside the files.

**M2. Floor and ceiling** (60 nights, 29 Dec-26 Feb; the 180-night share is NOT CHECKED)
- **P14: 60 / 60 at the £536 minimum (100%)**. Special setup: numbers only.
- **P06: 1 / 19 at the £200 floor (5.3%)**, on 10 Jan, after Reyhan's -2%.
- Every other listing: 0 at min, 0 at max.

**M3. Base vs market** (`data/snapshots/2026-12-27/market.csv`, bedroom-matched; bases unchanged; average over the open nights 29 Dec-27 Jan)

| Listing | Base | P50 | P75 | Base vs P50 | vs P75 | Avg open | Avg vs P50 | Open nights under P25 |
|---|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 173 | 206 | +70.5% | +43.2% | EW19 £341 (1 n); EW13 none open | +97.1% | 0 |
| P12 | 299 | 206 | 241 | +45.1% | +24.1% | £194.23 (22 n) | -5.7% | 0 |
| P20 | 330 | 251 | 318 | +31.5% | +3.8% | £225.83 (12 n) | -10.0% | 0 |
| P13 | 270 | 214 | 258 | +26.2% | +4.7% | £154.44 / £165.64 (25 n) | **-27.8% / -22.6%** | 25 / 25 |
| SEG (3-bed) | 450 | 388 | 490 | +16.0% | -8.2% | £256.69 (26 n) | **-33.8%** | 25 |
| P04 | 200 | 175 | 220 | +14.3% | -9.1% | £123.95 (21 n) | **-29.2%** | 21 |
| P05 (4-bed) | 580 | 559 | 689 | +3.8% | -15.8% | £344.60 (15 n) | **-38.4%** | 15 |
| P11 | 286 | 283 | 329 | +1.1% | -13.1% | £156.84 (25 n) | **-44.6%** | 25 |
| P06 | 357 | 418 | 528 | -14.6% | -32.4% | £230.62 (16 n) | **-44.8%** | 16 |

- P01-P03, P07-P10 and P14 have no market row: UNKNOWN (`market.csv`).

**M4. Min stay** (`raw/prices_*.json`; `get_customizations`; policy 2-3 nights, 5 from 2+ months, 7 from 4+ months)
- **Can't be sold as an arrival** (min stay longer than the open run):
  - EW13 28 Dec (C2)
  - P20 20-21 Feb (new), 7 Jan (£204, min 2, run 1) and 30 Jan (£245)
  - P06 11-12 Jan (£205 / £243) and 29-30 Jan (£244 / £243)
  - P05 11 Jan (£333), 27-28 Jan (£325 / £337) and 5 Feb (£418)
  - P11 30-31 Jan (£218 / £177)
  - P04 13-14 Jan (£122 / £125): 3-night rule (`listing_facts.P04`), no change proposed
- **Gap-fill (t-gapfill-2012) would sell:**
  - EW13 28 Dec min 1
  - P20 20 Feb min 2 / 21 Feb min 1, 7 Jan and 30 Jan min 1
  - P06 11 Jan min 2 / 12 Jan min 1, 29 Jan min 2 / 30 Jan min 1
  - P05 11 Jan, 28 Jan and 5 Feb min 1; 27 Jan min 2
  - P11 30 Jan min 2 / 31 Jan min 1
  - `kpi_pack` `gaps` is empty on every ref.
  - SEG 2 Jan is no longer an orphan.
- **Min 4+ on open nights inside 2 months:** P04 25 (1-25 Feb, against its 3-night rule), P14 24 (special setup), P20 11, SEG 10, P13 9 each. P05 and P06 now have 0: Reyhan's saves set min 3.
- **Settings against the policy:**
  - P20's min-stay profile is weekday 3 / weekend 4 within 90 days, 4 / 5 to 120, 5 / 6 to 240, 6 / 7 to 365. So it is **4 at weekends inside 2 months (policy 2-3)**, 3-4 at 2-3 months (policy 5) and 4-6 beyond 4 months (policy 7).
  - P05's profile is 3 / 4 default, 5 beyond 90 nights, 7 beyond 120 and **10 beyond 180 (policy 7)**.
  - On 26 Feb (60 days out) min is 3-5 on every open listing, against the policy's 5.
- **Min 1:** P20 16 Jan £303 (+50%), EW19 30 Dec £341.

**M5. Listing hygiene** (`get_listing_data` today vs `data/id_map.json`)
- 23 listings, all with push on, none hidden.
- **P02 Vrbo `_ca1c…`:** push on, last push 24 Feb 2026 07:31:33Z (307 days). Medium, because P02 is blocked on purpose (t-p02-vrbo). Keep or remove?
- **Vrbo copies push separately:** P11 `_7fd3…` (28 Dec 06:57:06Z), P12 `_386e…` (27 Dec 08:26:52Z), P13 `_3d48…` (27 Dec 08:55:38Z). Are they live on Vrbo?
- **P13 3090701 still follows 3064856 for DSOs** (t-p13-parent-2712). Is the parent link intended?
- Same coordinates: P13 3064856 / 3090701 are one flat (policy). EW13 / EW19 are two flats at 51.534603, -0.0905508 (carried).
- P03 is priced via Channex (`confidence: check`).
- `_unmatched`: the three Marylebone Vrbo ids are absent from PriceLabs. The 7 `pricelabs_other` ids in id_map are also no longer in PriceLabs (a-tidy).
- P15-P19 have no PriceLabs listing (t-unmapped). SEG, EW13 and EW19 are in PriceLabs but not in id_map (a-tidy).
- **1455 (unsynced Barking Airbnb copy), day 59:** no PriceLabs listing, so PriceLabs can't close it (t-p04-doublebook). The 2 Jan stay is 5 days away.

**M6. Min / base vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 07:42Z; out of date). No change since yesterday; `listings.csv` base / min / max are unchanged.
- Min differs only on P14: 536 vs 400.
- Base differs on P01 253 / 230, P04 200 / 220, P05 580 / 455, P06 357 / 340, P09 176 / 160, P11 286 / 260, P12 299 / 270, P13 270 / 235, P14 565 / 475.
- P20, SEG, EW13 and EW19 are not in the pack.

**M7. Overrides that pin prices or floors**
- All DSOs read or logged today are percentages; there are no fixed prices. P20 18-21 Feb is a min-stay-only row.
- Pins:
  - P20 16 Jan +50% min 1 (£303)
  - EW13 27-28 Dec -15% min 2
  - P14 floor £536 (60 / 60)
  - P06 floor £200 (10 Jan)
- 3090701 long-running rows:
  - 28 Dec-1 Jan -3% min 4-5 (since 17 Oct)
  - 2 Jan -5% min 3
  - 3-7 and 10-14 Jan -8% min 2 (21 Dec 00:15:57-00:16:02Z)
  - 8-9 and 15-31 Jan -8% min 3 (26 Dec)
  - 1-28 Feb -5% (9 Dec)
- **P05 29 Dec +300% blocker is moot**: the night is now Blocked (H5).

**M8. `listing_data` occupancy changes since 27 Dec, classified**
- **Sale (registered late):** P20 next_30 53% -> 67% (17-21 Jan; 22-28 Feb is beyond 30 days).
- **Calendar change (block, not a sale):**
  - P05 next_7 86% -> 100% (29 Dec Blocked, H5)
  - EW13 next_30 87% -> 93% (3 Jan Blocked)
- **Window roll:**
  - P06 next_7 86% -> 100% (26 Dec dropped out)
  - P12 71% -> 86% (window 27 Dec-2 Jan: 28 Dec-2 Jan inside the 28 Dec-6 Jan stay, 27 Dec open)
  - EW13 next_7 57% -> 71% (26 Dec out, 2 Jan booked in)
  - SEG next_7 100% -> 86% (open 2 Jan entered the window)
  - P11 27% -> 23%, P13 27% -> 23%, P04 37% -> 33%
- **Did they sell on 27 or 28 Dec?**
  - **P12: no.** 27 Dec (+15% min 1) was open at the 27 Dec 08:10:35Z refresh; there is no new reservation.
  - **P11: no.**
  - **EW13: no.** 27 Dec was still open at 20:02Z (Reyhan saved -15% on it); 28 Dec is open live.
  - **SEG: no sale into 2-25 Jan.**
  - **P14: no sale on 29 Dec-26 Feb** (60 / 60 available in `prices.csv`). 27-28 Dec is NOT CHECKED (P14 not refreshed since 27 Dec 06:52Z).
  - `reservations.csv` has +2 rows only: P20 22-28 Feb and P05 18-24 Apr.

### Morning wave check (one `get_listing_data` call, my last call, about 06:59Z; evidence only)
- **Today's job so far, no save at any level:**
  - P02 00:12:39, P03 04:59:43
  - EW19 06:31:54, P04 06:32:59, P08 06:38:23
  - P07 06:39:45, P10 06:39:49, P01 06:39:52, P09 06:40:06 (all in the 06:53Z snapshot)
  - **Vrbo P11 06:57:06** (refresh 06:51:46; after the snapshot)
- **Not yet pushed today at read time:**
  - **P14 27 Dec 06:52:31 (stale, C1)**
  - P11 07:30:06, P13 x2 08:10:35 / 37, P12 08:10:36
  - P05 / P06 / P20 / SEG / EW13 27 Dec 20:00:11-20:03:25 (the save pushes)
  - Vrbo P12 08:26:52, Vrbo P13 08:55:38, P02 Vrbo 24 Feb 2026
- **Start times:** 26 Dec 06:44:22Z, 27 Dec 06:31:54Z, **28 Dec 06:31:54Z**.
- **Read coincidence:** my PriceLabs reads today (logs, P05 and EW13 prices, 3090701 DSOs, P20 / P05 / P13 customizations) did not touch P07, P10, P01, P09, P04, P08 or EW19, yet those were pushed. Exact call times were not recorded, and other agents' call times are NOT CHECKED.

```json
{"findings":[
{"ref":"P14","severity":"critical","finding":"Push stale: last push 27 Dec 06:52:31Z = 24h06m24s at 06:58:55Z, not in today's job so far (started 06:31:54Z). Smoobu still = PriceLabs (60/60 open nights at £536), so no mispricing yet; any sale or calendar change since is not in PriceLabs. Check P14 sync status after 07:00Z","source":"get_listing_data ~06:59Z; listings.csv; prices.csv"},
{"ref":"EW13 (3593000)","severity":"critical","finding":"28 Dec (tonight) still unsellable: live price £229 (user_price £243, uncustomized £262), min 2, 29 Dec check-in. Reyhan's 27 Dec 20:02:51Z save set 27-28 Dec -15% min 2 (price -£41 vs £270); proposal min 1 at £270 (a-reyhan-2112 / t-gapfill-2012) not applied and lapses tonight","source":"get_listing_prices 3593000 28-29 Dec; get_user_logs listing"},
{"ref":"P05 SEG EW13 P06 P20","severity":"high","finding":"Reyhan's login, 12 saves 27 Dec 19:59:07-20:03:06Z (one IP address on one login), confirm or revert: P05 4-7 Jan -15% (£1,328 -> £1,245), 24-28 Jan -15% (£1,761 -> £1,698), 2-3 Feb -8% (£762 -> £717), 11-25 Feb -1% (13-16 Feb £1,636 vs Valentine +10% proposal); SEG 2-30 Jan -5% min 3 (24-30 Jan £1,948 -> £1,758; 2 Jan min 3 vs proposal min 1 and hold); EW13 8-28 Feb -5% (8-25 Feb £3,909 -> £3,638) vs proposal 0%; EW13 27-28 Dec -15% min 2; P06 4-10 / 21-30 Jan -2% (10 Jan at £200 floor); P20 16 Jan +25% then +50% min 1 (£213 -> £303; min 1 matches the proposal, the +50% does not); P20 18-21 Feb min 3. 0 group, 0 account entries","source":"get_user_logs listing/group/account; raw/prices_*.json 27 vs 28 Dec"},
{"ref":"P20 P05 P06 EW13 SEG","severity":"high","finding":"Refresh rule day 41: P20 (36h36m25s), EW13 (36h20m17s), P05 (24h03m10s), P06 (24h03m31s) and SEG skipped the 27 Dec automatic job and were pushed only 16-32 s after Reyhan's saves at 20:00:11-20:03:25Z. Wave 27 Dec 07:30:06-08:55:38Z (P11, P12, P13 x2, Vrbo x3) automatic; 28 Dec 00:12:39-06:57:06Z automatic. 13/19 at or under 24 h interval","source":"raw/listing_data.json 27/28 Dec; get_listing_data; get_user_logs"},
{"ref":"P20 P05","severity":"high","finding":"P20 17-22 Jan (ADR £173.74) and 22-28 Feb (booked 27 Dec, ADR £145.44 = £174.53/1.20) registered only at the 27 Dec 20:01:45Z save-driven refresh. 22-25 Feb paid 4 x £174.53 = £698.13 = 0.795 of Smoobu £878, 0.691 of Standard x1.15 (Booking.com layers kept). New unsellable 20-21 Feb (£252 / £239, min 3, run 2/1). P05 18-24 Apr not registered (refresh 27 Dec 20:00:09Z): 18-23 Apr £3,737 live; paid £2,858.79 = 0.765; 12% early booking x 10% LOS = 0.792 leaves £100.91 unexplained (estimate); min stay 5 fits policy at 111 days","source":"raw/prices_3547481.json; get_listing_prices 3166592 16-25 Apr; reservations.csv; data/snapshots/2026-12-27/prices.csv"},
{"ref":"P13","severity":"high","finding":"t-p13-parent-2712 not applied: 3090701 DSO rows carry the parent's 26 Dec 19:56:12/16Z save times; 16 open nights priced identically 12 Jan-26 Feb (12 Jan £157/£157, 15 Jan £163/£163) against policy twin_listings. Unlogged engine 3-11 Jan: 3064856 £1,348 -> £1,236 (-£112), 3090701 £1,584 -> £1,523; twins 3 Jan £138 vs £170","source":"get_listing_date_overrides 3090701; raw/prices_3064856/3090701.json 27 vs 28 Dec; get_customizations 3064856"},
{"ref":"P05 P20","severity":"high","finding":"OBA Market Driven (proposal 5) not applied: both P05 and P20 show 'Aggressive' (0-15 day band -30% at 10% occupancy, -20% at 30-40%). P20 last-minute: none within 15 days; P05: 1% gradual within 15 days. Proposals not applied: P11 3-14 Jan -5% (still -10%, £1,782), P11 30/31 Jan min 2/1 (3/3), a-discount-cut (no cut removed; 9 new or deeper rows), a-reyhan-2712 P05 (deeper), t-feb-compression (P05 17-18 Feb £811); t-p13-monthly25-0512, SEG 20% offer and 1455 not visible in PriceLabs","source":"get_customizations 3166592/3547481; get_user_logs; raw/prices_*.json"},
{"ref":"P20 P13 P03 EW19","severity":"high","finding":"Unlogged engine 27 -> 28 Dec outside saved ranges: P20 +£277 on 23 nights (22-30 Jan, 7-17 Feb; after the bookings registered, OBA inference); P13 3064856 -£193, 3090701 -£163; P03 Channex -£160 (29 Dec-2 Jan -£10 to -£16/n); EW19 -£93 (21-25 Feb); P04 -£55; P05 -£49 (11 Jan £392 -> £333); P06 -£33 (11 Jan £240 -> £205); SEG -£33; P12 -£17; P11 -£17","source":"raw/prices_*.json 2026-12-27 vs 2026-12-28"},
{"ref":"P05 EW13 3588993","severity":"high","finding":"Calendar changes with no PriceLabs log: P05 29 Dec now Blocked (was the £1,788 +300% min 1 blocker; Smoobu cause NOT CHECKED); EW13 3 Jan now Blocked (was £200 +20% min 1). SEG 3-23 Jan open in PriceLabs; nothing sold into 2-25 Jan at 27 Dec 20:02:34Z (24 n, £6,205)","source":"raw/prices_3166592/3593000/3588993.json 27 vs 28 Dec; get_user_logs"},
{"ref":"Portfolio","severity":"medium","finding":"Sync: 0 open nights over £2 on every listing with a Smoobu column (unverifiable: 3090701, SEG, EW13, EW19, P03). Floor: P14 60/60 at £536 (special setup), P06 1/19 at £200 (10 Jan), others 0 at min/max. Avg open 29 Dec-27 Jan vs P50 (27 Dec market.csv): P06 -44.8%, P11 -44.6%, P05 -38.4%, SEG -33.8%, P04 -29.2%, P13 -27.8%/-22.6%, P20 -10.0%, P12 -5.7%; bases EW +70.5%, P12 +45.1%, P20 +31.5%","source":"prices.csv; kpi_pack; raw/prices_*.json; data/snapshots/2026-12-27/market.csv"},
{"ref":"Portfolio","severity":"medium","finding":"Unsellable arrivals: EW13 28 Dec; P20 20-21 Feb, 7 Jan, 30 Jan; P06 11-12 Jan, 29-30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; P11 30-31 Jan; P04 13-14 Jan (3-night rule). Min 4+ inside 2 months: P04 25, P14 24, P20 11, SEG 10, P13 9 each. P20 min-stay profile weekend 4 within 90 days (policy 2-3), 3-4 at 2-3 months (policy 5); P05 10 nights beyond 180 (policy 7)","source":"raw/prices_*.json; get_customizations 3547481/3166592"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 1455","severity":"medium","finding":"23 listings push on, none hidden; P02 Vrbo last push 24 Feb 2026 (307 d); Vrbo copies push separately (P11 28 Dec 06:57:06Z, P12 27 Dec 08:26:52Z, P13 08:55:38Z); 3090701 still a DSO child of 3064856; _unmatched Marylebone Vrbo ids and 7 pricelabs_other ids absent; SEG/EW13/EW19 not in id_map; P15-P19 no listing; 1455 day 59 has no PriceLabs listing (2 Jan stay in 5 days)","source":"get_listing_data; get_listing_date_overrides 3090701; data/id_map.json"}
],
"gaps":["28 Dec (tonight) not in the price files; only EW13 28 Dec read live","No market.csv for 28 Dec; 27 Dec file used; get_listing_neighborhood_market not called","180-night floor/ceiling NOT CHECKED (60-night files)","last_date_pushed keeps only the latest push: intervals are upper bounds","P05 29 Dec and EW13 3 Jan blocks: who/why NOT CHECKED (no PriceLabs log; Smoobu GET not done)","P20 26-27 Feb pre-booking prices and P05 April Smoobu rates not in prices.csv; P05 Airbnb breakdown NOT CHECKED","PriceLabs ADR read as Smoobu/1.20 (P20 22-28 Feb matches exactly) is an inference about PriceLabs' basis","No Smoobu column for 3090701, SEG, EW13, EW19; P03 is Channex","DSOs not re-read on P04, P05, P06, P11, P12, P20, SEG, EW13, EW19, 3064856 (logs used); previous values before the 27 Dec saves come from yesterday's section, not the log","Customizations read only on P20, P05, P13 3064856","P13 3-11 Jan engine cause is an inference (OBA / Booking Recency)","Airbnb Monthly (t-p13-monthly25-0512), SEG Booking.com 20% offer and 1455 not visible in PriceLabs","P14 27-28 Dec sales NOT CHECKED (no refresh since 27 Dec 06:52Z)","My exact PriceLabs call times and other agents' call times NOT CHECKED"]}
```

Data gaps:
1. 28 Dec (tonight) is not in the price files. Only EW13 28 Dec was read live.
2. There is no `market.csv` for 28 Dec. I used the 27 Dec file and did not call `get_listing_neighborhood_market`.
3. The 180-night floor/ceiling share is NOT CHECKED: the files cover 60 nights.
4. `last_date_pushed` keeps only the latest push, so every interval is an upper bound.
5. The P05 29 Dec and EW13 3 Jan blocks have no PriceLabs log entry. Who made them, and why, is NOT CHECKED (no Smoobu GET).
6. P20 26-27 Feb pre-booking prices and P05 April Smoobu rates are not in `prices.csv`. The P05 18-24 Apr Airbnb breakdown is NOT CHECKED.
7. Reading PriceLabs ADR as Smoobu / 1.20 is an inference (P20 22-28 Feb matches exactly).
8. There is no Smoobu column for 3090701, SEG, EW13 or EW19. P03 is Channex.
9. DSOs were re-read only on 3090701. Today's values come from the logs; the values before the 27 Dec saves come from yesterday's section.
10. Customizations were read only on P20, P05 and P13 3064856.
11. The cause of the P13 3-11 Jan engine cut is an inference (OBA or Booking Recency).
12. The Airbnb Monthly discount (t-p13-monthly25-0512), the SEG Booking.com 20% offer and 1455 are not visible in PriceLabs.
13. P14 sales on 27-28 Dec are NOT CHECKED: P14 has not been refreshed since 27 Dec 06:52Z.
14. My exact PriceLabs call times, and other agents' call times, are NOT CHECKED.
