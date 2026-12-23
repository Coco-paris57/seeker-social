## PriceLabs audit (D = 2026-12-23)

**Sources**
- Snapshot `data/snapshots/2026-12-23/`: `prices.csv` (24 Dec-21 Feb; **23 Dec, tonight, is not in the file**), `listings.csv`, `raw/listing_data.json` (23 listings), `raw/prices_<id>.json` (19 listings). Day-on-day comparison is against `data/snapshots/2026-12-22/raw/`; the overlap is 24 Dec-20 Feb.
- Market: **there is no `market.csv` for 23 Dec** (`kpi_pack.missing.market` = "empty"). The 22 Dec file `data/snapshots/2026-12-22/market.csv` is used instead and labelled as such.
- KPI pack: `reports/2026-12-23/kpi_pack.json`. `sync_issues` is empty on every ref, and `market_percentiles` is null on every ref.
- **Live PriceLabs reads.** All were read-only, one call per message, and all returned 200:
  - `get_user_logs` at listing level (22-23 Dec: 0 entries; from 21 Dec: 24 entries, the last at 21 Dec 12:06:39Z), group level (0) and account level (0)
  - `get_listing_date_overrides` for EW13 3593000 and P11 3064196
  - `get_listing_prices` for EW13 on 23-24 Dec
  - `get_customizations` for SEG 3588993 (seasonality, booking recency, occupancy, last-minute, min stay; `toggled_on` false)
- **Not called:** any write, sync, refresh or nudge tool.

### Activity log since 22 Dec 07:00Z: no entries at any level
- **Listing level has 0 entries for 22-23 Dec.** The query from 21 Dec returns the 24 known entries (all Reyhan, user 209350). The last one is the P11 Vrbo copy at **21 Dec 12:06:39Z**.
- Group level: 0. Account level: 0.
- **Base, min and max are unchanged on all 23 listings** (`listings.csv` 22 vs 23 Dec).
- **No DSO was updated after 21 Dec 12:06:38Z** on the two listings read live:
  - EW13: latest `updated_at` is 21 Dec 11:15:55Z.
  - P11: latest `updated_at` is 21 Dec 12:06:38Z.
- **So nobody made a logged change between yesterday's run and today's.** There is no new Reyhan edit to put to "confirm or revert". The open ones are carried below (H3). The login point from 21 Dec stands: a third IP address on one login (a-reyhan-2112). Nothing new was added to it today.

### The 22 Dec 18:38-18:52Z push wave: no logged change behind it; whether a person or an automatic job triggered it is UNKNOWN
**What the data shows:**
- **19 listings were refreshed and pushed one after another, 18:38:56Z to 18:52:01Z.** Each was refreshed 1-2 s before its push, the same pattern as the nightly sync. The order:
  - SEG 18:38:57
  - EW19 18:39:00
  - P12 Vrbo `_386e…` 18:40:04
  - P04 18:41:00, P20 18:41:01, EW13 18:41:06
  - P13 3064856 18:44:56 / 3090701 18:45:02
  - P05 18:45:04, P06 18:45:10
  - P14 18:46:20, P07 18:46:57
  - P10 18:47:03, P01 18:47:05, P09 18:47:30, P08 18:47:58
  - P13 Vrbo `_3d48…` 18:49:10 (refreshed 18:43:56)
  - P11 18:49:42
  - P11 Vrbo `_7fd3…` 18:52:01
- **It includes the blocked listings P01, P07, P08, P09 and P10.** No one edits these. They normally push at 04:30-05:30Z.
- **Not in it, or overwritten later:** P02 2999946, P12 2699998, the P02 Vrbo copy and P03 (Channex, pushed 23 Dec 06:35:49Z).
- **There is no log entry at listing, group or account level.** No base, min, max or DSO change was made.
- The wave moved prices through the **uncustomized** (market) price, not through any setting (H4).

**Why it cannot be called a person or an automatic job:**
- Points to a job: there is no log entry, and the blocked listings are included.
- Points to a person: it ran at an unusual hour (not the 00:12Z slot). Also, the action list of `get_user_logs` does not include a dashboard "Sync Now / refresh all", and it does not include account-level customization saves. Either would leave no entry.
- The same gap exists for the unlogged P20 and P04 refresh-and-push on 21 Dec at 08:07Z and 08:15Z.
- **Question for PriceLabs support:** what triggered the 22 Dec 18:38:56Z refresh on 3588993? Ask the team as well: did anyone press Sync Now or save an account-level setting at about 18:38Z?

### Did the nightly 00:12-00:31Z wave run? Only for P02 and P12
- **P02 2999946: 23 Dec 00:11:55Z** (23h59m23s after 22 Dec 00:12:32Z).
- **P12 2699998: 23 Dec 00:21:48Z** (23h53m06s after 22 Dec 00:28:42Z), with no save behind it (handback, C1).
- These two are the live listings that are not in the evening wave.
- The P12 Vrbo copy was refreshed at 00:16:17Z but not pushed (last push 18:40:04Z).
- **Every listing pushed at 18:38-18:52Z was skipped**, and so was the usual 04:30-05:30Z wave for P01, P07-P10 and P14.
- This is the second night that fits a per-listing cycle of about 24 h counted from the last push, rather than a fixed nightly time (inference). At 07:00Z every live listing is 6h38m to 12h21m old.

### Push freshness and the refresh rule (t-pl-push-1811, day 36)
The strict rule is: pushed by 07:00Z, and less than 24 h since the previous push. Only the latest push is stored, so any push on 22 Dec between 06:53Z and the wave is lost, and the intervals below are upper bounds.

**Result: 14 of 19 non-Vrbo listings pass on recorded data** (yesterday 12/19).

**Fail on the interval:**

| Listing | Previous push | This push | Interval |
|---|---|---|---|
| P20 3547481 | 21 Dec 08:07:16Z | 22 Dec 18:41:01Z | **34h33m45s** |
| P04 3562176 | 21 Dec 08:15:30Z | 18:41:00Z | **34h25m30s** |
| EW13 3593000 | 21 Dec 11:16:26Z | 18:41:06Z | **31h24m40s** |
| P11 3064196 | 21 Dec 12:07:06Z | 18:49:42Z | **30h42m36s** |
| P03 Channex | 22 Dec 02:59:40Z | 23 Dec 06:35:49Z | **27h36m09s** (intentional block) |

**Vrbo copies:**
- P13 `_3d48…`: **42h19m29s**
- P11 `_7fd3…`: 30h41m19s
- P02 `_ca1c…`: last push 24 Feb 2026 (302 days; M5)

**Age at 07:00Z:** under 24 h on 22 of 23 listings. The P02 Vrbo copy is the exception.

---

### CRITICAL

**C1. P12 Mile End is still fully on sale after the handback, day 20** (`handbacks.P12`, a-p12-handback-0412).
- **51 open nights, £10,741:**
  - 24-27 Dec: 4 nights, £1,105 (268 / 266 / 281 / 290)
  - 6 Jan-21 Feb: 47 nights, £9,636
- Smoobu equals PriceLabs on every night.
- **It was pushed again by the nightly sync at 23 Dec 00:21:48Z, with no save.** It is one of only two live listings the nightly pushed.
- **27 Dec (£290, min 2) is still a one-night run before the 28 Dec check-in.**
- Engine, with no override change: **+£59 on 37 of 50 nights**.
  - 24 Dec 260 -> 268
  - **7 Jan 191 -> 210**
  - 22 Jan 212 -> 202
- Source: `prices.csv`; `raw/prices_2699998.json`; `listings.csv` `last_push`; `get_user_logs`.
- **Check:** Corentin's handback decision. Then PriceLabs > 2699998 and `_386e…` > Sync toggle, or close everything from 24 Dec except 28 Dec-5 Jan in Smoobu.

### HIGH

**H1. Push rule and unexplained trigger** (t-pl-push-1811, day 36). This combines the wave, the nightly and freshness sections above.
- The evening wave has no logged trigger. The nightly ran only for P02 and P12.
- **Interval fails on recorded data:** P20 34h33m, P04 34h25m, EW13 31h24m, P11 30h42m, P03 27h36m, and the P13 Vrbo copy 42h19m.
- Sync is clean (M1), so nothing is mispriced in Smoobu at 07:00Z.
- **Check:** PriceLabs > Account > Sync settings (sync time and frequency). Ask support for the trigger of the 22 Dec 18:38:56Z refresh, and of the 21 Dec 08:07:15Z (P20) and 08:15:28Z (P04) refreshes. Corentin to state the rule: a fixed nightly time, or every listing within 24 h.

**H2. Yesterday's proposals: none applied.** There are 0 log entries after 21 Dec 12:06:39Z; the live DSOs and today's prices agree.

| Proposal | Status | Evidence |
|---|---|---|
| EW13 22 Dec 0% / 22-26 Dec min 2 / 28 Dec min 1 | **Not applied** | Live DSO: 22-23 Dec still -10% min 3 (updated 21 Dec 11:15:40Z); 24-26 Dec +5% min 3; **28 Dec min 2** (updated 20 Dec 11:23:35Z) before the 29 Dec check-in (£273). 22 Dec outcome: not in my sources (Smoobu GET, occupancy/channel) |
| P11 30 Jan min 2 / 31 Jan min 1 | **Not applied** | Live DSO 15 Jan-28 Feb -2% **min 3** (21 Dec 12:06:38Z). 30-31 Jan £214 / £171, min 3, on a 2-night run before the 1 Feb check-in: unsellable as arrivals |
| a-reyhan-2112 | **Not applied** | EW13 8-28 Feb **-3% still live** (created 21 Dec 11:15:55Z); 8-21 Feb priced £210-232. P11 -2% (recognise) still live |
| a-reyhan-2012 | **Not reverted** | P05 4 Jan £404 vs uncustomized £470, with 4-9 and 12-31 Jan -8% min 3 still in force (no log entry); P04 1-21 Feb still min 4 (prices); SEG 31 Dec £674 / 1-2 Jan £525 / £519 (prices; no SEG log entry since 21 Dec 00:17:21Z) |
| a-discount-cut | **No further change** | P11 3-14 Jan still -5% (live DSO, updated 16 Dec / 7 Dec); P04 Jan / P20 3-7 and 16-27 Jan: no log entry |
| t-scott-ellis-2011 | **Not applied** | 29 Dec-2 Jan **669 / 656 / 674 / 525 / 519 = £3,043** (yesterday £3,040, +£3 engine). The revert would give about £3,157 (estimate, carried) |
| t-p13-monthly25-0512 | **Not visible in PriceLabs** | The Airbnb Monthly discount is a Smoobu / Airbnb setting. NOT CHECKED here (channel) |

**H3. Reyhan's open edits that conflict with standing decisions: confirm or revert** (carried; nothing new since 21 Dec 12:06:39Z)
- **EW13 8-28 Feb -3%** (a-reyhan-2112). It is a PriceLabs cut against "cut PriceLabs discounts". It is still live on 14 open nights, 8-21 Feb.
- **EW13 23 Dec (tonight) -10% min 3.** It is **open and unsold at £184** (live `get_listing_prices`, refreshed 22 Dec 18:41:05Z; yesterday £179). Tonight starts a 6-night open run, 23-28 Dec, and min 3 still blocks 1-2 night stays from tonight. Smoobu's rate for tonight is NOT CHECKED.
- Still live from a-reyhan-2012 / 1912 / 1612: P05 Jan -8%, P04 Feb -5% min 4, P04 4-31 Jan -10% min 3, P20 3-7 Jan -5%, SEG 31 Dec +10% / 1-2 Jan -5%, P13 10-14 Jan -8%.

**H4. Unlogged engine moves at the 18:38-18:52Z wave** (open nights on both days, 24 Dec-20 Feb, `raw/prices_*.json` 22 vs 23 Dec). There is no setting change behind them; the uncustomized price moved.
- **P11: -£77 on 27 nights.**
  - **24-25 Dec 230 / 238 -> 218 / 227 (-£23)**; uncustomized 196 -> 176 and 209 -> 195
  - **21 Jan 186 -> 165 (-£21)**
  - 3-5 Jan -£27
  - 6 Jan 143 -> 161 (+£18)
  - 20 Feb 255 -> 227
- **P04: +£76 on 46 of 48 nights.**
  - **6 Jan 116 -> 146 (+£30**, uncustomized 124 -> 165)
  - 21 Jan 132 -> 126
  - 20 Feb 202 -> 172
  - Every other night +£1-3
- **P05: -£62 on 27 nights.** The 29 Dec blocker went 2,198 -> 2,181; the rest is -£1-3 a night.
- **P20: -£9 on 31 nights.**
  - 4 Jan +18, 16 Jan +13, **21 Jan +21**
  - 6 Jan -11, 20 Feb -31
- **P13:** 3064856 +£31 on 29 nights, 3090701 +£66 on 45 nights (+£1-3 each). The twins still differ on 3-6 Jan (189 / 182 / 177 / 177 vs 204 / 196 / 191 / 190).
- **SEG: +£31 on 29 nights.** 2 Jan 514 -> 519, 5 Feb 330 -> 324, 14 Feb +5. The NYE slide stopped.
- **EW13: -£4.** 24-27 Dec +£8; February -£1-3.
- **P12: +£59 (C1).** P06 24 Dec 352 -> 351. EW19 30 Dec 325 -> 326.
- The 20 Feb drops on P04, P11 and P20 (-£28 to -£31) hit the last date of yesterday's file. Their cause is NOT CHECKED.
- **Check:** PriceLabs > 3064196 > price reason for 24-25 Dec and 21 Jan; 3562176 for 6 Jan.

**H5. SEG 3588993 customizations** (live read; t-pl-1819dec-0412)
- **Seasonality customization: off.** So the "seasonality -17%" on 1 Jan (22 Dec reason) is PriceLabs' own seasonality, not a custom profile.
- **Booking Recency: on, default.** This means 5% after 15 days without a booking, rising to 15% at 45 days, applied to the next 30 days.
  - SEG's latest `booked_date` in the price file is **10 Dec**, so recency starts on about 25 Dec (inference). Bookings outside the 60-day file are not seen.
- Occupancy profile: Market Driven. Last-minute: 0% within 28 days.
- **Min-stay profile:**
  - Weekday 3 / weekend **4** within 90 nights
  - 4 / 5 within 120 nights
  - 5 / 6 within 240 nights
  - 6 / 7 within 365 nights
- Against the pack rule (2-3 nights; 5 from 2+ months ahead; 7 from 4+ months):
  - Weekends inside 2 months are 4. **15 open SEG nights have min 4**, including 29-30 Dec.
  - From 4 months ahead, SEG asks 5-6 where the rule says 7.
  - SEG is not in the info pack, so whether the pack rule applies to it is a question for Corentin.
- **Check:** recency off on SEG (t-pl-1819dec-0412 asks this), and the min-stay profile vs the pack rule.

### MEDIUM

**M1. Sync: 0 open nights with a gap over £2** on P12 (51 open nights), P11 (46), P13 3064856 (50), P05 (32), P14 (60), P06 (3), P20 (35) and P04 (49). Sources: `prices.csv`; `kpi_pack` `sync_issues` empty.
- **The wave's new prices reached Smoobu.** Examples:
  - P04 6 Jan: £146 PriceLabs / £146 Smoobu (yesterday £116 / £116)
  - P11 24 Dec: £218 / £218
  - P04 20 Feb: £172 / £172
- **Sync cannot be verified on:**
  - 3090701 (50 open nights), SEG (34), EW13 (20) and EW19 (2): there is no Smoobu column.
  - P03: Channex.
- The likely causes of a mismatch (sync off, manual Smoobu override, DSO, push failure) do not apply today: there is no mismatch.

**M2. Floor and ceiling** (60-night window, 24 Dec-21 Feb; **the 180-night share is NOT CHECKED**)
- **P14: 60/60 at the £565 minimum** (special setup: numbers only).
- Every other listing: 0 nights at min and 0 at max (`kpi_pack` `bounds`; own count).
- Closest to the floor:
  - P20 24 Jan £203 vs £180 (1.13x)
  - P11 10 Jan £144 vs £120 (1.20x)
  - EW13 3 Jan £183 vs £150 (1.22x)
  - P04 9 Jan £116 vs £90 (1.29x)

**M3. Base vs market** (22 Dec `market.csv`, bedroom-matched; base unchanged on every listing)

| Listing | Base | P50 | P75 | vs P50 | vs P75 | Average open price next 30 | vs P50 |
|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 173 | 211 | +70.5% | +39.8% | EW13 £227.33 (6 nights, own calculation, 24 Dec-22 Jan) | +31.4% |
| P12 | 299 | 205 | 236 | +45.9% | +26.7% | £209.38 (21 nights, own calculation) | +2.1% |
| P20 | 330 | 249 | 321 | +32.5% | +2.8% | £233.55 (`kpi_pack`) | -6.2% |
| P13 | 270 | 217 | 259 | +24.4% | +4.2% | £167.11 (`kpi_pack`) | **-23.0%** |
| SEG (3-bed) | 450 | 385 | 480 | +16.9% | -6.3% | £608.60 (5 NYE nights) | - |
| P04 | 200 | 172 | 217 | +16.3% | -7.8% | **£125.33** (`kpi_pack`) | **-27.1%** |
| P05 (4-bed) | 580 | 566 | 702 | +2.5% | -17.4% | £574.90 (inflated by the 29 Dec £2,181 blocker) | - |
| P11 | 286 | 290 | 331 | -1.4% | -13.6% | **£162.38** (`kpi_pack`) | **-44.0%** |
| P06 | 357 | 423 | 537 | -15.6% | -33.5% | £365.00 (3 nights) | -13.7% |

- PriceLabs recommended base changed on three listings: P12 288 -> 290, P11 278 -> 277, and P05 "Unavailable" -> **546** (vs base 580).
- P01-P03, P07-P10 and P14 have no market row: UNKNOWN.

**M4. Min stay** (`raw/prices_*.json`; policy 2-3 nights; 5 from 2+ months ahead, which starts after 21 Feb and so is outside the file)
- **Min 1:**
  - P05 29 Dec £2,181 (+300% blocker, a-reyhan-0912)
  - EW13 3 Jan £183
  - EW19 30 Dec £326
  - The last two are one-night gaps.
- **Unsellable as an arrival** (a run shorter than its min stay). Gap-fill (t-gapfill-2012) would sell these:
  - P11 30-31 Jan (min 3 on a 2-night run, £214 / £171)
  - **EW13 28 Dec (min 2, £273)**
  - SEG 2 Jan (min 2, £519)
  - P11 25 Dec (min 2, £227)
  - P20 7 Jan (£224) and 30 Jan (£238)
  - P05 11 Jan (£396), 27-28 Jan (min 3 on 2 nights, £350 / £363) and 5 Feb (£417)
  - P12 27 Dec (£290, handback)
  - P06 26 Dec (£383, numbers only)
- **Min 4 on open nights inside 2 months:**
  - **P04: 21 nights (1-21 Feb)**. This is above `listing_facts.P04`'s 3-night rule and the 2-3 policy.
  - P20: 15 (7-21 Feb)
  - SEG: 15
  - P05: 12
  - P13: 9 on each twin
  - EW13: 4
  - P14: 27 (special setup)

**M5. Listing hygiene** (`raw/listing_data.json` vs `data/id_map.json`)
- 23 listings: all push on, none hidden.
- **P02 Vrbo `_ca1c…`: push on, last push 24 Feb 2026 (302 days).** By the 24 h rule this is critical. It is held at medium because P02 is blocked on purpose (policy) and the copy has no price file. **Is the Vrbo listing live?** (t-p02-vrbo)
- **Vrbo copies push on their own:**
  - P12 `_386e…` was pushed in the wave, but not with its parent.
  - P13 `_3d48…`: 42h19m since its previous push.
  - P11 `_7fd3…`: pushed in the wave.
  - Are they live?
- **P13 3090701** is a second Smoobu listing for one flat (policy `linked_listings`). It is not a hygiene fault.
- **EW13 / EW19** share coordinates. They are two flats in one building, not a duplicate (inference from names, carried).
- **P03:** priced via Channex (`confidence: check`), pushed 23 Dec 06:35:49Z.
- **`_unmatched`:** the three Marylebone Vrbo ids (push off) are absent from PriceLabs. Remove them from `id_map`?
- **`confidence: check`:** P15-P19 have no PriceLabs listing (`kpi_pack` "No priced PriceLabs listing mapped"; t-unmapped).
- **In `id_map` but not in PriceLabs:**
  - P01 / P08 / P09 / P10 Channex copies
  - P04 Vrbo `_20df…`
  - P13 Vrbo `_d0a5…` / `_125c…`
- **In PriceLabs but not in `id_map`:** SEG 3588993, EW13 3593000 and EW19 3593001 (a-tidy).
- **1455 (the unsynced Barking Airbnb copy), day 54:** it has no PriceLabs listing, so PriceLabs cannot close 2-3 Jan.
  - On 3562176, 3 Jan is booked (£164) and 4 Jan onwards is open.
  - Whether 1455 is closed is NOT CHECKED here (t-p04-doublebook).
- **`kpi_pack` faults (a-tidy):**
  - The P12 check says "no PriceLabs prices pulled", but `prices.csv` has 60 P12 rows.
  - `market_percentiles` is null, and today there is no `market.csv`.

**M6. PriceLabs min / base / max vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 07:42Z; out of date). This is unchanged since yesterday.
- **Min:** differs only on P14 (565 vs 400, special setup).
- **Base differs on:**
  - P01 253 / 230
  - P04 200 / 220
  - P05 580 / 455
  - P06 357 / 340
  - P09 176 / 160
  - P11 286 / 260
  - P12 299 / 270
  - P13 270 / 235
  - P14 565 / 475
- **Max:** the pack's "high" column is a typical high price, not the PriceLabs cap (inference).
- P20, SEG, EW13 and EW19 are not in the pack.

**M7. Overrides that pin prices or floors** (EW13 and P11 read live; others from prices and yesterday's reads)
- All DSOs are percentages, with no fixed prices.
- **Pins:**
  - P05 29 Dec +300% min 1 (£2,181)
  - P20 26 Dec +100% min 1, behind the block (price £598, "Blocked")
  - EW13 3 Jan +20% min 1 (£183)
  - P14 at its £565 floor (special)
- **P11 min-stay pins in DSOs:**
  - 28 Dec min 5
  - 26-27 Dec and 29 Dec-1 Jan min 4
  - These dates are booked now, so they have no effect.

```json
{"findings":[
{"ref":"P12","severity":"critical","finding":"Handback day 20: 51 open nights £10,741 (24-27 Dec £1,105; 6 Jan-21 Feb £9,636) still on sale, Smoobu = PL; nightly sync pushed it again 23 Dec 00:21:48Z with no save (one of only two live listings it pushed); engine +£59 (7 Jan 191->210); 27 Dec £290 min 2 one-night run before 28 Dec","source":"prices.csv; raw/prices_2699998.json; listings.csv last_push; get_user_logs"},
{"ref":"Portfolio","severity":"high","finding":"22 Dec 18:38:56-18:52:01Z wave: 19 listings refreshed+pushed in sequence incl. blocked P01/P07-P10; 0 log entries at listing/group/account level after 21 Dec 12:06:39Z, base/min/max and DSOs unchanged: no logged change; person vs automatic UNKNOWN. Nightly 00:12-00:31Z ran only for P02 (00:11:55Z) and P12 (00:21:48Z); 04:30-05:30Z wave also skipped (per-listing ~24 h cycle, inference). Strict rule 14/19: interval fails P20 34h33m, P04 34h25m, EW13 31h24m, P11 30h42m, P03 27h36m; P13 Vrbo 42h19m (upper bounds)","source":"raw/listing_data.json last_date_pushed / last_refreshed_at 22 vs 23 Dec; get_user_logs"},
{"ref":"EW13 P11 P05 P04 SEG P20 P13","severity":"high","finding":"None of yesterday's proposals applied: EW13 22-23 Dec -10% min 3, 24-26 Dec min 3, 28 Dec min 2 (live DSO); P11 30-31 Jan still min 3 (£214/£171 unsellable); a-reyhan-2112 EW13 8-28 Feb -3% live; a-reyhan-2012 not reverted (P05 Jan -8%, P04 Feb min 4, SEG 31 Dec / 1-2 Jan); a-discount-cut no change; t-scott-ellis-2011 not applied (29 Dec-2 Jan £3,043); t-p13-monthly25-0512 not visible in PL","source":"get_user_logs; get_listing_date_overrides 3593000 / 3064196; prices.csv"},
{"ref":"EW13","severity":"high","finding":"Tonight 23 Dec open and unsold in PL at £184 (was £179), -10% min 3 (Reyhan, 21 Dec 11:15:40Z) on a 6-night open run 23-28 Dec: confirm or revert; EW13 8-28 Feb -3% (21 Dec 11:15:55Z) confirm or revert; no new Reyhan edit since 21 Dec 12:06:39Z (third IP address on one login carried)","source":"get_listing_prices 3593000; get_listing_date_overrides 3593000; get_user_logs"},
{"ref":"P11 P04 P20 P05 P13 SEG","severity":"high","finding":"Unlogged engine moves at the evening wave (uncustomized moved): P11 -£77 (24-25 Dec 230/238->218/227, 21 Jan 186->165); P04 +£76 (6 Jan 116->146); P05 -£62 (29 Dec 2,198->2,181); P20 -£9 (21 Jan +21, 20 Feb -31); P13 +£31/+£66; SEG +£31 (NYE £3,040->£3,043)","source":"raw/prices_*.json 2026-12-22 vs 2026-12-23"},
{"ref":"3588993","severity":"high","finding":"SEG: seasonality customization off; Booking Recency ON default (5%->15%; latest booked_date 10 Dec, so it starts about 25 Dec, inference); OBA Market Driven; last-minute 0%; min-stay profile 3/4 within 90 n, 4/5 within 120, 5/6 within 240, 6/7 within 365 (15 open nights at min 4 incl. 29-30 Dec) vs pack rule 2-3 / 5 / 7","source":"get_customizations 3588993; raw/prices_3588993.json"},
{"ref":"Portfolio","severity":"medium","finding":"Sync: 0 open nights over £2 on P12, P11, P13 3064856, P05, P14, P06, P20, P04; post-wave prices reached Smoobu (P04 6 Jan £146/£146); unverifiable on 3090701 (50), SEG (34), EW13 (20), EW19 (2) and P03 (Channex)","source":"prices.csv; kpi_pack sync_issues"},
{"ref":"P11 P04 P13","severity":"medium","finding":"Average open price next 30 vs 22 Dec bedroom P50: P11 £162.38 vs £290 -44.0%, P04 £125.33 vs £172 -27.1%, P13 £167.11 vs £217 -23.0%; bases EW +70.5%, P12 +45.9%, P20 +32.5% vs P50; P05 recommended base now 546 vs 580","source":"kpi_pack avg_open_price_next30; data/snapshots/2026-12-22/market.csv; listings.csv"},
{"ref":"Portfolio","severity":"medium","finding":"Unsellable arrivals: P11 30-31 Jan, EW13 28 Dec £273, SEG 2 Jan £519, P11 25 Dec, P20 7 / 30 Jan, P05 11 Jan, 27-28 Jan, 5 Feb, P12 27 Dec, P06 26 Dec; min 4 inside 2 months: P04 21 (1-21 Feb, vs 3-night rule), P20 15, SEG 15, P05 12, P13 9 each, EW13 4; min 1: P05 29 Dec, EW13 3 Jan, EW19 30 Dec","source":"raw/prices_*.json"},
{"ref":"P14","severity":"medium","finding":"60/60 open nights at £565 min (special setup, numbers only); all others 0 at min/max in 60 nights; closest P20 24 Jan £203 vs £180","source":"prices.csv; kpi_pack bounds"},
{"ref":"P02 P12 P13 P11 _unmatched SEG EW13 EW19 P15-P19 1455","severity":"medium","finding":"P02 Vrbo push on, last push 24 Feb 2026 (302 days; critical by the 24 h rule, held medium: P02 blocked on purpose); Vrbo copies push separately (P13 copy 42h19m interval; P12 copy pushed in the wave without its parent); three _unmatched Marylebone Vrbo ids absent from PL; SEG/EW13/EW19 not in id_map; P15-P19 no PL listing; 1455 day 54 has no PL listing; kpi_pack P12 check and market_percentiles faults","source":"raw/listing_data.json; data/id_map.json; kpi_pack"}
],
"gaps":["23 Dec (tonight) not in prices.csv (file 24 Dec-21 Feb); EW13 tonight read live, Smoobu rate NOT CHECKED","No market.csv for 23 Dec; 22 Dec file used","180-night floor/ceiling NOT CHECKED (60-night files)","last_date_pushed keeps only the latest push: intervals are upper bounds; pushes on 22 Dec 06:53-18:38Z unseen","Trigger of the 22 Dec 18:38-18:52Z wave (and 21 Dec 08:07Z / 08:15Z refreshes) UNKNOWN; get_user_logs does not list sync-now or account-customization actions","No Smoobu column for 3090701, SEG, EW13, EW19","DSOs read live only on EW13 and P11; customizations only on SEG; P04, P05, P13, P20, P12 DSO/customizations not re-read (no log entry)","Airbnb Monthly discount (t-p13-monthly25-0512) not visible in PriceLabs","EW13 / EW19 22 Dec sold or not: Smoobu GET, outside these sources","1455 Airbnb status and whether Vrbo copies are live NOT CHECKED","SEG recency start date is an inference from booked_date in the 60-day file"]}
```

Data gaps:
1. 23 Dec (tonight) is not in `prices.csv` (the file covers 24 Dec-21 Feb). EW13 tonight was read live (£184, open, min 3); its Smoobu rate is NOT CHECKED.
2. There is no `market.csv` for 23 Dec. The 22 Dec file was used.
3. The 180-night floor/ceiling share is NOT CHECKED: the price files cover 60 nights only.
4. `last_date_pushed` keeps only the latest push, so every interval is an upper bound. Any push on 22 Dec between 06:53Z and the wave is unseen.
5. What triggered the 22 Dec 18:38-18:52Z wave is UNKNOWN, and so is the trigger of the 21 Dec P20 08:07Z / P04 08:15Z refreshes. The `get_user_logs` action list does not include sync-now or account-level customization saves.
6. There is no Smoobu column for 3090701, SEG, EW13 and EW19, so sync is unverifiable there.
7. DSOs were read live only on EW13 and P11, and customizations only on SEG. P04, P05, P12, P13 and P20 were not re-read (there is no log entry on them).
8. The Airbnb Monthly discount (t-p13-monthly25-0512) is a Smoobu / Airbnb setting and cannot be seen in PriceLabs.
9. Whether EW13 / EW19 sold on 22 Dec needs Smoobu GET, which is outside these sources.
10. The 1455 Airbnb status, and whether the Vrbo copies are live, is NOT CHECKED.
11. The SEG recency start (about 25 Dec) is an inference from `booked_date` in the 60-day file.
