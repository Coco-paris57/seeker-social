## PriceLabs audit (D = 2026-12-18)

**Sources**
- Snapshot `data/snapshots/2026-12-18/` (taken 06:54-06:55Z): `raw/listing_data.json` (23 listings), 19 `raw/prices_*.json` (19 Dec-16 Feb), `prices.csv`, `listings.csv`, `pl_kpis.csv`, `reservations.csv`.
- KPI pack `reports/2026-12-18/kpi_pack.json`: `sync_issues` empty on every ref (agrees with `prices.csv` today); `bounds` present for P04, P05, P06, P11, P13, P14 and P20; `market_percentiles` null on every ref; `missing.market` = "empty"; `gaps` empty.
- **This is a new container.** Snapshots for 17 Dec and earlier are not available, and there is no `market.csv`. Day-on-day comparisons use the figures in `reports/2026-12-17/sections/pricelabs.md`.
- **Live PriceLabs reads, all read-only, status 200, one call per message (7 calls):**
  - `get_user_logs`: listing, group and account (17-18 Dec)
  - Scott Ellis Gardens (SEG, 3588993): `get_listing_date_overrides` (from 18 Dec); `get_listing_prices` 18-21 Dec; `get_customizations` (min stay, last-minute, occupancy, booking factor; `toggled_on` false); `get_listings`
  - The SEG reads were made at about 06:58-07:00Z. **Test for tomorrow:** if SEG's `last_refreshed_at` moves to about 07:00Z today, read-only calls are triggering refreshes (see C1).
- **Not called:** any write, sync, refresh or nudge tool.

### What changed since 17 Dec 07:00Z

**Activity log: 13 listing entries, all by Reyhan (user 209350), on 17 Dec between 16:36:48Z and 16:41:22Z.** There were 11 saves; the other 2 entries are copies to Vrbo. Group log: 0 entries. Account log: 0 entries.
- **The saves came from two different IP addresses on one login, interleaved** (for example, P04 at 16:38:16 from one address and SEG 18-20 Dec at 16:38:45 from the other). This is the fifth day running.
- There is **no log entry between 17 Dec 07:00Z and 16:36Z**, or after 16:41:22Z.

| Save (17 Dec, Z) | Listing | Saved | Was (17 Dec report / live DSOs) | Open-night effect (`prices.csv`) |
|---|---|---|---|---|
| 16:36:48 | P12 2699998 (+Vrbo copy) | **17-23 Dec -5% min 2** | 17-19 Dec -5% min 2; 20 Dec -2% min 3; **21-23 Dec +5% min 3** | 19-23 Dec **£1,301 -> £1,224 (-£77)**; 21 Dec 267 -> 244, 22 Dec 259 -> 234, 23 Dec 266 -> 238 |
| 16:37:10 | P11 3064196 (+Vrbo copy) | **17-18 Dec -7% min 2** | -5% min 2 | 18 Dec is not in the snapshot (it starts 19 Dec): UNKNOWN |
| 16:37:40 | P20 3547481 | 18 Dec min 2, **no price** | -5% (16-17 Dec) / min 2 | 18 Dec not in the snapshot |
| 16:38:02 | P20 | **3-7 Jan -3% min 2** | 3-4 Jan -6% (a-reyhan-1412), 5-7 Jan -5% | 5-7 Jan £694 -> £702 (+£8); 3-7 Jan now 233 / 244 / 240 / 232 / 230 |
| 16:38:16 | P04 3562176 | **20-23 Dec -7% min 2** | -5% min 2 | **164 / 166 / 165 / 167 -> 160 / 160 / 160 / 162 (-£20)** |
| 16:38:45 | SEG 3588993 | **18-20 Dec -2% min 2** | 17-18 Dec -2% min 3; 19-20 Dec min 2 | 18 Dec £388; **19 Dec 443 -> 422 (-£21)**; 20 Dec £380 |
| 16:39:10 | SEG | **31 Dec +20% min 3** | +25% min 3 | 31 Dec 773 -> 768 (-£5) |
| 16:39:53 | EW13 3593000 | **3 Jan +10% min 1** | none | 3 Jan £208, min 1: orphan night between bookings |
| 16:40:26 | EW19 3593001 | **17-21 Dec -5% min 2** | 16-21 Dec -2% min 2 | 19-21 Dec 253 / 217 / 213 (the 17 Dec values were not recorded) |
| 16:40:36, then 16:41:22 | EW19 | **30 Dec +15%, then +25% min 1** | none | 30 Dec £326, min 1: orphan night between bookings |

- **No base, min or max change** on any listing (`listings.csv` vs 17 Dec report).
- **Bookings visible only in PriceLabs, `booked_date` 17 Dec** (from `raw/prices_3593000.json` and `raw/prices_3593001.json`):
  - **EW13: one stay 4 Jan-7 Feb (35 nights), PriceLabs `ADR` £121.47** (about £4,251; PriceLabs nightly prices for those nights sum to £8,248, so 0.52x)
  - **EW19: one stay from 31 Dec, still booked at the window end of 16 Feb (48 nights in the window), `ADR` £128.94** (about £6,189 against £12,246, 0.53x)
  - Both ADRs are below the £150 minimum price.
  - These are **not in `reservations.csv`**: the Smoobu export has no SEG, EW13 or EW19 rows. "No booking made on 16, 17 or 18 Dec" (ctx) is true only for the mapped refs.
  - The EW13 3 Jan and EW19 30 Dec min-1 gap fills were saved after these bookings left those nights as orphans.
- **P13 twins: now identical on 15 open nights** (3-16 Jan and 16 Feb; 10 nights yesterday). Both were refreshed at 17 Dec 08:25:30-31Z. There is no log entry.
- **SEG New Year:** 1 Jan 594 -> **520** (-£74; forecast yesterday about 502). 29 Dec-2 Jan open is **£3,270**, down from £3,287 (-£17). 2 Jan rose 584 -> 608.
- **Yesterday's forecast for 16 Jan vs actual:**
  - P12 211 / 211
  - P11 172 / 172
  - 3064856 169 / 169
  - 3090701 168 / 169
  - P04 135 / 134
  - P14 565 / 565
  - EW13 and EW19: now booked

### Push timing (t-pl-push-1811, day 31)
Source: `raw/listing_data.json` `last_date_pushed` / `last_refreshed_at`. Ages are at 07:00Z on 18 Dec. Push-to-push gaps use the 17 Dec report's times and are upper bounds.

| Listing | Last push | Previous push | Push-to-push | Age at 07:00Z | Trigger |
|---|---|---|---|---|---|
| P02 2999946 | 18 Dec 00:11:46 | 17 Dec 00:10:57 | **24 h 00 m 49 s** | 6 h 48 m | nightly (blocked) |
| P03 Channex | 18 Dec 03:12:13 | 17 Dec 03:41:43 | 23 h 30 m 30 s | 3 h 48 m | no log |
| P14 3267077 | 18 Dec 04:46:36 | 17 Dec 05:01:53 | 23 h 44 m 43 s | 2 h 13 m | nightly (pinned) |
| P07 / P10 / P01 / P09 | 18 Dec 05:02:59-05:07:59 | 17 Dec 05:25-05:26 | 23 h 37-42 m | 1 h 52-57 m | nightly (blocked) |
| P08 3318167 | 18 Dec 05:34:27 | 17 Dec 05:38:40 | 23 h 55 m 47 s | 1 h 26 m | nightly (blocked) |
| **P05 3166592** | **17 Dec 07:16:57** | 16 Dec 07:20:17 | 23 h 56 m 40 s | **23 h 43 m 03 s** | **no log** |
| **P06 3288517** | **17 Dec 07:26:20** | 16 Dec 07:57:56 | 23 h 28 m 24 s | **23 h 33 m 40 s** | **no log** |
| **P13 3064856 / 3090701** | **17 Dec 08:25:32 / :31** | 16 Dec 21:42:49 | 10 h 42 m 43 s | **22 h 34 m 28 s** | **no log** (Vrbo copy: refreshed 09:34:32Z, pushed 09:40:29Z) |
| P12 2699998 | 17 Dec 16:37:13 | 16 Dec 21:41:35 | 18 h 55 m 38 s | 14 h 23 m | save 16:36:48 (+25 s) |
| P11 3064196 | 17 Dec 16:37:27 | 16 Dec 21:42:03 | 18 h 55 m 24 s | 14 h 23 m | save 16:37:10 (+17 s) |
| P20 3547481 | 17 Dec 16:38:22 | 16 Dec 21:43:32 | 18 h 54 m 50 s | 14 h 22 m | save 16:38:02 (+20 s) |
| P04 3562176 | 17 Dec 16:38:32 | 16 Dec 21:43:43 | 18 h 54 m 49 s | 14 h 21 m | save 16:38:16 (+16 s) |
| SEG 3588993 | 17 Dec 16:39:33 | 16 Dec 21:44:09 | 18 h 55 m 24 s | 14 h 20 m | save 16:39:10 (+23 s) |
| EW13 3593000 | 17 Dec 16:40:17 | 16 Dec 21:45:12 | 18 h 55 m 05 s | 14 h 20 m | save 16:39:53 (+24 s) |
| **EW19 3593001** | 17 Dec 16:41:43 | 16 Dec 07:57:55 | **32 h 43 m 48 s** | 14 h 18 m | save 16:41:22 (+21 s) |

**Verdicts, 18 Smoobu listings:**
- **Strict rule (b)** (pushed this morning by 07:00Z **and** push-to-push under 24 h): **FAIL, tenth night running, 6/18.**
  - Passing: P14, P07, P10, P01, P09 and P08.
  - **P02 was pushed at 00:11:46Z but missed by 49 s** (24 h 00 m 49 s).
  - All six passes are blocked or pinned units. **No listing with live demand has had a scheduled overnight push for six nights.**
- **By age at 07:00Z: 18/18 under 24 h.** The oldest are P05 (23 h 43 m) and P06 (23 h 34 m).
  - **P05 crosses 24 h at 07:16:57Z and P06 at 07:26:20Z today**, so any check after then fails both. The same pattern on 16 and 17 Dec: daytime-only refreshes about 24 h apart, drifting earlier.
- **By push-to-push under 24 h 30 m: 17/18.** EW19 fails at 32 h 43 m (the 16 Dec stale-push issue is now closed: EW19 pushed at 16:41:43Z).
- **"Refreshed since 00:00Z": 7/18** (P02, P14, P07, P10, P01, P09, P08).
- **PriceLabs = Smoobu: no gap on any of the 14 listings that have a Smoobu column.** It cannot be verified for 3090701, SEG, EW13 and EW19 (no Smoobu column).
- **Unlogged refresh-and-push, cause UNKNOWN:** P05 07:16:57Z, P06 07:26:20Z, P13 x2 08:25:31-32Z, P13 Vrbo 09:40:29Z (17 Dec), P03 Channex 03:12:13Z (18 Dec).
  - Yesterday's run read `get_customizations` on 3064856, 3090701 and P05. P05 and both P13 listings were then refreshed with no log entry. On 16 Dec, P05 and P06 pushes followed `get_neighbourhood_data` reads.
  - That read calls trigger refreshes is a **correlation, not established**. Today's SEG reads (about 07:00Z) are the test.

---

### CRITICAL

**C1. t-pl-push-1811, day 31: strict rule (b) FAILED, 6/18; P02 missed by 49 s.** No listing with live demand was pushed overnight for the sixth night. Every live listing's last push was triggered either by a save (16:37-16:41Z) or an unexplained daytime refresh.
- **P05 (07:16:57Z) and P06 (07:26:20Z)** pass only because the check is at 07:00Z. They cross 24 h minutes later.
- Source: `data/snapshots/2026-12-18/raw/listing_data.json`; `get_user_logs` listing, group and account.
- **Check (PriceLabs support / Account > Sync settings):**
  - why the nightly wave (00:11-05:34Z) covers only the blocked and pinned units and P03
  - what triggers the daytime P05, P06 and P13 refreshes, which have no log entry
  - whether read-only API calls cause a refresh (compare SEG `last_refreshed_at` tomorrow with about 07:00Z today)

**C2. P12 Mile End is still fully on sale after the handback, and Reyhan cut its Christmas prices again** (`policy.json` `handbacks.P12`: blocked 14 Dec 2026 to 21 Oct 2027).
- **51 open nights, £11,104:** 19-27 Dec (9 nights) £2,396; 6 Jan-16 Feb (42 nights) £8,708. Smoobu equals PriceLabs on all 51.
  - Yesterday's +5% sync gap on 11 nights was cleared by the 16:37:13Z push.
- **16:36:48Z save: 17-23 Dec -5% min 2.** This replaces 20 Dec -2% min 3 and **21-23 Dec +5% min 3** (15 Dec premiums). 19-23 Dec went **£1,301 -> £1,224 (-£77)**.
  - The 24-25 Dec +10% and 26-27 Dec +5% premiums are unchanged: 285 / 282 / 285 / 320.
  - The save was copied to the Vrbo copy `_386e…` (pushed 16:41:53Z).
- **Check:** Corentin's decision on a-p12-handback-0412 (Smoobu > Calendar > 2699998 "Blocked channel"); PriceLabs > 2699998 > DSOs 17-27 Dec.

### HIGH

**H1. Reyhan's 17 Dec batch (11 saves, 16:36:48-16:41:22Z, two different IP addresses on one login): confirm or revert.**
- **Against Corentin's direction (cut PriceLabs discounts):**
  - **P12** 21-23 Dec: +5% changed to -5% (a 10-point cut on a handed-back flat; C2)
  - **P11** 17-18 Dec: -5% -> -7%
  - **P04** 20-23 Dec: -5% -> -7% min 2 (-£20; H3)
  - **EW19** 17-21 Dec: -2% -> -5%
  - **SEG** 18-20 Dec: -2% (19 Dec -£21)
  - **SEG 31 Dec**: premium +25% -> +20%
- **In line with that direction or neutral:**
  - P20 3-7 Jan: -6% / -5% -> -3% (5-7 Jan +£8)
  - P20 18 Dec: discount dropped (min 2 only)
  - Gap fills at a premium: EW13 3 Jan +10% min 1 (£208); EW19 30 Dec +25% min 1 (£326, saved twice: +15% then +25%)
- Source: `get_user_logs` listing; `get_listing_date_overrides` 3588993; `prices.csv`.
- **Question for Corentin:** who else uses Reyhan's login? Two different IP addresses again, the fifth day.

**H2. EW13 and EW19: long stays booked 17 Dec at about half the PriceLabs price, below the £150 floor, and not visible in Smoobu `reservations.csv`.**
- **EW13: 4 Jan-7 Feb (35 nights), `ADR` £121.47**, against PriceLabs £8,248 on the same nights (0.52x).
- **EW19: 31 Dec to 16 Feb or later (48 nights in the window), `ADR` £128.94**, against £12,246 (0.53x).
- A 28+ night stay is expected at 0.80x (`policy.json` monthly 20%). **The remaining gap of about 28 points is unexplained.**
- **Channel and payout: UNKNOWN.** SEG, EW13 and EW19 are not in `reservations.csv` or `data/id_map.json`.
- **This fills 35 of EW13's and 48 of EW19's January-February nights.** EW19 now has 4 open nights in the window; EW13 has 19.
- Source: `raw/prices_3593000.json`, `raw/prices_3593001.json` (`booked_date`, `ADR`).
- **Check:**
  - Smoobu bookings for 13 and 19 Eagle Wharf (channel, room total, whether this is a monthly or mid-term deal)
  - whether the PriceLabs `ADR` field is net of commission or discounts
- **Data hole:** add 3593000, 3593001 and 3588993 to `data/id_map.json` and the Smoobu export.

**H3. Standing-policy conflicts still live:**
- **P04 20-23 Dec min 2** (now -7%: 160 / 160 / 160 / 162). This goes against `listing_facts.P04.min_stay_rule` ("never open for less than 3"). Reyhan re-saved it on 17 Dec at 16:38:16Z, the second day running.
- **P13 twins identical on 15 open nights:**
  - 3-16 Jan: 167 / 164 / 165 / 163 / 166 / … / 155 on 10 Jan / … / 169 on 16 Jan
  - 16 Feb
  - It was 10 nights yesterday. This goes against `policy.json` `P13.twin_listings`.
  - Over the 45 shared open nights, 3064856 is at £7,958 and 3090701 at £7,662.
- **Check:**
  - PriceLabs > 3562176 > DSO 20-23 Dec, min stay
  - PriceLabs > 3064856 / 3090701 > DSOs 3-7 and 10-14 Jan (shared -5%) and their profiles (Aggressive vs Market Driven)

**H4. Scott Ellis 18-20 Dec (Booking.com drops the room). The PriceLabs side is not blocking it.**
- **DSO 18-20 Dec -2% min 2** (saved 16:38:45Z; `get_listing_date_overrides` confirms min 2 on 18, 19 and 20 Dec).
- **Pushed 16:39:33Z**, 48 s after that save and 23 s after the 31 Dec save.
- **Live prices** (`get_listing_prices`): 18 Dec **£388 min 2**, 19 Dec **£422 min 2**, 20 Dec **£380 min 2**. 21 Dec is booked (check-in). `unbookable` is 0 on all.
- **Listing min-stay profile** (`get_customizations`): weekday 3 / weekend 4 within 90 days. Fri 18 Dec would be min 4 without the DSO.
- The 17 Dec 16:38:45Z save changed 18 Dec from min 3 to min 2 about 5.5 h before Corentin's 22:03 London search. A Booking.com cache lag is possible, but the extranet already showed min 2 (NOT CHECKED).
- **PriceLabs sends only price and min stay through Smoobu. No PriceLabs setting closes arrival or departure.**
- Causes remaining on the Smoobu or Booking.com side, NOT CHECKED:
  - a rate-plan-level restriction on the Standard or derived plans for 18-19 Dec (min stay through, min advance reservation, max stay, closed for occupancy)
  - a missing price for the searched occupancy on 18 or 19 Dec
  - request-to-book handling of next-day arrivals
- **Check:** Booking.com extranet > Rates & Availability > Room 1770470801, each rate plan on 18 and 19 Dec ("Restrictions" row incl. min advance reservation and min stay through); Smoobu > SEG > rates 18-20 Dec.

### MEDIUM

**M1. Sync:** 0 open nights with a Smoobu-PriceLabs gap over £2 on 14 listings (60 nights each, `prices.csv`).
- `kpi_pack.json` `sync_issues` is empty; this agrees today.
- Not verifiable for 3090701, SEG, EW13 and EW19 (no Smoobu column); P03 is on Channex.
- `user_price` / `booked_price` in `raw/prices_*.json` is **not** the Smoobu rate. For example, P12 19 Dec: price 264, Smoobu 264, `user_price` 230. So it cannot stand in for the missing Smoobu columns.

**M2. Floor and ceiling** (60-night window, 19 Dec-16 Feb; the 180-night share is NOT CHECKED)
- **P14: 60/60 open nights at the £565 minimum = £33,900.** Special setup: numbers only.
- Every other listing: 0 open nights at min and 0 at max. This matches `kpi_pack.json` `bounds`.

**M3. Min stay** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months; the window ends 16 Feb, so 2-3 applies)
- **Min 1: all are orphan nights between bookings.**
  - P05 21 Dec **£2,056** and 29 Dec **£2,628** (+300% blockers, a-reyhan-0912): a gap-fill rule would sell these at a normal price; currently priced not to sell
  - P20 26 Dec **£539** (+100%)
  - **EW19 30 Dec £326** (+25%, new)
  - **EW13 3 Jan £208** (+10%, new)
- **Min 4+ on open nights:**

| Listing | Nights at min 4+ |
|---|---|
| P14 | 26 (special setup) |
| P04 | 16 (1-16 Feb) |
| SEG | 12 (29-30 Dec, 24 and 29-31 Jan, 5-7 and 12-14 Feb) |
| P20 | 10 (7-16 Feb) |
| P05 | 7 (2 and 11-16 Feb) |
| P13 twins | 6 each (5-7 and 12-14 Feb) |
| EW13 | 3 (**28 Dec min 6**: cannot be an arrival because 29 Dec is booked; 12-13 Feb min 4) |
| P12 | 1 (16 Feb) |

- **SEG's listing profile (weekday 3 / weekend 4 within 90 days) is above the 2-3 policy.** SEG is not in the info pack, so it is UNKNOWN whether the policy applies.
- **Short open runs:**
  - P11 23-25 Dec 233 / 230 / 236 (min 2)
  - P06 24-26 Dec 373 / 404 / 430 (min 3 / 2 / 2)
  - SEG 19-20 Dec 422 / 380 (min 2)
  - EW19 19-21 Dec 253 / 217 / 213 (min 2)
  - P04 20-23 Dec (min 2: H3)

**M4. Listing hygiene** (`listing_data.json` vs `data/id_map.json`)
- 23 PriceLabs listings, all push on, none hidden.
- **P02 Vrbo `_ca1c…`:** push on, last push **24 Feb 2026**, recommended base "Unavailable". Question: is this Vrbo listing live, or should push be off?
- **Vrbo copies pushing separately:**
  - P11 `_7fd3…` (16:42:40Z)
  - P12 `_386e…` (16:41:53Z; occupancy now matches the parent: 0 / 30 / 15%)
  - P13 `_3d48…` (17 Dec 09:40:29Z)
  - Question: are these Vrbo listings live?
- **P13 3090701** is a second Smoobu listing for the same flat (same coordinates; `policy.json` linked listings). It has no Smoobu column in `prices.csv`.
- **EW13 and EW19 share coordinates** (51.534603, -0.0905508). They are two units, 13 and 19 Eagle Wharf, so this is not a duplicate.
- **P03** is priced via Channex (pushed 03:12:13Z, no log).
- **In `id_map` but not in PriceLabs:**
  - P01 Channex `d1f3…`
  - P04 Vrbo `_20df…`
  - P08 / P09 / P10 Channex
  - P13 Vrbo `_d0a5…` / `_125c…`
  - all three `_unmatched` Vrbo ids
  - Question: remove them from `id_map`?
- **`confidence: check` entries:** P03 (Channex, not in Smoobu); **P15-P19 have no PriceLabs listing** (unchanged).
- **In PriceLabs but not in `id_map`:** SEG 3588993, EW13 3593000, EW19 3593001 (H2).
- Recommended base "Unavailable": P05, EW13, EW19.

**M5. Base vs market: UNKNOWN today.** There is no `data/snapshots/2026-12-18/market.csv`, and `market_percentiles` is null.
- Bases are unchanged since 16 Dec, so the 16 Dec bedroom-matched gaps (P50 / P75) are reference only:

| Listing | vs P50 | vs P75 |
|---|---|---|
| EW13 / EW19 | +69.5% | +38.5% |
| P12 | +46.6% | +21.5% |
| P20 | +29.9% | +3.8% |
| P13 | +25.6% | +2.7% |
| SEG | +17.5% | -7.6% |
| P04 | +14.9% | -6.1% |
| P05 | +1.8% | -17.0% |
| P11 | -3.7% | -13.3% |
| P01 | -4.2% | -21.9% |
| P06 | -14.6% | -32.4% |
| P03 | -30.5% | -40.1% |

- **Base vs PriceLabs recommended today:**

| Listing | Base | Recommended | Gap |
|---|---|---|---|
| P13 | 270 | 250 | +8.0% |
| P14 | 565 | 523 | +8.0% |
| P12 | 299 | 288 | +3.8% |
| P11 | 286 | 278 | +2.9% |
| P20 | 330 | 331 | -0.3% |
| P04 | 200 | 201 | -0.5% |
| SEG | 450 | 450 | 0% |
| P05, EW13, EW19 | | "Unavailable" | |

**M6. PriceLabs min / base / max vs the info pack** (`build/properties.py` low / base / high vs `listings.csv`; the pack is probably out of date, and its "high" may be a seasonal high rather than a PriceLabs max)
- Base differences:

| Listing | PriceLabs base | Pack base |
|---|---|---|
| P01 | 253 | 230 |
| P04 | 200 | 220 |
| P05 | 580 | 455 |
| P06 | 357 | 340 |
| P09 | 176 | 160 |
| P11 | 286 | 260 |
| P12 | 299 | 270 |
| P13 | 270 | 235 |
| P14 | 565 | 475 |

- Min differences: **P14 565 vs 400** (special setup). All other mins match.
- Max is higher in PriceLabs on every listing (for example P04 2,000 vs 450, P13 2,000 vs 380, P05 3,500 vs 780).
- P20, SEG, EW13 and EW19 are not in the pack.

**M7. Customizations read today (SEG only):**
- Occupancy: Market Driven
- Last-minute: "No discount within 28 days"
- **Booking Recency: ON, default** (5% after 15 booking-free days, up to 15% at 45)
- Min-stay profile: as in H4
- P13 twins' Booking Recency (t-p13-recency-0512) was not re-read; it was still on at the 17 Dec read.

Data gaps:
1. No `market.csv` for 18 Dec (and the 16 Dec file is gone with the old container): base vs market UNKNOWN; `market_percentiles` null.
2. Snapshots before 18 Dec are unavailable: day-on-day changes rely on the numbers in `reports/2026-12-17/sections/pricelabs.md`.
3. `prices.csv` starts 19 Dec: 18 Dec (P11 -7%, P20, EW19, SEG) was read live only for SEG.
4. No Smoobu column for 3090701, SEG, EW13 and EW19: sync is unverifiable there. `user_price` / `booked_price` meaning is NOT CHECKED (not the Smoobu rate).
5. SEG, EW13 and EW19 bookings are missing from `reservations.csv`: the channel and payout of the 17 Dec EW13 and EW19 long stays are UNKNOWN.
6. Causes UNKNOWN: unlogged refreshes and pushes (P05, P06, P13 x2, P13 Vrbo on 17 Dec; P03 Channex on 18 Dec); why the nightly wave skips live listings.
7. The Booking.com SEG 18-20 Dec cause is NOT CHECKED (bot check; extranet rate-plan restrictions not seen).
8. 180-night floor/ceiling share NOT CHECKED (60-night files only).
9. Not re-read today: DSO lists and profiles for every listing except SEG (log shows no other change).
10. Who is behind the two IP addresses on Reyhan's login: NOT CHECKED.
