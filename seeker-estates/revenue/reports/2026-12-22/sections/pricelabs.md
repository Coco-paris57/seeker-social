## PriceLabs audit (D = 2026-12-22)

**Sources**
- Snapshot `data/snapshots/2026-12-22/`, written 06:53-06:54Z: `prices.csv` (23 Dec-20 Feb; **22 Dec is not in the file**), `listings.csv`, `raw/listing_data.json` (23 listings) and `raw/prices_<id>.json` (19 listings). Day-on-day comparison is against `data/snapshots/2026-12-21/raw/`; the overlap is 23 Dec-19 Feb.
- Market: `data/snapshots/2026-12-22/market.csv` (Nearby Listings, pulled 22 Dec 06:50-06:59Z). `kpi_pack.json` `market_percentiles` is null on every ref (`missing.market` = "empty").
- KPI pack: `reports/2026-12-22/kpi_pack.json`. `sync_issues` is empty on every ref. `bounds` exists for P04, P05, P06, P11, P13, P14 and P20.
- **Live PriceLabs reads.** All were read-only, one call per message, and all returned 200:
  - `get_user_logs` at listing level (24 entries since 21 Dec 00:00; **5 after 07:00Z**), group level (0) and account level (0)
  - `get_listing_date_overrides` for P11 3064196, EW13 3593000, SEG 3588993, P20 3547481, P04 3562176 and P05 3166592
  - `get_listing_prices` with `reason=true` for SEG on 31 Dec-1 Jan
  - `get_customizations` for EW13 (occupancy, booking recency, last-minute and min stay; `toggled_on` false)
- **Not called:** any write, sync, refresh or nudge tool.

### Activity log since 21 Dec 07:00Z: 5 entries, all by Reyhan (user 209350)

| Time (Z) | Listing | Saved | Was | Effect on open nights (`prices.csv` 21 -> 22 Dec, incl. engine) | Push |
|---|---|---|---|---|---|
| 21 Dec 11:12:53 | EW13 3593000 | 21-23 Dec **-5%** min 3 | -12% min 3 (21 Dec 00:17:59Z) | overwritten 3 min later | - |
| 21 Dec 11:15:40 | EW13 | 21-23 Dec **-10%** min 3 | -5% | 23 Dec 181 -> **183** (+£2). 22 Dec is not in the file | 11:16:26 (46 s) |
| 21 Dec 11:15:55 | EW13 | **8-28 Feb -3%**. New DSO; no min stay set | no DSO (live read: created 11:15:55Z) | 8-19 Feb **-£89** on 12 nights (-6 to -9 each; the uncustomized price moved only -1 to -4) | 11:16:26 (31 s) |
| 21 Dec 12:06:38 | P11 3064196 | **15 Jan-28 Feb -2% min 3** | 15-31 Jan -5% (a-reyhan-1612). The earlier February value is UNKNOWN; the override was created 9 Sep | 15-20 Jan **+£29**; 21-31 Jan +£176 and 7-19 Feb +£212, mostly engine (H3) | 12:07:06 (28 s) |
| 21 Dec 12:06:39 | P11 Vrbo `_7fd3…` | copy from parent | - | - | 12:10:42 |

- **IP addresses:** the EW13 saves came from one of the two addresses used in the 21 Dec 00:15Z session. **The P11 save came from a third, different IP address on the same login.** So three different IP addresses were used on one login within 12 hours. Who else uses the login is NOT CHECKED (a-reyhan-2012).
- There are no entries after 21 Dec 12:06:39Z at listing, group or account level.

**What explains each push**
- **EW13 11:16:26Z and P11 12:07:06Z** are Reyhan's saves.
- **P20 (refresh 08:07:15Z, push 08:07:16Z) and P04 (refresh 08:15:28Z, push 08:15:30Z) on 21 Dec have no log entry at any level.** They are unlogged refreshes. Who or what triggered them is UNKNOWN.
- **The 22 Dec 00:12-00:31Z wave is the automatic nightly sync, not saves by a person.** There is no log entry after 12:06:39Z on 21 Dec, and each listing refreshed 1 s before it pushed.
  - Covered: P02 00:12:32, P12 Vrbo 00:20:07 (refreshed 00:12:19), P12 00:28:42, P13 x2 00:29:18 / :19, P05 00:29:41, P06 00:29:55, SEG 00:30:51 and EW19 00:31:51.
  - **This is the first night in ten that the sync pushed live listings without a save** (yesterday's ninth-night finding).
  - The live listings it covered are exactly those last pushed on 21 Dec at 00:15-00:19Z. Each was re-pushed 24 h 12-13 m later.
  - The listings pushed during the day on 21 Dec were skipped: P20, P04, EW13 and P11, plus the P11 and P13 Vrbo copies.
  - This fits a per-listing cycle of about 24 h counted from the last push (inference). P04 is the exception: it refreshed at 21 Dec 00:16:59Z without pushing.

### Push freshness and the refresh rule (t-pl-push-1811, day 35)
The strict rule is: pushed by 07:00Z, and less than 24 h since the previous push. Only the latest push is stored, so the intervals below are upper bounds.

**Result: 12 of 19 non-Vrbo listings pass on recorded data.**
- **Pass:** P02 23h59m40s, P03 23h57m11s, P14, P07, P10, P09, P01, P08, P20 23h31m16s, P04 20h52m59s, EW13 10h57m53s, P11 11h50m44s.
- **Fail by 12-13 minutes:** P12 24h12m47s, P13 3064856 24h12m42s, 3090701 24h12m40s, P05 24h12m44s, P06 24h12m46s, SEG 24h12m41s, EW19 24h12m39s.
  - These are the listings that Reyhan's 00:15Z saves pushed yesterday. The nightly job then ran 12 minutes later in the clock.

**No overnight push on four live listings.** Their prices at 07:00Z come from the 21 Dec refreshes:

| Listing | Last push | Age at 07:00Z | Crosses 24 h today |
|---|---|---|---|
| P20 3547481 | 21 Dec 08:07:16Z | 22h53m | 08:07Z |
| P04 3562176 | 21 Dec 08:15:30Z | 22h45m | 08:15Z |
| EW13 3593000 | 21 Dec 11:16:26Z | 19h44m | 11:16Z |
| P11 3064196 | 21 Dec 12:07:06Z | 18h53m | 12:07Z |

**Vrbo copies:**
- **P13 Vrbo `_3d48…`: last push 21 Dec 00:29:41Z, so 30h30m at 07:00Z (over 24 h, push on).** The nightly wave skipped it.
- P11 Vrbo `_7fd3…`: push-to-push 27h02m (20 Dec 09:08:27Z -> 21 Dec 12:10:42Z). It was pushed after the 12:06:39Z copy, which closes yesterday's "not pushed after the copy" point.

---

### CRITICAL

**C1. P12 Mile End is still fully on sale after the handback, day 19** (`handbacks.P12`, a-p12-handback-0412).
- **50 open nights, £10,491** (23 Dec-19 Feb), plus 20 Feb. Smoobu equals PriceLabs on every night. 22 Dec (tonight) is not in the file.
- The nightly sync pushed it at **22 Dec 00:28:42Z with no save behind it**. The handback inventory is now fed automatically every night.
- There is no new P12 override since 21 Dec 00:15:24Z. Day-on-day: +£83 on 41 open nights, all engine.
  - 6 Jan 195 -> 215
  - 21 Jan 200 -> 190
  - 15-18 Feb +£25
- 27 Dec (£285, min 2) is a one-night run before the 28 Dec check-in.
- Source: `prices.csv`; `listings.csv` `last_push`; `get_user_logs`.
- **Check:** Corentin's handback decision. Then PriceLabs > 2699998 and `_386e…` > Sync toggle, or close 21 Dec onwards except 28 Dec-5 Jan in Smoobu.

**C2. Push freshness: the P13 Vrbo copy is over 24 h (30h30m), and four live listings got no overnight push** (t-pl-push-1811 day 35).
- The strict rule passes 12 of 19 on recorded data.
- **Is the P13 Vrbo `_3d48…` copy live?** If it is, it carries 21 Dec prices.
- P20, P04, EW13 and P11 cross 24 h at 08:07Z, 08:15Z, 11:16Z and 12:07Z today.
- Yesterday's P04 mismatch is closed by the unlogged 08:15:30Z push (M1). Sync is clean today, so nothing is mispriced in Smoobu at 07:00Z.
- Source: `listings.csv` / `raw/listing_data.json` `last_date_pushed`; `raw/prices_*.json` `last_refreshed_at`; `get_user_logs`.
- **Check:**
  - PriceLabs > Account > Sync settings (sync time)
  - 3547481 / 3562176 / 3593000 / 3064196 > last sync after 08:07-12:07Z today
  - `_units_0001_3d48…` > push status on Vrbo
- Corentin to state the rule: a fixed nightly time, or "every listing within 24 h". Then raise the 24 h 12 m drift with PriceLabs support.

### HIGH

**H1. Reyhan's 21 Dec 11:12-12:06Z saves: confirm or revert.**
- **EW13 8-28 Feb -3% (new cut, -£89 on 8-19 Feb).**
  - This goes against the standing direction to cut PriceLabs discounts.
  - a-eaglewharf-0212 carried comp-central's +10% for February as "not taken". The N1 market for February is soft, at -7.1 vs STLY.
  - **Confirm or revert** to 0%.
- **EW13 21-23 Dec -12% -> -5% -> -10% min 3** (11:12:53Z, then 11:15:40Z). It is still a discount, and still min 3.
  - a-eaglewharf-0212 / a-reyhan-2012 asked for 0% min 2. On 23 Dec that would be about £203 instead of £183 (estimate: 183 / 0.90).
  - **Confirm or revert.**
- **P11 15 Jan-28 Feb -2% min 3.**
  - The price direction fits a-discount-cut (15-20 Jan: -5% -> -2%, +£29). **Recognise it.** The recommended level was 0%.
  - **But the min 3 creates a new orphan: 30-31 Jan (£216 / £173, min 3) on a 2-night run before the new Booking.com 1-7 Feb stay.** The fix is 30 Jan min 2 and 31 Jan min 1 (t-gapfill-2012).
  - The February -2% is still a PriceLabs discount, and its earlier value is UNKNOWN. **Confirm.**
- Source: `get_user_logs`; `get_listing_date_overrides` 3593000 / 3064196; `prices.csv`.

**H2. Yesterday's proposals: applied or not** (logs plus live DSOs)

| Id | Status | Evidence |
|---|---|---|
| a-reyhan-2012 | **Not reverted.** Only EW13 21-23 Dec was touched (-12% -> -10%, not 0%) | P05 4-9 / 12-31 Jan still -8% min 3 (live); P04 1-28 Feb still -5% min 4 (live); SEG 31 Dec +10% and 1-2 Jan -5% (live); P11 23-25 Dec still 0% min 2 (live); P13 3-7 / 10-14 Jan -8%: no log entry, not re-read |
| a-eaglewharf-0212 | **Not applied; February moved the opposite way** | EW13 21-23 Dec -10% min 3; **28 Dec still min 2** (one night before the 29 Dec check-in, £273); floor still 150 (`listings.csv`); occupancy profile still **Aggressive** (-30% at 10% occupancy within 15 days); Booking Recency ON (default 5% -> 15%); 8-28 Feb -3% new |
| a-discount-cut | **Partly.** P11 15-20 Jan -5% -> -2% (recommended 0%) | P11 3-14 Jan still -5% (6-14 Jan in scope); P04 4-31 Jan still -10% min 3; P20 3-7 / 16-27 Jan still -5% (live); P05 13-16 Feb still -2% (t-p05-valentine-2211 +10% not applied) |
| t-scott-ellis-2011 | **Not applied.** No SEG log entry since 21 Dec 00:17:21Z | DSOs live: 29-30 Dec +5% min 4, 31 Dec +10% min 3, 1-2 Jan -5% min 2. **The engine cut NYE further: 29 Dec-2 Jan £3,205 -> £3,040 (-£165)**: 669 / 657 / 675 / 525 / 514. With the proposed revert (31 Dec +20%, 1-2 Jan 0%) it would be about £3,157 (estimate from today's pre-DSO prices 614 / 553 / ≈541) |
| a-p20-dec-0212 | **Not applied** | P20 3-7 Jan -5% min 2 and 16-27 Jan -5% min 3 (live, last updated 19 Dec 21:07:18Z / 9 Dec). **26 Dec is now "Blocked" in PriceLabs** (it was open at £503 yesterday). PriceLabs picked up the Smoobu block at the 21 Dec 08:07:15Z refresh. The +100% min 1 DSO is still behind it. The question of whether the block is intended is unchanged (a-reyhan-0912) |

**H3. Unlogged engine moves.** These are open nights on both days, net, outside logged saves unless stated:
- **SEG -£374 on 32 nights.**
  - 29 Dec-2 Jan -£165, with 1 Jan 613 -> 525 (-£88).
  - 24 Jan-19 Feb -£209 (31 of 31 down). The slide continues.
  - The live 1 Jan reason shows demand +35%, seasonality -17%, occupancy adjustment +10% and DSO -5%. The cut is in the market-driven uncustomized price (593 -> 506).
- **P11 +£15-19 a night from 21 Jan** (uncustomized +8-9%, e.g. 21 Jan 176 -> 191). This happened at Reyhan's 12:07Z refresh, but it is not explained by their -5% -> -2% save.
- **P13:**
  - 3064856: 3-5 Jan -£27, 6 Jan +£20 (155 -> 175), 21 Jan -£12.
  - 3090701: 3-5 Jan -£38, 6 Jan +£33 (155 -> 188).
  - The twins now differ on 3-6 Jan.
- **P20 (unlogged 08:07Z refresh): -£51 on 29 nights.**
  - 3 Jan +17
  - 4-5 Jan -19
  - 16 Jan -13
  - 20 Jan +24
  - 19 Feb -28
- **P05:** 21 Jan 360 -> 399 (+£39), 4 Jan +£19, 6 Jan -£17, 29 Dec blocker 2,217 -> 2,198. Net +£18.
- **P12:** +£83 (C1). **P04 (unlogged 08:15Z refresh):** +£29 (±£1-4 a night). EW19 30 Dec 334 -> 325. P06 24-26 Dec 352 / 361 / 383 (+£4).
- **Check:** Booking Recency and occupancy profile on 3588993 and 3064196 (not read today). SEG has had no booking for 22+ days per t-scott-ellis-2011, so recency is likely in play (inference).

**H4. New P11 booking, 1-7 Feb** (Booking.com, booked 21 Dec, total £834.47, commission £147.52; `reservations.csv`).
- PriceLabs `booked_price` for 1-6 Feb is **152 / 152 / 153 / 165 / 176 / 191 = £989**. These are the prices before the 12:07Z refresh. After the refresh the same nights are 166 / 165 / 168 / 180 / 192 / 208 = £1,079.
- So it was most likely booked before 12:07:06Z (inference). `booked_on` holds the date only.
- Paid vs price and the Booking.com stack: passed to channel (not reconciled here).

### MEDIUM

**M1. Sync: 0 open nights with a gap over £2** on P12, P11, P13 3064856, P05, P14, P06, P20 and P04 (`prices.csv`; `kpi_pack` `sync_issues` empty).
- **Yesterday's P04 mismatches are closed.** Smoobu = PriceLabs on 4 Jan £149, 5 Jan £147, 20 Jan £123 and 19 Feb £170. They were closed by the unlogged 21 Dec 08:15:30Z push.
- **Sync cannot be verified on:**
  - 3090701 (49 open nights), SEG (33), EW13 (20) and EW19 (1): there is no Smoobu column.
  - P03: Channex.
- On SEG, the live `user_price` / `last_price` (714 / 613 on 31 Dec / 1 Jan) still shows the pre-refresh values, although the listing pushed at 00:30:51Z.
  - On P13, P11, P05 and P12, `user_price` lags in the same way while Smoobu already holds the new price. So the field lags (inference). SEG's Smoobu rate is NOT CHECKED.

**M2. Floor and ceiling** (60-night window, 23 Dec-20 Feb; **the 180-night share is NOT CHECKED**)
- **P14: 60/60 at the £565 minimum** (special setup: numbers only).
- Every other listing: 0 nights at min and 0 at max.
- Closest to the floor:
  - P20 24 Jan £205 vs £180 (1.14x)
  - P11 11 Jan £141 vs £120 (1.18x)
  - EW13 23 Dec £183 vs £150 (1.22x)
  - P04 7 Jan £115 vs £90 (1.28x)

**M3. Base vs market** (`data/snapshots/2026-12-22/market.csv`, bedroom-matched; base unchanged on every listing)

| Listing | Base | P50 | P75 | vs P50 | vs P75 | Average open price next 30 | vs P50 |
|---|---|---|---|---|---|---|---|
| EW13 (1-bed) | 295 | 173 | 211 | +70.5% | +39.8% | £219.86 (7 nights, own calculation) | +27.1% |
| EW19 (1-bed) | 295 | 173 | 211 | +70.5% | +39.8% | £325 (1 night) | - |
| P12 | 299 | 205 | 236 | +45.9% | +26.7% | £210.14 (21 nights, own calculation) | +2.5% |
| P20 | 330 | 249 | 321 | +32.5% | +2.8% | £230.30 (`kpi_pack`) | -7.5% |
| P13 | 270 | 217 | 259 | +24.4% | +4.2% | £166.00 (`kpi_pack`) | **-23.5%** |
| SEG (3-bed) | 450 | 385 | 480 | +16.9% | -6.2% | £608 (5 nights, NYE) | - |
| P04 | 200 | 172 | 217 | +16.3% | -7.8% | **£122.41** | **-28.8%** |
| P05 (4-bed) | 580 | 566 | 702 | +2.5% | -17.4% | £598.33 (inflated by the 29 Dec blocker) | - |
| P11 | 286 | 290 | 331 | -1.4% | -13.6% | **£166.76** | **-42.5%** |
| P06 | 357 | 423 | 537 | -15.6% | -33.5% | £365.33 (3 nights) | -13.6% |

- P01-P03, P07-P10 and P14 have no market row: UNKNOWN.
- P20 base 330 vs `policy.listing_facts.P20` 350 is carried in a-p13-record.

**M4. Min stay** (policy: 2-3 nights; 5 from 2+ months ahead, i.e. from 22 Feb, outside the file)
- **Min 1:**
  - P05 29 Dec £2,198 (+300% blocker, a-reyhan-0912)
  - EW13 3 Jan £183
  - EW19 30 Dec £325
  - The last two are one-night gaps; gap-fill would sell them.
- **Unsellable as an arrival** (a run shorter than its min stay). Gap-fill (t-gapfill-2012) would sell these:
  - **P11 30-31 Jan (NEW: min 3 on a 2-night run, £216 / £173)**
  - **EW13 28 Dec (min 2, £273)**
  - SEG 2 Jan (min 2, £514)
  - P11 25 Dec (£238)
  - P20 7 Jan (£223) and 30 Jan (£234)
  - P05 11 Jan (£396), 27-28 Jan (min 3 on 2 nights) and 5 Feb (£419)
  - P12 27 Dec (handback)
  - P06 26 Dec (numbers only)
- **Min 4 on open nights inside 2 months:**
  - **P04: 20 nights (1-20 Feb)**. This is above `listing_facts.P04`'s 3-night rule and the 2-3 policy.
  - P20: 14 (7-20 Feb)
  - SEG: 14
  - P05: 12
  - P13: 8 on each twin
  - EW13: 4 (profile weekend 4 within 90 days, read live)
  - P14: 26 (special setup)

**M5. Listing hygiene** (`raw/listing_data.json` vs `data/id_map.json`)
- 23 listings: all push on, none hidden. Base, min and max are unchanged since 21 Dec.
- **P02 Vrbo `_ca1c…`:** push on, last push 24 Feb 2026. Is it live? (t-p02-vrbo; the P02 block itself is intentional.)
- **Vrbo copies push on their own schedule:**
  - P12 `_386e…` was pushed in the wave.
  - P13 `_3d48…` was not (C2).
  - P11 `_7fd3…` was pushed 12:10:42Z after the copy.
  - Are they live?
- **P13 3090701** is a second Smoobu listing for one flat (policy `linked_listings`). It is not a hygiene fault.
- **EW13 / EW19** share coordinates (51.534603, -0.0905508). They are two flats (13 and 19) in one building, not a duplicate (inference from names).
- **P03:** priced via Channex (`confidence: check`).
- **`_unmatched`:** the three Marylebone Vrbo ids (push off) are absent from PriceLabs. Remove them from `id_map`?
- **In `id_map` but not in PriceLabs:**
  - P01 / P08 / P09 / P10 Channex copies
  - P04 Vrbo `_20df…`
  - P13 Vrbo `_d0a5…` / `_125c…`
- **`confidence: check`:** P15-P19 have no PriceLabs listing (t-unmapped).
- **In PriceLabs but not in `id_map`:** SEG 3588993, EW13 3593000 and EW19 3593001 (a-tidy).
- **1455 (the unsynced Barking Airbnb copy), day 53:** it has no PriceLabs listing, so PriceLabs cannot close it.
  - In PriceLabs, 3562176 is booked on 2-3 Jan and open from 4 Jan.
  - Whether 1455 is closed on 2-4 Jan is NOT CHECKED here (t-p04-doublebook).
- **`kpi_pack` faults (a-tidy):**
  - P12 check says "no PriceLabs prices pulled", but `prices.csv` has 60 P12 rows.
  - `market_percentiles` is null although `market.csv` exists.

**M6. PriceLabs min / base / max vs the info pack** (`build/properties.py`, last commit 3 Nov; out of date).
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
- **Max:** the pack's "high" column is below the PriceLabs max on every ref. It is probably a typical high price, not the PriceLabs cap (inference).
- P20, SEG, EW13 and EW19 are not in the pack. The pack also says P05 is a 5-bed; policy and PriceLabs say 4 bedrooms.

**M7. Overrides that pin prices or floors** (6 listings read live)
- All DSOs are percentages, with no fixed prices.
- Pins:
  - P05 29 Dec +300% min 1 (£2,198)
  - P20 26 Dec +100% min 1 (behind the block)
  - EW13 3 Jan +20% min 1 (£183)
  - P14 at its £565 floor (special)
- Customizations were read today only for EW13. P04, P05, P11, P12, P13, P20 and SEG are NOT CHECKED today.

```json
{"findings":[
{"ref":"P12","severity":"critical","finding":"Handback day 19: 50 open nights £10,491 (23 Dec-19 Feb) + 20 Feb still on sale, Smoobu = PL; now re-pushed by the nightly sync (22 Dec 00:28:42Z, no save); no new override since 21 Dec 00:15:24Z; engine +£83 (6 Jan 195->215); 27 Dec £285 one-night run","source":"prices.csv; listings.csv last_push; get_user_logs"},
{"ref":"Portfolio P13-Vrbo P20 P04 EW13 P11","severity":"critical","finding":"t-pl-push-1811 day 35: strict rule 12/19 on recorded data (P12, P13 x2, P05, P06, SEG, EW19 fail by 12-13 min, 24h12m39s-24h12m47s); 22 Dec 00:12-00:31Z wave is the automatic nightly sync (0 log entries after 21 Dec 12:06:39Z; refresh->push 1 s), first night in ten it pushed live listings without a save; skipped P20 (last 21 Dec 08:07:16Z), P04 (08:15:30Z), EW13 (11:16:26Z), P11 (12:07:06Z): cross 24 h at 08:07/08:15/11:16/12:07Z today; P13 Vrbo copy last push 21 Dec 00:29:41Z = 30h30m at 07:00Z","source":"listings.csv / raw/listing_data.json last_date_pushed; raw/prices_*.json last_refreshed_at; get_user_logs"},
{"ref":"EW13 P11","severity":"high","finding":"Reyhan 21 Dec 11:12:53-12:06:39Z, 5 entries (third different IP address on one login within 12 h): EW13 21-23 Dec -12% -> -5% -> -10% min 3 (23 Dec £183; ask 0% min 2 ≈ £203 est.) confirm or revert; EW13 8-28 Feb -3% new cut (-£89 on 8-19 Feb) confirm or revert; P11 15 Jan-28 Feb -2% min 3: recognise 15-20 Jan -5% -> -2% (+£29) but min 3 makes 30-31 Jan (£216/£173) an unsellable 2-night orphan before the new 1-7 Feb stay (30 Jan min 2, 31 Jan min 1); Feb prior value UNKNOWN. P20 21 Dec 08:07:15Z and P04 08:15:28Z refresh+push unlogged","source":"get_user_logs listing/group/account; get_listing_date_overrides 3593000 / 3064196; prices.csv"},
{"ref":"P05 P04 SEG P11 P13 EW13 P20","severity":"high","finding":"Yesterday's proposals: a-reyhan-2012 not reverted (P05 Jan -8%, P04 Feb -5% min 4, SEG 31 Dec +10% / 1-2 Jan -5%, P11 23-25 Dec 0% read live; only EW13 21-23 Dec moved, to -10%); a-eaglewharf-0212 not applied (28 Dec min 2, floor 150, OBA Aggressive, Booking Recency ON; Feb cut -3% instead of +10%); a-discount-cut partly (P11 15-20 Jan -2%; P11 6-14 Jan -5%, P04 Jan -10%, P20 3-7 / 16-27 Jan -5%, P05 13-16 Feb -2% unchanged); t-scott-ellis-2011 not applied and engine cut 29 Dec-2 Jan £3,205 -> £3,040 (-£165; revert ≈ £3,157 est.); a-p20-dec-0212 not applied; P20 26 Dec now Blocked in PL since 21 Dec 08:07:15Z refresh (+100% min 1 DSO behind it)","source":"get_listing_date_overrides 3166592 / 3562176 / 3588993 / 3064196 / 3547481 / 3593000; get_customizations 3593000; listings.csv; prices.csv"},
{"ref":"SEG P11 P13 P20 P05","severity":"high","finding":"Unlogged engine moves on open nights (21 -> 22 Dec): SEG -£374 (NYE -£165, 1 Jan 613->525; 24 Jan-19 Feb -£209, uncustomized 593->506 on 1 Jan; DSOs unchanged); P11 +£15-19/night from 21 Jan (uncustomized +8-9%); P13 3-5 Jan -£27 / -£38, 6 Jan +£20 / +£33 (twins now differ 3-6 Jan); P20 -£51 on 29 nights (3 Jan +17, 4-5 Jan -19, 20 Jan +24, 19 Feb -28); P05 21 Jan +£39","source":"raw/prices_*.json 2026-12-21 vs 2026-12-22; get_listing_prices 3588993 reason"},
{"ref":"P11","severity":"high","finding":"New Booking.com 1-7 Feb (booked 21 Dec, £834.47, commission £147.52) booked on PL prices before the 12:07Z refresh: booked_price 152/152/153/165/176/191 = £989 vs £1,079 after; paid vs price to channel","source":"reservations.csv; raw/prices_3064196.json"},
{"ref":"P04","severity":"medium","finding":"Yesterday's 4 sync mismatches closed by the unlogged 21 Dec 08:15:30Z push: 4 Jan £149/£149, 5 Jan £147/£147, 20 Jan £123/£123, 19 Feb £170/£170; 0 mismatches portfolio-wide; unverifiable on 3090701, SEG, EW13, EW19 (no Smoobu column) and P03 (Channex)","source":"prices.csv; kpi_pack sync_issues"},
{"ref":"P11 P04 P13","severity":"medium","finding":"Average open price next 30 vs bedroom P50: P11 £166.76 vs £290 -42.5%, P04 £122.41 vs £172 -28.8%, P13 £166.00 vs £217 -23.5%; bases EW13/EW19 +70.5%, P12 +45.9%, P20 +32.5% vs P50","source":"kpi_pack avg_open_price_next30; data/snapshots/2026-12-22/market.csv; listings.csv"},
{"ref":"Portfolio","severity":"medium","finding":"Unsellable arrivals: P11 30-31 Jan (new), EW13 28 Dec, SEG 2 Jan, P11 25 Dec, P20 7 / 30 Jan, P05 11 Jan, 27-28 Jan, 5 Feb, P12 27 Dec, P06 26 Dec; min 4 inside 2 months: P04 20 (1-20 Feb, vs P04 3-night rule), P20 14, SEG 14, P05 12, P13 8 each, EW13 4","source":"raw/prices_*.json; prices.csv"},
{"ref":"P14","severity":"medium","finding":"60/60 open nights at £565 min (special setup, numbers only); all others 0 at min/max in 60 nights","source":"prices.csv; kpi_pack bounds"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 1455","severity":"medium","finding":"P02 Vrbo push on, last push 24 Feb 2026; Vrbo copies push on their own cycle (P13 copy 30h30m); three _unmatched Marylebone Vrbo ids absent from PL; SEG/EW13/EW19 not in id_map; P15-P19 no PL listing; 7 id_map copies not in PL; 1455 day 53 has no PL listing (2-4 Jan Airbnb status NOT CHECKED); kpi_pack says no P12 prices although prices.csv has them","source":"raw/listing_data.json; data/id_map.json; kpi_pack"}
],
"gaps":["22 Dec (tonight) not in prices.csv; post-save EW13 22 Dec price NOT CHECKED","180-night floor/ceiling NOT CHECKED (60-night files)","No Smoobu column for 3090701, SEG, EW13, EW19; SEG Smoobu rate after the 00:30:51Z push NOT CHECKED","last_date_pushed keeps only the latest push; intervals are upper bounds","Trigger of the unlogged P20 08:07Z and P04 08:15Z refresh+push UNKNOWN","P11 February DSO value before 21 Dec 12:06:38Z UNKNOWN","Customizations for P04, P05, P11, P12, P13, P20, SEG not read today; P13 overrides not re-read (no log entry)","Who uses the third IP address on Reyhan's login NOT CHECKED","1455 Airbnb status on 2-4 Jan and whether Vrbo copies are live NOT CHECKED","kpi_pack market_percentiles null; market.csv used directly"]}
```

Data gaps:
1. 22 Dec (tonight) is not in `prices.csv` (the file starts 23 Dec). EW13's post-save price for 22 Dec is NOT CHECKED.
2. The 180-night floor/ceiling share is NOT CHECKED: the price files cover 60 nights only.
3. There is no Smoobu column for 3090701, SEG, EW13 and EW19, so sync is unverifiable there. SEG's Smoobu rate after the 00:30:51Z push is NOT CHECKED.
4. `last_date_pushed` keeps only the latest push, so every push-to-push interval is an upper bound.
5. What triggered the unlogged P20 (21 Dec 08:07:15Z) and P04 (08:15:28Z) refresh-and-push is UNKNOWN.
6. The P11 February DSO value before Reyhan's 21 Dec 12:06:38Z save is UNKNOWN.
7. Customizations for P04, P05, P11, P12, P13, P20 and SEG were not read today. P13 overrides were not re-read (there is no log entry).
8. Who is behind the third IP address on Reyhan's login is NOT CHECKED.
9. Whether 1455 is closed on Airbnb on 2-4 Jan, and whether the Vrbo copies are live, is NOT CHECKED.
10. `kpi_pack` `market_percentiles` is null, so `market.csv` was used directly.
