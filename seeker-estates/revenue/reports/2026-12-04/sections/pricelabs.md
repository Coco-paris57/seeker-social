## PriceLabs audit (D = 2026-12-04)

**Sources**
- Snapshot `data/snapshots/2026-12-04/`: `listings.csv` (from `raw/listing_data.json`, saved 06:55Z), `prices.csv` (07:19Z), 19 `raw/prices_*.json` (saved 06:56-07:18Z, 4 Dec-2 Feb), `reservations.csv`. Market: `data/snapshots/2026-12-03/market.csv` (no 4 Dec file in the snapshot). KPI pack `reports/2026-12-04/kpi_pack.json` (per-property `sync_issues`, `bounds`, `avg_open_price_next30`; top-level `market_percentiles` null, `missing.market` = "empty"). Baseline `reports/2026-12-03/sections/pricelabs.md`.
- **Live PriceLabs reads on 4 Dec, strictly one call per message, all read-only, all 200:** `get_listing_data` (about 07:21Z, all 23 listings; about 07:27Z, 2699998); `get_listing_prices` 2699998 (about 07:21Z and 07:23:5xZ), 3547481 17-18 Dec with `reason` (about 07:24Z), 3166592 1-20 Feb; `get_user_logs` listing / group / account (3-4 Dec); `get_listing_date_overrides` 2699998, 3064196; `get_customizations` 3593001; `get_neighbourhood_data` 2699998 (detail, prices).
- **Live Smoobu reads (GET only):** `/api/rates` 2699998 at **07:21:45Z** and **07:24:02Z**; all 13 rated apartments at **07:23:57Z**; 3166592 1-20 Feb at 07:25:09Z; `/api/reservations` + price elements for 2699998 and 3166592 (dates, channel, amounts only). Dumps: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl04/`.
- No write, sync or refresh tool was called.
- **Policy respected:** P02/P03/P06/P07 blocks intentional; P14 numbers only; P13 one flat; 15%/20% stay discounts, Visibility Booster, P04 min 3 not raised. Reyhan's edits that conflict with standing decisions = **confirm or revert** for Corentin. P12 is reported both ways (handback-aware per `policy.json` `handbacks.P12`, and continuing) because the Smoobu handback block no longer exists (section a).

### First questions answered

**(a) P12 Mile End (2699998): the handback block was cancelled in Smoobu on 3 Dec, then Reyhan set P12 up to keep selling. The 28 Dec-6 Jan Booking.com stay was sold after the block was gone: not an overbooking.**

Smoobu `/api/reservations` 2699998 (times are Smoobu `created-at` / `modifiedAt`; time zone UNKNOWN, either UTC or UTC+1):
- **"Blocked channel" 14 Dec 2026 -> 29 Jun 2029** (created 14 Sep 2026) is now **type "cancellation", modifiedAt 3 Dec 18:55:26.** `policy.json` describes it as "blocked 14 Dec 2026 to 21 Oct 2027". No other block exists on P12 from 14 Dec.
- **Booking.com 28 Dec-6 Jan (9 nights): created 3 Dec 19:12, 17 minutes after the block was cancelled.** Price elements: Base Price **£1,853.07** (includes VAT **£308.85** = 1/6, so £1,544.22 ex-VAT = **£171.58/night = PriceLabs ADR 171.58**), cleaning £150, total £2,003.07, commission **£300.46**.
- PriceLabs shows 28 Dec-5 Jan "Booked", `booked_date` 2026-12-03; 6 Jan onward open.

`get_user_logs` 3-4 Dec: **16 listing entries, all Reyhan (web, one IP), 3 Dec 17:56:05-20:51:30Z. Group 0, account 0.** P12 entries (each copied to the Vrbo copy `_386e…`):

| Time (Z) 3 Dec | Change on 2699998 |
|---|---|
| 17:56:05 | DSO **7-26 Dec min 3, no price** (replaced 7-11 Dec -3% and 12 Dec +3%) |
| 17:56:27 | DSO 27 Dec min 7 (then overwritten at 18:14:37) |
| 17:56:32 | DSO **28 Dec-1 Jan min 5**, no price |
| 17:56:36 | DSO **2 Jan-28 Feb -2%** (new) |
| 18:14:29 | DSO **21-25 Dec +5% min 3** |
| 18:14:37 | DSO **26-27 Dec +5% min 2** |
| 18:14:56.803 | **Base 284 -> 299** (source "reviewPrices"); PriceLabs recommended base **281** |

- The block removal itself is a Smoobu action and does not appear in any PriceLabs log. The PriceLabs edits (17:56Z) set min stays and premiums on nights that only sell if the block is gone, so whoever made them treated P12 as continuing. Whether the 17:56Z edits came before or after the 18:55:26 cancellation depends on Smoobu's time zone (UNKNOWN).
- Live DSO list (07:2xZ today) confirms: 4-6 Dec -1% min 2; **7-20 Dec min 3**; 21-25 Dec +5% min 3; 26-27 Dec +5% min 2; 28 Dec-1 Jan min 5; **2 Jan-28 Feb -2%**. Reasons blank. 13 Dec is now min 3 with 14 Dec open, so yesterday's 13 Dec arrival problem is gone.

**The 49 P12 mismatches were REAL, not timing, until 07:23:37Z today. Smoobu now equals PriceLabs.**
- **Cause:** Reyhan's 18:14:37Z DSO triggered a push at **18:14:50Z**. The base change came **6 s later** (18:14:56Z) and the refresh at 18:14:59Z, but **no push followed for 13 h 08 m 47 s**.
- **Same-minute proof, 07:21Z:** live `get_listing_prices` (refresh still 18:14:59Z) vs Smoobu at 07:21:45Z: Smoobu equalled PriceLabs `user_price` on all 49 open nights; PriceLabs `price` = `user_price` x 299/284 (within £1) on all 49. Total gap **£579 (5.3%)**. Examples: 7 Dec 251 vs 238; 14 Dec 233 vs 222; 27 Dec 313 vs 298.
- **07:23:36Z** PriceLabs refreshed and **pushed at 07:23:37Z** (live `get_listing_data`). Smoobu at 07:23:57Z and 07:24:02Z equals the live price on every open night (0 differences over £2). Some nights also moved with the engine (19 Dec 276 -> **257**).
- **Booking effect, estimate.** If Smoobu's 19:12 is UTC, the stay was sold on the 18:14:50Z prices: Smoobu 28 Dec-5 Jan **312/327/336/335/302/282/202/195/202 = £2,493**, against **£2,626** at base 299 (18:14:59Z refresh), **£133 (5.3%) less**. If Smoobu's time is UTC+1, the booking (18:12Z) came before that push, the Smoobu prices then are NOT KNOWN, and the dispatcher's £2,868 (3 Dec 07:22Z) may apply. Paid room £1,853.07 = **0.743 x £2,493**, or 0.645 x the Booking.com Standard estimate (ceil 1.15 x Smoobu = £2,873). Weekly (-15%) and stacked promotions belong to the channel agent.

**What P12 prices now, 14-27 Dec (live 07:23:36Z = Smoobu 07:24:02Z):**
- Prices: 232 / 225 / 224 / 234 / 251 / 257 / 278 / 309 / 307 / 312 / 311 / 309 / 326 / 330 = **£3,905** (£278.93 a night), min 3 (26-27 Dec min 2). At the 18:14:50Z push it was £3,658.
- **Against Mile End 2-3 BR (live `get_neighbourhood_data`, 121 2-BR listings), date-matched:** P50 sum £3,131, P75 £3,861. P12 is **+24.7% over P50 and +1.1% over P75**:
  - 14-20 Dec is between P50 and P75 (e.g. 14 Dec 232 vs 203 / 259).
  - 21-27 Dec is 7-14% above P75 and below P90 (e.g. 26 Dec 326 vs P75 291 / P90 381).
- Pacing: P12 occupancy next 30 days **30%** against the market's **47%**.
- 7-13 Dec: 251 / 248 / 254 / 257 / 292 / 298 / 254 = **£1,854**, min 3.
- The 28 Dec-5 Jan stay paid **£205.90/night incl. VAT, 0.90x the market P50** for those nights (£2,063 over 9 nights).
- **Read:** if P12 continues, 21-27 Dec at P75+ is the top of the market for a listing pacing 17 points under it. Watch for pickup before 14 Dec; not a pricing error.

**(b) t-pl-push-1811 day 17. Rule (b) HELD on 4 Dec for every Smoobu listing: every push came <24 h after the previous one, and the latest push at 07:00Z was <24 h old. Margins are thin. Not a fully clean morning: 6 listings pushed after 07:00Z.** Sources: `listings.csv` 3 and 4 Dec; live `get_listing_data` about 07:21Z and 07:27Z.

| Listing | Previous push (Z) | Latest push (Z) | Gap | Pushed by 07:00Z 4 Dec |
|---|---|---|---|---|
| P02 2999946 | 3 Dec 00:22:50 | 4 Dec 00:22:38 | **23 h 59 m 48 s (12 s spare)** | yes |
| P14 3267077 | 3 Dec 06:54:25 | 06:37:36 | 23 h 43 m 11 s (if nothing in between) | yes |
| Eagle Wharf 13 3593000 | 3 Dec 07:02:42 | 06:45:08 | at most 23 h 42 m 26 s | yes |
| P05 / P06 / P20 / P04 | 3 Dec 07:17:43-07:18:06 | 06:54:30 / :36 / :32 / :48 | 23 h 36 m 42 s-23 h 36 m 53 s | yes |
| Scott Ellis 3588993 | 3 Dec 07:18:16 | 06:54:56 | 23 h 36 m 40 s | yes |
| P11 3064196 / P13 3064856 / 3090701 | 3 Dec 07:22:23 / :33 / :36 | 06:57:27 / 06:57:33 | 23 h 35 m 04 s / 23 h 35 m 00 s / 23 h 34 m 57 s | yes |
| P07 / P01 / P10 / P09 / P08 | 3 Dec 07:30:09-07:31:39 | **07:01:07 / 07:01:24 / 07:01:34 / 07:02:10 / 07:02:24** | 23 h 30 m 45 s-23 h 31 m 02 s | **after 07:00Z by 1-2 min** (previous push 23 h 29-31 m old at 07:00Z) |
| **P12 2699998** | 3 Dec 07:22:24 -> **18:14:50** (edit-triggered) | **07:23:37** | 10 h 52 m 26 s; 13 h 08 m 47 s | **after 07:00Z by 23 min**; push at 07:00Z was 12 h 45 m old |
| Eagle Wharf 19 3593001 | 3 Dec 07:02:44 | **3 Dec 20:51:48** (Reyhan DSO 20:51:30, +18 s) | 13 h 49 m 04 s | yes; **no morning push yet; deadline 4 Dec 20:51:48Z** |
| P03 Channex | 2 Dec 18:12:25 | 3 Dec 17:23:44 | 23 h 11 m 19 s | **deadline 4 Dec 17:23:44Z** |
| P13 Vrbo `_3d48…` | 2 Dec 20:57:13 | 3 Dec 11:44:49 | 14 h 47 m 36 s | **deadline 11:44:49Z today** |
| P11 Vrbo `_7fd3…` | 2 Dec 20:45:30 | 3 Dec 17:06:02 | 20 h 20 m 32 s | deadline 17:06:02Z |
| P12 Vrbo `_386e…` | 2 Dec 20:44:03 | 3 Dec 19:51:10 | 23 h 07 m 07 s | deadline 19:51:10Z |

- **Failures against the strict "pushed by 07:00Z" reading: P07, P01, P10, P09, P08 (07:01:07-07:02:24Z; all fully blocked or handed back) and P12 (07:23:37Z).** None breached 24 h.
- This morning's 06:37-07:02Z pushes and P12's 07:23:37Z push have **no log entry**. The slot moved about 23 minutes earlier than on 3 Dec (07:17-07:31Z).
- P12's push came about 2 minutes after this audit's 07:21Z `get_listing_prices` read; the snapshot pull at 07:10Z did not trigger one. Whether reads trigger pushes is still untested.
- P02 has held by 40 s, then 12 s. One more slip breaches 24 h. Its calendar is blocked (policy), so there is no revenue risk.

**(c) The common 18-19 Dec drop comes from the PriceLabs engine (market input), not from an edit or a DSO.**
- **No log entry on P04, P05, P06, P20, P03, Scott Ellis or P13 since 3 Dec.** The only 3 Dec edits are on P12 and Eagle Wharf 19.
- The drop shows on **11 listings, only on Fri 18 / Sat 19 Dec** (raw price files, 3 Dec vs 4 Dec). Price before -> after (uncustomized before -> after):
  - P04: 201 / 208 -> 173 / 178 (-14%; 210 / 226 -> 209 / 222). Booked.
  - P05: 656 / 680 -> 564 / 584 (-14%). Booked.
  - P06: 414 / 431 -> 359 / 374 (-13%; uncustomized 414 / 431 -> 370 / 385). Blocked (policy).
  - P20: 18 Dec 375 -> **335** (-10.7%), open; 19 Dec booked.
  - P03: 18 Dec 392 -> 350 (-10.7%). Blocked.
  - Open nights elsewhere:
    - P11 18 Dec 280 -> **249** (-11%)
    - P13 3064856 281 / 297 -> **224 / 239** (-20%)
    - Scott Ellis 472 / 525 -> **368 / 406** (-22%)
    - P12 now **251 / 257**
    - Eagle Wharf 13 19 Dec 255 -> **201**
- On P06, Scott Ellis, P11, P13 and P12 the **uncustomized** price fell 9-25%. That is market input.
- On P04, P05 and P20 the uncustomized price barely moved, but the final price fell. Something in the dynamic layer changed (occupancy-based or demand factor).
- **P20 18 Dec today (`reason`):** seasonality +1%, demand factor +1% (STR), **occupancy-based adjustment -5%**, DSO +5% (Reyhan 2 Dec) = £335. No event line.
- Yesterday's breakdown was not captured. Whether an event was dropped from PriceLabs' calendar or the demand factor was recomputed is **NOT KNOWN**.
- PriceLabs' Mile End event list now starts at 21 Dec ("Pre Christmas Season").
- **Revenue at stake is only on open nights:** P20 18 Dec, P11 18 Dec, P13 18-19 Dec, Scott Ellis 18-19 Dec, P12 18-19 Dec, Eagle Wharf 13 19 Dec.

**(d) Reyhan's remaining edits (a-reyhan-2011): nothing changed since 2 Dec 20:43Z. No log entry on P11, P04, P05, P13, P20 or Scott Ellis.**
- **P11** (live DSO list):
  - **Darts 9-16 Dec -7%, min 3** (updated 1 Dec 21:32:10Z). Open nights 14-16 Dec: **186 / 187 / 191 = £564** (yesterday £540). Conflicts with `policy.json` `listing_facts.P11.darts_override_24oct` (+5%). **Confirm or revert.**
  - **17-18 Dec -5%, min 2:** 207 / 249 = £456.
  - 24-25 Dec -2%; 23 Dec -2% min 3; **8 Dec +50% min 1: £277**; January -8% (3-29 Jan open: **£4,383**, 27 nights, £144-£185).
- **P12 3 Dec +10%:** expired (past date). **New P12 edit: 2 Jan-28 Feb -2%.** Against Corentin's "cut PriceLabs discounts". **Confirm or revert.**
- **February -2% on P04 / P05 / P13 / P20; January -2% on P04 / P05 / P13 / P20; Scott Ellis 4 Jan-28 Feb -2%:** still live (no log entry since 2 Dec).
- **P13 base 270** (3064856 / 3090701 / Vrbo) is unchanged. PriceLabs recommends **245 / 242**: the base is **+10.2% / +11.6%** above that.

**(e) a-eaglewharf-0212: still NOT applied.**
- Live `get_customizations` 3593001: base 295 (19 not moved to 289); occupancy profile **"Aggressive"**; **far-out +30% after 150 days**; min stay weekday 3 / **weekend 4** to 90 days.
- Booking Recency Factor on (default). Last-minute "No Discount (Gradual)".
- The only Eagle Wharf change is **Reyhan's 3 Dec 20:51Z DSOs on 19: 23-26 Dec +5%; 29-31 Dec +5% min 4**.
- Eagle Wharf 13 (no log entry) still has 27 Dec **min 7** and 28 Dec **min 6**.

---

### CRITICAL

**C1. P12 Mile End: handback reversed in Smoobu, not in policy. Is P12 still ours after 13 Dec? Corentin to confirm and update `policy.json` `handbacks.P12`.**
- **Fact:** Smoobu block 14 Dec 2026-29 Jun 2029 cancelled 3 Dec 18:55:26 (Smoobu time). P12 is now open every night from 14 Dec to 27 Dec and from 6 Jan.
- Booking.com sold **28 Dec-6 Jan (9 nights), room £1,853.07** (£1,544.22 ex-VAT, ADR £171.58), commission £300.46, created 3 Dec 19:12, after the cancellation.
- PriceLabs: base **299** (Reyhan 18:14:56Z; was 284; recommended 281); DSOs 7-20 Dec min 3, 21-27 Dec +5%, 28 Dec-1 Jan min 5, **2 Jan-28 Feb -2%**.
- **Now on sale (Smoobu = PriceLabs 07:24Z):**
  - 14-27 Dec **£3,905** (at P75 for those dates, +24.7% vs P50)
  - 7-13 Dec £1,854
  - 6 Jan-2 Feb **£5,852** (28 nights, £194-£224; Smoobu 07:24:02Z)
- **The KPI pack is still handback-aware for P12.** `sync_issues` 7 (7-13 Dec only), `bounds.open_nights` 7, `avg_open_price_next30` £251, pace 30 -65%. It ignores 14 Dec onward and the £1,853.07 stay.
- **Check:** Smoobu > 2699998 > Blocked dates; Corentin: who cancelled the block, and is the handback off?

### HIGH

**H1. P12: the base change sat unpushed for 13 h 08 m (3 Dec 18:14:56Z -> 4 Dec 07:23:37Z). Smoobu was £579 (5.3%) below PriceLabs on 49 open nights; fixed now.**
- The 28 Dec-5 Jan stay may have been sold on those lower prices: £2,493 vs £2,626, **-£133** (estimate, if Smoobu time is UTC).
- `kpi_pack` `sync_issues` P12 (7 nights, -£13 to -£15) was real, not a false positive.
- The base-price change did not trigger its own push. The DSO edit 19 s earlier did (18:14:50Z).
- **Check:** after any base-price edit, confirm "Last Sync" moves; PriceLabs support: does a base change queue a push?

**H2. t-pl-push-1811 day 17: rule (b) held, but six listings pushed after 07:00Z and P02 held by 12 s.**
- After 07:00Z: P07 07:01:07, P01 07:01:24, P10 07:01:34, P09 07:02:10, P08 07:02:24 and **P12 07:23:37Z**.
- Morning gaps were 23 h 30 m-23 h 37 m on 16 listings; P02 23 h 59 m 48 s. No log entry for the morning pushes.
- **Deadlines today:** P13 Vrbo **11:44:49Z**, P11 Vrbo 17:06:02Z, P03 **17:23:44Z**, P12 Vrbo 19:51:10Z, Eagle Wharf 19 **20:51:48Z**, P02 **5 Dec 00:22:38Z**.
- **Check:** PriceLabs > Listings > Last Sync; Account Settings > sync time; support ticket status NOT CHECKED.

**H3. Reyhan's edits, Corentin to confirm or revert (unchanged since 2 Dec, plus one new):**
- **P11 darts 9-16 Dec -7%:** open 14-16 Dec 186 / 187 / 191 = **£564**. Conflicts with `policy.json` `listing_facts.P11.darts_override_24oct`.
- **P11 17-18 Dec -5%:** 207 / 249 = **£456**.
- **NEW: P12 2 Jan-28 Feb -2%** (3 Dec 17:56:36Z, also on the Vrbo copy).
- February -2% on P04 / P05 / P13 / P20 (P04 / P05 / P20 min 4); January -2% on P04 / P05 / P13 / P20; Scott Ellis 4 Jan-28 Feb -2%; P11 January -8%.
- **Check:** DSOs on 3064196 (9-18 Dec, January), 2699998 (2 Jan-28 Feb), 3588993, and February on 3562176 / 3166592 / 3064856 / 3547481.

**H4. Eagle Wharf (3593000 / 3593001): none of a-eaglewharf-0212 applied (day 2).**
- 19: base 295; Aggressive; weekend min 4; far-out +30% after 150 days (live `get_customizations`).
- **13: 26-28 Dec £240 / £235 / £301 = £776, min 4 / 7 / 6, before the 29 Dec booking: cannot sell as arrivals** (yesterday £772).
- 19 now: 23-26 Dec +5% (214 / 218 / 217 / 221); 27 Dec min 7, 28 Dec min 6; 29-31 Dec +5% min 4 (287 / 276 / 279).
- 19 open 13-17 Dec 217 / 202 / 203 / 212 / 214. Occupancy next 30: 13 at 27%, 19 at 33%, market 53-54%.
- **Check:** 3593000 / 3593001 > Base, Occupancy profile, Far-out, Min stay; DSO 26-28 Dec on 3593000.

**H5. The 18-19 Dec engine drop on open nights (section c): watch, do not override blind.**
- P20 18 Dec **£335** (was 375); P11 18 Dec **£249** (280); P13 18-19 Dec **£224 / £239** (281 / 297); Scott Ellis 18-19 Dec **£368 / £406** (472 / 525); Eagle Wharf 13 19 Dec **£201** (255).
- No edit caused it. The cause inside the engine is NOT KNOWN.
- **Check:** PriceLabs > Market Dashboard / event calendar for 18-19 Dec; P20 occupancy-based adjustment (-5% on 17-18 Dec although P20 is 80% booked next 30 vs market 41%).

**H6. P13 Shepherd's Bush.**
- **9 Dec £162 / £164 (3064856 / 3090701), min 2, between the 7-8 Dec block and the 10-12 Dec booking: cannot sell.**
- Base 270 vs recommended 245 / 242.
- Open 13-17 Dec on 3064856 **212 / 208 / 202 / 205 / 212 = £1,039**; 18-21 Dec 224 / 239 / 287 / 289, min 2.
- **Check:** Smoobu 3064856 calendar 7-8 Dec; DSO 9 Dec min stay on both twins.

### MEDIUM

**M1. P05 Abbey Rd (numbers).**
- **6-11 Feb Airbnb booking (created 4 Dec 00:10, Smoobu time):**
  - Room **£1,487.14 = £297.43/night**, cleaning £195, commission £260.73.
  - PriceLabs `booked_price` 6-10 Feb 450 / 430 / 430 / 425 / 425 = **£2,160**; Smoobu now £2,159.
  - Paid / `booked_price` = **0.688** (note: `booked_price` drifts after booking). 0.9 x 0.9 x 0.85 = 0.6885 fits, but that split is inference only.
  - Smoobu at booking time: NOT KNOWN (last push before was 3 Dec 07:17:45Z; yesterday's dumps end 1 Feb).
  - The Feb -2% DSO (min 4) applies to these nights.
- **Valentine's week is open:** the 13-17 Feb Airbnb stay was **cancelled** (modified 21 Nov). 11-17 Feb 434 / 461 / 464 / 432 / 425 / 435 / 445, **min 4**. 5 Feb 448 is the last night of the open 1-5 Feb run (5 nights; sellable).
- December:
  - 7-8 Dec **425 / 425 = £850**; 13-14 Dec **450 / 443 = £893**, min 2.
  - 21 Dec **£2,218** and 29 Dec **£2,622** (+300%, min 1): confirm intent.
  - January 4-28 **£8,764** (yesterday £9,311, -£547, same 25 nights, no edit: engine).

**M2. P11 Camden (numbers).**
- **8 Dec £277, min 1** (+50% DSO).
- 23 Dec £291, min 3 (24-25 Dec 272 / 273 min 2; 19-22 and 26-27 booked). Only a 23-26 Dec stay fits.
- 19-22 Dec and 26-27 Dec DSOs carry **min 4** (booked now). 28 Dec min 5; 29 Dec-1 Jan min 4.
- January £4,383 (27 nights).

**M3. Scott Ellis Gardens (3588993, unmapped).**
- **29-31 Dec +5% min 4: 691 / 674 / 674**; 1 Jan 559 (min 3). The 29 Dec-1 Jan run (4 nights, £2,598) can sell as one stay.
- Min 4 at 25 days out is above the 2-3 night policy.
- January 3-31 £8,054 (-2% still on). 18-19 Dec engine drop (H5).

**M4. P20 Waterford Court.**
- **14-18 Dec 284 / 284 / 280 / 323 / 335 = £1,506** (yesterday £1,459).
- 26 Dec **£633**, min 1.
- January £6,289 (29 open nights); only 10 Jan under £200 (£193). Min price 180.

**M5. P04 Barking (min 3 everywhere, policy).**
- 6-9 Dec **159 / 160 / 161 / 159 = £639**.
- 13-15 Dec **166 / 162 / 165 = £493**.
- 20-23 Dec **204 / 205 / 204 / 206 = £819**.
- January 4-29 **£3,716** (£137-£151).

**M6. P14 (numbers only):** 60 of 60 open nights at **£565** = min = base (`kpi_pack` `bounds` at_min_share 1.0). Recommended base 503. Pushed 06:37:36Z.

**M7. Floor and ceiling (4 Dec-2 Feb, raw files).**
- 0 nights at min and 0 at max on every listing except P14.
- Lowest nights: P04 £137 (min 90), P11 £144 (120), P13 £162 (110), Eagle Wharf £167 / £175 (165), P20 £193 (180), P12 £195 (100).
- 180-night shares: NOT CHECKED (files end 2 Feb).

**M8. Base vs market** (`data/snapshots/2026-12-03/market.csv`, bedroom-matched; P12 from live `get_neighbourhood_data` 4 Dec)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| Eagle Wharf 13 / 19 (1 BR) | 295 | 172 / 211 | +71.5% / +39.8% |
| **P12** | **299** (was 284) | 203 / 234 | **+47.3% / +27.8%** |
| P20 | 330 | 253 / 317 | +30.4% / +4.1% |
| P13 | 270 | 214 / 265 | +26.2% / +1.9% |
| Scott Ellis (3 BR) | 450 | 376 / 477 | +19.7% / -5.7% |
| P04 | 200 | 171 / 210 | +17.0% / -4.8% |
| P05 (4 BR) | 550 | 564 / 693 | -2.5% / -20.6% |
| P11 | 286 | 295 / 328 | -3.1% / -12.8% |
| P01 | 253 | 261 / 327 | -3.1% / -22.6% |
| P06 | 357 | 415 / 533 | -14.0% / -33.0% |

- `kpi_pack` `market_percentiles` is null for every ref (`missing.market` = "empty"; no 4 Dec `market.csv` in the snapshot).

**M9. Min stay and orphans** (policy 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Cannot sell:** P13 9 Dec; Eagle Wharf 13 26-28 Dec as arrivals.
- **At risk:** P04 the leftover night in 6-9 / 20-23 Dec.
- **Above policy within 2 months:**
  - Eagle Wharf weekend 4, and 27 Dec min 7 / 28 Dec min 6 on both.
  - Scott Ellis and Eagle Wharf 19 29-31 Dec min 4.
  - P11 28 Dec min 5 and 29 Dec-1 Jan min 4.
  - P12 28 Dec-1 Jan min 5 (now booked).
  - Min 4 from 1 Feb on P04 / P05 / P20.
- **Min-1 DSOs:** P11 8 Dec; P05 21 / 29 Dec; P20 26 Dec; P06 12 Dec.
- `kpi_pack` `gaps` is empty for every ref. The gap-fill setting is UNKNOWN.

**M10. Listing hygiene** (live `get_listing_data`; `data/id_map.json` and `build/properties.py` last committed 22 Oct, likely out of date)
- **Unchanged from 3 Dec.** 23 PriceLabs listings, all push on, none hidden.
- **Not in id_map:** 3593000 / 3593001 Eagle Wharf and 3588993 Scott Ellis.
- **In id_map but gone from PriceLabs:** Channex copies of P01 / P08 / P09 / P10, P04 Vrbo `_20df…`, P13 Vrbo `_d0a5…` / `_125c…`, three `_unmatched`.
- **Stale:** P02 Vrbo `_ca1c…` stale since 24 Feb 07:31:33Z.
- **Push separately and not this morning:** Vrbo copies of P11 / P12 / P13.
- **Channex:** P03 priced via Channex.
- **No PriceLabs listing:** P15-P19.
- **Pack vs PriceLabs:**
  - **P12 base 270 (pack) vs 299 now**, max 400 vs 2,000
  - P13 base 235 vs 270
  - P14 400 / 475 / 800 vs 565 / 565 / 2,000
  - maxima P05 780 vs 3,500, P04 450 vs 2,000, P11 400 vs 1,200
- **P12 in the pack and in `policy.json` is "handed back"; PriceLabs and Smoobu now sell it.** Question: update id_map / policy?

**M11. DSOs that pin prices** (logs plus live DSO lists)
- Premiums:
  - P05 21 / 29 Dec +300%
  - P20 26 Dec +100%
  - P06 12 Dec +75% (£539)
  - P11 8 Dec +50%
  - **P12 21-27 Dec +5%**
  - P13 13-21 Dec +3% / +5%
  - Scott Ellis 28-31 Dec +5%, 19 Dec +2%
  - **Eagle Wharf 19 23-26 / 29-31 Dec +5%**
- Discounts: H3.
- Floors: P14 min = base £565; P20 min 180.

Data gaps:
1. Smoobu `created-at` / `modifiedAt` time zone: UNKNOWN. It decides whether the P12 block cancellation (18:55:26) came before or after Reyhan's 17:56Z PriceLabs edits. It also decides whether the 28 Dec-6 Jan booking (19:12) came after the 18:14:50Z push (Smoobu £2,493) or before it (Smoobu then NOT KNOWN). Who cancelled the block: NOT RECORDED (Smoobu API gives no user).
2. The trigger of the 4 Dec 06:37-07:02Z pushes and of P12's 07:23:37Z push: no log entry, NOT KNOWN. Push history between 3 Dec morning and 4 Dec morning for P14 and Eagle Wharf 13 is not observable (only the last push is returned).
3. The 3 Dec price breakdown for 18-19 Dec was not captured, so event removal vs demand-factor change is NOT KNOWN.
4. P05 Smoobu rates for 6-10 Feb at booking time: NOT KNOWN (outside the 3 Dec dumps). The Airbnb split of the 0.688 ratio is not seen on Airbnb: NOT CHECKED.
5. No 4 Dec `market.csv`; base-vs-market uses 3 Dec rows (P12 live).
6. 180-night floor/ceiling shares and anything after 2 Feb (P05 Feb from a live call): NOT CHECKED.
7. Gap-fill setting and listing-default min stays for P04 / P05 / P11 / P12 / P13 / P20: UNKNOWN.
8. Reasons for Reyhan's 3 Dec edits: blank. Corentin's approval: NOT CHECKED.
