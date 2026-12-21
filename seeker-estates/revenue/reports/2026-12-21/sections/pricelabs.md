## PriceLabs audit (D = 2026-12-21)

**Sources**
- Snapshot `data/snapshots/2026-12-21/` (written 06:54-06:55Z): `prices.csv` (22 Dec-19 Feb; **21 Dec is not in the file**), `listings.csv`, `raw/listing_data.json` (23 listings).
- Day-on-day: `data/snapshots/2026-12-20/` (`prices.csv`, `listings.csv`, `raw/listing_data.json`). The overlap is 22 Dec-18 Feb.
- Market: `data/snapshots/2026-12-20/market.csv` (pulled 20 Dec 06:57-07:00Z). There is no 21 Dec `market.csv`. `kpi_pack.json` `market_percentiles` is null on every ref (`missing.market` = "empty").
- KPI pack: `reports/2026-12-21/kpi_pack.json`.
  - `sync_issues` is non-empty only on P04 (4 dates).
  - `bounds` exists for P04, P05, P06, P11, P13, P14 and P20.
- **Live PriceLabs reads** (read-only, one call per message, all returned status 200):
  - `get_user_logs` at listing level (40 entries), group level (0) and account level (0), 20-21 Dec
  - `get_listing_prices` for P04 on 4-5 Jan with `reason=true`
  - `get_listing_prices` for P20 on 22-23 Dec
  - `get_listing_date_overrides` for P05 from 21 Dec
  - `get_customizations` for EW13 3593000 (occupancy, booking recency, last-minute, min stay; `toggled_on` false)
- **Not called:** any write, sync, refresh or nudge tool.

### Activity log since 20 Dec 07:00Z: 40 listing entries, all by Reyhan (user 209350), in two sessions
- **Session 1: 20 Dec 11:18:45-11:24:27Z.** 21 entries: 16 saves plus 5 Vrbo copies.
- **Session 2: 21 Dec 00:15:19-00:18:27Z** (00:15 London time). 19 entries: 12 saves plus 7 copies (3090701 x2, P13 Vrbo x2, P12 Vrbo x2, P11 Vrbo x1).
- The group and account logs have 0 entries. There is no entry between 20 Dec 07:00Z and 11:18Z, between 11:24Z and 00:15Z, or after 00:18:27Z.
- **Two different IP addresses on one login, the eighth day.** The addresses alternate inside both sessions. Who else uses the login is NOT CHECKED.

The "Effect" column is the day-on-day change on open nights in `prices.csv` from 22 Dec onwards. It includes any engine move on the same nights.

| Time (Z) | Listing | Saved | Was | Effect | Verdict |
|---|---|---|---|---|---|
| 20 Dec 11:18:45, then 21 Dec 00:15:19 | P12 2699998 (+Vrbo `_386e…`) | 20-22 Dec **-15%, then -20%**, min 3 | -10% min 3 (19 Dec) | 22 Dec 228 -> 211 (-£17). 21 Dec is not in the file | **Confirm or revert** (`handbacks.P12`) |
| 20 Dec 11:18:58, then 21 Dec 00:15:24 | P12 (+Vrbo) | 23-25 Dec **+10%, then +2%**, min 3 | 23 Dec min 2; 24-25 Dec premiums (15 Dec) | 237/275/272 -> 262/265/263 (+£6); 23 Dec min 2 -> 3 | Confirm or revert (handback) |
| 20 Dec 11:19:04 | P12 (+Vrbo) | 26-27 Dec 0% min 2 | 15 Dec premiums | 26 Dec 280 -> 279 | Confirm or revert (handback) |
| 20 Dec 11:19:15 / :18 | P12 (+Vrbo) | 10-14 and 17-21 Jan **-3% -> -5%** min 2 | -3% (19 Dec) | **-£32 and -£46** | **Confirm or revert** (handback; cut) |
| 20 Dec 11:21:17 / :24 | P05 3166592 | 8-9 Jan -5% min 3; 10-11 Jan -5% min 2 | UNKNOWN | 8-9 Jan overwritten at 00:16:18Z | See next row |
| 21 Dec 00:16:18 / :22 | P05 | **4-9 Jan and 12-31 Jan -8%** min 3 (live overrides read) | -5% (a-reyhan-1412) | 4-11 Jan **-£187**; 21-28 Jan **-£267** (12-20 Jan booked) | **Confirm or revert** (a-reyhan-1412 said 0% on 4-7 and 24-28 Jan) |
| 20 Dec 11:21:56 | P04 3562176 | 22-23 Dec **-7% -> -10%, min 2** | -7% min 2 (17 Dec) | Sold in the new 21-24 Dec Airbnb stay at Smoobu £150 / £151 | **Confirm or revert:** min 2 for the fourth time vs `listing_facts.P04.min_stay_rule` (now moot for these nights) |
| 20 Dec 11:22:02 | P04 | 20-21 Dec **-10% -> -12%** min 3 | -10% (19 Dec) | 21 Dec: in the booked stay (not in the file) | Not applied: a-p04-dec-0912 said +2% |
| 20 Dec 11:22:09 | P04 | **1-28 Feb -2% -> -5%** min 4 | -2% min 4 (2 Dec) | 1-17 Feb **-£56** (16 nights at -2 to -4) | **Confirm or revert** (new cut) |
| 20 Dec 11:22:33 / :47 | SEG 3588993 | 20 Dec +15%, then **+10% min 1** | -8% min 2 (19 Dec) | Past night. No new SEG reservation in Smoobu (count still 4, ctx21) | **Min 1 applied** (t-seg-bcom-1812), price +10% instead of 0%. **Did not sell** |
| 20 Dec 11:23:26, then 21 Dec 00:17:59 | EW13 3593000 | 20-23 Dec **-8% min 3**, then 21-23 Dec **-12% min 3** | -5% min 2 (19 Dec) | 22-23 Dec 180/186 -> 176/181 (-£9); min 2 -> 3 | **Confirm or revert** (a-eaglewharf-0212 said 0% min 2) |
| 20 Dec 11:23:35 | EW13 | 28 Dec 0% **min 2** | min 6 | 262 -> 273 | **Partly applied.** Still min 2 on a one-night run before the 29 Dec check-in, so it cannot be booked as an arrival. Gap-fill says min 1 |
| 20 Dec 11:23:56 | EW13 | 3 Jan **+10% -> +20%** min 1 | +10% (17 Dec) | **151 -> 184 (+£33)** | **Applied** (a-eaglewharf-0212 asked about +21%) |
| 20 Dec 11:24:27, then 21 Dec 00:18:27 | EW19 3593001 | 20-21 Dec -10% min 2, then **21 Dec +5% min 1** | -8% min 2 (19 Dec) | 21 Dec is not in the file. `occupancy_next_7` 86% suggests 21 Dec was still open at 06:54Z (inference) | Min 1 applied at 00:18Z on the night itself. +5% (above the 0% asked): recognise |
| 21 Dec 00:15:42 | P11 3064196 (+Vrbo `_7fd3…`) | 23-25 Dec **+5% -> 0%** min 2 | +5% (19 Dec) | 240/240/249 -> 230/229/236 (**-£34**) | **Confirm or revert** vs `darts_override_24oct` (+5%). Reyhan undid the item a-reyhan-1912 had recognised |
| 21 Dec 00:15:57 / 00:16:02 | P13 3064856 -> 3090701 and Vrbo `_3d48…` (copied from parent) | **3-7 Jan and 10-14 Jan -8%** min 2 | 3-4 Jan no DSO; 5-7 and 10-14 Jan -5% (16 Dec) | 3064856: 3-7 Jan +£6 (net of engine), 10-14 Jan **-£30**. 3090701: -£5 and -£30 | **Confirm or revert** (a-reyhan-1612: -2% / -3%, 3-4 Jan hold). The copy keeps the twins **identical on 15 nights (6-20 Jan)**, against `listing_facts.P13.twin_listings` |
| 21 Dec 00:16:37 | P06 3288517 | 25-26 Dec **+10% -> +5%** min 2 | +10% (15 Dec) | 404/434 -> 357/381 (-£100, including engine) | Numbers only (`intentional_blocks` P06; a-p06-reopen-0912) |
| 21 Dec 00:17:13 | SEG | 31 Dec **+20% -> +10%** min 3 | +20% (17 Dec) | 746 -> 714 (-£32) | **Confirm or revert** vs the NYE call (t-scott-ellis-2011: +27.6%) |
| 21 Dec 00:17:21 | SEG | 1-2 Jan **-2% -> -5%** min 2 | -2% | 554/543 -> 613/508 (+£24 net; the engine lifted 1 Jan by £59) | **Confirm or revert** (NYE call +4.2%). 2 Jan is min 2 on a one-night run |

**Totals**
- On open nights in the file, the saved date ranges moved **about -£766** day-on-day (save plus engine):
  - P05 -£454
  - P06 -£100
  - P12 -£90
  - P04 -£56
  - P13 -£59 (both twins)
  - P11 -£34
  - SEG -£8
  - EW13 +£35
- **21 of the 28 saves cut PriceLabs prices or deepen a discount.** This goes against the standing direction to cut PriceLabs discounts.
- The 21 Dec nights are not in the file. Their post-save prices (P04, P12, EW13, EW19) are NOT CHECKED.

**Yesterday's proposals, applied or not:**
- **a-reyhan-1912** (confirm or revert the 19 Dec batch): **not reverted.**
  - P04, P12, EW13 and P05 went deeper.
  - P20 3-7 Jan stays at -5%. There is no P20 log entry; the 3-7 Jan prices moved +£3/+1/0/0/+1 from the engine.
  - P04 January stays at -10%. The live 4-5 Jan reason shows the DSO at -10%.
  - P11 23-25 Dec +5%, the one item to recognise, was removed by Reyhan.
- **a-eaglewharf-0212:** partly applied.
  - Applied: EW13 3 Jan raised (+20%, £184); EW19 21 Dec min 1 (at +5%); EW13 28 Dec min 6 -> 2 (not 1).
  - Not applied:
    - EW13 20-23 Dec 0% (it is now -12% min 3)
    - floor 150 -> 165 (`listings.csv` min is still 150 on both EW listings)
    - occupancy profile to Market Driven: live it is still **Aggressive**, with -30% at 10% occupancy within 15 days
    - Booking Recency: still default ON (5% -> 15%)
  - Orphan factor: NOT CHECKED.
  - EW19 30 Dec "hold £354": the engine took it to **£334 (-£20, unlogged)**.
- **a-p04-dec-0912:** **not applied, and moved the opposite way.** 20-21 Dec went -10% -> -12%, 22-23 Dec -7% -> -10% min 2, January stays -10%, and February went -2% -> -5%.
- **t-seg-bcom-1812:** 20 Dec min 1 was applied at 11:22:47Z (at +10%, not 0%). The night did not sell. The Booking.com side is NOT CHECKED.

### Push timing (t-pl-push-1811, day 34)
**Is the refresh rule passing again? No.**

**The 21 Dec 00:15-00:19Z "wave" on live listings is Reyhan's session 2, not a nightly sync.** Each listing pushed 31-49 s after its own save:

| Listing | Save (Z) | Push (Z) |
|---|---|---|
| P12 | 00:15:24 | 00:15:55 |
| P11 | 00:15:42 | 00:16:22 |
| P13 x2 | 00:16:02 | 00:16:37 / :38 |
| P05 | 00:16:22 | 00:16:57 |
| P06 | 00:16:37 | 00:17:09 |
| SEG | 00:17:21 | 00:18:10 |
| EW13 | 00:17:59 | 00:18:33 |
| EW19 | 00:18:27 | 00:19:12 |

- The Vrbo copies followed: P12 `_386e…` at 00:22:37 and P13 `_3d48…` at 00:29:41.
- Source: `get_user_logs`; `listings.csv` `last_push`.

**Live listings with no save were not pushed:**
- **P04 3562176: `last_refreshed_at` 21 Dec 00:16:59Z, but no push.** The last push was **20 Dec 11:22:31Z**, 22 s after Reyhan's P04 save at 11:22:09Z.
  - That makes it **19 h 37 m old at 07:00Z; it crosses 24 h at 11:22:31Z today.**
- **P20 3547481: refreshed 20 Dec 08:35:59Z, pushed 08:36:00Z, with no log entry** at listing, group or account level (an unlogged refresh).
  - There has been no refresh or push since. It is **22 h 24 m old at 07:00Z and crosses 24 h at 08:36:00Z today.**
- **P11 Vrbo `_7fd3…`:** last push 20 Dec 09:08:27Z, also unlogged. It was **not pushed after Reyhan's 00:15:42Z copy to it.**

Push-to-push on recorded data (only the latest push is stored, so these are upper bounds):
- **P06: 19 Dec 06:58:44Z -> 21 Dec 00:17:09Z = 41 h 18 m.**
- **P11, P12, SEG, EW13 and EW19: about 27 h 09 m** each (19 Dec 21:06-21:09Z -> 21 Dec 00:15-00:19Z). P12, SEG, EW13 and EW19 were saved on 20 Dec at 11:18-11:24Z and probably pushed then (inference; not visible).
- P02: 24 h 00 m 39 s (00:12:13Z -> 00:12:52Z).
- Passing: P13 x2 (17 h 47 m), P05 (17 h 32 m), P03 Channex (23 h 53 m), P14 (23 h 56 m), P07, P09, P10 and P01 (about 23 h 55 m) and P08 (23 h 54 m).
- **P05's usual unlogged about 06:44Z refresh did not happen today** (its last push is 00:16:57Z).
- **P13 got its push only from Reyhan's copy.** There was no 06:29Z refresh today.

**Strict rule** (pushed by 07:00Z and less than 24 h since the previous push): **FAIL for the thirteenth night.**
- **9/18 on recorded data:** P07, P09, P10, P01, P08, P14, P13 x2 and P05.
- **At most 13/18** if the unseen 20 Dec 11:18-11:24Z save pushes are counted.
- Fails: P02 (39 s), P06, P11, P04 and P20.
- **The nightly wave (P02 00:12Z, P03 03:02Z, P14 04:42Z, Barking-area 04:53-04:54Z, P08 05:31Z) again covered only blocked and pinned units plus P03. This is the ninth night.**
- **Without the 00:15Z saves, no live listing would have been pushed overnight.** The one live listing PriceLabs refreshed without a save (P04) did not push.

---

### CRITICAL

**C1. t-pl-push-1811 day 34: the nightly sync still does not push live listings.** The 00:15-00:19Z pushes are Reyhan's saves.
- **P04 refreshed at 00:16:59Z without pushing.** It is now out of sync (H1).
- **P20 has had no refresh since 20 Dec 08:35:59Z** (unlogged). It crosses 24 h at 08:36Z today, with 34 open nights (£8,074) priced on that refresh.
- P06 recorded push-to-push: 41 h 18 m.
- Source: `listings.csv` / `raw/listing_data.json` `last_date_pushed`; `get_listing_prices` `last_refreshed_at` (P04 00:16:59Z, P20 20 Dec 08:35:59Z); `get_user_logs`.
- **Check:** PriceLabs > Account > Sync settings (auto-sync on, time); 3562176 and 3547481 > Sync Now history. Raise with PriceLabs support: P04 "refreshed but not pushed" on 21 Dec 00:16:59Z.

**C2. P12 Mile End is still fully on sale after the handback. Reyhan made two more sessions of overrides** (`handbacks.P12`, a-p12-handback-0412).
- **51 open nights, £10,619** (22 Dec-19 Feb); 21 nights, £4,395, to 20 Jan.
- Saves:
  - 20-22 Dec -10% -> -15% -> **-20%** min 3
  - 23-25 Dec premiums -> +10% -> +2% min 3
  - 26-27 Dec premiums -> 0%
  - 10-14 and 17-21 Jan -3% -> **-5%**
  - All copied to Vrbo `_386e…`
- Day-on-day on the saved nights: -£90.
- Smoobu equals PriceLabs on all 51 nights.
- **27 Dec (£285, min 2) is a one-night run before the 28 Dec check-in.**
- **Check:** Corentin's handback decision; PriceLabs > 2699998 and `_386e…` > DSOs 20-27 Dec, 10-14 and 17-21 Jan.

### HIGH

**H1. P04 sync: 4 open dates where Smoobu ≠ PriceLabs by more than £2** (`prices.csv`; matches `kpi_pack` `sync_issues`).

| Date | PriceLabs | Smoobu | Gap |
|---|---|---|---|
| 4 Jan | £148 | £141 | Smoobu -£7 |
| **5 Jan** | **£148** | **£119** | **Smoobu -£29** |
| 20 Jan | £123 | £130 | Smoobu +£7 |
| **19 Feb** | **£166** | **£196** | **Smoobu +£30** (new date; nothing pushed for it) |

- The 8 booked nights 22-29 Dec and 1-3 Jan also differ by £7-10. That does not matter for sales.
- **Evidence on the cause:**
  - Live `user_price` equals `last_price` on 4-5 Jan (141 / 119). Smoobu holds PriceLabs' own last push, so a manual Smoobu override is not indicated.
  - Push is on (`sync_on` True), so sync is not off.
  - No P04 save after 20 Dec 11:22:09Z, and the DSO is unchanged at -10%.
  - What moved is the engine: occupancy-based adjustment +0% on 4-5 Jan (base 200, seasonality -12%, demand -6%, DSO -10% = 148; uncustomized 165). Yesterday's file showed 118 / 117.
  - The fit is refreshed-not-pushed or a push failure (C1). A DSO is not the cause.
- **Check:** 3562176 > last push / Sync Now; Smoobu > 3562176 rates for 4-5 Jan, 20 Jan and 19 Feb.

**H2. Reyhan's 20-21 Dec sessions (28 saves; two different IP addresses on one login, the eighth day): confirm or revert** (table above). Corentin's direction is to cut PriceLabs discounts. Against that:
- **P05 4-9 and 12-31 Jan -5% -> -8% (-£454 on 16 open nights)**
- P04 20-21 Dec -12% and **February -5% (-£56)**
- EW13 21-23 Dec -12% min 3
- P13 3-7 / 10-14 Jan -8% (twins identical on 15 nights)
- SEG 31 Dec +20% -> +10% and 1-2 Jan -5% (NYE call: +27.6% / +4.2%)
- **P11 23-25 Dec +5% -> 0% (-£34) vs `darts_override_24oct`**
- P04 22-23 Dec min 2 vs `min_stay_rule` (moot: booked)
- Recognise: EW13 3 Jan +20% (£184); EW19 21 Dec min 1; SEG 20 Dec min 1 (unsold).
- Source: `get_user_logs`; `get_listing_date_overrides` 3166592; `prices.csv` 20 vs 21 Dec.

**H3. Unlogged engine moves** (open on both days, outside the saved ranges, excluding the 18 Feb edge date):
- **P05: February -£268 on 11 nights** (2-17 Feb, about -6% each). The February DSOs are unchanged since 2 Dec and 7 Dec (read live), so this is the engine; cause NOT CHECKED.
- P05 29 Dec blocker: 2,390 -> £2,217.
- **SEG -£179** (25 of 27 down; 24 Jan-17 Feb, the slide continues; Booking Recency default ON, read 20 Dec)
- **3090701 -£81** (30 of 36 down)
- **EW13 -£72** (8-17 Feb; Aggressive occupancy profile and Booking Recency ON, read live)
- P13 3064856 -£29
- P06 24 Dec -£21
- EW19 30 Dec -£20
- Rises:
  - P04 4-5 Jan +£30 / +£31 (occupancy adjustment to 0%, H1)
  - **P11 4-5 Jan +£25 each** (net +£31)
  - P20 19 Jan 215 -> 240 (net +£28)
  - SEG 30 Dec +£24
- The 18 Feb edge artefact again: P11 -£37, SEG -£43, P20 -£27, P04 -£27.
- **Check:** customizations on 3166592 (not read: occupancy profile, Booking Recency) and 3588993.

**H4. P04's new Airbnb booking, 21-24 Dec** (`reservations.csv`: booked 20 Dec; the time is not in the file; total £343.48 incl. £142 cleaning; commission £75.25).
- Its 22 / 23 Dec `booked_price` (£150 / £151) equals the Smoobu rates pushed at 11:22:31Z after Reyhan's 22-23 Dec -10% save. So it was most likely booked after that push (inference).
- The pushed 21 Dec price is UNKNOWN.
- Paid vs PriceLabs: passed to channel / a-airbnb-rules (not reconciled here).

### MEDIUM

**M1. Sync on the other listings:** 0 open nights with a gap over £2 on P12, P11, P13 3064856, P05, P14, P06 and P20 (`prices.csv` 22 Dec-19 Feb).
- **P06 24-26 Dec is now PriceLabs 354 / 357 / 381 = £1,092 = the Smoobu stored rate**, after the 00:17:09Z push.
  - The 20 Dec file had PriceLabs £1,213 vs Smoobu live £1,142 (a-tidy).
  - Today's live Smoobu GET was NOT CHECKED by this agent.
  - The cause of the earlier £1,142 remains NOT CHECKED.
- Sync cannot be verified on 3090701 (48 open nights), SEG (32), EW13 (20) or EW19 (1): there is no Smoobu column.
- P03 is on Channex.

**M2. Floor and ceiling** (60-night window, 22 Dec-19 Feb; the 180-night share is NOT CHECKED)
- **P14: 60/60 open nights at the £565 minimum (£33,900).** Special setup: numbers only.
- Every other listing: 0 at min and 0 at max (`kpi_pack` `bounds`).
- Closest to the floor:
  - P04 8 Jan £115 vs £90
  - P13 10 Jan £150 vs £110
  - EW13 22 Dec £176 vs £150
- **EW13 3 Jan is no longer at the floor** (£151 -> £184).

**M3. Base vs market** (`data/snapshots/2026-12-20/market.csv`, Nearby Listings matched by bedroom count; base unchanged on every listing)

| Listing | Base | P50 | P75 | vs P50 | vs P75 | Average open price next 30 vs P50 |
|---|---|---|---|---|---|---|
| EW13 (1-bed) | 295 | 174 | 211 | +69.5% | +39.8% | £214.88 (8 nights, own calculation) +23.5% |
| P12 | 299 | 206 | 240 | +45.1% | +24.6% | £209.29 (21 nights, own calculation) +1.6% |
| P20 | 330 | 250 | 320 | +32.0% | +3.1% | £258.40 (`kpi_pack`) +3.4% |
| P13 | 270 | 217 | 263 | +24.4% | +2.7% | £166.29 **-23.4%** |
| SEG (3-bed) | 450 | 389 | 486 | +15.7% | -7.4% | £641.00 (5 nights, NYE) |
| P04 | 200 | 174 | 219 | +14.9% | -8.7% | **£120.00 -31.0%** (yesterday -28.7%) |
| P05 (4-bed) | 580 | 570 | 700 | +1.8% | -17.1% | £600.00 (inflated by the 29 Dec blocker) |
| P11 | 286 | 293 | 332 | -2.4% | -13.9% | **£165.45 -43.5%** |
| P06 | 357 | 422 | 531 | -15.4% | -32.8% | £364.00 -13.7% (3 nights) |

- P01-P03, P07-P10, P14 and EW19 have no market row of their own: UNKNOWN.

**M4. Min stay** (policy: 2-3 nights; 5 at 2+ months, i.e. from 21 Feb, outside the file)
- **Min 1:**
  - P05 29 Dec £2,217 (+300% blocker)
  - P20 26 Dec £503
  - EW13 3 Jan £184
  - EW19 30 Dec £334
- **Unsellable as an arrival** (one-night run at min 2+). A gap-fill rule (t-gapfill-2012) would sell these:
  - **EW13 28 Dec (min 2, £273)**
  - **SEG 2 Jan (min 2, £508; re-saved by Reyhan 00:17:21Z)**
  - P11 25 Dec (£236)
  - P20 7 Jan (£223) and 30 Jan (£236)
  - P05 11 Jan (£397), 28 Jan (£366) and 5 Feb (£421); P05 27 Jan is min 3 on a 2-night run
  - P12 27 Dec (handback)
  - P06 26 Dec (numbers only)
- **Min 4+ on open nights inside 2 months:**
  - **P04 19** (1-19 Feb, re-saved min 4 on 20 Dec 11:22:09Z)
  - P20 13
  - SEG 13
  - P05 10
  - P13 7 each
  - EW13 3
  - P14 25 (special setup)
- **EW13 profile (live): weekday 3 / weekend 4 within 90 days; 4 / 5 within 150; 6 / 7 within 365.** The weekend 4 is above the 2-3 policy.

**M5. Listing hygiene** (`raw/listing_data.json` vs `data/id_map.json`)
- 23 listings: all push on, none hidden. Base, min and max are unchanged.
- **P02 Vrbo `_ca1c…`:** push on, last push 24 Feb 2026 (about 300 days). Question: is it live? (t-p02-vrbo)
- **Vrbo copies inherit Reyhan's DSOs and push separately:**
  - P12 `_386e…`: 4 more copies
  - P13 `_3d48…`: 2
  - P11 `_7fd3…`: 1 copy, **but it was not pushed after the copy** (last push 20 Dec 09:08Z)
  - Question: are they live?
- **P13 3090701:** a second Smoobu listing for one flat. It now receives copy-from-parent DSOs. The twins are identical on 15 open nights (6-20 Jan).
- **P03:** priced via Channex (`confidence: check`).
- **`_unmatched`:** the three Marylebone Vrbo ids are push off and absent from PriceLabs `listing_data`. Question: remove them from `id_map`?
- **In `id_map` but not in PriceLabs:**
  - P01 / P08-P10 Channex copies
  - P04 Vrbo `_20df…`
  - P13 Vrbo `_d0a5…` / `_125c…`
- **`confidence: check`:** P15-P19 have no PriceLabs listing (t-unmapped).
- **In PriceLabs but not in `id_map`:** SEG 3588993, EW13 3593000, EW19 3593001 (a-tidy).
  - EW19 `recommended_base_price` is now 308 (was "Unavailable").
  - P13 3090701 / Vrbo: 250 -> 254.
- **1455 (the unsynced Barking Airbnb copy), day 52:** it has no PriceLabs listing, so PriceLabs cannot close it.
  - P04 1-3 Jan is booked in PriceLabs and Smoobu.
  - Whether 1455 is closed on 2-3 Jan is NOT CHECKED by this agent (t-p04-doublebook).

**M6. PriceLabs min / base / max vs the info pack** (`build/properties.py`, last commit 3 Nov, out of date): unchanged.
- Base differs on P01, P04, P05, P06, P09, P11, P12, P13 and P14.
- Min differs only on P14 (565 vs 400, special setup).
- P20, SEG, EW13 and EW19 are not in the pack.

```json
{"findings":[
{"ref":"Portfolio P04 P20","severity":"critical","finding":"t-pl-push-1811 day 34, strict rule FAIL (9/18 recorded, at most 13/18): the 21 Dec 00:15-00:19Z live pushes are Reyhan's saves (each 31-49 s after the save), nightly wave covered no live listing for the ninth night; P04 refreshed 00:16:59Z but not pushed (last push 20 Dec 11:22:31Z, 22 s after Reyhan's save; crosses 24 h 11:22Z today); P20 unlogged refresh+push 20 Dec 08:35:59/08:36:00Z, none since (crosses 24 h 08:36Z today); P06 41 h 18 m push-to-push; P11 Vrbo not pushed after the 00:15:42Z copy","source":"listings.csv last_push; get_listing_prices last_refreshed_at; get_user_logs"},
{"ref":"P12","severity":"critical","finding":"Handed back but 51 open nights £10,619 (22 Dec-19 Feb); Reyhan 20 Dec 11:18-11:19Z and 21 Dec 00:15Z: 20-22 Dec -10% -> -15% -> -20% min 3, 23-25 Dec +10% -> +2% min 3, 26-27 Dec 0%, 10-14 / 17-21 Jan -3% -> -5%, copied to Vrbo; -£90 on saved nights","source":"get_user_logs; prices.csv 20 vs 21 Dec; policy handbacks.P12"},
{"ref":"P04","severity":"high","finding":"Smoobu != PriceLabs: 4 Jan £141 vs £148, 5 Jan £119 vs £148, 20 Jan £130 vs £123, 19 Feb £196 vs £166; Smoobu = PriceLabs last_price, engine OBA moved to 0% after the last push; refreshed-not-pushed","source":"prices.csv; kpi_pack sync_issues; get_listing_prices 3562176 reason"},
{"ref":"P05 P04 P13 EW13 SEG P11 P06","severity":"high","finding":"Reyhan 20 Dec 11:18:45-11:24:27Z and 21 Dec 00:15:19-00:18:27Z: 40 entries / 28 saves, two different IP addresses on one login (eighth day), 21 of 28 cut: P05 4-9 / 12-31 Jan -5% -> -8% (-£454), P04 20-21 Dec -12%, Feb -2% -> -5% (-£56), 22-23 Dec -10% min 2 (min_stay_rule; now booked), EW13 21-23 Dec -12% min 3, P13 3-7 / 10-14 Jan -8% copied to 3090701 (twins identical 15 nights), SEG 31 Dec +20% -> +10% and 1-2 Jan -5% (NYE call), P11 23-25 Dec +5% -> 0% (-£34, darts_override_24oct): confirm or revert. a-reyhan-1912, a-p04-dec-0912 not applied (opposite direction); a-eaglewharf-0212 partly (EW13 3 Jan +20% £184, EW19 21 Dec min 1, EW13 28 Dec min 2 not 1; floor 150 and Aggressive OBA unchanged); t-seg-bcom-1812 20 Dec min 1 applied 11:22:47Z at +10%, unsold","source":"get_user_logs listing; get_listing_date_overrides 3166592; get_customizations 3593000; prices.csv"},
{"ref":"P05 SEG 3090701 EW13","severity":"high","finding":"Unlogged engine cuts: P05 Feb -£268 on 11 nights (DSOs unchanged since 2/7 Dec) and 29 Dec 2,390 -> 2,217; SEG -£179; 3090701 -£81; EW13 -£72; rises P04/P11 4-5 Jan +£25-31, P20 19 Jan +£25","source":"prices.csv 20 vs 21 Dec; get_listing_date_overrides 3166592"},
{"ref":"P04","severity":"high","finding":"New Airbnb 21-24 Dec booked 20 Dec, total £343.48 incl. £142 cleaning; 22/23 Dec booked at £150/£151 = Smoobu rates after Reyhan's -10% save pushed 11:22:31Z; paid vs PL to channel","source":"reservations.csv; prices.csv"},
{"ref":"P06","severity":"medium","finding":"24-26 Dec now PL 354/357/381 = £1,092 = Smoobu stored after 00:17:09Z push (Reyhan 25-26 Dec +10% -> +5%); earlier £1,213 vs £1,142 cause NOT CHECKED","source":"prices.csv; get_user_logs"},
{"ref":"Portfolio","severity":"medium","finding":"Unsellable arrivals: EW13 28 Dec, SEG 2 Jan, P11 25 Dec, P20 7 / 30 Jan, P05 11 / 27-28 Jan / 5 Feb, P12 27 Dec, P06 26 Dec; min 4+ inside 2 months on P04 (19), P20, SEG (13), P05 (10); EW13 profile weekend 4 within 90 days","source":"prices.csv; get_customizations 3593000"},
{"ref":"P11 P04 P13","severity":"medium","finding":"Open avg next 30 vs bedroom P50: P11 £165.45 -43.5%, P04 £120.00 -31.0%, P13 £166.29 -23.4%","source":"kpi_pack avg_open_price_next30; data/snapshots/2026-12-20/market.csv"},
{"ref":"P14","severity":"medium","finding":"60/60 open nights at £565 min (special setup, numbers only)","source":"prices.csv; kpi_pack bounds"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19","severity":"medium","finding":"P02 Vrbo push on, last push 24 Feb 2026; Vrbo copies inherit DSOs (P11 copy not pushed after 00:15Z copy); three _unmatched Marylebone Vrbo ids push off, absent; SEG/EW13/EW19 not in id_map; P15-P19 no PriceLabs listing; 1455 day 52 no PriceLabs listing, 2-3 Jan Airbnb status NOT CHECKED","source":"raw/listing_data.json; data/id_map.json"}
],
"gaps":["21 Dec not in prices.csv; post-save 21 Dec prices on P04/P12/EW13/EW19 NOT CHECKED","No 21 Dec market.csv; 20 Dec file used; kpi_pack market_percentiles null","No Smoobu column for 3090701, SEG, EW13, EW19","last_date_pushed holds only the latest push; push-to-push are upper bounds; 20 Dec 11:2xZ save pushes not visible","Cause of P20 08:36Z and P11 Vrbo 09:08Z unlogged pushes UNKNOWN","P05 8-11 Jan DSO before 20 Dec UNKNOWN","Customizations for P05, P04, P12, P13, P20, SEG not read today; EW13 orphan factor NOT CHECKED","180-night floor/ceiling NOT CHECKED (60-night files)","Second IP on Reyhan's login NOT CHECKED","Live Smoobu GET (P06 £1,142) and 1455 Airbnb status NOT CHECKED","P04 21-24 Dec booking time and 21 Dec pushed price UNKNOWN"]}
```

Data gaps:
1. 21 Dec is not in `prices.csv` (the file starts 22 Dec). The post-save 21 Dec prices on P04, P12, EW13 and EW19 are NOT CHECKED.
2. There is no 21 Dec `market.csv`, so the 20 Dec file is used. `kpi_pack` `market_percentiles` are null.
3. No Smoobu column for 3090701, SEG, EW13 and EW19, so sync is unverifiable there.
4. `last_date_pushed` keeps only the latest push. Push-to-push gaps are upper bounds, and the 20 Dec 11:18-11:24Z save pushes are not visible.
5. The causes of the unlogged P20 (20 Dec 08:35:59Z refresh / 08:36:00Z push) and P11 Vrbo (09:08:27Z) pushes are UNKNOWN.
6. The P05 8-11 Jan DSO before 20 Dec is UNKNOWN.
7. Customizations for P05, P04, P12, P13, P20 and SEG were not read today. The EW13 Orphan factor is NOT CHECKED. The per-night engine cause (P05 February -6%) is NOT CHECKED.
8. The 180-night floor/ceiling share is NOT CHECKED (60-night files only).
9. Who is behind the second IP address on Reyhan's login is NOT CHECKED.
10. Today's live Smoobu GET (P06 £1,142) and the Airbnb status of 1455 on 2-3 Jan are NOT CHECKED.
11. The P04 21-24 Dec booking time and the 21 Dec pushed price are UNKNOWN.
