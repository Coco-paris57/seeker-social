## PriceLabs audit (D = 2027-01-01)

**Sources**
- Snapshot `data/snapshots/2027-01-01/`: `prices.csv` (PriceLabs price + stored Smoobu rate), `raw/prices_<id>.json` (2 Jan-2 Mar 2027), `listings.csv`, `pl_kpis.csv`, `raw/listing_data.json` (06:53Z).
- Day-on-day: `data/snapshots/2026-12-31/raw/` on the overlap 2 Jan-1 Mar.
- Market: `data/snapshots/2026-12-31/market.csv` (pulled 31 Dec about 06:57-07:05Z; there is no 1 Jan market.csv and `kpi_pack.missing.market` = "empty"; `kpi_pack` `market_percentiles` are all null).
- **Live PriceLabs reads today** (read-only, one call per message): `get_user_logs` listing / group / account from 31 Dec; `get_listing_prices` with reason on P12 22-25 Jan, P11 11 Jan, SEG 16 Jan; `get_customizations` (OBA) on SEG, P11, P04, P13 3064856 (plus booking recency), P20, P06, EW13, P05, P12 (plus booking recency); `get_listing_date_overrides` P04; `get_listing_data` as my last call. No write, sync, refresh or nudge tool was called.

### Activity log from 31 Dec 00:00Z: 45 listing entries, 0 group, 0 account
- **All 45 are Reyhan's, 31 Dec 16:43:53Z-16:50:12Z, one IP address on one login, web.** All are "Added Date Specific Override". No base, min, max or push change was logged. Nothing after 16:50:12Z. Group and account logs are empty. The listing read itself is the control: the endpoint returns data.
- 26 rows were saved on primary listings. The other 19 are "copied from parent" rows on 3090701 and the Vrbo copies.
- The pattern is Sunday-Thursday weeknight blocks, nearly all **-15% with min stay 3**:

| Listing | Saved (Z) | Rows (dates, % , min stay) | Copies |
|---|---|---|---|
| P12 2699998 | 16:43:53-16:44:42 | 6-7 Jan, 10-14 Jan, 17-21 Jan, 24-28 Jan, 31 Jan-4 Feb: all -15%, min 3 | Vrbo P12 x5 |
| P11 3064196 | 16:45:15-16:45:43 | 11-14 Jan -15%; 18-21 Jan -10%; 22 Jan-28 Feb -5%; 24-28 Jan -10%; all min 3 | Vrbo P11 x4 |
| P13 3064856 | 16:46:14-16:46:43 | 3-7, 10-14, 17-21, 24-28 Jan, 31 Jan-4 Feb: all -15%, min 3 | **3090701 x5**, Vrbo P13 x5 |
| P06 3288517 | 16:47:28-16:47:39 | 4-7 Jan -15%; 24-28 Jan -15%; min 3 | - |
| P20 3547481 | 16:48:12-16:48:23 | 24-28 Jan -15%; 7-11 Feb -15%; min 3 | - |
| P04 3562176 | 16:48:44-16:49:20 | 4-7 Jan -15%, then -20% 14 s later (the -20% is live per `get_listing_date_overrides`); 10-12 Jan -20% min 3; **18-20 Jan -10% min 2** | - |
| SEG 3588993 | 16:49:40-16:50:12 | 3-7, 10-14, 24-28 Jan, 31 Jan-4 Feb: all -15%, min 3 (17-21 Jan skipped) | - |

### Push waves since yesterday's pull
- **(b) 31 Dec 16:44:59-16:53:16Z: these were saves.** The wave is not automatic and not reservation-triggered. Each listing refreshed 13-17 s after its own last save, then pushed 1 s later:
  - P12: last save 16:44:42, refresh 16:44:59, push 16:45:00.
  - P11: 16:45:43 / 16:46:10 / 16:46:11.
  - P13 x2: 16:46:43 / 16:47:00 / 16:47:01.
  - P06: 16:47:39 / 16:47:55 / 16:47:56.
  - P20: 16:48:23 / 16:48:40 / 16:48:41.
  - P04: 16:49:20 / 16:49:33 / 16:49:34.
  - SEG: 16:50:12 / 16:50:28 / 16:50:29.
  - The Vrbo copies followed: P12 16:46:03, P11 16:47:27, P13 16:53:16.
  - These refreshes are what picked up the SEG booking (booked_date 31 Dec), the P11 3-10 Jan block and the P12 cancellation. The ordering is inference from the timestamps; whether the SEG booking or the P11 block reached PriceLabs before the saves is NOT CHECKED. Reyhan's rows skip SEG 17-21 Jan and P11 3-10 Jan, which fits them having been visible at the time of the saves (inference).
  - **P05 refreshed at 16:46:59Z with no save and no push.** Its last push is still 31 Dec 08:18:06Z. The trigger is NOT CHECKED.
- **(a) 31 Dec 08:15-08:18Z (EW13 08:15:40/41, EW19 08:15:43/44, P05 08:18:06): no log entry, so these were not saves.** Automatic job or reservation sync is NOT CHECKED.
- **(c) 1 Jan early job:** P02 00:12:59, P03 Channex 04:10:31, P08 05:46:21, P09 06:09:13, P07 06:16:36, P10 06:16:43, P01 06:16:47, P14 06:39:07. All are blocked or handback listings plus P14. None of the wave (a) or (b) listings re-ran before the snapshot.

---

### CRITICAL

**C1. Reyhan's 26 new weeknight cuts (31 Dec 16:43-16:50Z) go the opposite way from the open proposals. Confirm or revert, for Corentin.**
- **Effect on open nights (both days).** Logged DSO dates, 31 Dec -> 1 Jan: **-£1,650 list.**
  - P12: -£358 on 10 n (6-7 Jan £197/£195 -> £166/£168; 10-14 Jan -£25 to -£27 a night).
  - P11: -£280 on 40 n.
  - P13 3064856: -£243 on 25 n. 3090701: -£279 on 25 n.
  - P06: -£179 on 9 n.
  - P20: -£145 on 10 n.
  - P04: -£82 on 10 n.
  - SEG: -£84 on 20 n, net of an OBA rise (C3).
  - The 12 re-opened P12 nights carrying a new -15% row are not counted, because they were Booked yesterday (C2).
- **Conflicts with standing decisions:**
  1. **P04 18-20 Jan min 2 was re-saved at 16:49:20Z** (now -10%, min 2; `get_listing_date_overrides`, updated 31 Dec 16:49:20Z). This goes against policy `listing_facts.P04.min_stay_rule` ("never open for less than 3 nights"). Prices are £150 / £150 / £153. 20 Jan still cannot be an arrival.
  2. **P13: 10 copy-from-parent rows** to 3090701 and Vrbo P13. The twins are now identical on **16 open nights: 16-30 Jan and 2 Mar** (e.g. 24-28 Jan £138 / £138 / £140 / £142 / £143 on both). This goes against policy `listing_facts.P13.twin_listings` (keep slightly different prices). t-p13-parent-2712 is not applied.
  3. **P06 is a policy `intentional_blocks` flat, and its reopening is undecided** (a-p06-reopen-0912). The new rows put **3 of 19 open nights on the £185 floor (15.8%): 6, 7 and 25 Jan.** 11 nights are under £200: 4 Jan £190, 5 Jan £189, 6-7 Jan £185, 10 Jan £189, 11 Jan £193, 12 Jan £198, 25 Jan £185, 26-27 Jan £186, 28 Jan £193. That is £121 under £200 in total (yesterday 5 nights, £18). P06 min is still 185 against the pack's 200 (a-reyhan-3012).
  4. **"Keep Booking.com discounts; cut PriceLabs discounts"** (shared rule). All 26 rows deepen PriceLabs discounts on flats the comps already price above us (M3).
- **Check in PriceLabs:** the DSO lists on P12 2699998, P11 3064196, P13 3064856 (and its child 3090701), P06 3288517, P20 3547481, P04 3562176 and SEG 3588993, rows dated 31 Dec 16:43-16:50Z. On P04, also DSO 18-20 Jan min stay.

**C2. P12: t-p12-plcal-3112 is fixed. PriceLabs re-opened 20 Jan-19 Feb at the 31 Dec 16:44:59Z refresh, and OBA plus booking recency plus the new DSOs cut those nights.**
- **Calendar:**
  - `last_refreshed_at` 31 Dec 16:44:59Z; push 16:45:00Z.
  - All 31 nights are open (`booking_status` "", `available` True), min 3.
  - next_30 53% -> **20%**, next_60 63% -> **10%**. That is exactly yesterday's estimate (`listing_data`; the Vrbo copy is the same).
- **Prices:**
  - **PriceLabs now puts £5,928 on the 31 nights** (£147-£231; average £191.23). **Smoobu holds £5,928 too** (0 nights off by more than £2).
  - Yesterday Smoobu held **£7,017**. The change is **-£1,089 (-15.5%)**.
- **Vs the market** (2-bed, 31 Dec `market.csv`: P25 163 / P50 206 / P75 244):
  - The average is -7.2% vs P50.
  - **7 nights are under P25:** 20 Jan £153, 21 Jan £154, 24 Jan £156, 25 Jan £153, 26 Jan £154, 27 Jan £155, 28 Jan £157.
  - Across all 26 open January nights, the average is £166.65 (-19.1% vs P50), with 13 under P25.
- **Did OBA cut them? Yes.** The reason reads, live:

| Date | Market-adjusted | OBA | Booking recency | DSO | Price | Share |
|---|---|---|---|---|---|---|
| 22 Jan | £232 | -10% | -9% | -5% (older row) | £181 | 0.78x |
| 23 Jan | £238 | -10% | -9% | -5% | £185 | 0.78x |
| 24 Jan | £224 | -10% | -9% | **-15% (31 Dec)** | £156 | 0.70x |
| 25 Jan | £220 | -10% | -9% | **-15% (31 Dec)** | £153 | 0.70x |

  - P12's OBA profile is **"Custom"**, milder than Aggressive: -10% at 10-20% occupancy for 16-30 days out, -5% at 31-60 days.
  - Booking recency is on, "default" (5-15% gradual when there are no bookings for 15-45 days).
  - **12 of the 31 re-opened nights carry Reyhan's new -15% rows:** 20-21 Jan, 24-28 Jan and 31 Jan-4 Feb, £1,976 in total. Without those rows they would be about £2,325, if no other DSO applied. That is an estimate of **+£349**.
- **Other P12 moves:**
  - Unlogged: 8-9 Jan £198/£192 -> £181/£175; 15-16 Jan £224/£223 -> £194/£184; 20 Feb-1 Mar -£9 to -£23 a night. In total **-£290 on 14 unlogged nights**.
  - The uncustomized price fell with them (15 Jan 263 -> 200). This fits the re-read after the cancellation (inference).
- **Handback:** the rows imply continuing to sell P12, against a-p12-hold (6-9 Jan -10% -> 0%; 10-14 Jan -10% -> -5%). No decision is recorded (a-p12-handback-0412; policy `handbacks.P12` still says handed back from December). **Confirm or revert, for Corentin.**
- **Check in PriceLabs:** P12 2699998 > Customizations > Occupancy Based Adjustment (Custom) and Booking Recency Factor; the DSO list for 6 Jan-4 Feb.

### HIGH

**H1. Proposals: applied or not**

| Proposal | Status 1 Jan | Evidence |
|---|---|---|
| (1) Barking: block 1455 on 2-4 / 14-20 / 21-26 Jan; why 1657 is gone | **Not visible in PriceLabs.** 1455 and 1657 have no PriceLabs listing. P04 3562176 still has no `channel_listing_details`. In PriceLabs 2-3 Jan, 15-17 Jan and 21-25 Jan are Booked. Smoobu / Airbnb side NOT CHECKED | `listing_data` (live and snapshot); raw `prices_3562176` |
| (2) P12 handback or hold | **Neither.** No block. Five new -15% rows instead (C2) | logs |
| (3) a-reyhan-3012: P06 min 185 -> 200 | **Not reverted.** min 185 (`listings.csv`, live `listing_data`) | logs (no min_price action) |
| (3) a-reyhan-3012: P04 18-20 Jan min 2 -> 3 | **Not reverted. Re-saved at min 2** (C1) | logs; `get_listing_date_overrides` |
| (3) P06 reopening | Not decided. New cuts on 4-7 and 24-28 Jan (C1) | logs |
| (4) Undo the cuts the comps reject (P05, SEG, P04, P20, P13, EW13) | **Not applied. Deepened** on SEG, P04, P20, P13 (C1). P05 and EW13 are untouched (no row) | logs |
| (5) OBA Market Driven on P05 / P20 / P04 | **Not applied.** All three are "Aggressive" | `get_customizations` |
| a-discount-cut: P11 3-14 Jan -10% -> -5% | **Not applied.** 3-10 Jan is now Blocked; 11-14 Jan is now **-15%** (was -10%) | logs; reason P11 11 Jan |
| t-p13-parent-2712: untick copy-to-children on 3090701 | **Not applied.** 5 more copied rows (C1) | logs |
| t-p13-monthly25-0512, Airbnb breakdowns, Smoobu Airbnb rules | Not visible in PriceLabs | - |

**H2. OBA levels now** (`get_customizations`; effective profile)
- **Aggressive** (0-15 days: -30% at 10% occupancy to 0% at 100%; 16-30 days: -20% to +10%; 31-60 days: -15% to +20%):
  - P11 3064196
  - P04 3562176
  - P13 3064856 (plus booking recency "default", 5-15%)
  - P20 3547481
  - P06 3288517
  - EW13 3593000
  - P05 3166592
- **Market Driven** ("recommended"): **SEG 3588993.** Whether SEG was already Market Driven on 30-31 Dec is NOT CHECKED: yesterday's reads did not cover SEG's profile, and OBA changes are not a logged action type.
- **Custom** (milder): P12 2699998 (C2).
- **Live OBA steps:**
  - SEG 16 Jan +3% (was -20% on 5 Jan yesterday).
  - P11 11 Jan -15% (was -20% on 5 Jan).
  - P12 22-25 Jan -10%.
- **Check in PriceLabs:** Customizations > Occupancy Based Adjustment on each listing above. The question to PriceLabs (t-pl-1819dec-0412) is still open.

**H3. Neighbouring nights: how PriceLabs re-priced around the P11 block and the SEG booking**
- **P11, 3-10 Jan now Blocked.** Source and author NOT CHECKED; `booked_date` -1.
  - 11-14 Jan is a 4-night run between the block and the booked 15-17 Jan. Prices are **unchanged at £133 / £141 / £141 / £143 (£558)**, and **min stay went 2 -> 3**.
  - The reason read for 11 Jan: seasonality -28% (£205), demand -10% (£185), **OBA -15%** (£157; it was -20% yesterday, as the block lifted next_30 from 20% to 47%), **DSO -15%** (£133; it was -10%). So the engine's lift was cancelled by Reyhan's deeper row. The uncustomized price is 148 -> 180.
  - 18-31 Jan: -£5 to -£14 a night, all on logged rows (18-21 Jan -10%, 24-28 Jan -10%, 22 Jan-28 Feb -5%). February: -£5 to -£7 a night.
  - P11 next_7 43% -> 100%.
- **SEG, 17-22 Jan now Booked** (6 n; booked_date 31 Dec; PriceLabs ADR £150.66, so £903.96 for the stay). On 31 Dec those nights listed at £1,400 (£217-£263). Channel and room value from Smoobu are NOT CHECKED by me.
  - **PriceLabs raised the neighbours.** 16 Jan £250 -> **£320**; 23 Jan £266 -> **£340**; 29-30 Jan £272/£281 -> **£347/£353** (no row).
  - On 24-28 Jan, prices are **+£39 to +£45 a night even under the new -15% row** (£256 / £253 / £275 / £275 / £290).
  - The reason read for 16 Jan: seasonality -27% (£327), demand +3% (£337), **OBA +3%** (£348), the older DSO -8% (£320).
  - The booking took SEG next_30 from 10% to 27%, and OBA turned from a discount into a premium.
  - 3-7 and 10-14 Jan: -£12 to -£19 a night. 31 Jan-4 Feb: -£23 to -£26 a night (new -15% rows).
  - **SEG net on open nights: +£259.** That is +£343 on unlogged nights and -£84 on logged ones.

**H4. Unlogged engine moves, 31 Dec -> 1 Jan** (open on both days, dates not covered by a 31 Dec row)

| Listing | Unlogged £ (n) | Main runs |
|---|---|---|
| SEG | **+£343** (33) | 16 Jan +£70, 23 Jan +£74, 29/30 Jan +£75/+£72 (OBA +3%, H3); 7-11 Feb +£5 to +£9; 1 Mar £325 -> £274 |
| P12 | **-£290** (14) | 8-9 Jan -£17 each; 15-16 Jan -£30/-£39; 20 Feb-1 Mar -£9 to -£23 (C2) |
| P03 (Channex, intentional block) | -£131 (59) | 2 Jan -£11; 5-16 Jan -£5 to -£23. Numbers only |
| P13 3064856 / 3090701 | -£106 / -£99 (33) | **3064856 15 Jan £152 -> £132** (3090701 stays £151; cause NOT CHECKED); 29-30 Jan -£9 to -£12 on both; 1 Mar £221 -> £188 / £185 |
| EW19 | -£67 (9) | 21-28 Feb -£6 to -£13 a night |
| P05 | -£52 (39) | 21 Jan £353 -> £344; 1 Mar £451 -> £407; 18 Feb +£9 |
| P04 | +£13 (39) | 30 Jan £126 -> £149; 1 Mar £167 -> £142 |
| P20 | +£12 (22) | 5 Jan £191 -> £198; 30 Jan £250 -> £235; 28 Jan £215 -> £189 (min 2 -> 3); 18 Feb +£12 |
| EW13 | -£9 (22) | 1 Mar £208 -> £189 |
| P06, P11, P14 | £0 | P14 held at the £536 floor |

- **1 Mar fell on most listings.** It was the last day of yesterday's file. This looks like the same far-edge step as before (inference).
- Smoobu holds the new prices wherever it can be checked (M1).

### MEDIUM

**M1. Sync: 0 open nights differ by more than £2** (`prices.csv` 1 Jan; `kpi_pack` `sync_issues` empty on every property)
- Checked: P12 56, P11 42, P13 3064856 59, P05 40, P14 60, P06 19, P20 33, P04 50. Among them, **all 31 re-opened P12 nights match (£5,928 on both sides)**.
- **P05 matches on all 40 nights** although its last push (08:18:06Z) is older than its last refresh (16:46:59Z). Whether the refresh changed nothing, or a push was not stamped, is NOT CHECKED.
- **Can't be checked** (no Smoobu column): 3090701 (59 open), SEG (54), EW13 (23), EW19 (10). P03 is on Channex (`available` False in `prices.csv`, but 60 nights are open in raw PriceLabs).

**M2. Push freshness and the refresh rule (t-pl-push-1811, day 45)**
- **At the 06:53Z snapshot, nothing was over 24 h.** The oldest were EW13 22h38m (08:15:41Z), EW19 22h38m (08:15:44Z) and P05 22h35m (08:18:06Z). They cross 24 h at **1 Jan 08:15:41 / 08:15:44 / 08:18:06Z**; re-read after 08:20Z.
- The wave (b) listings are about 14 h old. push_enabled is True on all 23 listings, and none is hidden.
- **P02 Vrbo:** last push 24 Feb 2026 07:31:33Z, about 311 days. P02 is an intentional block (t-p02-vrbo).
- **The refresh rule seen today:** a DSO save triggers a refresh plus push on that listing within about 15 s (wave b). The early job covered only the listings that had not pushed since the previous morning. P11, which pushed at 06:01Z yesterday, did not re-run today because it pushed at 16:46Z. This is consistent with a roughly 24-hour interval per listing (inference).

**M3. Base vs market** (`data/snapshots/2026-12-31/market.csv`, bedroom-matched; average over the open nights 2-31 Jan)

| Listing | Base | P50 | P75 | Base vs P50 | Base vs P75 | Avg open Jan (n) | Avg vs P50 | Nights under P25 |
|---|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 174 | 208 | +69.5% | +41.8% | none open in Jan | - | - |
| P12 | 299 | 206 | 244 | +45.1% | +22.5% | £166.65 (26) | -19.1% | 13 |
| P20 | 330 | 249 | 322 | +32.5% | +2.5% | £207.47 (15) | -16.7% | 8 |
| P13 | 270 | 215 | 261 | +25.6% | +3.4% | £135.86 / £143.66 (29) | **-36.8% / -33.2%** | 29 / 29 |
| SEG (3-bed) | 450 | 389 | 494 | +15.7% | -8.9% | £259.38 (24) | **-33.3%** | 19 |
| P04 | 200 | 175 | 221 | +14.3% | -9.5% | £120.70 (20) | **-31.0%** | 13 (4-7 Jan £97) |
| P05 (4-bed) | 580 | 564 | 685 | +2.8% | -15.3% | £321.44 (16) | **-43.0%** | 16 |
| P11 | 286 | 290 | 332 | -1.4% | -13.9% | £153.72 (18) | **-47.0%** | 18 |
| P06 | 357 | 421 | 527 | -15.2% | -32.3% | £204.16 (19) | **-51.5%** | 19 |

- P01-P03, P07-P10 and P14 have no market row: UNKNOWN (`market.csv`).
- Recommended base: P20 335 -> 342. The others are unchanged (SEG 433, P13 254 / 258, P14 531). No base was changed.

**M4. Floor and ceiling** (60-night files; the 180-night share is NOT CHECKED)
- **P14: 60 / 60 at the £536 minimum** (special setup: numbers only).
- **P06: 3 / 19 at £185** (15.8%, under the 20% line; yesterday 0 / 19).
- Every other listing has 0 nights at min and 0 at max (`kpi_pack` bounds agree).

**M5. Min stay** (raw 1 Jan; policy 2-3 nights, 5 from 2+ months ahead, 7 from 4+ months)
- **Changes today:**
  - P11 11-14 Jan 2 -> 3 (DSO).
  - P12 10-14 Jan and 17-21 Jan 2 -> 3 (DSO); 1 Mar 4 -> 3.
  - SEG 31 Jan 4 -> 3.
  - P20: 28 Jan 2 -> 3; 7-11 Feb 4 -> 3 (DSO).
- **Can't be sold as an arrival** (min longer than the nights left in the open run):
  - P04 20 Jan (£153, min 2, run 18-20 Jan; 13-14 Jan min 3 is the P04 rule).
  - P20 7 Jan (£208), 30 Jan (£235), 21 Feb (£259), all min 2.
  - P06 12 Jan (£198, min 2); 29/30 Jan (£242 / £239, min 3).
  - P05 11 Jan (£310, min 2); 27/28 Jan (£336 / £346, min 3); 5 Feb (£411, min 2).
  - P11 13/14 Jan (£141 / £143, min 3, 4-night run); 30/31 Jan (£188 / £171, min 3).
  - SEG 15/16 Jan (£248 / £320, min 3, before the new booking).
  - P12 19 Jan is gone: 20 Jan re-opened.
- **Gap-fill (t-gapfill-2012) would sell:**
  - P11 13 Jan min 2 / 14 Jan min 1.
  - SEG 15 Jan min 2 / 16 Jan min 1.
  - P20 7 Jan, 30 Jan and 21 Feb min 1.
  - P06 12 Jan min 1; 29 Jan min 2 / 30 Jan min 1.
  - P05 11 Jan, 28 Jan and 5 Feb min 1; 27 Jan min 2.
  - P04: none, because of its rule.
  - `kpi_pack` gaps is empty.
- **Min 4+ on open nights inside 2 months:**
  - P04 28 (1-28 Feb min 4, DSO).
  - P14 26 (special setup).
  - SEG 12.
  - P20 7 (12-17 Feb, 28 Feb).
  - P05 3.
  - EW19 2.
- **Min 1:** P20 16 Jan £269 (the +50% DSO, held).

**M6. Listing hygiene** (`listing_data` live and snapshot vs `data/id_map.json`). 23 listings, all push on, none hidden.
- **P02 Vrbo:** push on, last push 24 Feb 2026. Keep or remove?
- **The Vrbo copies push separately and receive copied DSOs:** P12 16:46:03Z, P11 16:47:27Z, P13 16:53:16Z.
  - The Vrbo P11 copy shows next_7 43% / next_30 20%, against 100% / 47% on 3064196, so it does not carry the 3-10 Jan block.
  - Is it live on Vrbo, and could it sell 3-10 Jan? NOT CHECKED.
- **P13 3090701 is still a DSO child of 3064856** (C1).
- **Same coordinates:** EW13 / EW19 are two flats at one address. P13 is one flat listed twice (policy).
- **P03** is priced through Channex (id_map `confidence: check`).
- **Not in PriceLabs:** the 3 `_unmatched` Marylebone Vrbo ids (push off per id_map) and the 7 `pricelabs_other` ids.
- **P15-P19** have no PriceLabs listing (t-unmapped).
- **Not in id_map:** SEG, EW13 and EW19.
- **P04:** 1455 (day 63) and 1657 have no PriceLabs listing (H1).

**M7. Min / base / max vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 2026 07:42Z, so out of date)
- `listings.csv`: no min, base or max changed since 31 Dec.
- Differences carried:
  - P06 min 185 vs 200.
  - P14 min 536 vs 400 (special setup).
  - Base differs on P01, P04 (200 vs 220), P05, P06, P09, P11, P12, P13 and P14.
  - The pack's "high" column is below the PriceLabs max everywhere; no night is at the max.
  - P20, SEG, EW13 and EW19 are not in the pack.

**M8. Overrides that pin prices or floors**
- **Pins:** P20 16 Jan +50% min 1 (£269); the P14 £536 floor (60 / 60).
- **Floor cut:** P06 £185, now binding on 3 nights (C1).
- **P04 DSO list** (live): 2-3 Jan -5%; 4-7 Jan -20%; 8-9 Jan -15%; 10-12 Jan -20%; 13-17 Jan -15%; 18-20 Jan -10% min 2; 21-31 Jan -15%; 1-28 Feb -10% min 4; 1-31 Mar -2% min 4.
  - **4-7 Jan at £97 each is 32% under P25 (£143)**, and £7 above the £90 floor.
- The DSO lists on the other listings were not read row by row. Their 31 Dec rows are from the log.

### Morning wave (one `get_listing_data` call, my last PriceLabs call; evidence only)
- **Read at about 07:01Z.**
- **The result is identical to the 06:53Z snapshot on every timestamp**, on all 23 listings. Min, base and max are the same (P06 min 185), and push is on everywhere.
- **Last pushes in the read:**
  - Today's job: P02 00:12:59, P03 04:10:31, P08 05:46:21, P09 06:09:13, P07 06:16:36, P10 06:16:43, P01 06:16:47, P14 06:39:07.
  - Wave (b), 31 Dec: P12 16:45:00, Vrbo P12 16:46:03, P11 16:46:11, Vrbo P11 16:47:27, P13 x2 16:47:01, P06 16:47:56, P20 16:48:41, P04 16:49:34, SEG 16:50:29, Vrbo P13 16:53:16.
  - Wave (a), 31 Dec: EW13 08:15:41, EW19 08:15:44, P05 08:18:06 (refresh 16:46:59).
- **Nothing pushed between 06:39:07Z and the read.** EW13 / EW19 / P05 were 22h46m-22h43m old at the read, under 24 h. They are due from 08:15Z.
- **P12 at the read:** 20% / 10%, refreshed 31 Dec 16:44:59Z (C2 holds).

```json
{"findings":[
{"ref":"P12 P11 P13 P06 P20 P04 SEG","severity":"critical","finding":"Reyhan saved 26 new DSO rows (plus 19 copies) on 31 Dec 16:43:53-16:50:12Z (one IP address on one login, web): Sun-Thu weeknights mostly -15% min 3 on P12 (6-7, 10-14, 17-21, 24-28 Jan, 31 Jan-4 Feb), P13 (3-7, 10-14, 17-21, 24-28 Jan, 31 Jan-4 Feb, copied to 3090701 and Vrbo), SEG (3-7, 10-14, 24-28 Jan, 31 Jan-4 Feb), P06 (4-7, 24-28 Jan), P20 (24-28 Jan, 7-11 Feb), P04 (4-7 Jan -20%, 10-12 Jan -20%, 18-20 Jan -10% min 2), P11 (11-14 Jan -15%, 18-21 and 24-28 Jan -10%, 22 Jan-28 Feb -5%). -£1,650 list on logged open nights. Confirm or revert, for Corentin: P04 18-20 Jan min 2 re-saved against the P04 3-night rule (£150/£150/£153); P13 copy-to-children makes the twins identical on 16 nights (16-30 Jan, 2 Mar) against policy; P06 (intentional block, reopening undecided) now 3/19 nights at £185 (6, 7, 25 Jan) and 11 under £200 (£121 short); all rows deepen PriceLabs discounts against the open proposals","source":"get_user_logs listing 2026-12-31 (45 entries; group/account 0); get_listing_date_overrides 3562176; raw/prices_*.json 31 Dec vs 1 Jan"},
{"ref":"P12","severity":"critical","finding":"t-p12-plcal-3112 fixed: the 31 Dec 16:44:59Z refresh (triggered by the saves) re-opened 20 Jan-19 Feb; next_30 53%->20%, next_60 63%->10%. PriceLabs and Smoobu both now hold £5,928 on the 31 nights (avg £191.23; £147-£231) vs £7,017 in Smoobu yesterday (-£1,089, -15.5%). Vs 2-bed market P50 206 the average is -7.2%; 7 nights under P25 £163 (20-21, 24-28 Jan). OBA cut them: Custom profile -10%, booking recency -9%, plus DSO -5% (22-23 Jan) or the new -15% (24-25 Jan: £220 -> £153, 0.70x). 12 of the 31 nights carry the new -15% rows (£1,976; about +£349 without them, estimate). Unlogged -£290 on 14 other nights (15-16 Jan -£30/-£39). No handback or hold decision recorded; the rows imply continuing","source":"raw/prices_2699998.json; prices.csv; get_listing_prices reason 22-25 Jan; get_customizations 2699998; listing_data; market.csv 2026-12-31"},
{"ref":"Portfolio","severity":"high","finding":"Proposals not applied: 1455/1657 not in PriceLabs (P04 no channel_listing_details; 2-3, 15-17, 21-25 Jan Booked); P06 min still 185; P04 18-20 Jan min 2 re-saved, not reverted; cuts not undone but deepened on SEG/P04/P20/P13 (P05, EW13 untouched); OBA Market Driven not set on P05/P20/P04 (all Aggressive); P11 3-14 Jan -10% -> -5% not applied (11-14 Jan now -15%, 3-10 Jan Blocked); t-p13-parent-2712 not applied (5 more copied rows)","source":"get_user_logs; get_customizations; listings.csv; listing_data"},
{"ref":"SEG P11 P04 P13 P20 P06 EW13 P05 P12","severity":"high","finding":"OBA profiles now: Aggressive on P11, P04, P13 3064856 (+ booking recency default), P20, P06, EW13, P05; Market Driven on SEG (whether it changed since 30 Dec NOT CHECKED); Custom on P12. Live steps: SEG 16 Jan +3% (was -20% on 5 Jan yesterday), P11 11 Jan -15% (was -20%), P12 22-25 Jan -10%","source":"get_customizations x9; get_listing_prices reason"},
{"ref":"P11 SEG","severity":"high","finding":"Neighbours: P11 3-10 Jan Blocked (author NOT CHECKED); 11-14 Jan held at £133/£141/£141/£143 (£558) because OBA eased -20% -> -15% while Reyhan's DSO deepened -10% -> -15%; min 2 -> 3; 18-31 Jan -£5 to -£14 a night from the new rows. SEG 17-22 Jan Booked (booked 31 Dec, ADR £150.66 = £903.96 vs £1,400 listed on 31 Dec); PriceLabs raised 16 Jan £250->£320, 23 Jan £266->£340, 29-30 Jan +£75/+£72 and 24-28 Jan +£39 to +£45 even under the new -15% row (OBA now +3%); SEG net +£259 on open nights","source":"raw/prices_3064196.json, prices_3588993.json; reason P11 11 Jan, SEG 16 Jan"},
{"ref":"Portfolio","severity":"high","finding":"Push waves: 31 Dec 16:44:59-16:53:16Z were save-triggered (each listing refreshed 13-17 s after its own last save, pushed 1 s later; Vrbo copies followed). 31 Dec 08:15-08:18Z (EW13, EW19, P05): no log entry, not saves; trigger NOT CHECKED. P05 refreshed 16:46:59Z with no save and no push (last push 08:18:06Z). Unlogged engine moves: SEG +£343, P12 -£290, P03 -£131 (intentional block), P13 -£106/-£99 (3064856 15 Jan £152->£132), EW19 -£67, P05 -£52, P04 +£13, P20 +£12, EW13 -£9","source":"listing_data 31 Dec/1 Jan; get_user_logs; raw/prices_*.json"},
{"ref":"Portfolio","severity":"medium","finding":"Sync: 0 open nights over £2 on every checkable listing (P12 56 incl. all 31 re-opened, P11 42, P13 59, P05 40, P14 60, P06 19, P20 33, P04 50). Freshness: none over 24 h at 06:53Z or at the 07:01Z read; EW13 / EW19 / P05 cross 24 h at 08:15:41 / 08:15:44 / 08:18:06Z today. P02 Vrbo about 311 d (intentional block). push_enabled True on all 23","source":"prices.csv; listing_data; listings.csv"},
{"ref":"Portfolio","severity":"medium","finding":"Floor: P14 60/60 at £536 (special setup); P06 3/19 at £185; none at max. Avg open 2-31 Jan vs P50 (31 Dec market.csv): P06 -51.5%, P11 -47.0%, P05 -43.0%, P13 -36.8%/-33.2%, SEG -33.3%, P04 -31.0% (4-7 Jan £97, 32% under P25), P12 -19.1%, P20 -16.7%. Base vs P50: EW +69.5%, P12 +45.1%, P20 +32.5%, P13 +25.6%, SEG +15.7%, P04 +14.3%, P05 +2.8%, P11 -1.4%, P06 -15.2%. P20 rec base 335 -> 342","source":"raw; listings.csv; data/snapshots/2026-12-31/market.csv; kpi_pack bounds"},
{"ref":"P04 P20 P06 P05 P11 SEG","severity":"medium","finding":"Unsellable arrivals: P04 20 Jan £153 min 2; P20 7 Jan, 30 Jan, 21 Feb min 2; P06 12 Jan min 2, 29/30 Jan min 3; P05 11 Jan, 27/28 Jan, 5 Feb; P11 13/14 Jan min 3 (new), 30/31 Jan; SEG 15/16 Jan min 3 (new, before the booking). P12 19 Jan cleared. Min stay changes: P11 11-14 Jan, P12 10-14 / 17-21 Jan 2 -> 3, P20 7-11 Feb 4 -> 3. Min 4+ inside 2 months: P04 28, P14 26, SEG 12, P20 7, P05 3, EW19 2","source":"raw/prices_*.json 2027-01-01"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 P04 P03","severity":"medium","finding":"Hygiene: 23 listings, push on; P02 Vrbo stale; Vrbo copies receive copied DSOs and push separately; the Vrbo P11 copy shows 43%/20% vs 100%/47% on 3064196, so it does not carry the 3-10 Jan block (live on Vrbo NOT CHECKED); 3090701 DSO child; EW13/EW19 same coordinates; P03 via Channex; 3 _unmatched and 7 pricelabs_other ids absent; SEG/EW13/EW19 not in id_map; P15-P19 no listing; 1455 day 63 and 1657 not in PriceLabs. Info pack (3 Nov) out of date: P06 min 185 vs 200, P14 536 vs 400 (special), P04 base 200 vs 220","source":"listing_data; data/id_map.json; build/properties.py"}
],
"gaps":["Smoobu not read by this agent: P11 3-10 Jan block author/type, SEG 17-22 Jan channel and room value, P04 1455 availability, P12 cancellation fee/payout NOT CHECKED","Trigger of the 31 Dec 08:15-08:18Z wave and of the P05 16:46:59Z refresh-without-push NOT CHECKED; whether the SEG booking / P11 block reached PriceLabs before Reyhan's saves NOT CHECKED (booked_date has day granularity)","Whether SEG's OBA was Market Driven before today NOT CHECKED (OBA changes are not a logged action type)","No Smoobu column for 3090701, SEG, EW13, EW19; P03 on Channex","180-night floor/ceiling NOT CHECKED (60-night files)","market.csv is the 31 Dec file (no 1 Jan pull); get_listing_neighborhood_market not called","DSO lists read only on P04; reason reads on P12 22-25 Jan, P11 11 Jan, SEG 16 Jan only; P13 3064856 15 Jan cause NOT CHECKED","EW13/EW19/P05 push after 08:15Z NOT CHECKED (last read about 07:01Z)","1455 / 1657, Airbnb Monthly, Booking.com plans and Smoobu Airbnb rules not visible in PriceLabs"]}
```

Data gaps:
1. I made no Smoobu read. So these are NOT CHECKED: who or what created the P11 3-10 Jan block, the channel and room value of the SEG 17-22 Jan booking, P04 1455 availability, and the P12 cancellation fee or payout.
2. The trigger of the 31 Dec 08:15-08:18Z wave, and of P05's 16:46:59Z refresh without a push, is NOT CHECKED. Whether the SEG booking or the P11 block reached PriceLabs before Reyhan's saves is NOT CHECKED, because booked_date is a date only.
3. Whether SEG's OBA was already Market Driven before today is NOT CHECKED. OBA changes are not a logged action type.
4. There is no Smoobu column for 3090701, SEG, EW13 or EW19. P03 is on Channex.
5. The 180-night floor / ceiling share is NOT CHECKED: the files cover 60 nights.
6. The market data is the 31 Dec `market.csv`. There is no 1 Jan pull, and I did not call `get_listing_neighborhood_market`.
7. I read the DSO list on P04 only. I made reason reads on P12 22-25 Jan, P11 11 Jan and SEG 16 Jan only. The cause of P13 3064856 15 Jan (£152 -> £132) is NOT CHECKED.
8. Whether EW13, EW19 and P05 pushed after 08:15Z is NOT CHECKED. My last read was at about 07:01Z.
9. 1455 / 1657, the Airbnb Monthly discounts, the Booking.com plans and the Smoobu Airbnb rules are not visible in PriceLabs.
