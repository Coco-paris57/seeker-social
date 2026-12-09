## PriceLabs audit (D = 2026-12-09)

**Sources**
- Snapshot `data/snapshots/2026-12-09/`: `raw/listing_data.json` and 19 `raw/prices_*.json` (10 Dec-7 Feb), `reservations.csv`, `market.csv` (9 Dec rows). Baseline: `data/snapshots/2026-12-08/raw/` and `reports/2026-12-08/sections/pricelabs.md`.
- KPI pack `reports/2026-12-09/kpi_pack.json`: `sync_issues` is empty on every ref.
- **Live PriceLabs reads on 9 Dec, all read-only, status 200, each sent on its own (one call per message):**
  - `get_listing_data` (23 listings, about 07:06Z)
  - `get_user_logs` for listing, then group, then account (8-9 Dec)
  - `get_listing_prices` with `reason`: 3288517 on 13 Dec and 6 Jan; 3064856 on 15 Dec and 3 Jan; 3593000 on 24 Dec; 3064196 on 24-25 Dec and 15 Dec; 3588993 on 15 Dec
  - `get_listing_date_overrides`: 3288517, 3562176, 3064196, 2699998, 3588993, 3593000, 3593001, 3166592
- **Live Smoobu reads (GET only):** `/api/rates` for 18 apartments, 9 Dec-7 Feb, at **07:05:30Z**. `/api/reservations` at 07:05:31Z (dates, channel, type, amounts and timestamps only; no guest fields, no ids). Dumps: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl09/`.
- No write, sync or refresh tool was called.
- **Policy respected:** the P02/P03/P06/P07 blocks are intentional; P14 is numbers only; P13 is one flat; the 15%/20% stay discounts and the Visibility Booster are not raised. Reyhan's edits that conflict with standing decisions or with "cut PriceLabs discounts" are marked **confirm or revert**.

### First questions answered

**(a) What happened on 8 Dec around 17:1xZ: Reyhan saved DSOs. There was no Sync Now and no settings change. The 00:20-00:23Z pushes today were also triggered by Reyhan's saves, not by the nightly job.**

`get_user_logs` from 8 Dec: listing = 24 entries, all by Reyhan, all add or remove DSO. Group = 0. Account = 0. No `push_price` entry.

- **Batch 1, 8 Dec 17:12:55-17:17:45Z:**
  - P06: removed the 12 Dec +75% DSO and the 13 Dec -2% DSO; added +15% on 12 Dec-3 Jan; set min stays on 27 Dec-3 Jan
  - **P05: 10-11 Jan min 2 at 17:15:31Z**
  - P04: 8-9 Dec and 13-15 Dec min 2 at 17:16:33Z and 17:16:39Z
  - EW19: 3-31 Jan -2% at 17:17:45Z
- **Batch 2, 9 Dec 00:19:55-00:23:18Z:** P12 and P11 (with their Vrbo copies), P06, P04, Scott Ellis, EW13, EW19.

**Each push came 33-38 s after a save:**

| Listing | Save (Z) | Push (Z) |
|---|---|---|
| P05 | 8 Dec 17:15:31 | **8 Dec 17:16:06** |
| P12 | 00:19:55 | 00:20:33 |
| P11 | 00:20:15 | 00:20:55 |
| P06 | 00:21:28 | 00:22:05 |
| P04 | 00:21:59 | 00:22:35 |
| Scott Ellis | 00:22:21 | 00:22:56 |
| EW13 | 00:22:55 | 00:23:31 |
| EW19 | 00:23:18 | 00:23:51 |
| P12 Vrbo / P11 Vrbo | 00:19:55 / 00:20:15 | 00:27:11 / 00:34:43 |

- **P20 3547481:** pushed **8 Dec 17:16:41Z** (refreshed 17:16:39Z). There is no P20 log entry. The nearest event is Reyhan's P04 save at 17:16:39.96Z. The P20 Airbnb stay of 31 Jan-7 Feb was created at 14:17 and modified at 14:19:40 (Smoobu), so it is not the trigger. **Cause UNKNOWN.**
- **Why P05 and P20 got no overnight push:**
  - Last night's nightly runs pushed only these listings, none of them edited:
    - P02 00:09:21
    - P14 05:32:19
    - P01 and P07-P10 06:11:44-06:13:08
    - P13 twins 06:53:54
  - P05 and P20, both pushed on 8 Dec after 17:16Z, were skipped.
  - Inference, not proven: the nightly job skips listings refreshed in the last several hours, or schedules them about 24 h after the last push (that would be about 17:16Z today). PriceLabs documents neither; NOT CHECKED (support).
  - **Effect:** P05 and P20 prices for 9 Dec onwards were computed on 8 Dec at 17:16Z. The overnight window roll (24 Dec into the 0-15-day band, 8 Jan into the 30-day band) has not run on them. Both are booked on 24 Dec. P20 8 Jan-6 Feb is already +6%: P20 occupancy next 60 days went from 33% to 43% after the 31 Jan Airbnb stay (inference).

**t-pl-push-1811 day 22**

| Listing | 8 Dec push (Z) | 9 Dec push (Z) | Gap |
|---|---|---|---|
| P01 3320302 / P07 / P08 / P09 / P10 | 06:01:15-06:02:23 | 06:11:44-06:13:08 | **24 h 10 m 29 s-24 h 10 m 45 s** |
| P14 3267077 | 05:26:08 | 05:32:19 | **24 h 06 m 11 s** |
| P13 3090701 / 3064856 | 06:48:34 / 06:48:36 | 06:53:54 | **24 h 05 m 20 s / 24 h 05 m 18 s** |
| P02 2999946 | 00:08:58 | 00:09:21 | **24 h 00 m 23 s** |
| P12, P11, P06, P04, Scott Ellis, EW13, EW19 | 06:48:23-06:49:44 | 00:20:33-00:23:51 (save-triggered) | 17 h 32 m-17 h 34 m |
| **P05 3166592** | 06:48:49 | **none** (last 8 Dec 17:16:06) | 10 h 27 m 17 s, then 13 h 50 m at 07:06Z |
| **P20 3547481** | 05:51:05 | **none** (last 8 Dec 17:16:41) | 11 h 25 m 36 s, then 13 h 49 m at 07:06Z |

- **Strict rule (b)** (a push this morning by 07:00Z **and** a gap under 24 h): **FAIL.**
  - 9 of 18 Smoobu listings have a gap over 24 h (by 23 s to 10 m 45 s): P01, P07, P08, P09, P10, P14, both P13 twins and P02.
  - P05 and P20 had **no push this morning**. Their last push is under 24 h old only because of the daytime save.
  - **Count stays 0 of 3.**
- **Proposed redefinition** (last push by 07:00Z with a gap under 24 h 30 m, and PriceLabs = Smoobu): **PASS on all 18 Smoobu listings.**
  - The longest gap is 24 h 10 m 45 s (P08).
  - P05 and P20 were 13 h 43-44 m old at 07:00Z.
  - The Vrbo copies fail it (see M5).
- **Same-minute comparison:**
  - Smoobu `/api/rates` read at 07:05:30Z. Live `get_listing_data` at about 07:06Z shows `last_refreshed_at` and `last_date_pushed` identical to the snapshot on every listing.
  - Result: **0 of 497 open nights (9 Dec-7 Feb) differ by more than £2, and there are 0 min-stay differences.** This includes P05 and P20.
- **Gap in the redefinition:** it passes P05 and P20 even though their prices were not recomputed for today. Suggest adding "refreshed since 00:00Z" to the rule.
- **Strict 24 h deadlines today:**
  - P05 17:16:06Z, P20 17:16:41Z
  - P12, P11, P06, P04, Scott Ellis, EW13, EW19 at 00:20-00:23Z on 10 Dec

**(b) Every change since 8 Dec 06:00Z** (logs, live DSO lists, 8 -> 9 Dec raw diff)

*Reyhan, 8 Dec 17:12-17:17Z and 9 Dec 00:19-00:23Z*

| Listing | Edit (live DSO confirmed) | Price effect (8 -> 9 Dec) | Status |
|---|---|---|---|
| **P06 3288517** | Removed 12 Dec +75% min 1 and 13 Dec -2% min 3. Added **+15% on 12-13 Dec, 17-24 Dec, 26 Dec-3 Jan**. 14-16 Dec +15% min 2. 25 Dec **+20%** min 2. 26 Dec +15% min 2. Mins on booked nights 27 Dec-3 Jan: 7/6/5/4/4/3/3/3 | Open 12-16 and 24-26 Dec: 12 Dec 532->**428**; 13-16 Dec 331/310/316/308 -> **380/352/362/355**; 24-26 Dec 424/431/455 -> **414/485/490** | Premiums, so in line with "cut PriceLabs discounts". The +15% was saved at 17:13:09Z. The Smoobu block was shortened at 18:12:18Z. Both stays were made at 21:58Z and 22:13Z |
| P04 3562176 | **8-9 Dec and 13-15 Dec: -5% removed, min 2.** 20-23 Dec: -5% removed, min 3 (9 Dec 00:21:59Z). Booked nights keep -5% | 13-15 Dec 146/143/143 -> **153/151/150** (min 3->2); 20-23 Dec 155/156/155/157 -> **163/164/163/165** | The price change is in line with direction. **Min 2 on 13-15 Dec (and 9 Dec) conflicts with `listing_facts.P04.min_stay_rule` (never under 3): confirm or revert** |
| P05 3166592 | 10-11 Jan: -2% removed, min 2 | 406/399 -> **414/408** (min 3->2) | 4-11 Jan is open up to the 12 Jan Airbnb check-in. Within policy |
| EW19 3593001 | **3-31 Jan -2% (new)**; 31 Dec +5% -> **+15%** min 4 | 3-7 Jan 194/186/195/192/191 -> **190/181/190/189/186**; 31 Dec 316->**356** | **Confirm or revert** the new January discount. The NYE premium is fine |
| EW13 3593000 | 25 Dec +10% -> **+15%** min 3 | 259->**268** | OK |
| P12 2699998 (+Vrbo) | 25 Dec +2% -> **+9%** min 3 | 288->**310** | **Confirm or revert:** P12 is past `handbacks.P12` (last night 13 Dec) |
| P11 3064196 (+Vrbo) | 25 Dec +2% -> **+9%** min 2 | 270->**285** | OK |
| Scott Ellis 3588993 | 31 Dec +5% -> **+10%** min 4 | 603->**612** (29-30 Dec fell from the engine: 630/602 -> 622/583) | OK. Min 4 at 22 days out: see M4 |

*Engine moves (no log entry):*
- **P06 (block released, not an edit):**
  - The Smoobu "Blocked channel" record now runs **4 Jan 2027-31 Dec 2027** (modifiedAt 8 Dec 18:12:18). 12 Dec-3 Jan is now live stock.
  - 13 Dec `reason`: base 357, Seasonality +1% (£359), Demand -3% (£348), **Occupancy Based Adjustment -5%** (£330), **DSO +15%** = **£380**. Min 4 ("Weekend, Last Minute").
  - 6 Jan (still blocked) `reason`: Seasonality -25% (£268), Demand -2% (£264), **Occupancy Based Adjustment +5%** = **£277** (was 293).
  - The 5-8 Jan falls (-5% to -13%) fit Occupancy Based Adjustment easing as occupancy next 30 days fell from 97% to 73% (blocked nights released). The previous band was not captured (inference).
  - The open-night rise is the +15% DSO net of the engine.
- **P13 3064856, 13-21 Dec +6-7%:**
  - 15 Dec `reason`: Seasonality -1% (£268), Demand -9% (£244), **Occupancy Based Adjustment -20%** (£195), Booking Recency -7% (£181), DSO +3% = **£186**.
  - Yesterday's breakdown was identical except Occupancy Based Adjustment **-25%** (£175). The 0-15-day band eased from -25% to -20% (both breakdowns captured).
  - The 10-12 Dec and 22-23 Dec moves are on blocked or booked nights.
- **P13 3064856, 3-7 Jan -6% to -13%:**
  - 3 Jan `reason`: Seasonality -12%, Demand -6% (£221), **Occupancy Based Adjustment -15%** (£188), Booking Recency -7% (£174), DSO -2% = **£171** (was 182).
  - 182 x 0.85/0.90 = 171.9, so the 16-30-day band went from -10% to -15% (inference). 7 Jan 195->170 entered that band.
  - 24 Dec-2 Jan (-7%) are booked or blocked: no revenue effect.
  - Twin 3090701: 3-7 Jan -1% to -2%; 8 Jan 180->210.
- **P11 14-18 Dec +5-6%:**
  - 15 Dec `reason`: Seasonality -9%, Demand -20% (£209), **Occupancy Based Adjustment -10%** = **£188**. Yesterday it was -15% (£179).
  - The band eased after 12-13 Dec was booked (occupancy next 30 days 50% -> 57%).
  - 12-13 Dec is now booked (the 9-14 Dec Booking.com stay). 21-22 Dec (+14% / +18%) are booked nights.
- **EW13 15-24 Dec -3% to -12%:**
  - 24 Dec `reason`: Seasonality -13% (£258), **Occupancy Based Adjustment -20%** (£205), DSO +10% = **£226**.
  - 15-23 Dec fell 3-8% (no breakdown pulled). That fits a deeper 0-15-day band (inference). Occupancy next 30 days went from 40% to 37%.
  - 10-14 Dec are booked.
- **Scott Ellis 13-20 Dec +4-6%:**
  - 15 Dec `reason`: Seasonality -1%, Demand -15% (£378), **Occupancy Based Adjustment -16%** = **£318** (was 300; about -21% implied yesterday, not captured).
  - 21-23 Dec (+5%, +17%, +6%) and 24 Dec (429->402) are booked nights.
- **P07 and P09 moves** (for example P07 15 Dec 204->172, P09 29 Dec +10%) and the P01 and P02 moves are all on blocked nights (policy). No revenue effect.
- **8 Jan rose at the 30-day boundary:**
  - P04 134->159
  - P11 174->203
  - P12 214->227
  - twin 180->210
  - EW13 182->193
  - Scott Ellis 280->296
  - EW19 186->191
  - P13 3064856 184->184
- **Account and group logs:** none.

**(c) t-pl-1819dec-0412: 24 Dec dropped as forecast.**
- **Factor named on P11 24 Dec:**
  - Seasonality -7% (£265), Demand -4% (£254)
  - **Occupancy Based Adjustment -10%** (£229)
  - DSO +2% = **£233** (`last_price` 262)
  - The same listing's 25 Dec (still in the 16-30-day band) shows Occupancy Based Adjustment **+0%**. So the drop is the 0-15-day band step.
  - EW13 24 Dec confirms the same mechanism: Occupancy Based Adjustment -20%, DSO +10% = £226 (was 256).
- **Revenue effect:** only on open nights:
  - P11 262->**233**
  - EW13 256->**226**
  - P12 291->**276** (after the handback)
  - P06 424->**414** (newly open)
  - On P13 x2, P04, Scott Ellis, EW19, P05 and P20, 24 Dec is booked or blocked. On P02 it is blocked.
  - Yesterday's estimate for P11 (about £220) was low by £13. EW13 (about £242) and P12 (about £273) were close.
- **Forecast for 25 Dec**, which enters the 0-15-day band tomorrow (**estimates**):
  - **P11 £285 -> about £257** (262 x 0.90 x 1.09; the +9% DSO stays)
  - **EW13 £268 -> about £238** (assumes the 16-30-day band is -10% today; not pulled)
  - **P12 £310 -> about £294** (24 Dec step -5%)
  - **P06 £485:** NOT ESTIMATED (its 25 Dec band is not pulled)
  - On P13 x2, P04, P05, Scott Ellis, EW19 and P20, 25 Dec is booked.
  - **9 Jan rises tomorrow** at the 30-day boundary.

**(d) Reyhan's open edits and the named items**
- **P04:**
  - The December -5% now applies only to booked nights (10-12, 16-19 and 24-26 Dec). Open nights have no price DSO.
  - Mins: **9 Dec and 13-15 Dec min 2** (against policy); 27 Dec -5% min 7; 28-31 Dec -5% min 5; 1 Jan -2% min 4; 2-31 Jan -2% min 3.
  - **Confirm or revert** the min 2 and the January -2%.
- **P11 set (live):**
  - 9-16 Dec min 3 only (no darts premium vs `listing_facts.P11.darts_override_24oct` +5%)
  - 17-18 Dec min 2
  - 19-22 and 26-27 Dec +1% min 4
  - 23 Dec +2% min 3
  - 24 Dec +2% min 2
  - **25 Dec +9% min 2 (new)**
  - 28 Dec-1 Jan -2% min 5/4
  - **2 Jan onward -5% min 3** (confirm or revert)
- **P12 (live):**
  - 21-24 Dec **+2%** min 3
  - **25 Dec +9% (new)**
  - 26-27 Dec +5% min 2
  - January-February -2%
  - Base **299 = recommended 299** (was 281 yesterday), so the base question is closed. The handback question is open (C2).
- **Scott Ellis:** **4 Jan-28 Feb -4%** (live through 10 Jan; confirm or revert).
- **EW13:**
  - 24 and 26 Dec +10% min 3
  - 25 Dec +15%
  - 27 Dec +5% min 2
  - **3-31 Jan -2%** (confirm or revert)
- **P13 base 270 on both listings** vs recommended **250 / 250** (live `get_listing_data`, unchanged; a-p13-base-0312).
- **P05 21 / 29 Dec +300% min 1:**
  - Live, unchanged (updated 9 Nov 14:08:13Z / 14:08:30Z).
  - Now **£1,995 / £2,429** (refresh 8 Dec 17:16Z). Smoobu matches.
  - These are 1-night orphans between Airbnb stays. Confirm intent.
- **P14 (numbers only):**
  - 60 of 60 open nights at **£565** (min = base), 10 Dec-7 Feb **£33,900**
  - Occupancy next 30 days **0% vs a 43% market**
  - Recommended base 523
  - Push 05:32:19Z (24 h 06 m 11 s)
- **Scott Ellis NYE:**
  - 29/30/31 Dec **622/583/612, min 4** (29-30 Dec +5% min 4; 31 Dec now +10% min 4, Reyhan 9 Dec 00:22:21Z)
  - 1-2 Jan 479/445 min 3; 3 Jan 314 min 4
  - 29 Dec-1 Jan = **£2,296** (yesterday £2,321)
  - Min 4 at 20-22 days out is above the 2-3-night policy.

---

### CRITICAL

**C1. t-pl-push-1811 day 22: strict rule (b) FAILED. 9 of 18 listings had a gap over 24 h (24 h 00 m 23 s-24 h 10 m 45 s), and P05 and P20 got no morning push. The redefinition PASSES on 18 of 18. Prices: 0 of 497 open nights differ.**
- P05 3166592 was last pushed 8 Dec 17:16:06Z, triggered by Reyhan's save at 17:15:31Z. P20 3547481 was last pushed 8 Dec 17:16:41Z, with no log entry.
- Neither was in last night's run. Their 9 Dec prices were computed on 8 Dec.
- The 7 listings Reyhan saved at 00:19-00:23Z were pushed by the saves, not by a nightly run.
- **Check:**
  - PriceLabs support: does a daytime save or push remove a listing from the next nightly run?
  - Watch P05 and P20 for a push by 17:16Z today.
  - Corentin: adopt the redefinition with "refreshed since 00:00Z" added.

**C2. P12 Mile End: still on sale after the policy handback (13 Dec). Reyhan raised 25 Dec to +9% at 9 Dec 00:19:55Z.**
- On sale: 15-27 Dec, 13 nights: 252/250/262/278/283/262/273/268/276/276/310/313/318 = **£3,621** (yesterday £3,611). Open through 7 Feb: 46 nights, **£10,605**.
- PriceLabs DSOs on 21-27 Dec (+2%/+9%/+5%).
- **Check:** Corentin's decision on a-p12-handback-0412; Smoobu > 2699998 > Blocked dates; `policy.json` `handbacks.P12`. Smoobu block status not re-read today: NOT CHECKED.

### HIGH

**H1. P06 Marylebone: the intentional block was shortened. 12 Dec-3 Jan is now live and gained two stays.**
- Smoobu block now 4 Jan-31 Dec 2027 (modifiedAt 8 Dec 18:12:18).
- `policy.json` `intentional_blocks` lists P06 with no end date. The policy does not record a reopening on 13 Dec.
- Open now: 12-16 Dec **428/380/352/362/355 (£1,877)**; 24-26 Dec **414/485/490 (£1,389)**.
- Booked:
  - Booking.com 17-24 Dec, £1,773.60 room. Today's PriceLabs 17-23 Dec = £2,761; the 8 Dec snapshot, when blocked = £2,417.
  - Airbnb 27 Dec-4 Jan, £2,085.00 room. Today's PriceLabs 27 Dec-3 Jan = £4,181; 8 Dec = £3,839.
  - Paid-vs-price is for the channel agent. Which Smoobu rate guests saw at 21:58Z and 22:13Z is NOT VERIFIABLE (P06's 8 Dec push after the 17:13Z save is not visible).
- **Check:** Corentin to confirm that the P06 policy block now starts 4 Jan 2027, so 12 Dec-3 Jan is inventory.

**H2. P04: min 2 on 13-15 Dec and 9 Dec (Reyhan, 8 Dec 17:16:33-39Z) against `listing_facts.P04.min_stay_rule` ("never open for less than 3").**
- 13-15 Dec is a 3-night gap (Airbnb 10-13 and 16-20 Dec) at **153/151/150 (£454)**. Min 3 would already sell it. Min 2 risks a 1-night orphan.
- The -5% was removed on open December nights (20-23 Dec 163/164/163/165, £655).
- **Check:** 3562176 > DSO 9 Dec and 13-15 Dec min_stay. Corentin: confirm or revert.

**H3. New or remaining PriceLabs discounts against "cut PriceLabs discounts":**
- **EW19 3-31 Jan -2% (new, 8 Dec 17:17:45Z)**
- EW13 3-31 Jan -2%
- Scott Ellis 4 Jan-28 Feb -4%
- P11 2 Jan onward -5%
- P04 2-31 Jan -2%
- **Check:** the DSO lists for 3593001, 3593000, 3588993, 3064196 and 3562176. Confirm or revert.

**H4. Aggressive Occupancy Based Adjustment on P13 3064856 still swings the twins.**
- 13-21 Dec at Occupancy Based Adjustment -20%: 197/191/186/188/194/206/219/206/214 (£1,801) vs twin 3090701 213/206/201/202/210/222/237/222/231 **£1,944** (gap 7.9%; yesterday 12.8%, £1,696 vs £1,946).
- 3-7 Jan at -15%: 171/172/172/171/170 vs twin 210/212/212/211/210.
- **Check:** 3064856 > Customizations > Occupancy Based Adjustment profile.

### MEDIUM

**M1. P05:**
- 21 Dec £1,995 and 29 Dec £2,429 (+300% DSO, min 1): confirm intent.
- 13-14 Dec is a 2-night gap at min 2, £421/£422.
- 10-11 Jan is now min 2.

**M2. Scott Ellis:**
- NYE 29-31 Dec 622/583/612 at min 4.
- 13-20 Dec open: 349/331/318/328/359/381/428/367 (£2,861).

**M3. P14 (numbers only):** 60 of 60 open nights at £565, **£33,900**, 0% booked vs a 43% market.

**M4. Min stay and orphans** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- 1-night DSO nights: P05 21 / 29 Dec (min 1); **P20 26 Dec £580 min 1** (+100% DSO).
- 3-night gaps: P11 23-25 Dec (238->245 / 233 / 285, min 3/2/2); P06 24-26 Dec (min 3/2/2); P04 13-15 Dec (min 2, H2).
- Above policy within 2 months (open nights):
  - Scott Ellis 29-31 Dec and 3, 8-10 Jan (min 4)
  - EW19 30 Dec-2 Jan (min 4)
  - EW13 28 Dec (**min 6**)
  - EW13 / EW19 18-19 Dec and Thursday-Friday nights in January (min 4)
  - P06 12-13 Dec (min 4, engine "Weekend, Last Minute")
- Gap-fill setting: UNKNOWN (not read).

**M5. Listing hygiene** (live `get_listing_data`; `data/id_map.json` and `build/properties.py` are probably out of date). Unchanged except the push times:
- 23 PriceLabs listings, all push on, none hidden.
- Not in id_map: 3593000, 3593001, 3588993.
- **Vrbo copies:**
  - P13 `_3d48…` pushed **8 Dec 10:48:48Z**, with no log entry. That was 24 h 49 m after 7 Dec 09:59:48Z. It passes 24 h at 10:48:48Z today.
  - P11 `_7fd3…` and P12 `_386e…` pushed only after Reyhan's from-parent saves: 9 Dec 00:34:43Z / 00:27:11Z, gaps **38 h 43 m / 38 h 38 m**.
  - Inference: the Vrbo copies are not in the nightly run.
  - P02 Vrbo `_ca1c…` last pushed 24 Feb.
- Channex P03 last pushed 8 Dec 17:57:44Z (gap 25 h 02 m; intentional block).
- No PriceLabs listing for P15-P19.
- **Check:** whether Vrbo copies should push on their own.

**M6. Floor and ceiling (10 Dec-7 Feb, raw; 180-night shares NOT CHECKED):**
- 0 nights at min and 0 at max on every listing except P14 (60 of 60 at min).
- Lowest open nights:
  - P04 £135 (min 90)
  - P11 £150 (120)
  - P13 £170 / £168 (110)
  - EW13 / EW19 £172 (165)
  - P12 £197 (100)
  - P20 £202 (180)

**M7. Base vs market** (`data/snapshots/2026-12-09/market.csv`, 9 Dec rows; bases unchanged)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| EW13 / EW19 (1 BR) | 295 | 172 / 210 | +71.5% / +40.5% |
| P12 | 299 | 204 / 242 | +46.6% / +23.6% |
| P20 | 330 | 252 / 313 | +31.0% / +5.4% |
| P13 | 270 | 214 / 267 | +26.2% / +1.1% |
| Scott Ellis (3 BR) | 450 | 373 / 473 | +20.6% / -4.9% |
| P04 | 200 | 170 / 210 | +17.6% / -4.8% |
| P11 | 286 | 294 / 325 | -2.7% / -12.0% |
| P05 (4 BR) | 550 | 565 / 697 | -2.7% / -21.1% |
| P01 | 253 | 262 / 327 | -3.4% / -22.6% |
| P06 | 357 | 414 / 523 | -13.8% / -31.7% |
| P14 | 565 | UNKNOWN (no row in market.csv) | - |

**M8. DSOs that pin prices (live where read):**
- Premiums:
  - P05 21 / 29 Dec +300%
  - P06 +15% on 12 Dec-3 Jan (25 Dec +20%)
  - P20 26 Dec +100% (from 8 Dec; not re-read)
  - Scott Ellis 19 Dec +2%, 28-30 Dec +5%, 31 Dec +10%
  - EW19 23-26 and 29-30 Dec +5%, 31 Dec +15%
  - EW13 24 and 26 Dec +10%, 25 Dec +15%, 27 Dec +5%
  - P11 19-22 and 26-27 Dec +1%, 23-24 Dec +2%, 25 Dec +9%
  - P12 21-24 Dec +2%, 25 Dec +9%, 26-27 Dec +5%
  - P13 3064856 15 Dec +3%
- Discounts:
  - P04 booked December nights -5%, January -2%
  - P05 9-12 and 22-28 Dec -3%, 15-19 Dec -2%, 30 Dec-1 Jan -2%, 2-3 Jan -5%, 4-31 Jan -2% (except 10-11 Jan)
  - P06 9-11 Dec -2%
  - P11 28 Dec-1 Jan -2%, 2 Jan onward -5%
  - P12 2 Jan-28 Feb -2%
  - Scott Ellis 4 Jan onward -4%
  - EW13 and EW19 3-31 Jan -2%
  - P13 3064856 3 Jan -2%, 31 Dec -3% (from `reason` and yesterday's list)
- Floors: P14 min = base £565; P20 min 180.

Data gaps:
1. Only the last push per listing is visible. Whether P06, P04 and EW19 were pushed after their 8 Dec 17:1xZ saves is NOT VERIFIABLE. So is the Smoobu rate for P06 at the 21:58Z and 22:13Z bookings. Why the nightly job skipped P05 and P20, and what triggered the P20 push at 17:16:41Z, are NOT CHECKED (support).
2. Yesterday's factor breakdowns were captured only for P13 15 Dec and P11 15 Dec. The other band moves (P06, P13 3 Jan, EW13, Scott Ellis) are inferred from price ratios.
3. The 25 Dec forecasts are estimates. The EW13 and P12 current factors for 25 Dec were not pulled.
4. Shares after 7 Feb (180 nights): NOT CHECKED. Live DSO lists for P13, P20 and P14 were not read (no log entries for them since 8 Dec). The P12 Smoobu block status was not re-read.
5. The Smoobu P11 9-14 Dec record shows a price of £651.80 at 07:05Z (modifiedAt 9 Dec 01:11:50) vs £502.80 in `reservations.csv`. The P06 records show £1,902.60 / £2,214.00 vs £1,773.60 / £2,085.00. The differences (£149, £129, £129) look like cleaning fees, but this is not verified. Handed to the channel agent.
