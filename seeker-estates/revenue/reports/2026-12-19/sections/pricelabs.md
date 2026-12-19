## PriceLabs audit (D = 2026-12-19)

**Sources**
- Snapshot `data/snapshots/2026-12-19/` (taken 06:54-06:55Z): `raw/listing_data.json` (23 listings), 19 `raw/prices_*.json`, `prices.csv` (20 Dec-17 Feb), `listings.csv`.
- Day-on-day: `data/snapshots/2026-12-18/prices.csv` (19 Dec-16 Feb) and `raw/listing_data.json`. Overlap compared: 20 Dec-16 Feb.
- KPI pack `reports/2026-12-19/kpi_pack.json`: `sync_issues` empty on every ref; `bounds` for P04, P05, P06, P11, P13, P14, P20; `market_percentiles` null on every ref; `missing.market` = "empty".
- Market: there is no `market.csv` in the 19 Dec snapshot. The 18 Dec file `data/snapshots/2026-12-18/market.csv` (9 rows, pulled 18 Dec 06:4x-06:59Z) is used.
- **Live PriceLabs reads (read-only, one per message, all status 200):**
  - `get_user_logs`: listing, group and account, 18-19 Dec
  - `get_listing_date_overrides` from 19 Dec: P12 2699998, P11 3064196, P05 3166592, SEG 3588993
  - `get_listing_prices` SEG 19-21 Dec (about 06:59Z)
  - `get_customizations` P11 (last-minute, far-out, occupancy, booking recency, min stay; `toggled_on` false)
- **Not called:** any write, sync, refresh or nudge tool.

### What changed since 18 Dec 07:00Z

**Activity log: 6 listing entries, all by Reyhan (user 209350), on 18 Dec between 12:27:05Z and 12:27:38Z.** That is 3 saves, each copied to the Vrbo copy. Group log: 0 entries. Account log: 0 entries.
- **Two different IP addresses on one login, again:** the P12 save came from one address and both P11 saves 23-33 s later from the other. This is the sixth day running.
- There is no log entry between 18 Dec 07:00Z and 12:27Z, or after 12:27:38Z.

| Save (18 Dec, Z) | Listing | Saved | Was | Open-night effect (`prices.csv` 18 -> 19 Dec) |
|---|---|---|---|---|
| 12:27:05 | P12 2699998 (+Vrbo `_386e…`) | **20-22 Dec -8% min 2** | -5% min 2 (17 Dec 16:36:48) | **244 / 244 / 234 -> 235 / 236 / 230 (-£21)** |
| 12:27:28 | P11 3064196 (+Vrbo `_7fd3…`) | **23-25 Dec -4% min 2** | -1% min 2 (16 Dec 21:41:37) | **233 / 230 / 236 -> 226 / 224 / 229 (-£20)** |
| 12:27:38 | P11 3064196 (+Vrbo `_7fd3…`) | **18 Dec +10% min 1** | -7% min 2 (17 Dec 16:37:10) | 18 Dec is in no snapshot. `reservations.csv` has no new booking (ctx), so the night did not sell as of 06:54Z |

- Pushes after the saves: P12 12:28:05Z (+60 s), P11 12:28:14Z (+46 s), P12 Vrbo 12:27:53Z, P11 Vrbo 12:28:45Z.
- **No base, min or max change** on any of the 23 listings (`listing_data.json` 18 vs 19 Dec). There is no push, hidden, bedroom or group change either.
- **No booking-status change** on any listing over the 20 Dec-16 Feb overlap, including SEG, EW13 and EW19 (`prices.csv` 18 vs 19 Dec).
- **The only min-stay change on an open night:** P12 16 Feb, 4 -> 3.

**Overnight price moves (open on both days, 20 Dec-16 Feb).** DSOs were read for the four largest movers, and none changed apart from the logged saves above. So the rest is the algorithm's own movement (cause per night NOT CHECKED).

| Listing | Nights changed | Sum, same nights | Largest moves |
|---|---|---|---|
| **P05 3166592** | 28/28, all down | **£15,956 -> £15,361 (-£595)** | 21-28 Jan -24 to -36 each; 2-5 Feb and 11-16 Feb -24 to -29 each; 29 Dec blocker 2,628 -> 2,575; 21 Dec 2,056 -> 2,045 |
| **SEG 3588993** | 30/30 (29 down) | **£11,327 -> £10,880 (-£447)** | **2 Jan 608 -> 519 (-£89)**; 29 / 30 / 31 Dec -31 / -31 / -36 (now 668 / 644 / 732); 24 Jan-16 Feb -5 to -23 each |
| **P12 2699998** | 45/50 | **£10,840 -> £10,635 (-£205)** | 6-17 Jan -8 to -13 each; **24-27 Dec 285 / 282 / 285 / 320 -> 275 / 275 / 281 / 297** (DSOs +10% / +10% / +5% / +5% unchanged) |
| EW13 3593000 | 16/19 | £4,482 -> £4,391 (-£91) | 8-15 Feb -9 to -16 each; 27 Dec 272 -> 260 |
| P11 3064196 | 36/48 | £8,240 -> £8,174 (-£66) | 23-25 Dec (save above); 17 Jan 157 -> 148 |
| P04 3562176 | 26/48 | £6,735 -> £6,672 (-£63) | 17 Jan 138 -> 129; 20-23 Dec -1 to -3 |
| P13 3064856 | 23/45 | £7,958 -> £7,913 (-£45) | 17 Jan 173 -> 163 |
| P20 3547481 | 22/31 | £7,352 -> £7,337 (-£15) | **17 Jan 202 -> 226 (+£24)**; 26 Dec 539 -> 522 |
| P13 3090701 | 36/45 | £7,662 -> £7,667 (+£5) | 22 Jan-13 Feb +1 to +3 each |
| EW19 3593001 | 3/3 | £756 -> £791 (+£35) | **30 Dec 326 -> 356 (+£30)** (orphan, min 1) |
| P06 3288517 | 3/3 | £1,207 -> £1,206 | 24-26 Dec 374 / 403 / 429 |
| P14 3267077 | 0/59 | £33,335 unchanged | |

- **16 Feb fell £24-41 on P11, P13 x2, P04 and P20, and the new last date (17 Feb) sits £24-34 above it.** The same was true of 16 Feb in yesterday's file. Treat the last date of each 60-day file as an edge value, not a market move. Cause NOT CHECKED: the P11 far-out premium starts at 150 days, so that is not the cause on P11.
- **17 Jan moved on 5 listings at once** (P11 -9, P13 -10, P04 -9, P20 +24, P12 -11). Today is the first day that 17 Jan falls inside 30 days. This fits P11's Booking Recency setting ("affecting prices for the next 30 days"), but that is NOT CHECKED for the others.

### Push timing (t-pl-push-1811, day 32)
Source: `raw/listing_data.json` `last_date_pushed` in the 18 and 19 Dec snapshots; ages are at 07:00Z on 19 Dec. `last_date_pushed` keeps only the latest push, so a push between the two snapshots cannot be excluded. Push-to-push times are therefore upper bounds.

| Listing | Last push | Previous recorded | Push-to-push | Age at 07:00Z | Trigger |
|---|---|---|---|---|---|
| P02 2999946 | 19 Dec 00:11:10 | 18 Dec 00:11:46 | 23 h 59 m 24 s | 6 h 49 m | nightly (blocked) |
| P03 Channex | 19 Dec 03:13:46 | 18 Dec 03:12:13 | 24 h 01 m 33 s | 3 h 46 m | no log |
| P14 3267077 | 19 Dec 04:39:15 | 18 Dec 04:46:36 | 23 h 52 m 39 s | 2 h 21 m | nightly (pinned) |
| P07 / P10 / P01 | 19 Dec 05:02:45-05:03:14 | 18 Dec 05:02:59-05:03:18 | 23 h 59 m 46-56 s | 1 h 57 m | nightly (blocked) |
| **P09 3318172** | 19 Dec 05:09:09 | 18 Dec 05:07:59 | **24 h 01 m 10 s** | 1 h 51 m | nightly (blocked) |
| **P08 3318167** | 19 Dec 05:35:18 | 18 Dec 05:34:27 | **24 h 00 m 51 s** | 1 h 25 m | nightly (blocked) |
| **P05 3166592** | **19 Dec 06:44:34** | **17 Dec 07:16:57** | **47 h 27 m 37 s** | 0 h 15 m | **no log** |
| P13 Vrbo `_3d48…` | 19 Dec 06:28:28 | 17 Dec 09:40:29 | **44 h 47 m 59 s** | 0 h 32 m | no log |
| **P06 3288517** | 18 Dec 07:20:23 | 17 Dec 07:26:20 | 23 h 54 m 03 s | **23 h 39 m 37 s** | **no log** |
| **P13 3064856 / 3090701** | 18 Dec 07:42:32 / :31 | 17 Dec 08:25:32 / :31 | 23 h 17 m | **23 h 17 m 28 s** | **no log** |
| **P20 / P04 / SEG / EW13 / EW19** | 18 Dec 08:19:33 / :35 / :39 / :50 / :52 | 17 Dec 16:38:22-16:41:43 | 15 h 38-41 m | **22 h 40 m** | **no log** |
| P12 2699998 | 18 Dec 12:28:05 | 17 Dec 16:37:13 | 19 h 50 m 52 s | 18 h 32 m | save 12:27:05 |
| P11 3064196 | 18 Dec 12:28:14 | 17 Dec 16:37:27 | 19 h 50 m 47 s | 18 h 32 m | save 12:27:28/38 |
| P02 Vrbo `_ca1c…` | 24 Feb 2026 07:31:33 | | | about 298 days | push on, stale |

**Verdicts, 18 Smoobu listings:**
- **Strict rule (b)** (pushed this morning by 07:00Z **and** push-to-push under 24 h): **FAIL, the eleventh night running, 5/18.**
  - Passing: P02, P14, P07, P10 and P01. All are blocked or pinned units.
  - **P09 missed by 70 s and P08 by 51 s.**
  - **P05 was pushed this morning, but its previous recorded push was 47 h 27 m earlier.** It was over 24 h from 18 Dec 07:16:57Z to 19 Dec 06:44:34Z, unless an unrecorded push happened in between.
  - **No other listing with live demand was pushed overnight, the seventh night.**
- **By age at 07:00Z: 18/18 under 24 h, but all of the following cross 24 h today unless refreshed:**
  - **P06 at 07:20:23Z**
  - **P13 x2 at 07:42:31-32Z**
  - **P20, P04, SEG, EW13 and EW19 at 08:19:33-52Z**
  - P12 and P11 at 12:28Z
- **Unlogged refresh-and-push, cause UNKNOWN:**
  - P06 18 Dec 07:20:23Z
  - P13 x2 at 07:42:31-32Z
  - **the five listings at 08:19:31-52Z (P20, P04, SEG, EW13, EW19)**
  - P13 Vrbo 19 Dec 06:22:43Z (refresh) / 06:28:28Z (push)
  - P05 at 06:44:34Z
  - P03 Channex at 03:13:46Z
- **Read-triggers-refresh test (from 18 Dec): not supported.**
  - The SEG reads at about 06:58-07:00Z on 18 Dec were followed by a SEG refresh at 08:19:37Z, 1 h 20 m later. Four listings that were not read were refreshed in the same minute.
  - Today's live SEG price read at about 06:59Z still returned `last_refreshed_at` 18 Dec 08:19:37Z.
  - The 08:19Z batch is exactly the set of listings Reyhan saved on 17 Dec, apart from P11 and P12. Cause UNKNOWN.
- **Test for tomorrow:** check whether P12, P11, P05 or SEG (DSOs read today at about 06:57-06:59Z) refresh outside the nightly wave with no log entry.

---

### CRITICAL

**C1. t-pl-push-1811, day 32: strict rule (b) FAILED, 5/18.**
- P09 and P08 missed by about 1 minute.
- **P05 had no recorded push for 47 h 27 m 37 s** (17 Dec 07:16:57Z -> 19 Dec 06:44:34Z). Its prices fell £595 on 28 open nights in that time.
- Every live listing except P05 last pushed on 18 Dec, from a save or an unlogged daytime refresh.
- **P06, P13 x2, P20, P04, SEG, EW13 and EW19 all cross 24 h between 07:20Z and 08:20Z today.**
- The P13 Vrbo copy went 44 h 48 m without a recorded push.
- Source: `data/snapshots/2026-12-19/raw/listing_data.json` vs `data/snapshots/2026-12-18/raw/listing_data.json`; `get_user_logs` listing / group / account.
- **Check (PriceLabs support / Account > Sync settings):**
  - why the nightly wave (00:11-05:35Z) covers only blocked and pinned units plus P03
  - what triggers the 07:20Z, 07:42Z, 08:19Z and 06:44Z refreshes, which have no log entry
  - why P05 skipped 18 Dec

**C2. P12 Mile End is still fully on sale after the handback (`policy.json` `handbacks.P12`: blocked 14 Dec 2026 to 21 Oct 2027), and Reyhan deepened the pre-Christmas discount again.**
- **51 open nights, £10,864:**
  - 20-27 Dec (8 nights) £2,061: 235 / 236 / 230 / 232 / 275 / 275 / 281 / 297
  - 6 Jan-17 Feb (43 nights) £8,803
  - Smoobu equals PriceLabs on all 51.
- **18 Dec 12:27:05Z save: 20-22 Dec -8% min 2** (was -5% from 17 Dec). The same nights went 20-27 Dec **£2,132 -> £2,061 (-£71)**: -£21 from the save, and the rest from the algorithm on 23-27 Dec.
- Live P12 DSOs:
  - 19 and 23 Dec -5% min 2
  - 20-22 Dec -8% min 2
  - 24-25 Dec +10% min 3
  - 26-27 Dec +5% min 2
  - 28 Dec-1 Jan min 5
  - -5% on 2-9 Jan, 15-16 Jan and 22 Jan-28 Feb
  - min 2 on 10-14 and 17-21 Jan
- **Check:** Corentin's decision on a-p12-handback-0412 (Smoobu > Calendar > 2699998 "Blocked channel"); PriceLabs > 2699998 > DSOs 19-23 Dec.

### HIGH

**H1. Reyhan's 18 Dec batch (3 saves, 12:27:05-12:27:38Z; two different IP addresses on one login): confirm or revert.**
- **Against Corentin's direction (cut PriceLabs discounts):**
  - **P12 20-22 Dec: -5% -> -8% min 2** (-£21 on a handed-back flat; C2)
  - **P11 23-25 Dec: -1% -> -4% min 2** (233 / 230 / 236 -> 226 / 224 / 229, -£20)
- **Neutral:** P11 18 Dec -7% -> +10% min 1, a same-day night. It did not sell: there is no new booking in `reservations.csv`.
- The Vrbo copies `_386e…` and `_7fd3…` received the same overrides.
- Source: `get_user_logs` listing; `get_listing_date_overrides` 2699998 / 3064196; `prices.csv` 18 vs 19 Dec.
- **Question for Corentin:** who else uses Reyhan's login? Two different IP addresses, the sixth day.

**H2. Large unlogged overnight cuts from PriceLabs' own discount settings, against the "cut PriceLabs discounts" direction.**
- P05 -£595 (28/28 nights down), SEG -£447 (29/30), P12 -£205, EW13 -£91.
- No DSO changed on P05, SEG or P12 (overrides read live).
- **SEG 2 Jan 608 -> £519 (-£89)**; SEG 29 Dec-2 Jan open is now **£3,084** (yesterday £3,270, -£186).
- **P11 settings read today** (`get_customizations`):
  - occupancy profile **Aggressive**: within 15 days, -30% at 10% occupancy, -20% at 30-40%; 16-30 days -20% to -10%; 31-60 days down to -15%
  - **Booking Recency ON (default, 5% -> 15%)** over the next 30 days
  - last-minute: no discount within 15 days
  - far-out premium: +30% after 150 days
- **P11 average open price over the next 30 days is £164.33 (`kpi_pack`) against a 2-bed market P50 of £297 (-44.7%), while its base of £286 is only -3.7% vs P50.** So the gap comes from the stacked adjustments, not the base. The market P50 is the summary-table median from `market.csv` 18 Dec, and the date mix may differ (estimate).
- **Check:** PriceLabs > 3166592 / 3588993 / 2699998 > Customizations > Occupancy-based adjustment and Booking Recency Factor (not read today). On P11, Occupancy profile "Aggressive" and Booking Recency "default".

**H3. Standing-policy conflicts still live:**
- **P04 20-23 Dec min 2** (159 / 158 / 157 / 160). This goes against `listing_facts.P04.min_stay_rule` ("never open for less than 3"). It was set in Reyhan's 17 Dec 16:38:16Z save.
- **P13 twins identical on 16 open nights:** 3-17 Jan (now including 17 Jan at 163 / 163) and 17 Feb (216). It was 15 nights yesterday. This goes against `policy.json` `P13.twin_listings`.
  - Over the 46 shared open nights, 3064856 is at £8,129 and 3090701 at £7,883.
- **Check:** PriceLabs > 3562176 > DSO 20-23 Dec min stay; 3064856 / 3090701 > DSOs 3-17 Jan.

**H4. Scott Ellis tonight (t-seg-bcom-1812): PriceLabs has 19 and 20 Dec open.**
- **19 Dec £403 min 2** (was £422 at the 18 Dec snapshot) and **20 Dec £367 min 2**. 21 Dec is booked (check-in). `unbookable` is 0 (live `get_listing_prices`, about 06:59Z).
- DSO 19-20 Dec -2% min 2 is unchanged (17 Dec 16:38:45Z).
- Whether Booking.com sells 19-21 Dec is NOT CHECKED (extranet / bot check).
- SEG, EW13 and EW19 are still not in `data/id_map.json` or `reservations.csv`.
  - No booking-status change overnight on any of the three in PriceLabs.
  - The EW13 (4 Jan-7 Feb) and EW19 (from 31 Dec) long stays at about 0.52x (18 Dec H2) are unchanged.
  - t-ew-longstay-1812 stays open.

### MEDIUM

**M1. Sync:** 0 open nights with a Smoobu-PriceLabs gap over £2 on the 14 listings with a Smoobu column (20 Dec-17 Feb, `prices.csv`).
- `kpi_pack.json` `sync_issues` is empty; this agrees.
- Not verifiable for 3090701, SEG, EW13 and EW19 (no Smoobu column); P03 is on Channex.
- SEG live `user_price` differs from `price` (19 Dec 422 vs 403; 20 Dec 380 vs 367). The meaning of `user_price` is NOT CHECKED, so it cannot stand in for Smoobu.

**M2. Floor and ceiling** (60-night window, 20 Dec-17 Feb; the 180-night share is NOT CHECKED)
- **P14: 60/60 open nights at the £565 minimum = £33,900.** Special setup: numbers only.
- Every other listing: 0 open nights at min and 0 at max. This matches `kpi_pack.json` `bounds`.

**M3. Min stay** (policy: 2-3 nights; 5 if 2+ months ahead, which is from 19 Feb, outside the window)
- **Min 1, all orphan nights between bookings:**
  - P05 21 Dec **£2,045** and 29 Dec **£2,575** (+300% blockers, a-reyhan-0912): priced not to sell; a gap-fill rule would sell them at a normal price
  - P20 26 Dec **£522**
  - EW19 30 Dec **£356** (+£30 overnight)
  - EW13 3 Jan **£208**
- **Min 4+ on open nights:**

| Listing | Nights at min 4+ |
|---|---|
| P14 | 25 (special setup) |
| P04 | 17 (1-17 Feb) |
| SEG | 12 (29-30 Dec, 24 and 29-31 Jan, 5-7 and 12-14 Feb) |
| P20 | 11 (7-17 Feb) |
| P05 | 8 (2 Feb, 11-17 Feb) |
| P13 twins | 6 each (5-7 and 12-14 Feb) |
| EW13 | 3 (**28 Dec min 6**, unsellable as an arrival because 29 Dec is booked; 12-13 Feb min 4) |
| P12 | 1 (17 Feb) |

- **P11's listing profile is min 4 on every day (5 within 240 days, 7 within 365), above the 2-3 policy.** Open P11 nights show min 2-3 only because DSOs override it. Any date without a DSO falls back to 4.
- **Short open runs:**
  - P11 23-25 Dec 226 / 224 / 229 (min 2)
  - P06 24-26 Dec 374 / 403 / 429 (min 3 / 2 / 2)
  - P04 20-23 Dec (H3)
  - EW19 20-21 Dec 220 / 215 (min 2)
  - SEG 19-20 Dec (H4)

**M4. Listing hygiene** (`raw/listing_data.json` vs `data/id_map.json`)
- 23 PriceLabs listings, all push on, none hidden (unchanged).
- **P02 Vrbo `_ca1c…`:** push on, last push 24 Feb 2026. Question: is this Vrbo listing live, or should push be off?
- **Vrbo copies pushing separately:**
  - P11 `_7fd3…` (18 Dec 12:28:45Z)
  - P12 `_386e…` (12:27:53Z)
  - P13 `_3d48…` (19 Dec 06:28:28Z, after 44 h 48 m)
  - Question: are they live?
- **P13 3090701:** a second Smoobu listing for the same flat (`policy.json` linked listings). It has no Smoobu column in `prices.csv`.
- **P03:** priced via Channex (`confidence: check`, not in Smoobu).
- **In `id_map` but not in PriceLabs:**
  - P01 Channex `d1f3…`
  - P04 Vrbo `_20df…`
  - P08 / P09 / P10 Channex
  - P13 Vrbo `_d0a5…` / `_125c…`
  - **all three `_unmatched` Vrbo ids** (`_a7f5…`, `_4a98…`, `_380d…`)
  - Question: remove them from `id_map`?
- **`confidence: check`:** P15-P19 have no PriceLabs listing (unchanged).
- **In PriceLabs but not in `id_map`:** SEG 3588993, EW13 3593000, EW19 3593001.
- Recommended base "Unavailable": P05, EW13, EW19.

**M5. Base vs market** (`data/snapshots/2026-12-18/market.csv`, bedroom-matched Nearby Listings P50 / P75; bases unchanged)

| Listing | Base | P50 | P75 | vs P50 | vs P75 |
|---|---|---|---|---|---|
| EW13 (1-bed; EW19 same coordinates, row not separate) | 295 | 173 | 214 | **+70.5%** | **+37.9%** |
| P12 | 299 | 205 | 247 | +45.9% | +21.1% |
| P20 | 330 | 252 | 321 | +31.0% | +2.8% |
| P13 | 270 | 216 | 264 | +25.0% | +2.3% |
| SEG (3-bed) | 450 | 381 | 484 | +18.1% | -7.0% |
| P04 | 200 | 175 | 216 | +14.3% | -7.4% |
| P05 (4-bed) | 580 | 573 | 702 | +1.2% | -17.4% |
| P11 | 286 | 297 | 331 | -3.7% | -13.6% |
| P06 | 357 | 425 | 533 | -16.0% | -33.0% |

- P01, P02, P03, P07-P10 and P14 have no market row: UNKNOWN.
- **Average open price, next 30 days (`kpi_pack`) vs P50:**
  - P11 £164.33 (-44.7%)
  - P13 £163.60 (-24.3%)
  - P04 £132.67 (-24.2%)
  - P20 £270.38 (+7.3%)
  - P05 £799.20 (inflated by the two +300% blockers)
- **Base vs PriceLabs recommended:**
  - P13 270 vs 250 (+8.0%)
  - P14 565 vs 523 (+8.0%)
  - P12 299 vs 288 (+3.8%)
  - P11 286 vs 278 (+2.9%)
  - P20 330 vs 331
  - P04 200 vs 201
  - SEG 450 vs 450

**M6. PriceLabs min / base / max vs the info pack** (`build/properties.py`, dated 10 Sep 2026, so probably out of date): unchanged from 18 Dec.
- Base differs on P01, P04, P05, P06, P09, P11, P12, P13 and P14.
- Min differs only on **P14 (565 vs 400, special setup)**.
- PriceLabs max is above the pack's "high" on every listing (for example P04 2,000 vs 450).
- P20, SEG, EW13 and EW19 are not in the pack.

**M7. Customizations and DSOs read today** (all read-only):
- **P11:** see H2. Live DSOs:
  - +1% min 4 on 19-22 and 26-27 Dec
  - -4% min 2 on 23-25 Dec
  - -2% min 4-5 on 28 Dec-1 Jan
  - -5% min 2 on 3-7 and 10-14 Jan
  - -5% min 3 on 2 Jan, 8-9 Jan and 15 Jan-28 Feb
- **P05:** +300% min 1 on 21 and 29 Dec (blockers, a-reyhan-0912); -3% min 3 on 22-28 Dec; -5% on 2-7 and 12-31 Jan; -2% on Feb dates with min 3-4. The last P05 DSO edit was on 14 Dec.
- **SEG:**
  - -2% min 2 on 19-20 Dec
  - +5% min 2 on 28 Dec
  - +5% min 4 on 29-30 Dec
  - **+20% min 3 on 31 Dec**
  - -2% min 2 on 1-2 Jan
  - -4% on 4 Jan-28 Feb
  - no change since 17 Dec
- **P12:** see C2.

Data gaps:
1. No `market.csv` in the 19 Dec snapshot. The 18 Dec file is used, and `kpi_pack` `market_percentiles` are null.
2. No Smoobu column for 3090701, SEG, EW13 and EW19: sync is unverifiable there. The meaning of `user_price` is NOT CHECKED.
3. `last_date_pushed` holds only the latest push: P05 (47 h 28 m), P13 Vrbo (44 h 48 m) and the other push-to-push gaps are upper bounds.
4. Causes UNKNOWN for the unlogged refreshes on 18 Dec (07:20Z, 07:42Z, 08:19Z) and 19 Dec (P13 Vrbo 06:22Z, P05 06:44Z, P03 03:13Z), and for P05 missing 18 Dec.
5. Customizations for P05, SEG, P12, P04, P13 and P20 were not re-read today. The overnight cuts on P05, SEG and P12 are attributed to the algorithm only because no DSO changed.
6. The cause of the 60th-day price edge (16 / 17 Feb) is NOT CHECKED.
7. The 180-night floor/ceiling share is NOT CHECKED (60-night files only).
8. 18 Dec and 19 Dec are not in the `prices.csv` files (SEG 19 Dec was read live only): the outcome of P11's 18 Dec +10% is known only from `reservations.csv`.
9. Booking.com availability for SEG 19-21 Dec is NOT CHECKED (bot check / extranet).
10. SEG, EW13 and EW19 bookings are missing from `reservations.csv`: the channel and payout of the EW long stays are UNKNOWN.
11. Who is behind the two IP addresses on Reyhan's login: NOT CHECKED.
