## PriceLabs audit (D = 2026-12-13)

**Sources**
- Snapshot `data/snapshots/2026-12-13/`: `raw/listing_data.json` (saved 06:54:38Z), 19 `raw/prices_*.json` (14 Dec-11 Feb), `prices.csv`, `listings.csv`. Baseline: `data/snapshots/2026-12-12/` and `reports/2026-12-12/sections/pricelabs.md`.
- Market: `data/snapshots/2026-12-12/market.csv` (rows pulled 12 Dec 07:05-07:08Z). There is no 13 Dec market.csv. `kpi_pack.json` has `missing.market` = "empty" and `market_percentiles` null on every ref.
- KPI pack `reports/2026-12-13/kpi_pack.json`: `sync_issues` is **empty on every ref**. `bounds` is present for P04, P05, P06, P11, P13, P14, P20.
- **Live PriceLabs reads on 13 Dec.** All read-only, all status 200, **one call per message** (35 calls, none in parallel):
  - `get_user_logs`: listing, then group, then account (12-13 Dec)
  - `get_listing_prices` with `reason`: 3090701 14 Dec; 3064856 10-11 Jan and 13 Jan; 3562176 4 Jan and 12-13 Jan; 3166592 29 Dec and 4 Jan; 3593000 16 Dec and 27-28 Dec; 2699998 27 Dec; 3288517 26 Dec; 3064196 12-13 Jan; 3547481 12-13 Jan; 3593001 12-13 Jan
  - `get_customizations` (occupancy-based adjustment + booking factor, `toggled_on` false): 3090701, 3064856, 3064196, 3593000, 3593001, 3288517, 3562176, 3166592, 3547481, 2699998, 3588993, 3267077
  - `get_listing_date_overrides`: 3064856, 3588993, 3593001, 3547481, 3562176, 3288517, 3593000
- No write, sync or refresh tool was called. Smoobu was not read live. PriceLabs = Smoobu comes from `prices.csv`. 3090701, Scott Ellis 3588993, EW13 3593000 and EW19 3593001 have no Smoobu price in `prices.csv`, so they are **not compared**.
- **Policy respected.** These are not raised: the P02/P03/P06/P07 blocks as blocks, P14 (numbers only), P13 as one flat, the 15%/20% stay discounts and the Visibility Booster. Reyhan's edits that conflict with standing decisions or with "cut PriceLabs discounts" are marked **confirm or revert**.

### First questions answered

**(a) P05 base 550 -> 580, and every logged change since 12 Dec 06:00Z**

`get_user_logs` listing returned **9 entries, all by Reyhan, all on 13 Dec between 01:31:36Z and 01:44:02Z**. There were **no entries on 12 Dec**. Group: 0. Account: 0.

| Time (Z, 13 Dec) | Listing | Change |
|---|---|---|
| 01:31:36 | **P05 3166592** | **Base Price 550 -> 580** (`source` "reviewPrices", i.e. saved from the Review Prices page) |
| 01:32:07 | P06 3288517 | DSO 12-13 Dec **+5%** (was +10%) |
| 01:32:13 | P06 3288517 | DSO 14-16 Dec **+5% min 2** (was +10% min 2) |
| 01:32:41 | **P20 3547481** | DSO 14-16 Dec **-2% min 3** (was +2%) |
| 01:35:50 | **P04 3562176** | DSO 22-23 Dec **+2% min 2** (previous value not in the logs; min stay was 3 in the 12 Dec file) |
| 01:43:16 / 01:43:30 / 01:43:43 | EW13 3593000 | DSO 16 Dec +50%, then +80%, then +100%, each min 1 |
| 01:44:02 | **EW13 3593000** | DSO 16 Dec **fixed £400, min 1** (final; confirmed in the live DSO list) |

- No change to min or max. `listings.csv` 12 vs 13 Dec differs only in the P05 base.
- **Profiles and customizations:** the logs do not record these. Live reads show **no occupancy-profile or booking-recency change** on the 12 listings read (see (e)).
- **Other DSOs read live are unchanged.** The latest `updated_at` on each is unchanged: P13 3064856, Scott Ellis, EW19, and the rest of P04/P20/P06/EW13.

**(b) What triggered the pushes; t-pl-push-1811 day 26**

**Correction to the Dispatcher note.** The "skip pattern broke" reading is wrong for 5 listings. Their 01:32-01:44Z pushes are Reyhan's saves, not the nightly run. Each push comes 33-48 s after that listing's last save:

| Listing | Last save (Z) | Push (Z) |
|---|---|---|
| P05 | 01:31:36 | 01:32:19 |
| P06 | 01:32:13 | 01:32:53 |
| P20 | 01:32:41 | 01:33:13 |
| P04 | 01:35:50 | 01:36:38 |
| EW13 | 01:44:02 | 01:44:46 |

- **Nightly wave (no log entry, same pattern as before):**
  - P02 00:12:47Z and P11 00:46:16Z
  - P08 05:20:05Z, P07 05:31:58Z, P10 05:32:16Z, P01 05:32:24Z, P09 05:33:21Z, P14 05:36:07Z
- **Skipped by the nightly wave:** P12, P13 x2, SEG, EW19. P05, P06 and EW13 would have been skipped too without the saves. All of these were pushed during the day on 11 or 12 Dec.
- **13 Dec 06:45:20-06:45:30Z: P12 2699998, P13 3064856, 3090701** (3 listings in 10 s). There is **no log entry**. Today's run's first file was written at 06:54:00Z, and the dispatcher log for 12 Dec puts its own start at 06:56Z. So these pushes predate the run (the dispatcher's start time today: NOT CHECKED). **Cause: UNKNOWN.**
- **12 Dec 08:01:13-08:01:19Z: Scott Ellis 3588993, EW19 3593001.** There is **no log entry** (no listing, group or account entries at all on 12 Dec). Our 12 Dec run's last repo write was 07:47:12Z (git merge), and nothing in the repo was written between 07:47 and 08:30Z. **Cause: UNKNOWN.**
- **Pattern (inference, not documented by PriceLabs).** Every unlogged daytime push hits only listings that the previous nightly wave skipped:
  - 10 Dec 08:01:09Z: P04, P20
  - 11 Dec 07:50:25-36Z: P12, P13 x2, P06, EW13, P05
  - 12 Dec 06:48:59Z: P04, P20
  - 12 Dec 08:01Z: SEG, EW19
  - 13 Dec 06:45Z: P12, P13 x2
  - This looks like a morning catch-up pass. But a daytime push then removes the listing from the next nightly wave, so each such listing runs on a roughly **47 h cycle**: P12/P13 went 11 Dec 07:50Z -> 13 Dec 06:45Z (**46 h 55 m**). If the pattern holds, SEG and EW19 would be pushed about 08:00Z today and skipped again tonight.

**t-pl-push-1811 day 26** (`listing_data.json`; push-to-push gap = 12 Dec file vs 13 Dec file; age measured at 07:00Z)

| Listing | Previous push (Z) | 13 Dec push (Z) | Push-to-push gap | Age at 07:00Z | Trigger |
|---|---|---|---|---|---|
| P14 / P07 / P08 / P10 / P09 / P01 | 12 Dec 05:36-05:47 | 05:20:05-05:36:07 | 23 h 32 m 57 s-23 h 59 m 13 s | 1 h 24 m-1 h 40 m | nightly |
| P02 2999946 | 12 Dec 00:09:02 | 00:12:47 | **24 h 03 m 45 s** | 6 h 47 m 13 s | nightly |
| P11 3064196 | 12 Dec 00:45:00 | 00:46:16 | **24 h 01 m 16 s** | 6 h 13 m 44 s | nightly |
| P20 3547481 / P04 3562176 | 12 Dec 06:49:00 / 06:49:02 | 01:33:13 / 01:36:38 | 18 h 44 m 13 s / 18 h 47 m 36 s | 5 h 27 m / 5 h 23 m | **Reyhan save** |
| P05 / P06 / EW13 | 11 Dec 07:50:36 / 07:50:29 / 07:50:32 | 01:32:19 / 01:32:53 / 01:44:46 | **41 h 41 m 43 s / 41 h 42 m 24 s / 41 h 54 m 14 s** | 5 h 15 m-5 h 28 m | **Reyhan save** |
| **P12 / P13 3064856 / 3090701** | 11 Dec 07:50:26-28 | 06:45:21-30 | **46 h 54 m 55 s-46 h 55 m 02 s** | 14 m 30 s-14 m 39 s | unlogged |
| **Scott Ellis / EW19** | 11 Dec 22:45:19 / 22:45:35 | **none** (last 12 Dec 08:01:19 / 08:01:15) | 9 h 16 m (previous) | **22 h 58 m 41 s / 22 h 58 m 45 s** | - |

- **Strict rule (b)** (a push this morning by 07:00Z **and** a gap under 24 h): **FAIL, fifth night running.** 8 of 18 Smoobu listings pass: P14, P07, P08, P10, P09, P01, P20, P04. P20 and P04 pass only because Reyhan saved at about 01:35Z. On the nightly run alone, 6 of 18 pass. P02 and P11 fail by 3 m 45 s and 1 m 16 s. **Count stays 0 of 3.**
- **Redefinition as written** (last push by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu):
  - Reading "gap" as age at 07:00Z: **PASS 18/18.** The oldest is SEG/EW19 at 22 h 58 m. PriceLabs = Smoobu holds on all 14 mapped listings, and the P06 mismatch is closed. Caveat: sync is not verified for 3090701, SEG, EW13 and EW19.
  - Reading "gap" as push-to-push: **FAIL on 6/18** (P12, P13 x2 at 46 h 55 m; P05, P06, EW13 at about 41 h 42-54 m).
- **With "refreshed since 00:00Z": FAIL on 2/18** (SEG, EW19; last refresh 12 Dec 08:01:13-17Z). Price effect now:
  - EW19 12 Jan is still on the 31-60-day band (-15%, £174). The 16-30-day band at 33% occupancy is also about -15% (Aggressive grid), so the effect is about £0 (estimate).
  - SEG (Market Driven): effect NOT CHECKED.
- **Recommend (unchanged):** Corentin adopts the redefinition **with** the refresh clause. Ask PriceLabs support three questions:
  1. What pushes skipped listings between 06:45Z and 08:01Z with no log entry?
  2. Why does a daytime push take a listing out of the next nightly wave?
  3. Why did P02 and P11 drift past 24 h?

**(c) Every price change since 12 Dec 06:00Z, with factors** (`reason`; percentages are the engine's factors)

- **P05 3166592 (base 550 -> 580 at 01:31:36Z, refreshed 01:32:19Z):**
  - **29 Dec £2,407 -> £2,232** (min 1): Seasonality +3% (£600), Demand +29% (£775), Orphan Day Price Factor -20% (£620), **Occupancy -10%** (£558), **DSO +300%** = £2,232. Next-30 occupancy fell 67% -> 60% (`listing_data.json`), so the Aggressive 16-30-day factor went to -10%. That outweighed the +5.5% base. The previous day's factor mix was not read, so this is inference.
  - **4 Jan £426 -> £398**: Seasonality -20% (£465), Demand -3% (£451), **Occupancy -10%** (£406), DSO -2% = £398. Open 4-11 Jan **£3,318 -> £3,134 (-£184)**.
  - **21 Jan-10 Feb +5/+9%**: these dates are in the 31-60-day band, where occupancy did not move, so the +5.5% base passes through (inference). The 12 open nights went **£4,953 -> £5,251 (+£298)**.
  - Net on the 24 open nights: £13,508.
- **P13 twin 3090701 (Market Driven, refreshed 06:45:22Z): every open night 14 Dec-11 Jan fell about 9-11%.**
  - 14 Dec 195 -> 177: Seasonality -5% (£255), Demand -3% (£247), **Occupancy Based Adjustment -20%** (£198), **Booking Recency Factor -9%** (£180), DSO -2% = £177.
  - On 12 Dec (9 Jan) this twin showed Occupancy **-10%** and **no** recency factor.
  - **No profile, DSO or logged change:** profile is still Market Driven, booking factor "default", and there is no log entry. The Market Driven factor deepened as occupancy fell 47% -> 40% (market 43% -> 40%). The default recency discount (5% after 15 days without a booking, rising to 15% at 45 days) now applies, matching the fourth quiet day running.
  - Open 14 Dec-11 Jan (17 nights): **£3,310 -> £2,907 (-£403)**.
- **P13 3064856 (Aggressive):**
  - 10 Jan 156 -> 142: Seasonality -18% (£221), Demand -8% (£204), Occupancy -20% (£163), **Booking Recency -9%** (£149; not on 10 Jan yesterday), DSO -5%.
  - 11 Jan 169 -> 144: now in the 16-30-day band at -20%, plus recency -9%, DSO -5%.
  - Open 14 Dec-11 Jan **£2,920 -> £2,846**.
  - **Twin gap narrowed: £2,907 vs £2,846 (£61 apart; yesterday £390).**
- **P04 3562176 (refreshed 01:36:37Z after Reyhan's save):**
  - **4 Jan 164 -> 147**: Seasonality -6% (£187), Demand -8% (£172), **Occupancy -10%** (£155; was 0%), DSO -5% = £147. Next-30 occupancy fell 53% -> 50%, which crossed the Aggressive 16-30-day step. Open 4-11 Jan **£1,266 -> £1,138 (-£128)**.
  - 12 Jan £145: Occupancy -10%, DSO -5%.
  - **22-23 Dec min 3 -> 2** is Reyhan's **new DSO** (+2% min 2, 01:35:50Z); prices are 169/171. 20-23 Dec is a 4-night gap: 16-19 Dec is booked, and 24 Dec is a check-in.
  - Booked 28 Dec-3 Jan -10/-13%: no revenue effect.
- **EW13 3593000, 16 Dec 202 -> £400, min 3 -> 1:**
  - It is **Reyhan's fixed-price DSO** (01:44:02Z), not the orphan rule. The `reason` shows the engine at **£160**: Seasonality -14% (£254), Demand -1% (£250), **Orphan Day Price Factor -20%** (£200), Occupancy -20% (£160), below the £165 min. Then a **"Listing Override" final price £400**.
  - 16 Dec is a 1-night gap: 15 Dec is Blocked and 17 Dec is a check-in.
  - **What goes to Smoobu:** the JSON `price` = 400. `user_price`/`booked_price`/`last_price` = 165, but these fields hold the pre-refresh value on other listings, not the pushed rate. For example, P04 4 Jan `user_price` 164 vs `price` 147, and Smoobu holds **147** (`prices.csv`). So the pushed rate should be **£400 (inference)**. **Smoobu EW13 16 Dec rate: NOT CHECKED** (EW13 is not in `id_map.json`, so there is no Smoobu column).
  - 27 Dec 254 -> 228: Occupancy -20% (0-15-day band), DSO +5%. 28 Dec 293 -> 263 (min 6): Demand +31%, Occupancy -20%.
- **P12 2699998 (Custom profile, refreshed 06:45:28Z):**
  - **27 Dec 307 -> 259**: Seasonality -13% (£261), Demand +11% (£290), **Occupancy -15%** (£246; was +0% on the 16-30-day band), DSO +5% = £259. Next-30 occupancy fell 43% -> 37%, which puts it in the bottom step of the Custom 0-15-day grid (-15%).
  - 14-26 Dec -5 to -8%, same cause. Open 15-27 Dec **£3,260 -> £3,017 (-£243)**.
  - 11-12 Jan +6/7% (the 16-30-day band step).
- **P06 3288517 (refreshed 01:32:52Z after Reyhan's save):**
  - **26 Dec 386 -> 410**: Seasonality -2% (£350), Demand +13% (£396), **Occupancy -10%** (£357; was -15%, as occupancy went 73% -> 77%), DSO +15% = £410. Open 24-26 Dec **£1,124 -> £1,195 (+£71)**.
  - 14-16 Dec: Reyhan cut the DSO +10% -> +5%, but the occupancy step offset it. PriceLabs is 290/299/297 (£886; was 289/296/294).
  - **PriceLabs ≠ Smoobu on 13-15 Dec (t-p06-sync-1212) is CLOSED.** Smoobu now holds 290/299/297, the same as PriceLabs, after the 01:32:53Z push. Yesterday Smoobu had 277/277/294. The writer of yesterday's 299/277/277 is still NOT CHECKED.
- **P20 3547481:** 15 Dec 272 -> 258; 14-16 Dec **£797 -> £763 (-£34)**, partly from Reyhan's **+2% -> -2%** DSO. 26 Dec £510 (DSO +100%, min 1).
- Others:
  - Scott Ellis 27 Dec (booked) 616 -> 573
  - P11 12 Jan 152 -> 163: 16-30-day band -10%, DSO -5%
  - P03 Bayswater (Channex) 27 Dec 463 -> 417 and 1 Jan 495 -> 526 (numbers only)
  - P02/P07/P01/P08/P09/P10 (blocked or handed back): numbers only
  - P14: 0 changes
  - The 10-11 Feb moves are the 60-day window edge (ignored)

*Reyhan's confirm-or-revert items (live DSO lists, 13 Dec):*
- **Unchanged since yesterday:**
  - P13 3064856 13-18 Dec **-2% min 2** (`updated_at` 10 Dec 18:35:40Z). The -2% also shows on 3090701 14 Dec.
  - Scott Ellis 29-30 Dec +20% min 4 and **31 Dec +30% min 4**; EW19 the same (11 Dec 22:43-22:45Z)
  - P20 1-31 Jan **-5% min 3** (9 Dec 15:32:10Z)
  - P04 2-31 Jan **-5% min 3** (9 Dec 15:32:28Z)
  - P04 13-15 Dec **min 2** (8 Dec 17:16:39Z). 14-15 Dec are open at 156/154.
  - EW19 3-31 Jan **-2%** (8 Dec 17:17:45Z)
  - P20 26 Dec **+100% min 1** (18 Nov 12:17:57Z), now £510
- **New today:**
  - P20 14-16 Dec -2%
  - P04 22-23 Dec min 2
  - P06 12-16 Dec +10% -> +5%
  - EW13 16 Dec £400 min 1
  - P05 base +£30

**(d) Forecast for tomorrow** (**estimates**; bands from today's `reason` and the live Aggressive/Custom grids; assumes occupancy is unchanged and the listing is refreshed tonight)
- **28 Dec enters the 0-15-day band.** It is open only on:
  - EW13 £263 (min 6): already at -20% on the 16-30-day band, and the 0-15-day band at 37% is also -20%, so **about £263, no step**
  - P14 (pinned at £565)
  - P03 (Channex, numbers only: £524)
  - Every other listing is booked or blocked on 28 Dec.
- **13 Jan enters the 16-30-day band:**
  - **P11 £161 -> about £170** (199 x 0.90 x 0.95)
  - **P04 £140 -> about £148** (173 x 0.90 x 0.95)
  - **P13 3064856 £174 -> about £149** (216 x 0.80 x 0.91 x 0.95 with recency -9%; about £164 if recency does not apply)
  - P20 £213 -> about £213 (-10% on both bands)
  - EW19 £178 -> about £178 (about -15% on both bands; only if it is refreshed)
  - 3090701 and EW13: NOT ESTIMATED (13 Jan factors not read). P05 and SEG are booked. P12 is past its handback date.
- **Yesterday's forecast check:**
  - P12 27 Dec **£259 vs about £276** (£17 too high; the band was -15%, not -10%)
  - EW13 27 Dec £228 vs about £226 (on target)
  - **P04 12 Jan £145 vs about £162** (£17 too high; occupancy 53 -> 50% moved the band from 0% to -10%)
  - P11 12 Jan £163 vs about £162 (on target)

**(e) Profiles, P13, P05, P14**
- **Occupancy profile (live `get_customizations`, 13 Dec): no listing changed from Aggressive or from its profile of yesterday.**
  - **Aggressive:** P11, P13 3064856, EW13, EW19, P06, P04, P05, P20 (0-15 days -30% to 0%; 16-30 days -20% to +10%; 31-60 days -15% to +20%)
  - **Custom:** P12 (0-15 days -15% to 0%)
  - **Market Driven:** Scott Ellis, P13 twin 3090701
  - Booking Recency Factor: **on, "default", on all 11 listings that have one**
- **P14 3267077:** occupancy adjustment and booking factor are **both switched off** at listing level. `effective` shows the algorithm defaults (Market Driven label; default recency).
- **P13 3064856 vs 3090701:** Aggressive vs Market Driven. Today **both show Occupancy -20% and Booking Recency -9%** on the dates read. 14 Dec-11 Jan open: **£2,846 vs £2,907**.
- **P13 base £270 on both twins vs recommended £250 / £250:** +8.0% (unchanged).
- **P05 base £580 vs recommended £536:** **+8.2%** (was 550, +2.6%). vs bedroom-matched market (4 BR): P50 £571 (**+1.6%**), P75 £702 (**-17.4%**).
- **P14 (numbers only):**
  - 60/60 open nights at **£565** (min = base), 14 Dec-11 Feb **£33,900**
  - Occupancy next 30 days **0% vs a 38% market**
  - Recommended base **£523**
  - Pushed 05:36:07Z (gap 23 h 59 m 13 s)
  - Min 4 on Friday-Sunday and holiday nights

---

### CRITICAL

**C1. t-pl-push-1811 day 26: strict rule (b) FAILED for the fifth night running. The nightly wave pushed only 8 listings. P12/P13 x2 went 46 h 55 m between pushes.**
- Strict: 8/18 pass, of which 2 pass only because of Reyhan's saves; 6/18 on the nightly run alone. P02 (24 h 03 m 45 s) and P11 (24 h 01 m 16 s) fail by minutes.
- P05, P06, EW13, P04 and P20 were pushed by Reyhan's 01:31-01:44Z saves, not by the nightly run.
- P12 2699998, P13 3064856 / 3090701: 11 Dec 07:50Z -> 13 Dec 06:45Z, no log entry.
- SEG 3588993 and EW19 3593001: no push since 12 Dec 08:01Z (no log entry for that push either).
- Redefinition: 18/18 on age, 12/18 on push-to-push. With the refresh clause: 16/18.
- Source: `data/snapshots/2026-12-13/raw/listing_data.json` (`last_date_pushed`, `last_refreshed_at`); `get_user_logs`.
- **Check:** PriceLabs support (source of the unlogged 06:45Z / 08:01Z pushes; daytime push -> nightly skip). Corentin: adopt the redefinition plus "refreshed since 00:00Z".

**C2. P12 Mile End: still on sale after the policy handback** (`policy.json` `handbacks.P12` last night 13 Dec, **i.e. tonight**; day 11).
- 15-27 Dec, 13 open nights, **£3,017** (yesterday £3,260). 14 Dec-11 Feb: 50 open nights, **£10,632**.
- Pushed to Smoobu at 06:45:30Z today. Reyhan's 12-20 Dec -2% min 3 is still live (not re-read today).
- **Check:** Corentin's decision on a-p12-handback-0412; P12 availability in Smoobu from 14 Dec.

### HIGH

**H1. New Reyhan edits, 13 Dec 01:31:36-01:44:02Z** (`get_user_logs`; live DSO lists confirm)
- **P05 base 550 -> 580** (+5.5%; Review Prices). Recommended £536, so the base is now +8.2% above it. Effect: 21 Jan-10 Feb open **+£298**. 4-11 Jan still fell £184, because the Aggressive occupancy factor went 0% -> -10%. 29 Dec £2,232 (+300% DSO, min 1).
- **P20 14-16 Dec +2% -> -2% min 3:** **confirm or revert** (a new PriceLabs discount, against "cut PriceLabs discounts"). Open 14-16 Dec **£763** (was £797).
- **P04 22-23 Dec +2% min 2:** **confirm or revert.** Min 2 conflicts with `policy.json` `listing_facts.P04.min_stay_rule` ("Never open for less than 3 nights"). 169/171.
- **P06 12-16 Dec +10% -> +5%:** a smaller premium, not a discount. **Recognise.** 14-16 Dec £886; about £928 at +10% (estimate).
- **EW13 16 Dec fixed £400 min 1** (after +50% / +80% / +100% saves in 46 s). This 1-night gap is priced at **2.5x the engine's £160** and **1.9x the 1-BR market P75 £211** (`market.csv` 12 Dec), on a "Low Demand" weekday 3 days out. It is a premium, not a discount. **Confirm intent** with Corentin (a gap-fill night is usually priced to sell). Smoobu rate NOT CHECKED.

**H2. Yesterday's confirm-or-revert items are unchanged** (live DSO lists; no log entry). **Still confirm or revert:**
- P13 13-18 Dec -2%
- P20 Jan -5% and 26 Dec +100% min 1 (£510)
- P04 Jan -5% and 13-15 Dec min 2 (14-15 Dec open at £156/£154)
- EW19 Jan -2%
- Scott Ellis 31 Dec min 4 (with the NYE premiums of +20/+20/+30% on SEG and EW19)

**H3. Booking Recency Factor is now biting on both P13 twins (-9%) and deepening.** This is the default setting: 5% after 15 days without a booking, up to 15% at 45 days, applied to the next 30 days.
- It caused about half of the -9/-11% move on 3090701 (14 Dec-11 Jan **-£403**) and the 10-11 Jan cuts on 3064856.
- With a fourth quiet day, it will keep stepping toward -15% (inference from the setting text).
- **Check:** Customizations > Booking Recency Factor (on, default) on all 11 listings. Corentin's direction is to cut PriceLabs discounts.

**H4. Aggressive occupancy profile still on 8 listings** (recommendation not actioned). Today's effect:
- P04 16-30-day band **-10%** (was 0%; 4-11 Jan -£128)
- P05 **-10%** (4-11 Jan -£184)
- P13 3064856 **-20%**
- EW13 **-20%** (27-28 Dec; 16 Dec engine)
- P06 0-15-day band **-10%** (improved from -15%; 24-26 Dec +£71)
- P12 (Custom) 0-15-day band **-15%** (15-27 Dec -£243)
- **Check:** Customizations > Occupancy Based Adjustment (Aggressive -> Market Driven), per listing.

### MEDIUM

**M1. Sync: no open night where PriceLabs ≠ Smoobu by more than £2** (`kpi_pack.json` `sync_issues` empty; `prices.csv`). P06 13-15 Dec (yesterday's C2) is closed: 290/299/297 on both sides. Not verified for 3090701, SEG, EW13 and EW19 (no Smoobu column).

**M2. P05 1-night DSO nights:** 21 Dec **£1,991** and 29 Dec **£2,232**. Both are +300%, min 1, and are 1-night gaps between bookings. Above the pack max of £780; the PriceLabs max is £3,500. Confirm intent (unchanged item).

**M3. P14 (numbers only):** 60/60 open nights at £565, **£33,900**, 0% vs a 38% market, recommended base £523. Occupancy and recency customizations are off at listing level.

**M4. Min stay and gaps** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months; `raw/prices_*.json`)
- **Min 1:** P05 21 and 29 Dec; P20 26 Dec (Orphan -20%, then DSO +100%); **EW13 16 Dec (new, £400)**.
- **Gaps sellable at the current minimums:**
  - P11 23-25 Dec 224/214/237, min 3/2/2
  - P06 24-26 Dec 379/406/410, min 3/2/2
  - P04 20-23 Dec 168/167/169/171, min 3/3/2/2
  - P04 14-15 Dec 156/154, min 2
- **EW13 28 Dec min 6** (DSO from 1 Dec) with 29 Dec booked: 28 Dec cannot be an arrival date. 27 Dec min 2 still sells 27-29 Dec.
- **Above policy within 60 days (open nights, min 4+):**
  - Scott Ellis 29-31 Dec, 24 Jan, 29-31 Jan, 5-7 Feb
  - EW19 30 Dec-2 Jan and Friday-Saturday nights in January
  - EW13 Friday-Saturday nights in January and 5-6 Feb
  - P14 Friday-Sunday nights and holidays
  - P13 x2 5-7 Feb; P04 1-11 Feb; P20 7-11 Feb; P05 2 and 11 Feb
- **Gap-fill:** an Orphan Day Price Factor of -20% shows in `reason` on P05 (29 Dec), P20 (26 Dec) and EW13 (16 Dec). Other listings: UNKNOWN.

**M5. Listing hygiene** (`listing_data.json` vs `data/id_map.json`; id_map and `build/properties.py` last changed 22 Oct)
- 23 PriceLabs listings, all push on, none hidden. Mins and maxes are unchanged; base changed only on P05.
- **Not in id_map:** 3588993 Scott Ellis, 3593000 EW13, 3593001 EW19. 3090701 has no ref in `prices.csv`. *Question:* add as P21+ so the sync and paid-vs-price checks cover them?
- **Vrbo copies:**
  - **P11 `_7fd3…` now pushed 13 Dec 01:53:21Z** (refreshed 01:49:09Z). The 11 Dec 04:48:56Z stale push is resolved; push-to-push gap 45 h 04 m.
  - P12 `_386e…` pushed 12 Dec 10:52:35Z and P13 `_3d48…` pushed 12 Dec 09:14:13Z, both daytime with no log entry.
  - P02 `_ca1c…` last pushed **24 Feb 2026**, push on.
  - *Question:* should Vrbo copies push on their own?
- P03 is priced via Channex (pushed 12 Dec 16:54:03Z; intentional block).
- Unchanged:
  - stale `pricelabs_other` entries in id_map
  - P15-P19 have no PriceLabs listing
  - id_map notes for P14 ("min 500 base 525"; PriceLabs 565/565) and P20 ("min 220 base 350"; PriceLabs 180/330)

**M6. Floor and ceiling** (`kpi_pack.json` `bounds`, 60-night price files; the 180-night share is NOT CHECKED)
- 0% at max on every listing.
- **P14 100% at min** (60/60).
- EW19 **3/52 (5.8%) at the £165 min** (4, 10, 11 Jan; was 4 nights).
- EW13 16 Dec: the engine was below the min (£160), but the DSO overrides it.
- Everything else is at 0%.

**M7. Base vs market** (`data/snapshots/2026-12-12/market.csv`, 12 Dec rows, bedroom-matched)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| EW13 / EW19 (1 BR) | 295 | 173 / 211 | +70.5% / +39.8% |
| P12 | 299 | 206 / 244 | +45.1% / +22.5% |
| P20 | 330 | 253 / 311 | +30.4% / +6.1% |
| P13 | 270 | 217 / 265 | +24.4% / +1.9% |
| Scott Ellis (3 BR) | 450 | 379 / 479 | +18.7% / -6.1% |
| P04 | 200 | 173 / 213 | +15.6% / -6.1% |
| **P05 (4 BR)** | **580** | 571 / 702 | **+1.6% / -17.4%** (was -3.7% / -21.7% at 550) |
| P11 | 286 | 296 / 328 | -3.4% / -12.8% |
| P01 | 253 | 262 / 319 | -3.4% / -20.7% |
| P06 | 357 | 416 / 521 | -14.2% / -31.5% |
| P14 | 565 | UNKNOWN (no row in market.csv) | - |

**M8. PriceLabs min/base/max vs info pack (`build/properties.py`):**
- Unchanged, except that the P05 base is now **580 vs pack 455**.
- All mins match except P14 (pack 400, PriceLabs 565).
- Every PriceLabs max is above the pack max.
- The pack is probably out of date (last changed 21-22 Oct).

**M9. DSOs that pin prices** (live lists for 3064856 and 3593001 read in full; 3588993, 3547481, 3562176, 3288517 and 3593000 read 13 Dec-5 Jan only, so their later January dates are from the 12 Dec lists)
- **Fixed price:** **EW13 16 Dec £400 min 1** (new)
- **Premiums:**
  - P05 21 / 29 Dec +300%
  - P20 26 Dec +100% min 1; 17-18 Dec +5%
  - P06 **12-16 Dec +5%** (was +10%); 17-24 Dec and 26 Dec-3 Jan +15%; 25 Dec +20%
  - P13 19-21 Dec +5%
  - EW13 24 Dec +10%, 25 Dec +15%, 26 Dec +10%, 27 Dec +5%
  - EW19 23-26 Dec +5%, 29-30 Dec +20%, 31 Dec +30%
  - Scott Ellis 19 Dec +2%, 28 Dec +5%, 29-30 Dec +20%, 31 Dec +30%
  - **P04 22-23 Dec +2% min 2** (new)
- **Discounts:**
  - P13 13-18 Dec -2%, 22-26 Dec -2%, 27 Dec-1 Jan -3%, 2 Jan-28 Feb -5%
  - **P20 14-16 Dec -2%** (new), 21-25 Dec -5%, 1-31 Jan -5%
  - P04 16-19 / 24-26 Dec -5%, 27-31 Dec -5% (min 5-7), 1 Jan -2% min 4, 2-31 Jan -5%
  - P11 -5% from 2 Jan (from `reason`)
  - Scott Ellis 4-31 Jan -4%
  - EW13 / EW19 3-31 Jan -2%
  - P12 lists not re-read today
- **Floors:** P14 min = base £565; P20 min £180; EW19 at the £165 min on 3 nights.

Data gaps:
1. Source of the unlogged pushes on 13 Dec 06:45Z (P12, P13 x2) and 12 Dec 08:01Z (SEG, EW19), and why daytime-pushed listings miss the next nightly wave: NOT CHECKED (support). The pattern in (b) is inference.
2. EW13 16 Dec rate actually live in Smoobu: NOT CHECKED (EW13 unmapped). That the pushed rate is the JSON `price` (£400), not `user_price` (£165), is inferred from mapped listings.
3. PriceLabs = Smoobu is not verified for 3090701, Scott Ellis, EW13 and EW19 (no Smoobu column in `prices.csv`).
4. The previous value of P04's 22-23 Dec DSO is not in the logs. P20 14-16 Dec "+2%" comes from yesterday's DSO list.
5. Forecasts in (d) are estimates. The 13 Jan factors for 3090701 and EW13 were not read. Whether recency applies to 3064856 13 Jan tomorrow is uncertain. The pre-change factor mix for P05 29 Dec and 4 Jan was not read (base-vs-occupancy split is inference).
6. 180-night floor/ceiling shares: NOT CHECKED (price files cover 14 Dec-11 Feb). No 13 Dec market.csv; `market_percentiles` null on every ref.
7. Customization changes are not in `get_user_logs`. Profiles were checked by live read on 12 listings only. Account- and group-level customizations were not read. The P12 DSO list was not re-read.
8. Dispatcher start time on 13 Dec (relative to the 06:45Z push): NOT CHECKED. The 12 Dec dashboard log timestamps are agent-written.
