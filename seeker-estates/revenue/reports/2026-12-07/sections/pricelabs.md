## PriceLabs audit (D = 2026-12-07)

**Sources**
- Snapshot `data/snapshots/2026-12-07/`: `listings.csv`, `raw/listing_data.json`, 19 `raw/prices_*.json` (8 Dec-5 Feb), `reservations.csv`. Baseline: `data/snapshots/2026-12-06/` and `reports/2026-12-06/sections/pricelabs.md`.
- KPI pack `reports/2026-12-07/kpi_pack.json`: `sync_issues` empty on every ref; `market_percentiles` null on every ref (`missing.market` = "empty"); `bounds` only for P04, P05, P06, P11, P13, P14, P20; `gaps` empty everywhere. No `market.csv` in today's snapshot, so base vs market uses `data/snapshots/2026-12-06/market.csv` (bases unchanged).
- **Live PriceLabs reads on 7 Dec, one call per message, all read-only, all status 200:**
  - `get_user_logs` listing, group, account (6-7 Dec)
  - `get_listing_prices` with `reason`: 3593001 31 Dec; 3064856 22 Dec
  - `get_customizations` 3593001 (occupancy, booking factor, last minute)
  - `get_listing_data` (all 23 listings, about 07:05Z)
  - `get_listing_date_overrides`: 3562176 (P04), 3064196 (P11, to 5 Jan), 3166592 (P05, to 3 Jan), 3588993 (Scott Ellis, to 10 Jan)
- **Live Smoobu reads (GET only):** `/api/reservations` 7 Dec-5 Feb at 07:05:54Z (dates, channel, type, amounts, timestamps only); `/api/rates` 18 apartments 7 Dec-5 Feb at **07:06:30Z**. Dumps: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl07/` (`res_sel.json`, `rates.json`).
- No write, sync or refresh tool was called.
- **Policy respected:** P02/P03/P06/P07 blocks intentional; P14 numbers only; P13 one flat; 15%/20% stay discounts and the Visibility Booster not raised; P04 min 3 not raised. Reyhan's edits that conflict with standing decisions are **confirm or revert** for Corentin. P12 shown both ways.

### First questions answered

**(a) Changes since 6 Dec 06:00Z: none in PriceLabs.** `get_user_logs` 6-7 Dec returns only the 2 entries already reported yesterday (Reyhan, P11 3064196 + Vrbo copy, 6 Dec 00:01:40Z). Group 0, account 0. No base, min, max, DSO or push entry on any listing. Live `get_listing_data` shows the same base/min/max as 6 Dec on all 23 listings.

**Eagle Wharf 19 (3593001): the engine's Occupancy Based Adjustment (Aggressive profile), triggered by the new Airbnb stay 23-30 Dec. Not an override, not a profile change.**
- New Smoobu record: Airbnb 23-30 Dec (7 nights), £1,540.08, commission £238.71, created 6 Dec 11:25 (Smoobu time). PriceLabs ADR £168.58, booked_date 6 Dec. It is **not** NYE: 30 Dec-2 Jan is still open.
- 31 Dec `reason` (refresh 06:35:55Z): base 295, seasonality -14% (£253), Demand Factor +32% (STR +31%) = £333, **Occupancy Based Adjustment +0%**, DSO +5% = **£349** (`last_price` 281). Neighbourhood occupancy 60%, "High Demand".
- Live `get_customizations` 3593001: **"Aggressive"** occupancy profile; 16-30-day band is -20% at 10-20% occupancy, -15% at 30%, -10% at 40%, 0% at 50-70%.
- 6 Dec: £281 = £268 before the +5% DSO, about 20% under today's £333 market price. That fits a -20% band yesterday. **Inference:** 6 Dec's 31 Dec breakdown was not captured. Occupancy next 30 days went 23% -> **43%**.
- Supporting evidence: EW13 3593000, same building, same 1 BR, same base/min/max, has **no** move on its open nights 3-6 Jan (192/187/198/183 -> 194/187/196/194). So the market demand did not change. Only EW19's own occupancy did.
- No log entry and no DSO change. The +5% DSO on 23-26 and 29-31 Dec was already in place.
- Unbooked EW19 30 Dec-6 Jan: 279/281/253/239/171/166/176/183 = **£1,748 -> 348/349/315/298/216/208/219/214 = £2,167 (+£419, +24%)**. Min 4 on 30 Dec-2 Jan, 3 on 3-6 Jan. 7 Jan onward is unchanged (181-186).
- **EW13 3593000 is unaffected:** 23-28 Dec 232/243/245/238/252/301 (yesterday 233/244/246/240/248/300). 22 Dec 225 -> 208 is the common 0-15-day drop.

**Scott Ellis 10-12 Dec: blocked in Smoobu, not in PriceLabs.** The existing Smoobu "Blocked channel" record (created 20 Nov 18:21) was **modified 6 Dec 11:32:10 (Smoobu time)**. It was 20 Nov-10 Dec and is now **22 Nov-13 Dec**, so 10, 11 and 12 Dec are added. Smoobu does not show who made the change (NOT CHECKED). There is no PriceLabs log or DSO entry. That explains why occupancy rose 40% -> 47% with no change in the record count. The PriceLabs prices on those nights were 337/395/407 = **£1,139** on 6 Dec. The reason for the block is NOT KNOWN.

**Reyhan: no new edit** on P11, P04, P12 or P13 since 6 Dec 00:01:40Z (logs). Live DSO lists confirm P04 and P11 unchanged.

**(b) t-pl-push-1811 day 20: strict rule (b) FAILED on 7 Dec. The proposed redefinition PASSED.**

| Listing | 6 Dec push (Z) | 7 Dec push (Z) | Gap |
|---|---|---|---|
| **P11 3064196** | 00:05:06 | 00:27:39 | **24 h 22 m 33 s** |
| **EW13 3593000** | 00:28:02 | 00:38:07 | **24 h 10 m 05 s** |
| **P04 3562176** | 00:28:04 | 00:38:05 | **24 h 10 m 01 s** |
| **P12 2699998** | 00:27:50 | 00:37:47 | **24 h 09 m 57 s** |
| **P02 2999946** | 00:23:59 | 00:24:07 | **24 h 00 m 08 s** (blocked, policy) |
| P05, P06, P20, Scott Ellis, P13 x2 | 06:31:08-06:33:07 | 06:16:38-06:18:36 | 23 h 45 m |
| P01, P07, P08, P09, P10 | 06:42:16-06:43:33 | 06:27:06-06:28:20 | 23 h 44-45 m |
| EW19 3593001 | 06:53:37 | 06:35:56 | 23 h 42 m 19 s |
| P14 3267077 | 06:21:32 | 05:51:40 | 23 h 30 m 08 s |
| **P12 Vrbo `_386e…` (12038157)** | 00:31:28 | **none** (last 6 Dec 00:31:28; refresh 6 Dec 00:25:26) | **> 30 h 30 m at 07:05Z** |
| P11 Vrbo `_7fd3…` | 00:08:05 | 00:38:51 | 24 h 30 m 46 s |
| P13 Vrbo `_3d48…` | 06:58:25 (live 6 Dec) | 06:45:13 | 23 h 46 m 48 s |
| P03 Channex | 5 Dec 15:55:05 | 6 Dec 15:49:42 | 23 h 54 m 37 s |

- **Strict rule (b)** (by 07:00Z **and** under 24 h): the morning part held, with all 18 Smoobu listings pushed by **06:35:56Z**. **The 24 h part failed on 5 of 18:** P11, EW13, P04, P12 and P02. **Count stays 0 of 3.**
- **Proposed redefinition** (by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu): **passes on 7 Dec for all 18 Smoobu listings.**
  - Latest push 06:35:56Z.
  - Largest gap 24 h 22 m 33 s (P11).
  - Smoobu `/api/rates` at 07:06:30Z = PriceLabs price on **all 497 open nights (8 Dec-5 Feb): 0 differ by more than £2, 0 min-stay differences.** Live `last_refreshed_at` equals the snapshot on every listing.
  - It would also have passed on 6 Dec (max Smoobu gap 24 h 17 m 52 s; all by 06:53:37Z; 0 of 505 nights off). 5 Dec was not re-checked against the redefinition.
- **The P12 Vrbo copy 12038157 failed both definitions.** It is not a Smoobu listing, so it is outside rule (b). It is the only listing with push on that missed tonight's run. P12 is past the policy handback (13 Dec), so whether Vrbo should still be selling is part of C1.
- **Pattern (inference):** the 00:2x-00:3x group moved **+10 min** (P12/P04/EW13 00:28 -> 00:38Z; P11 00:05 -> 00:27Z). The morning group moved **-15 min** (06:3x -> 06:1x). So the drift is not one-way. Only the last push is visible.
- **Next deadlines (strict 24 h):**
  - 8 Dec 00:24:07Z (P02)
  - 00:27:39Z (P11)
  - 00:37:47-00:38:07Z (P12, P04, EW13)
  - Then 05:51:40Z (P14) to 06:35:56Z (EW19)

**(c) t-pl-1819dec-0412: 22 Dec dropped as forecast. The factor is the Occupancy Based Adjustment in the 0-15-day band (22 Dec = D+15).**
- **P13 3064856 22 Dec `reason` (refresh 06:18:35Z):** base 270, seasonality +1% (£273), Demand Factor (Conservative) 0% (£274), **Occupancy Based Adjustment -30% (£192)**, Booking Recency Factor (custom) -7% (£179), DSO -2% = **£175** (`last_price` 254). PriceLabs summary: "Occupancy Based Adjustment is pushing prices down (-30%)". No log entry on any affected listing.
- **But 22 Dec is booked on most listings,** so the drop has no revenue effect there:
  - P13 3064856 (Booking.com check-in 22-27 Dec, booked 16 Nov, ADR £140.13)
  - Twin 3090701 283 -> 215
  - P11 270 -> 199
  - Scott Ellis 449 -> 359
  - P06 394 -> 334
  - P20 321 -> 289
  - P05 632 -> 573
  - P02 164 -> 148
- **Open nights hit on 22 Dec:**
  - **P04 200 -> £162** (-£38)
  - EW13 225 -> **£208** (-£17)
  - EW19 200 -> **£195**
  - P12 301 -> **£280** (-£21; after the policy handback)
- **The 18-21 Dec drops hold** (6 -> 7 Dec):
  - Scott Ellis 18-20 Dec 365/406/349 -> **366/404/349**
  - P13 3064856 18-21 Dec 180/192/184/187 -> **179/192/183/185**
  - 3090701 220/234/224/228 -> **219/235/225/226**
  - P04 20-21 Dec 162/163 -> **161/163**
  - EW13 18-21 Dec 241/251/222/214 -> **243/252/228/212**
  - P11 18 Dec 213 -> **215**
  - P20 18 Dec 335 -> **338**
  - P12 18-21 Dec fell a further 5-6% (294/300/276/303 -> **279/284/261/285**), with no log entry. The cause was not read (`reason` not pulled for P12).
- Mirror image (inference): 6 Jan left the 16-30 band and rose. Examples: P05 353 -> 439, P04 136 -> 166, P13 185 -> 218, EW19 183 -> 214 (EW19 rises for both reasons).

**(d) Reyhan's open edits: all unchanged and still live.**
- **P04 3562176** (live DSO list):
  - **7-26 Dec -3% min 3** (updated 5 Dec 00:08:45Z)
  - **2-31 Jan -4% min 3** (updated 5 Dec 00:08:55Z)
  - 1-28 Feb -2% min 4 (updated 2 Dec 19:12:47Z)
  - 27 Dec -5% min 7; 28-31 Dec -5% min 5; 1 Jan -2% min 4 (all 20 Oct)
  - Open Dec nights: 8-9 Dec 147/145, 13-15 Dec 151/148/148, 20-23 Dec 161/163/162/201 = **£1,426**. January 28 open nights **£3,962**.
  - P04 occupancy next 30 days is **60% vs a 28% market**.
- **January-February -2%** on P05, P13, P20, Scott Ellis and P12: no log entry, so unchanged. Scott Ellis 4-10 Jan -2% (created 1 Dec 21:34:48Z) was confirmed live. P05 2-3 Jan is -5% and 30 Dec-1 Jan is -2%.
- **P11 set** (live, unchanged since 6 Dec 00:01:40Z):
  - 8-16 Dec min 3 only, with no price, so **no darts premium**. `policy.json` `listing_facts.P11.darts_override_24oct` says +5%.
  - 17-18 Dec -5% min 2
  - 19-22 and 26-27 Dec +1% min 4
  - 23 Dec -2% min 3; 24-25 Dec -2% min 2
  - 28 Dec-1 Jan -2% min 5/4
  - **2 Jan onward -8% min 3**
  - Darts 14-18 Dec **168/170/175/178/215 = £906**. 13-17 Dec average **£175.80**, against "average above £300" (policy 21 Oct). January 29 open nights **£4,810**.
- **P12 base 299** (recommended **281**) and **P13 base 270 on both listings** (recommended **250 / 250**; a-p13-base-0312 = 250): not changed. PriceLabs now matches the proposal.

---

### CRITICAL

**C1. P12 Mile End: still on sale past the policy handback (13 Dec), with no Smoobu re-block. The Vrbo copy is now 30 h+ unpushed.**
- Smoobu (07:05:54Z): the 14 Dec 2026-29 Jun 2029 "Blocked channel" is still **type "cancellation", modifiedAt 3 Dec 18:55:26**. No new block.
- The Booking.com stay 7-15 Dec (£1,662.23) was modified 6 Dec 17:34:50 with the same total. What changed is NOT KNOWN.
- PriceLabs: no log entry. Base 299, push on, last push 7 Dec 00:37:47Z.
- **On sale now (Smoobu = PriceLabs):**
  - 15-27 Dec, 13 nights, **£3,705** (250-326; min 3, and min 2 on 26-27 Dec). Yesterday £3,843.
  - 28 Dec-5 Jan is the Booking.com stay made 3 Dec (£2,003.07).
  - January has 26 open nights, **£5,419**.
- **Vrbo `_386e…` (12038157):** push on; last push **6 Dec 00:31:28Z**; refresh 6 Dec 00:25:26Z. Its Vrbo prices are a day old.
- **Check:** Corentin's decision on a-p12-handback-0412; Smoobu > 2699998 > Blocked dates; PriceLabs > `_386e…` > Last Sync / Sync Now status; `policy.json` `handbacks.P12`.

**C2. t-pl-push-1811 day 20: strict rule (b) FAILED (5 of 18 over 24 h). The redefinition PASSED.**
- Over 24 h:
  - P11 **24 h 22 m 33 s**
  - EW13 **24 h 10 m 05 s**
  - P04 **24 h 10 m 01 s**
  - P12 **24 h 09 m 57 s**
  - P02 24 h 00 m 08 s (blocked)
- All pushed by 06:35:56Z. 0 of 497 open nights differ by more than £2 (Smoobu 07:06:30Z). **Count 0 of 3 (strict).** Under the redefinition, 6 and 7 Dec both pass.
- **Check:** Corentin to decide whether to adopt the redefinition. Under strict (b), Last Sync on 2699998, 3064196, 3562176 and 3593000 must land by **8 Dec 00:27:39-00:38:07Z**. Support ticket status: NOT CHECKED.

### HIGH

**H1. P11 Camden: darts premium absent (Reyhan 6 Dec save, confirm or revert). New 9-12 Dec rebook. 8 Dec is now a 1-night orphan at min 3.**
- New Booking.com 9-12 Dec (made 7 Dec 01:51 Smoobu time): `reservations.csv` total **£502.80 (£167.60/n)**, commission £117.32 (23.3% of that total). Smoobu shows £651.80 for the same record. The difference is not explained here (channel agent).
- PriceLabs/Smoobu on those nights: 205/209/245 = **£659** (yesterday 204/209/244 = £657). £167.60 is 0.76x PriceLabs, or 0.66x an estimated Standard rate (x1.15 = £758). This is an estimate. The rate plan is NOT CHECKED.
- P11's PriceLabs refresh (00:27:38Z) ran **before** this booking, so the snapshot still shows 9-11 Dec open. Occupancy 43% may not include it (timing, inference).
- **8 Dec £201, min 3, available in Smoobu:** it sits between the 4-8 Dec stay and the new 9-12 Dec stay, so it **cannot sell** (orphan).
- 12-18 Dec is a 7-night open run: 249/188/168/170/175/178/215, min 3/3/3/3/3/2/2. It is not an orphan.
- **Check:** 3064196 (and Vrbo `_7fd3…`) > DSO 8 Dec (min 1 would make it sellable) and 8-16 Dec (no darts premium vs `listing_facts.P11.darts_override_24oct` +5%); Occupancy profile.

**H2. P04 22 Dec: £200 -> £162 on an open night (engine 0-15 band), on top of Reyhan's -3% (confirm or revert).**
- P04 is 60% vs a 28% market next 30 days, yet two layers of discount apply (engine + Reyhan DSO).
- Open December nights £1,426.
- **Check:** 3562176 > DSO 7-26 Dec (-3%) and 2-31 Jan (-4%); Customizations > Occupancy Based Adjustment (profile not read).

**H3. P13 twins: one flat, two occupancy profiles (3064856 "Aggressive", -30% in the 0-15 band; 3090701 "Market Driven", read 6 Dec).**
- 13-21 Dec open: **£1,579 vs £1,933** (gap 18%).
- 22 Dec `reason` shows "Booking Recency Factor (custom)" -7% on 3064856. Yesterday's note said Booking Recency was at default. Whether the setting changed is NOT CHECKED: there is no log entry, and 3064856's booking factor was not re-read today.
- 9 Dec is still an orphan: **£130 / £159, min 2, `unbookable` 1**.
- Base 270 vs recommended 250 on both listings (a-p13-base-0312).
- **Check:** 3064856 > Customizations > Occupancy and Booking Recency; DSO 9 Dec; base.

### MEDIUM

**M1. Eagle Wharf 19:** 30 Dec-6 Jan **£2,167** (+£419). The cause is the occupancy band lifted by the 23-30 Dec Airbnb stay (section a).
- 23-29 Dec PriceLabs at booking (6 Dec): 218/217/218/224/210/267/288 = **£1,642**. ADR £168.58 is 0.72x that, or 0.85x after the 15% weekly discount. This is an estimate; paid-vs-price belongs to the channel agent.
- Min 4 on 30 Dec-2 Jan (EW19); EW13 28 Dec min 6 (check-in impossible: the 29 Dec stay follows).
- a-eaglewharf-0212: no log entry, not applied.

**M2. Scott Ellis:**
- 10-12 Dec Smoobu block extension (section a). 13-20 Dec open 333/312/301/312/338/366/404/349.
- **NYE: 29/30/31 Dec 620/615/615, min 4** (DSO +5% min 4, updated 2 Dec 18:19:52Z). 1 Jan 508 min 3, 2 Jan 478 min 3, **3 Jan 340 min 4** (no DSO; listing default).
- 29 Dec-1 Jan = **£2,358** (yesterday £2,519).
- 29 Dec is 22 days out, so min 4 is above the 2-3-night policy. Offer day 16: no PriceLabs change seen.

**M3. P05 Abbey Rd: 21 Dec £1,918 and 29 Dec £2,507, +300% DSO, min 1** (live, updated 9 Nov 14:08:13Z / 14:08:30Z).
- These are one-night orphans between Airbnb stays 15-21 / 22-29 Dec and 22-29 Dec / 30 Dec-4 Jan. Uncustomized £659 / £967. Confirm intent.
- Airbnb 29 Jan-1 Feb extended to 2 Feb (modified 6 Dec 11:21:36 Smoobu time). The added night 1 Feb was **£343** in PriceLabs on 6 Dec. The reservation total rose £260.86 (`reservations.csv`).
- January 25 open nights **£9,451** (yesterday £8,894).

**M4. P14 (numbers only):**
- **60 of 60 open nights at £565** (min = base; `bounds.at_min_share` 1.0), 8 Dec-5 Feb **£33,900**.
- Occupancy next 30 days **0% vs a 44% market**. Recommended base **523**.
- Push 05:51:40Z (23 h 30 m). Weekend min 4.

**M5. Floor and ceiling (8 Dec-5 Feb, raw files):**
- 0 nights at min and 0 at max on every listing except P14.
- Lowest open nights:
  - P04 £131 (min 90)
  - P13 £130 (110)
  - P11 £144 (120)
  - EW13 / EW19 £175 / £176 (165)
  - P20 £189 (180)
  - P12 £197 (100)
- 180-night shares: NOT CHECKED (files end 5 Feb).

**M6. Base vs market** (`data/snapshots/2026-12-06/market.csv`; bases unchanged)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| Eagle Wharf 13 / 19 (1 BR; EW13 row) | 295 | 173 / 213 | +70.5% / +38.5% |
| P12 | 299 | 204 / 232 | +46.6% / +28.9% |
| P20 | 330 | 252 / 314 | +31.0% / +5.1% |
| P13 | 270 | 215 / 267 | +25.6% / +1.1% |
| Scott Ellis (3 BR) | 450 | 380 / 476 | +18.4% / -5.5% |
| P04 | 200 | 172 / 212 | +16.3% / -5.7% |
| P11 | 286 | 294 / 328 | -2.7% / -12.8% |
| P05 (4 BR) | 550 | 567 / 694 | -3.0% / -20.7% |
| P01 | 253 | 262 / 329 | -3.4% / -23.1% |
| P06 | 357 | 415 / 532 | -14.0% / -32.9% |
| P14 | 565 | UNKNOWN (no row in market.csv) | - |

**M7. Min stay and orphans** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Cannot sell:** **P11 8 Dec (£201, min 3)**; P13 9 Dec (£130/£159).
- **Above policy within 2 months:**
  - Scott Ellis 29-31 Dec, 3 Jan and January weekends (min 4)
  - EW19 30 Dec-2 Jan min 4
  - EW13 28 Dec min 6
  - Eagle Wharf weekends min 4
  - P04 / P20 1-5 Feb min 4
  - P05 2-5 Feb min 4
- **Min-1 DSOs:** P05 21 / 29 Dec.
- `kpi_pack` `gaps` is empty for every ref. The gap-fill setting is UNKNOWN.

**M8. Listing hygiene** (live `get_listing_data`; `data/id_map.json` and `build/properties.py` likely out of date). Unchanged except as noted:
- 23 PriceLabs listings, all push on, none hidden.
- **Not in id_map:** 3593000, 3593001, 3588993.
- **Stale with push on:**
  - P02 Vrbo `_ca1c…` since 24 Feb
  - **P12 Vrbo `_386e…` since 6 Dec 00:31:28Z (new)**
- **Vrbo copies push separately.**
- **Channex:** P03 is priced via Channex (pushed 6 Dec 15:49:42Z).
- **No PriceLabs listing:** P15-P19.
- **Pack vs PriceLabs:**
  - Bases: P12 270 vs 299; P13 235 vs 270
  - P14 400 / 475 / 800 vs 565 / 565 / 2,000
  - Maxima: P05 780 vs 3,500; P04 450 vs 2,000; P11 400 vs 1,200

**M9. DSOs that pin prices (live where read):**
- Premiums:
  - P05 21 / 29 Dec +300%; 7-8 and 13-14 Dec +5%
  - Scott Ellis 28-31 Dec +5%, 19 Dec +2%
  - EW19 23-26 / 29-31 Dec +5%
  - P11 19-22 / 26-27 Dec +1%
  - P20 26 Dec +100%, P06 12 Dec +75%, P12 21-27 Dec +5%, P13 13-21 Dec +3% / +5% (from 6 Dec, not re-read)
- Discounts:
  - P04 (H2)
  - P11 17-18 Dec -5%, 23-25 Dec and 28 Dec-1 Jan -2%, Jan -8%
  - P05 9-12, 22-28 Dec -3%, 15-19 Dec -2%, 2-3 Jan -5%
  - P13 3064856 22 Dec -2%
  - Jan-Feb -2% (P05, P13, P20, Scott Ellis, P12)
- Floors: P14 min = base £565; P20 min 180.

Data gaps:
1. Only the last push is visible. Whether any unseen push happened in between is NOT KNOWN. The trigger of the 00:2x-00:3x pushes has no log entry.
2. The 6 Dec 31 Dec breakdown for EW19 was not captured. The -20% band yesterday is inferred from £268 vs £333.
3. Who extended the Scott Ellis block (6 Dec 11:32:10) and why: NOT CHECKED (Smoobu shows no user). The same applies to the P12 7-15 Dec record modified 6 Dec 17:34:50.
4. P11 9-12 Dec: the Booking.com rate plan and the £502.80 vs £651.80 difference are NOT CHECKED (channel agent).
5. Today's `market.csv` is missing (`kpi_pack` `missing.market` "empty"). 6 Dec rows were used; P14 and EW19 have no row.
6. After 5 Feb (180-night shares): NOT CHECKED. The occupancy profiles of P04, P12, EW13 and Scott Ellis were not read today, nor the 3064856 Booking Recency setting.
7. The P12 18-21 Dec further -5% has no `reason` pulled.
