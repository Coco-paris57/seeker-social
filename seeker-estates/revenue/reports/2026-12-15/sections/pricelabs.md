## PriceLabs audit (D = 2026-12-15)

**Sources**
- Snapshot `data/snapshots/2026-12-15/`: `raw/listing_data.json` (saved 06:54Z), 19 `raw/prices_*.json` (16 Dec-13 Feb), `prices.csv`, `listings.csv`, `reservations.csv`. The baseline is `data/snapshots/2026-12-14/` and `reports/2026-12-14/sections/pricelabs.md`.
- Market: `data/snapshots/2026-12-14/market.csv`, the latest row per ref and bedroom count. There is no 15 Dec market.csv. `kpi_pack.json` `missing.market` = "empty", and `market_percentiles` is null on every ref.
- KPI pack `reports/2026-12-15/kpi_pack.json`:
  - `sync_issues` is empty on every ref.
  - `bounds` is present for P04, P05, P06, P11, P13, P14 and P20 (P12 is not included).
  - `gaps` is empty.
- **Live PriceLabs reads on 15 Dec.** All were read-only and returned status 200. I made one call per message, 21 calls in total, none in parallel:
  - `get_user_logs`: listing, then group, then account (14-15 Dec)
  - `get_listing_prices` with `reason`, one date each:
    - P05: 4 Jan and 29 Dec
    - P11: 4 Jan
    - EW13: 10 Jan
    - P20: 3 Jan
    - Scott Ellis (SEG): 29 Dec and 8 Feb
    - P12: 27 Dec
  - `get_listing_date_overrides`: P05, P11, SEG, EW13, P04, P20, EW19, P06, P12
  - `get_customizations` (`toggled_on` false): 3064856, 3090701, P05, P14
- **Not called:** any write, sync, refresh or nudge tool. Smoobu was not read live.

### First questions answered

**(a) Who changed what since 14 Dec 06:00Z, and what caused the 18:38-18:47Z wave and the P03 16:50Z push**

- **Listing log: 21 entries, all by Reyhan (user 209350), all on 14 Dec between 18:38:28Z and 18:46:34Z.** There is nothing on 14 Dec before 18:38Z and nothing on 15 Dec.
- **Group log: 0 entries. Account log: 0 entries.**
- There is **no base, min or max change**: `listing_data.json` shows base, min and max identical to 14 Dec on all 23 listings.
- **No customization or profile change** on the 4 listings read (see (e)). The logs do not record customizations.
- **The saves came from two IP addresses, interleaved within seconds** (same account):
  - an IPv4 address (redacted): P12, P05, P04, EW19
  - an IPv6 address (redacted)…: P11, P13, P06, P20, SEG, EW13
  - Example sequence: 18:38:28 P12 (IPv4), 18:38:56 P11 (IPv6), 18:39:23 P13 (IPv6), 18:39:45 P05 (IPv4).
  - **Question:** two devices or sessions, or two people on Reyhan's login?

| Save (Z, 14 Dec) | Listing | DSO saved (live list confirms) | Was |
|---|---|---|---|
| 18:38:28 | P12 2699998 (+Vrbo `_386e…` from parent) | **15-17 Dec -5% min 3** | -4% min 3 |
| 18:38:56 | P11 3064196 (+Vrbo `_7fd3…`) | **14-16 Dec -4% min 3** | -2% min 3 |
| 18:39:23 | P13 3064856 (copied to 3090701 and Vrbo `_3d48…`) | 14 Dec +50% min 1 (same-night; no stay on 14 Dec in `reservations.csv`) | - |
| 18:39:45 | P05 3166592 | 14 Dec +150% min 1 (same-night; no stay on 14 Dec) | - |
| 18:40:05 | P05 | **4-7 Jan -5% min 3** | -4% min 3 |
| 18:40:17 | P05 | **12-31 Jan -5% min 3** (DSO rows created 9 Sep, re-saved) | not in my sources |
| 18:40:48 / :59 / 18:41:04 | P06 3288517 | 14-16 Dec **min 2, no price** (+5% removed); **24 Dec +10% min 3**; 25 Dec +15% min 2 | 24 Dec +15% |
| 18:41:59 | P20 3547481 | **14-16 Dec -5% min 3** | -2% min 3 |
| 18:43:01 | P04 3562176 | **20-21 Dec -5% min 3** | -3% min 3 |
| 18:45:17 | SEG 3588993 | **29-30 Dec +5% min 4** | +10% min 4 |
| 18:45:21 then 18:45:35 | SEG | 31 Dec +10% min 4, then **+25% min 3** | +20% min 4 |
| 18:46:06 / :11 | EW13 3593000 | **17-23 Dec -2% min 3 (new)**; **25 Dec +10% min 3** | 25 Dec value: not in my sources |
| 18:46:34 | EW19 3593001 | **14-17 Dec -4% min 3** | -2% min 3 |

- **Trigger of the 18:40-18:47Z push wave: Reyhan's saves.** Each listing was pushed 21-99 s after its last save:

| Listing | Last save | Push |
|---|---|---|
| P12 | 18:38:28 | 18:40:08 (Vrbo copy 18:44:00) |
| P11 | 18:38:56 | 18:40:16 (Vrbo copy 18:45:04) |
| P13 x2 | 18:39:23 | 18:40:15 (Vrbo copy 18:44:33) |
| P05 | 18:40:17 | 18:40:42 |
| P06 | 18:41:04 | 18:41:36 |
| P20 | 18:41:59 | 18:42:48 |
| P04 | 18:43:01 | 18:43:50 |
| SEG | 18:45:35 | 18:46:04 |
| EW13 | 18:46:11 | 18:46:33 |
| EW19 | 18:46:34 | 18:46:59 |

  It was **not a Sync Now** (no account or group entry).
- **P03 Bayswater (Channex) push at 14 Dec 16:50:54Z (refreshed 16:50:50Z): no log entry of any type. Cause: UNKNOWN.** This is the second day running: 13 Dec 15:52:04Z had no entry either. It came 1 h 48 m before Reyhan's first save.
- **Reyhan's 14 Dec edits mostly run against yesterday's proposals** (`reports/2026-12-14/daily-report.md`):

| Ref | Proposed yesterday | Reyhan did |
|---|---|---|
| SEG | 29-30 Dec +20%, 31 Dec +30% min 3 | +5% / +25% min 3 |
| P05 | 4-7 Jan 0% | -5% |
| P04 | 20-21 Dec +6% | -5% |
| P11 | 15-16 Dec +5% (darts policy) | -4% |
| P20 | 14-16 Dec hold -2% | -5% |
| EW19 | 14-17 Dec confirm or revert -2% | -4% |
| P12 | handback decision | 15-17 Dec deepened to -5% |

**(b) t-pl-push-1811, day 28** (`raw/listing_data.json` 14 vs 15 Dec; ages at 07:00Z)

- **7 listings were pushed overnight, all fully blocked or pinned units:**

| Listing | Push 15 Dec | Push-to-push gap |
|---|---|---|
| P02 2999946 | 00:12:57Z | 23 h 59 m 34 s |
| P08 3318167 | 05:08:29Z | 23 h 53 m 20 s |
| P07 3288427 | 05:24:46Z | 23 h 58 m 39 s |
| P10 3318177 | 05:25:06Z | 23 h 58 m 39 s |
| P01 3320302 | 05:25:06Z | 23 h 58 m 38 s |
| P09 3318172 | 05:25:41Z | 23 h 58 m 02 s |
| P14 3267077 | 05:28:24Z | 23 h 57 m 52 s |

- **11 of 18 Smoobu listings (12/19 with P03) were not pushed or refreshed after 14 Dec 16:50-18:47Z.** These are all the listings Reyhan saved, again skipped by the nightly wave: P12, P11, 3064856, 3090701, P05, P06, P20, P04, SEG, EW13, EW19. It is the same pattern as 13 and 14 Dec.
- **Measured 13 Dec -> 14 Dec push-to-push gaps for those 11: 26 h 07 m 01 s (3090701) to 26 h 09 m 54 s (SEG).** P03 is 24 h 58 m 50 s. These are upper bounds: a push between the 14 Dec 06:54Z snapshot and 18:38Z would be overwritten and not visible.

**Verdicts, 18 Smoobu listings:**
- **Strict rule (b)** (pushed this morning by 07:00Z **and** gap under 24 h): **FAIL, seventh night running. 7/18 pass** (P02, P08, P07, P10, P01, P09, P14), all blocked or pinned. P02 passes today (23 h 59 m 34 s). **Count stays 0 of 3.**
- **Redefinition as written** (last push by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu):
  - **Reading "gap" as age at 07:00Z: PASS 18/18.** The oldest is P12 at 12 h 19 m 52 s.
  - **Reading "gap" as push-to-push: FAIL 7/18.** All 11 daytime listings are at 26 h 07-10 m.
  - PriceLabs = Smoobu: 0 open nights more than £2 apart on the 14 listings with a Smoobu column (`prices.csv`). It is **not verified** for 3090701, SEG, EW13 and EW19 (no Smoobu column; the Dispatcher's byte check is separate).
- **With "refreshed since 00:00Z": FAIL 7/18** (7/19 including P03).
- **Measured price effect: none missed today.** The 14 Dec 18:4xZ refresh already moved 13 Jan into the 16-30-day band. P02, refreshed at 00:12Z, already stepped 14 Jan (153 -> 139). **The 11 daytime listings have not stepped 14 Jan or 30 Dec** (see (d)).

**(c) Every change since 14 Dec 06:00Z, with factors** (`reason`; open-night sums are 14 vs 15 Dec `prices.csv`)

- **P05 +10% to +12% on every night from 29 Dec to 12 Jan: engine-driven. It was not a DSO removal, a profile change or a base change.**
  - **The DSOs went the other way:** 4-7 Jan **-4% -> -5%**, plus 12-31 Jan -5% re-saved. Base is still 580.
  - **8-9 Jan** (DSO **-2% unchanged since 2 Dec**) rose **398 -> 442 (+11.1%)** and 402 -> 449.
  - Profile: **Aggressive, unchanged**. Booking Recency is on (default). The last P05 booking was made on 8 Dec (`reservations.csv`), so recency is not active either day. No booking was made on 14 Dec.
  - **4 Jan now:** Seasonality -20% (£464), Demand (Conservative) -3% (£452), Occupancy +0% (£452), DSO -5% = **£429**. The pre-DSO price went from about £405 (389 / 0.96) to £452 (**+11.6%**).
  - **29 Dec now:** Seasonality +4% (£601), **Demand +28%** (£770), Orphan -20% (£616), Occupancy +0%, DSO **+300%** = **£2,463**. Min stay is "1 (Listing Override)". The pre-DSO price went from about £557 to £616 (+10.6%).
  - Whether the move is in seasonality, demand or occupancy cannot be split: the 14 Dec factors were not read.
  - **Effect:** open 4-11 Jan **£3,098 -> £3,434 (+£336)**; 29 Dec **+£234**; all common open nights **£13,473 -> £13,960 (+£487)**.
  - 13 Jan onward is down 2-3% (13 Jan 427 -> 416, booked) under the re-saved -5%.
- **P11 4-11 Jan -5% to -6%: engine, not a new DSO.** The January DSOs are unchanged (3-7 and 10-14 Jan -6%, saved 13 Dec 16:31Z; 8-9 Jan -5%, saved 7 Dec). 8 Jan fell 181 -> 170 under the unchanged -5%.
  - 4 Jan: Seasonality -25%, Demand -11% (£189), **Occupancy -15%** (£161), DSO -6% = **£151**.
  - Yesterday's 16-30-day band was -10% (14 Dec forecast basis), so the step is -10% -> -15%. Next-30 occupancy is 43% -> 40%.
  - Open 3-14 Jan **£1,977 -> £1,883 (-£94)**.
- **EW13 3-12 Jan -6% to -7%: engine, not a new DSO.** The DSO is -4% (saved 13 Dec 16:36Z, unchanged).
  - 10 Jan: Seasonality -26%, Demand -8% (£201), **Occupancy -15%** (£171), DSO -4% (£164) -> **min £165 applied**. Next-30 occupancy is 37% -> 33%.
  - Open 3-12 Jan **£1,823 -> £1,710 (-£113)**.
  - **10 and 11 Jan are at £165.**
  - 27 Dec 227 -> 264 (+16%) under an unchanged +5% DSO: engine (not read).
- **P20 3-5 Jan -5% to -6%: engine.** 3 Jan: Seasonality -18%, Demand -10%, **Occupancy -15%** (£208; was -10% on both bands per 14 Dec), DSO -6% (unchanged since 13 Dec) = **£196**. Open 3-5 Jan **£645 -> £607 (-£38)**.
- **Scott Ellis:**
  - **29 Dec 818 -> 701 (-14%):** Seasonality -6%, Demand +57% (£661), **Occupancy +1%** (£667; was +10% in the 16-30-day band), **DSO +5%** (Reyhan; was +10%).
    - Split: the DSO accounts for about -4.5% and the 0-15-day band step for about -10% (estimate).
    - `user_price` is £731 vs pushed `price` £701.
  - **30 Dec 773 -> 734 (-5%):** DSO +10% -> +5% only.
  - **31 Dec 843 -> 874 and min 4 -> 3:** Reyhan's DSO **+20% -> +25%, min 3** (18:45:35Z, after a +10% min 4 save at 18:45:21Z).
  - 29-31 Dec open **£2,434 -> £2,309 (-£125)**.
  - **7-9 Feb -6% to -8%: engine.** 8 Feb: Seasonality -23%, Demand -4%, Occupancy +3%, DSO -4% (unchanged since 7 Dec) = £328; min stay "3 (Weekday, Last Minute)". Open 7-9 Feb **£1,082 -> £1,008 (-£74)**.
- **P12 (handback):**
  - **27 Dec 259 -> 276 (+7%):** Seasonality -13%, **Demand (Moderately Conservative) +19%**, Occupancy -15%, DSO +5% (unchanged since 3 Dec). Engine.
  - **12 Feb min 4 -> 3:** only a -5% price DSO, no min-stay override, so it comes from the lead-time min-stay rule at the 60-day edge. Same rule as P03 12 Feb 4 -> 3 and P06 12 Feb 5 -> 4.
  - 13 Jan 202 -> 213 (+5.4%): 16-30-day band step.
  - 15-17 Dec -4% -> -5% (Reyhan): 16-17 Dec £420 -> £411.
- **13 Jan steps (14 Dec 18:4xZ refresh; DSOs unchanged):**
  - P04 138 -> 145 (+5.1%)
  - P12 202 -> 213
  - 3064856 172 -> 163 (-5.2%, Aggressive)
  - 3090701 163 -> 167
  - P20 210 -> 199
  - **EW19 178 -> 165 (-7.3%, = the £165 min)**
  - P11 159 -> 160
- **Other Reyhan saves, effect on open nights:**
  - P11 16 Dec £180 -> £177
  - P20 16 Dec £244 -> £238
  - EW19 16-17 Dec £418 -> £408
  - EW13 17-25 Dec (6 open) £1,239 -> £1,213
  - P04 20-21 Dec £325 -> £332 (the engine rose more than the extra -2%)
  - P06 16-26 Dec (4 open) £1,491 -> £1,504
- **P13 3064856 15-21 Dec changed from not-available to "Blocked"** in `prices.csv` (prices unchanged). There is no PriceLabs log entry; the author (Smoobu calendar) is NOT CHECKED.
- **P05 and P13, 14 Dec +150% / +50% min 1:** these were same-night premiums on an open night, now past. No stay on 14 Dec in `reservations.csv`.

*Reyhan's open items (live DSO lists, 15 Dec):*
- **a-reyhan-1412 (13 Dec batch): none reverted. Six were deepened again on 14 Dec, and one premium was raised:**
  - P12 15-17 Dec -4% -> **-5%**
  - P11 14-16 Dec -2% -> **-4%**
  - P05 4-7 Jan -4% -> **-5%**
  - P04 20-21 Dec -3% -> **-5%**
  - EW19 14-17 Dec -2% -> **-4%**
  - SEG 29-30 Dec +10% -> **+5%**; 31 Dec +20% -> **+25%, min 4 -> 3**
  - **Still live unchanged:** January -6% on P11, P20, P04 and P13 (3-7 and 10-14 Jan); EW13 -4% (3-7 and 10-14 Jan); EW19 29-30 Dec +10% and 31 Dec +20% min 4.
- **a-reyhan-1312:**
  - **P04 22-23 Dec +2% min 2: still live** (policy `listing_facts.P04.min_stay_rule` conflict)
  - **P20 14-16 Dec: replaced, -2% -> -5%**
  - **P06 +5% on 14-16 Dec: removed** (min 2 only; 16 Dec 296 -> 293)
  - **EW13 16 Dec fixed £400 min 1: still live** (£400 open)
- **a-reyhan-1112:** SEG and EW19 NYE premiums; see 1412 above. **SEG 31 Dec min 4 -> 3 is done** (yesterday's proposal); SEG 29-30 Dec min 4 is kept.
- **a-reyhan-0912:**
  - **P04 14-15 Dec min 2 still live** (15 Dec min 2; policy conflict). It lapses after tonight.
  - EW19 3-31 Jan -2% still live (3-15 Jan read)
  - P12 25 Dec +9% still live
  - P11 25 Dec +9% still live
  - EW13 25 Dec now **+10%** (14 Dec 18:46:11Z; the 9 Dec value was +15% per the 9 Dec report)
  - P05 21 / 29 Dec +300% min 1 still live (last updated 9 Nov)
  - P20 26 Dec +100% min 1 still live
- **Booking Recency on the P13 twins: still ON, "default", on both 3064856 and 3090701.** It was not switched off. The last P13 booking was made on 13 Dec, so the factor returns after 15 booking-free days, about 28 Dec (from the setting text; estimate).

**(d) Forecast for tomorrow** (estimates; they apply only if the 11 daytime listings are refreshed before tomorrow's snapshot. If not, nothing moves.)
- **30 Dec enters the 0-15-day band.** It is open only on:
  - **SEG £734 -> about £674** (734 x 1.01 / 1.10; uses the 29 Dec step from Occupancy +10% to +1%; the 30 Dec factor was not read)
  - EW19 £318 (min 4): NOT ESTIMATED (0-15-day factor not read)
  - P14 £565 (pinned)
- **14 Jan enters the 16-30-day band** (scaled by today's measured 13 Jan step on the same listing; estimates):

| Listing | Today | About | Note |
|---|---|---|---|
| P12 | £202 | £213 | handback |
| P11 | £161 | £162 | |
| 3064856 | £173 | £164 | |
| 3090701 | £163 | £167 | |
| P20 | £208 | £197 | |
| P04 | £140 | £147 | |
| EW13 | £169 | £166 | |
| **EW19** | £173 | **£165 (floor)** | |
| P14 | £565 | £565 | pinned |

- **Yesterday's forecast vs actual:**
  - P11 14 Jan, about £170: actual £161. The 31-60-day band is still -15%, and the 16-30-day band is now -15% too, so a step would be about £162.
  - **SEG 29 Dec** (not estimated yesterday) went -14%; P05 29 Dec (not estimated) went +10.5%.
  - P20 14 Jan £208 vs about £208 (on target, no refresh).
  - EW19 14 Jan £173 vs about £175.

**(e) Profiles, P13, P05, P14** (numbers only)
- **No profile or customization change** on the 4 listings read.
- **3064856: Aggressive, same table as 14 Dec.**
  - 0-15 days: -30% to 0%
  - 16-30 days: -20% to +10%
  - 31-60 days: -15% to +20%
  - Booking factor on, default
- **3090701: Market Driven** ("recommended"). Booking factor on, default.
- **P05 3166592: Aggressive** (same table as 3064856). Booking factor on, default. Last-minute **-1% within 15 days (gradual)**. Today is the first time I read this; whether it changed is NOT CHECKED, but it is not in any log.
- **P05 base £580 vs recommended £536: +8.2%** (unchanged).
- **P13 base £270 on both twins (and Vrbo copy) vs recommended £250: +8.0%** (unchanged).
- **P14 3267077:**
  - Base 565 = min 565, max 2000, recommended 523: **+8.0%**.
  - Listing-level toggles: occupancy off, booking factor off, seasonality off, demand off. **Last-minute on, -25% within 30 days (gradual).**
  - The `effective` block still shows "Market Driven" and the "Default" recency text behind the off toggles (the algorithm default applies when a toggle is off). This is moot because **60/60 open nights are at the £565 floor = £33,900**.
  - Occupancy 0/0/0% (market next 30: 35%).

---

### CRITICAL

**C1. t-pl-push-1811, day 28: strict rule (b) FAILED for the seventh night running (7/18). For the third day running, the listings Reyhan edited in the daytime were skipped by the nightly wave.**
- Strict pass: P02, P08, P07, P10, P01, P09, P14, all blocked or pinned. P02 is back under 24 h (23 h 59 m 34 s).
- Not pushed since 14 Dec 18:40:08-18:46:59Z (all triggered by Reyhan's saves, 21-99 s after each): P12, P11, 3064856, 3090701, P05, P06, P20, P04, SEG, EW13, EW19. P03 has been unpushed since 16:50:54Z (no log entry; cause UNKNOWN).
- Redefinition: **18/18 by age** (oldest 12 h 19 m 52 s); **7/18 push-to-push** (26 h 07 m 01 s to 26 h 09 m 54 s, upper bounds); **refresh clause 7/18**.
- Pending band steps not yet applied: **14 Jan** (16-30-day band) and **30 Dec** (0-15-day band) on the 11 listings. Estimates are in (d), e.g. SEG 30 Dec about -£60 and EW19 14 Jan to the floor.
- Source: `data/snapshots/2026-12-15/raw/listing_data.json` (`last_date_pushed`, `last_refreshed_at`); `get_user_logs`.
- **Check:** PriceLabs support (why a daytime save drops the listing from the next nightly push; the P03 Channex pushes at 15:52Z on 13 Dec and 16:50Z on 14 Dec with no log). Corentin: adopt the redefinition plus "refreshed since 00:00Z". Until then, ask Reyhan to save before 00:00Z or not at all.

**C2. P12 Mile End is still on sale and was repriced again after the handback** (`policy.json` `handbacks.P12`: last night 13 Dec, "blocked 14 Dec 2026 to 21 Oct 2027"; day 13).
- `prices.csv`: **51 open nights, 16 Dec-12 Feb, £10,867**, all with a Smoobu rate equal to the PriceLabs price.
- **Reyhan saved P12 15-17 Dec -5% min 3 at 14 Dec 18:38:28Z** (copied to the Vrbo listing); pushed 18:40:08Z (Vrbo 18:44:00Z).
- The 7-15 Dec Booking.com stay ended this morning. **Tonight, 15 Dec, is the first unbooked post-handback night.** The PriceLabs file starts at 16 Dec, so whether 15 Dec is open is NOT CHECKED.
- **Check:** Corentin's decision on a-p12-handback-0412. Smoobu > Calendar > 2699998 "Blocked channel" from 15 Dec; Vrbo `_386e…` push.

### HIGH

**H1. Reyhan's 14 Dec 18:38-18:46Z batch (21 log entries, 10 listings): nearly every price change deepens a PriceLabs discount, and most go against yesterday's proposals. Confirm or revert.**
- P12 15-17 Dec -4% -> -5%; P11 14-16 Dec -2% -> -4% (against `darts_override_24oct` +5%); P20 14-16 Dec -2% -> -5%; EW19 14-17 Dec -2% -> -4%; P04 20-21 Dec -3% -> -5%; **EW13 17-23 Dec -2% min 3 (new)**; **P05 4-7 Jan -4% -> -5%, 12-31 Jan -5% min 3**.
- **SEG 29-30 Dec +10% -> +5%** (proposal was +20%); **31 Dec +20% -> +25%, min 4 -> 3** (min matches the proposal).
- P06 14-16 Dec +5% removed; 24 Dec +15% -> +10% min 3; 25 Dec +15% min 2.
- P05 14 Dec +150% and P13 14 Dec +50% min 1: same-night premiums, now past.
- **The saves came from two IP addresses on the same account, interleaved within seconds.** Question for Corentin: who else uses Reyhan's login?
- Source: `get_user_logs` listing (14 Dec); live `get_listing_date_overrides`.

**H2. The engine cut January again on top of Reyhan's DSOs: EW13 and EW19 are now on the £165 floor.**
- The 16-30-day Occupancy band went to **-15%** on P11 (4 Jan), EW13 (10 Jan) and P20 (3 Jan); yesterday it was about -10%.
- Effect on open nights:
  - P11 3-14 Jan -£94
  - EW13 3-12 Jan -£113
  - P20 3-5 Jan -£38
- **EW19 is at the £165 min on 8/52 open nights (15.4%):** 4, 6, 7, 9, 10, 11, 12 and 13 Jan (yesterday 5). EW13 is at the min on 10 and 11 Jan.
- The DSOs below the floor (EW13 -4%, EW19 -2%) now buy nothing on those nights; only the floor holds the price.
- **Check:** Customizations > Occupancy Based Adjustment on P11, P20, EW13 and EW19 (profile not read today), and the January DSOs (a-reyhan-1412).

**H3. P05 +10% to +12% on 29 Dec-12 Jan is engine-driven.**
- 8-9 Jan (unchanged -2% DSO) also rose 11%. Profile, base and recency are unchanged.
- 29 Dec is now **£2,463** (Demand +28%, Orphan -20%, DSO +300%, min 1). P05 open nights total **+£487**.
- The +300% gap-blockers on 21 and 29 Dec remain (confirm intent, a-reyhan-2011).
- Source: `reason` 4 Jan and 29 Dec; `get_listing_date_overrides` 3166592.

**H4. Booking Recency is still on, "default", on both P13 twins** (t-p13-recency-0512 not actioned). It returns about 28 Dec (estimate). 3064856 is still Aggressive and 3090701 Market Driven.
- **Check:** Customizations > Booking Recency Factor on 3064856 and 3090701.

**H5. Policy conflicts still live:**
- **P04 22-23 Dec +2% min 2** and **P04 15 Dec min 2**, against `listing_facts.P04.min_stay_rule` ("never under 3"). P04 20-23 Dec is a 4-night open run: 166 / 166 / 177 / 179, min 3 / 3 / 2 / 2.
- **EW13 16 Dec fixed £400 min 1** (tomorrow night).
- Source: `get_listing_date_overrides` 3562176 / 3593000; `prices.csv`.

### MEDIUM

**M1. Sync:** no open night where PriceLabs ≠ Smoobu by more than £2 (`prices.csv`; `kpi_pack.json` `sync_issues` empty). Not verifiable for 3090701, SEG, EW13 and EW19 (no Smoobu column).

**M2. Floor and ceiling** (60-night files; the 180-night share is NOT CHECKED)
- P14 **60/60 at min** (100%)
- EW19 8/52 (15.4%)
- EW13 2/52
- P20 1/39 (10 Jan at £180)
- 0% at max everywhere

**M3. Min stay** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Min 1:**
  - P05 21 and 29 Dec (+300% gap-blockers)
  - P20 26 Dec (£518)
  - EW13 16 Dec (£400)
- **Gaps (open runs of 3 nights or fewer):**
  - P11 23-25 Dec 220 / 215 / 238 (min 3 / 2 / 2)
  - P06 24-26 Dec 382 / 404 / 425 (min 3 / 2 / 2)
  - P04 20-23 Dec (4 nights, see H5)
- **12 Feb min changes are the 60-day edge of the lead-time rule:** P12 4 -> 3, P03 4 -> 3, P06 5 -> 4.
- **Min 4+ within 60 days:** P14 26 nights, EW19 16, EW13 13, P04 13, SEG 11, P20 7, P13 5 each, P05 4.
- `kpi_pack.json` `gaps`: empty.

**M4. Listing hygiene** (`listing_data.json` vs `data/id_map.json`)
- 23 PriceLabs listings, all push on.
- 3090701 and the Vrbo copies receive DSOs "from parent" (P13 from 3064856, P11 from 3064196, P12 from 2699998).
- **P02 Vrbo `_ca1c…`:**
  - Last pushed 24 Feb 2026, push on.
  - Since 14 Dec, occupancy changed from 100/100/100% to **0/0/0%** and recommended base from 194 to **"Unavailable"**. Cause UNKNOWN.
- id_map copies **not in PriceLabs** (consistent with yesterday):
  - P01 Channex `d1f3…`
  - P04 Vrbo `_20df…`
  - P08 / P09 / P10 Channex
  - P13 Vrbo `_d0a5…` / `_125c…`
  - three `_unmatched`
- **Not in id_map:** SEG 3588993, EW13 3593000, EW19 3593001.
- P03 is priced via Channex. P15-P19 have no PriceLabs listing.

**M5. Base vs market** (`data/snapshots/2026-12-14/market.csv`, latest rows, bedroom-matched; vs P50 / vs P75)

| Listing | Base | P50 / P75 | vs P50 | vs P75 |
|---|---|---|---|---|
| EW13 / EW19 (1 BR; EW19 uses the EW13 row) | 295 | 173 / 210 | **+70.5%** | +40.5% |
| P12 | 299 | 204 / 244 | +46.6% | +22.5% |
| P20 | 330 | 250 / 314 | +32.0% | +5.1% |
| P13 | 270 | 217 / 261 | +24.4% | +3.4% |
| SEG | 450 | 375 / 480 | +20.0% | -6.2% |
| P04 | 200 | 172 / 213 | +16.3% | -6.1% |
| P05 | 580 | 568 / 682 | +2.1% | -15.0% |
| P11 | 286 | 295 / 328 | -3.1% | -12.8% |
| P01 | 253 | 263 / 320 | -3.8% | -20.9% |
| P06 | 357 | 422 / 527 | -15.4% | -32.3% |
| P03 | 323 | 462 / 530 | -30.1% | -39.1% |
| P14 | | | UNKNOWN (no row) | |

**M6. PriceLabs min/max vs info pack:** no base, min or max change since 14 Dec, so the 13-14 Dec comparison stands. P05 base is 580 vs pack 455; P14 min is 565 vs pack 400. The pack (last changed 21-22 Oct) is probably out of date.

Data gaps:
1. Cause of the P03 Channex pushes (13 Dec 15:52:04Z, 14 Dec 16:50:54Z): UNKNOWN (no log entry).
2. Whether the 11 daytime-pushed listings get a catch-up refresh today: NOT CHECKED (snapshot at 06:54Z). Push-to-push gaps are upper bounds (an intermediate push between 14 Dec 06:54Z and 18:38Z would be overwritten).
3. P05 +10%: the split between seasonality, demand and occupancy is NOT CHECKED (14 Dec factors for 4 Jan and 29 Dec were not read). Not read either: EW13 27 Dec +16%; P12 13 Jan; 3090701 13 Jan; P04 13 Jan.
4. The previous P05 12-31 Jan DSO value and the previous EW13 25 Dec value are not in my sources.
5. Sync not verifiable for 3090701, SEG, EW13 and EW19 (no Smoobu column in `prices.csv`).
6. Forecasts are estimates. SEG 30 Dec uses the 29 Dec step; EW19 30 Dec is NOT ESTIMATED; the 14 Jan steps are scaled from the 13 Jan step.
7. No 15 Dec market.csv; `market_percentiles` null. 180-night floor/ceiling: NOT CHECKED.
8. Profiles were read live on 4 listings only (3064856, 3090701, P05, P14). P11, P20, P04, EW13, EW19 and SEG were not read. Customization changes are not in `get_user_logs`.
9. The P13 3064856 15-21 Dec "Blocked" status: author NOT CHECKED (Smoobu calendar not read). P12 15 Dec open status: NOT CHECKED.
10. Who was behind the second IP on Reyhan's account: NOT CHECKED.
