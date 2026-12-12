## PriceLabs audit (D = 2026-12-12)

**Sources**
- Snapshot `data/snapshots/2026-12-12/`: `raw/listing_data.json`, 19 `raw/prices_*.json` (13 Dec-10 Feb), `prices.csv`, `listings.csv`. Baseline: `data/snapshots/2026-12-11/` and `reports/2026-12-11/sections/pricelabs.md`. Market: `data/snapshots/2026-12-11/market.csv` (11 Dec rows; there is no 12 Dec market.csv; `kpi_pack.json` `missing.market` = "empty", `market_percentiles` null on every ref).
- KPI pack `reports/2026-12-12/kpi_pack.json`: `sync_issues` is non-empty only for **P06** (13/14/15 Dec). `bounds` present for P04, P05, P06, P11, P13, P14, P20.
- **Live PriceLabs reads on 12 Dec, all read-only, status 200:**
  - `get_user_logs` listing, group, account (11-12 Dec)
  - `get_listing_prices` with `reason`: 3288517 13-15 Dec and 26 Dec; 3588993 17 Dec and 31 Dec-1 Jan; 3593001 30-31 Dec; 3593000 26-27 Dec; 3064196 3 Jan and 11-12 Jan; 3547481 3 Jan and 26 Dec; 2699998 26-27 Dec and 16 Dec; 3064856 9-10 Jan; 3090701 9-10 Jan; 3562176 10-12 Jan
  - `get_customizations` (occupancy-based adjustment + booking factor): 3064856, 3090701, 3064196, 3593000, 3593001, 3288517, 3562176, 3166592, 3547481, 2699998, 3588993, 3267077
  - `get_listing_date_overrides`: 3064856, 2699998, 3288517, 3593000, 3593001, 3588993, 3547481, 3562176
- **Process note:** the group and account `get_user_logs` calls were sent together in one message, which breaks the one-call-at-a-time rule (both read-only, both 200, both returned 0 entries). Every other call was sent on its own.
- No write, sync or refresh tool was called. Smoobu was not read live. PriceLabs = Smoobu comes from `prices.csv`. 3090701, Scott Ellis 3588993, EW13 3593000 and EW19 3593001 have no `ref` and no Smoobu price in `prices.csv`, so they were **not compared**.
- **Policy respected:**
  - Not raised: the P02/P03/P06/P07 blocks as blocks, P14 (numbers only), P13 as one flat, the 15%/20% stay discounts and the Visibility Booster.
  - Reyhan's edits that conflict with standing decisions or with "cut PriceLabs discounts" are marked **confirm or revert**.

### First questions answered

**(a) What triggered 11 Dec 07:50Z, 22:45Z and 12 Dec 06:49Z. Fourth night running.**

`get_user_logs` since 11 Dec:
- Listing: **5 entries, all by Reyhan, all "Added Date Specific Override", 11 Dec 22:43:28-22:45:13Z** (Scott Ellis x3, EW19 x2). No other entry on 11 or 12 Dec.
- Group: 0. Account: 0.
- There is no `push_price`, Sync Now or refresh entry, and no base/min/max change.

| Push | Listings | Log entry | Cause |
|---|---|---|---|
| **11 Dec 07:50:25-07:50:36Z** (refresh / push) | P13 3064856 07:50:26, P12 2699998 07:50:28, 3090701 07:50:28, P06 3288517 07:50:29, EW13 3593000 07:50:32, P05 3166592 07:50:36 | **none** | **UNKNOWN.** Six listings in 11 s looks like a batch job, not a save (inference). This is the same group of listings Reyhan saved on 10 Dec at 18:35-18:40Z (plus P05), minus EW19. |
| **11 Dec 22:45:19Z / 22:45:35Z** | Scott Ellis 3588993, EW19 3593001 | Reyhan saves at 22:43:28-22:44:04Z (SEG) and 22:45:06-22:45:13Z (EW19) | **Reyhan's DSO saves** (refresh about 15-20 s after the last save on each listing). |
| **12 Dec 06:48:59Z / 06:49:00-02Z** | P20 3547481, P04 3562176 | **none** | **UNKNOWN.** Same pair and same same-second pattern as their unexplained 10 Dec 08:01:09Z push. |

- **Fourth night running: yes.** Tonight's waves pushed only listings that were not pushed during 11 Dec:
  - P02 00:09:02Z; P11 00:45:00Z
  - P14 05:36:54Z; P07 / P01 / P10 / P09 / P08 05:45:05-05:47:08Z
  - **Skipped: all 8 listings pushed during 11 Dec**: P12, P13 x2, P05, P06, EW13 (07:50Z) and SEG, EW19 (22:45Z).
  - **P04 and P20 were in neither the 11 Dec nor the 12 Dec night wave.** Their gap was **46 h 47 m 51 s** (10 Dec 08:01:09Z -> 12 Dec 06:49:00Z). For all of 11 Dec they carried bands from 10 Dec 08:01Z.
  - History: 9 Dec 2 skipped; 10 Dec 6; 11 Dec 9; 12 Dec 8 (+ P04/P20 missed a whole night).
  - Inference (unchanged): a daytime refresh or push takes the listing out of the next nightly run. PriceLabs does not document this; NOT CHECKED (support).

**t-pl-push-1811 day 25** (`listing_data.json`, ages at 07:00Z)

| Listing | 11 Dec push (Z) | 12 Dec push (Z) | Push-to-push gap | Age at 07:00Z |
|---|---|---|---|---|
| P02 2999946 | 00:10:01 | 00:09:02 | 23 h 59 m 01 s | 6 h 50 m 58 s |
| P11 3064196 | 00:18:00 | 00:45:00 | **24 h 27 m 00 s** | 6 h 15 m 00 s |
| P14 3267077 | 05:40:10 | 05:36:54 | 23 h 56 m 44 s | 1 h 23 m 06 s |
| P07 / P01 / P10 / P09 / P08 | 06:08:52-06:10:18 | 05:45:05-05:47:08 | 23 h 36 m 09 s-23 h 36 m 54 s | 1 h 12 m 52 s-1 h 14 m 55 s |
| **P20 3547481 / P04 3562176** | none (10 Dec 08:01:09) | 06:49:00 / 06:49:02 (no log) | **46 h 47 m 51 s / 46 h 47 m 53 s** | 0 h 11 m |
| Scott Ellis 3588993 | 00:24:25, then 22:45:19 (save) | none | 22 h 20 m 54 s | 8 h 14 m 41 s |
| **EW19 3593001** | 22:45:35 (save) | none | **28 h 05 m 16 s** (from 10 Dec 18:40:19) | 8 h 14 m 25 s |
| **P12 / P13 x2 / P05 / P06 / EW13** | 07:50:26-07:50:36 (no log) | none | 13 h 10 m-13 h 15 m | **23 h 09 m 24 s-23 h 09 m 34 s** (24 h at 07:50Z today) |

- **Strict rule (b)** (a push this morning by 07:00Z **and** a gap under 24 h): **FAIL.** 7 of 18 Smoobu listings pass (P02, P14, P07, P01, P10, P09, P08). P11 fails on gap (24 h 27 m); P04/P20 fail on gap (46 h 48 m); 8 listings had no push this morning. **Count stays 0 of 3.**
- **Redefinition as written** (last push by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu):
  - Reading "gap" as age at 07:00Z (yesterday's reading): **FAIL on 1 of 18: P06** (PriceLabs = Smoobu fails on 13/14/15 Dec, see C2). All ages are under 24 h 30 m; the oldest is P05 at 23 h 09 m 24 s.
  - Reading "gap" as push-to-push: P04 and P20 also fail (46 h 48 m). EW19 also fails (28 h 05 m).
  - Caveat: PriceLabs = Smoobu is verified only for the 14 mapped Smoobu listings.
- **With "refreshed since 00:00Z": FAIL on 8 of 18** (P12, P13 x2, P05, P06, EW13, SEG, EW19).
  - Price effect now: **P12 27 Dec £307** (about £276 if refreshed), **EW13 27 Dec £254** (about £226). Both still use the 16-30-day band from 11 Dec 07:50Z (factors in (b)).
- **Recommend (unchanged):** Corentin adopts the redefinition **with** the refresh clause. Ask PriceLabs support: what pushed P12/P13/P05/P06/EW13 at 11 Dec 07:50Z and P04/P20 at 12 Dec 06:49Z with no log entry, and why P04/P20 were left out of a whole night.

**(b) Every change since 11 Dec 06:00Z** (logs + 11 -> 12 Dec diff, factors from `reason`)

*Reyhan, 11 Dec 22:43-22:45Z (live DSO lists confirm):*
- **Scott Ellis 3588993:** 29-30 Dec **+20% min 4**; 31 Dec **+30% min 4** (was +10%); 1-2 Jan **min 2**, no price change (was min 3).
- **EW19 3593001:** 29-30 Dec **+20% min 4** (was +5%); 31 Dec **+30% min 4** (was +15%).
- These are premiums. They do not conflict with "cut PriceLabs discounts" or with policy: **recognise, no revert.**

*Factors on the key dates:*
- **P06 3288517 (refreshed 11 Dec 07:50:28Z):**
  - **26 Dec 508 -> 386 (the missed 15-day step landed):** Seasonality -1% (£355), Demand +11% (£395), **Occupancy Based Adjustment -15%** (£335; was +10%), DSO +15% = **£386**. Yesterday's forecast was about £416 (it assumed -10%): **£30 too high**.
  - 13 Dec 335 -> 311: Seasonality -1% (£355), Demand -6% (£333), **Occupancy -15%** (£283), DSO +10% = £311. Same factors on 14 Dec (Demand -14%; £289) and 15 Dec (Demand -12%; £296). This is the same 0-15-day band step on 12-26 Dec: open nights **£2,591 -> £2,314 (-£277)**.
  - **PriceLabs ≠ Smoobu 13-15 Dec: see C2.**
- **Scott Ellis 3588993 (refreshed 11 Dec 22:45:18Z, Market Driven):**
  - **17 Dec 359 -> 420**: Seasonality +2% (£460), Demand -11% (£410), **Occupancy Based Adjustment +2%** = £420. There is no price DSO on 17 Dec. Yesterday's £359 back-solves to an occupancy factor of about -12% (359/410; inference). The flip came with the 13-16 Dec block, which lifted next-30 occupancy from 57% to 70% (`listing_data.json`). **The block (not a booking) raised the open nights by about 17%.**
  - **31 Dec 790 -> 934**: Seasonality -5% (£428), Demand +53% (£653), Occupancy +10% (£719), **DSO +30%** (was +10%) = £934.
  - 1 Jan £661: Demand +40% (£601), Occupancy +10%; min 2 (Reyhan). 2 Jan £540, min 2.
  - Open nights: **17-20 Dec £1,802** (was £1,541, +£261), min 3/3/2/2; **29 Dec-2 Jan £3,892** (was £3,523, +£369), min 4/4/4/2/2.
- **Scott Ellis 13-16 Dec block and EW19 13 Dec block:** PriceLabs shows `booking_status` "Blocked" (was open at £345/323/312/328 and £214). There is **no PriceLabs log entry** for either, and PriceLabs DSOs do not create blocks, so the blocks came from the Smoobu calendar side (Smoobu block, owner use, or a channel). Who and why: NOT CHECKED (Smoobu/ops).
- **EW19 3593001, 30-31 Dec 291/321 -> 350/379:** Seasonality -15% (£252), Demand +45% (£365), **Occupancy -20%** (£292; Aggressive 16-30-day band), DSO **+20%** = £350 (30 Dec) / **+30%** = £379 (31 Dec). Reyhan's premium sits on top of a -20% occupancy cut. 1-8 Jan fell 5-7%. Four January nights are at the £165 floor (4, 6, 7, 10 Jan).
- **EW13 3593000, 26 Dec 258 -> 229:** Seasonality -14% (£254), Demand +3% (£261), **Occupancy -20%** (£208; was -10%), DSO +10% = **£229**. Forecast was about £230 (on target).
- **P11 3064196 (refreshed 12 Dec 00:44:59Z), 3-10 Jan -10/-11%:**
  - 3 Jan 173 -> 156: Seasonality -23% (£221), Demand -18% (£183), **Occupancy -10%** (£164), DSO -5% = £156. Yesterday's price fits Occupancy 0% (183 x 0.95 = £174; inference).
  - Open 3-10 Jan **£1,509 -> £1,353 (-£156)**.
  - 11 Jan 147 -> 155: Demand -11% (£182), **Occupancy -10%** (16-30-day band), DSO -5%. Forecast was about £173 (assumed 0%): **£18 too high**.
- **P20 3547481 (refreshed 12 Dec 06:48:59Z):**
  - 3 Jan 238 -> 210: Seasonality -17% (£274), Demand -10% (£246), **Occupancy -10%** (£221), DSO -5% = £210. Open 3-9 Jan **£1,633 -> £1,463 (-£170)**.
  - **26 Dec 556 -> 518:** Seasonality -6% (£309), Demand +10% (£341), Orphan Day Price Factor -20% (£272), **Occupancy -5%** (£259; was +0%), **DSO +100%** = £518, min 1.
- **P12 2699998 (refreshed 11 Dec 07:50:27Z, Custom profile):**
  - 16 Dec 235 -> 219: Seasonality -9% (£273), Demand -9% (£249), **Occupancy -10%** (£224; the 25 Dec read on 11 Dec showed -5%), DSO -2% = £219.
  - **26 Dec 303 -> 274:** Seasonality -9% (£271), Demand +7% (£290), **Occupancy -10%** (£261; was 0%), DSO +5% = £274. Forecast was about £288: **£14 too high**.
  - 27 Dec £307 is still on Occupancy **+0%** (16-30-day band from 11 Dec 07:50Z); DSO +5%.
  - Open 15-27 Dec **£3,440 -> £3,260 (-£180)**. Booked 30 Dec-1 Jan +5-8% (no revenue effect).
- **P13 3064856 (Aggressive, refreshed 11 Dec 07:50:25Z):**
  - 9 Jan 164 -> 151: Seasonality -18% (£222), Demand -3% (£216), **Occupancy -20%** (£173), **Booking Recency Factor -8%** (£159; labelled "custom" in `reason` although the setting reads "default"), DSO -5% = £151.
  - 10 Jan 166 -> 156: Demand -8% (£205), **Occupancy -20%** (£164), DSO -5% = £156.
- **P13 twin 3090701 (Market Driven):**
  - 9 Jan 197 -> 185: same Seasonality/Demand, **Occupancy -10%** (was -4%), DSO -5%. No Booking Recency Factor on this date.
  - 10 Jan 162 -> 175: **Occupancy -10%**, DSO -5% = £175.
  - 3-10 Jan: **£1,227 (3064856) vs £1,487 (3090701)**, £260 apart (yesterday £1,259 vs £1,564).
- **P04 3562176 (refreshed 12 Dec 06:49:01Z):**
  - **10 Jan 133 -> 157, 11 Jan 134 -> 159** (the 30-day step, 2 days at once): Occupancy -15% -> **+0%**, DSO -5%. Forecasts £157 / £158: on target.
  - 12 Jan £138: still on the 31-60-day band (Occupancy -15%).
  - 26-27 Dec -10% are booked nights.

*Yesterday's confirm-or-revert items (live DSO lists today): all unchanged, no new log entry.*
- P13 3064856 13-18 Dec **-2% min 2** (`updated_at` 10 Dec 18:35:40Z): open £1,094 (twin £1,191)
- P12 12-20 Dec **-2% min 3** (10 Dec 18:35:15Z)
- P06 12-13 Dec **+10%**, 14-16 Dec **+10% min 2** (10 Dec 18:38:44 / 18:38:48Z)
- EW13 15-23 Dec **min 3** (10 Dec 18:39:28Z); EW19 13-19 Dec **min 3** (10 Dec 18:39:44Z)
- P20 1-31 Jan **-5% min 3** (9 Dec 15:32:10Z); P20 26 Dec **+100% min 1** (18 Nov 12:17:57Z)
- P04 2-31 Jan **-5% min 3** (9 Dec 15:32:28Z); P04 13-15 Dec **min 2** (8 Dec 17:16:39Z; open 159/157/157 = £473, **starts tomorrow**)
- EW19 3-31 Jan **-2%** (8 Dec 17:17:45Z)

*Others:* P03 Bayswater (Channex, intentional block) pushed 11 Dec 19:24:23Z (gap 23 h 29 m 20 s); 26 Dec 398 -> 367. P02/P07/P01/P08/P09/P10 (blocked or handed back): numbers only. P14: 0 price changes.

**(c) Forecast for tomorrow** (**estimates**; bands from today's `reason` and live customizations; assumes occupancy is unchanged and that the listing is refreshed tonight)
- **27 Dec (already 15 days out; step pending on the stale listings).** Open only on P12, EW13 and P14:
  - **P12 £307 -> about £276** (292 x 0.90 x 1.05; Custom 0-15-day band -10%, as on 16 and 26 Dec)
  - **EW13 £254 -> about £226** (269 x 0.80 x 1.05; Aggressive 0-15-day band -20%, as on 26 Dec)
  - P14 is pinned at £565 (min)
- **12 Jan enters the 16-30-day band on 13 Dec:**
  - **P04 £138 -> about £162** (171 x 1.00 x 0.95)
  - **P11 £152 -> about £162** (189 x 0.90 x 0.95; band -10%, as on 11 Jan)
  - P12, P13 x2, P05, P20, EW13/EW19: NOT ESTIMATED (their 12 Jan factors were not read).
- If P12, P13 x2, P05, P06, EW13, SEG and EW19 are skipped again tonight, the 27 Dec step and the 11-12 Jan steps wait one more day on those listings.

**(d) Profiles, P13 base, P14, SEG**
- **Occupancy profile (live `get_customizations`, 12 Dec): no listing changed from yesterday.**
  - **Aggressive:** P11 3064196, P13 3064856, EW13 3593000, EW19 3593001, P06 3288517, P04 3562176, P05 3166592, P20 3547481. Bands: 0-15 days -30% (≤10% occupancy) to 0% (100%); 16-30 days -20% to +10%; 31-60 days -15% to +20%.
  - **Custom:** P12 2699998 (0-15 days -15% to 0%; 16-30 days -10% to +10%; 31-60 days -5% to +15%).
  - **Market Driven:** Scott Ellis 3588993, P13 twin 3090701.
  - **P14 3267077:** no occupancy or booking-recency customization switched on at listing level (empty response with `toggled_on` = true).
  - Booking Recency Factor: **on, default (5-15%, next 30 days) on all 11 listings read.**
- **P13: 3064856 Aggressive vs 3090701 Market Driven (unchanged).** 9 Jan: occupancy factor -20% vs -10%, plus -8% recency on 3064856 only: **£151 vs £185**.
- **P13 base £270 on both twins vs recommended £250 / £250** (unchanged): base +8% vs the recommendation.
- **P14 (numbers only):** 60 of 60 open nights at **£565** (min = base), 13 Dec-10 Feb **£33,900**; occupancy next 30 days **0% vs a 39% market**; recommended base **£523**; push 05:36:54Z (gap 23 h 56 m 44 s); min 4 on Friday-Sunday.
- **Scott Ellis:** recommended base **£446** vs base **£450** (-0.9%), unchanged. P20 recommended base **£328** vs £330. P11 recommended **£278** vs £286. EW13 / EW19 recommended base still "Unavailable".

---

### CRITICAL

**C1. t-pl-push-1811 day 25: strict rule (b) FAILED for the fourth night running; 8 of 18 Smoobu listings skipped after daytime pushes; P04/P20 went 46 h 48 m without a push.**
- Skipped tonight: P12 2699998, P13 3064856 / 3090701, P05 3166592, P06 3288517, EW13 3593000 (last push 11 Dec 07:50:26-07:50:36Z, **no log entry**), Scott Ellis 3588993 and EW19 3593001 (22:45:19 / 22:45:35Z, Reyhan saves).
- P04 3562176 / P20 3547481: last push 10 Dec 08:01:09Z, next push 12 Dec 06:48:59-06:49:02Z (**no log entry**); missed the whole 11 Dec night.
- Strict: 7/18 pass. Redefinition (age reading): 17/18 (P06 fails sync). With the refresh clause: 10/18.
- Stale bands now: **P12 27 Dec £307** (about £276), **EW13 27 Dec £254** (about £226).
- Source: `data/snapshots/2026-12-12/raw/listing_data.json` (`last_date_pushed`, `last_refreshed_at`); `get_user_logs`.
- **Check:** PriceLabs support (source of the 07:50Z and 06:49Z pushes; daytime push -> nightly skip). Corentin: adopt the redefinition plus "refreshed since 00:00Z".

**C2. P06 Marylebone: PriceLabs ≠ Smoobu on 13-15 Dec (the only open nights off by more than £2).**
- 13 Dec **£311 vs £299** (-£12, min 4; tomorrow); 14 Dec **£289 vs £277** (-£12); 15 Dec **£296 vs £277** (-£19). Total **£43 below PriceLabs** on 3 nights. 16 Dec £294 = £294; 24-26 Dec match.
- Source: `kpi_pack.json` P06 `sync_issues`; `prices.csv`.
- Evidence on the causes:
  - **Sync off:** ruled out (`push_enabled` true; 16 and 24-26 Dec match).
  - **DSO in PriceLabs:** ruled out as a fixed price. The live DSOs on 13-15 Dec are **+10% percent** only (`updated_at` 10 Dec 18:38:44/48Z), and `reason` shows the +10% applied to give 311/289/296.
  - **Push failure:** does not explain it alone. Before the 11 Dec 07:50:29Z push, Smoobu held PriceLabs' old 335/310/322 (11 Dec `prices.csv`); today it holds 299/277/277, which matches neither the old nor the new PriceLabs price.
  - **Manual Smoobu override, or another writer to the Smoobu rate:** NOT CHECKED.
- **Check:** the Smoobu rate calendar / change history for P06 13-15 Dec. In PriceLabs: Calendar 13-15 Dec (DSO list) and the last-sync status for 3288517.

**C3. P12 Mile End: still on sale after the policy handback (`policy.json` `handbacks.P12` last night 13 Dec; day 10).**
- On sale: 15-27 Dec, 13 nights, **£3,260** (yesterday £3,440); 12 Dec-10 Feb 49 open nights, **£10,688**.
- Reyhan's 12-20 Dec -2% min 3 is still live.
- **Check:** Corentin's decision on a-p12-handback-0412; 2699998 DSO list.

### HIGH

**H1. New Reyhan edits, 11 Dec 22:43-22:45Z** (`get_user_logs`; caused the SEG/EW19 22:45Z pushes)
- Scott Ellis: 29-30 Dec +20% min 4; 31 Dec +30% min 4; 1-2 Jan min 2. Open 29 Dec-2 Jan **£3,892** (+£369).
- EW19: 29-30 Dec +20% min 4; 31 Dec +30% min 4. Open 30-31 Dec **£729** (was £612, +£117); 29 Dec is booked.
- Premiums, within policy: **recognise.** Min 4 on 29-31 Dec is above the 2-3-night policy (see M4).

**H2. Scott Ellis: new 13-16 Dec block; the block itself raised the remaining open nights by about 17%.**
- 13-16 Dec were open at £345/323/312/328 (£1,308) and are now "Blocked". There is no PriceLabs log entry, so the block is Smoobu-side. Who / why: NOT CHECKED.
- PriceLabs counts the block as occupancy: next 30 days 57% -> 70%; the Market Driven factor moved from about -12% to +2% on 17 Dec (inference from 359 vs £410 pre-occupancy). Open 17-20 Dec **£1,802** (+£261).
- If the block is temporary (owner or maintenance), the factor will fall back when it is removed.
- EW19 13 Dec block (was £214, min 3): same, NOT CHECKED.

**H3. Yesterday's confirm-or-revert items are unchanged** (list in (b)). **Still confirm or revert:** P13 13-18 Dec -2%, P12 12-20 Dec -2%, P20 Jan -5%, P04 Jan -5%, EW19 Jan -2%, P20 26 Dec +100% min 1 (£518 vs a pre-DSO price of £259), P04 13-15 Dec min 2 (against `listing_facts.P04` "never open for fewer than 3"; **starts tomorrow**). Recognise: P06 +10%, EW13/EW19 min 3.

**H4. P13: one flat, two occupancy profiles, two prices.**
- 3064856 Aggressive vs 3090701 Market Driven. 9 Jan **£151 vs £185**; 3-10 Jan **£1,227 vs £1,487** (£260 apart). The Booking Recency Factor (-8%) shows only on 3064856.
- **Check:** Customizations > Occupancy Based Adjustment on both twins (policy: keep slightly different prices, narrow the gap).

**H5. Aggressive occupancy profile still on 8 listings** (against "cut PriceLabs discounts"; recommendation not actioned). Today's effect:
- P06 0-15-day band **-15%** (26 Dec £386)
- EW13 / EW19 **-20%** (26 Dec £229; 30-31 Dec under Reyhan's +20/+30%)
- P11 / P20 16-30-day band **-10%** (3 Jan £156 / £210)
- P13 3064856 **-20%** (9-10 Jan)
- Engine falls since yesterday on open nights: P11 3-10 Jan **-£156**, P20 3-9 Jan **-£170**, P12 15-27 Dec **-£180**, P06 12-26 Dec **-£277**.
- **Check:** Customizations > Occupancy Based Adjustment (Aggressive -> Market Driven) and Booking Recency Factor, per listing.

### MEDIUM

**M1. Forecast check:** P04 10/11 Jan £157/£159 (forecast £157/£158, on target); EW13 26 Dec £229 (£230, on target); P06 26 Dec **£386 vs about £416** (band -15%, not -10%); P12 26 Dec **£274 vs about £288** (Custom band -10%); P11 11 Jan **£155 vs about £173** (16-30-day band -10%, not 0%); P20 26 Dec £518 (about £500, not verified).

**M2. P05:** 21 Dec **£1,947** and 29 Dec **£2,407** (+300% DSO, min 1; 1-night gaps between bookings). Above the pack max of £780; PriceLabs max £3,500. Confirm intent. Pushed 11 Dec 07:50:36Z with no log entry (C1).

**M3. P14 (numbers only):** 60/60 open nights at £565, **£33,900**, 0% vs a 39% market, recommended base £523.

**M4. Min stay and orphans** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months; `raw/prices_*.json`)
- 1-night nights at min 1: P05 21 / 29 Dec; P20 26 Dec (Orphan Day Price Factor -20%, then DSO +100%).
- 3-night gaps (sellable at the current minimums): P11 23-25 Dec 224/213/235 min 3/2/2; P06 24-26 Dec 357/381/386 min 3/2/2; P04 13-15 Dec 159/157/157 min 2 (H3).
- **EW13 28 Dec min 6** (DSO from 1 Dec) with 29 Dec booked: 28 Dec cannot be an arrival date. 27 Dec min 2 still sells 27-29 Dec.
- Above policy within 60 days (open nights, min 4+):
  - Scott Ellis 29-31 Dec (re-saved by Reyhan on 11 Dec), 24 Jan, Friday-Saturday nights from 29 Jan
  - EW19 30 Dec-2 Jan and Friday-Saturday nights in January
  - EW13 Friday-Saturday nights in January
  - P06 13 Dec (min 4, engine "Weekend, Last Minute")
  - P13 x2 5-7 Feb; P04 1-9 Feb; P20 7-9 Feb; P05 2 Feb (min 4)
- Gap-fill: P20 has an Orphan Day Price Factor (-20%). Other listings: UNKNOWN (not read).

**M5. Listing hygiene** (`listing_data.json` vs `data/id_map.json`; id_map last changed 22 Oct, `build/properties.py` 21 Oct)
- 23 PriceLabs listings, all push on, none hidden. Bases, mins and maxes unchanged (`listings.csv` 11 vs 12 Dec).
- **Not in id_map:** 3588993 Scott Ellis, 3593000 EW13, 3593001 EW19 (none of the three IDs appear in `id_map.json`). 3090701 has no ref in `prices.csv`. *Question:* add as P21+ so the sync and paid-vs-price checks cover them?
- **Vrbo copies:**
  - **P11 `_7fd3…`: refreshed 12 Dec 03:35:39Z but last push still 11 Dec 04:48:56Z** (26 h 11 m at 07:00Z)
  - P12 `_386e…` refreshed 11 Dec 17:39:57Z, pushed 17:55:02Z; P13 `_3d48…` refreshed 22:58:05Z, pushed 23:04:27Z: no log entry for either
  - P02 `_ca1c…` last pushed **24 Feb 2026**, push on
  - *Question:* should Vrbo copies push on their own, and why did the P11 copy refresh without pushing?
- P03 is priced via Channex (pushed 11 Dec 19:24:23Z; intentional block).
- Unchanged: stale `pricelabs_other` entries in id_map; P15-P19 have no PriceLabs listing; id_map notes for P14 ("min 500 base 525"; PriceLabs 565/565) and P20 ("min 220 base 350"; PriceLabs 180/330).

**M6. Floor and ceiling** (`kpi_pack.json` `bounds`, 60-night price files; the 180-night share is NOT CHECKED)
- 0% at max on every listing. **P14 100% at min** (60/60). EW19 **4/51 (7.8%) at the £165 min** (4, 6, 7, 10 Jan). Everything else is 0% at min.
- `bounds` is null for P12 and for the unmapped listings.

**M7. Base vs market** (`data/snapshots/2026-12-11/market.csv`, 11 Dec rows, bedroom-matched)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| EW13 / EW19 (1 BR) | 295 | 173 / 211 | +70.5% / +39.8% |
| P12 | 299 | 206 / 245 | +45.1% / +22.0% |
| P20 | 330 | 255 / 312 | +29.4% / +5.8% |
| P13 | 270 | 219 / 269 | +23.3% / +0.4% |
| Scott Ellis (3 BR) | 450 | 380 / 480 | +18.4% / -6.2% |
| P04 | 200 | 172 / 213 | +16.3% / -6.1% |
| P11 | 286 | 297 / 328 | -3.7% / -12.8% |
| P05 (4 BR) | 550 | 571 / 702 | -3.7% / -21.7% |
| P01 | 253 | 262 / 327 | -3.4% / -22.6% |
| P06 | 357 | 419 / 537 | -14.8% / -33.5% |
| P14 | 565 | UNKNOWN (no row in market.csv) | - |

**M8. PriceLabs min/base/max vs info pack (`build/properties.py`):** unchanged on both sides since yesterday. All mins match except P14 (pack 400, PriceLabs 565). Every PriceLabs max is above the pack max (for example P05 3,500 vs 780). Base differences: P01 253/230, P04 200/220, P05 550/455, P06 357/340, P09 176/160, P11 286/260, P12 299/270, P13 270/235, P14 565/475. The pack is probably out of date.

**M9. DSOs that pin prices** (live lists for 3064856, 2699998, 3288517, 3593000, 3593001, 3588993, 3547481, 3562176)
- Premiums:
  - P05 21 / 29 Dec +300%
  - P20 26 Dec +100% min 1; 14-16 Dec +2%; 17-18 Dec +5%
  - P06 12-16 Dec +10%; 17-24 Dec and 26 Dec-3 Jan +15%; 25 Dec +20%
  - P12 21-24 Dec +2%, 25 Dec +9%, 26-27 Dec +5%
  - P13 12 Dec +4%, 19-21 Dec +5%
  - EW13 24 Dec +10%, 25 Dec +15%, 26 Dec +10%, 27 Dec +5%
  - EW19 23-26 Dec +5%, **29-30 Dec +20%, 31 Dec +30%** (new)
  - Scott Ellis 19 Dec +2%, 28 Dec +5%, **29-30 Dec +20%, 31 Dec +30%** (new)
- Discounts:
  - P13 13-18 Dec -2%, 22-26 Dec -2%, 27 Dec-1 Jan -3%, 2 Jan-28 Feb -5%
  - P12 12-20 Dec -2%, 2-31 Jan -5%
  - P04 12 / 16-19 / 24-26 Dec -5%, 27-31 Dec -5% (min 5-7), 1 Jan -2% min 4, 2-31 Jan -5%
  - P20 21-25 Dec -5%, 1-31 Jan -5%
  - P11 2 Jan onward -5% (from `reason`)
  - Scott Ellis 4-31 Jan -4%; EW13 / EW19 3-31 Jan -2%
- Floors: P14 min = base £565; P20 min £180; EW19 at £165 min on 4 nights.

Data gaps:
1. Source of the 11 Dec 07:50Z push (P12, P13 x2, P05, P06, EW13) and the 12 Dec 06:49Z push (P04, P20), both with no log entry; why P04/P20 missed the 11 Dec night run; whether daytime-pushed listings are left out of the nightly run: NOT CHECKED (support).
2. P06 13-15 Dec Smoobu rates 299/277/277: the writer is NOT CHECKED (Smoobu not read live).
3. PriceLabs = Smoobu is not verified for 3090701, Scott Ellis, EW13 and EW19 (no Smoobu column in `prices.csv`).
4. Who placed the Scott Ellis 13-16 Dec and EW19 13 Dec blocks: NOT CHECKED (Smoobu side).
5. Forecasts in (c) are estimates. The 12 Jan factors for P12, P13 x2, P05, P20, EW13/EW19 were not read. The pre-change occupancy factors for SEG 17 Dec, P11 3 Jan and P20 3 Jan are back-solved (inference). The previous value of the SEG 29-30 Dec DSO is not in the logs.
6. 180-night floor/ceiling shares: NOT CHECKED (price files cover 13 Dec-10 Feb). No 12 Dec market.csv; `market_percentiles` null on every ref.
7. Gap-fill (orphan) settings read only for P20 (via `reason`). Account- and group-level customizations were not re-read today.
8. Process: the group and account `get_user_logs` calls were sent in one message (rule breach; both read-only, both returned 0 entries).
