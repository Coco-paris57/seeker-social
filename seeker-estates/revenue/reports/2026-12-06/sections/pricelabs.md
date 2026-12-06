## PriceLabs audit (D = 2026-12-06)

**Sources**
- Snapshot `data/snapshots/2026-12-06/`: `listings.csv` and `raw/listing_data.json` (23 listings), 19 `raw/prices_*.json` (7 Dec-4 Feb), `reservations.csv`. Baseline: `data/snapshots/2026-12-05/raw/` and `reports/2026-12-05/sections/pricelabs.md`. KPI pack `reports/2026-12-06/kpi_pack.json`: `sync_issues` empty on every ref; `market_percentiles` null on every ref (`missing.market` = "empty"); `bounds` only for P04, P05, P06, P11, P13, P14, P20; `gaps` empty everywhere. There is **no `market.csv` in today's snapshot**, so base vs market uses `data/snapshots/2026-12-05/market.csv`.
- **Live PriceLabs reads on 6 Dec, one call per message, all read-only, all status 200:**
  - `get_user_logs` for listing, group and account (5-6 Dec)
  - `get_listing_date_overrides` 3064196 (P11)
  - `get_listing_prices` with `reason`: 3064196 8 Dec and 14 Dec; 3562176 21 Dec; 3064856 13 Dec; 3593001 13 Dec
  - `get_listing_data` (all 23 listings, just before 07:06:10Z)
  - `get_customizations`: 3090701 (occupancy, booking factor, last minute); 3064856 (occupancy, booking factor)
- **Live Smoobu reads (GET only):**
  - `/api/rates` for all 18 apartments, 6 Dec-4 Feb, at **07:06:10Z**, straight after the live `get_listing_data`.
  - `/api/reservations` 6 Dec-5 Feb (dates, channel, type, amounts and timestamps only), at 07:06:39Z.
  - Dumps: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl06/` (`rates.json`, `res_sel.json`).
- No write, sync or refresh tool was called.
- **Policy respected:** P02/P03/P06/P07 blocks are intentional; P14 is reported as numbers only; P13 is one flat; 15%/20% stay discounts and the Visibility Booster are not raised; P04 min 3 is not raised. Reyhan's edits that conflict with standing decisions are listed as **confirm or revert** for Corentin. P12 is shown both ways.

### First questions answered

**(a) Changes since 5 Dec 06:00Z: 2 listing entries, both Reyhan (web), 6 Dec 00:01:40Z. Group 0, account 0.**

| Time (Z) 6 Dec | Listing | Change |
|---|---|---|
| 00:01:40.656 | **P11 Camden 3064196** | DSO **8-16 Dec: min stay 3, no price** (`price_type` percent, `price` blank) |
| 00:01:40.676 | P11 Vrbo `_7fd3…` | Same DSO, copied from parent 3064196 |

- Live DSO list on 3064196 confirms it: **8-16 Dec now carry only `min_stay` 3, `updated_at` 6 Dec 00:01:40Z, with no price.** The save **wiped every price DSO on 8-16 Dec**:
  - **8 Dec +50% with min 1** is gone (now min 3).
  - **Darts 14-16 Dec -7%** is gone. There is no darts premium either: `policy.json` `listing_facts.P11.darts_override_24oct` says Corentin wants the +5% kept.
  - Still live on P11: 6-7 Dec -2% min 2; **17-18 Dec -5% min 2**; 19-22 and 26-27 Dec +1% min 4; 23 Dec -2% min 3; 24-25 Dec -2% min 2; 28 Dec-1 Jan -2% min 5/4; **2 Jan-28 Feb -8% min 3** (`updated_at` 20 Nov, unchanged).
- There is **no entry on P04, P05, P12, P13, P20, Scott Ellis or Eagle Wharf 13/19**, and no base, min, max or push entry on any listing.

**P11 3064196: both Reyhan and the engine. The cancellation came first.**
- **Smoobu:** the Booking.com stay 9-14 Dec (made 14 Nov; price £1,012.61, commission £182.27) is type "cancellation", **modifiedAt 6 Dec 01:01:45 (Smoobu time)**. PriceLabs had already counted it at the 00:05:05Z refresh (occupancy next 30 days 67% -> **47%**, pickup 14 -> 9; next 7 days **29% vs a 65% market**). So the Smoobu clock reads UTC+1 here (inference). Reyhan's save at 00:01:40Z lands within seconds of the cancellation. Whether a cancellation fee was kept is **NOT CHECKED**: Smoobu only shows the cancelled total.
- **8 Dec, £277 -> £201 (`reason`, refresh 00:05:05Z):** base 286, seasonality -10% (£256), demand -2% (£252), **Occupancy Based Adjustment -20% = £201**. There is no DSO price line (`dso_encoded` 1000 = min stay only). **The +50% was removed by Reyhan's save, not by the engine.** With the +50% kept, 8 Dec would be about £302 (estimate: £201 x 1.5).
- **Darts 14 Dec, £184 -> £167 (`reason`):** seasonality -9% (£262), **Demand Factor -20% (STR -19%)** (£209), **Occupancy Based Adjustment -20% = £167**. Neighbourhood occupancy on that date is 31%; PriceLabs marks it "Low Demand".
  - Removing the -7% DSO pushed the price up: price ÷ uncustomized went 0.906 -> 0.949.
  - The engine pulled it down harder: `uncustomized_price` 203 -> **176 (-13%)**.
  - **Net: the engine drives the drop.** 5 Dec's breakdown was not captured, so how the -13% splits between occupancy and demand is NOT KNOWN.
- **Open P11 nights now (Smoobu = PriceLabs):**
  - 8 Dec **£201**, min 3
  - Reopened 9-13 Dec **204/209/244/250/184 = £1,091**, min 3. The cancelled stay was £1,012.61.
  - Darts 14-18 Dec **167/171/174/176/213 = £901**, min 3/3/3/2/2. On 5 Dec: 184/185/189/207/246 = £1,011.
  - Darts 13-17 Dec average **£174.40**. `policy.json` 21 Oct records the target "average above £300/night".
  - 23-25 Dec 276/255/261 = **£792** (yesterday £785).
  - January 29 nights **£4,801** (-8% DSO; yesterday £4,774).

**P13 3064856: down because the Aggressive occupancy table moved one band deeper. The twin uses a different profile.**
- 13 Dec `reason`: market price **£257** (seasonality -2%, demand -3%). Then **Occupancy Based Adjustment -30%** (yesterday -25%), Booking Recency -6% and DSO +3% give **£174** (yesterday £188).
- **Live `get_customizations`: 3064856 profile is "Aggressive". Its 0-15-day band is -30% at 10% occupancy, -25% at 20% and -20% at 30-40%. Twin 3090701 is "Market Driven" (recommended).** Both have Booking Recency at default. This is why the twins split: the two Smoobu listings of one flat use different occupancy profiles. Yesterday's gap "why the bands differ" is now answered.
- Open 13-21 Dec: **3064856 £1,586** (174/168/164/166/171/180/192/184/187) vs **3090701 £1,934** (212/205/200/203/208/220/234/224/228). The gap is 18%; yesterday it was £1,790 vs £2,029.
- 9 Dec is £131 / £159, min 2, `unbookable` 1. It is still an orphan between the 7-9 Dec Smoobu block and the 10-13 Dec Airbnb stay.
- No base change: 270 on both (recommended 245 / 242). **a-p13-base-0312 is still not applied.**

**Eagle Wharf 19 3593001: down about 5.5% on 13-20 Dec. This is the engine's occupancy band, not an edit.**
- 13 Dec `reason`: base 295, seasonality -12% (£260), demand -3% (£252), **Occupancy Based Adjustment -20% = £201** (yesterday £213). The 5 Dec price fits about -15%, but that is an inference.
- There is no DSO on that date. Occupancy next 30 days is 27% -> **23%** against a 51% market. `uncustomized_price` is flat (205 -> 205).
- Open 13-20 Dec: 201/191/194/201/202/227/236/209 = **£1,661** (yesterday £1,756).

**(b) t-pl-push-1811 day 19: rule (b) FAILED on 6 Dec.** Rule (b) needs every Smoobu listing to push by 07:00Z **and** less than 24 h after its previous push. The morning part held: all 18 Smoobu listings were pushed by **06:53:37Z**. **The 24 h part failed on 11 of 18.** Sources: 5 Dec `raw/listing_data.json`; 6 Dec live `get_listing_data` just before 07:06:10Z (identical to the snapshot on every listing, except the P13 Vrbo copy).

| Listing | 5 Dec push (Z) | 6 Dec push (Z) | Gap |
|---|---|---|---|
| **P04 3562176** | 00:10:12 | 00:28:04 | **24 h 17 m 52 s** |
| **P12 2699998** | 00:10:06 | 00:27:50 | **24 h 17 m 44 s** |
| **EW13 3593000** | 00:10:48 | 00:28:02 | **24 h 17 m 14 s** |
| **P08 3318167** | 06:39:46 | 06:43:33 | **24 h 03 m 47 s** |
| **P14 3267077** | 06:17:46 | 06:21:32 | **24 h 03 m 46 s** |
| **P01 3320302** | 06:38:53 | 06:42:38 | **24 h 03 m 45 s** |
| **P10 3318177** | 06:39:02 | 06:42:43 | **24 h 03 m 41 s** |
| **P09 3318172** | 06:39:32 | 06:43:09 | **24 h 03 m 37 s** |
| **P07 3288427** | 06:38:41 | 06:42:16 | **24 h 03 m 35 s** |
| **EW19 3593001** | 06:51:34 | 06:53:37 | **24 h 02 m 03 s** |
| **P02 2999946** | 00:23:14 | 00:23:59 | **24 h 00 m 45 s** (blocked, policy) |
| P05, P20, P06, Scott Ellis, P13 x2 | 06:33:27-06:35:48 | 06:31:08-06:33:07 | 23 h 57 m |
| P11 3064196 | 06:35:34 | **00:05:06** (after Reyhan's 00:01:40Z save) | 17 h 29 m 32 s |
| P12 Vrbo `_386e…` | 00:12:03 | 00:31:28 | **24 h 19 m 25 s** |
| P11 Vrbo `_7fd3…` | 06:38:58 | 00:08:05 | 17 h 29 m 07 s |
| P13 Vrbo `_3d48…` | 10:58:17 (5 Dec) | 06:58:25 | 20 h 00 m 08 s |
| P03 Channex | 4 Dec 16:53:52 | 5 Dec 15:55:05 | 23 h 01 m 13 s |

- **Same-minute check:** Smoobu `/api/rates` at 07:06:10Z equals PriceLabs `price` on **all 505 open nights (6 Dec-4 Feb, 18 apartments): 0 nights differ by more than £2 and 0 min-stay differences.** The live `last_refreshed_at` equals the snapshot file on every listing, so the snapshot prices are the live prices.
- **Pattern (inference, for the support ticket):**
  - **The P12/P04/EW13 trio did not return to the morning run.** They moved to a nightly slot about 18 minutes later each night (00:10Z -> 00:28Z), next to P02 (00:23Z) and the P12 Vrbo copy (00:31Z). Their push triggers have no log entry.
  - The 06:3x-06:4x group drifted **+3 m 35 s to +3 m 47 s** (P01, P07-P10, P14).
  - So, without an extra push, **rule (b) cannot pass while the nightly run keeps starting a few minutes later each day.**
  - Only the last push is visible, so a push in between cannot be ruled out.
- **Count stays 0 of 3.**
- **Next deadlines:**
  - Today: P03 **15:55:05Z**
  - 7 Dec: P11 00:05:06Z, P11 Vrbo 00:08:05Z, P02 00:23:59Z, **P12 00:27:50Z, EW13 00:28:02Z, P04 00:28:04Z**, P12 Vrbo 00:31:28Z
  - Then 06:21:32Z (P14) to 06:58:25Z (P13 Vrbo).

**(c) The common 21 Dec drop is the engine's Occupancy Based Adjustment: 21 Dec entered the 0-15-day window today.** No log entry exists on any affected listing.
- **P04 3562176 21 Dec `reason` (refresh 00:28:02Z):** base 200, seasonality -2% (£197), Demand Factor (Conservative) 0%, **Occupancy Based Adjustment -15% (£168)**, then Reyhan's DSO -3% = **£163** (yesterday £201). Event: "Pre Christmas Season". Neighbourhood occupancy 26%.
- 6 Dec + 15 days = 21 Dec. The Aggressive tables (3064856, read live) cut deeper in the 0-15 band than in the 16-30 band at the same occupancy (e.g. 50%: -15% vs 0%). This fits the 20 Dec drop yesterday and the 18-19 Dec drop the day before. **The band crossing is an inference;** P04's own profile was not read.
- **Revenue at stake on 21 Dec (open nights):**
  - P04 201 -> **163**
  - P13 3064856 271 -> **187**
  - 3090701 301 -> **228**
  - EW13 227 -> **214**
  - P05 2105 -> **1,908** (+300% DSO, min 1)
- **No revenue effect (booked or blocked):**
  - Scott Ellis 469 -> 358 (Airbnb 21-26 Dec, made 22 Nov)
  - P20 312 -> 282
  - P06 397 -> 322
  - P11 251 -> 217
  - P02 163 -> 151
- **The 18-20 Dec drops still hold:**
  - Scott Ellis 18/19/20 Dec **365/406/349** (yesterday 363/403/353)
  - P13 3064856 180/192/184; 3090701 220/234/224
  - P04 20 Dec 162
  - EW13 18-20 Dec 241/251/222
  - P11 18 Dec **213** (was 246)
  - P20 18 Dec 335
- Mirror image: **5 Jan crossed into the 16-30 band and rose** (inference):
  - P04 139 -> 170
  - P05 359 -> 441
  - P20 216 -> 267
  - Scott Ellis 277 -> 330
  - 3090701 185 -> 228
  - 3064856 187 -> 219
  - P11 160 -> 191

**(d) Reyhan's open edits: nothing changed except P11.** No log entry since 5 Dec 00:10:24Z on P04, P05, P12, P13, P20 or Scott Ellis. Bases are unchanged in live `get_listing_data`.
- **P04 6-26 Dec -3% and 2-31 Jan -4%:** still live. The 21 Dec `reason` shows the -3% line.
  - New in Smoobu: **a "Blocked channel" block on 6 Dec, created 5 Dec 12:08.** Its reason is NOT KNOWN.
  - Open: 7-9 Dec 148/148/146 = **£442**; 13-15 Dec 151/149/149 = **£449**; 20-23 Dec 162/163/200/201 = **£726**; January 28 nights **£3,950**.
  - P04 occupancy next 30 days is 63% against a 29% market.
- **January/February -2%** on P05, P13, P20, Scott Ellis and P12: no log entry, so unchanged. This was not re-read live today.
- **P11 set:** changed tonight (section a). The 8 Dec +50% and darts -7% are gone. The darts nights now have no DSO price, so the policy +5% is not in place. 17-18 Dec -5% and January -8% remain.
- **P12 base 299** (recommended 281) and **P13 base 270** (recommended 245 / 242): unchanged.

---

### CRITICAL

**C1. P12 Mile End: still selling past the policy handback, with no Smoobu re-block.**
- Smoobu: the 14 Dec 2026-29 Jun 2029 "Blocked channel" is still **type "cancellation", modifiedAt 3 Dec 18:55:26**. No new block exists. Who removed it is NOT CHECKED: Smoobu does not show the user.
- PriceLabs: no P12 log entry; base 299; push on; last push 00:27:50Z (24 h 17 m 44 s).
- **On sale now (Smoobu = PriceLabs, 07:06Z):** 15-27 Dec, 13 nights, **£3,843** (263-328; min 3, and min 2 on 26-27 Dec). On 5 Dec: £3,879. Then 28 Dec-6 Jan is the Booking.com stay made 3 Dec (£2,003.07). January has 26 open nights, **£5,420**.
- Handback-aware: nothing left to sell. Continuing: 43 open nights to 4 Feb.
- **Check:** Corentin's decision on a-p12-handback-0412; Smoobu > 2699998 > Blocked dates; `policy.json` `handbacks.P12`.

**C2. t-pl-push-1811 day 19: rule (b) FAILED.**
- 11 of 18 Smoobu listings pushed more than 24 h after their previous push:
  - **P04, P12, EW13: 24 h 17-18 m**
  - P01, P07, P08, P09, P10, P14, EW19: 24 h 02-04 m
  - P02: +45 s
  - P12 Vrbo: 24 h 19 m
- The morning part held: all pushed by 06:53:37Z.
- Prices are clean: 0 of 505 open nights differ by more than £2 (Smoobu 07:06:10Z).
- **Count 0 of 3.**
- **Check:** PriceLabs > Listings > Last Sync on 2699998, 3562176 and 3593000 by **7 Dec 00:27:50-00:28:04Z**. Add to the support ticket: the nightly run drifts about +3.5 min/day, so a strict 24 h rule cannot pass without a manual Sync Now. The ticket status is NOT CHECKED.

### HIGH

**H1. P11 Camden: Reyhan's 6 Dec 00:01:40Z save removed the 8 Dec +50% and the darts DSO. Corentin: confirm or revert.**
- The darts nights now have no premium. That conflicts with `policy.json` `listing_facts.P11.darts_override_24oct` (+5%, "do not re-raise").
- The engine also cut deeply after the 9-14 Dec Booking.com cancellation: occupancy -20%; demand -20% on 14 Dec.
- Darts 14-18 Dec **£901** (yesterday £1,011). 13-17 Dec average **£174.40**, against the 21 Oct note of "above £300".
- 9-13 Dec reopened at **£1,091**, min 3. 8 Dec **£201**, min 3 (was £277, min 1).
- P11 occupancy next 7 days is **29% vs a 65% market**. Cutting the price may be the right call, but the darts premium was a standing decision.
- **Check:** PriceLabs 3064196 (and Vrbo `_7fd3…`) > DSO 8-16 Dec; Customizations > Occupancy profile.

**H2. P13 twins: 3064856 "Aggressive" vs 3090701 "Market Driven" (live `get_customizations`). One flat, two occupancy profiles, gap now 18%.**
- 13-21 Dec £1,586 vs £1,934.
- 13 Dec: 3064856 has occupancy **-30%** (was -25%) and recency -6%, giving £174. Same market price £257.
- Policy wants a slight gap only.
- **Check:** 3064856 > Customizations > Occupancy Based Adjustment (Aggressive table, 0-15 band -30% at 10%); align the profiles; a-p13-base-0312 (270 -> 250) still not applied; DSO 9 Dec (£131 / £159, min 2, unbookable).

**H3. Common 21 Dec drop (engine, Occupancy Based Adjustment in the 0-15-day band).**
- Open nights hit: P04 **£163** (-£38), P13 **£187 / £228** (-£84 / -£73), EW13 **£214** (-£13), P05 **£1,908** (-£197, +300% DSO).
- The 18-20 Dec drops hold (section c). Scott Ellis, P20, P06 and P11 21 Dec are booked or blocked.
- **Check:** Occupancy profile on 3562176, 3064856, 3593000, 3593001 and 3588993 before overriding; Scott Ellis pacing is 40% vs a 47% market next 30 days.

**H4. Reyhan's 5 Dec P04 cuts still live (confirm or revert, unchanged).**
- 6-26 Dec -3% (min 3) and 2-31 Jan -4%.
- P04 is 63% vs a 29% market. This goes against "cut PriceLabs discounts".
- EW13 24-25 / 27 Dec +5% (244/246/248); 26 Dec has no +5% (£240).
- **Check:** 3562176 > DSO; 3593000 > DSO 24-27 Dec.

### MEDIUM

**M1. Eagle Wharf 19:** 13-20 Dec **£1,661** (-£95). The cause is occupancy -20% (13 Dec `reason`); occupancy is 23% vs a 51% market.
- 27 Dec min 7, 28 Dec min 6; 25-26 Dec and 29 Dec-2 Jan min 4.
- a-eaglewharf-0212 is still not applied (no log). EW13 7 Dec (£180, min 3) is still unbookable.

**M2. P05 Abbey Rd:**
- 7-8 Dec 431/430 and 13-14 Dec 450/437, min 2.
- **21 Dec £1,908 and 29 Dec £2,490: +300% DSO, min 1.** These are one-night orphans between the Airbnb stays 15-21 / 22-29 Dec and 22-29 Dec / 30 Dec-4 Jan. Uncustomized they would be £656 / £972. Confirm intent.
- January 25 nights **£8,894**.

**M3. P14 (numbers only):** 60 of 60 open nights at **£565** (min = base; `kpi_pack` `bounds.at_min_share` 1.0). Occupancy next 30 days **0% vs a 45% market**. Recommended base 503 -> **523**. Push 06:21:32Z (24 h 03 m 46 s).

**M4. Scott Ellis NYE:**
- **29/30/31 Dec 680/653/653, min 4; 1 Jan 533, min 3.** The 29 Dec-1 Jan run is **£2,519** (yesterday £2,628).
- 2 Jan 501 min 3; 3 Jan 354 **min 4**.
- 29 Dec is 23 days out, so min 4 is above the 2-3-night policy.
- 26-29 Dec is Airbnb; the 30 Dec-4 Jan Booking.com stay was cancelled (modifiedAt 2 Dec).

**M5. Floor and ceiling (7 Dec-4 Feb, raw files).**
- 0 nights at min and 0 at max on every listing except P14.
- Lowest nights:
  - P04 £132 (min 90)
  - P13 £131 (110)
  - P11 £144 (120)
  - Eagle Wharf £175 / £166 (165)
  - P20 £190 (180)
  - P12 £197 (100)
- 180-night shares: NOT CHECKED (files end 4 Feb).

**M6. Base vs market** (`data/snapshots/2026-12-05/market.csv`; today's not in the snapshot; bases unchanged)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| Eagle Wharf 13 / 19 (1 BR) | 295 | 173 / 213 | +70.5% / +38.5% |
| P12 | 299 | 203 / 233 | +47.3% / +28.3% |
| P20 | 330 | 253 / 316 | +30.4% / +4.4% |
| P13 | 270 | 214 / 267 | +26.2% / +1.1% |
| Scott Ellis (3 BR) | 450 | 380 / 481 | +18.4% / -6.4% |
| P04 | 200 | 172 / 212 | +16.3% / -5.7% |
| P11 | 286 | 294 / 328 | -2.7% / -12.8% |
| P05 (4 BR) | 550 | 567 / 696 | -3.0% / -21.0% |
| P01 | 253 | 263 / 329 | -3.8% / -23.1% |
| P06 | 357 | 415 / 533 | -14.0% / -33.0% |

**M7. Min stay and orphans** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Cannot sell:** P13 9 Dec; EW13 7 Dec.
- **Above policy within 2 months:**
  - Eagle Wharf weekend 4; EW13 28 Dec min 6; EW19 27 Dec min 7 / 28 Dec min 6.
  - Scott Ellis 29-31 Dec and 3 Jan min 4.
  - EW19 29 Dec-2 Jan min 4.
- **Min-1 DSOs:** P05 21 / 29 Dec; P20 26 Dec (£611); P06 12 Dec (£510). P11 8 Dec is now min 3.
- `kpi_pack` `gaps` is empty for every ref. The gap-fill setting is UNKNOWN.

**M8. Listing hygiene** (live `get_listing_data`; `data/id_map.json` and `build/properties.py` last committed 22 Oct, likely out of date). Unchanged:
- 23 PriceLabs listings, all push on, none hidden.
- **Not in id_map:** 3593000, 3593001, 3588993.
- **Stale:** P02 Vrbo `_ca1c…` since 24 Feb.
- **Vrbo copies push separately:** P11 Vrbo copies its parent's DSOs (00:01:40Z).
- **Channex:** P03 is priced via Channex.
- **No PriceLabs listing:** P15-P19.
- **Pack vs PriceLabs:** P12 base 270 vs 299; P13 235 vs 270; P14 400 / 475 / 800 vs 565 / 565 / 2,000; maxima P05 780 vs 3,500, P04 450 vs 2,000, P11 400 vs 1,200.

**M9. DSOs that pin prices**
- Premiums:
  - P05 21 / 29 Dec +300%
  - P20 26 Dec +100%
  - P06 12 Dec +75%
  - P12 21-27 Dec +5%
  - P13 13-21 Dec +3% / +5%
  - Scott Ellis 28-31 Dec +5%
  - EW19 23-26 / 29-31 Dec +5%
  - EW13 24-25 / 27 Dec +5%
  - P11 19-22 / 26-27 Dec +1%
- Discounts: P04 (H4); P11 17-18 Dec -5%, 23-25 / 28 Dec-1 Jan -2%, Jan-Feb -8%; Jan-Feb -2% (P05, P13, P20, Scott Ellis, P12).
- Floors: P14 min = base £565; P20 min 180.

Data gaps:
1. Push history between observations cannot be seen (only the last push). The triggers of the 00:23-00:31Z pushes (P02, P04, P12, EW13, P12 Vrbo) have no log entry: NOT KNOWN.
2. The 5 Dec price breakdowns were not captured, so the split of P11's -13% engine move and EW19's earlier band are inferred. The occupancy profiles of P04, Scott Ellis and Eagle Wharf were not read today.
3. P11 cancellation fee or payout: NOT CHECKED (Smoobu shows only the cancelled total). The Smoobu clock offset (UTC+1) is an inference from the PriceLabs refresh order.
4. Who removed the P12 Smoobu block: NOT CHECKED. The reason for the new P04 6 Dec block: NOT KNOWN.
5. Today's `market.csv` is missing from the snapshot (`kpi_pack` `missing.market` "empty"); 5 Dec rows were used.
6. Anything after 4 Feb (180-night shares, P05 Valentine's): NOT CHECKED.
7. Reasons for Reyhan's 6 Dec P11 save: blank. Corentin's approval: NOT CHECKED.
