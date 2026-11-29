## PriceLabs audit (D = 2026-11-29)

**Sources**
- Snapshot `data/snapshots/2026-11-29/`: `raw/listing_data.json` (21 listings, none added or removed), 17 `raw/prices_*.json` (30 Nov 2026-28 Jan 2027), `raw/neighbourhood_P13.json`, `listings.csv`, `prices.csv` (PriceLabs price + Smoobu rate, 30 Nov-28 Jan), `reservations.csv`. Baseline: `data/snapshots/2026-11-28/` (same files) and `reports/2026-11-28/sections/pricelabs.md`. `market.csv` is not in today's snapshot; the 28 Nov rows (`data/snapshots/2026-11-28/market.csv`, pulled 28 Nov 07:19-07:21Z) are used. `kpi_pack.json` 29 Nov.
- Live PriceLabs reads, 29 Nov, all 200, read only, **one call per message**, in this order: `get_user_logs` listing, group, account (28-29 Nov); `get_listing_date_overrides` P13 3064856, P13 3090701, P12 2699998, P05 3166592, P04 3562176, P11 3064196, 3588993; `get_customizations` P13 3064856; `get_listing_data` (all); `get_listing_date_overrides` P06 3288517, P20 3547481. No write, sync or refresh tool was called. Smoobu was not read in this section (Smoobu rates come from `prices.csv`).
- Scripts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl29/` (`mv.py` = day-on-day price / uncustomized / ratio per date; `an29.py` = floor, orphans, min stay).
- Window: the price files and `prices.csv` cover 30 Nov-28 Jan only (60 nights), so floor/ceiling and min stay are for 60 nights, not 180, and the 5-night (2+ months) / 7-night (4+ months) tiers cannot be tested today.
- **Policy respected:** P02/P03/P06/P07 blocks intentional (P06 numbers only); P14 special setup (numbers only); P13 is one flat; 15% / 20% stay discounts and Visibility Booster are policy; P04 never under 3 nights; P04 2 Dec deprioritised; handbacks (P01, P08, P09, P10, P12 after 13 Dec) excluded. Reyhan's policy conflicts go to Corentin as **confirm or revert**.

### Changes since 28 Nov 06:00Z
- **PriceLabs logs: 7 listing entries, 0 group, 0 account.** All 7 are Reyhan, web, "Added Date Specific Override":

| Time (Z) | Listing | Dates | Override |
|---|---|---|---|
| 28 Nov 08:55:03 | P13 3064856 | 13-21 Dec | min 3, **no price** (replaces the earlier DSO on those dates) |
| 08:55:03 | P13 3090701 and Vrbo `_3d48…` (copied from parent 3064856) | 13-21 Dec | min 3, no price |
| 20:46:32 | 3588993 Scott Ellis | 13-16 Dec | min 2 |
| 20:46:50 | 3588993 | 27 Dec | min 3 (was 7) |
| 20:46:59 | 3588993 | 28 Dec | **+5%**, min 2 (was 5) |
| 20:47:13 | 3588993 | 26 Dec | min 3 (was 4) |

- **Nothing was logged on P04, P05, P06, P11 or P12.** Nothing on P13 prices. The live DSOs on those listings match yesterday's (all `updated_at` values unchanged; read today).
- **Settings** (`listings.csv` 28 vs 29 Nov): base, min, max, push flag and recommended base unchanged on all 21 listings.
- **Smoobu-side changes visible in the snapshot (not in PriceLabs logs):**
  - **P11 Camden: the 5 Jan 2027-2029 "Blocked channel" block is gone.** 3-28 Jan are all open in `prices.csv` and in `raw/prices_3064196.json` (07:07:49Z), which were Blocked from 5 Jan on 28 Nov (07:07:08Z). When the block was removed: between those two times, not more precisely.
  - **P06 6-7 Dec and 12 Dec are now unavailable in Smoobu** (`prices.csv` `available` False; True on 28 Nov). PriceLabs still shows them open (blank status, `unbookable` = 1, 270 / 257 / 280, min 3).

---

### CRITICAL

**C1. t-pl-push-1811 (day 12): close rule (b) FAILED again on 29 Nov, on P11 3064196 and on 3588993 Scott Ellis.** (Sources: `raw/listing_data.json`; live `get_listing_data` 29 Nov; `get_user_logs`; `listings.csv` 28 Nov.)

| Listing | Previous push (Z) | Next push (Z) | Gap | By 07:00Z? | Trigger |
|---|---|---|---|---|---|
| **P11 3064196** | 28 Nov 07:07:09 -> **18:25:18** | **29 Nov 07:07:50** | 12 h 42 m | **No** | 18:25Z: no log entry; NOT KNOWN (it fits the P11 rebooking made 28 Nov, but the Smoobu creation time was not read here) |
| **3588993 Scott Ellis** | 28 Nov 06:21:16 -> **20:50:13** | **29 Nov 07:08:58** | 10 h 19 m | **No** | 20:50Z came 3 min after Reyhan's 20:46-20:47Z edits (edit-triggered) |
| P13 3064856 / 3090701 | 28 Nov 07:07:09 / 07:07:12 | 06:52:29 | **23 h 45 m** | yes (13 min under 24 h) | n/a |
| P12 2699998 | 07:07:09 | 06:38:48 | 23 h 31 m | yes | n/a |
| P05 / P06 / P04 | 07:07:16 / 07:07:22 / 07:07:19 | 06:38:49 / 06:38:56 / 06:38:52 | 23 h 31-33 m | yes | n/a |
| P20 3547481 | 06:21:11 | 06:08:27 | 23 h 47 m | yes | n/a |
| P02, P07, P01, P10, P08, P09, P14, P03 (Channex) | 00:22-04:57Z | 00:22:50, 02:39:02, 02:52:41, 03:26:03, 04:18:45, 04:28:44, 04:48:16, 02:33:49 | under 24 h | yes | n/a |

- **P11 had no overnight push.** Its 29 Nov push at 07:07:50Z and Scott Ellis's at 07:08:58Z fall inside the Dispatcher pull ("re-refreshed 07:07Z / 07:08Z"). Whether the pull caused them: NOT KNOWN.
- "<24 h after the last push" held on every Smoobu listing. "By 07:00Z" failed on 2. **Rule (b) has now failed on 28 Nov (7 listings) and 29 Nov (2 listings).**
- **Vrbo copies push in the daytime only:** P13 `_3d48…` 28 Nov **09:07:54Z** (12 min after Reyhan's 08:55Z copy), P11 `_7fd3…` **18:27:45Z** (2 min after the P11 parent), P12 `_386e…` **19:59:30Z** (no log entry; trigger NOT KNOWN). They pass 24 h at 09:07Z, 18:27Z and 19:59Z today. The P02 Vrbo copy `_ca1c…` has not pushed since 24 Feb 07:31:33Z.
- **Were the overnight Smoobu changes registered? Yes, both.**
  - **P13 Booking.com 7-10 Dec cancellation:** at the 06:52:28Z refresh, 7-9 Dec are open on **both twins**, min 2. 3064856 **193 / 188 / 189 = £570** (uncustomized £581); 3090701 **176 / 172 / 172 = £520** (£508). On 28 Nov both were Booked / Blocked and priced 217 / 215 / 209 and 209 / 207 / 202. 10 Dec stays Booked (check-in) on 3090701 (Airbnb 10-13 Dec) and Blocked on 3064856.
  - **P11 Booking.com 4-8 Dec (made 28 Nov):** 4-7 Dec **Booked**, `booked_date` 2026-11-28, at the 07:07:49Z refresh. PriceLabs ADR is **£175.42** (x4 = £701.68), while the Smoobu total is £841.99. The £140.31 difference is NOT EXPLAINED. Whether the 18:25Z refresh already had it: NOT KNOWN (only the latest file is kept).
- **Check:** PriceLabs > Listings > Last Sync for 3064196 and 3588993 around 01:00Z and 06:30Z on 30 Nov. Add 29 Nov to the support ticket (whether it was sent: NOT CHECKED).

### HIGH

**H1. The overnight price drops are the engine, not an override. No one applied the proposed P12 -7% / -10%.** Method: day-on-day change in PriceLabs `price`, in `uncustomized_price` and in their ratio (`mv.py`). A falling uncustomized price with an unchanged DSO = engine output. A ratio change with a flat uncustomized price = the customization layer (occupancy, last-minute, booking recency). Smoobu figures are from `prices.csv` 28 vs 29 Nov.

| Listing | Move (Smoobu, 28 -> 29 Nov) | Uncustomized | DSO / log | Cause |
|---|---|---|---|---|
| **P13 3064856, 30 Nov-13 Dec (14 n)** | -8.8% to -12.6%, e.g. 30 Nov 229 -> 204, 1 Dec 233 -> 206, 5 Dec 247 -> 221, 7-9 Dec 217 / 215 / 209 -> 193 / 188 / 189 | **-15% to -25%** (1 Dec 211 -> 165; 30 Nov 197 -> 147) | DSOs unchanged (-1% / -3% / -7% / -2%, set 16 Oct-20 Nov) | **Engine** (uncustomized price). The ratio rose, so the customizations cushioned it. Why the engine fell: NOT KNOWN (cancellation reopened 7-9 Dec; demand data refresh not visible) |
| **P13 3064856, 15-29 Dec (15 n)** | **up** +10.4% to +16.9%, e.g. 18 Dec 226 -> 256, 19 Dec 230 -> 261, 29 Dec 248 -> 290 | flat (241 -> 241, 250 -> 250) except 29 Dec +13% | 13-21 Dec min 3 / no price (Reyhan 08:55Z); 22-29 Dec DSOs unchanged | **Customization layer** (ratio 0.92-1.01 -> 1.03-1.19). It also moved on 22-29 Dec, outside Reyhan's dates, so it is not her edit. These dates are 16-30 days out, where 3064856's Aggressive occupancy profile goes up to +5% at 80% / +10% at 100% occupancy. Booking Recency is on (default). Exact factor: NOT KNOWN |
| P13 3090701, 30 Nov-13 Dec | -13.6% to -16.9% (1 Dec 225 -> 187) | -15% to -25% | unchanged | Engine |
| **P12, 13 nights** | 30 Nov-3 Dec **249 / 234 / 245 / 249** (was 252 / 261 / 275 / 275 on 27 Nov; -10.3% / -10.9% / -9.5% on 1-3 Dec); 7-10 Dec 262 / 266 / 264 / 265 -> **240 / 243 / 246 / 247**; 11-13 Dec 279 / 284 / 265 -> **271 / 270 / 244** | -4.3% to -12.6% | **No edit.** -2% DSO 30 Nov-10 Dec (27 Nov 14:56Z) and min 3 on 11-13 Dec (10 Nov 16:28:36Z) still live | **Engine.** The proposed -7% / -10% and min 2 on 11-13 Dec were **NOT applied** |
| P04, 6-9 Dec (and 30 Nov-12 Dec booked nights) | 160 / 160 / 162 / 159 -> **151 / 151 / 153 / 150** (-5.6%); 13-14 Dec went **up** 166 / 134 -> 158 / 152 | 6-9 Dec 195 / 199 / 200 / 191 (27 Nov file) -> 187 / 188 / 193 / 185 | No edit; -5% 6-26 Dec (27 Nov 15:02:33Z) unchanged | Engine plus customization ratio (-3%) |
| P11, 19 Dec and 29-31 Dec | 330 -> 297; 446 / 447 / 448 -> 389 / 350 / 350 | -9% / -16% / -22% / -22% | DSOs unchanged (+1% 19 Dec, -2% 29-31 Dec, set Sep) | Engine. **All four nights are booked** (Booking.com 19-23 Dec and 26 Dec-3 Jan), so no revenue effect |
| P05, 14 Dec | 486 -> **392** | 563 (27 Nov file) -> 472 | 14 Dec min 2, no price (20 Nov 22:52Z) | Engine (and the ratio is 0.83) |
| P05, 29 Dec | 2,172 -> **2,606** | 877 -> 966 | +300%, min 1 (9 Nov 14:08:30Z) unchanged | Engine (uncustomized up 10%) times the +300% DSO |
| P06 8 / 14 Dec | 334 -> 293 / 353 -> 303 | n/a | -2% unchanged | 8 Dec is now a booked check-in and 14 Dec is blocked (intentional); no effect |
| P14 28-29 Dec | 516 / 601 -> **450** / 564 | 516 -> 432 | n/a | Engine; the £450 floor binds on 28 Dec (special setup, numbers only) |
| P20 17 Dec | 333 -> 312 | 361 -> 344 | 0% DSO, min 3 | Engine |
| P01, P02, P08, P09, P10 | late-December moves of 5-16% | similar | n/a | All on blocked / handback nights; no effect |

- **The "P13 29 nights down ~10%" in the pull notes is half right.** 14 nights fell (30 Nov-13 Dec) and **15 rose** (15-29 Dec).
- **P13 1 Dec survived, at +25%, not the +50% in policy:** DSO +25%, min 1 (18 Nov 12:14:53Z) on both twins. **206 / 187** (uncustomized 165 / 144); yesterday 233 / 225. Corentin: confirm or revert to +50% (`policy.json` `intentional_overrides.P13`).
- **Check:** PriceLabs 3064856 > Customizations > Occupancy Based Adjustment (16-30 day band) and Booking Recency Factor. 2699998 > DSO 30 Nov-13 Dec.

**H2. a-reyhan-2011: all of Reyhan's 27 Nov discounts are still live. None reverted.** (Live overrides, read 29 Nov; `updated_at` unchanged.)

| DSO (Reyhan 27 Nov) | Live today | Pushed today |
|---|---|---|
| **P05 29 Nov-2 Dec -10%**, min 3 (15:00:25Z) | yes | 30 Nov-2 Dec **421 / 425 / 428 = £1,274** (28 Nov 429 / 432 / 442 = £1,303). No P05 stay arrives 29 Nov in `reservations.csv`; the next is 3 Dec. Tonight (29 Nov) is not in the price file |
| **P05 4-31 Jan -10%**, min 3 (15:00:31Z) | yes | 4-28 Jan 25 n **£8,561** (uncustomized £9,509) |
| **P05 1-28 Feb -8%**, min 4 (15:00:37Z) | yes | February is outside the file window: NOT CHECKED |
| **P04 6-26 Dec -5%**, min 3 (15:02:33Z) | yes | 6-9 Dec £605; 13-19 Dec £1,018; 20-26 Dec £1,037 |
| **P06 3-13 Dec -2%**, min 3 (15:02:00Z) | yes | only 2 Dec is open (£327, min 1, +25% DSO of 23 Nov) |
| **P12 30 Nov-10 Dec -2%**, min 2 (14:56:39Z / 14:56:54Z) | yes | see H3 |

- Still in place from earlier: P13 1 Dec +25% (H1); P11 23-25 Dec min 2, no price, **273 / 252 / 258 = £783** (£794).
- Corentin: confirm or revert each. Record the outcome in `policy.json`. Whether Corentin approved them: NOT CHECKED (no source).

**H3. P12 Mile End, last open nights before the 13 Dec handback: 11 nights, £2,738, no edit.** (Sources: `prices.csv`; `raw/prices_2699998.json` 06:38:47Z; live P12 overrides.)
- **30 Nov-3 Dec: 249 / 234 / 245 / 249 = £977, min 2** (yesterday £1,063; uncustomized £693). Still a 4-night gap between stays.
- **7-13 Dec: 240 / 243 / 246 / 247 / 271 / 270 / 244 = £1,761**, min 2 / 2 / 2 / 2 / 3 / 3 / 3 (yesterday £1,885; uncustomized £1,557).
- The engine has already cut these nights overnight: **-£86 (-8.1%)** on 30 Nov-3 Dec and **-£124 (-6.6%)** on 7-13 Dec. That is about the proposed -7% on 7-13 Dec, but short of -10% (-£189).
- **Orphan risk unchanged:** 14 Dec is blocked (handback). With min 3 on 11-13 Dec, **12 and 13 Dec arrivals can never sell**. An 11 Dec arrival sells only as 11-13 Dec. Any stay ending 12 or 13 Dec leaves **270 / 244** unsellable.
- **Check:** 2699998 > DSO 11-13 Dec min 3. Whether to set 12-13 Dec min 2 and 13 Dec min 1 is Corentin's call. No price proposal here: the engine already moved.

**H4. P11 Camden: January is open again after the block came off, priced at £151-192 a night under the -8% DSO.** (Sources: `prices.csv`; `raw/prices_3064196.json` 28 vs 29 Nov; live P11 overrides; `data/snapshots/2026-11-28/market.csv`.)
- **3-28 Jan: 26 open nights, £4,418** (uncustomized £4,773). DSO -8%, min 3 on 2-31 Jan (20 Nov 22:50:18Z) costs **£355** over those nights. Nights run from 151 (3 Jan) to 192 (16 Jan).
  - Base £286; market 2 BR P50 £292 / P75 £329.
  - While blocked, the same dates showed 183-230 (blocked nights are priced differently).
- **3-4 Jan (151 / 166) is no longer an orphan:** it is now the start of an open run.
- **t-p11-block2029-2311: block removed (day 7). Close it, after Corentin confirms** Camden is not handed back. If so, record it in `policy.json` (no handback). Whether the block is removed all the way to 31 Jul 2029: NOT CHECKED (the files end 28 Jan).
- **8 Dec (t-p11-8dec-orphan):** still a 1-night gap between the 4-8 Dec and 9-14 Dec stays. **£292, min 1** (+50% DSO of 15 Nov; net +22% over uncustomized £239). It is sellable as a 1-night stay. The 4-8 Dec rebooking ends on 8 Dec, so it did not fill the gap. **Fixed in the sense that it can sell; not filled.**
- **Check:** 3064196 > DSO 2-31 Jan -8% (a-discount-cut: keep or cut, given the block is gone).

**H5. P13 twins (t-p13-twins): the gap widened to about 15% on 13-21 Dec. The proposed +5% on 3090701 16-18 Dec was not applied.** (Sources: `raw/prices_3064856.json`, `raw/prices_3090701.json` 06:52:28Z; live overrides on both.)
- **13-21 Dec: 3064856 £2,112 vs 3090701 £1,842 (+£270, +14.7%)**; yesterday +£137 (about 8%).
  - Per night: 13-14 Dec +9.5% / +9.7%; **15-21 Dec +15.5% to +16.2%** (for example 19 Dec 261 / 225).
  - The cause is the 3064856 customization rise (H1). Both twins now carry the **same** 13-21 Dec DSO (min 3, no price; Reyhan 28 Nov 08:55Z, copied to 3090701), so that DSO does not create the gap.
- **3-23 Jan: £3,339 vs £3,477 (-£138)**; yesterday -£184.
- Within the 60-night window, **0 of 39** jointly open nights are identical, which is fine: policy says never identical.
- **Min stay 2 -> 3 on 15, 16, 20 and 21 Dec** on 3064856 (Reyhan's DSO).
- **Check:** 3090701 > DSO 13-21 Dec (now min 3 only). +5% on 3090701 16-18 Dec would bring those nights to about 208 / 217 / 232 (estimate; gap about 10%).

**H6. Plan items (PriceLabs side)**

| Item | Status 29 Nov | Numbers (yesterday) |
|---|---|---|
| t-pl-push-1811 | **Day 12; rule (b) failed again** (C1) | P11 07:07:50Z, 3588993 07:08:58Z |
| a-reyhan-2011 | **Nothing reverted** (H2) | P05 30 Nov-2 Dec £1,274 (£1,303) |
| a-discount-cut | **Nothing cut**; no PriceLabs edit on P04 / P05 / P11 / P20 | P11 Jan -8% now matters (H4, £355); P05 Jan uncustomized £9,509 vs pushed £8,561 |
| t-p04-xmas-1711 | Still the opposite direction (-5% DSO) | 20-26 Dec **146 / 145 / 145 / 150 / 151 / 150 / 150 = £1,037** (£1,032); uncustomized £1,311 |
| a-p04-dec-1611 | -5% still on 6-26 Dec | 6-9 Dec **151 / 151 / 153 / 150 = £605** (£641; uncustomized £753), min 3, 4-night pocket; 13-19 Dec **£1,018** (£1,003); 13 Dec £158 (£166) |
| a-p05-dec | +300% min 1 unchanged | 21 Dec **£2,163** (£2,178; uncustomized £688); 29 Dec **£2,606** (£2,172; £966); 7-8 Dec **385 / 373 = £758** (£767); 13-14 Dec **396 / 392 = £788** (£890) |
| t-p05-valentine-2211 | -8% min 4 still on 1-28 Feb | 13-16 Feb: NOT CHECKED (outside the 28 Jan window) |
| t-p13-twins | Not applied; gap widened (H5) | 13-21 Dec £2,112 vs £1,842 |
| P20 26 Dec +100% | Unchanged (DSO 18 Nov 12:17:57Z, min 1) | **£555** (£565; uncustomized £381, +45.7%) |
| t-p20-minstay-2711 | DSO min 3 on every open night to 31 Jan (1-20 Dec 0%, 1-31 Jan -5%); 27-31 Dec min 5-6; 26 Dec min 1. Policy after 30 Nov: **UNKNOWN** (`policy.json` `listing_facts.P20`) | 14-18 Dec **284 / 299 / 295 / 312 / 328 = £1,518** (£1,545) |
| t-p12-0713-2811 | **Not applied** (H1, H3) | 7-13 Dec £1,761; min 3 on 11-13 Dec |
| t-p11-8dec-orphan | Sellable at min 1, not filled (H4) | £292 |
| t-p11-block2029-2311 | **Block removed** (H4) | 3-28 Jan £4,418 |
| t-seg-blocks-2411 | Reyhan edited min stays (H7) | 26-29 Dec £2,270 (£2,227) |

**H7. Scott Ellis Gardens 3588993: Reyhan edited it on 28 Nov 20:46-20:47Z, but it is still unmapped.** (Sources: `get_user_logs`; live overrides; `raw/prices_3588993.json` 07:08:57Z.)
- **26-29 Dec: 513 / 503 / 624 / 630 = £2,270.** Min 3 / 3 / 2 / 4 (was 4 / 7 / 5 / 4). 28 Dec has a +5% DSO (uncustomized 594).
  - 26-28 Dec and 27-29 Dec now sell as 3-night stays.
  - A 26-28 Dec sale leaves 29 Dec (£630, min 4) unsellable before the closed 30 Dec.
- **13-16 Dec min 2:** 13-14 Dec **339 / 319** (a 2-night gap before the 15 Dec block) and 16 Dec £400 now sell.
- 4-5 Jan **324 / 316 = £640** (264 / 255 yesterday), min 2 / 3.
- **Smoobu prices for 3588993 are blank in `prices.csv`**, so sync is not checked for this listing.
- **Question for Corentin (unchanged):** Reyhan prices this flat, so is it ours? Is it P21 for `id_map.json`, `policy.json` and the pack? Are the 8 Dec and 15 Dec blocks intended?

### MEDIUM

**M1. Sync: 0 differences over £2** on all 16 Smoobu listings with a Smoobu rate in `prices.csv` (30 Nov-28 Jan). `kpi_pack` `sync_issues` is empty everywhere. One status mismatch: **P06 6-7 Dec and 12 Dec are closed in Smoobu but open in PriceLabs** (`unbookable` = 1).
- Possible causes, none verified: a manual Smoobu block, or Smoobu closing nights it cannot sell at min 3.
- P06 is an intentional-block listing: numbers only. **270 / 257 / 280 = £807** (yesterday 271 / 262 / 283, then open in Smoobu at min 3 and unsellable).

**M2. Min stay and orphans, 30 Nov-28 Jan** (`an29.py`; policy 2-3 nights inside 2 months)
- **Unsellable:** P12 12-13 Dec as arrivals (H3); 3588993 29 Dec after a 26-28 Dec sale (H7).
- **Gaps where only one stay shape sells:** P04 6-9 Dec (£605, min 3: only 3-4 nights; P04 rule forbids under 3); P12 11-13 Dec.
- **Sellable short gaps a gap-fill rule already covers through DSOs:**
  - P13 1 Dec 206 / 187 (min 1).
  - P13 7-9 Dec (£570 / £520, min 2).
  - P11 8 Dec £292 (min 1) and 23-25 Dec £783 (min 2).
  - P05 7-8 Dec £758 and 13-14 Dec £788 (min 2); P05 21 Dec £2,163 and 29 Dec £2,606 (min 1).
  - P20 26 Dec £555 (min 1).
  - P06 2 Dec £327 (min 1).
  - P04 2 Dec £403 (min 1; deprioritised).
- **Above 3 inside 2 months:**
  - 3588993: 20 Dec, 29 Dec, 10 Jan, 15-17 Jan, 22-24 Jan (4).
  - P14 weekends (4; special setup).
- The 5- and 7-night tiers: NOT CHECKED (window ends 28 Jan).
- `kpi_pack` `gaps` is empty for every ref and misses all of the above.
- Gap-fill / Orphan Day setting: **UNKNOWN** (`get_customizations` returns no orphan field).

**M3. Floor and ceiling, 30 Nov-28 Jan** (`prices.csv` open nights vs `listings.csv` min / max)
- **P14: 55 of 60 (91.7%) at the £450 minimum** (`kpi_pack` `bounds` 0.917, average open price £450.00). Only 29 Dec-2 Jan are above it (564 / 592 / 588 / 503 / 468). The floor sets the price. Special setup: numbers only.
- **Every other listing: 0 at min and 0 at max.** Open nights: P04 44, P11 39, P13 39 per twin, 3588993 39, P05 34, P20 32, P12 11, P06 1.
- 180-night shares: NOT CHECKED today (no 180-night Smoobu pull in this section).

**M4. Base vs market** (`data/snapshots/2026-11-28/market.csv`, bedroom-matched; P13 from today's `raw/neighbourhood_P13.json`, 2 BR P50 215 / P75 268, n = 114)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| P12 | 284 | 206 / 234 | **+37.9% / +21.4%** |
| P20 | 330 | 253 / 317 | +30.4% / +4.1% |
| 3588993 (3 BR) | 450 | 378 / 473 | +19.0% / -4.9% |
| P13 | 250 | 215 / 268 | +16.3% / -6.7% |
| P04 | 200 | 174 / 210 | +14.9% / -4.8% |
| P11 | 286 | 292 / 329 | -2.1% / -13.1% |
| P01 | 253 | 261 / 333 | -3.1% / -24.0% |
| P05 (4 BR) | 550 | 580 / 702 | -5.2% / -21.7% |
| P06 | 357 | 414 / 529 | -13.8% / -32.5% |

- UNKNOWN (no row in `market.csv`): P02, P03, P07, P08, P09, P10, P14. `kpi_pack` `market_percentiles` is empty for every ref.

**M5. Listing hygiene and the info pack** (live `get_listing_data`; `data/id_map.json` and `seeker-estates/build/properties.py`, both last committed 22 Oct, so likely out of date)
- **21 PriceLabs listings, all push on, none hidden.** No change to base, min or max.
- **Vrbo copies push separately and inherit DSOs.** Reyhan's 08:55Z P13 DSO was copied to `_3d48…`. For their push times see C1. **Question (unchanged): should they push at all?**
- **Unchanged:**
  - P02 Vrbo `_ca1c…` stale since 24 Feb.
  - 3588993 is not in id_map, policy or the pack (H7).
  - id_map entries not in PriceLabs: `_unmatched` Marylebone Vrbo x3; P01 / P04 / P08 / P09 / P10 `pricelabs_other`; P13 Vrbo `_d0a5…` / `_125c…`.
  - P13 twins share coordinates 51.5088201, -0.2342476 (one flat, policy).
  - P03 is priced via Channex (pushed 02:33:49Z).
  - P15-P19 have no PriceLabs listing. P20 is not in the info pack.
- **Pack vs PriceLabs (unchanged; the pack is likely out of date):**
  - Mins match, except P14 (pack 400, PriceLabs 450).
  - Every PriceLabs max is above the pack's.
  - Bases differ on P01, P04, P05, P06, P09, P11, P12, P13 and P14.
  - P05 is 5-bed in the pack and 4-bed in PriceLabs (policy: 4).
- **New:** with the P11 block gone, check whether `policy.json` / the pack need a Camden note (H4).

Data gaps:
1. Trigger of the P11 18:25:18Z refresh (no log entry), of the P12 Vrbo 19:56:56Z refresh, and of the 07:07-07:08Z pushes of P11 / 3588993 during the pull: NOT KNOWN. Only the latest push time is kept, so intermediate pushes cannot be seen.
2. Exact customization factor behind the +10-17% on P13 3064856 15-29 Dec, and the engine driver behind the uncustomized falls (P13, P12, P04, P05): NOT KNOWN. Customizations were re-read only for 3064856.
3. Previous price value of the P13 13-21 Dec DSO before Reyhan's 08:55Z replacement: NOT KNOWN (logs show new values only).
4. When and by whom the P11 2029 block was removed in Smoobu, and whether it is gone to 31 Jul 2029: NOT CHECKED (Smoobu not read; files end 28 Jan).
5. Why P06 6-7 / 12 Dec closed in Smoobu: NOT KNOWN.
6. P11 4-8 Dec: PriceLabs ADR £175.42 x4 = £701.68 vs Smoobu £841.99 (£140.31 gap): NOT EXPLAINED.
7. Smoobu rates for 3588993 are blank in `prices.csv`: sync not checked.
8. February (P05 Valentine 13-16 Feb), 180-night floor/ceiling, and the 5- / 7-night min-stay tiers: NOT CHECKED (window ends 28 Jan).
9. Corentin's approval of Reyhan's 27-28 Nov DSOs: NOT CHECKED. Support ticket for t-pl-push-1811: NOT CHECKED.
10. OTA displayed prices (Airbnb, Booking.com, Vrbo, including P12 Booking.com Standard 7-10 Dec): NOT CHECKED in this section.
11. `market.csv` for 29 Nov is not in the snapshot; the 28 Nov rows were used. P20 min-stay policy from 1 Dec: UNKNOWN.
