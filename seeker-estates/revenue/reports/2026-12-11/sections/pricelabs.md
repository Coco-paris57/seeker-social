## PriceLabs audit (D = 2026-12-11)

**Sources**
- Snapshot `data/snapshots/2026-12-11/`: `raw/listing_data.json` and 19 `raw/prices_*.json` (12 Dec-9 Feb), `prices.csv`, `listings.csv`. Baseline: `data/snapshots/2026-12-10/raw/` and `reports/2026-12-10/sections/pricelabs.md`. Market: `data/snapshots/2026-12-10/market.csv` (10 Dec rows; there is no 11 Dec market.csv; `kpi_pack.json` `missing.market` = "empty").
- KPI pack `reports/2026-12-11/kpi_pack.json`: `sync_issues` is empty on every ref. `market_percentiles` is null on every ref. `bounds` is present for P04, P05, P06, P11, P13, P14 and P20.
- **Live PriceLabs reads on 11 Dec, all read-only, status 200:**
  - `get_user_logs` for listing, then group, then account (10-11 Dec), each sent on its own
  - `get_listing_prices` with `reason`: 3588993 on 31 Dec-1 Jan and 5 Jan; 2699998 on 25-26 Dec; 3064856 on 8-9 Jan; 3090701 on 9 Jan; 3288517 on 26 Dec; 3593000 on 26 Dec; 3064196 on 10-11 Jan; 3562176 on 9-11 Jan; 3547481 on 26 Dec
  - `get_listing_date_overrides`: 3562176 (P04), 3547481 (P20), 3593001 (EW19)
  - `get_customizations` (occupancy-based adjustment): account (Smoobu), then listings 3064196, 3588993, 3593001, 3090701 (+ booking factor), 3064856 (+ booking factor), 3593000, 3288517, 2699998, 3547481, 3562176, 3166592
- **Process note:** the `get_customizations` calls for 2699998 and 3547481 were sent together in one message, which breaks the one-call-at-a-time rule. Both were read-only and both returned 200. Every other call was sent on its own.
- No write, sync or refresh tool was called. Smoobu was not read live. PriceLabs = Smoobu comes from the pack (`prices.csv`): **0 open nights differ by more than £2 on the mapped listings.** 3090701, Scott Ellis 3588993, EW13 3593000 and EW19 3593001 have no `ref` in `prices.csv` and no Smoobu price, so they were **not compared**.
- **Policy respected:**
  - Not raised: the P02/P03/P06/P07 blocks as blocks, P14 (numbers only), P13 as one flat, the 15%/20% stay discounts and the Visibility Booster.
  - Reyhan's edits that conflict with standing decisions or with "cut PriceLabs discounts" are marked **confirm or revert**.

### First questions answered

**(a) What triggered 10 Dec 08:01Z and 18:35-18:40Z. Third night running.**

`get_user_logs` (10-11 Dec):
- Listing: **9 entries, all by Reyhan, all "Added Date Specific Override", 10 Dec 18:35:15-18:39:44Z.** There is no entry on 11 Dec.
- Group: 0. Account: 0.
- There is no `push_price`, Sync Now or refresh entry, and no base/min/max change.

- **10 Dec 08:01:07Z refresh / 08:01:09Z push (P04 3562176 and P20 3547481, both in the same second):**
  - There is no log entry for either listing on 10 Dec. Their last edits were on 9 Dec at 15:32:28Z and 15:32:10Z.
  - The push is outside the 10 Dec night waves (00:13-06:30Z). Both listings were pushed in the same second, which looks like a batch job, not a save (inference).
  - **Cause UNKNOWN.** It matches the unexplained P05 push at 9 Dec 07:32:52Z. NOT CHECKED (support).
- **10 Dec 18:35-18:40Z: Reyhan's saves.** This time the pushes were batched, not about 20 s after each save:

| Listing | Save (Z) | Edit | Refresh / push (Z) |
|---|---|---|---|
| P12 2699998 (+Vrbo `_386e…` from parent) | 18:35:15 | **10-20 Dec -2% min 3** | 18:35:36 / 18:35:37 (Vrbo refresh 18:35:43, push 18:45:11) |
| P13 3064856 (+twin 3090701, +Vrbo `_3d48…` from parent) | 18:35:40 | **13-18 Dec -2% min 2** (was +1% min 2, set 9 Dec 15:30Z) | 18:40:16 / 18:40:17 both twins (Vrbo 18:45:26 / 18:55:30) |
| P06 3288517 | 18:38:44 and 18:38:48 | **12-13 Dec +10%; 14-16 Dec +10% min 2** (was +15%) | 18:40:17 / 18:40:18 |
| EW13 3593000 | 18:39:28 | **15-23 Dec min 3**, no price change | 18:40:18 / 18:40:19 |
| EW19 3593001 | 18:39:44 | **13-19 Dec min 3**, no price change (live DSO list: created 10 Dec 18:39:44Z) | 18:40:18 / 18:40:19 |
| P05 3166592 | **no log entry** | - | 18:40:19 / 18:40:20 |

  - P05 was refreshed and pushed in the 18:40Z batch with no edit logged. **Cause UNKNOWN.**
- **Third night running: yes.** Tonight's runs pushed only listings that were not pushed during the day:
  - P02 00:10:01Z
  - P11 00:18:00Z; Scott Ellis 00:24:25Z
  - P14 05:40:10Z
  - P07 / P10 / P09 / P01 / P08 at 06:08:52-06:10:18Z
  - P11 Vrbo 04:48:56Z
  - **Skipped: all 9 listings pushed during the day on 10 Dec:** P04 and P20 (08:01:09Z), and P12, P13 x2, P05, P06, EW13 and EW19 (18:35:37-18:40:20Z).
  - History: on 9 Dec, P05 and P20 were skipped; on 10 Dec, 6 listings; on 11 Dec, 9 listings.
  - Inference: a daytime refresh or push takes the listing out of the next nightly run. PriceLabs does not document this; NOT CHECKED (support).
  - **P06, EW13 and EW19 had already been pushed in the 10 Dec night wave (00:35-00:37Z).** Their 18:40Z re-push therefore cost them tonight's run.
  - The 10 Dec 18:40Z refresh came before midnight, so these listings still carry 10 Dec's day bands (see (c)).

**t-pl-push-1811 day 24** (ages at 07:00Z, from `listing_data.json`)

| Listing | 10 Dec push (Z) | 11 Dec push (Z) | Gap / age at 07:00Z |
|---|---|---|---|
| P02 2999946 | 00:13:00 | 00:10:01 | 23 h 57 m 01 s |
| P11 3064196 | 00:33:59 | 00:18:00 | 23 h 44 m 01 s |
| Scott Ellis 3588993 | 00:36:19 | 00:24:25 | 23 h 48 m 06 s |
| P14 3267077 | 05:53:10 | 05:40:10 | 23 h 47 m 00 s |
| P07 / P10 / P09 / P01 / P08 | 06:29:18 / 06:29:44 / 06:30:14 / 06:29:47 / 06:30:40 | 06:08:52 / 06:09:15 / 06:09:52 / 06:09:19 / 06:10:18 | 23 h 39 m 31 s-23 h 39 m 38 s |
| **P04 3562176 / P20 3547481** | 08:01:09 (no log entry) | **none** | 22 h 58 m 51 s (**24 h at 08:01:09Z today**) |
| **P12 2699998** | 18:35:37 (save) | **none** | 12 h 24 m 23 s |
| **P13 3064856 / 3090701** | 18:40:17 (save) | **none** | 12 h 19 m 43 s |
| **P06 3288517** | 00:35:19, then 18:40:18 (save) | **none** | 12 h 19 m 42 s |
| **EW13 3593000 / EW19 3593001** | 00:37:01 / 00:37:27, then 18:40:19 (save) | **none** | 12 h 19 m 41 s |
| **P05 3166592** | 18:40:20 (no log entry) | **none** | 12 h 19 m 40 s |

- **Strict rule (b)** (a push this morning by 07:00Z **and** a gap under 24 h): **FAIL.**
  - The 9 listings pushed this morning all had gaps under 24 h (23 h 39 m 31 s to 23 h 57 m 01 s). This is the first day the pushed listings meet the 24 h gap.
  - **9 of 18 Smoobu listings had no push this morning.**
  - **Count stays 0 of 3.**
- **Redefinition** (last push by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu): **PASS on 18 of 18 Smoobu listings, as written.**
  - The oldest are P04 and P20 at 22 h 58 m 51 s.
  - Caveat: PriceLabs = Smoobu is verified only for the 14 mapped Smoobu listings. 3090701, Scott Ellis, EW13 and EW19 are not compared in `prices.csv`.
- **With the "refreshed since 00:00Z" clause: FAIL on 9 of 18** (P04, P20, P12, P13 x2, P05, P06, EW13, EW19).
  - The price effect is measurable today (see (c)): **P06 26 Dec £508** vs about £416 if refreshed; **EW13 26 Dec £258** vs about £230; **P04 10 Jan £133** vs about £157 (still on the 31-60-day band, -15%).
- **Recommend (unchanged):**
  - Corentin adopts the redefinition **with** the refresh clause.
  - Ask PriceLabs support three things: why P04/P20 were pushed at 08:01:09Z and P05 at 18:40:20Z with no log entry, and whether a daytime save removes a listing from the next nightly run.
  - Until then, edits made in the evening leave those listings on the previous day's bands for at least one extra day.

**(b) Every change since 10 Dec 06:00Z** (logs + 10 -> 11 Dec raw diff)

*Reyhan, 10 Dec 18:35-18:39Z: the 5 edits in the table above.*

Price effect on open nights:
- **P12:** open 15-20 Dec **£1,592 -> £1,504 (-£88)**. This combines the new -2% DSO with the engine move below; the earlier DSO value on 10-20 Dec is not visible in the log. Min 3 on 10-20 Dec.
- **P13 3064856:** 13-18 Dec **186/180/174/176/182/191 = £1,089** (was £1,139, -£50). Twin 3090701: **£1,179** (was £1,228, -£49). Ratio 0.97 = 0.98/1.01, so the DSO change is the whole move.
- **P06:** 12-16 Dec **382/335/310/322/318 = £1,667** (was £1,747, -£80). Ratio about 0.957 = 1.10/1.15. 14-16 Dec are now min 2; 12-13 Dec stay min 4 (engine "Weekend, Last Minute").
- **EW13 / EW19:** 18-19 Dec min 4 -> 3. **This is Reyhan's change** (EW13 DSO 15-23 Dec min 3 at 18:39:28Z; EW19 DSO 13-19 Dec min 3 at 18:39:44Z). Prices are unchanged within £2: EW13 18-19 Dec 227/233; EW19 19 Dec 248. Min 3 is within policy (2-3 nights).
- **Status:**
  - P12 and P13 are new or deeper PriceLabs discounts, against "cut PriceLabs discounts": **confirm or revert.** P12's dates are after the handback (C2).
  - P06 cuts a premium on an intentional-block property (H5): **confirm.**

*Engine moves (no log entry). Factors from `reason` today:*
- **Scott Ellis 3588993: the Occupancy Based Adjustment flipped from -14% to +10%.**
  - The new stay (PriceLabs `reason` on 5 Jan):
    - booking source **Booking.com**, booked **10 Dec**, check-in **3 Jan**, check-out **24 Jan** (21 nights), lead time 25 days
    - **ADR £151.93**, so about **£3,190.53** for the stay (estimate = 21 x ADR; the Smoobu total is NOT CHECKED here because SEG is not in `reservations.csv`)
  - 5 Jan now: Seasonality -22% (£353), Demand -7% (£327), **Occupancy Based Adjustment +10%** (£360), DSO -4% = **£345**. Yesterday: Demand -8% (£325), **Occupancy -14%** (£278), DSO -4% = £267.
  - 31 Dec now: Seasonality -5% (£426), Demand +53% (£653), **Occupancy +10%** (£718), DSO +10% = **£790**. 1 Jan: Demand +41% (£599), **Occupancy +10%** = **£659**.
  - The ratio 1.10/0.86 = 1.28 explains the +25-33% on every date. Yesterday's 31 Dec breakdown was not read; 653 x 0.86 x 1.10 = £618 vs yesterday's £620 (consistent, inference).
  - **Profile is "Market Driven"** (live `get_customizations`: type "recommended"). That explains the non-round -14% / +10%.
  - Open nights affected:
    - **29 Dec-2 Jan: 780/754/790/659/540 = £3,523** (was £2,747, +£776), min 4/4/4/3/3
    - 24 Jan-9 Feb +30% (for example 24 Jan 248->328)
    - All 30 open nights total **£12,461**
  - 27-28 Dec (617/776) are booked nights (the pack called them open). 22 Dec 405->427 is also booked.
  - **Paid vs price:**
    - PriceLabs prices for 3-23 Jan in the 10 Dec snapshot (the day of booking) were **£5,679** (£270.43/night).
    - Paid £151.93 is **0.56x** that, and **0.66x** after the 15% weekly discount (expected £229.86).
    - Channel is Booking.com, so the hidden Airbnb layers (a-airbnb-rules) **do not apply** to this stay. Booking.com stacked promotions / derived rate plans are the policy explanation: the size is **-34% vs PriceLabs after the weekly discount**.
    - Whether Booking.com's ADR in PriceLabs is gross or net of commission: UNKNOWN. Handed to the channel agent.
- **P12 2699998, 25 Dec 311->280 (forecast about £295, £15 high):**
  - Now: **Seasonality -10%** (£270; was -5%), **Demand +0%** (£271, "Moderately Conservative"; was +1%), **Occupancy Based Adjustment -5%** (£257; was +0%), DSO +9% = **£280**.
  - The 0-15-day band step (-5%) was expected; the extra -5 points of seasonality were not.
  - 26 Dec: Seasonality -10%, Demand +7% (£288), Occupancy +0% (still the 16-30-day band, refreshed 10 Dec 18:35Z), DSO +5% = £303.
  - Open 15-27 Dec: **236/235/249/266/270/248/262/258/263/263/280/303/307 = £3,440** (was £3,635, -£195). This is the DSO (-2% on 15-20 Dec) plus the seasonality change; it cannot be split exactly without per-date `reason`.
  - P12 profile is **Custom** (milder than Aggressive: 0-15-day band -15% at 10-20% occupancy to 0% at 60%+).
- **P13 3064856, 3-9 Jan: £1,184 -> £1,093 (-£91).** No new DSO here (the Jan -5% is from 9 Dec).
  - 8 Jan **178->154**: Seasonality -17% (£223, "Moderately Conservative"), Demand -1% (£220, "Conservative"), **Occupancy -20%** (£176), **Booking Recency Factor -8%** (£162), DSO -5% = £154.
  - 9 Jan **175->164**: Demand -3% (£216), **Occupancy -20%** (£173), DSO -5% = £164.
  - 3064856 profile: **Aggressive**. Booking Recency Factor: **on**, default ("gradual discount from 5% (no bookings in 15 days) to 15% (45 days), next 30 days").
- **P13 twin 3090701, 9 Jan 172->197:** same Seasonality -17% and Demand -3% (£216), but **Occupancy -4%** (£207), DSO -5% = **£197**.
  - The twin's profile is **Market Driven**. One flat now has two prices for the same night: **9 Jan £164 vs £197**; 3-9 Jan **£1,093 vs £1,402** (H3).
  - Twin 25 Dec 264->214 is a blocked night (the flat is booked on the other listing), so there is no revenue effect.
- **P06 26 Dec 507->508 (step missed):**
  - Seasonality +1% (£359), Demand +12% (£402), **Occupancy +10%** (£442; still the 16-30-day band), DSO +15% = £508. `last_refreshed_at` is 10 Dec 18:40:17Z, when 26 Dec was 16 days out. **Staleness confirmed.**
- **EW13 26 Dec 258 held (step missed):**
  - Seasonality -15% (£252), Demand +4% (£261), **Occupancy -10%** (£235; 16-30-day band), DSO +10% = £258. Refreshed 10 Dec 18:40:18Z. **Staleness confirmed.**
- **P11 3064196 (refreshed 00:17:59Z):**
  - 26 Dec 285->245 is a **booked** night (check-in), so there is no revenue effect.
  - **10 Jan 151->179** (forecast £175-178: within £1-4): Seasonality -28% (£206), Demand -8% (£189), **Occupancy +0%** (was -15%), DSO -5% = £179.
  - 11 Jan £147: Demand -12% (£182), Occupancy -15%, DSO -5%.
- **P04 3562176 (refreshed 10 Dec 08:01:07Z):**
  - **9 Jan 132->155**: Seasonality -11% (£177), Demand -8% (£164, "Conservative"), **Occupancy +0%** (16-30-day band), DSO -5% = £155.
  - **10 Jan £133 is still on the 31-60-day band**: Demand -7% (£165), **Occupancy -15%** (£140), DSO -5%. Same for 11 Jan £134.
  - 13-15 Dec **160/158/157 (£475; was £454)**, min 2. 20-23 Dec 171/172/170/173 (+5%).
  - 25 Dec 191->171 is a booked night.
- **P20 3547481 (refreshed 10 Dec 08:01:07Z), 26 Dec £562->£556, min 1:**
  - Seasonality -4% (£317), Demand +10% (£347; was +11%), **Orphan Day Price Factor -20%** (£278), Occupancy +0%, **DSO +100%** = £556.
  - 9 Jan 208->225 (30-day step). 19 Dec 317->333 is a booked night.
  - 3-8 Jan fell 2-4% (for example 7 Jan 230->224). 19-21 Jan rose 5-6% (214->226, 220->233, 222->233).
- **P05 3166592 (refresh 10 Dec 18:40:19Z, no log entry):**
  - 21 Dec **£2,057->£1,955** and 29 Dec **£2,470->£2,442** (+300% DSO, min 1)
  - 13-14 Dec 447/448 -> **439/436**
  - 4-11 Jan down 1-2% (427/415/412/407/421/428/406/405)
  - 20 Dec 640->603 is a booked night
- **P14:** 0 price changes; push 05:40:10Z.
- **P02, P07, P01, P08, P09, P10** (blocked or handed back): numbers only, no revenue effect. NYE rose on several: P07 29-31 Dec 295/295/293 -> 318/318/318; P01 30-31 Dec 348/353 -> 381/381; P09 31 Dec 257->280; P10 31 Dec 254->271.
- **P03 Bayswater (Channex, intentional block):** pushed 10 Dec 19:55:03Z. Its gap from 9 Dec 19:00:39Z was 24 h 54 m 24 s. 25 Dec 378->335; 29-31 Dec +6-7%.

**(c) Forecast** (**estimates**; bands from today's `reason` and live customizations; assumes occupancy is unchanged)
- **26 Dec, once refreshed** (P06, EW13 and P12 must be in tonight's run):
  - **P06 £508 -> about £416** (402 x 0.90 x 1.15; band +10% -> -10%; -£92)
  - **EW13 £258 -> about £230** (261 x 0.80 x 1.10; band -10% -> -20%; -£28)
  - **P12 £303 -> about £288** (288 x 0.95 x 1.05; Custom band +0% -> -5%)
  - **P20 26 Dec £556:** P20's 0-15-day band level is not read. Aggressive gives -10% at 60% occupancy, so about £500 (278 x 0.90 x 2.00). NOT VERIFIED.
- **27 Dec enters the 0-15-day band on 12 Dec.** Open on P12, EW13 and P14 only:
  - **P12 £307 -> about £292** (x 0.95)
  - **EW13 £252 -> about £224** (x 0.80/0.90)
  - P14 is pinned at £565 (min)
  - 27 Dec is booked or blocked on every other listing.
- **11 Jan enters the 16-30-day band on 12 Dec:**
  - **P11 £147 -> about £173** (182 x 1.00 x 0.95)
  - **P04 £134 -> about £158** (166 x 1.00 x 0.95), and **P04 10 Jan £133 -> about £157** in the same refresh (two days of roll at once)
  - P13 3064856 may fall, not rise: its 16-30-day band is -20% at its occupancy.
  - Others (P12, P13 twin, P05, P20, EW13/EW19) NOT ESTIMATED: their 31-60-day bands were not read.
- If P04, P20, P12, P13, P05, P06, EW13 and EW19 are skipped again tonight, all of the above wait one more day.

**(d) Profiles, P13 base, P14, SEG**
- **Occupancy profile (live `get_customizations`, 11 Dec):**
  - **Aggressive:** P11 3064196, P13 3064856, EW13 3593000, EW19 3593001, P06 3288517, P04 3562176, P05 3166592, P20 3547481
  - **Custom:** P12 2699998
  - **Market Driven:** Scott Ellis 3588993, P13 twin 3090701
  - Account level (Smoobu): no occupancy customization.
  - **No listing named in yesterday's recommendation was moved to Market Driven** (P11, EW19 still Aggressive).
  - Whether SEG and 3090701 were already Market Driven before 10 Dec: UNKNOWN. They were not read before, and the logs do not record customization changes.
  - **Correction to yesterday:** SEG's non-round -14% was Market Driven, not Aggressive. Market Driven also produced its +10% today.
- **P13 base £270 on both twins vs recommended £250 / £250** (`listing_data.json`, unchanged): base +8% vs the recommendation. Combined with the January -5% DSO and the 3064856 Aggressive -20% band, 3064856 3-9 Jan averages **£156/night**.
- **P14 (numbers only):**
  - 60 of 60 open nights at **£565** (min = base), 12 Dec-9 Feb **£33,900**
  - Occupancy next 30 days **0% vs a 40% market**
  - Recommended base **£523**
  - Push 05:40:10Z (gap 23 h 47 m 00 s)
  - Min 4 on Friday-Sunday
- **Scott Ellis:** recommended base **£446** vs base **£450** (-0.9%), unchanged. P20 recommended base 334 -> **£328** vs base £330. EW13 / EW19 recommended base is still "Unavailable".

---

### CRITICAL

**C1. t-pl-push-1811 day 24: strict rule (b) FAILED, for the third night running. 9 of 18 Smoobu listings were skipped by the nightly run after daytime pushes.**
- Skipped:
  - P04 3562176 and P20 3547481 (last push **10 Dec 08:01:09Z**, no log entry; **they pass 24 h at 08:01:09Z today**)
  - P12 2699998 (18:35:37Z)
  - P13 3064856 / 3090701, P06 3288517, EW13 3593000, EW19 3593001 and P05 3166592 (18:40:17-18:40:20Z)
- The redefinition passes 18/18 as written. With the refresh clause it fails 9/18.
- Price effect of stale bands:
  - **P06 26 Dec £508** (about £416 if refreshed)
  - **EW13 26 Dec £258** (about £230)
  - **P12 26 Dec £303** (about £288)
  - **P04 10 Jan £133** (about £157; too low)
- `prices.csv`: 0 open nights differ from Smoobu (mapped listings only).
- **Check:**
  - Watch for pushes on P04/P20 after 08:01:09Z today, and whether the 9 are in tonight's run.
  - PriceLabs support: the cause of the 08:01:09Z and P05 18:40:20Z pushes (no log entry), and whether a daytime save removes a listing from the nightly run.
  - Corentin: adopt the redefinition plus "refreshed since 00:00Z".

**C2. P12 Mile End: still on sale after the policy handback (13 Dec), and Reyhan added another discount on 10 Dec 18:35:15Z (10-20 Dec -2% min 3, copied to Vrbo `_386e…`).**
- On sale: 15-27 Dec, 13 nights, **£3,440** (yesterday £3,635).
- Open 12 Dec-9 Feb: 48 nights, **£10,641**.
- **Check:**
  - Corentin's decision on a-p12-handback-0412 (day 9)
  - `policy.json` `handbacks.P12`
  - 2699998 DSO list for 10-20 Dec, 25-26 Dec (+9% / +5%) and 2 Jan-28 Feb (-5%)

### HIGH

**H1. New edits from Reyhan, 10 Dec 18:35-18:39Z** (logs; they caused the 18:35-18:40Z pushes)
- P12 2699998 (+Vrbo): 10-20 Dec **-2% min 3**. Open 15-20 Dec £1,592 -> £1,504 (DSO plus engine). **Confirm or revert.**
- P13 3064856 (+3090701, +Vrbo `_3d48…`): 13-18 Dec **+1% -> -2%**, min 2. **-£50 / -£49 on 6 open nights** (£1,089 / £1,179). **Confirm or revert.**
- P06 3288517: 12-16 Dec **+15% -> +10%**, 14-16 Dec min 2. **-£80** (£1,667). **Confirm** (see H5).
- EW13 15-23 Dec min 3 and EW19 13-19 Dec min 3: no price effect, within policy. This answers "who changed 18-19 Dec min 4->3": Reyhan.
- **Check:** the DSO lists for 2699998, 3064856, 3288517, 3593000 and 3593001.

**H2. Yesterday's confirm-or-revert items are unchanged** (live DSO lists today; no log entry since 10 Dec 06:00Z)
- P20 1-31 Jan **-5% min 3** (`updated_at` 9 Dec 15:32:10Z). P20 26 Dec **+100% min 1** (18 Nov 12:17:57Z): £556 vs a gap-fill price of about **£278**.
- P04 2-31 Jan **-5% min 3** (9 Dec 15:32:28Z). P04 13-15 Dec **min 2** (8 Dec 17:16:39Z): 160/158/157 (**£475**), a 3-night gap, against `listing_facts.P04.min_stay_rule`.
- EW19 3-31 Jan **-2%** (8 Dec 17:17:45Z).
- **Still confirm or revert.**

**H3. P13: one flat, two occupancy profiles, two prices.**
- 3064856 is **Aggressive**; 3090701 is **Market Driven** (live).
- On 9 Jan the Occupancy Based Adjustment is **-20% vs -4%**: **£164 vs £197**.
- On 3-9 Jan the 7 open nights total **£1,093 vs £1,402** (£309 apart).
- Because the bookings are combined, guests on the cheaper listing set the realised rate.
- **Check:** Customizations > Occupancy Based Adjustment on both twins. Make them the same, preferably Market Driven per yesterday's recommendation. Also check the Booking Recency Factor (H4).

**H4. PriceLabs discounts from customizations (not DSOs), against "cut PriceLabs discounts":**
- **Aggressive occupancy profile** on 8 listings (list in (d)): 0-15-day band -30% to -5%, 16-30 down to -20%, 31-60 down to -15%. Examples today:
  - P13 3064856 9 Jan -20%
  - P04 10-11 Jan -15%
  - EW13 26 Dec -10% (-20% once refreshed)
- **Booking Recency Factor** on P13 3064856 and 3090701: on, default (5-15%). -8% on 3064856 8 Jan. Other listings: NOT CHECKED.
- Yesterday's top-2 recommendation (Aggressive -> Market Driven) **has not been actioned.**
- **Check:** Customizations > Occupancy Based Adjustment and Booking Recency Factor, per listing.

**H5. P06 Marylebone (intentional block shortened; day 3): Reyhan is now pricing the reopened nights.**
- Open: 12-16 Dec **382/335/310/322/318 (£1,667)**; 24-26 Dec **387/411/508 (£1,306)**.
- Policy lists P06 as an intentional block with no end date. **Check:** Corentin confirms that 12 Dec-3 Jan is inventory.

**H6. Scott Ellis (unmapped):**
- New Booking.com stay 3-24 Jan (21 nights, ADR **£151.93**, about £3,190.53, booked 10 Dec). Paid is **0.66x** PriceLabs after the 15% weekly discount (£229.86 expected).
- After the booking, the Market Driven occupancy factor flipped to +10%: open 29 Dec-2 Jan **£3,523** (+£776), min 4/4/4/3/3.
- SEG is not in `id_map.json`, so it is not in the pack's sync or paid-vs-price checks.
- **Check:** add SEG (and EW13 / EW19) to id_map. The channel agent should reconcile the Smoobu total.

### MEDIUM

**M1. Forecast slips:** P12 25 Dec came in **£280 vs a forecast of about £295**: Seasonality -5% -> -10% was not anticipated. P11 10 Jan **£179 vs £175-178**. The P06/EW13 26 Dec steps did not happen (C1).

**M2. P05:**
- 21 Dec **£1,955** and 29 Dec **£2,442** (+300% DSO, min 1). These are above the pack max of £780; the PriceLabs max is £3,500. Confirm intent.
- 13-14 Dec is a 2-night gap at **£439/£436**, min 2.
- Refresh/push at 18:40:20Z with no log entry (C1).

**M3. P14 (numbers only):** 60 of 60 open nights at £565, **£33,900**, 0% booked vs a 40% market, recommended base £523.

**M4. Min stay and orphans** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months; `raw/prices_*.json`)
- 1-night DSO nights: P05 21 / 29 Dec (min 1); P20 26 Dec (min 1, Orphan Day Price Factor -20% then DSO +100%).
- 3-night gaps:
  - P11 23-25 Dec, 227/216/237, min 3/2/2
  - P06 24-26 Dec, 387/411/508, min 3/2/2
  - P04 13-15 Dec, 160/158/157, min 2 (H2)
- 2-night gap: P05 13-14 Dec, min 2.
- Above policy within 60 days (open nights, min 4+):
  - Scott Ellis 29-31 Dec and 24 Jan, plus Friday-Saturday nights from 29 Jan
  - EW13 **28 Dec min 6**, and Friday-Saturday nights in January (min 4)
  - EW19 30 Dec-2 Jan and Friday-Saturday nights in January (min 4)
  - P06 12-13 Dec (min 4)
  - P13 x2 5-7 Feb; P04 1-9 Feb; P20 7-9 Feb (min 4, DSOs; 2 months ahead would allow 5)
- Gap-fill: P20 has an Orphan Day Price Factor (-20%). Other listings: UNKNOWN (not read).

**M5. Listing hygiene** (live `listing_data` vs `data/id_map.json`; id_map and `build/properties.py` last changed 22 Oct)
- 23 PriceLabs listings, all push on, none hidden. Bases, mins and maxes are unchanged.
- **Not in id_map:** 3588993 Scott Ellis (3 BR), 3593000 13 Eagle Wharf and 3593001 19 Eagle Wharf (both 1 BR, same coordinates; different flat numbers, so two units, by inference). 3090701 has no ref in `prices.csv`.
  - *Question:* add them as P21+ so the sync and paid-vs-price checks cover them?
- **Vrbo copies:**
  - P11 `_7fd3…` 11 Dec 04:48:56Z (previous push 9 Dec 00:34:43Z, a gap of 52 h 14 m)
  - P12 `_386e…` 10 Dec 18:45:11Z and P13 `_3d48…` 10 Dec 18:55:30Z: pushed only after Reyhan's from-parent saves
  - P02 `_ca1c…` last pushed **24 Feb 2026**, with push on
  - *Question:* should Vrbo copies push on their own?
- **P03 is priced via Channex**: push 10 Dec 19:55:03Z, gap 24 h 54 m 24 s (intentional block).
- Unchanged from yesterday:
  - the 3 `_unmatched` Marylebone Vrbo listings are no longer in PriceLabs
  - stale `pricelabs_other` entries (P01 / P08 / P09 / P10 channex, P04 Vrbo `_20df…`, P13 Vrbo `_d0a5…` / `_125c…`)
  - P15-P19 have no PriceLabs listing
  - id_map notes for P14 ("min 500 base 525"; PriceLabs 565/565) and P20 ("min 220 base 350"; PriceLabs 180/330)

**M6. Floor and ceiling** (`kpi_pack.json` `bounds`, 60-night price files; the 180-night share is NOT CHECKED)
- 0% at min and 0% at max on P04, P05, P06, P11, P13 and P20. **P14 is 100% at min** (60/60).
- `bounds` is null for P12 and for the unmapped listings.

**M7. Base vs market** (`data/snapshots/2026-12-10/market.csv`, 10 Dec rows, bedroom-matched)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| EW13 / EW19 (1 BR) | 295 | 171 / 208 | +72.5% / +41.8% |
| P12 | 299 | 204 / 241 | +46.6% / +24.1% |
| P20 | 330 | 251 / 309 | +31.5% / +6.8% |
| P13 | 270 | 214 / 266 | +26.2% / +1.5% |
| Scott Ellis (3 BR) | 450 | 376 / 474 | +19.7% / -5.1% |
| P04 | 200 | 170 / 210 | +17.6% / -4.8% |
| P11 | 286 | 293 / 324 | -2.4% / -11.7% |
| P05 (4 BR) | 550 | 564 / 695 | -2.5% / -20.9% |
| P01 | 253 | 260 / 326 | -2.7% / -22.4% |
| P06 | 357 | 412 / 526 | -13.3% / -32.1% |
| P14 | 565 | UNKNOWN (no row in market.csv) | - |

**M8. PriceLabs min/base/max vs info pack (`build/properties.py`)**
- Unchanged from yesterday (no change to either side). All mins match except P14 (pack 400, PriceLabs 565).
- Every PriceLabs max is above the pack max (for example P05 3,500 vs 780; P13/P12/P04 2,000 vs 380/400/450).
- Base differences: P01 253/230, P04 200/220, P05 550/455, P06 357/340, P09 176/160, P11 286/260, P12 299/270, P13 270/235, P14 565/475.
- The pack is probably out of date.

**M9. DSOs that pin prices** (live for P04, P20 and EW19 today; others from logs and yesterday's lists)
- Premiums:
  - P05 21 / 29 Dec +300%
  - P20 26 Dec +100% min 1; 14-16 Dec +2%; 17-18 Dec +5%
  - P06 +15% on 17 Dec-3 Jan (25 Dec +20%), **+10% on 12-16 Dec** (new)
  - P11 25 Dec +9%; P12 25 Dec +9% and 26 Dec +5%
  - EW13 24-26 Dec +10/+15/+10%
  - EW19 31 Dec +15%, 23-26 and 29-30 Dec +5%
  - Scott Ellis 31 Dec +10%
- Discounts:
  - **P13 13-18 Dec -2%** (new); P13 2 Jan-28 Feb -5%
  - **P12 10-20 Dec -2%** (new); P12 2 Jan-28 Feb -5%
  - P04 2-31 Jan -5%, 1-28 Feb -2% min 4, 11-12 / 16-19 / 24-26 Dec -5%, 27-31 Dec -5% (min 5-7)
  - P20 1-31 Jan -5%, 1-28 Feb -2% min 4, 21-25 Dec -5%
  - P11 2 Jan onward -5%; Scott Ellis 4 Jan onward -4%
  - EW13 / EW19 3-31 Jan -2%
- Floors: P14 min = base £565; P20 min £180.

Data gaps:
1. The cause of the P04/P20 push at 10 Dec 08:01:09Z and the P05 push at 18:40:20Z (no log entry), and whether daytime-pushed listings are left out of the nightly run: NOT CHECKED (support). There was no live check after this run's reads, so whether P04/P20 were pushed before their 24 h mark (08:01:09Z) is NOT CHECKED.
2. PriceLabs = Smoobu is not verified for 3090701, Scott Ellis, EW13 and EW19 (no Smoobu column in `prices.csv`).
3. The Scott Ellis stay total and its rate plan in Smoobu: NOT CHECKED (unmapped; not in `reservations.csv`). The total here is an estimate from the PriceLabs ADR.
4. Forecasts in (c) are estimates. The 31-60-day bands for P12, P13 twin, P05, P20 and EW13/EW19 were not read. P20's 0-15-day level was not read.
5. Previous DSO values for P12 10-20 Dec are not visible (the logs show only the new value).
6. Whether SEG / 3090701 were Market Driven before 10 Dec: UNKNOWN (customization changes are not in `get_user_logs`). Occupancy profile not read for P14, P02, P07 and P01/P08-P10. Booking Recency Factor read only for P13 x2.
7. 180-night floor/ceiling shares: NOT CHECKED (price files cover 12 Dec-9 Feb). No 11 Dec market.csv; `market_percentiles` is null on every ref.
8. Process: the `get_customizations` calls for 2699998 and 3547481 were sent in one message (rule breach; both read-only).
