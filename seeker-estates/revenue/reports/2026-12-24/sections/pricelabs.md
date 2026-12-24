## PriceLabs audit (D = 2026-12-24)

**Sources**
- Snapshot `data/snapshots/2026-12-24/` (written 06:55Z): `prices.csv` (25 Dec-22 Feb; **24 Dec, tonight, is not in the file**), `listings.csv`, `raw/listing_data.json` (23 listings), `raw/prices_<id>.json` (19 listings). Day-on-day comparison is against `data/snapshots/2026-12-23/raw/`; the overlap is 25 Dec-21 Feb.
- Market: `data/snapshots/2026-12-23/market.csv` (carried from 23 Dec; there is no 24 Dec file, and `kpi_pack.missing.market` = "empty"). `market_percentiles` is null on every ref in `reports/2026-12-24/kpi_pack.json`; `sync_issues` is empty on every ref.
- **Live PriceLabs reads** (read-only, one call per message, all returned 200):
  - `get_user_logs`: listing level from 23 Dec (25 entries), group level (0), account level (0)
  - `get_listing_date_overrides`: SEG 3588993 and EW13 3593000
  - `get_customizations`: SEG 3588993 (booking recency, OBA, last-minute, min stay; `toggled_on` false)
  - `get_listing_prices`: EW13 3593000, 24-28 Dec
- **Not called:** any write, sync, refresh or nudge tool.

### Activity log since 23 Dec 07:00Z: 25 entries, all Reyhan (user 209350), all date-specific overrides
There are no base, min or max changes (`listings.csv` 23 vs 24 Dec is identical on base / min / max / sync). There are 0 group-level and 0 account-level entries. Every entry is `add_custom_pricing` (DSO), or its "copied from parent" twin on the P12 Vrbo copy.

| Time (23 Dec, Z) | Listing | Dates | Setting saved |
|---|---|---|---|
| 10:38:41 | P12 2699998 + Vrbo copy `_386e…` | 23-25 Dec | -5%, min 3 |
| 10:39:37 | P06 3288517 | 24-26 Dec | 0%, min 2 |
| 10:40:07 | SEG 3588993 | 29-30 Dec | +2%, min 4 |
| 10:40:29 | SEG | 30 Dec | +5%, min 3 |
| 10:40:48 | EW13 3593000 | 24-26 Dec | 0%, min 3 |
| 15:28:05 | P06 | 24-25 Dec | -5%, min 2 |
| 15:28:27 | SEG | 30 Dec | 0%, min 3 |
| 15:28:31 | SEG | 31 Dec | +5%, min 3 |
| 15:29:30 | EW13 | 23 Dec | -15%, min 3 |
| 15:29:36 | EW13 | 24-26 Dec | -5%, min 3 |
| 15:29:40 | EW13 | 27 Dec | 0%, min 2 |
| 21:01:39 | P12 + Vrbo copy | 23-25 Dec | **-12%**, min 3 |
| 21:01:50 | P12 + Vrbo copy | 26-27 Dec | **-3%**, min 2 |
| 21:02:27 | P06 | 24-25 Dec | **-10%**, min 2 |
| 21:02:46 | P20 3547481 | 3-7 Jan | **-10%**, min 2 |
| 21:02:52 | P20 | 15-27 Jan | **-8%**, min 3 |
| 21:03:14 | SEG | 29 Dec | **-5%**, min 4 |
| 21:03:19 | SEG | 30 Dec | **-5%**, min 3 |
| 21:03:26 | SEG | 31 Dec | **0%** (was +10%), min 3 |
| 21:03:32 | SEG | 1-2 Jan | **-8%** (was -5%), min 2 |
| 21:04:16 | EW13 | 24-26 Dec | **-8%**, min 3 |
| 21:04:22 | EW13 | 27-28 Dec | **-2%**, min 2 |

- The live DSOs confirm the final state on SEG (`updated_at` 21:03:14-21:03:32Z) and on EW13 (21:04:16 / 21:04:22Z). The SEG 4 Jan-28 Feb -4% (7 Dec) and the EW13 8-28 Feb -3% (21 Dec 11:15:55Z) are unchanged.
- **Login:** the 25 saves come from **three different IP addresses on one login**. Two of them share one network prefix. Within single minutes the saves alternate between addresses, e.g. SEG 21:03:14 / 21:03:19 / 21:03:26 / 21:03:32. Whether that is one person on one connection or two people is UNKNOWN (carried question in a-reyhan-2112).

### The two new push waves on 23 Dec
**(b) 21:02:10-21:05:28Z: a person.** Each push came 13-66 s after one of Reyhan's saves on the same listing:
- P12 save 21:01:50 -> push 21:02:10
- P06 21:02:27 -> 21:02:41
- P20 21:02:52 -> 21:03:05
- P12 Vrbo copy 21:01:50 -> 21:03:52
- SEG 21:03:32 -> 21:04:06
- EW13 21:04:22 -> 21:05:28

The 10:38-10:40Z and 15:28-15:29Z saves on P12, P06, SEG and EW13 probably pushed as well (inference). Those pushes are not visible, because `last_date_pushed` keeps only the latest one.

**(a) 08:00:10-08:18:30Z: no save behind it.** There is no log entry at any level before 10:38:41Z. Each listing was refreshed 0-3 s before its push (the Vrbo copies 4-6 min before).
- Every listing in it was pushed **13h20m27s-13h26m29s** after its 22 Dec evening-wave push, in the **same order**: EW19, P04, P13 x2, P05, P14, P07, P10, P01, P09, P08, P11, the P13 Vrbo copy, the P11 Vrbo copy.
- That pattern looks like a queued automatic job, not someone working through listings (inference). Whether a dashboard Sync Now started it is UNKNOWN: `get_user_logs` has no action for Sync Now.
- P20, SEG, EW13 and P06 may also have been in this wave; their record was overwritten by later pushes.

**Nightly wave:** only P02 2999946 ran, 24 Dec 00:13:11Z, 24h01m16s after its last push. P03 (Channex) was pushed 05:56:21Z, 23h20m32s after its last push. P12 was not in the nightly this time; its 21:02Z save push replaced it.

**Is pushing now a ~12-24 h per-listing cycle?** Not uniformly:
- P02 and P03 run on about 24 h.
- The morning wave came about 13h21m after the 22 Dec evening wave, which was itself unexplained.
- The 21:02Z wave was triggered by saves.

### Push freshness and the refresh rule (t-pl-push-1811, day 37)
The rule: pushed by 07:00Z, and less than 24 h since the previous push. **15 of 19 non-Vrbo listings pass on recorded data** (yesterday 14/19).
- **Fail on the interval:** SEG 26h25m09s, EW13 26h24m22s, P20 26h22m04s and P06 26h17m31s (22 Dec 18:38-18:45Z -> 23 Dec 21:02-21:05Z). All four were probably also pushed by the 10:38Z / 15:28Z saves or by the morning wave, so these figures are upper bounds and may not be real breaches.
- **P12 Vrbo copy:** 26h23m48s.
- **Age at 06:55Z:** every morning-wave listing is 22h36m-22h55m old (EW19 22h54m54s, P04 22h53m37s). **They breach 24 h at 08:00-08:18Z today** unless the job repeats. Check this tomorrow.
- **P02 Vrbo `_ca1c…`:** last push 24 Feb 2026, 302 days ago (t-p02-vrbo).
- **Check:** PriceLabs > Account > Sync settings. Ask support what triggered 22 Dec 18:38:56Z and 23 Dec 08:00:07Z. Corentin to state the rule.

---

### CRITICAL

**C1. P12 Mile End, handback day 21: still on sale, and now being cut by hand** (`handbacks.P12` last night 13 Dec; a-p12-handback-0412)
- **New DSOs on 2699998 and its Vrbo copy:**
  - 23-25 Dec -5% at 10:38:41Z, then **-12%** at 21:01:39Z (min 3)
  - 26-27 Dec **-3%** min 2 at 21:01:50Z
- **Prices:**
  - 25 Dec 266 -> **232** (-£34)
  - 26 Dec 281 -> 276
  - 27 Dec 290 -> 286, min 2 on a one-night run before the 28 Dec check-in (unsellable)
  - 24 Dec (tonight): NOT CHECKED (yesterday £268)
- **Still open: 51 nights, £10,618.** That is 25-27 Dec £794 and 6 Jan-22 Feb £9,824 (48 nights). Smoobu equals PriceLabs on every night.
- Someone is actively pricing a flat that policy says was handed back. **Confirm or revert:** either P12 continues (update `policy.handbacks.P12`), or close it. If closing, turn Sync off on 2699998 and `_386e…` and block it in Smoobu, Airbnb and Booking.com, except 28 Dec-5 Jan.
- Source: `get_user_logs`; `prices.csv`; `raw/prices_2699998.json` 23 vs 24 Dec.

### HIGH

**H1. SEG New Year: the revert went the other way** (t-scott-ellis-2011, a-reyhan-2012). This is a Reyhan edit: confirm or revert.
- **Live DSO now:** 29 Dec -5% min 4, 30 Dec -5% min 3, **31 Dec 0% (was +10%)**, **1-2 Jan -8% (was -5%)**.
- **29 Dec-2 Jan:** 669 / 656 / 674 / 525 / 519 = **£3,043** became **608 / 599 / 579 / 525 / 510 = £2,821 (-£222)**.
- The uncustomized price barely moved (29 Dec 558 -> 552), so the cut comes from the DSOs.
- The proposed revert (31 Dec +20%, 1-2 Jan 0%) was about £3,159 (estimate, carried). The gap is now about **£338** (estimate).
- SEG 30 Dec min 4 -> 3.
- **Booking Recency is still ON (default)** (H5). SEG's latest `booked_date` is 10 Dec, so a further -5% on these nights starts at about 25 Dec (inference).
- **Check:** PriceLabs > 3588993 > Date-specific overrides 29 Dec-2 Jan; Customizations > Booking Recency.

**H2. EW13 Christmas: deeper cuts instead of the min-stay fix** (a-reyhan-2112, a-eaglewharf-0212). This is a Reyhan edit: confirm or revert.
- **Live DSO:**
  - 23 Dec -15% min 3 (15:29:30Z; yesterday's advice was keep -10%)
  - **24-26 Dec -8% min 3** (21:04:16Z; the advice was no cut and min 2)
  - **27-28 Dec -2% min 2** (21:04:22Z; the advice was no cut and 28 Dec min 1)
- **Prices:** 24 Dec 220 -> **£200** (live read; open, min 3, Low Demand). 25 Dec 222 -> 204, 26 Dec 229 -> 211, 27 Dec 237 -> 227, 28 Dec 273 -> 279 (the engine rose despite -2%).
- **The 24-28 Dec open run is now £1,121, down from £1,181 (-£60).**
- **Still unfixed:**
  - 1-2 night Christmas stays arriving 24-26 Dec cannot be booked (min 3).
  - **28 Dec min 2 on a one-night run (£279) is unsellable.**
  - EW13 3 Jan +20% min 1 £193 is unchanged.
- **Did 23 / 24 Dec sell?** 23 Dec was unsold at the 21:05Z refresh. `occupancy_next_7` went 0% -> 14%, which is 1 of 7 for 23-29 Dec, and that one is the 29 Dec check-in (inference: a window shift, not a sale). 24 Dec is open and unsold in PriceLabs; Smoobu is NOT CHECKED.
- **Check:** 3593000 > DSOs 24-28 Dec: min 3 -> 2 on 24-26 Dec and 28 Dec min 1, at 0%.

**H3. P20 January: deeper PriceLabs discounts** (a-p20-dec-0212, a-reyhan-1912, a-discount-cut). This is a Reyhan edit: confirm or revert.
- **3-7 Jan:** -5% -> **-10%** min 2 (21:02:46Z). Prices 251 / 245 / 218 / 213 / 224 = **£1,151 -> 230 / 226 / 201 / 200 / 199 = £1,056 (-£95)**. The proposal was 0% (£1,211).
- **15-27 Jan:** -5% -> **-8%** min 3 (21:02:52Z). The 12 open nights 16-27 Jan went **£2,712 -> £2,635 (-£77**, net of +£17 engine on 22 Jan). The proposal was 0% (£2,856).
- The lowest night is now 24 Jan **£195 vs the £180 floor (1.08x)**.
- **Check:** 3547481 > DSOs 3-7 Jan and 15-27 Jan.

**H4. P06 24-25 Dec -10%** (5% at 15:28:05Z, then 10% at 21:02:27Z). This is a Reyhan edit: confirm or revert. P06 is numbers only (`intentional_blocks`; reopening unconfirmed, a-p06-reopen-0912).
- 25 Dec 361 -> **320** (-£41). 24 Dec NOT CHECKED (yesterday £351).
- 26 Dec £384 min 2 is a one-night run before the 27 Dec check-in.

**H5. Yesterday's proposals: none applied.** No log entry touches P04, P05, P11 or P13; the prices confirm this.

| Proposal | Status | Evidence |
|---|---|---|
| EW13 23-26 Dec min 2 / 28 Dec min 1 | **Not applied; cut instead** | H2 (live DSO) |
| P11 30 Jan min 2 / 31 Jan min 1 | **Not applied** | 30-31 Jan £214 / £174, still min 3 on a 2-night run; no P11 log |
| SEG NYE revert | **Reversed the other way** | H1 (-£222) |
| SEG Booking Recency off | **Not applied** | `get_customizations`: `booking_factor_on` true, default |
| a-reyhan-2112 (EW13 8-28 Feb -3% -> 0%) | **Not applied** | Live DSO -3% (21 Dec 11:15:55Z); 8 Feb still £215 |
| a-reyhan-2012 | **Not reverted** | P05 4 Jan still £404; P04 1-22 Feb still min 4 (18-20 Feb £169 / £170 / £170); P13 10-14 Jan no log; SEG made deeper (H1) |
| a-discount-cut | **No cut removed; three new cuts** | P11 / P04 / P05 no log; P20, P12, P06 cut further (H3, C1, H4) |
| t-p13-monthly25-0512 | **Not visible in PriceLabs** | Airbnb / Smoobu setting: NOT CHECKED |
| t-feb-compression-2312 | **Not applied** | No February DSO log. P05 18-19 Feb £405 / £415; P11 17-18 Feb £199 / £205; P13 15-16 Feb £181 / £181 (3064856) and £175 / £174 (3090701); 3064856 20 Feb £189; P20 20 Feb £234 |

**H6. Unlogged engine moves** (open nights on both days, 25 Dec-21 Feb, listings with no log entry; `raw/prices_*.json` 23 vs 24 Dec). These come from the 08:00Z wave, which had no setting change: the uncustomized price moved.
- **P05: -£144 on 32 nights.**
  - **29 Dec blocker £2,181 -> £2,116**
  - 7 Jan 396 -> 373
  - 22 Jan 368 -> 406
  - 21 Feb 444 -> 401
- **P11: -£87 on 45 nights.**
  - **25 Dec 227 -> 215**
  - 3-6 Jan -£39 (163 / 158 / 163 / 161 -> 153 / 148 / 152 / 153)
  - 7 Jan 152 -> 162
  - **22 Jan 203 -> 179**
  - 21 Feb 203 -> 184
- **P04: -£44 on 49 nights.** 4-6 Jan 149 / 148 / 146 -> 141 / 141 / 139; **7 Jan 117 -> 140**; 22 Jan 135 -> 127; 21 Feb 182 -> 152.
- **P13:**
  - 3064856: -£37. 3-6 Jan -£42 (189 / 182 / 177 / 177 -> 178 / 171 / 167 / 167); 7 Jan 160 -> 171; 21 Feb 213 -> 183.
  - 3090701: +£95. **7 Jan 160 -> 193.**
  - The twins now differ by £22 on 7 Jan (171 vs 193).
- **SEG 24 Jan-21 Feb: -£5 to -£15 a night** (DSO unchanged since 7 Dec; uncustomized down, e.g. 7 Feb 336 -> 320). 21 Feb 344 -> 285.
- **EW19:** 30 Dec 326 -> 316 (min 1).
- **The pattern:** the dates that jump sit at the same lead times on every listing: up around 14 days out (7 Jan), shifted around 29 days out (22 Jan), and down at the far edge (21 Feb). That is lead-time logic, not a setting change (inference).
- **Check:** price reason on P11 3064196 for 22 Jan, and on P05 3166592 for 29 Dec.

- **SEG and P05 `occupancy_next_7` 100% -> 86%: no cancellation.** Both were refreshed on 23 Dec, so the window is now 23-29 Dec. 29 Dec is open on both: SEG's New Year run, and P05's +300% blocker at £2,116. That makes 6 of 7 booked (inference about the window). No booked night changed status on either listing (`raw/prices_*.json` 23 vs 24 Dec), and `reservations.csv` has no new booking or cancellation.

**H7. SEG 3588993 customizations** (live read, unchanged since 23 Dec)
- Booking Recency: on, default (5% after 15 days without a booking, rising to 15% at 45 days, applied to the next 30 days).
- OBA: Market Driven. Last-minute: 0% within 28 days.
- **Min-stay profile:** weekday 3 / weekend 4 within 90 nights; 4 / 5 within 120; 5 / 6 within 240; 6 / 7 within 365.
- Against the pack rule (2-3 nights; 5 from 2+ months; 7 from 4+ months): 14 open SEG nights have min 4 inside 2 months. SEG is not in the info pack, so whether the rule applies to it is a question for Corentin (t-pl-1819dec-0412).

### MEDIUM

**M1. Sync: 0 open nights with a gap over £2** on P12 (51), P11 (46), P13 3064856 (51), P05 (33), P14 (60), P06 (2), P20 (36) and P04 (50). Sources: `prices.csv`; `kpi_pack` `sync_issues` empty.
- **Both waves reached Smoobu:**
  - P11 25 Dec £215 / £215 (08:11Z wave)
  - P20 3 Jan £230 / £230 and P12 25 Dec £232 / £232 (21:02Z saves)
- **Sync cannot be verified on:**
  - 3090701 (51 open), SEG (35), EW13 (20) and EW19 (3): there is no Smoobu column.
  - P03: Channex.
- None of the likely causes (sync off, manual Smoobu override, DSO, push failure) applies today, because there is no mismatch.

**M2. Floor and ceiling** (60-night window, 25 Dec-22 Feb; **the 180-night share is NOT CHECKED**)
- **P14: 60/60 at the £565 minimum** (special setup: numbers only).
- Every other listing: 0 nights at min and 0 at max (`kpi_pack` `bounds`; own count).
- Closest to the floor:
  - **P20 24 Jan £195 vs £180 (1.08x**, after H3)
  - P11 11 Jan £142 vs £120 (1.18x)
  - P04 8 Jan £116 vs £90 (1.29x)
  - EW13 3 Jan £193 vs £150 (1.29x)

**M3. Base vs market** (23 Dec `market.csv`, carried; bedroom-matched; base unchanged on every listing)

| Listing | Base | P50 | P75 | vs P50 | vs P75 | Average open price 25 Dec-23 Jan | vs P50 |
|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 173 | 209 | +70.5% | +41.1% | EW13 £222.80 (5 nights) | +28.8% |
| P12 | 299 | 205 | 243 | +45.9% | +23.0% | £204.57 (21 nights) | -0.2% |
| P20 | 330 | 250 | 320 | +32.0% | +3.1% | £222.62 (13 nights) | **-11.0%** |
| P13 | 270 | 216 | 260 | +25.0% | +3.8% | £167.71 / £172.62 (21 nights) | **-22.4% / -20.1%** |
| SEG (3-bed) | 450 | 388 | 477 | +16.0% | -5.7% | £564.20 (5 NYE nights) | - |
| P04 | 200 | 172 | 217 | +16.3% | -7.8% | £125.95 (20 nights) | **-26.8%** |
| P05 (4-bed) | 580 | 569 | 703 | +1.9% | -17.5% | £534.42 (12 nights, includes the £2,116 blocker) | - |
| P11 | 286 | 289 | 330 | -1.0% | -13.3% | **£161.50** (22 nights) | **-44.1%** |
| P06 | 357 | 422 | 530 | -15.4% | -32.6% | £352.00 (2 nights) | -16.6% |

- The averages are my own calculation from `prices.csv`. For comparison, `kpi_pack` `avg_open_price_next30` gives P04 £125.37, P05 £549.82, P11 £159.14, P13 £166.75 and P20 £222.58.
- Recommended base is unchanged on every listing (P05 546 vs 580; P13 250 / 254 vs 270).
- P01-P03, P07-P10 and P14 have no market row: UNKNOWN.

**M4. Min stay** (`raw/prices_*.json`; policy 2-3 nights; 5 from 2+ months ahead, which starts after 22 Feb and so is outside the file)
- **Unsellable as an arrival** (a run shorter than its min stay; t-gapfill-2012, none applied):
  - P11 25 Dec (min 2, £215) and 30-31 Jan (min 3 on 2 nights, £214 / £174)
  - **EW13 28 Dec (min 2, £279)**
  - SEG 2 Jan (min 2, £510)
  - P20 7 Jan (£199) and 30 Jan (£236)
  - P05 11 Jan (£393), 27-28 Jan (£350 / £361) and 5 Feb (£415)
  - P12 27 Dec (£286, handback)
  - P06 26 Dec (£384, numbers only)
- **Min 4 on open nights inside 2 months:**
  - **P04: 22 nights (1-22 Feb)**, against `listing_facts.P04`'s 3-night rule (a-reyhan-2012)
  - P20: 16
  - SEG: 14
  - P05: 13
  - P13: 9 on each twin
  - EW13: 4
  - P12: 1
  - P14: 28 (special setup)
- **Min 1:**
  - P05 29 Dec £2,116 (+300% blocker, a-reyhan-0912)
  - EW13 3 Jan £193
  - EW19 30 Dec £316

**M5. Listing hygiene** (`raw/listing_data.json` vs `data/id_map.json`)
- 23 listings: all push on, none hidden.
- **P06 4-30 Jan: the status went from "Blocked" to blank, with `occupancy` 1 and still unavailable** (27 nights). Smoobu `reservations.csv` has no P06 stay in those dates. PriceLabs now counts these nights as occupied, which feeds OBA and P06's occupancy figures. **What changed in Smoobu (the block type?)** NOT CHECKED (Smoobu GET; a-p06-reopen-0912).
- **P02 Vrbo `_ca1c…`:** push on, last push 24 Feb 2026 (302 days). Held at medium because P02 is blocked on purpose (t-p02-vrbo).
- **Vrbo copies push on their own:**
  - P12 `_386e…` also receives Reyhan's DSOs ("copied from parent").
  - P13 `_3d48…` and P11 `_7fd3…` were pushed 4-6 min after their refresh.
  - Are they live?
- **P13 3090701** is the linked second listing for one flat (policy). It is not a fault, but the twins are priced £22 apart on 7 Jan (H6).
- **EW13 / EW19** share coordinates. They are two flats, not a duplicate (inference, carried).
- **P03:** Channex (`confidence: check`).
- **`_unmatched`:** the three Marylebone Vrbo ids (push off) are absent from PriceLabs.
- **P15-P19:** no PriceLabs listing (t-unmapped).
- **In PriceLabs but not in `id_map`:** SEG, EW13, EW19 (a-tidy).
- **1455 (the unsynced Barking Airbnb copy), day 55:** it has no PriceLabs listing, so PriceLabs cannot close 2-3 Jan (t-p04-doublebook).
- **`kpi_pack` P12 check:** it still says "no PriceLabs prices pulled", but `prices.csv` has 60 P12 rows (a-tidy).

**M6. Min / base / max vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 07:42Z; the pack is out of date). Unchanged since yesterday.
- **Min:** differs only on P14 (565 vs 400, special setup).
- **Base differs on:** P01 253 / 230, P04 200 / 220, P05 580 / 455, P06 357 / 340, P09 176 / 160, P11 286 / 260, P12 299 / 270, P13 270 / 235 and P14 565 / 475.
- P20, SEG, EW13 and EW19 are not in the pack.

**M7. Overrides that pin prices or floors**
- All DSOs are percentages, with no fixed prices.
- **Pins:**
  - P05 29 Dec +300% min 1 (£2,116)
  - P20 26 Dec +100% min 1, behind the block (£595, "Blocked")
  - EW13 3 Jan +20% min 1
  - P14 at its £565 floor (special setup)
- **New percentage cuts today:** C1, H1-H4.
- SEG 4 Jan-28 Feb -4% and EW13 8-28 Feb -3% are still live.

```json
{"findings":[
{"ref":"P12","severity":"critical","finding":"Handback day 21: still on sale and now hand-cut by Reyhan: 23-25 Dec -5% (10:38:41Z) then -12% min 3 (21:01:39Z), 26-27 Dec -3% min 2 (21:01:50Z), copied to Vrbo copy; 25 Dec 266->232, 26 Dec 281->276, 27 Dec 290->286 (min 2 one-night run); 51 open nights £10,618 (25-27 Dec £794; 6 Jan-22 Feb £9,824); confirm or revert: P12 continues (update policy.handbacks.P12) or close","source":"get_user_logs; prices.csv; raw/prices_2699998.json 23 vs 24 Dec"},
{"ref":"3588993","severity":"high","finding":"SEG NYE moved opposite to the revert (Reyhan 21:03:14-21:03:32Z): 29 Dec -5% min 4, 30 Dec -5% min 3, 31 Dec +10%->0%, 1-2 Jan -5%->-8%; 29 Dec-2 Jan £3,043 -> £2,821 (-£222; about £338 under the ~£3,159 revert, estimate); Booking Recency still ON default (latest booked_date 10 Dec, starts about 25 Dec, inference); confirm or revert","source":"get_user_logs; get_listing_date_overrides 3588993; get_customizations 3588993; raw/prices_3588993.json"},
{"ref":"3593000","severity":"high","finding":"EW13: cut instead of min-stay fix: 23 Dec -15%, 24-26 Dec -8% min 3, 27-28 Dec -2% min 2 (Reyhan 15:29Z / 21:04Z); 24 Dec £200 open unsold (was £220); 24-28 Dec run £1,181 -> £1,121; 28 Dec min 2 one-night run £279 unsellable; 23 Dec unsold at 21:05Z refresh (occupancy_next_7 1/7 = 29 Dec check-in, inference); confirm or revert","source":"get_user_logs; get_listing_date_overrides 3593000; get_listing_prices 3593000"},
{"ref":"P20","severity":"high","finding":"Reyhan 21:02:46-52Z: 3-7 Jan -5%->-10% min 2 (£1,151 -> £1,056, -£95; proposal 0% £1,211), 15-27 Jan -5%->-8% min 3 (16-27 Jan £2,712 -> £2,635, -£77); 24 Jan £195 vs £180 floor (1.08x); confirm or revert","source":"get_user_logs; raw/prices_3547481.json 23 vs 24 Dec"},
{"ref":"P06","severity":"high","finding":"Reyhan 24-25 Dec -5% (15:28:05Z) then -10% min 2 (21:02:27Z): 25 Dec 361->320; numbers only (intentional block, reopening unconfirmed); confirm or revert","source":"get_user_logs; raw/prices_3288517.json"},
{"ref":"Portfolio","severity":"high","finding":"Push waves: 21:02:10-21:05:28Z = person (each push 13-66 s after a Reyhan DSO save on that listing); 08:00:10-08:18:30Z = no save at any level (first log 10:38:41Z), 13h20m-13h26m after the 22 Dec evening wave in the same order (queued job, inference; Sync Now unloggable); nightly only P02 24 Dec 00:13:11Z (24h01m), P03 05:56:21Z (23h20m). Rule 15/19 on recorded data: SEG 26h25m, EW13 26h24m, P20 26h22m, P06 26h17m (upper bounds); morning-wave listings 22h36m-22h55m old at 06:55Z, breach at 08:00-08:18Z unless repeated. 25 log entries from three different IP addresses on one login, alternating within seconds","source":"raw/listing_data.json 23 vs 24 Dec; get_user_logs listing/group/account"},
{"ref":"EW13 P11 SEG P05 P04 P13 P20","severity":"high","finding":"None of yesterday's proposals applied: EW13 min 2 / 28 Dec min 1 not set (cut instead); P11 30-31 Jan still min 3 (£214/£174); SEG revert reversed; SEG recency still on; a-reyhan-2112 EW13 Feb -3% live; a-reyhan-2012 not reverted (P05 4 Jan £404, P04 1-22 Feb min 4); a-discount-cut: no cut removed, new cuts on P20/P12/P06; t-feb-compression-2312 not applied; t-p13-monthly25-0512 not visible in PL","source":"get_user_logs; get_listing_date_overrides; prices.csv"},
{"ref":"P05 P11 P04 P13 SEG","severity":"high","finding":"Unlogged engine moves at the 08:00Z wave: P05 -£144 (29 Dec blocker 2,181->2,116; 22 Jan +38); P11 -£87 (25 Dec 227->215, 22 Jan 203->179, 3-6 Jan -£39); P04 -£44 (7 Jan 117->140, 21 Feb 182->152); P13 3064856 -£37 / 3090701 +£95 (7 Jan 171 vs 193); SEG 24 Jan-21 Feb -£5 to -£15/night; lead-time pattern at ~14 / ~29 days (inference)","source":"raw/prices_*.json 2026-12-23 vs 2026-12-24"},
{"ref":"P06","severity":"medium","finding":"P06 4-30 Jan (27 nights) status Blocked -> blank with occupancy 1, still unavailable; no Smoobu reservation in those dates; PriceLabs now counts them as occupied; Smoobu block type change NOT CHECKED","source":"raw/prices_3288517.json 23 vs 24 Dec; reservations.csv"},
{"ref":"Portfolio","severity":"medium","finding":"Sync: 0 open nights over £2 on P12, P11, P13 3064856, P05, P14, P06, P20, P04; both waves reached Smoobu (P11 25 Dec £215/£215; P20 3 Jan £230/£230); unverifiable on 3090701 (51), SEG (35), EW13 (20), EW19 (3), P03","source":"prices.csv; kpi_pack sync_issues"},
{"ref":"P11 P04 P13 P20","severity":"medium","finding":"Average open price 25 Dec-23 Jan vs 23 Dec bedroom P50: P11 £161.50 vs £289 -44.1%, P04 £125.95 vs £172 -26.8%, P13 £167.71 vs £216 -22.4%, P20 £222.62 vs £250 -11.0%; bases EW +70.5%, P12 +45.9%, P20 +32.0% vs P50","source":"prices.csv; data/snapshots/2026-12-23/market.csv; listings.csv"},
{"ref":"Portfolio","severity":"medium","finding":"Unsellable arrivals: P11 25 Dec, 30-31 Jan; EW13 28 Dec £279; SEG 2 Jan £510; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; P12 27 Dec; P06 26 Dec. Min 4 inside 2 months: P04 22 (1-22 Feb, vs 3-night rule), P20 16, SEG 14, P05 13, P13 9 each, EW13 4","source":"raw/prices_*.json"},
{"ref":"P14","severity":"medium","finding":"60/60 open nights at £565 min (special setup, numbers only); all others 0 at min/max in 60 nights; closest P20 24 Jan £195 vs £180","source":"prices.csv; kpi_pack bounds"},
{"ref":"P02 P12 P13 P11 _unmatched SEG EW13 EW19 P15-P19 1455","severity":"medium","finding":"P02 Vrbo push on, last push 24 Feb 2026 (302 days; held medium, P02 blocked on purpose); Vrbo copies push separately (P12 copy receives DSOs copied from parent); three _unmatched Marylebone Vrbo ids absent from PL; SEG/EW13/EW19 not in id_map; P15-P19 no PL listing; 1455 day 55 no PL listing; kpi_pack P12 check fault","source":"raw/listing_data.json; data/id_map.json; kpi_pack"}
],
"gaps":["24 Dec (tonight) not in prices.csv; read live only for EW13; P12 / P06 24 Dec price after the -12% / -10% DSOs NOT CHECKED","No market.csv for 24 Dec; 23 Dec file carried","180-night floor/ceiling NOT CHECKED (60-night files)","last_date_pushed keeps only the latest push: pushes after the 10:38Z / 15:28Z saves and any morning-wave push on P20/SEG/EW13/P06 unseen; intervals are upper bounds","Trigger of the 23 Dec 08:00Z wave (and the 22 Dec 18:38Z wave) UNKNOWN; get_user_logs has no Sync Now action","No Smoobu column for 3090701, SEG, EW13, EW19","DSOs read live only on SEG and EW13; customizations only on SEG; P20, P12, P06 DSOs taken from logs; P04, P05, P11, P13 not re-read (no log entry)","EW13 23 / 24 Dec final sale status and P06 4-30 Jan block type need Smoobu GET","Airbnb Monthly discount (t-p13-monthly25-0512) not visible in PriceLabs","Whether the three IP addresses are one person or two UNKNOWN","SEG recency start date is an inference from booked_date in the 60-day file"]}
```

Data gaps:
1. 24 Dec (tonight) is not in `prices.csv`. It was read live only for EW13 (£200, open, min 3). The P12 and P06 24 Dec prices after the new DSOs are NOT CHECKED.
2. There is no `market.csv` for 24 Dec. The 23 Dec file was carried.
3. The 180-night floor/ceiling share is NOT CHECKED: the price files cover 60 nights only.
4. `last_date_pushed` keeps only the latest push. Pushes after the 10:38Z / 15:28Z saves, and any morning-wave push on P20, SEG, EW13 or P06, are unseen, so every interval is an upper bound.
5. What triggered the 23 Dec 08:00Z wave (and the 22 Dec 18:38Z wave) is UNKNOWN. `get_user_logs` has no Sync Now action.
6. There is no Smoobu column for 3090701, SEG, EW13 and EW19, so sync is unverifiable there.
7. DSOs were read live only on SEG and EW13, and customizations only on SEG. The P20, P12 and P06 DSOs are taken from the logs. P04, P05, P11 and P13 were not re-read (there is no log entry on them).
8. The final sale status of EW13 23 / 24 Dec, and the P06 4-30 Jan block type, need Smoobu GET.
9. The Airbnb Monthly discount (t-p13-monthly25-0512) is a Smoobu / Airbnb setting and cannot be seen in PriceLabs.
10. Whether the three IP addresses on one login are one person or two is UNKNOWN.
11. The SEG recency start (about 25 Dec) is an inference from `booked_date` in the 60-day file.
