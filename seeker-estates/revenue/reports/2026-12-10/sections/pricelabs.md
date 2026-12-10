## PriceLabs audit (D = 2026-12-10)

**Sources**
- Snapshot `data/snapshots/2026-12-10/`: `raw/listing_data.json` and 19 `raw/prices_*.json` (11 Dec-8 Feb), `prices.csv`, `listings.csv`. Baseline: `data/snapshots/2026-12-09/raw/` and `reports/2026-12-09/sections/pricelabs.md`. Market: `data/snapshots/2026-12-09/market.csv` (9 Dec rows; there are no 10 Dec rows).
- KPI pack `reports/2026-12-10/kpi_pack.json`: `sync_issues` is empty on every ref. `market_percentiles` is null on every ref.
- **Live PriceLabs reads on 10 Dec, 06:5x-07:10Z, all read-only, status 200:**
  - `get_user_logs` for listing, group and account (9-10 Dec)
  - `get_listing_prices` with `reason`: 3064196 on 18 Dec, 25 Dec and 9-10 Jan; 2699998 on 25 Dec; 3288517 on 13, 25, 26 and 30 Dec; 3593001 on 31 Dec; 3588993 on 5 Jan; 3547481 on 26 Dec; 3593000 on 25-26 Dec
  - `get_listing_date_overrides`: 3547481
  - `get_customizations`: 3064196 (occupancy-based adjustment, last-minute, min stay)
  - `get_listing_data`: 3166592, at 07:09Z
- **Process note:** the group-log and account-log calls were sent together in one message, which breaks the one-call-at-a-time rule. Both were read-only and both returned 0 entries. Every other call was sent on its own.
- No write, sync or refresh tool was called. Smoobu was not read live today. PriceLabs = Smoobu comes from the pack (`prices.csv`): **0 open nights differ by more than £2 and there are 0 min-stay differences.**
- **Policy respected:**
  - Not raised: the P02/P03/P06/P07 blocks, P14 (numbers only), P13 as one flat, the 15%/20% stay discounts and the Visibility Booster.
  - Reyhan's edits that conflict with standing decisions or with "cut PriceLabs discounts" are marked **confirm or revert**.

### First questions answered

**(a) What happened at 9 Dec 07:32Z and about 15:30Z, and why no nightly push**

`get_user_logs` (9-10 Dec):
- Listing: 24 entries, all by Reyhan, all "Added Date Specific Override":
  - 15 entries are the 9 Dec 00:19-00:23Z batch, already reported yesterday.
  - **9 entries are new, from 9 Dec 15:30:02-15:32:28Z.**
- Group: 0. Account: 0.
- No entry on 10 Dec. No `push_price` or Sync Now entry. No base/min/max change.

- **9 Dec 07:32Z (P05 3166592):**
  - No log entry for P05 on 9 Dec. The last P05 edit was 8 Dec 17:15:31Z.
  - Refreshed 07:32:50Z, pushed 07:32:52Z. That is 14 h 16 m after the 8 Dec 17:16:06Z save-push and outside the 9 Dec waves (00:09-06:53Z).
  - **Cause UNKNOWN.** It is not an edit and not a logged Sync Now. Yesterday's run made read-only calls at about 07:05-07:06Z; read calls should not trigger a push. NOT CHECKED (support).
- **9 Dec about 15:30Z: Reyhan's saves. Each push came about 20 s after a save:**

| Listing | Save (Z) | Edit | Push (Z) |
|---|---|---|---|
| P12 2699998 (+Vrbo `_386e…`) | 15:30:02 | **2 Jan-28 Feb -5%** (was -2%) | 15:30:22 (Vrbo 15:42:26) |
| P13 3064856 (+twin 3090701, +Vrbo `_3d48…` from parent) | 15:30:47 / 15:30:54 / 15:31:02 | **13-18 Dec +1% min 2; 2-31 Jan -5% min 3; 1-28 Feb -5%** | 15:31:26 both twins (Vrbo 15:44:03) |
| P20 3547481 | 15:32:10 | **1-31 Jan -5% min 3** (live DSO list `updated_at` 15:32:10; earlier value not visible) | 15:32:31 |
| P04 3562176 | 15:32:28 | **2-31 Jan -5% min 3** (was -2%) | 15:32:48 |

- **Why these 6 Smoobu listings got no nightly push:**
  - Tonight's runs pushed only listings not saved during the day:
    - P02 00:13:00Z
    - P11 / P06 / Scott Ellis / EW13 / EW19 at 00:33:59-00:37:27Z
    - P14 05:53:10Z
    - P07 / P10 / P09 / P01 / P08 at 06:29:18-06:30:40Z
  - Skipped: P05 (pushed 07:32Z) and P12, P13 x2, P04 and P20 (pushed 15:30-15:32Z).
  - **This is the second night running.** On 8 Dec, P05 and P20 were pushed at 17:16Z and then skipped on the 9 Dec night run. Inference: a listing pushed during the day is left out of the next nightly run. PriceLabs does not document this; NOT CHECKED (support).
  - P05 was still unpushed at **07:09Z** today: live `get_listing_data` shows `last_date_pushed` 9 Dec 07:32:52Z. It passes 24 h at 07:32:52Z and 24 h 30 m at 08:02:52Z today.
- **Effect (verified in `reason`):**
  - **P12 2699998:** `last_refreshed_at` 9 Dec 15:30:20Z. Its 25 Dec still carries the 16-30-day band (Occupancy Based Adjustment **+0%**), while P11, EW13 and P06 took the 0-15-day step today.
  - P12, P13 x2, P04, P20 and P05: the 9 Jan rise at the 30-day boundary has not been applied. On P12, P13 and P04, 9 Jan **fell** (211->206, 181->175, 135->132) because of Reyhan's -5%. **The pack's "9 Jan boundary" line for these three listings is the DSO, not the boundary.**

**t-pl-push-1811 day 23**

| Listing | 9 Dec push (Z) | 10 Dec push (Z) | Gap / age at 07:00Z |
|---|---|---|---|
| P02 2999946 | 00:09:21 | 00:13:00 | **24 h 03 m 39 s** |
| P11 3064196 | 00:20:55 (save) | 00:33:59 | **24 h 13 m 04 s** |
| P06 3288517 | 00:22:05 (save) | 00:35:19 | **24 h 13 m 14 s** |
| Scott Ellis 3588993 | 00:22:56 (save) | 00:36:19 | **24 h 13 m 23 s** |
| EW13 3593000 / EW19 3593001 | 00:23:31 / 00:23:51 (save) | 00:37:01 / 00:37:27 | **24 h 13 m 30 s / 24 h 13 m 36 s** |
| P14 3267077 | 05:32:19 | 05:53:10 | **24 h 20 m 51 s** |
| P07 / P10 / P09 / P01 / P08 | 06:11:44 / 06:12:09 / 06:12:35 / 06:12:07 / 06:13:08 | 06:29:18 / 06:29:44 / 06:30:14 / 06:29:47 / 06:30:40 | **24 h 17 m 32 s-24 h 17 m 40 s** |
| **P05 3166592** | 07:32:52 (cause unknown) | **none** | 23 h 27 m at 07:00Z |
| **P12 2699998** | 00:20:33, then 15:30:22 (save) | **none** | 15 h 30 m |
| **P13 3064856 / 3090701** | 06:53:54, then 15:31:26 (save) | **none** | 15 h 29 m |
| **P20 3547481** | 15:32:31 (save) | **none** | 15 h 28 m |
| **P04 3562176** | 00:22:35, then 15:32:48 (save) | **none** | 15 h 27 m |

- **Strict rule (b)** (a push this morning by 07:00Z **and** a gap under 24 h): **FAIL.**
  - 12 of 18 Smoobu listings were pushed this morning, all with gaps over 24 h (24 h 03 m 39 s to 24 h 20 m 51 s).
  - 6 listings (P05, P12, P13 x2, P04, P20) had **no push this morning**.
  - **Count stays 0 of 3.**
- **Redefinition** (last push by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu): **PASS on 18 of 18 Smoobu listings, as written.**
  - Longest gap: P14 at 24 h 20 m 51 s.
  - The 6 skipped listings are 15 h 27 m to 23 h 27 m old at 07:00Z.
  - The pack shows 0 open nights differing by more than £2.
- **With the "refreshed since 00:00Z" clause proposed yesterday: FAIL on 6 of 18** (P05, P12, P13 x2, P04, P20).
  - This is the case the clause was meant to catch.
  - Today it has a price effect: P12 25 Dec is £311 on a stale band. The 9 Jan step is missing on 6 listings.
- **Recommend:** Corentin adopts the redefinition **with** the refresh clause. Ask PriceLabs support whether a daytime save removes a listing from the next nightly run.

**(b) Every change since 9 Dec 06:00Z** (logs + 9 -> 10 Dec raw diff)

*Reyhan, 9 Dec 15:30-15:32Z: the 4 edits in the table above.*

Price effect on open nights (9 -> 10 Dec raw):
- **P13 3064856:**
  - 2 Jan-8 Feb: 36 open nights, **£6,583 -> £6,382 (-£201)**. Uncustomised prices are unchanged, so the whole move is the DSO.
  - 13-18 Dec: **193/187/183/184/190/202 (£1,139, was £1,162)**, now min 2. The previous premium was +3% on 15 Dec (from yesterday's `reason`). The other days were not read.
  - Twin 3090701: Jan-Feb £6,691 -> £6,486; 13-18 Dec £1,254 -> £1,228.
- **P04:** 2-31 Jan, 28 open nights, **£4,084 -> £3,987 (-£97)**. For example 4 Jan 167->162 and 9 Jan 135->132.
- **P20:** 1-31 Jan, 28 open nights, £6,421 -> £6,184. This mixes the DSO with the engine roll: the 9 Dec snapshot was still computed on 8 Dec. 8 Jan rose 218->233 (+7%).
- **P12:** 2 Jan-8 Feb, 33 open nights, **£6,984 -> £6,794 (-£190)**. These nights are after `handbacks.P12` (last night 13 Dec).
- **Status:** all four are new or deeper PriceLabs discounts, against "cut PriceLabs discounts": **confirm or revert**. The P12 edit also prices nights that the policy says are not inventory.

*Engine moves (no log entry). Factors from `reason` today:*
- **P11 3064196:**
  - **18 Dec 252->233:** Seasonality -8% (£264), Demand +4% (£274), **Occupancy Based Adjustment -15%** = **£233**. The same band was -10% on 15 Dec yesterday.
  - **25 Dec 285->238:** Seasonality -9% (£261), Demand -2% (£256), **Occupancy Based Adjustment -15%** (£218), DSO +9% = **£238**. Yesterday 25 Dec was in the 16-30-day band at +0%.
  - **Cause:** live profile "Aggressive", 0-15-day band: occupancy 60% -> -10%, 50% -> -15%. Occupancy next 7 days fell 71% -> 57% (window roll; no booking changed), so the band dropped one step.
  - Open 14-18 Dec now 174/175/181/192/233; 23-24 Dec 228/216. (11-13 and 19-22 Dec are booked: no revenue effect.)
  - **9 Jan 174->202:** Seasonality -27%, Demand +2% (£213), **Occupancy Based Adjustment +0%** (16-30-day band), DSO -5% = £202. 10 Jan is still in the 31-60-day band: Demand -10% (£188), **Occupancy Based Adjustment -15%**, DSO -5% = £151.
  - Yesterday's 25 Dec forecast (about £257) was **£19 high**: the band went to -15%, not -10%.
- **P12 25 Dec held 310->311 (forecast about 294):**
  - `reason`: Seasonality -5% (£284), Demand +1% (£286), **Occupancy Based Adjustment +0%**, DSO +9% = **£311**.
  - **Reyhan's +9% is not the cause.** It was saved at 9 Dec 00:19:55Z and was already in yesterday's £310.
  - The cause is that 2699998 has not been recomputed since 9 Dec 15:30:20Z (see (a)), so 25 Dec still carries its 16-30-day band.
- **P06 3288517:**
  - **13 Dec 380->351:** Seasonality +0%, Demand -5% (£339), **Occupancy Based Adjustment -10%** (£305; was -5% yesterday), DSO +15% = £351.
  - **25 Dec 485->412:** Seasonality +2%, Demand +5% (£382), **Occupancy Based Adjustment -10%** (£343), DSO +20% = £412.
  - **26 Dec (still in the 16-30-day band):** Demand +11% (£401), **Occupancy Based Adjustment +10%** (£441), DSO +15% = £507.
  - **30 Dec 591->658 (booked):** Seasonality -2%, **Demand +48%** (£520), **Occupancy Based Adjustment +10%**, DSO +15% = £658. This is a booked night: no revenue effect.
  - **Cause:** occupancy next 7 days fell 43% -> 29%, which deepened the 0-15-day band from -5% to -10%. The 16-30-day band sits at +10% on booked occupancy.
  - Open nights now: 12-16 Dec **401/351/324/338/333 (£1,747)**; 24-26 Dec **390/412/507 (£1,309)**.
- **EW19 3593001, 31 Dec 356->317:**
  - Seasonality -16% (£248), Demand +31% (£324), **Occupancy Based Adjustment -15%** (£276), DSO +15% = £317.
  - Yesterday's pre-DSO price was about £310, which implies about -5% (inference).
  - Occupancy next 7 days fell 57% -> 43%. This **reverses Reyhan's NYE +15%** (31 Dec min 4).
  - 30 Dec-8 Jan open: 288/317/263/246/180/172/178/177/176/179.
- **Scott Ellis 3588993, 5 Jan 288->267:**
  - Seasonality -22%, Demand -8% (£325), **Occupancy Based Adjustment -14%** (£278), DSO -4% = £267.
  - Yesterday's -7% move on 2-8 Jan is consistent with a deeper band (the previous band was not read).
  - 25-28 Dec are booked. NYE open 29-31 Dec **620/592/620 (£1,832)**, min 4. 1-2 Jan 495/420.
- **EW13 3593000, 25 Dec 268->234 (forecast 236-238: correct within £2-4):**
  - Seasonality -14%, Demand +0% (£255), **Occupancy Based Adjustment -20%** (£204), DSO +15% = £234.
  - 26 Dec (still in the 16-30-day band): Occupancy Based Adjustment **-10%**, DSO +10% = £258.
  - 30-31 Dec (-7%/-6%) are booked nights.
- **P20 3547481, 26 Dec £562 min 1 (uncustomised £342):**
  - Seasonality -4%, Demand +11% (£351), **Orphan Day Price Factor -20%** (£281), Occupancy Based Adjustment +0%, **DSO +100% min 1** = £562.
  - The DSO is live (created 4 Nov, updated 18 Nov 12:17:57Z). It doubles a night that the gap-fill rule had cut by 20%.
  - Other moves: 24 Dec 323->304 (booked); 8 Jan 218->233.
- **P05 3166592 (refresh 9 Dec 07:32Z, after the 9 Dec snapshot):**
  - 13-14 Dec 421/422 -> **447/448** (min 2)
  - 22 Dec 580->618 (booked)
  - **21 Dec £1,995->£2,057 and 29 Dec £2,429->£2,470** (+300% DSOs, min 1)
  - 4-10 Jan 432/423/417/412/427/435/412
- **P02, P07 and P01-P10:** blocked or handed-back nights only. Numbers only, no revenue effect. P14: 0 changes.

**(c) Forecast** (**estimates**; current bands from today's `reason`)
- **26 Dec enters the 0-15-day band tomorrow (11 Dec)**, if the listing is refreshed:
  - **P06 £507 -> about £415** (401 x 0.90 x 1.15; band +10% -> -10%)
  - **EW13 £258 -> about £230** (261 x 0.80 x 1.10; band -10% -> -20%)
  - **P12 £315 -> about £299**, and 25 Dec £311 -> about £295, *only if* 2699998 is in tonight's run. This assumes the same -5% step seen on 24 Dec; P12's bands were not read.
  - **P20 £562:** NOT ESTIMATED (P20 band values not read; not refreshed since 9 Dec 15:32Z).
  - 26 Dec is booked on P11, P05, P13 x2, P04, Scott Ellis and EW19.
- **10 Jan crosses the 30-day boundary tomorrow:**
  - **P11 £151 -> about £178** (188 x 1.00 x 0.95; band -15% -> +0%)
  - Others NOT ESTIMATED.
  - Today's 9 Jan step on refreshed listings: P11 +16%, EW13 177->185, P06 315->288 (blocked).
- If P05, P12, P13, P04 and P20 are refreshed tonight, they will take two days of roll at once (25 + 26 Dec; 9 + 10 Jan).

**(d) Reyhan's open edits and named items**
- **P04:**
  - **13-15 Dec still min 2** at **153/151/150 (£454)**, a 3-night gap. This conflicts with `listing_facts.P04.min_stay_rule` (never under 3): **confirm or revert.**
  - January is now **-5%** (was -2%).
- **P12:** 25 Dec +9% (no price effect today; see (b)). 2 Jan-28 Feb now -5%. Handback undecided: see C2.
- **EW19:** 3-31 Jan -2% still in force (live 3-8 Jan 180/172/178/177/176/179): **confirm or revert.**
- **P13 base £270 on both twins vs recommended £250 / £250** (live `listing_data`, unchanged; a-p13-base-0312). The new -5% Jan/Feb DSOs now pull prices down on top of the base gap.
- **P05 21 / 29 Dec:** **£2,057 / £2,470** (+300% DSO, min 1; yesterday £1,995 / £2,429). These are 1-night orphans between Airbnb stays. Confirm intent.
- **P14 (numbers only):**
  - 60 of 60 open nights at **£565** (min = base), 11 Dec-8 Feb **£33,900**
  - Occupancy next 30 days **0% vs a 42% market**
  - Recommended base **£523**
  - Push 05:53:10Z (gap 24 h 20 m 51 s)
  - Min 4 on Friday-Sunday
- **Scott Ellis:** recommended base **£446** (was "Unavailable") vs base **£450** (-0.9%). The base is effectively at the recommendation. EW13 / EW19 recommended base is still "Unavailable".

---

### CRITICAL

**C1. t-pl-push-1811 day 23: strict rule (b) FAILED. The redefinition PASSES 18/18 as written, but FAILS 6/18 with the refresh clause. Six listings were skipped by the nightly run after daytime pushes.**
- Skipped: P05 3166592 (last push 9 Dec 07:32:52Z, no log entry, still unpushed at 07:09Z); P12 2699998, P13 3064856 / 3090701, P04 3562176 and P20 3547481 (last pushed 9 Dec 15:30:22-15:32:48Z, about 20 s after Reyhan's saves).
- Price effect:
  - P12 25 Dec **£311** on the 16-30-day band (+0%), while comparable listings stepped 12-16% today.
  - The 9 Jan boundary step is missing on these 6.
- Pushed listings had gaps of 24 h 03 m 39 s (P02) to 24 h 20 m 51 s (P14).
- `prices.csv`: 0 open nights differ from Smoobu.
- **Check:**
  - PriceLabs support: are daytime-pushed listings left out of the next nightly run?
  - Watch for a P05 push after 07:32:52Z, and for P12/P13/P04/P20 tonight.
  - Corentin: adopt the redefinition plus "refreshed since 00:00Z".

**C2. P12 Mile End: still on sale after the policy handback (13 Dec), and Reyhan edited it again on 9 Dec 15:30:02Z (2 Jan-28 Feb -5%).**
- On sale: 15-27 Dec, 13 nights: 251/250/262/280/285/264/275/270/277/276/311/315/319 = **£3,635** (yesterday £3,621).
- Open 11 Dec-8 Feb: 47 nights, **£10,648**.
- **Check:** Corentin's decision on a-p12-handback-0412; `policy.json` `handbacks.P12`; 2699998 DSO list (21 Dec-28 Feb).

### HIGH

**H1. New PriceLabs discounts from Reyhan, 9 Dec 15:30-15:32Z: confirm or revert** (against "cut PriceLabs discounts")
- P13 3064856 (+3090701, +Vrbo): 2-31 Jan -5% min 3 and 1-28 Feb -5%: **-£201 on 36 open nights**. 13-18 Dec now +1% min 2 (£1,139, was £1,162).
- P04 3562176: 2-31 Jan -2% -> **-5%**: **-£97 on 28 open nights**.
- P20 3547481: 1-31 Jan **-5% min 3**. The earlier value is not visible.
- P12 2699998 (+Vrbo): 2 Jan-28 Feb -2% -> **-5%**: -£190 on 33 open nights, all after the handback.
- **Check:** the DSO lists for 3064856, 3562176, 3547481 and 2699998.

**H2. The Occupancy Based Adjustment is now the main discount, and it cancels Reyhan's holiday premiums.**
- P11 profile is "Aggressive" (live). The 0-15-day band went -10% -> **-15%**: 18 Dec £233, 25 Dec £238 (the +9% DSO is netted by -15%).
- EW13 0-15-day band **-20%**. EW19 16-30-day band **-15%** (31 Dec £317, with +15% DSO).
- Scott Ellis **-14%** on 5 Jan. P06 0-15-day band **-10%** (13 Dec £351).
- On P11, the 31-60-day band at about 10% occupancy is **-15%** (10 Jan £151).
- **Check:** each listing's Customizations > Occupancy Based Adjustment (profile and bands), as part of "cut PriceLabs discounts".

**H3. P06 Marylebone: the intentional block is still shortened (Smoobu block from 4 Jan).**
- Open: 12-16 Dec **401/351/324/338/333 (£1,747)**; 24-26 Dec **390/412/507 (£1,309)**.
- Booked: 17-24 Dec (Booking.com) and 27 Dec-4 Jan (Airbnb), unchanged.
- Policy lists P06 as an intentional block with no end date. **Check:** Corentin confirms that 12 Dec-3 Jan is inventory. Visibility Booster on P06: not visible in PriceLabs, NOT CHECKED here.

**H4. P04 min 2 on 13-15 Dec** (Reyhan, 8 Dec 17:16:33-39Z), against `listing_facts.P04.min_stay_rule`.
- 13-15 Dec: 153/151/150 (£454), 3-night gap.
- **Check:** 3562176 > DSO 13-15 Dec min_stay. Confirm or revert.

**H5. Older PriceLabs discounts still live (from yesterday's lists):**
- EW19 3-31 Jan -2%
- EW13 3-31 Jan -2%
- Scott Ellis 4 Jan-28 Feb -4%
- P11 2 Jan onward -5%
- P05 December/January -2% to -5%
- **Check:** confirm or revert.

### MEDIUM

**M1. P05:**
- 21 Dec **£2,057** and 29 Dec **£2,470** (+300% DSO, min 1). These are above the pack max of £780; the PriceLabs max is £3,500. Confirm intent.
- 13-14 Dec is a 2-night gap at **£447/£448**, min 2.

**M2. P20, 26 Dec:** 1-night orphan at **£562**, min 1. Factors: Orphan Day Price Factor -20%, then DSO +100%. The gap-fill rule would sell it at about **£281**. **Check:** 3547481 DSO 26 Dec (+100%, updated 18 Nov 12:17:57Z).

**M3. P14 (numbers only):** 60 of 60 open nights at £565, **£33,900**, 0% booked vs a 42% market, recommended base £523.

**M4. Min stay and orphans** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- 1-night DSO nights: P05 21 / 29 Dec (min 1); P20 26 Dec (min 1).
- 3-night gaps:
  - P11 23-25 Dec, 228/216/238, min 3/2/2
  - P06 24-26 Dec, 390/412/507, min 3/2/2
  - P04 13-15 Dec, min 2 (H4)
- Above policy within 60 days (open nights):
  - Scott Ellis 29-31 Dec, 3 Jan, 8-10 Jan and Friday-Saturday nights in January (min 4)
  - EW13 18-19 Dec (min 4), **28 Dec min 6**, Thursday-Friday nights in January (min 4)
  - EW19 18-19 Dec and 30 Dec-2 Jan (min 4)
  - P06 12-13 Dec (min 4, engine "Weekend, Last Minute")
- **P11 listing min-stay setting (live):**
  - Default 4/4 within 60 days, 5 within 240, 7 within 365. Policy is 2-3 nights, and 7 from 4 months ahead.
  - DSOs override it to 2-3 on most open December and January nights.
- Gap-fill: **P20 has an Orphan Day Price Factor (-20%)**. Other listings: UNKNOWN (not read).

**M5. Listing hygiene** (live `listing_data` vs `data/id_map.json`, built 18 Oct; the map is out of date)
- 23 PriceLabs listings, all push on, none hidden.
- **PriceLabs listings not in id_map** (fact):
  - 3588993 Scott Ellis Gardens (3 BR)
  - 3593000 13 Eagle Wharf and 3593001 19 Eagle Wharf, both 1 BR at the same coordinates (51.534603, -0.0905508)
  - The names give different flat numbers, so these are two units, not one listed twice (inference).
  - *Question:* add them to the info pack and id_map as P21+?
- **id_map `_unmatched`:** the 3 Vrbo listings at Marylebone coordinates (`_a7f5…`, `_4a98…`, `_380d…`) are **no longer in PriceLabs**. *Question:* remove them from the map?
- **Stale `pricelabs_other` entries (no longer in PriceLabs):**
  - P01 channex `d1f3…`
  - P04 Vrbo `_20df…`
  - P08 / P09 / P10 channex
  - P13 Vrbo `_d0a5…` and `_125c…`
- **`confidence: check` entries:**
  - P03 is priced via **Channex**, not Smoobu. Last push 9 Dec 19:00:39Z, gap 25 h 02 m 55 s, so stale over 24 h (intentional block).
  - P15-P19 have **no PriceLabs listing** (unchanged). *Question:* are they managed elsewhere, or not priced?
- **Vrbo copies:**
  - P11 `_7fd3…` last push 9 Dec 00:34:43Z, **30 h 34 m old at 07:09Z** (none since).
  - P12 `_386e…` 9 Dec 15:42:26Z; P13 `_3d48…` 9 Dec 15:44:03Z (gap 28 h 55 m). Both pushed only after Reyhan's from-parent saves.
  - P02 `_ca1c…` last pushed **24 Feb 2026**, with push on.
  - *Question:* should Vrbo copies push on their own?
- **Stale id_map notes:**
  - P14 says "min 500 base 525"; PriceLabs is 565/565.
  - P20 says "min 220 base 350"; PriceLabs is 180/330.

**M6. Floor and ceiling (11 Dec-8 Feb, 60 nights; the 180-night share is NOT CHECKED because the price files cover 60 days):**
- 0 nights at min and 0 at max on every listing except **P14 (60 of 60 at min, 100%)**.
- Lowest open nights:
  - P04 £132 (min 90)
  - P11 £148 (120)
  - P13 £165 / £163 (110)
  - EW13 / EW19 £170 (165)
  - P12 £193 (100)
  - P20 £193 (180)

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

**M8. PriceLabs min/base/max vs info pack (`build/properties.py`)** (the pack is probably out of date)
- All mins match except **P14** (pack 400, PriceLabs 565).
- Every PriceLabs max is above the pack max:
  - P05 3,500 vs 780
  - P13 / P12 / P04 2,000 vs 380 / 400 / 450
  - P11 1,200 vs 400
  - P03 1,500 vs 500
  - P08 1,000 vs 350
  - P02 800 vs 350
  - P06 800 vs 450
  - P01 650 vs 450
  - P09 550 vs 250
  - P07 / P10 500 vs 350 / 250
  - P14 2,000 vs 800
- Base differences:
  - P01 253 vs 230
  - P04 200 vs 220
  - P05 550 vs 455
  - P06 357 vs 340
  - P09 176 vs 160
  - P11 286 vs 260
  - P12 299 vs 270
  - P13 270 vs 235
  - P14 565 vs 475
- P20, Scott Ellis, EW13 and EW19 are not in the pack.

**M9. DSOs that pin prices (live where read today; otherwise from logs and yesterday's lists):**
- Premiums:
  - P05 21 / 29 Dec +300%
  - P20 26 Dec +100% min 1; 14-16 Dec +2%; 17-18 Dec +5%
  - P06 +15% on 12 Dec-3 Jan (25 Dec +20%)
  - P11 25 Dec +9%; P12 25 Dec +9%
  - EW13 25 Dec +15%, 24 and 26 Dec +10%
  - EW19 31 Dec +15%; Scott Ellis 31 Dec +10%
  - P13 13-18 Dec +1%
- Discounts:
  - P13 2 Jan-28 Feb -5%; P12 2 Jan-28 Feb -5%
  - P04 2-31 Jan -5%; P20 1-31 Jan -5%, 1-28 Feb -2% min 4, 21-25 Dec -5% (booked)
  - P11 2 Jan onward -5%; Scott Ellis 4 Jan onward -4%
  - EW13 / EW19 3-31 Jan -2%
  - P05 -2% to -5% (yesterday's list)
- Floors: P14 min = base £565; P20 min £180.

Data gaps:
1. Why P05 was pushed at 9 Dec 07:32:52Z (no log entry), and whether daytime-pushed listings are left out of the next nightly run: NOT CHECKED (support). No live check after 07:10Z; whether P05 was pushed before its 24 h mark (07:32:52Z) is NOT CHECKED.
2. Previous DSO values for P20 January and P13 13-18 Dec (except 15 Dec +3%) are not visible: the logs show only the new value.
3. Forecasts in (c) are estimates. Bands for P12, P20 and the 10 Jan bands for listings other than P11 were not read.
4. 180-night floor/ceiling shares: NOT CHECKED (price files cover 11 Dec-8 Feb). No 10 Dec market.csv rows. `kpi_pack.json` `market_percentiles` is null on every ref.
5. Live DSO lists were read only for P20 today. The others come from logs and yesterday's lists. Customizations were read only for P11. Gap-fill settings are UNKNOWN except P20.
6. P20 `booking_pickup_past_30` 11 -> 18 while Smoobu shows no new booking: not reconciled (handed to the occupancy/channel agents).
7. Process: the group and account `get_user_logs` calls were sent in one message (rule breach; both read-only, both 0 entries).
