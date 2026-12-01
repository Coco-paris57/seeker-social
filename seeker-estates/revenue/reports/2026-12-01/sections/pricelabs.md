## PriceLabs audit (D = 2026-12-01)

**Sources**
- Snapshot `data/snapshots/2026-12-01/`: `raw/listing_data.json`, 17 `raw/prices_*.json` (2 Dec 2026-30 Jan 2027), `raw/neighbourhood_P13.json`, `listings.csv`, `prices.csv`. Baseline: `data/snapshots/2026-11-30/` and `reports/2026-11-30/sections/pricelabs.md`. Also `reports/2026-12-01/kpi_pack.json`.
- Live PriceLabs reads on 1 Dec, about 07:05-07:25Z. All returned 200. They were read only and made **one call per message**, in this order:
  - `get_user_logs` for listing, group and account (30 Nov-1 Dec)
  - `get_listing_date_overrides` for 3064856, 3090701, 3064196, 3547481, 3166592, 3562176, 2699998, 3288517 and 3588993
  - `get_customizations` for 3064856, 3064196 and 3547481
  - `get_listing_data` for all listings
- No write, sync or refresh tool was called. Smoobu was not read; Smoobu rates come from `prices.csv`.
- Scripts are in `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl01/`. `mv.py` gives the day-on-day price, uncustomized price and their ratio. `an01.py` covers floor, orphans and min stay.
- **Window:** the price files cover 2 Dec-30 Jan (60 nights), so the 180-night shares and the 5-/7-night tiers are tested only through the live DSOs. 1 Dec (tonight) is not in today's files.
- **Policy respected:**
  - P02/P03/P06/P07 blocks are intentional, so P06 gets numbers only. P14 is a special setup: numbers only.
  - P13 is one flat. The 15%/20% stay discounts and the Visibility Booster are policy.
  - P04 is never sold under 3 nights. P04 2 Dec is deprioritised.
  - Handbacks are excluded: P01, P08, P09, P10, and P12 after 13 Dec.
  - Reyhan's edits that conflict with standing decisions go to Corentin as **confirm or revert**.

### Changes since 30 Nov 06:00Z
- **The PriceLabs logs show 15 listing entries, 0 group and 0 account. All 15 were made by Reyhan (web), between 30 Nov 23:42:38Z and 23:44:54Z.** That is 1 setting change and 14 DSOs (4 of them copied by PriceLabs to the Vrbo children). **Nothing was logged on P13, P06, P14 or Scott Ellis.**

| Time (Z) 30 Nov | Listing | Change | Previous value |
|---|---|---|---|
| 23:42:38 | P12 2699998 (+ Vrbo `_386e…`) | 30 Nov-1 Dec **-8%**, min 3 | -5%, min 3 (29 Nov) |
| 23:42:44 | P12 (+ Vrbo) | 2-6 Dec **-4%**, min 2 | -2%, min 2 (27 Nov) |
| 23:42:49 | P12 (+ Vrbo) | 7-11 Dec **-8%**, min 3 | -5%, min 3 (29 Nov) |
| 23:43:11 | P11 3064196 (+ Vrbo `_7fd3…`) | 1-3 Dec **-4%**, min 2 | 1 Dec -2% min 3; 2-3 Dec: NOT IN LOGS |
| 23:43:22 | P11 (+ Vrbo) | **14-16 Dec -5%**, min 3 (darts nights) | -2%, min 3 (29 Nov) |
| 23:43:50 | P05 3166592 | 1-2 Dec **-5%**, min 2 | -2%, min 2 (29 Nov) |
| 23:43:54 | P05 | 7-8 Dec **-5%**, min 2 | -1% (per 30 Nov report) |
| 23:44:01 | P05 | 13-14 Dec **-2%**, min 2 | min 2, no price |
| **23:44:29** | **P20 3547481** | **Minimum price 200 -> 180** | 200 |
| 23:44:54 | P04 3562176 | 6-26 Dec **-2%**, min 3 | -5%, min 3 (27 Nov) |

- **Who lowered the P20 minimum from 200 to 180:** Reyhan, on 30 Nov at 23:44:29Z (web).
- **Why:** NOT RECORDED. The log entry has no reason field, and the DSO `reason` fields are blank.
- **Inference only:** yesterday's report flagged that the Jan -7% DSO had put 10 and 18 Jan on the £200 floor, and the new £180 floor releases exactly those nights. Effect today: **8 January nights now price under £200**:

  | Jan night | 7 | 10 | 11 | 12 | 13 | 14 | 18 | 19 |
  |---|---|---|---|---|---|---|---|---|
  | Price | £199 | £184 | £198 | £199 | £197 | £190 | £186 | £193 |

  That is **£54 below what a £200 floor would give** (estimate at today's engine prices). Base (330) and max (1800) are unchanged. Source: `listings.csv` 30 Nov vs 1 Dec; `raw/prices_3547481.json`.
- **Was the 23:44Z batch edit-triggered? Yes.** Each listing pushed 20-96 s after Reyhan's last edit on it:

  | Listing | Last edit (Z) | Push (Z) | Delay |
  |---|---|---|---|
  | P12 | 23:42:49 | 23:44:25 | +96 s |
  | P11 | 23:43:22 | 23:44:35 | +73 s |
  | P05 | 23:44:01 | 23:44:47 | +46 s |
  | P20 | 23:44:29 | 23:44:57 | +28 s |
  | P04 | 23:44:54 | 23:45:14 | +20 s |
  | P12 Vrbo | 23:42:49 | 23:43:37 | +48 s |
  | P11 Vrbo | 23:43:22 | 23:53:02 | +9 m 40 s |

- **Other settings:** no other base, min, max or push flag changed (`listings.csv` diff). Recommended bases are unchanged.

---

### CRITICAL

**C1. t-pl-push-1811 day 14: rule (b) FAILED on 1 Dec. None of yesterday's 8 edit-triggered listings pushed by their 30 Nov deadline (20:51-21:29Z). Each went 26-34 h between pushes.** "By 07:00Z" held on all 17 Smoobu/Channex listings. "<24 h after the previous push" failed on 11 of them. (Sources: `listings.csv` 30 Nov / 1 Dec; live `get_listing_data` at about 07:21Z 1 Dec, which shows no push after the snapshot.)

| Listing | Previous push (Z) | Latest push (Z) | Gap | <24 h | By 07:00Z | Trigger |
|---|---|---|---|---|---|---|
| **P14 3267077** | 29 Nov 20:51:57 | 1 Dec 06:41:26 | **33 h 49 m 29 s** | **FAIL** | yes | Nightly slot |
| **P13 3064856** | 29 Nov 21:25:42 | 1 Dec 06:42:07 | **33 h 16 m 25 s** | **FAIL** | yes | Nightly slot |
| **P13 3090701** | 29 Nov 21:25:42 | 1 Dec 06:42:08 | **33 h 16 m 26 s** | **FAIL** | yes | Nightly slot |
| **P06 3288517** | 29 Nov 21:27:08 | 1 Dec 06:42:11 | **33 h 15 m 03 s** | **FAIL** | yes | Nightly slot |
| **3588993 Scott Ellis** | 29 Nov 21:29:02 | 1 Dec 06:42:08 | **33 h 13 m 06 s** | **FAIL** | yes | Nightly slot |
| **P12 2699998** | 29 Nov 21:24:04 | 30 Nov 23:44:25 | **26 h 20 m 21 s** | **FAIL** | yes | Reyhan's edit |
| **P11 3064196** | 29 Nov 21:24:51 | 30 Nov 23:44:35 | **26 h 19 m 44 s** | **FAIL** | yes | Reyhan's edit |
| **P05 3166592** | 29 Nov 21:26:21 | 30 Nov 23:44:47 | **26 h 18 m 26 s** | **FAIL** | yes | Reyhan's edit |
| **P20 3547481** | 29 Nov 21:27:20 | 30 Nov 23:44:57 | **26 h 17 m 37 s** | **FAIL** | yes | Reyhan's edit |
| P04 3562176 | 30 Nov 06:42:51 | 30 Nov 23:45:14 | 17 h 02 m 23 s | ok | yes | Reyhan's edit |
| P02 2999946 | 30 Nov 00:22:56 | 1 Dec 00:22:59 | 24 h 00 m 03 s | fail by 3 s | yes | Nightly |
| P08 3318167 | 04:27:09 | 04:30:28 | 24 h 03 m 19 s | fail by 3 m | yes | Nightly |
| P03 (Channex) | 02:43:44 | 02:53:31 | 24 h 09 m 47 s | fail by 10 m | yes | Nightly |
| P01 3320302 | 02:57:26 | 02:51:02 | 23 h 53 m 36 s | ok | yes | Nightly |
| P07 3288427 | 02:42:06 | 02:36:41 | 23 h 54 m 35 s | ok | yes | Nightly |
| P09 3318172 | 04:36:53 | 04:27:30 | 23 h 50 m 37 s | ok | yes | Nightly |
| P10 3318177 | 03:33:20 | 03:31:57 | 23 h 58 m 37 s | ok | yes | Nightly |

- **The pattern is confirmed for the second day running: an edit-triggered push cancels that listing's next nightly push.**
  - P14, P13, P06 and Scott Ellis got no push at all on 30 Nov. Their Smoobu rates stayed at the 29 Nov ~21:2xZ values until 06:41-06:42Z on 1 Dec.
  - P12, P11, P05 and P20 pushed only because Reyhan edited them again, at 23:44Z.
  - **P04 has now joined the group.** It was in the ~06:42Z nightly slot, pushed at 23:45:14Z after the edit, and did not push this morning.
- **Deadlines tonight (24 h after the latest push):**
  - P12 Vrbo 23:43:37Z, P12 23:44:25Z, P11 23:44:35Z, P05 23:44:47Z, P20 23:44:57Z, P04 23:45:14Z, P11 Vrbo 23:53:02Z.
  - The rest are due 00:22-06:42Z on 2 Dec.
  - **The P13 Vrbo copy `_3d48…` last pushed 30 Nov 12:24:20Z, so its deadline is 1 Dec 12:24:20Z (today).** No edit explains that midday push; its refresh was at 12:15:31Z.
- Each gap assumes no unseen intermediate push, because PriceLabs keeps only the latest push time.
- **Check in PriceLabs:** Listings > Last Sync for 2699998, 3064196, 3166592, 3547481 and 3562176 before 23:44Z tonight. Add 30 Nov and 1 Dec to the support ticket; whether it was sent is NOT CHECKED. Corentin should also set the tolerance for the nightly drift (P02 failed by 3 s).
- **The current state is not critical.** At 07:21Z no Smoobu listing was more than 24 h past its last push; the oldest was P12 at 7 h 37 m. Every listing has push on.

### HIGH

**H1. What moved overnight and why.** P04, P05, P11 and P12 (open nights) are mostly Reyhan's 23:4xZ edits plus the engine. P13, P06, P14, P20 (16-31 Dec), Scott Ellis, and the January moves on P11 and P20 are the engine: there is no log entry and no DSO change. Method: day-on-day `price`, `uncustomized_price` and their ratio, checked against the logs and live DSOs.

| Move (Smoobu, 30 Nov -> 1 Dec) | Uncustomized | Log / DSO | Cause |
|---|---|---|---|
| **P13 3064856, 2-7 Dec 200/203/214/221/203/198 -> 183/184/195/201/186/178** (8-16 Dec too, -8% to -21%) | **-12% to -21%** (for example 2 Dec 175 -> 138) | No log. DSOs unchanged (2-6 Dec -3% from 17 Oct; 7 Dec -5% from 29 Nov) | **Engine.** 2-6 Dec are booked or blocked, so there is no revenue effect. Open nights affected: 7-9 Dec and 13-16 Dec. See H3: the twins are now **identical** on 2-16 Dec |
| P13 3090701 15-16 Dec 194/198 -> 178/182; 17-21 Dec +3% to +7% | -10% / +1% to +8% | No log; DSOs unchanged | Engine |
| **P11 2-3 Dec 237/267 -> 221/247** | -3.8% / -2.5% | 23:43:11Z **-4%**, min 2 | **Edit + engine** |
| P11 4-7 and 9-13 Dec (booked) -5% to -10% | -3% to -8% | n/a | Engine on booked nights. No effect |
| **P11 8 Dec 292 -> 275** | 239 -> 230 | +50% min 1 unchanged (15 Nov) | **Engine** |
| **P11 14-16 Dec 193/211/218 -> 179/186/210** | -2.5% to +2.3% | 23:43:22Z **-2% -> -5%** | **Edit + engine** |
| **P11 3-29 Jan, 27 n: £4,642 -> £4,382 (-£260, -5.6%)** | +£14 | -8% (20 Nov) unchanged | **Engine.** The ratio fell from 0.925 to 0.871 on every night. This fits the Aggressive occupancy profile (31-60 days: -5% at 40% occupancy; PriceLabs `occupancy_next_60` 35%). **Inference, not verified.** No earlier customization snapshot exists to prove nothing changed |
| **P05 7-8 Dec 384/372 -> 360/352** | -2.6% / -1.4% | 23:43:54Z **-1% -> -5%** | **Edit + engine** |
| P05 2 Dec 461 -> 447; 13-14 Dec 392/389 -> 387/380 | -1% to -2% | -2% -> -5%; 0% -> -2% | Edit + engine |
| P05 15 Dec 606 -> 488; 30 Dec 657 -> 791 | -16.5% / +19.2% | n/a | Engine, on booked check-in nights. No effect |
| **P04 6-26 Dec +2.8% to +5%** (6-9 Dec 141/143/144/141 -> 146/147/148/146) | about 0 to +2% | 23:44:54Z **-5% -> -2%** | **Edit.** The ratio rose by 0.98/0.95 = +3.2% |
| **P20 16-23 Dec +5% to +7%** (16-18 Dec open 295/312/328 -> 315/316/329; 19-23 Dec booked); 30 Dec 375 -> 428 (booked) | about 0 | No price DSO change (1-20 Dec 0%; 21-25 Dec -5% from 4 Nov) | **Engine.** The ratio rose from 0.909 to 0.955 from 16 Dec. This fits the 16-30-day occupancy band (+5% at 80% occupancy; `occupancy_next_30` 80%). Inference |
| **P20 3-29 Jan, 27 n: £5,956 -> £5,580 (-£376, -6.3%)** | -£93 | -7% unchanged; **floor 200 -> 180** | **Engine** (ratio 0.909 -> 0.865; 31-60-day band, -5% at 40%; `occupancy_next_60` 47%). The **floor cut** lets 8 nights fall under £200 (-£54) |
| P12 9 Dec 240 -> 224; 12 Dec 271 -> 285; 6 Dec 242 -> 255 (booked) | -6.9% / +3.7% / +4.4% | 7-11 Dec -5% -> **-8%**; 12 Dec unchanged | 9 Dec: edit + engine. 12 Dec and 6 Dec: engine |
| P06 9 Dec (booked), 15-16 and 30-31 Dec (blocked) -7% to -16% | -4% to -14% | No log; DSOs unchanged | Engine, on booked or blocked nights. No effect (P06: numbers only) |
| **P14 29-30 Dec 607/637 -> 565/565** | 607/637 -> **511/520** | No log | **Engine.** Uncustomized fell, so the £565 floor binds again (numbers only) |
| 3588993 15-16 Dec 427/435 -> 318/326; 30-31 Dec 581/580 -> 662/662 (booked) | -27% / +14% | No change | Engine |
| P02, P08, P09, P10, P03 small moves | similar | n/a | Engine, on blocked or handback nights |

**H2. a-reyhan-2011 / a-discount-cut. None of Reyhan's 27-29 Nov edits has been reverted. On 30 Nov she deepened three of them, added one new cut and softened one.** (Live DSOs read 1 Dec.)

| Edit (27-29 Nov) | Status 1 Dec | Numbers today |
|---|---|---|
| P20 1-31 Jan -7%, min 3 | **Live** (29 Nov 21:27:03Z). **Plus the floor cut to £180** (30 Nov) | 3-29 Jan **£5,580** vs uncustomized £6,445. The -7% alone is about £420 (estimate) |
| P11 darts 14-16 Dec -2% | **Deepened to -5%** (30 Nov 23:43:22Z). These nights sit inside Corentin's raised 13-17 Dec (`policy.json` `price_changes` 21 Oct) | **179 / 186 / 210 = £575** (was £622) |
| P04 6-26 Dec -5% | **Softened to -2%** (30 Nov 23:44:54Z) | Open gaps: **£587 / £458 / £810** (H5) |
| P05 Jan -10% (4-31 Jan, min 3) | **Live** (27 Nov 15:00:31Z) | 4-29 Jan 25 n **£8,569** vs uncustomized £9,470 |
| P05 Feb -8% (1-28 Feb, min 4) | **Live** (27 Nov 15:00:37Z) | Outside the file window |
| Scott Ellis 29 Dec +150%, min 1 | **Live** (29 Nov 21:27:43Z) | **£1,374** (uncustomized £687, ratio 2.00, not 2.50: NOT EXPLAINED) |
| P14 base 565 / min 565 | **Live** (`listings.csv`) | 59 of 60 nights at £565 (H7) |
| P06 12 Dec +75%, min 1 | **Live** (29 Nov 21:26:40Z) | **£491** (P06: numbers only) |
| P12 -5% (30 Nov-1 Dec, 7-11 Dec) and -2% (2-6 Dec) | **Deepened to -8% / -4%** (30 Nov 23:42Z) | See H4 |

- **New on 30 Nov:**
  - P11 1-3 Dec -4%.
  - P05 1-2 Dec -2% -> -5%, 7-8 Dec -1% -> -5%, 13-14 Dec 0% -> -2%.
  - **The P05 cuts run against yesterday's report, which recommended lifting 1-2 / 7-8 / 13-14 Dec by +5% / +20% / +21.6%.** They also run against Corentin's direction to cut PriceLabs discounts.
- **Estimated cost of the 30 Nov deepening, at today's prices (estimate):**

  | Listing | Nights | Cost |
  |---|---|---|
  | P12 | 2-3 and 7-11 Dec | -£49 |
  | P11 | 14-16 Dec | -£18 |
  | P05 | 2 / 7-8 / 13-14 Dec | -£60 |
  | P20 | Floor cut | -£54 |
  | **Total** | | **about -£181** |
  | P04 | -2% softening | **+£57** |

- **Corentin: confirm or revert each one.** Approval of any of them: NOT CHECKED (no source).

**H3. P13 twins (t-p13-twins): the twins are now IDENTICAL on every night from 2 to 16 Dec. That includes the open nights 7-9 Dec (178 / 187 / 184) and 13-16 Dec (185 / 182 / 178 / 182).** `policy.json` `listing_facts.P13.twin_listings` says the two Airbnb listings must keep slightly different prices or Airbnb blocks them as duplicates. (Sources: `raw/prices_3064856.json` / `prices_3090701.json` 06:42Z 1 Dec vs 30 Nov.)
- Yesterday the gap was +9.5% to +10.2% on 1-14 Dec and +15.5% to +16.2% on 15-29 Dec.
- **Today it is 0.0% on 2-16 Dec and +8.7% to +9.4% on 17-31 Dec.** For 13-21 Dec that is **£1,963 vs £1,859 (+£104, +5.6%)**; yesterday it was £2,112 vs £1,842.
- **Cause:**
  - The two DSO sets are identical, and neither changed after 29 Nov (live reads).
  - There is no log entry on P13.
  - 3064856's uncustomized price fell 7-21% on 2-16 Dec, and the final prices are now equal even though the uncustomized prices still differ (for example 7 Dec 173 vs 165).
  - **Cause: NOT EXPLAINED (engine).** Customizations on 3064856: Aggressive occupancy profile, last-minute "No Discount (Gradual)", booking recency default. Both twins show the same 71% / 57% occupancy.
- The +4% on 3090701 for 15-18 Dec has still not been applied; there is no such DSO.
- Smoobu rates for 3090701 are blank in `prices.csv`, so what Airbnb actually shows is NOT CHECKED.
- **1 Dec (tonight) is unsold on both twins:** 206 / 187 in the 30 Nov file, +25% min 1. Policy says +50%. It lapses tonight.
- **Check in PriceLabs:** 3090701 > Date Specific Overrides 7-9 and 13-16 Dec. Add a small differential (for example ±2-3%), never identical (policy).

**H4. P12 Mile End, last open nights before the 13 Dec handback: 9 nights, £2,224. Reyhan deepened the discounts. 13 Dec is still min 2, not 1.** (Sources: `prices.csv`; live DSOs 2699998.)
- **2-3 Dec: 255 / 239 = £494**, min 2, -4%. This is a 2-night gap before the 4 Dec Booking.com stay.
- **7-13 Dec: 234 / 233 / 224 / 238 / 262 / 285 / 254 = £1,730**, min 3 / 3 / 3 / 3 / 3 / 2 / 2, with -8% on 7-11 Dec. Yesterday it was £1,726.
- **1 Dec (tonight): -8%, min 3.** It sells only as 1-4 Dec. The price is not in today's file; it was £228 before the edit.
- **13 Dec: min 2 with 14 Dec blocked (handback), so a 13 Dec arrival cannot sell.** £254 sells only inside a stay ending 14 Dec.
- t-p12-0713-2811: the 13 Dec min 1 has still NOT been applied. **Check:** 2699998 > DSO 13 Dec min stay.
- `kpi_pack` pace_30: P12 OTB 3 n / £766.54 vs STLY 24 n / £5,249.34 (-85.4%).

**H5. P04 Barking (a-p04-dec-1611 / t-p04-xmas-1711).** Reyhan softened the -5% to -2% on 6-26 Dec (30 Nov 23:44:54Z). That is the direction the plan items asked for, but it is not removed. Every gap is min 3; P04 is never sold under 3 nights. (Sources: `prices.csv`; live DSOs 3562176.)

| Gap | Nights | Pushed | Uncustomized | Yesterday |
|---|---|---|---|---|
| 6-9 Dec | 4 | **146 / 147 / 148 / 146 = £587** | £735 | £569 |
| 13-15 Dec | 3 | **155 / 151 / 152 = £458** | £581 | £440 |
| 20-23 Dec | 4 | **203 / 200 / 199 / 208 = £810** | £869 | £776 |

- Removing the remaining -2% would add about £12 / £9 / £17 (estimate).
- A 3-night sale inside the 4-night gaps leaves 1 night that cannot sell.
- 2 Dec is £381 (+200%, min 1), which is deprioritised.
- **Check:** 3562176 > DSO 6-26 Dec (-2%).

**H6. P05 Abbey Rd (a-p05-dec / t-p05-valentine-2211).** (Sources: `prices.csv`; live DSOs 3166592; `market.csv` 30 Nov, 4 BR P50 £570 / P75 £685.)
- **2 Dec £447, min 2 (-5%), with 3 Dec booked.** It sells only as 1-3 Dec. **After tonight it becomes a 1-night orphan that cannot sell at min 2.**
- **7-8 Dec 360 / 352 = £712** (was £756; uncustomized 453 / 431). **13-14 Dec 387 / 380 = £767** (was £781). Both are min 2.
- These nights are 32-38% under the 4 BR P50 of £570. **Yesterday's recommendation was +20% / +21.6%, and Reyhan applied -5% / -2% instead. Confirm or revert.**
- **21 Dec £2,161 and 29 Dec £2,577** (+300%, min 1, from 9 Nov). These are 1-night gaps priced at 3.1x / 2.7x uncustomized. Confirm intent.
- **January** -10%, min 3: 4-29 Jan **£8,569** vs uncustomized £9,470.
- **February** -8%, min 4 is live on 1-28 Feb. **Valentine's 13-16 Feb: NOT CHECKED** (outside the 30 Jan window).

**H7. P11 Camden.** (Sources: `prices.csv`; live DSOs 3064196; `market.csv` 30 Nov, 2 BR P50 £293 / P75 £325.)
- **8 Dec (t-p11-8dec-orphan): £275, min 1** (+50%, uncustomized 230). It is a single open night between two Booking.com stays. Sellable, not filled; it fell £17 overnight (engine).
- **January (a-discount-cut):** 3-29 Jan **£4,382** vs uncustomized £5,033. The -8% DSO (20 Nov, live to 28 Feb) is about £381 of that (estimate); the engine took another £260 overnight (H1).
- **Darts 14-16 Dec: £575 at -5%.** This conflicts with Corentin's 21 Oct raise: **confirm or revert**.
- **23-25 Dec 271 / 254 / 258 = £783**, min 3 / 2 / 2. A 24-26 Dec sale leaves 23 Dec unsellable.
- 2-3 Dec 221 / 247 = £468 (-4%).

**H8. P20 Waterford Court: min stay after the policy rule ended on 30 Nov (t-p20-minstay-2711).** (Sources: live DSOs 3547481; `prices.csv`; `policy.json` `listing_facts.P20.min_stay` "3 nights from 25 Oct to 30 Nov".)
- **From 1 Dec, PriceLabs DSOs still hold min 3** on 1-20 Dec (0%) and on 1-31 Jan (-7%). February is min 4 (-5%), 26 Dec is min 1 (+100%), 27-28 Dec min 6 and 29-31 Dec min 5 (booked). 21-25 Dec (booked) has no min-stay DSO.
- **Open nights:**
  - **14-18 Dec 281 / 290 / 315 / 316 / 329 = £1,531, min 3.**
  - **26 Dec £582, min 1** (uncustomized £381).
  - January: 27 nights, £5,580, min 3.
- The listing's default min stay in PriceLabs is UNKNOWN (not exposed). What Smoobu shows is NOT CHECKED (Smoobu not read).
- The policy after 30 Nov is UNKNOWN. **Question for Corentin:** keep min 3 (held only by DSOs), or move to 2? The policy tier for February (2+ months ahead) would be 5, and the DSO says 4.

### MEDIUM

**M1. Sync: 0 differences over £2** on every open night with a Smoobu rate (`prices.csv`, 2 Dec-30 Jan). `kpi_pack` `sync_issues` is empty for every ref.
- Smoobu rates are blank for **3090701** (40 open nights) and **3588993** (38), so those two are not checked.
- P03 (Channex) shows 60 nights open in PriceLabs but unavailable in `prices.csv`. It is an intentional block: numbers only.

**M2. Floor and ceiling, 2 Dec-30 Jan** (`prices.csv` vs `listings.csv`)
- **P14: 59 of 60 (98.3%) at £565.** Only 31 Dec (£618) is above it. 29-30 Dec fell back to the floor (engine). `kpi_pack` `bounds` 0.983. Special setup: numbers only.
- **P20: 0 at the new £180 minimum**, but 8 January nights are at £184-199 (below the old floor).
- Every other listing has 0 nights at min and 0 at max. Open nights: P04 39, P11 39, P13 40 per twin, 3588993 38, P20 34, P05 32, P12 9, P06 4.
- 180-night shares: NOT CHECKED.

**M3. Base vs market** (`market.csv` 30 Nov rows; no 1 Dec `market.csv` exists yet)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| P12 | 284 | 203 / 234 | +39.9% / +21.4% |
| P20 | 330 | 252 / 314 | +31.0% / +5.1% |
| 3588993 (3 BR) | 450 | 377 / 474 | +19.4% / -5.1% |
| P13 | 250 | 215 / 266 (1 Dec `neighbourhood_P13.json`, n 114) | +16.3% / -6.0% |
| P04 | 200 | 174 / 210 | +14.9% / -4.8% |
| P11 | 286 | 293 / 325 | -2.4% / -12.0% |
| P01 | 253 | 260 / 333 | -2.7% / -24.0% |
| P05 (4 BR) | 550 | 570 / 685 | -3.5% / -19.7% |
| P06 | 357 | 414 / 529 | -13.8% / -32.5% |

- UNKNOWN for P02, P03, P07, P08, P09, P10 and P14 (no row). `kpi_pack` `market_percentiles` is null for every ref.

**M4. Min stay and orphans** (`an01.py`; policy is 2-3 nights, 5 if 2+ months ahead, 7 if 4+)
- **Cannot sell:**
  - P05 2 Dec after tonight (H6).
  - P12 13 Dec as an arrival (H4).
  - P13 7 Dec (min 3) after an 8-10 Dec sale.
  - P11 23 Dec after a 24-26 Dec sale.
  - P04: 1 night left over after a 3-night sale in 6-9 or 20-23 Dec.
- **Gaps covered by min-1 DSOs:**
  - P11 8 Dec £275.
  - P05 21 Dec £2,161 and 29 Dec £2,577.
  - P20 26 Dec £582.
  - 3588993 29 Dec £1,374.
  - P06 2 Dec £316 and 12 Dec £491 (6-7 Dec £528, min 2).
  - P04 2 Dec £381 (deprioritised).
- **2+ months ahead (February, live DSOs): min 4 on P04, P05 and P20, and min 3 on P11, against the 5-night tier.** P13 has no Feb min-stay DSO. Listing defaults: UNKNOWN.
- Above 3 inside 2 months:
  - 3588993: 8-10, 15-17, 22-24 and 29-30 Jan (min 4).
  - P14 weekends (min 4): special setup.
- `kpi_pack` `gaps` is empty for every ref and misses all of the above. The Gap-fill / Orphan setting is UNKNOWN (not in `get_customizations`).

**M5. Listing hygiene and the info pack** (live `get_listing_data`; `data/id_map.json` and `seeker-estates/build/properties.py`, both last committed 21-22 Oct, likely out of date)
- **21 PriceLabs listings, all push on, none hidden. The set has not changed.**
- **P20 min is now 180.** P20 is not in the info pack.
- **P14: the pack says 400 / 475 / 800, PriceLabs says 565 / 565 / 2000, and policy says a "£500 minimum".** All three disagree. Question for Corentin: is £565 the intended floor?
- Pack maxima are far below PriceLabs: P05 780 vs 3500, P04 450 vs 2000, P12 400 vs 2000, P13 380 vs 2000. The pack is likely stale.
- **Unchanged:**
  - The Vrbo copies (P11, P12, P13) push separately and inherit DSOs.
  - The P02 Vrbo `_ca1c…` has been stale since 24 Feb 07:31:33Z.
  - 3588993 Scott Ellis is not in id_map, policy or the pack (question: is it P21?).
  - P13 twins share coordinates 51.5088201, -0.2342476 (one flat, per policy).
  - P03 is priced via Channex.
  - P15-P19 have no PriceLabs listing.

**M6. DSOs that pin prices** (live): P05 21 / 29 Dec +300%; P04 2 Dec +200%; 3588993 29 Dec +150%; P20 26 Dec +100% (5 Dec booked); P06 12 Dec +75%, 2 Dec +25%; P11 8 Dec +50%; P13 1 Dec +25% on both twins; P14 min = base £565.

Data gaps:
1. The reason for the P20 min 200 -> 180 change: NOT RECORDED in the logs. Corentin's approval of any of Reyhan's 27-30 Nov edits: NOT CHECKED.
2. The previous P11 2-3 Dec DSO value: not in the logs.
3. Why the P13 twins became identical on 2-16 Dec: NOT EXPLAINED. Whether any customization changed overnight on P11 / P20 / P13: NOT VERIFIABLE, because there is no earlier customization snapshot for these listings.
4. Push gaps assume no unseen intermediate push, since PriceLabs keeps only the latest.
5. Smoobu rates are blank for 3090701 and 3588993, so sync is not checked on them. Smoobu min stay for P20: NOT CHECKED.
6. 1 Dec prices after Reyhan's 23:43Z DSOs: not in today's files (they start 2 Dec).
7. February (P05 Valentine 13-16 Feb), the 180-night floor/ceiling, and listing-default min stays: NOT CHECKED.
8. Scott Ellis 29 Dec ratio 2.00 vs +150%: NOT EXPLAINED.
9. `market.csv` for 1 Dec was not yet written, so the 30 Nov rows were used. `kpi_pack` `market_percentiles` and `gaps` are empty.
10. Lapsed inventory for 30 Nov: not computed here (occupancy section).
