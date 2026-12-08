## PriceLabs audit (D = 2026-12-08)

**Sources**
- Snapshot `data/snapshots/2026-12-08/`: `raw/listing_data.json` and 19 `raw/prices_*.json` (9 Dec-6 Feb, pulled 06:54-07:03Z), `reservations.csv`. Baseline: `data/snapshots/2026-12-07/raw/` and `reports/2026-12-07/sections/pricelabs.md`.
- KPI pack `reports/2026-12-08/kpi_pack.json`: `sync_issues` is empty on every ref, `gaps` is empty, `market_percentiles` is null. There is no `market.csv` in the 8 Dec snapshot, so the market comparison uses the last block of `data/snapshots/2026-12-07/market.csv`.
- **Live PriceLabs reads on 8 Dec, all read-only and all status 200:**
  - `get_user_logs` for listing, group and account (7-8 Dec)
  - `get_listing_data` (23 listings, about 07:06Z)
  - `get_listing_prices` with `reason`: 3064856 on 15 Dec and 31 Dec; 3562176 on 23-24 Dec; 3064196 on 15 Dec; 3593001 on 31 Dec
  - `get_listing_date_overrides`: 3064196, 3562176, 3166592, 3588993, 3593001
  - `get_customizations` for 3064856 (occupancy and booking factor)
  - **Process breach:** the first three calls (the three `get_user_logs`) went out in one message, against the one-at-a-time rule. Every later call was sent on its own.
- **Live Smoobu reads (GET only):** `/api/rates` for 18 apartments, 8 Dec-6 Feb, at **07:05:34Z**; `/api/reservations` at 07:05:34Z (dates, channel, type, amounts and timestamps only). Dumps are in `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl08/`.
- No write, sync or refresh tool was called.
- **Policy respected:** the P02/P03/P06/P07 blocks are intentional; P14 is numbers only; P13 is one flat; the 15%/20% stay discounts and the Visibility Booster are not raised; P04 min 3 is not raised (`listing_facts` min_stay_rule). Reyhan's edits that conflict with standing decisions or with Corentin's "cut PriceLabs discounts" are marked **confirm or revert**.

### First questions answered

**(a) The 06:48-06:49Z batch: no Sync Now, refresh or settings save was logged on 8 Dec. The last user action was Reyhan's batch of 22 DSO saves on 7 Dec, 09:48:10-09:57:34Z.**
- `get_user_logs` from 7 Dec: listing = 22 entries, all by Reyhan, all `add_custom_pricing` or `_from_parent`, all between 09:48:10Z and 09:57:34Z on 7 Dec. Group = 0. Account = 0. There is no `push_price` entry and nothing on 8 Dec.
- **Pattern (inference, not proven):**
  - The 06:48:21-06:49:44Z set is exactly the 8 Smoobu listings Reyhan edited on 7 Dec, plus the P13 twins:
    - P12 2699998, P11 3064196, P05 3166592, P06 3288517, P04 3562176, Scott Ellis 3588993, EW13 3593000, EW19 3593001
    - P13 3090701 and 3064856
  - They ran in id order over 83 s, refresh then push about 2 s later. That looks like a batch run, not separate manual clicks.
  - The listings Reyhan did not edit moved about 25 minutes **earlier**:
    - P01, P07-P10: 06:27 -> 06:01-06:02Z
    - P14: 05:51:40 -> 05:26:08Z
    - P20: 06:16:38 -> 05:51:05Z
    - P02: 00:24:07 -> 00:08:58Z
  - The Vrbo copies show that a DSO save triggers a refresh and push:
    - P12 Vrbo `_386e…`: Reyhan's save at 09:48:10Z, refresh 09:48:30Z, push 09:48:36Z
    - P11 Vrbo `_7fd3…`: saves at 09:48:34-52Z, refresh 09:49:46Z, push 09:51:30Z
    - P13 Vrbo `_3d48…`: refresh 09:52:06Z, push 09:59:48Z, with no P13 log entry
  - So the edited Smoobu listings were very probably also refreshed and pushed around 09:48-09:58Z on 7 Dec. That run would have reset their nightly slot. **NOT VERIFIABLE:** PriceLabs shows only the last push.
  - Conclusion: no evidence of a manual Sync Now. The shift most likely comes from the save-triggered refresh. Whether this is the nightly job re-anchoring is NOT CHECKED (PriceLabs support).

**t-pl-push-1811 day 21: both definitions FAIL on the visible data.**

| Listing | 7 Dec push (Z) | 8 Dec push (Z) | Visible gap |
|---|---|---|---|
| **P11 3064196** | 00:27:39 | 06:48:27 | **30 h 20 m 48 s** |
| **EW13 3593000** | 00:38:07 | 06:49:39 | **30 h 11 m 32 s** |
| **P04 3562176** | 00:38:05 | 06:49:10 | **30 h 11 m 05 s** |
| **P12 2699998** | 00:37:47 | 06:48:23 | **30 h 10 m 36 s** |
| Scott Ellis 3588993 | 06:16:58 | 06:49:20 | 24 h 32 m 22 s |
| P06 3288517 | 06:16:46 | 06:48:59 | 24 h 32 m 13 s |
| P05 3166592 | 06:16:43 | 06:48:49 | 24 h 32 m 06 s |
| P13 3064856 | 06:18:36 | 06:48:36 | 24 h 30 m 00 s |
| P13 3090701 | 06:18:36 | 06:48:34 | 24 h 29 m 58 s |
| EW19 3593001 | 06:35:56 | 06:49:44 | 24 h 13 m 48 s |
| P02, P14, P20, P01, P07-P10 | | 00:08:58-06:02:23 | 23 h 34 m-23 h 45 m |

- **Strict rule (b)** (pushed by 07:00Z **and** gap under 24 h):
  - The morning part holds: the last push was at 06:49:44Z.
  - The 24 h part **fails on 10 of 18** listings.
  - **Count stays 0 of 3.**
- **Proposed redefinition** (by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu):
  - The time check and the price check pass.
  - The gap check **fails on 8 of 18:** P11, EW13, P04, P12 (30 h+), Scott Ellis, P06, P05 (24 h 32 m) and P13 3064856 (exactly 24 h 30 m 00 s, so not under).
  - It passes for 3090701 and EW19.
- **Same-minute comparison:**
  - Smoobu `/api/rates` read at 07:05:34Z. Live `get_listing_data` at about 07:06Z shows `last_refreshed_at` identical to the snapshot on every listing.
  - Result: **0 of 493 open nights (8 Dec-6 Feb) differ by more than £2, and there are 0 min-stay differences.**
  - Customers saw PriceLabs prices all night.
- If the probable 7 Dec 09:5x pushes count, the true gaps for the edited listings are about 21 h. Both rules would then pass, but that cannot be shown from the data.
- **Recommendation to Corentin:** measure push freshness as "every Smoobu listing refreshed by 07:00Z and Smoobu = PriceLabs". The gap rule breaks whenever someone saves an edit during the day.

**(b) Every change since 7 Dec 06:00Z (logs, live DSO lists, 7 -> 8 Dec raw diff)**

*Reyhan, 7 Dec 09:48-09:57Z (new; none was reported yesterday):*

| Listing | Edit (live DSO confirmed where read) | Price effect (7 -> 8 Dec) | Status |
|---|---|---|---|
| P12 2699998 + Vrbo | 21-25 Dec **+2%** min 3 (was +5%) | 21-25 Dec 285/280/304/305/302 -> **272/268/277/291/288** (£1,476 -> £1,396; 23 Dec also falls in the engine's 0-15-day band) | **Confirm or revert:** these nights fall after the policy handback (`handbacks.P12` last night 13 Dec), yet they are being edited as live stock |
| P11 3064196 + Vrbo | 17-18 Dec -5% **removed** (min 2 only); 23 Dec **+2%** min 3 (was -2%); 24-25 Dec **+2%** min 2 (was -2%); **2 Jan-28 Feb -5%** min 3 (was -8% from 2 Jan) | 17-18 Dec 178/215 -> **198/240** (+£45); 23 Dec 272 -> 238; 24-25 Dec 251/259 -> 262/270; Jan +3-4% | In line with "cut PriceLabs discounts". The -5% still applies through Feb. 8-16 Dec is still min-only (no darts premium vs `listing_facts.P11.darts_override_24oct` +5%) |
| P04 3562176 | **8-26 Dec -5%** min 3 (was -3%); **2-31 Jan -2%** min 3 (was -4%) | Open 9, 13-15 and 20-23 Dec: £1,279 -> **£1,173** (-£106; 23 Dec also in the engine band); Jan +2% | **Confirm or revert** the deeper December cut: P04 is at 60% occupancy vs a 28% market next 30 days |
| Scott Ellis 3588993 | **4 Jan-28 Feb -4%** (was -2% on 4-10 Jan) | 4-6 Jan 318/314/318 -> **299/293/298** | **Confirm or revert** (a deeper and longer PriceLabs discount) |
| EW13 3593000 | 24-26 Dec **+10%** min 3; **3-31 Jan -2%** (new) | 24-26 Dec 243/245/238 -> **256/259/264** (+£53; 25 Dec min 4 -> 3); 3-6 Jan -2-3% | The premium is fine. The Jan -2% is **confirm or revert** |
| EW19 3593001 | 21-22 Dec min 2 (no price) | 21 Dec min 3 -> 2. 22 Dec is now booked: the Airbnb stay was extended from 23-30 Dec to **22-30 Dec**, £1,540.08 -> **£1,723.08 (+£183.00)**, Smoobu modifiedAt 7 Dec 18:29:58. The PriceLabs price for 22 Dec was £195 | The edit enabled the extension (inference) |
| P05 3166592 | 8 and 13-14 Dec +5% **removed** (min 2 only); 3 Feb -2% min 3; 4-5 Feb min 2; 15-18 Mar min 3 | 13-14 Dec 447/438 -> **422/422** (-£41) | 13-14 Dec is a 2-night gap between stays; min 2 makes it sellable |
| P06 3288517 | 7 Dec +10% min 1 | 7 Dec night only (now past) | No effect forward |

*Engine moves (no log entry). The cause is the Occupancy Based Adjustment band as the 0-15 and 16-30-day windows roll forward:*
- **P13 3064856, 9-22 Dec +7%** (for example 15 Dec 163 -> 175, 21 Dec 185 -> 201):
  - 15 Dec `reason`: base 270, Seasonality -1% (£267), Demand Factor (Conservative) -9% (£244), **Occupancy Based Adjustment -25%** (£183), Booking Recency Factor -7% (£170), DSO +3% = **£175** (`last_price` 163). Summary: "Occupancy Based Adjustment is pushing prices down (-25%)".
  - 163 x 0.75/0.70 = 174.6. That fits a move from the **-30% band to -25%** in the 0-15-day window (inference; yesterday's 15 Dec breakdown was not captured).
- **P13 3064856, 24 Dec-6 Jan -10%** (31 Dec 302 -> 270, 6 Jan 218 -> 182):
  - 31 Dec `reason`: Seasonality -2% (£263), Demand Factor +27% (£333), **Occupancy Based Adjustment -10%** (£300), Booking Recency -7% (£279), DSO -3% = **£270** (`last_price` 302).
  - 302 -> 270 = x0.894, which fits a move from **0% to -10%** in the 16-30-day band.
  - Live `get_customizations`: profile **"Aggressive"**. In the 16-30 band, 40% occupancy gives -10% and 50-70% gives 0%. In the 0-15 band, 10% gives -30%, 20% gives -25% and 50% gives -15%.
  - Booking Recency is set to **"default"** (gradual 5-15%). The `reason` labels it "custom" -7%.
  - **Inference:** 23 Dec (booked, Booking.com 22-27 Dec) moved out of the 16-30 window into the 0-15 window. That raised 0-15 occupancy (band eased) and lowered 16-30 occupancy (band tightened).
  - The twin 3090701 ("Market Driven") moved only -2-3%.
  - The twins' 13-21 Dec open gap narrowed from £1,579 vs £1,933 to **£1,696 vs £1,946 (12.8%)**.
- **EW19 3593001** (same pattern, same Aggressive profile):
  - 9-22 Dec +6-8%: 13-22 Dec is now **identical to EW13**, for example 212/203/206 and 240/246/221/211/209.
  - 31 Dec `reason`: Seasonality -14% (£253), Demand Factor +33% (£335), **Occupancy Based Adjustment -10%** (£301), DSO +5% = **£316** (`last_price` 349). Yesterday the band was 0%.
  - Unbooked 30 Dec-6 Jan: **£2,167 -> £1,950** (-£217). 30 Dec-2 Jan is 314/316/285/268 at min 4.
- **P11 3064196, 12-16 Dec +3-6%:**
  - 15 Dec `reason`: Seasonality -11% (£256), Demand Factor -18% (£210), **Occupancy Based Adjustment -15%** = **£179** (`last_price` 180).
  - 170 x 0.85/0.80 = 180.6. That fits a move from -20% to -15% after the 9-12 Dec rebook (occupancy next 30 days 43% -> 50%) (inference).
  - 9-11 Dec is now booked in PriceLabs.
- **P04, 9 Dec: not a block.**
  - PriceLabs shows `unbookable` = 1 at £118, min 3, with no booking status.
  - Smoobu shows 8 Dec at £119 and 9 Dec at £118, min 3, available = 1, before the Airbnb check-in on 10 Dec. That makes a **2-night orphan** at min 3, which PriceLabs flags as unbookable.
  - P04 min stay stays at 3 (policy). The move 145 -> 118 is -5% DSO plus the engine.
- Other moves: 7 Jan rose on all listings (it left the 30-day window). SEG 1-6 Jan fell (Reyhan -4% plus the engine). P20 fell 1-3% through December. The P02 moves are on blocked nights (policy).

**(c) t-pl-1819dec-0412: 23 Dec dropped as forecast.**
- **P04 23 Dec `reason`** (refresh 06:49:08Z):
  - Base 200, Seasonality -3% (£194), Demand Factor (Conservative) 0% (£194)
  - **Occupancy Based Adjustment -15%** (£165)
  - DSO -5% (Reyhan 7 Dec) = **£157** (`last_price` 197)
  - Summary: "Occupancy Based Adjustment is pushing prices down (-15%)". 23 Dec = D+15, the first day of the 0-15-day band.
- Open nights affected on 23 Dec:
  - P04 201 -> **£157**
  - P11 272 -> **£238** (despite Reyhan's -2% -> +2%)
  - P12 304 -> **£277** (after the handback)
  - EW13 232 -> **£219**
- On P13, P05, P06, SEG, P20, P02 and EW19, 23 Dec is booked or blocked, so the drop has no revenue effect there.
- **Forecast for 24 Dec** (it enters the band tomorrow; **estimates**, using each listing's 23 Dec engine step net of DSO changes):
  - P11 £262 -> about **£220** (step about -16%)
  - P12 £291 -> about **£273** (about -6%)
  - EW13 £256 -> about **£242** (about -6%)
- 24 Dec is booked on P04 (`reason`: OBA +5%, DSO -5% = £198, ADR £115), P13 x2, P05, P06, SEG, EW19 and P20.

**(d) Reyhan's open edits and the named items**
- **P04:** now **-5%** on 8-26 Dec (deeper than the -3% reported open) and **-2%** on 2-31 Jan (shallower than -4%). Other DSOs: 27 Dec -5% min 7; 28-31 Dec -5% min 5; 1 Jan -2% min 4; 1-28 Feb -2% min 4. **Confirm or revert.**
- **P11 set:** described in (b). Jan-Feb is -5%. 8-16 Dec is min 3 only. 19-22 and 26-27 Dec +1% min 4. 28 Dec-1 Jan -2% min 5/4.
- **P12 base 299** (recommended **281**) and **P13 base 270 on both listings** (recommended **250 / 250**; a-p13-base-0312 = 250): unchanged (live `get_listing_data`).
- **P05 21 / 29 Dec +300% min 1:** live, unchanged (updated 9 Nov 14:08:13Z / 14:08:30Z). Now **£1,993 / £2,435** (uncustomized base path; Smoobu is the same). These are 1-night orphans between Airbnb stays. Confirm intent.
- **P14 (numbers only):**
  - 60 of 60 open nights at **£565**, which is both min and base (`bounds.at_min_share` 1.0)
  - 9 Dec-6 Feb **£33,900**
  - Occupancy next 30 days **0% vs a 43% market**
  - Recommended base **523**
  - Push 05:26:08Z (23 h 34 m)
- **Scott Ellis NYE:**
  - 29/30/31 Dec **630/602/603, min 4** (DSO +5% min 4, updated 2 Dec 18:19:52Z)
  - 1-2 Jan 486/452 min 3; 3 Jan 322 min 4 (no DSO)
  - 29 Dec-1 Jan = **£2,321** (yesterday £2,358)
  - 29 Dec is 21 days out, so min 4 is above the 2-3-night policy.

---

### CRITICAL

**C1. t-pl-push-1811 day 21: strict rule (b) FAILED (10 of 18 over 24 h). The redefinition also FAILED (8 of 18 at 24 h 30 m or more). Prices were nevertheless correct: 0 of 493 nights differ.**
- Visible gaps:
  - P11 30 h 20 m 48 s
  - EW13 30 h 11 m 32 s
  - P04 30 h 11 m 05 s
  - P12 30 h 10 m 36 s
  - Scott Ellis, P06, P05 24 h 32 m
  - P13 3064856 24 h 30 m 00 s
- All listings pushed by 06:49:44Z. No Sync Now was logged. The shift follows Reyhan's 7 Dec 09:48-09:57Z saves (section a; inference).
- **Check:**
  - Corentin: adopt a freshness rule based on time of day plus price match, since the gap rule fails after daytime edits.
  - PriceLabs support: does a DSO save re-anchor the nightly push time?
- **Next deadlines (strict 24 h from the visible pushes):**
  - 9 Dec 00:08:58Z (P02)
  - 05:26:08Z (P14)
  - 05:51:05Z (P20)
  - 06:01-06:02Z (P01, P07-P10)
  - **06:48:21-06:49:44Z** (the 10 others)

**C2. P12 Mile End: still on sale after the policy handback (13 Dec). Reyhan edited 21-25 Dec on 7 Dec.**
- Smoobu (07:05:34Z): the 14 Dec 2026-29 Jun 2029 "Blocked channel" record is still **type "cancellation", modifiedAt 3 Dec 18:55:26**. There is no re-block.
- PriceLabs DSO 21-25 Dec **+2% min 3** (Reyhan 7 Dec 09:48:10Z, P12 and its Vrbo copy).
- On sale: **15-27 Dec, 13 nights, £3,611** (yesterday £3,705). 28 Dec-5 Jan is a Booking.com stay of £2,003.07, Smoobu modifiedAt 7 Dec 08:12:30; what changed was NOT CHECKED.
- Open through 7 Jan: 15 nights, £4,050 (the 13 December nights plus 6-7 Jan).
- The Vrbo copy `_386e…` was pushed **7 Dec 09:48:36Z** (it was stale for over 30 h on 7 Dec). It has not been pushed since: **21 h 18 m at 07:06Z**, so it will fail at 09:48:36Z if not pushed.
- **Check:** Corentin's decision on a-p12-handback-0412 (Reyhan's edit implies P12 is still being sold); Smoobu > 2699998 > Blocked dates; `policy.json` `handbacks.P12`.

### HIGH

**H1. P04: Reyhan deepened December to -5% (was -3%) at 60% occupancy vs a 28% market. On top of that, the engine's -15% band applies on 20-23 Dec.**
- Open nights 9, 13-15 and 20-23 Dec: **£1,173** (yesterday £1,279).
- 8-9 Dec (£119 + £118) is a 2-night orphan at min 3, so it is unsellable. Policy says keep min 3.
- **Check:** 3562176 > DSO 8-26 Dec (-5%) and 2-31 Jan (-2%). Corentin: confirm or revert.

**H2. New PriceLabs discounts on 7 Dec go against "cut PriceLabs discounts":**
- Scott Ellis **4 Jan-28 Feb -4%** (was -2% on 4-10 Jan only)
- EW13 **3-31 Jan -2%** (new)
- P11 Jan-Feb -5% (was -8%: less discount, but it now runs through Feb)
- **Check:** 3588993 and 3593000 DSO lists. Confirm or revert.

**H3. P13 3064856 and EW19 (Aggressive profile): -10% on Christmas and New Year from the 16-30-day band.**
- EW19 unbooked 30 Dec-6 Jan **£1,950** (-£217 vs 7 Dec). P13 3064856's 24 Dec-6 Jan open nights 3-6 Jan: 182/183/183/182.
- The P13 twins still run two profiles for one flat (3064856 Aggressive, 3090701 Market Driven).
- P13 9 Dec is an orphan: **£139 / £160, min 2, `unbookable` 1**.
- **Check:** 3064856 and 3593001 > Customizations > Occupancy Based Adjustment profile.

**H4. P11:**
- **8 Dec (tonight) is an orphan at £173, min 3, between the 4-8 Dec and 9-12 Dec stays.** It lapses tonight.
- 12-18 Dec is a 7-night open run: 254/198/176/179/185/198/240 = £1,430.
- The darts premium is still absent: 8-16 Dec is min 3 only, vs `listing_facts.P11.darts_override_24oct` +5%.
- **Check:** 3064196 DSO 8-16 Dec.

### MEDIUM

**M1. P05:**
- 21 Dec **£1,993** and 29 Dec **£2,435** (+300% DSO, min 1). Confirm intent.
- 13-14 Dec is a 2-night gap, now min 2 at £422/£422 (Reyhan removed the +5%).
- The new Airbnb stay 12-21 Jan shows in PriceLabs from 12 Jan (Booked, check-in). Paid-vs-price is for the channel agent.

**M2. Scott Ellis:**
- NYE 29-31 Dec 630/602/603 at min 4 (above the 2-3-night policy at 21 days out).
- 13-20 Dec open: 332/313/300/310/340/367/403/350.
- The 22 Nov-13 Dec Smoobu block is unchanged (no PriceLabs log entry).

**M3. P14 (numbers only):** 60 of 60 open nights at £565 (min = base); **£33,900**; 0% vs a 43% market; recommended base 523.

**M4. Floor and ceiling (9 Dec-6 Feb, raw files; 180-night shares NOT CHECKED):**
- 0 nights at min and 0 at max on every listing except P14 (60 of 60 at min).
- Lowest open nights:
  - P04 £118 (min 90)
  - P13 £139 (110)
  - P11 £150 (120)
  - EW13 / EW19 £172 / £176 (165)
  - P20 £190 (180)
  - P12 £196 (100)

**M5. Base vs market** (`data/snapshots/2026-12-07/market.csv`, last block; bases unchanged)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| EW13 / EW19 (1 BR) | 295 | 173 / 211 | +70.5% / +39.8% |
| P12 | 299 | 205 / 238 | +45.9% / +25.6% |
| P20 | 330 | 252 / 316 | +31.0% / +4.4% |
| P13 | 270 | 219 / 268 | +23.3% / +0.7% |
| Scott Ellis (3 BR) | 450 | 378 / 477 | +19.0% / -5.7% |
| P04 | 200 | 172 / 211 | +16.3% / -5.2% |
| P11 | 286 | 294 / 328 | -2.7% / -12.8% |
| P05 (4 BR) | 550 | 566 / 694 | -2.8% / -20.7% |
| P01 | 253 | 262 / 329 | -3.4% / -23.1% |
| P06 | 357 | 417 / 532 | -14.4% / -32.9% |
| P14 | 565 | UNKNOWN (no row in market.csv) | - |

**M6. Min stay and orphans** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Cannot sell:**
  - P11 8 Dec (£173, min 3)
  - P04 8-9 Dec (£237, min 3; policy keeps 3)
  - P13 9 Dec (£139/£160)
- **Above policy within 2 months:**
  - Scott Ellis 29-31 Dec and 3 Jan (min 4)
  - EW19 30 Dec-2 Jan (min 4)
  - EW13 28 Dec (min 6)
  - P04 27 Dec (min 7) and 28-31 Dec (min 5); both booked
  - P11 19-22 / 26-27 Dec (min 4); booked
- **Min-1 DSOs:** P05 21 / 29 Dec; P06 12 Dec (+75%, £532).
- `kpi_pack` `gaps` is empty for every ref. The gap-fill setting is UNKNOWN.

**M7. Listing hygiene** (live `get_listing_data`; `data/id_map.json` and `build/properties.py` are probably out of date). Unchanged except as noted:
- 23 PriceLabs listings, all push on, none hidden.
- **Not in id_map:** 3593000, 3593001, 3588993.
- **Stale with push on:**
  - P02 Vrbo `_ca1c…` since 24 Feb
  - The three Vrbo copies (P13 `_3d48…`, P11 `_7fd3…`, P12 `_386e…`) were last pushed 7 Dec 09:48:36-09:59:48Z. They were not in tonight's run. They are 21 h+ at 07:06Z and will pass 24 h at 09:48-09:59Z today.
- **Channex:** P03 pushed 7 Dec 16:55:25Z.
- **No PriceLabs listing:** P15-P19.
- **Pack vs PriceLabs:**
  - Bases: P12 270 vs 299; P13 235 vs 270
  - P14 400 / 475 / 800 vs 565 / 565 / 2,000
  - Maxima: P05 780 vs 3,500; P04 450 vs 2,000; P11 400 vs 1,200

**M8. DSOs that pin prices (live where read):**
- Premiums:
  - P05 21 / 29 Dec +300%
  - P06 12 Dec +75%
  - P20 26 Dec +100% (£580)
  - Scott Ellis 28-31 Dec +5%, 19 Dec +2%
  - EW19 23-26 and 29-31 Dec +5%
  - EW13 24-26 Dec +10%
  - P11 19-22 / 26-27 Dec +1%, 23-25 Dec +2%
  - P12 21-25 Dec +2%
  - P13 3064856 15 Dec +3%
- Discounts:
  - P04 8-26 Dec -5%, 27-31 Dec -5%, January -2%, February -2%
  - P11 28 Dec-1 Jan -2%, 2 Jan-28 Feb -5%
  - P05 9-12, 22-28 Dec -3%; 15-19 Dec -2%; 30 Dec-1 Jan -2%; 2-3 Jan -5%; 4-31 Jan -2%
  - Scott Ellis 4 Jan-28 Feb -4%
  - EW13 3-31 Jan -2%
  - P13 3064856 31 Dec -3%
- Floors: P14 min = base £565; P20 min 180.

Data gaps:
1. Only the last push is visible. Whether the edited Smoobu listings were pushed on 7 Dec at 09:48-09:58Z is NOT VERIFIABLE; it is inferred from the Vrbo copies. Whether a DSO save re-anchors the nightly push time is NOT CHECKED (support).
2. The 7 Dec factor breakdown for 15 Dec, 31 Dec and 23 Dec was not captured. The band moves (-30% -> -25%, 0% -> -10%, -20% -> -15%) are inferred from the price ratios. The window-roll explanation is inference.
3. 24 Dec forecasts are estimates.
4. No 8 Dec `market.csv` (`kpi_pack` `missing.market`); the 7 Dec rows were used. P14 has no row.
5. After 6 Feb (180-night shares): NOT CHECKED. Live DSO lists for P12, P13, EW13 and P20 were not read; the P12 and EW13 edits are taken from the logs.
6. What changed in the P12 Booking.com 28 Dec stay (modified 7 Dec 08:12:30) and the 7-15 Dec stay (modified 7 Dec 13:17:48) is NOT CHECKED.
