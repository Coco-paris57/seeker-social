## PriceLabs audit (D = 2026-12-14)

**Sources**
- Snapshot `data/snapshots/2026-12-14/`: `raw/listing_data.json` (saved 06:54:09Z), 19 `raw/prices_*.json` (15 Dec-12 Feb), `prices.csv`, `listings.csv`, `reservations.csv`. The baseline is `data/snapshots/2026-12-13/` and `reports/2026-12-13/sections/pricelabs.md`.
- Market: `data/snapshots/2026-12-13/market.csv` (rows pulled 13 Dec 07:06-07:09Z). There is no 14 Dec market.csv. `kpi_pack.json` has `missing.market` = "empty", and `market_percentiles` is null on every ref.
- KPI pack `reports/2026-12-14/kpi_pack.json`:
  - `sync_issues` is empty on every ref.
  - `bounds` is present for P04, P05, P06, P11, P13, P14 and P20.
- **Live PriceLabs reads on 14 Dec.** All were read-only and returned status 200. I made one call per message, 23 calls in total, none in parallel:
  - `get_user_logs`: listing, then group, then account (13-14 Dec)
  - `get_listing_prices` with `reason`, one date each:
    - 3064856: 3 Jan and 15 Dec
    - 3090701: 3 Jan and 22 Dec
    - 3588993: 31 Dec and 2 Jan
    - P03 Channex: 28 Dec
    - 3166592: 21 Dec
    - 3064196: 13 Jan
  - `get_customizations`:
    - occupancy-based adjustment and booking factor (`toggled_on` false) on 3090701 and 3064856
    - all customizations on 3267077
  - `get_listing_date_overrides`: 3562176, 3547481, 3288517, 3593000, 3588993, 3593001, 3064856, 3064196
- **Not called:** any write, sync, refresh or nudge tool. Smoobu was not read live.

### First questions answered

**(a) Who changed what since 13 Dec 06:00Z, and what caused the 15:52-16:37Z push wave**

- **Listing log: 37 entries after 06:00Z, all by Reyhan, all on 13 Dec between 16:30:10Z and 16:37:09Z.** The 12 entries from 01:31-01:44Z were covered yesterday. The log has 49 entries in total for 13-14 Dec and none on 14 Dec.
- **Group log: 0 entries. Account log: 0 entries.**
- The logs show **no base, min or max change** after 06:00Z. `listing_data.json` shows base, min and max identical to 13 Dec on all 23 listings.
- The logs do not record customization or profile changes. The live reads show **no change** on the 3 listings read (see (e)).

| Time (Z, 13 Dec) | Listing | DSO saved (live list confirms) |
|---|---|---|
| 16:30:10 / 16:30:21 | P12 2699998 (+Vrbo copy) | 15-17 Dec **-4% min 3** (was -2%); 21-23 Dec **min 3** (no price) |
| 16:31:00 / :07 / :34 / :44 | P11 3064196 (+Vrbo copy) | 14-16 Dec **-2% min 3**; 23 Dec **min 3**; 3-7 Jan and 10-14 Jan **-6% min 3** (were -5%) |
| 16:32:16 / :23 / :34 / :45 | P13 3064856 (copied to **3090701** and Vrbo `_3d48…` as "from parent") | 13-16 Dec **-5% min 3** (was -2% min 2); 17-18 Dec **min 2, no price** (the -2% is removed); 3-7 Jan and 10-14 Jan **-6% min 3** (were -5%) |
| 16:33:15 | P05 3166592 | 4-7 Jan **-4% min 3** |
| 16:33:40 / :54 | P06 3288517 | 13 Dec DSO (min 4) removed, then 13 Dec +2% min 3 (a past date) |
| 16:34:20 / :29 | P20 3547481 | 3-7 Jan and 10-14 Jan **-6% min 3** (were -5%) |
| 16:34:59-16:35:27 | P04 3562176 | 13 Dec -3% min 3 (past); **20-21 Dec -3% min 3 (new)**; 4-7 Jan and 10-14 Jan **-6% min 3** (were -5%) |
| 16:35:48 / :53 | Scott Ellis 3588993 | 29-30 Dec **+20% -> +10% min 4**; 31 Dec **+30% -> +20% min 4** |
| 16:36:22 / :31 | EW13 3593000 | 3-7 Jan and 10-14 Jan **-4% min 3** (were -2%) |
| 16:36:58-16:37:09 | EW19 3593001 | 14-17 Dec **-2% min 3**; 29-30 Dec **+10% min 4**; 31 Dec **+20% min 4** |

- **Trigger of the 16:30-16:37Z wave: Reyhan's saves.** Each listing was pushed 16-28 s after its last save:

| Listing | Last save | Push |
|---|---|---|
| P12 | 16:30:21 | 16:30:51 (Vrbo copy 16:31:12) |
| P11 | 16:31:44 | 16:32:09 (Vrbo copy 16:33:05) |
| P13 3064856 / 3090701 | 16:32:45 | 16:33:10 / 16:33:14 (Vrbo copy 16:40:23) |
| P05 | 16:33:15 | 16:33:36 |
| P06 | 16:33:54 | 16:34:11 |
| P20 | 16:34:29 | 16:34:45 |
| P04 | 16:35:27 | 16:35:43 |
| SEG | 16:35:53 | 16:36:10 |
| EW13 | 16:36:31 | 16:36:53 |
| EW19 | 16:37:09 | 16:37:37 |

  It was **not a Sync Now.** No account or group entry exists, and the log has no sync action type.
- **P03 Bayswater (Channex) push at 15:52:04Z (refreshed 15:52:01Z): no log entry of any type. Cause: UNKNOWN.** It is 38 minutes before Reyhan's first save.
- **The P13 booking did not trigger a push on its own.** P13 was pushed only after Reyhan's P13 save, at 16:33:10Z. The 16:33 refresh already counts the booking (next-7 occupancy 0% -> 71%). The booking time is not in `reservations.csv` (date only), so whether Reyhan's P13 edits came after the booking is **NOT CHECKED**.

**(b) t-pl-push-1811, day 27** (`raw/listing_data.json` 13 vs 14 Dec; ages at 07:00Z)

- **Only 7 listings were pushed overnight, all of them fully blocked or closed units:**

| Listing | Push 14 Dec | Push-to-push gap |
|---|---|---|
| P02 2999946 | 00:13:23Z | **24 h 00 m 36 s** |
| P08 3318167 | 05:15:09Z | 23 h 55 m 04 s |
| P07 3288427 | 05:26:07Z | 23 h 54 m 09 s |
| P10 3318177 | 05:26:27Z | 23 h 54 m 11 s |
| P01 3320302 | 05:26:28Z | 23 h 54 m 04 s |
| P09 3318172 | 05:27:39Z | 23 h 54 m 18 s |
| P14 3267077 | 05:30:32Z | 23 h 54 m 25 s |

- **12 of 19 were not pushed or refreshed since 13 Dec 15:52-16:37Z:** P03 (Channex), P12, P11, P13 x2, P05, P06, P20, P04, SEG, EW13, EW19. This repeats yesterday's pattern: listings pushed in the daytime miss the next nightly wave. There was **no unlogged 06:45Z-08:01Z catch-up push this morning** before the 06:54Z snapshot.

**Verdicts, 18 Smoobu listings:**
- **Strict rule (b)** (pushed this morning by 07:00Z **and** gap under 24 h): **FAIL, sixth night running. 6/18 pass** (P08, P07, P10, P01, P09, P14), all blocked or pinned units. P02 fails by **36 s**. **Count stays 0 of 3.**
- **Redefinition as written** (last push by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu):
  - **Reading "gap" as age at 07:00Z: PASS 18/18.** The oldest is P12 at 14 h 29 m 09 s.
  - **Reading "gap" as push-to-push: FAIL 2/18:**
    - SEG: 12 Dec 08:01:19Z -> 13 Dec 16:36:10Z = **32 h 34 m 51 s**
    - EW19: 12 Dec 08:01:15Z -> 13 Dec 16:37:37Z = **32 h 36 m 22 s**
    - The others range from 9 h 45 m 21 s (P12) to 24 h 00 m 36 s (P02).
  - PriceLabs = Smoobu holds on all 14 compared listings (0 open nights more than £2 apart, `prices.csv`). It is **not verified** for 3090701, SEG, EW13 and EW19 (no Smoobu column).
- **With "refreshed since 00:00Z": FAIL 11/18** (12/19 including P03).
- **Price effect of the missed refresh** (measured):
  - **13 Jan did not step into the 16-30-day band.** P11 13 Jan is still on the 31-60-day band (Occupancy **-15%**, DSO -6%) = **£159** (`reason`, last refreshed 16:32:08Z). Yesterday's estimate with the 16-30-day step was about £168-170 (estimate). P04 £138, P13 £172 and 3090701 £163 also only moved by the DSO -5% -> -6% change.
  - 28 Dec (EW13 £262) is unaffected, because it was already at -20%.

**(c) Every change since 13 Dec 06:00Z, with factors** (`reason`; open-night sums are from `prices.csv` 13 vs 14 Dec)

- **P13 3064856, 3-14 Jan, 149 -> 162 on 3 Jan (+8.7%): the Booking Recency factor dropped out after the 13 Dec booking.** It was not switched off.
  - 3 Jan today: Seasonality -14% (£232), Demand -7% (£215), Occupancy **-20%** (£172), DSO **-6%** = **£162**. There is **no Booking Recency line** (yesterday: -9% on 10-11 Jan).
  - `get_customizations`: booking factor **on, "default"** (5% after 15 days without a booking, up to 15% at 45 days). The 13 Dec booking reset the 15-day clock (inference from the setting text plus the missing factor).
  - Reyhan's -5% -> -6% DSO offsets about 1%.
  - Open 3-14 Jan: **£1,859 -> £1,969 (+£110)**. 12-14 Jan are -1% (DSO only).
- **P13 3090701, 3 Jan 156 -> 169:** Seasonality -14%, Demand -7%, Occupancy **-16%** (Market Driven) (£180), DSO -6% = £169. There is no recency line.
  - **Booking Recency on 3090701 is still on, "default".** Yesterday's t-p13-recency-0512 proposal was **not actioned**.
  - Open 3-14 Jan: **£1,909 -> £2,024 (+£115)**.
  - Twin gap in January: 3090701 is about £7 per night above 3064856 (169 vs 162 on 3 Jan; -16% vs -20% occupancy). Over 41 open nights: £7,091 vs £7,301.
- **P13 3064856 15 Dec-2 Jan +33 to +40%; 3090701 22-28 Dec +50%: occupancy-driven, on nights that cannot be sold.**
  - 3064856 15 Dec: Seasonality -4%, Demand -7%, **Occupancy +0%** (was -20%), DSO **-5%** (Reyhan; was -2%) = **£229**. `availability` -1; `user_price` -1 on 15-21 Dec because the twin is booked.
  - 3090701 22 Dec (Blocked): Seasonality 0%, Demand -3%, **Occupancy +10%** (was -20%), DSO -2% = £282.
  - Next-30 occupancy is 40% -> **63%**. **No revenue effect:** every night from 15 Dec to 2 Jan is booked or blocked on one twin and closed on the other.
- **P13 stay 15-22 Dec (Airbnb, booked 13 Dec), £89.01 per night room:**
  - PriceLabs price at the time (13 Dec 06:45Z refresh; `raw/prices_3090701.json` 13 Dec; today's `booked_price` is identical) was **172 / 174 / 180 / 189 / 211 / 198 / 197 = £1,321**, min stay **2**.
  - DSOs in force: **-2%** on 15-18 Dec (set 10 Dec) and **+5%** on 19-21 Dec (set 2 Dec). Reyhan's -5% min 3 on 13-16 Dec was saved at 16:32:16Z, after the 06:45Z prices and probably after the booking (booking time NOT CHECKED).
  - Room £623.06 = **47.2%** of £1,321 (-£697.94). With the 15% weekly discount it would be £1,122.85 (-£499.79).
  - **£89.01 is below the PriceLabs min of £110.** No PriceLabs price, DSO or floor could have produced it, so the discount happened outside PriceLabs: Airbnb special offer, stacked promotions, a manual Smoobu or Airbnb rate, or an inquiry offer. **Which one: NOT CHECKED here.**
- **Scott Ellis 29-31 Dec -9 to -11%: Reyhan's DSO cuts.**
  - 31 Dec: Seasonality -6%, Demand +51%, Occupancy +10%, DSO **+20%** (was +30%) = **£843** (was 939).
  - 29-31 Dec open **£2,706 -> £2,434 (-£272)**, min 4.
  - **2 Jan 541 -> 622 (+15%):** Seasonality -7%, **Demand +35%**, Occupancy +10%. There is no price DSO, only a min-2 override. Engine-driven; yesterday's factor mix was not read.
  - 1 Jan 689 -> 631 (no price DSO). Net 1-2 Jan **+£23**.
- **EW19 29-31 Dec: DSO +20/+20/+30% -> +10/+10/+20%** (log). 30-31 Dec open 341 -> 313 and 370 -> 341 (-8%); 29 Dec is booked. `reason` was not read; the log explains about -8%.
- **P03 Bayswater 28 Dec 524 -> 470 (numbers only; intentional block):** Seasonality -2%, Demand +49%, Occupancy +0%, no DSO. Market-driven; unavailable.
- **P14 3267077 (numbers only):**
  - Base 565 = min 565, max 2000, recommended 523.
  - **Every PriceLabs factor is off except last-minute:** seasonality, demand, occupancy, booking factor, day-of-week, far-out, weekly and monthly are all off at listing level. Last-minute prices are on at **-25% within 30 days (gradual)**, which the £565 floor overrides.
  - Min stay 3 weekday / 4 weekend within 60 days, 4/5 within 120, 5/7 within 250-365; 2 before an unavailable night.
  - 60/60 open nights at £565 = **£33,900**. Occupancy 0/0/0% (market next 30: 36%).
- **P05 21 Dec £1,988 and 29 Dec £2,229, min 1: the orphan rule and Reyhan's +300% DSO both apply.**
  - 21 Dec: Seasonality +8%, Demand 0%, **Orphan Day Price Factor -20%** (£497), Occupancy +0%, **DSO +300%** = **£1,988**. Min stay "1 (Listing Override)".
  - The £1,991 / £2,232 in the brief are `user_price`. The pushed `price` and Smoobu hold **£1,988 / £2,229** (`prices.csv`).
- **Other Reyhan saves at 16:30-16:37Z, with their effect on open nights:**
  - P12 15-17 Dec **£637 -> £625**; 21-23 Dec £683 -> £668
  - P11 15-16 Dec £362 -> £354; 23 Dec 224 -> 220; 3-7 Jan £824 -> £816; 10-14 Jan £806 -> £797
  - P05 4-7 Jan **£1,566 -> £1,531 (-£35)**
  - P20 3-7 Jan £1,068 -> £1,058; 10-14 Jan £1,011 -> £998
  - P04 **20-21 Dec £335 -> £325**; 4-7 Jan £574 -> £569; 10-14 Jan £710 -> £703
  - EW13 3-7 Jan £934 -> £914; 10-14 Jan £894 -> £876
  - EW19 15-17 Dec £627 -> £618
  - **Every one of these is a new or deeper PriceLabs discount. Confirm or revert** (Corentin's direction: cut PriceLabs discounts).

*Reyhan's open items (live DSO lists, 14 Dec):*
- **a-reyhan-1312, all still live:**
  - **P04 22-23 Dec +2% min 2** (`updated_at` 13 Dec 01:35:50Z; 169/171, min 2): conflicts with `policy.json` `listing_facts.P04.min_stay_rule`
  - **P20 14-16 Dec -2% min 3** (01:32:41Z; 15-16 Dec 260/244)
  - **P06 12-16 Dec +5%** (14-16 Dec min 2; 15-16 Dec 297/296)
  - **EW13 16 Dec fixed £400 min 1** (01:44:02Z; `prices.csv` £400, available)
- **a-reyhan-1112, changed:**
  - SEG and EW19 NYE premiums are **reduced** to +10/+10/+20% (13 Dec 16:35-16:37Z)
  - **SEG 31 Dec min 4 still live** (also 29-30 Dec)
- **January cuts, still live and partly deepened:**
  - P20 1-31 Jan -5% (**-6%** on 3-7 and 10-14 Jan)
  - P04 2-31 Jan -5% (**-6%** on 4-7 and 10-14 Jan)
  - P11 from 2 Jan -5% (**-6%** on 3-7 and 10-14 Jan)
  - EW13 -2% (**-4%** on 3-7 and 10-14 Jan); EW19 3-31 Jan -2% (unchanged)
  - P13 -5% (**-6%** on 3-7 and 10-14 Jan)
  - P05 **4-7 Jan -4% (new)**
- **Also still live:**
  - P04 14-15 Dec min 2 (15 Dec £154 open)
  - P20 26 Dec +100% min 1 (£510)
  - Scott Ellis 4 Jan-12 Feb -4%

**(d) Forecast for tomorrow, 15 Dec** (estimates; assumes the listing is refreshed tonight and occupancy does not change. If it is not refreshed, nothing moves, as happened today.)
- **29 Dec enters the 0-15-day band.** Open only on:
  - P05 £2,229 (min 1): NOT ESTIMATED (0-15-day factor not read)
  - SEG £818 (min 4, Market Driven): NOT ESTIMATED
  - P14 £565 (pinned)
- **14 Jan enters the 16-30-day band:**
  - **P11 £161 -> about £170** (199 x 0.90 x 0.94; the 31-60-day band is -15% today)
  - P13 3064856 £173 and 3090701 £164: NOT ESTIMATED (14 Jan factors not read). The 16-30-day band on 3 Jan is -20% / -16%.
  - P20 £208 -> about £208 (yesterday: -10% on both bands)
  - EW19 £175 -> about £175 (about -15% on both bands)
  - P04 £141, EW13 £172: NOT ESTIMATED
- **Yesterday's forecast vs actual (no refresh happened):**
  - **P11 13 Jan £159 vs about £170**
  - **P04 £138 vs about £148**
  - **P13 3064856 £172 vs about £149** (recency reset; no band step)
  - P20 £210 vs about £213
  - EW19 £178 vs about £178 (on target)
  - EW13 28 Dec £262 vs about £263 (on target)

**(e) Profiles, P13, P05, P14** (numbers only)
- **P13 3064856: Aggressive.**
  - 0-15 days: -30% to 0%
  - 16-30 days: -20% to +10%
  - 31-60 days: -15% to +20%
  - Booking factor on, default
- **P13 3090701: Market Driven.** Booking factor on, default. **Unchanged since 13 Dec on both.**
- **P13 base £270 on both twins vs recommended £250:** **+8.0%** (unchanged).
- **P05 base £580 vs recommended £536:** **+8.2%** (unchanged since Reyhan's 13 Dec 01:31Z save).
- **P14:** base £565 = min £565 vs recommended £523: **+8.0%**. Settings as in (c).

---

### CRITICAL

**C1. t-pl-push-1811, day 27: strict rule (b) FAILED for the sixth night running (6/18). 12 of 19 listings were not pushed or refreshed overnight.**
- Strict pass: P08, P07, P10, P01, P09, P14 (blocked or pinned units only). P02 fails at **24 h 00 m 36 s**.
- Last push 13 Dec 15:52-16:37Z, all daytime: P03, P12, P11, P13 x2, P05, P06, P20, P04, SEG, EW13, EW19. 11 of these were triggered by Reyhan's saves; P03 has no log entry.
- Redefinition: **18/18 by age**, **16/18 push-to-push** (SEG 32 h 34 m 51 s, EW19 32 h 36 m 22 s). **Refresh clause: 7/18.**
- Measured effect: the 13 Jan band step was missed (P11 £159, on the 31-60-day factor of -15%).
- Source: `data/snapshots/2026-12-14/raw/listing_data.json` (`last_date_pushed`, `last_refreshed_at`); `get_user_logs`.
- **Check:** PriceLabs support (why a daytime push removes a listing from the next nightly wave; the P03 15:52Z push). Corentin: adopt the redefinition plus "refreshed since 00:00Z".

**C2. P12 Mile End is still on sale and was repriced after the handback** (`policy.json` `handbacks.P12`: last night 13 Dec, "blocked 14 Dec 2026 to 21 Oct 2027"; day 12).
- `prices.csv`: **51 open nights, 15 Dec-12 Feb, £10,845**, all with a Smoobu rate.
- Reyhan saved P12 DSOs at 16:30:10-16:30:21Z on 13 Dec (15-17 Dec -4% min 3; 21-23 Dec min 3; pushed 16:30:51Z, plus the Vrbo copy).
- **Check:** Corentin's decision on a-p12-handback-0412. Smoobu or channel availability for P12 from 14 Dec.

### HIGH

**H1. P13 15-22 Dec stay at £89.01 per night is below the PriceLabs floor.**
- PriceLabs at booking: £1,321 for 7 nights (£188.71 average), min 2. Room £623.06 = 47.2% of that. PriceLabs min is £110.
- **The cut did not come from PriceLabs.** Check the Airbnb special offer / promotion / inquiry history for this stay (t-p13-special-offer, a-airbnb-rules).
- Source: `data/snapshots/2026-12-13/raw/prices_3090701.json`; `data/snapshots/2026-12-14/reservations.csv`.

**H2. Reyhan's 13 Dec 16:30-16:37Z batch: 37 DSO saves on 10 listings, mostly new or deeper PriceLabs discounts. Confirm or revert.**
- -6% Jan (3-7 and 10-14 Jan) on P11, P13 (and twin and Vrbo copy), P20 and P04; -4% on EW13; P05 4-7 Jan -4% (new)
- P04 20-21 Dec -3% (new)
- P12 15-17 Dec -2% -> -4%
- P11 and EW19 14-16/17 Dec -2%
- P13 13-16 Dec -2% -> -5% min 3
- SEG and EW19 NYE +20/+20/+30% -> +10/+10/+20% (SEG 29-31 Dec **-£272**)
- Source: `get_user_logs` listing; live `get_listing_date_overrides`.

**H3. a-reyhan-1312 items are still live:** P04 22-23 Dec min 2 (policy conflict), P20 14-16 Dec -2% min 3, P06 12-16 Dec +5% (recognise), EW13 16 Dec £400 min 1 (confirm intent). SEG 31 Dec min 4 is also still live.

**H4. Booking Recency is on, "default", on both P13 twins.** t-p13-recency-0512 was not actioned. The factor disappeared from 3 Jan only because the 13 Dec booking reset it; it comes back after 15 quiet days (from the setting text). **Check:** Customizations > Booking Recency Factor on 3090701 and 3064856.

**H5. The Aggressive occupancy profile is unchanged on P13 3064856** (-20% on 3 Jan vs -16% Market Driven on the twin), and on P11 (-15% on 13 Jan, 31-60-day band). **Check:** Customizations > Occupancy Based Adjustment.

### MEDIUM

**M1. Sync:** no open night where PriceLabs ≠ Smoobu by more than £2 (`prices.csv`; `kpi_pack.json` `sync_issues` empty). Not verifiable for 3090701, SEG, EW13 and EW19 (no Smoobu column).

**M2. P05 21 Dec £1,988 and 29 Dec £2,229, min 1:** orphan -20% plus DSO +300%. The pushed `price` differs from `user_price` (£1,991 / £2,232). Confirm intent (unchanged item).

**M3. Floor and ceiling** (60-night files; the 180-night share is NOT CHECKED)
- P14 **60/60 at min** (100%).
- **EW19 5/52 at the £165 min (9.6%): 4, 7, 10, 11 and 12 Jan** (yesterday 3 nights).
- 0% at max everywhere.

**M4. Min stay** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Min 1:**
  - P05 21 and 29 Dec
  - P20 26 Dec
  - EW13 16 Dec
- **Gaps:**
  - **P04 20-23 Dec** (4 nights: 163/162 min 3, 169/171 min 2)
  - P06 24-26 Dec 380/405/410 (min 3/2/2)
  - **P11 23-25 Dec 220/214/236** (min 3 on 23 Dec, new, then 2/2)
  - P11 15-18 Dec 174/180/194/227 (min 3/3/2/2)
- **Min 4+ within 60 days** (`prices.csv`):
  - SEG 11 nights (29-31 Dec)
  - EW19 15 nights (30 Dec-2 Jan, weekends)
  - EW13 12 nights (28 Dec min 6)
  - P14 25 nights
  - P04 1-12 Feb
  - P20 7-12 Feb
  - P13 x2 on 5-7 and 12 Feb
- `kpi_pack.json` `gaps`: empty.

**M5. Listing hygiene** (`listing_data.json` vs `data/id_map.json`)
- 23 PriceLabs listings, all push on.
- **3090701 receives P13 DSOs as "Copied from parent listing" 3064856** (log): the twins are linked in PriceLabs.
- Vrbo copies were pushed after Reyhan's saves: P12 `_386e…` 16:31:12Z, P11 `_7fd3…` 16:33:05Z, P13 `_3d48…` 16:40:23Z.
- P02 `_ca1c…` was last pushed 24 Feb 2026, with push on.
- Not in id_map: Scott Ellis, EW13, EW19, and 3090701 as a ref.
- Unchanged: P03 is priced via Channex; P15-P19 have no PriceLabs listing.

**M6. Base vs market** (`data/snapshots/2026-12-13/market.csv`, 13 Dec rows, bedroom-matched; vs P50 / vs P75)
- EW13 / EW19 1 BR 295 vs 173 / 211: **+70.5% / +39.8%**
- P12 299 vs 204 / 245: +46.6% / +22.0%
- P20 330 vs 251 / 312: +31.5% / +5.8%
- P13 270 vs 217 / 261: +24.4% / +3.4%
- SEG 450 vs 376 / 480: +19.7% / -6.3%
- P04 200 vs 172 / 213: +16.3% / -6.1%
- **P05 580 vs 568 / 688: +2.1% / -15.7%**
- P11 286 vs 295 / 327: -3.1% / -12.5%
- P01 253 vs 262 / 320: -3.4% / -20.9%
- P06 357 vs 417 / 527: -14.4% / -32.3%
- P03 323 vs 463 / 532: -30.2% / -39.3%
- P14: UNKNOWN (no row)

**M7. PriceLabs min/max vs info pack:** unchanged from 13 Dec. The P05 base is 580 vs pack 455, and P14's min is 565 vs pack 400. The pack (last changed 21-22 Oct) is probably out of date.

Data gaps:
1. Time of the P13 booking on 13 Dec (`reservations.csv` has the date only), so the order relative to Reyhan's 16:32Z P13 edits is NOT CHECKED. The source of the £89.01 rate (Airbnb offer or promotion) is NOT CHECKED.
2. Cause of the P03 Channex push at 13 Dec 15:52:04Z: UNKNOWN (no log entry).
3. Whether the 12 daytime-pushed listings get a catch-up push later today: NOT CHECKED (snapshot at 06:54Z).
4. Sync not verifiable for 3090701, SEG, EW13 and EW19 (no Smoobu column in `prices.csv`).
5. The SEG 2 Jan +15% split by factor: yesterday's factors were not read. The EW19 29-31 Dec `reason` was not read (the log explains the move).
6. Forecasts are estimates. 29 Dec 0-15-day factors (P05, SEG) and 14 Jan factors (P13 x2, P04, EW13) were not read.
7. No 14 Dec market.csv; `market_percentiles` null. 180-night floor/ceiling: NOT CHECKED. The P12, P05 and P06 DSO lists were not read in full after 3 Jan (the log is the source for P12 and P05).
8. Customization changes are not in `get_user_logs`. Profiles were read live on 3 listings only today.
