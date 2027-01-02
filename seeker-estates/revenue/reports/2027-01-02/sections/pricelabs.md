## PriceLabs audit (D = 2027-01-02)

**Sources**
- Snapshot `data/snapshots/2027-01-02/`: `prices.csv` (PriceLabs price + stored Smoobu rate), `raw/prices_<id>.json` (3 Jan-3 Mar 2027), `listings.csv`, `pl_kpis.csv`, `raw/listing_data.json`, `reservations.csv` (P12 stay totals only).
- Day-on-day: `data/snapshots/2027-01-01/raw/` on the overlap 3 Jan-2 Mar.
- Market: `data/snapshots/2027-01-01/market.csv` (pulled 1 Jan, bedroom-matched). There is no 2 Jan `market.csv`; `kpi_pack` `missing.market` = "empty" and every `market_percentiles` is null.
- **Live PriceLabs reads today** (read-only, one call per message): `get_user_logs` listing, group and account from 1 Jan; `get_listing_date_overrides` on P12 and P04; `get_listing_prices` with reason on P12 6 Jan, SEG 14 Feb and P04 18 Jan; `get_listing_prices` on the Vrbo P11 copy 3-14 Jan; `get_customizations` (OBA) on SEG, P11, P04, P13 3064856, P20, P06, EW13, P12 (plus booking recency) and P05; `get_listing_data` as my last call, at about 07:01Z. I called no write, sync, refresh or nudge tool.

### Activity log from 1 Jan 00:00Z: 62 listing entries, 0 group, 0 account
- **All 62 entries are Reyhan's, made 1 Jan 20:09:05-20:17:25Z from one IP address on one login, on the web.**
  - 44 rows were saved on primary listings and 18 are "copied from parent" rows: the Vrbo P12 copy x2, the Vrbo P11 copy x4, and 3090701 plus the Vrbo P13 copy x6 each.
  - Every entry is "Added Date Specific Override". No base, min, max or push change was logged.
  - Nothing was logged between 06:00Z and 20:09Z, and nothing after 20:17:25Z.
- Group and account logs are empty. The listing read is the control: the endpoint returns data.
- **Pattern:** Reyhan re-saved the 31 Dec weeknight blocks shallower, mostly -15% -> -10% / -8%. They added gap rows next to the two new bookings, and added spring minimum stays on P04 and P05.

| Listing | Saved (Z) | Rows (dates, %, min stay) | Copies |
|---|---|---|---|
| P12 2699998 | 20:09:05-20:09:22 | **6 Jan +25% min 1** (the orphan night before the new 7 Jan arrival); 4 Feb -5% | Vrbo P12 x2 |
| P11 3064196 | 20:09:48-20:10:13 | 11-14 Jan -10% min 3, then **13-14 Jan -5% min 2**; 18-21 Jan -8%; 24-28 Jan -8% (min 3) | Vrbo P11 x4 |
| P13 3064856 | 20:10:34-20:11:02 | 3-7, 10-14, 17-21, 24-28 Jan, 31 Jan-4 Feb -8% min 3; 31 Jan-28 Feb -5% min 3 | **3090701 x6**, Vrbo P13 x6 |
| P05 3166592 | 20:11:27-20:12:37 | 4-7 Jan -12%; 21-28 Jan -12%; 2-3 Feb -8%; 11-25 Feb -5% (all min 3); min stay only: 1-17 Apr 4, 25 Apr 4, 26 Apr 3, 8-29 May 5 | - |
| P06 3288517 | 20:13:02-20:13:24 | 4-7 Jan -10% min 3; 24-28 Jan -10% min 3; 29-30 Jan min 2 (no price) | - |
| P20 3547481 | 20:13:47-20:14:07 | 3-5 Jan -10% min 3; 24-28 Jan -10% min 3; 7-11 Feb -10% min 3; **12-17 Feb -5% min 4** | - |
| P04 3562176 | 20:14:31-20:15:50 | 4-7, 8-9, 10-12, 13-17 Jan -10% min 3, then **13-14 Jan -10% min 2**; 21-31 Jan -10% min 3; 1-28 Feb -12% min 3; 1-31 Mar -5% min 4; 1-30 Apr min 5; 1-31 May min 6 | - |
| SEG 3588993 | 20:16:10-20:16:46 | 3-7, 10-14, 24-28 Jan, 31 Jan-4 Feb -10% min 3; **15-16 Jan -5% min 2**; **4-5 Feb -5% min 2** | - |
| EW13 3593000 | 20:17:25 | 1-31 Mar -5% | - |

- **Effect on nights open on both days, 1 Jan -> 2 Jan file:**
  - Logged dates: **+£2,182 list.** P05 +£583 (29 n), 3090701 +£500 (49), 3064856 +£452 (49), SEG +£461 (23), P12 +£135 (2: 6 Jan £166 -> £281, 4 Feb £182 -> £202), P11 +£78 (13), P20 +£76 (19), P06 +£37 (11), EW13 -£37 (2), **P04 -£103 (47)**.
  - P04 is negative because February went from -10% min 4 to -12% min 3, at -£3 to -£6 a night on 28 nights.
  - Unlogged moves are in H4.

### Push waves since yesterday's pull
- **(a) 1 Jan 20:09:43-20:18:20Z, 14 listings: these were saves, except EW19.** The wave is not automatic. Each listing refreshed and pushed 16-85 s after its own last save:

| Listing | Last save | Refresh | Push |
|---|---|---|---|
| P12 | 20:09:22 | 20:09:42 | 20:09:43 |
| P11 | 20:10:13 | 20:10:30 | 20:10:31 |
| P13 x2 | 20:11:02 | 20:11:29 | 20:11:30 |
| P05 | 20:12:37 | 20:12:54 | 20:12:55 |
| P06 | 20:13:24 | 20:14:02 | 20:14:03 |
| P20 | 20:14:07 | 20:14:30 | 20:14:31 |
| P04 | 20:15:50 | 20:16:06 | 20:16:07 |
| SEG | 20:16:46 | 20:18:10 | 20:18:11 |
| EW13 | 20:17:25 | 20:18:11 | 20:18:12 |

  - The Vrbo copies followed: P12 refresh 20:09:43 / push 20:14:15; P11 20:14:36 / 20:15:13; P13 20:16:28 / 20:17:27.
  - **EW19 refreshed at 20:18:19Z and pushed at 20:18:20Z with no log entry.** Its trigger is NOT CHECKED. It ran 8 s after its twin EW13, which fits a linked refresh (inference).
  - **The bookings:** both new bookings have `booked_date` 1 Jan (P12 7 Jan-3 Feb; SEG 6-13 Feb). Reyhan's P12 6 Jan +25% min 1 row and SEG 4-5 Feb -5% min 2 row fill exactly the nights in front of those arrivals. This fits both bookings having been visible before the saves (inference).
  - PriceLabs did not refresh P12 or SEG between the 31 Dec 16:4x saves and these 20:09Z / 20:18Z refreshes (`last_refreshed_at`). So the saves are what brought the bookings into the prices.
  - The booking time in Smoobu is NOT CHECKED (I made no Smoobu read).
- **(b) 2 Jan early job:** P02 00:09:55, P03 Channex 04:02:17, P08 05:49:02, P09 06:01:20, P07 06:11:10, P10 06:11:11, P01 06:11:23, P14 06:27:42. All are blocked or handback listings plus P14: the listings that had not pushed since the previous morning.
- **Refresh rule (t-pl-push-1811, day 46):**
  - A DSO save triggers a refresh plus push on that listing within about 15-85 s, and on its Vrbo copy within about 1-5 minutes.
  - The early job re-ran only the listings not pushed since the previous morning. This is consistent with a roughly 24-hour interval per listing (inference).
  - Yesterday's 08:15Z wave (EW13, EW19, P05) cannot be seen any more, because `last_date_pushed` keeps only the latest push. Whether it repeated on 1 Jan is NOT CHECKED.

---

### CRITICAL

**C1. Reyhan's 1 Jan rows: confirm or revert, for Corentin (a-reyhan-0101, day 2). Three of them break standing decisions again.**
1. **P04 min 2 on four nights.** This goes against policy `listing_facts.P04.min_stay_rule` ("never open for less than 3 nights").
   - **New: 13-14 Jan -10% min 2** (saved 1 Jan 20:14:58Z). Prices are £115 / £117.
   - **Not reverted: 18-20 Jan -10% min 2** (updated 31 Dec 16:49:20Z). Prices are £133 / £133 / £136.
   - Both are live in `get_listing_date_overrides` 3562176.
   - 14 Jan and 20 Jan still cannot be arrivals: each is the last night of its run (4-14 Jan; 18-20 Jan).
2. **P13 copy-to-children: 6 more copied rows to 3090701** (and 6 to Vrbo P13). This goes against policy `listing_facts.P13.twin_listings`.
   - **The twins are identical on 16 open nights: 17-31 Jan and 3 Mar.** Yesterday it was 16-30 Jan and 2 Mar. Example: 24-28 Jan is £150 / £150 / £151 / £153 / £154 on both.
   - t-p13-parent-2712 is not applied.
3. **P06 is a policy `intentional_blocks` flat, and its reopening is undecided** (a-p06-reopen-0912). Reyhan saved 3 more rows (4-7 and 24-28 Jan -10%; 29-30 Jan min 2).
   - **The £185 minimum still binds on 3 of 19 open nights (15.8%): 25, 26 and 27 Jan.**
   - 9 nights are under £200, £86 short in total: 6 Jan £196, 7 Jan £194, 10 Jan £189, 11 Jan £192, 12 Jan £197, 25-27 Jan £185, 28 Jan £191. Yesterday it was 11 nights, £121.
   - P06 min is still 185, against the pack's 200 (`listing_data` 07:01Z).
4. **"Keep Booking.com discounts; cut PriceLabs discounts."** All 44 rows are still PriceLabs discounts or minimum stays. None is at 0%. They are shallower than the 31 Dec rows, which is why the logged dates rose +£2,182, but they stay below the open proposals (H1).
- **Check in PriceLabs:**
  - P04 3562176: DSO rows 13-14 Jan and 18-20 Jan, min stay.
  - P13 3064856: DSO list, the "copy to child listings" setting that pushes to 3090701 and the Vrbo copy.
  - P06 3288517: Min Price 185; DSO rows 4-7 / 24-30 Jan.

**C2. P12: the new Booking.com stay 7 Jan-4 Feb (28 nights) sold on nights carrying Reyhan's -15% rows. It also settles a-p12-handback-0412 in practice: P12 is committed to 4 Feb.**
- **Calendar:** 7 Jan-3 Feb is now Booked (`booked_date` 1 Jan, PriceLabs ADR £83.62 = £2,809.76 / 1.2 / 28, the ex-VAT convention). `listing_data`: next_30 20% -> **97%**, next_60 10% -> **55%**, booking_pickup_past_30 17.
- **What PriceLabs and Smoobu had on those 28 nights on 1 Jan:**
  - PriceLabs listed **£4,701** (£147-£199; `raw/prices_2699998.json` 1 Jan).
  - Smoobu held **£4,701**, an exact match (`prices.csv` 1 Jan).
  - PriceLabs `booked_price` totals **£4,673**. It differs on 15 nights: for example, 16 Jan £184 listed vs £193 booked, 30 Jan £199 vs £182, 31 Jan £178 vs £168. This suggests that the price in effect at the moment of booking was not the 06:53Z snapshot (inference).
  - On 31 Dec before the saves, the same nights listed £5,859, but some were still booked then (the old stay).
- **What it paid:** room **£2,809.76** (£100.35 a night; `reservations.csv`).
  - That is **0.598x** Smoobu / PriceLabs.
  - Against Smoobu x1.15 markup x0.80 Monthly (£4,324.92) it is **0.650x**. The remaining 35% is the Booking.com promotion stack. Policy `booking_stacked_promotions` says this is explained: report its size only. Which promotions applied is NOT CHECKED (breakdown behind WAF).
  - The cancelled 20 Jan-20 Feb stay was £3,051.13 for 31 nights (£98.42 a night).
- **The DSOs in force when it sold** (`get_listing_date_overrides` 2699998). Every one of the 28 nights carried a PriceLabs discount row:
  - **-15% min 3 (Reyhan, 31 Dec 16:43:53-16:44:42Z) on 20 nights:** 7 Jan, 10-14, 17-21, 24-28 Jan and 31 Jan-3 Feb. These listed **£3,222**.
  - -10% (24 Dec row) on 8-9 Jan: £356.
  - -5% (9 Dec row) on 15-16, 22-23 and 29-30 Jan: £1,123.
  - On top of these: OBA "Custom" and booking recency (-9% on 22-25 Jan yesterday).
- **Estimate of the cost:** without the DSO rows, the 28 nights would have listed about **£5,369 (+£668, +14.2%)**. The -15% rows alone are +£569 of that. At the same 0.598 ratio, that is about **+£399 room**.
  - This is an estimate. It assumes each DSO is a final multiplier and that no floor binds.
  - Whether the guest would have booked at the higher price is unknown.
- **What is left open on P12 and how it is priced now:** 29 nights, **£6,325**.
  - **6 Jan £281, min 1.** This is Reyhan's +25% row. The reason read: seasonality -26%, demand +1% (£225), **OBA +0%** (yesterday's reads showed -10% on 22-25 Jan), DSO +25%. The summary reads "Date Override (Listing) is pulling prices up (+25%)".
  - **4 Feb-3 Mar: 28 nights, £6,044** (£201-£240; average £215.86, +4.8% vs the 2-bed P50 of £206). 4 Feb carries the new -5% row, and 5-28 Feb the older -5% rows (9 Dec). Min stay is 3, with 3 Mar at 4.
  - The uncustomized price rose 4 Feb-1 Mar (for example 5 Feb 187 -> 200), as the booking lifted occupancy (inference).
- **Policy conflict:** policy `handbacks.P12` still says "handed back from December ... blocked 14 Dec 2026 to 21 Oct 2027". P12 is now sold to 4 Feb, and Reyhan's 6 Jan / 4 Feb rows keep it on sale. **Corentin to record the decision** (a-p12-handback-0412) and update policy.json. a-p12-hold is now moot for 7 Jan-3 Feb.
- **Check in PriceLabs:** the P12 2699998 DSO list (the 31 Dec -15% rows now sit on booked nights; 6 Jan +25% min 1; 4 Feb -5%); Customizations > OBA (Custom) and Booking Recency.

### HIGH

**H1. Proposals: applied or not** (logs, DSO reads, `get_customizations`, prices)

| Proposal | Status 2 Jan | Evidence |
|---|---|---|
| (1) Barking: block 1455 on 2-4 / 14-20 / 21-26 Jan; why 1657 is gone | **Not visible in PriceLabs.** Neither 1455 nor 1657 has a PriceLabs listing, and P04 3562176 has no `channel_listing_details`. In PriceLabs, 3 Jan (booked 18 Nov), 15-17 Jan (booked 24 Dec) and 21-25 Jan (booked 29 Dec) are Booked. The Smoobu / Airbnb side is NOT CHECKED | `listing_data`; raw `prices_3562176` |
| (2) a-reyhan-0101: P04 18-20 Jan min 2 -> 3 | **Not applied.** The row is still min 2, and 13-14 Jan min 2 was added (C1) | `get_listing_date_overrides` 3562176 |
| (2) a-reyhan-0101: P13 copy-to-children off; t-p13-parent-2712 | **Not applied.** 6 more copied rows; twins identical on 16 nights (C1) | logs |
| (2) a-reyhan-0101: P06 £185 floor | **Not changed.** Min 185; 25-27 Jan at the floor | `listing_data` 07:01Z |
| (3) P12 handback | **Overtaken:** sold to 4 Feb (C2). No block. Policy not updated | raw; reservations.csv |
| (4) t-p11-block-0101 (Vrbo copy 3-10 Jan) | **The PriceLabs Vrbo P11 copy now shows 3-10 Jan unavailable** (occupancy 1, "Unavailable", user_price -1) and next_7 100% / next_30 43%, the same as 3064196 (yesterday 43% / 20%). Whether the Vrbo listing itself is closed, and who set the block and why, is NOT CHECKED | `get_listing_prices` Vrbo P11; `listing_data` |
| (4) a-discount-cut: P11 11-14 Jan -5% min 2 | **Partly applied:** 13-14 Jan -5% min 2; 11-12 Jan -10% min 3 (was -15%). 18-21 Jan -8% (proposal -2%); 22 Jan-28 Feb -5% left (proposal 0%) | logs |
| (5) Undo the cuts the comps reject | **Shallower, not undone.** P20: 3-5 Jan -10% min 3 (proposal -5% min 2); 24-28 Jan -10% (0%); 7-11 Feb -10% (-5%); 12-17 Feb -5% min 4 (-2%). P04: 4-14 Jan -10% (0%); Feb -12% (-2%), although Feb min 4 -> 3 is applied. SEG: January and 31 Jan-4 Feb -10% (0%). P13: -8% on both twins (a-reyhan-1612 asked for distinct -8% / -10% and min 2). P05: 2-3 Feb -8% (0%); 11-25 Feb -5% over the 13-14 Feb +10% and 15-25 Feb -1% proposals (t-p05-valentine-2211) | logs |
| (5) OBA Market Driven on P05 / P20 / P04 | **Not applied.** All three are "Aggressive" | `get_customizations` |

**H2. OBA levels now** (`get_customizations`, effective profile; no change since 1 Jan)
- **Aggressive** (0-15 days: -30% at 10% occupancy to 0% at 100%; 16-30 days: -20% to +10%; 31-60 days: -15% to +20%): P11 3064196, P04 3562176, P13 3064856, P20 3547481, P06 3288517, EW13 3593000, P05 3166592.
- **Market Driven** ("recommended"): SEG 3588993.
- **Custom** (milder: 0-15 days -15% to 0%; 16-30 days -10% to +10%; 31-60 days -5% to +15%): P12 2699998. Booking recency is on, "default" (5-15% gradual).
- **Live OBA steps:**
  - P12 6 Jan +0% (was -10% on 22-25 Jan yesterday).
  - SEG 14 Feb **-6%**.
  - P04 18 Jan **-10%**.
- **Check in PriceLabs:** Customizations > Occupancy Based Adjustment on each listing above. The question to PriceLabs (t-pl-1819dec-0412) is still open.

**H3. SEG: the new Booked block 6-13 Feb (8 nights, check-out 14 Feb), and how PriceLabs re-priced the neighbours**
- **The booking:**
  - `booked_date` 1 Jan; PriceLabs ADR £197.38, so **£1,579.04** for the stay in PriceLabs.
  - On 1 Jan those nights listed **£2,193** (£259-£295; min 3-4). `booked_price` totals £2,186. The stay is **0.72x** the listing.
  - Channel, room value and whether this is the 7th Smoobu record are NOT CHECKED (no Smoobu read). If it is Booking.com, PriceLabs' ADR is ex-VAT, so the room would be about £1,894.85 (estimate).
  - `listing_data`: next_30 23%, next_60 25% (was 13%), booking_pickup_past_30 10.
- **Before the booking (31 Jan-5 Feb, logged rows):**
  - 31 Jan £226 -> **£298**.
  - 1-3 Feb £219 / £219 / £217 -> **£264 / £264 / £262**.
  - 4 Feb £226 -> **£290**.
  - 5 Feb £288 -> **£332**, min 4 -> 2.
  - Reyhan's -15% -> -10% explains only about 6% of these rises. The rest is the engine: the uncustomized price went 266 -> 331 on 31 Jan and 306 -> 350 on 5 Feb.
- **After the booking (14 Feb-1 Mar, no log row): +£32 to +£46 a night, +£598 on 16 nights.** Examples: 14 Feb £268 -> £302, 20 Feb £306 -> £352, 27 Feb £302 -> £343.
  - The reason read for 14 Feb: seasonality -24% (£342), demand 0%, **OBA -6%** (£321), the older DSO -6% (£302). Min 4 ("Weekend, Last Minute").
  - The price with default discounts went 285 -> 321 (+12.6%) with the DSO unchanged. So OBA eased as the booking lifted SEG's 31-60-day occupancy (inference; yesterday's OBA value for this date is NOT CHECKED).
- **Orphans left:** 5 Feb (£332, min 2) cannot be an arrival, because it is the last night before the 6 Feb check-in. 4 Feb arrival for 2 nights can now sell.
- **SEG net on open nights: +£1,023** (+£461 logged, +£562 unlogged).

**H4. Unlogged engine moves, 1 Jan -> 2 Jan** (open on both days, dates not covered by a 1 Jan row)

| Listing | Unlogged £ (n) | Main runs |
|---|---|---|
| SEG | **+£562** (22) | 14 Feb-1 Mar +£598 (H3); 23 Jan -£7; 2 Mar £326 -> £304 |
| P03 (Channex, intentional block) | -£140 (59) | 4-17 Jan -£5 to -£23; 1 Feb -£12. Numbers only |
| P20 | **-£83** (14) | 18-21 Feb -£13 to -£17 a night (£276 / £271 / £263 / £259 -> £263 / £257 / £250 / £242); 28 Feb-2 Mar -£11 to -£12; **16 Jan £269 -> £285** (the +50% min 1 DSO follows the uncustomized price 239 -> 275) |
| P13 3064856 / 3090701 | -£72 / -£56 (10) | **3064856 16 Jan £154 -> £131** (3090701 £154 -> £149; cause NOT CHECKED); 30 Jan £165 -> £153 on both; 2 Mar -£33 / -£35 |
| P04 | **-£51** (3) | **18-20 Jan £150 / £150 / £153 -> £133 / £133 / £136.** The reason read for 18 Jan: seasonality -18% (£164), OBA -10% (£147), the 31 Dec DSO -10% min 2 (£133). The step is at OBA; yesterday's OBA value is NOT CHECKED |
| P05 | -£50 (11) | 2 Mar £450 -> £403 |
| P06 | -£41 (8) | 21-23 Jan -£13 / -£14 / -£13 |
| P11 | -£38 (29) | 31 Jan £171 -> £155; 2 Mar £201 -> £180; 8 Feb +£6 |
| EW19 / EW13 | +£33 (10) / +£17 (21) | 21 Feb-2 Mar +£1 to +£7 |
| P12 | -£27 (26) | Feb -£1 / -£2 a night; 2 Mar £233 -> £223 |
| P14 | £0 (59) | Held at the £536 floor |

- **2 Mar fell on most listings.** It was the last day of yesterday's file, so this looks like the same far-edge step as before (inference).
- Smoobu holds the new prices wherever it can be checked (M1).

### MEDIUM

**M1. Sync: 0 open nights differ by more than £2** (`prices.csv` 2 Jan; `kpi_pack` `sync_issues` empty on every property)
- Checked: P12 29, P11 43, P13 3064856 60, P05 41, P14 60, P06 19, P20 34, P04 51. The 1 Jan file also matched on all 28 P12 stay nights (£4,701 on both sides).
- **Can't be checked** (no Smoobu column): 3090701 (60 open), SEG (46), EW13 (24), EW19 (11). P03 is on Channex: 60 nights are open in raw PriceLabs, and `prices.csv` shows `available` False.

**M2. Push freshness**
- **At the 07:01Z read, nothing was over 24 h.** The oldest are the wave (a) listings: P12 20:09:43Z (10h52m) to EW19 20:18:20Z. They cross 24 h at **2 Jan 20:09-20:18Z** if nothing else triggers them.
- push_enabled is True on all 23 listings, and none is hidden.
- **P02 Vrbo:** last push 24 Feb 2026 07:31:33Z, about 312 days. P02 is an intentional block (t-p02-vrbo).

**M3. Base vs market** (`data/snapshots/2027-01-01/market.csv`, bedroom-matched; averages over the open nights 3-31 Jan)

| Listing | Base | P50 | P75 | Base vs P50 | Base vs P75 | Avg open Jan (n) | Avg vs P50 | Nights under P25 |
|---|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 174 | 208 | +69.5% | +41.8% | none open in Jan | - | - |
| P12 | 299 | 206 | 245 | +45.1% | +22.0% | £281 (1: 6 Jan) | +36.4% | 0 |
| P20 | 330 | 243 | 322 | +35.8% | +2.5% | £214.13 (15) | -11.9% | 6 |
| P13 | 270 | 215 | 261 | +25.6% | +3.4% | £141.31 / £150.24 (29) | **-34.3% / -30.1%** | 29 / 29 |
| SEG (3-bed) | 450 | 388 | 492 | +16.0% | -8.5% | £263.13 (23) | **-32.2%** | 20 |
| P04 | 200 | 175 | 222 | +14.3% | -9.9% | £121.10 (20) | **-30.8%** | 20 (4-7 Jan £109 / £108 / £108 / £107) |
| P05 (4-bed) | 580 | 567 | 686 | +2.3% | -15.5% | £345.19 (16) | **-39.1%** | 16 |
| P11 | 286 | 290 | 332 | -1.4% | -13.9% | £157.11 (18) | **-45.8%** | 18 |
| P06 | 357 | 422 | 527 | -15.4% | -32.3% | £203.95 (19) | **-51.7%** | 19 |

- P01-P03, P07-P10 and P14 have no market row: UNKNOWN (`market.csv`).
- Recommended base is unchanged: P20 342, SEG 433, P13 254 / 258, P14 531, P11 284, P04 199, EW13 301, EW19 307. No base was changed.

**M4. Floor and ceiling** (60-night files; the 180-night share is NOT CHECKED)
- **P14: 60 / 60 at the £536 minimum** (special setup: numbers only).
- **P06: 3 / 19 at £185 (15.8%), on 25-27 Jan.** That is under the 20% line. `kpi_pack` bounds agree (0.158).
- Every other listing has 0 nights at min and 0 at max.

**M5. Min stay** (raw 2 Jan; policy 2-3 nights, 5 from 2+ months ahead, 7 from 4+ months)
- **Changes today (all from logged rows):**
  - P04 13-14 Jan 3 -> 2 (C1); 1-28 Feb 4 -> 3.
  - P11 13-14 Jan 3 -> 2.
  - SEG 15-16 Jan 3 -> 2; 4 Feb 3 -> 2; 5 Feb 4 -> 2.
  - P06 29-30 Jan 3 -> 2.
  - P12 6 Jan 3 -> 1.
- **Can't be sold as an arrival** (min longer than the nights left in the open run):
  - P04 14 Jan (£117, min 2) and 20 Jan (£136, min 2). The P04 rule means no gap-fill here.
  - P11 14 Jan (£159, min 2); 30 / 31 Jan (£191 / £155, min 3; day 12).
  - SEG 16 Jan (£257, min 2; before the 17 Jan check-in); 5 Feb (£332, min 2; before 6 Feb).
  - P20 7 Jan (£208), 30 Jan (£233), 21 Feb (£242), all min 2.
  - P06 12 Jan (£197, min 2); 30 Jan (£237, min 2).
  - P05 11 Jan (£309, min 2); 27 / 28 Jan (£371 / £379, min 3); 5 Feb (£414, min 2).
  - **Cleared today:** P11 13 Jan, SEG 15 Jan, P06 29 Jan and SEG 4 Feb can now sell 2-night arrivals; P12 6 Jan can sell at min 1.
- **Gap-fill (t-gapfill-2012) would still sell:**
  - P11 14 Jan and 31 Jan at min 1; 30 Jan at min 2.
  - SEG 16 Jan and 5 Feb at min 1.
  - P20 7 Jan, 30 Jan and 21 Feb at min 1.
  - P06 12 Jan and 30 Jan at min 1.
  - P05 11 Jan, 28 Jan and 5 Feb at min 1; 27 Jan at min 2.
  - `kpi_pack` gaps is empty.
- **Min 4+ on open nights inside 2 months:**
  - P14 25 (special setup).
  - SEG 7.
  - P20 7: 12-17 Feb (re-saved at min 4 at 20:14:07Z; t-p20-minstay-2711) and 28 Feb.
  - P04 3 (1-3 Mar).
  - P11 3 (1-3 Mar).
  - P05 3 (26-28 Feb).
  - EW19 2.
  - P12 1 (3 Mar).
- **New spring minimums are below the 5 / 7 rule.** This is the audit brief's rule, not in policy.json.
  - P05: 1-17 Apr min 4 and 26 Apr min 3 (3+ months out; rule 5); 8-29 May min 5 (4+ months; rule 7).
  - P04: April min 5 matches the rule; May min 6 (rule 7).
  - These are arguably in line with the P04 3-night floor. Corentin to confirm which rule applies.
- **Min 1:** P20 16 Jan £285 (+50% DSO); P12 6 Jan £281 (+25% DSO).

**M6. Listing hygiene** (`listing_data` 07:01Z vs `data/id_map.json`). 23 listings, all push on, none hidden.
- **P02 Vrbo:** push on, last push 24 Feb 2026. Keep or remove? (t-p02-vrbo)
- **The Vrbo copies push separately and receive copied DSOs:** P12 x2, P11 x4, P13 x6 today.
  - The Vrbo P11 copy prices differ from 3064196: 11-14 Jan £160 / £165 / £175 / £180 vs £142 / £149 / £157 / £159.
  - Are the Vrbo listings live? NOT CHECKED.
- **P13 3090701 is still a DSO child of 3064856** (C1). P13 is one flat listed twice (policy).
- **Same coordinates:** EW13 and EW19 (51.534603, -0.0905508) are two flats at one address. They are priced separately, and EW19 refreshed with EW13.
- **P03** is priced through Channex (id_map `confidence: check`).
- **In id_map but not in PriceLabs:** the 3 `_unmatched` Marylebone Vrbo ids (push off per id_map) and the 7 `pricelabs_other` ids (P01, P04 Vrbo, P08, P09, P10, P13 x2).
- **In PriceLabs but not in id_map:** SEG 3588993, EW13 3593000, EW19 3593001.
- **P15-P19** have no PriceLabs listing (t-unmapped).
- **P04:** 1455 (day 64) and 1657 (day 6) have no PriceLabs listing (H1).

**M7. Min / base / max vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 2026 07:42Z, so out of date)
- `listings.csv`: no min, base, max, sync or recommended-base change since 1 Jan.
- Differences carried:
  - P06 min 185 vs 200.
  - P14 min 536 vs 400 (special setup).
  - P04 base 200 vs 220. Base also differs on P01, P05, P06, P09, P11, P12, P13 and P14.
  - The pack's "high" column is below the PriceLabs max everywhere; no night is at the max.
  - P20, SEG, EW13 and EW19 are not in the pack.

**M8. Overrides that pin prices or floors**
- **Pins:**
  - P20 16 Jan +50% min 1 (£285).
  - P12 6 Jan +25% min 1 (£281).
  - The P14 £536 floor (60 / 60).
- **Floor cut:** P06 £185, binding on 25-27 Jan (C1).
- **P04 DSO list** (live):
  - 3 Jan -5% min 3.
  - 4-12 Jan -10% min 3.
  - 13-14 Jan -10% min 2.
  - 15-17 Jan -10% min 3.
  - 18-20 Jan -10% min 2.
  - 21-31 Jan -10% min 3.
  - 1-28 Feb -12% min 3.
  - 1-31 Mar -5% min 4.
  - April min 5; May min 6.
  - 4-7 Jan at £107-£109 is 24-25% under P25 (£143), and £17-£19 above the £90 floor.
- **P12 DSO list** (live): see C2. The 31 Dec -15% rows are still stored on the now-booked nights, so they have no effect until a cancellation.
- The DSO lists on P11, P13, P05, P06, P20, SEG and EW13 were not read row by row. Their 1 Jan rows are from the log.

### Morning wave (one `get_listing_data` call, my last PriceLabs call; evidence only)
- **Read at about 07:01Z.**
- **The result is identical to the snapshot on every timestamp**, on all 23 listings. Min, base and max are the same (P06 min 185), and push is on everywhere.
- **Last pushes in the read:**
  - Today's job: P02 00:09:55, P03 04:02:17, P08 05:49:02, P09 06:01:20, P07 06:11:10, P10 06:11:11, P01 06:11:23, P14 06:27:42.
  - Wave (a), 1 Jan: P12 20:09:43, P11 20:10:31, P13 x2 20:11:30, P05 20:12:55, P06 20:14:03, Vrbo P12 20:14:15, P20 20:14:31, Vrbo P11 20:15:13, P04 20:16:07, Vrbo P13 20:17:27, SEG 20:18:11, EW13 20:18:12, EW19 20:18:20.
  - P02 Vrbo: 24 Feb 2026 07:31:33.
- **Nothing pushed between 06:27:42Z and the read.**
- **Occupancy at the read:**
  - P12: 86% / 97% / 55% (next 7 / 30 / 60).
  - SEG: 14% / 23% / 25%.
  - P11 and its Vrbo copy: both 100% / 43% / 32%.
