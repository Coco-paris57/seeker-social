## PriceLabs audit (D = 2026-12-05)

**Sources**
- Snapshot `data/snapshots/2026-12-05/`: `listings.csv` (from `raw/listing_data.json`, saved 06:55Z), `prices.csv`, 20 `raw/prices_*.json` (saved 06:55-07:03Z, 6 Dec-3 Feb), `reservations.csv`, `market.csv` (rows pulled 5 Dec 07:02-07:07Z by the market agent). Baseline: `data/snapshots/2026-12-04/raw/` and `reports/2026-12-04/sections/pricelabs.md`. KPI pack `reports/2026-12-05/kpi_pack.json`: `sync_issues` 0 on every ref; `market_percentiles` null on every ref (`missing.market` = "empty"); `bounds` / `avg_open_price_next30` only for P04, P05, P06, P11, P13, P14, P20.
- **Live PriceLabs reads on 5 Dec, one call per message, all read-only, all status 200:**
  - `get_user_logs` for listing, group and account (4-5 Dec)
  - `get_listing_data` (all 23 listings, about 07:05Z)
  - `get_listing_prices` with `reason`: 3588993 18-20 Dec; 3593000 15-19 Dec; 3064856 13 Dec; 3090701 13 Dec
  - `get_customizations`: 3593000 (all); 3064856 (occupancy, booking factor, last minute)
  - `get_listing_date_overrides`: 3593000, 2699998
- **Live Smoobu reads (GET only):**
  - `/api/rates` for all 18 apartments, 5 Dec-3 Feb, at **07:05:35Z**, about one minute after the live `get_listing_data`.
  - `/api/reservations` for 2699998, 3593000 and 3593001 (dates, channel, amounts and timestamps only).
  - Dumps are in `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl05/`.
- No write, sync or refresh tool was called.
- **Policy respected:** P02/P03/P06/P07 blocks are intentional; P14 is reported as numbers only; P13 is one flat; 15%/20% stay discounts and the Visibility Booster are not raised; P04 min 3 is not raised. Reyhan's edits that conflict with standing decisions are listed as **confirm or revert** for Corentin. P12 is shown both ways (handback-aware per `policy.json` `handbacks.P12`, and continuing).

### First questions answered

**(a) Changes since 4 Dec 06:00Z: 6 listing entries, all Reyhan (web, one IP), 5 Dec 00:08:45-00:10:24Z. Group 0, account 0.**

| Time (Z) 5 Dec | Listing | Change |
|---|---|---|
| 00:08:45 | P04 Barking 3562176 | **DSO 6-26 Dec -3%, min 3** (new) |
| 00:08:55 | P04 3562176 | **DSO 2-31 Jan -4%, min 3** (was -2%) |
| 00:09:47 | Eagle Wharf 13 3593000 | DSO 26 Dec min 3 |
| 00:09:56 | 3593000 | DSO **27 Dec +5%, min 2** (was min 7) |
| 00:10:14 | 3593000 | DSO **24-26 Dec +5%** |
| 00:10:24 | 3593000 | DSO 26 Dec min 3 again. **This overwrote 26 Dec's +5%:** the live DSO for 26 Dec is min 3 with no price; 24-25 Dec keep +5%. |

- There is **no entry on P12, P13, P11, P05, P20, Scott Ellis or Eagle Wharf 19**, and no base, min, max or push (`push_price`) entry on any listing.
- **Eagle Wharf 13 (3593000), up about 20%: NOT a-eaglewharf-0212. The cause is a new Airbnb booking.**
  - Live `get_customizations` (unchanged): base 295, occupancy profile **"Aggressive"**, far-out **+30% after 150 days**, min stay weekday 3 / **weekend 4** to 90 days, Booking Recency default, last-minute "No Discount (Gradual)".
  - Hidden 0.9 is an Airbnb/Smoobu setting and cannot be seen in PriceLabs: NOT CHECKED here.
  - **Smoobu: Airbnb 8-15 Dec (7 nights), created 4 Dec 11:10 (Smoobu time).** Total £1,145.04, commission £177.48. The PriceLabs ADR is **£142.15**, so the room is £995.04.
  - PriceLabs `booked_price` on those nights was 191/194/210/224/222/175/167 = **£1,383**. Paid room = **0.719x**. This matches the 0.72 Airbnb tier the channel agent reported on 4 Dec. The 6 Dec night is inside a Smoobu "Blocked channel" block (1-7 Dec).
  - The 6-14 Dec "+19-22%" is the `price` field on blocked or booked nights, so it has no revenue effect.
  - **Open 15-19 Dec rose 169/174/176/196/201 -> 205/212/213/239/249 (+£202).** `reason` shows **Occupancy Based Adjustment -15%** on each date, with seasonality -9% to -12% and demand -7% to +10%.
  - The 1.21 ratio fits a move from the -30% band to the -15% band of the Aggressive 0-15-day table after the booking (occupancy next 30 days 27% -> 47%). That reading is an inference: yesterday's breakdown was not captured.
  - a-eaglewharf-0212 item 4 is **partly met by Reyhan's edits**: 26 Dec min 3 and 27 Dec min 2 (was 4 / 7). **28 Dec is still min 6** (£300), before the 29 Dec-3 Jan Airbnb stay. 28 Dec can still sell as part of a 26-28 or 27-28 Dec stay.
- **P13 3064856, down about 12%: no base or customisation change.** Base is still 270 on both twins (live `get_listing_data`), and there is no log entry, so **a-p13-base-0312 has not been applied**.
  - `reason` for 13 Dec on both twins: the market price is the same **£259** (seasonality -1%, demand -3%).
  - **3064856:** Occupancy Based Adjustment **-25%**, then **Booking Recency Factor -6%**, then DSO +3% = **£188**.
  - **3090701:** Occupancy Based Adjustment **-20%**, then DSO +3% = **£214**. It has no Booking Recency line.
  - Settings on 3064856 (live): profile Aggressive; Booking Recency default "5% after 15 days with no booking, up to 15% at 45 days". The newest booking date in its 5 Dec file is 16 Nov.
  - PriceLabs prices the two Smoobu listings separately, although `policy.json` `linked_listings.P13` says they are one flat with combined bookings.
  - Why the occupancy band differs between the twins (-25% vs -20%) is NOT KNOWN.
- **P12: no PriceLabs change, and no Smoobu re-block.**
  - Live DSO list: newest `updated_at` is **3 Dec 18:14:37Z**: 5-6 Dec -1% min 2; 7-20 Dec min 3; 21-25 Dec +5% min 3; 26-27 Dec +5% min 2; 28 Dec-1 Jan min 5; **2 Jan-28 Feb -2%**. Base 299, recommended base 281.
  - Smoobu: the 14 Dec 2026-29 Jun 2029 "Blocked channel" is still **type "cancellation"** (modifiedAt 3 Dec 18:55:26). No new block exists.
  - **New Booking.com 7-15 Dec (8 nights): created 4 Dec 13:27** (Smoobu time). Total £1,662.23, room **£1,512.23 (£189.03/night)**, commission £249.33.
    - The PriceLabs ADR is **£157.52 = room ÷ 1.2 ÷ 8 (ex-VAT view)**.
    - PriceLabs `booked_price` 7-14 Dec was 251/248/254/257/292/298/254/232 = **£2,086**. This equals Smoobu at 4 Dec 07:24Z (yesterday's section), so no push changed those nights before the sale.
    - Paid room = **0.725x Smoobu**. Against an estimated Booking.com Standard (Smoobu x 1.15 = about £2,399) it is 0.630x. The weekly 15% discount explains 0.85 of that; the rest is promotions (channel agent).
    - **Handback split:** nights 7-13 Dec are inside the managed period: 7 x £189.03 = **£1,323.20** (ex-VAT £1,102.67). The 14 Dec night is after the policy handback: **£189.03** (ex-VAT £157.52).
  - **The +15% on 6-14 Dec is the `price` field on booked nights.** But **open 15-18 Dec also rose: 226/228/237/255 -> 265/263/273/297.** P12 occupancy next 30 days went 30% -> **57%** against a market of 46%.
  - P12 last push was **00:10:06Z** with no log entry, so its trigger is NOT KNOWN.

**(b) t-pl-push-1811 day 18. Morning part HELD: all 18 Smoobu listings had pushed by 06:51:34Z (first time this week with none after 07:00Z). The 24 h part probably FAILED on 2 listings.** Sources: previous pushes from the 4 Dec live reads (`reports/2026-12-04/sections/pricelabs.md`); latest from live `get_listing_data` about 07:05Z (identical to `listings.csv` 06:55Z). Only the latest push is visible, so a push in between cannot be ruled out.

| Listing | Previous push (Z) | Latest push (Z) 5 Dec | Gap |
|---|---|---|---|
| **P02 2999946** | 4 Dec 00:22:38 | 00:23:14 | **24 h 00 m 36 s (over by 36 s)** unless an unseen push happened between 4 Dec about 07:21Z and 5 Dec 00:22:38Z. Blocked (policy), so no revenue at risk. |
| **Eagle Wharf 19 3593001** | 3 Dec 20:51:48 | 06:51:34 | **33 h 59 m 46 s** unless an unseen push happened between 4 Dec about 07:27Z and 20:51:48Z. No `push_price` log entry. |
| P12 2699998 / P04 3562176 / EW13 3593000 | 4 Dec 07:23:37 / 06:54:48 / 06:45:08 | **00:10:06 / 00:10:12 / 00:10:48** (P04 and EW13 straight after Reyhan's edits; P12 trigger unknown) | 16 h 46 m / 17 h 15 m / 17 h 26 m; **no morning push today** |
| P14, P05, P20, P06, Scott Ellis, P11, P13 x2 | 4 Dec 06:37:36-06:57:33 | 06:17:46-06:35:48 | 23 h 38 m-23 h 40 m |
| P07, P01, P10, P09, P08 | 4 Dec 07:01:07-07:02:24 | 06:38:41-06:39:46 | 23 h 37 m |
| P13 Vrbo `_3d48…` | 3 Dec 11:44:49 | **4 Dec 12:37:18** | **24 h 52 m 29 s** |
| P11 Vrbo `_7fd3…` | 3 Dec 17:06:02 | 06:38:58 | **37 h 32 m 56 s** (unless unseen push) |
| P12 Vrbo `_386e…` | 3 Dec 19:51:10 | 00:12:03 | **28 h 20 m 53 s** (unless unseen push) |
| P03 Channex | 3 Dec 17:23:44 | **4 Dec 16:53:52** | 23 h 30 m 08 s |

- **Same-minute check, PriceLabs vs Smoobu:**
  - Live `get_listing_data` about 07:05Z shows the same `last_refreshed_at` as the snapshot price files on every listing, so the snapshot prices are the live prices.
  - **Smoobu `/api/rates` at 07:05:35Z equals PriceLabs `price` on every open night 5 Dec-3 Feb on all 18 apartments: 0 nights over £2, and min stay equal on every open night.**
  - `user_price` in today's files is stale: it still carries yesterday's price (e.g. Scott Ellis 20 Dec `user_price` 459, Smoobu 353).
- **Pattern, inference only:** a listing pushed off-cycle in the evening or overnight did not get the next morning push. This happened to EW19 (3 Dec 20:51Z, no push on the 4 Dec morning) and P12 (3 Dec 18:14Z, pushed only 07:23Z after a read). Today it applies to P12, P04 and EW13 (00:10Z, no morning push).
  - **If the pattern holds, their next push comes about 06:35Z on 6 Dec, about 30 h 25 m later.**
  - **Deadlines:**
    - Today: P13 Vrbo **12:37:18Z**, P03 **16:53:52Z**
    - 6 Dec: **P12 00:10:06Z, P04 00:10:12Z, EW13 00:10:48Z**, P12 Vrbo 00:12:03Z, P02 00:23:14Z

**(c) The 20 Dec drop and the 18-19 Dec drop come from the PriceLabs engine's Occupancy Based Adjustment, not from an edit.** There is no log entry on any affected listing.
- **Scott Ellis 3588993 `reason` (refresh 06:33:50Z):** **Occupancy Based Adjustment -20% on 18, 19 and 20 Dec.**
  - 18 Dec: seasonality 0%, demand 0%, £453 -> **£363**
  - 19 Dec: seasonality +2%, demand +7%, -20%, DSO +2% = **£403**
  - **20 Dec:** seasonality +2%, **demand -4%** (STR), -20% = **£353** (4 Dec £459)
  - There is no event line. The Mile End list starts at "Pre Christmas Season" (21 Dec), and for 20 Dec that event appears only as STLY.
- **Mechanism, inference:** the Aggressive tables on 3593000 and 3064856 use lead-time bands 0-15 / 16-30 / 31-60 days. At the same occupancy, the 0-15 band cuts deeper (e.g. at 50% occupancy: -15% vs 0%). On 5 Dec, 20 Dec is 15 days out, and yesterday 19 Dec was 15 days out. This fits a band crossing, but does not explain why 18 Dec also dropped on 4 Dec. The Scott Ellis profile itself was NOT CHECKED.
- 20 Dec moves (4 -> 5 Dec raw files), split by whether revenue is at stake:
  - **Open:**
    - Scott Ellis 459 -> **353**
    - P13 3064856 287 -> **200**
    - 3090701 298 -> **227**
    - **P04 204 -> 162**
    - EW13 236 -> 222
  - **No revenue effect:** P06 408 -> 348 (blocked, policy); P02 182 -> 162 (blocked); P11 276 -> 243, P20 336 -> 285, P05 678 -> 585 (booked).
- The 18-19 Dec drop holds today: Scott Ellis 18/19 Dec **363/403** (was 472/525 on 3 Dec); P13 3064856 196/209; P11 18 Dec 246; P20 18 Dec 338.

**(d) Reyhan's remaining edits (a-reyhan-2011): no change since 3 Dec.** There are no log entries on P11, P05, P13, P20, Scott Ellis or P12. **New: P04 6-26 Dec -3% and January -2% -> -4%** (section a).
- **P11 (prices from the 5 Dec file):**
  - Darts 14-16 Dec **184/185/189 = £558**, min 3. -7% DSO; conflicts with `policy.json` `listing_facts.P11.darts_override_24oct` (+5%).
  - 17-18 Dec -5%: **207/246 = £453**.
  - 8 Dec +50%, min 1: **£277**.
  - January (-8%): 29 open nights **£4,774** (£144-£193).
  - 23-25 Dec 274/252/259 = £785 (yesterday £836; engine, no log).
- **January/February -2%:** still on P05, P13 (x3), P20, Scott Ellis (4 Jan-28 Feb) and **P12 (2 Jan-28 Feb, verified live)**. P04 January is now -4%.
- **P12 base 299:** unchanged (recommended 281).
- **P04, down about 7%:** Reyhan's 6-26 Dec -3% plus engine (6 Dec uncustomized 161 -> 152).
  - Open nights now vs yesterday:
    - 6-9 Dec **146/150/151/148 = £595** (yesterday £639)
    - 13-15 Dec **154/148/151 = £453** (£493)
    - 20-23 Dec **162/201/200/202 = £765** (£819)
  - January 28 nights **£3,920** (£4,008).
  - P04 occupancy next 30 days is **63% against a market of 29%**, yet this is a new PriceLabs discount. That goes against Corentin's "cut PriceLabs discounts". **Confirm or revert.**
- **P05:** 7-8 Dec 425/425 = £850 and 13-14 Dec 448/437 = £885, min 2.
  - **21 Dec £2,105** (yesterday 2,218) and **29 Dec £2,461** (2,622), both +300% DSO with min 1: engine moved them, no log.
  - The "Christmas/NYE down" on 20, 25-28, 30-31 Dec is the `price` field on booked nights, with no revenue effect.
  - January 25 nights **£8,811** (£8,764).
  - Valentine's 13-16 Feb: outside today's files, NOT CHECKED (no P05 log entry, so the DSOs are unchanged).
- **P13 9 Dec:** **£143 (3064856) / £163 (3090701), min 2**, one night between the 7-8 Dec block and the 10-12 Dec booking. **It cannot sell.**
- **P14 (numbers only):** 60 of 60 open nights at **£565** (= min = base); occupancy next 30 days 0% against a market of 46%; recommended base 503; pushed 06:17:46Z.
- **Scott Ellis NYE:** 29/30/31 Dec **703/683/683, min 4**; 1 Jan 559, min 3. The 29 Dec-1 Jan run is 4 nights, **£2,628** (yesterday £2,598). It sells as one stay; min 4 at 24 days out is above the 2-3 night policy.

---

### CRITICAL

**C1. P12 Mile End: still selling past the policy handback, and a second post-handback night is now sold. Corentin to confirm a-p12-handback-0412 and update `policy.json` `handbacks.P12`.**
- **Fact:** the Smoobu block from 14 Dec is still cancelled (type "cancellation", modifiedAt 3 Dec 18:55:26). The new Booking.com stay 7-15 Dec (made 4 Dec 13:27, room £1,512.23) includes the **14 Dec night (£189.03)**, which falls after the policy handback.
- PriceLabs has had no change since 3 Dec 18:14:37Z (live DSO list): base 299, push on, last push 00:10:06Z.
- **Now on sale (Smoobu = PriceLabs, 07:05Z):**
  - 15-27 Dec, 13 nights, **£3,879** (min 3; 26-27 Dec min 2). On the same nights yesterday: £3,617.
  - **6 Jan-3 Feb: 29 nights, £6,070** (January 26 nights £5,430 plus 1-3 Feb £640), with -2% still on.
- **Both views:**
  - Handback-aware: P12 is fully booked through 13 Dec; nothing is left to sell.
  - Continuing: 42 open nights to 3 Feb.
  - `kpi_pack` is handback-aware for P12 (`bounds` null, `sync_issues` 0).
- **Check:** Smoobu > 2699998 > Blocked dates; PriceLabs 2699998 > DSO list; Corentin's decision.

### HIGH

**H1. t-pl-push-1811 day 18: rule (b) was not fully clean.** The morning part held (all 18 Smoobu listings pushed by 06:51:34Z). Two 24 h breaches are likely unless an unseen push happened:
- **P02** 24 h 00 m 36 s. Blocked (policy).
- **Eagle Wharf 19** 33 h 59 m 46 s.
- The Vrbo copies are also over 24 h: P13 24 h 52 m, P11 37 h 33 m, P12 28 h 21 m.
- **P12, P04 and EW13 got no morning push today** (last push 00:10Z). If that continues, their 6 Dec deadlines (**00:10:06 / 00:10:12 / 00:10:48Z**) will be missed.
- **Check:** PriceLabs > Listings > Last Sync on 2699998, 3562176 and 3593000 before midnight. Account Settings > sync time. The support ticket status is NOT CHECKED.

**H2. Reyhan's new edits, 5 Dec 00:08-00:10Z (Corentin: confirm or revert).**
- **P04 3562176:** 6-26 Dec -3% min 3; **2-31 Jan -4%** (was -2%). Open December nights lost **£138**: 6-9 Dec -£44, 13-15 Dec -£40, 20-23 Dec -£54. Part of that is the engine. P04 is pacing 63% vs a 29% market. This conflicts with "cut PriceLabs discounts".
- **Eagle Wharf 13 3593000:** 24-25 Dec +5% (242/245); 27 Dec +5% min 2 (£246). **26 Dec lost its +5%** when 26 Dec min 3 was re-saved at 00:10:24Z (now £239). Ask Reyhan whether 26 Dec +5% was meant.
- **Check:** PriceLabs 3562176 > DSO 6-26 Dec and 2-31 Jan; 3593000 > DSO 24-27 Dec.

**H3. P13 twins split by 10-12% on 13-19 Dec through engine layers, not settings (one flat, policy).**
- 3064856 open 13-21 Dec **£1,790** (yesterday £2,078, **-£288**). Twin 3090701 is **£2,029**.
- 13 Dec: 3064856 £188 = occupancy -25%, recency -6%, DSO +3%. 3090701 £214 = occupancy -20%, DSO +3%. Same market price £259 on both.
- The cheaper twin now sets the flat's price. Policy wants a slight gap, not 12%.
- **a-p13-base-0312 (base 270 -> 250) is not applied.**
- **9 Dec (£143 / £163, min 2) is an orphan that cannot sell.**
- **Check:** 3064856 / 3090701 > Customizations > Booking Recency Factor and Occupancy-based profile (are the twins set the same?); DSO 9 Dec min 1 on both.

**H4. Common 20 Dec drop (and 18-19 Dec): Occupancy Based Adjustment -20% on Scott Ellis (`reason`).**
- Open nights hit on 20 Dec: Scott Ellis **£353** (was 459), P13 **£200 / £227** (287 / 298), **P04 £162** (204), EW13 £222 (236). In total **£320 lower than yesterday on those 5 open nights**.
- **Check:** PriceLabs > Customizations > Occupancy Based Adjustment profile (Aggressive, 0-15-day band) on 3588993, 3064856, 3090701 and 3562176. Do not override blind: Scott Ellis pacing is 43% vs a 48% market next 30 days.

**H5. Eagle Wharf: a-eaglewharf-0212 still not applied (day 4).** On 13 (live): base 295, Aggressive, weekend min 4, far-out +30% after 150 days. On 19: base 295 (live `get_listing_data`), other settings not re-read today and no log entry.
- **New on 13: Airbnb 8-15 Dec**, room **£995.04 (£142.15/night) = 0.719x** the £1,383 PriceLabs price at booking. That lifted occupancy and the open 15-19 Dec prices (+£202).
- **7 Dec (£177, min 3)** is a one-night orphan between the Smoobu block (1-7 Dec) and that stay: it cannot sell (PriceLabs `unbookable` 1).
- 28 Dec is still min 6.
- 19: 27 Dec min 7, 28 Dec min 6, 29-31 Dec min 4 (290/275/279); occupancy next 30 days 27% vs a 53% market.
- **Check:** 3593000 / 3593001 > Base, Occupancy profile, Far-out, Min stay; DSO 7 Dec and 28 Dec on 3593000.

### MEDIUM

**M1. a-reyhan-2011 carry-over (unchanged, numbers in section d).**
- P11: darts -7% **£558**; 17-18 Dec -5% **£453**; 8 Dec +50% **£277**; January -8% **£4,774**.
- January/February -2% on P05, P13, P20, Scott Ellis and P12.
- **Check:** DSOs on 3064196, 3166592, 3064856, 3547481, 3588993, 2699998.

**M2. P05 Abbey Rd:**
- 7-8 Dec £850 and 13-14 Dec £885, min 2.
- 21 Dec **£2,105** and 29 Dec **£2,461**, both +300% min 1: confirm intent.
- January £8,811.

**M3. Scott Ellis (3588993, unmapped):**
- NYE 29 Dec-1 Jan **£2,628**, min 4 / 4 / 4 / 3.
- 18-20 Dec 363/403/353 (H4).
- January 31 nights £9,208.

**M4. P20 Waterford Court:**
- 14-16 Dec 280/278/279; 17-18 Dec 322/338.
- **26 Dec £602, min 1** (+100% DSO).
- January 29 nights £6,249 (lowest 10 Jan £191; min 180).
- 20-31 Dec down on booked nights only.

**M5. P14 (numbers only):** 60/60 open nights at £565 (`kpi_pack` `bounds.at_min_share` 1.0); 0% occupancy next 30 days.

**M6. Floor and ceiling (6 Dec-3 Feb, raw files).**
- 0 nights at min and 0 at max on every listing except P14.
- Lowest nights:
  - P04 £133 (min 90)
  - P11 £144 (120)
  - P13 £143 (110)
  - Eagle Wharf £167 / £175 (165)
  - P20 £191 (180)
  - P12 £196 (100)
- 180-night shares: NOT CHECKED (files end 3 Feb).

**M7. Base vs market** (`data/snapshots/2026-12-05/market.csv`, rows pulled 5 Dec 07:02-07:07Z, bedroom-matched)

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

**M8. Min stay and orphans** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Cannot sell:** P13 9 Dec; EW13 7 Dec.
- **At risk:** P04 the leftover night of 6-9 Dec and 20-23 Dec (min 3, policy).
- **Above policy within 2 months:**
  - Eagle Wharf weekend 4; EW13 28 Dec min 6; EW19 27 Dec min 7 / 28 Dec min 6.
  - Scott Ellis and EW19 29-31 Dec min 4.
  - P11 28 Dec min 5 (booked) and 29 Dec-1 Jan min 4 (booked).
- **Min-1 DSOs:** P11 8 Dec; P05 21 / 29 Dec; P20 26 Dec.
- `kpi_pack` `gaps` is empty for every ref. The gap-fill setting is UNKNOWN.

**M9. Listing hygiene** (live `get_listing_data`; `data/id_map.json` last committed 22 Oct, `build/properties.py` 21 Oct, both likely out of date). Unchanged from 4 Dec:
- 23 PriceLabs listings, all push on, none hidden.
- **Not in id_map:** 3593000, 3593001, 3588993.
- **Stale:** P02 Vrbo `_ca1c…` since 24 Feb.
- **Vrbo copies push separately:** P13 Vrbo last push 4 Dec 12:37:18Z.
- **Channex:** P03 is priced via Channex.
- **No PriceLabs listing:** P15-P19.
- **Pack vs PriceLabs:** P12 base 270 vs 299 and max 400 vs 2,000; P13 base 235 vs 270; P14 400 / 475 / 800 vs 565 / 565 / 2,000; maxima P05 780 vs 3,500, P04 450 vs 2,000, P11 400 vs 1,200.
- **P12 in the pack and `policy.json` is "handed back", but it is selling.**

**M10. DSOs that pin prices** (logs plus live lists)
- Premiums:
  - P05 21 / 29 Dec +300%
  - P20 26 Dec +100%
  - P06 12 Dec +75% (past or blocked)
  - P11 8 Dec +50%
  - P12 21-27 Dec +5%
  - P13 13-21 Dec +3% / +5%
  - Scott Ellis 28-31 Dec +5%, 19 Dec +2%
  - EW19 23-26 / 29-31 Dec +5%
  - **EW13 24-25 and 27 Dec +5% (new)**
- Discounts: H2 and M1.
- Floors: P14 min = base £565; P20 min 180.

Data gaps:
1. Push history between observations cannot be seen (PriceLabs returns only the last push). So the P02 (+36 s), EW19, P11 Vrbo and P12 Vrbo breaches are "unless an unseen push". The trigger of the 5 Dec 00:10:06Z P12 push (no log entry) is NOT KNOWN.
2. The 4 Dec price breakdown was not captured. The previous band on EW13 (about -30%) and on P13 3064856 (before -25% / -6%) is inferred from price ratios. Why the twins sit in different occupancy bands is NOT KNOWN. The Scott Ellis and 3090701 customization settings were not read today.
3. Smoobu timestamp time zone UNKNOWN. In December London is UTC, so 4 Dec 13:27 / 11:10 is most likely UTC, but this is not verified.
4. Hidden 0.9 on Eagle Wharf (Airbnb/Smoobu side): NOT CHECKED here.
5. Anything after 3 Feb (P05 Valentine's 13-16 Feb, 180-night shares): NOT CHECKED.
6. Gap-fill setting and listing-default min stays for P04, P05, P11, P12, P13 and P20: UNKNOWN.
7. Reasons for Reyhan's 5 Dec edits: blank. Corentin's approval: NOT CHECKED.
