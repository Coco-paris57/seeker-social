## PriceLabs audit (D = 2026-11-30)

**Sources**
- Snapshot `data/snapshots/2026-11-30/`: `raw/listing_data.json` (06:55Z, 21 listings, none added or removed), 17 `raw/prices_*.json` (1 Dec 2026-29 Jan 2027), `raw/neighbourhood_P13.json`, `listings.csv`, `prices.csv` (PriceLabs price + Smoobu rate), `reservations.csv`, `market.csv` (30 Nov rows, 07:22-07:24Z). Baseline: `data/snapshots/2026-11-29/` and `reports/2026-11-29/sections/pricelabs.md`. `reports/2026-11-30/kpi_pack.json`.
- Live PriceLabs reads, 30 Nov 07:0x-07:2xZ, all 200, read only, **one call per message**, in this order: `get_user_logs` listing, group, account (29-30 Nov); `get_listing_date_overrides` P04 3562176, P05 3166592, P06 3288517, P12 2699998, P11 3064196, P13 3064856, P20 3547481, 3588993; `get_listing_data` (all); `get_customizations` P04 3562176. No write, sync or refresh tool was called. Smoobu was not read (Smoobu rates come from `prices.csv`).
- Scripts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl30/` (`mv.py` = day-on-day price / uncustomized / ratio per date; `an30.py` = floor, orphans, min stay).
- Window: the price files and `prices.csv` cover 1 Dec-29 Jan only (60 nights). Floor/ceiling and min stay are for those 60 nights, not 180. The 5-night (2+ months) and 7-night (4+ months) tiers cannot be tested.
- **Policy respected:** P02/P03/P06/P07 blocks are intentional (P06 numbers only). P14 is a special setup (numbers only). P13 is one flat. The 15% / 20% stay discounts and Visibility Booster are policy. P04 is never under 3 nights. P04 2 Dec is deprioritised. Handbacks (P01, P08, P09, P10, and P12 after 13 Dec) are excluded. Reyhan's edits that conflict with standing decisions go to Corentin as **confirm or revert**.

### Changes since 29 Nov 06:00Z
- **PriceLabs logs: 34 listing entries, 0 group, 0 account. All 34 were made by Reyhan (web), between 29 Nov 20:51:23Z and 21:28:29Z.** That covers 2 setting changes, 30 DSOs added (12 of them copied by PriceLabs to the child or Vrbo listings) and 2 removed.

| Time (Z) 29 Nov | Listing | Change |
|---|---|---|
| 20:51:23 / 20:51:32 | **P14 3267077** | **Base 525 -> 565** (source "reviewPrices"); **min 450 -> 565**. Max 2000 unchanged |
| 21:23:28 | P12 2699998 (+ Vrbo `_386e…`) | 30 Nov-1 Dec **-5%**, min 3 (was -2%, min 2) |
| 21:23:40 | P12 (+ Vrbo) | 7-11 Dec **-5%**, min 3 (was -2% min 2 on 7-10 Dec; no price, min 3 on 11 Dec) |
| 21:23:46 | P12 (+ Vrbo) | 12-13 Dec min 2, no price (was min 3) |
| 21:24:14 / :22 / :30 | P11 3064196 (+ Vrbo `_7fd3…`) | **-2%, min 3** on 30 Nov-1 Dec, **14-16 Dec** and 23 Dec (14-16 Dec was min 2, no price; 23 Dec was min 2) |
| 21:25:04 | P13 3064856 (+ 3090701, Vrbo `_3d48…`) | 7 Dec **-5%**, min 3 |
| 21:25:10 | P13 (+ both copies) | 8-9 Dec min 2, **no price** (the earlier negative DSO was removed) |
| 21:25:21 | P13 (+ both copies) | 19-21 Dec min 2, no price (was min 3) |
| 21:25:49 / 21:25:56 | P05 3166592 | 30 Nov **-5%**, min 3; **1-2 Dec -2%, min 2** (both were -10%, min 3, set by Reyhan 27 Nov) |
| 21:26:22 | P06 3288517 | 6-7 Dec min 2, no price (was -2%, min 3) |
| 21:26:31 -> 21:26:40 | P06 | 12 Dec **+50%, then +75%**, min 1 |
| 21:27:03 | P20 3547481 | **1-31 Jan -7%**, min 3 (was -5%) |
| 21:27:43 | 3588993 Scott Ellis | 29 Dec **+150%**, min 1 (was min 4) |
| 21:27:52 / 21:27:57 | 3588993 | **Removed** the 3-4 Jan (min 2) and 7-9 Jan (min 3) DSOs |
| 21:28:22 / 21:28:29 | 3588993 | 16-18 Dec min 3; 19-20 Dec min 2 |

- **Settings** (`listings.csv` 29 vs 30 Nov): only P14 changed (base 565 / min 565 / max 2000). Every other base, min, max and push flag is unchanged. The recommended base moved on P13 (243 -> 245, 241 -> 242) and P08 (251 -> 249).
- **Smoobu-side change (not in the PriceLabs logs):** P06 6-7 Dec and 12 Dec are **open again in Smoobu** (`prices.csv` `available` True; False on 29 Nov). Who reopened them, and when: NOT KNOWN.

---

### CRITICAL
- **None today on the audit criteria.** There are 0 sync mismatches over £2 (M1). Every PriceLabs listing has push on. At the 07:24Z live read, no Smoobu listing was more than 24 h past its last push (the oldest was P14 at 20:51:57Z, 10 h 32 m). For t-pl-push-1811, see H4: strictly read, the "<24 h" half of rule (b) failed by minutes on P04, and 8 listings have a deadline tonight.

### HIGH

**H1. All of the overnight moves are explained. P04 is the engine. P05, P06, P13, P12 and P11 are Reyhan's 29 Nov evening DSOs. P14 is Reyhan's base/min edit.** Method: day-on-day change in PriceLabs `price`, `uncustomized_price` and their ratio (`mv.py`), checked against the logs and the live DSOs.

| Move (Smoobu, 29 -> 30 Nov) | Uncustomized | Log / DSO | Cause |
|---|---|---|---|
| **P04, 1-13 Dec** (open and booked nights): -5.3% to -7.6%. Open nights: 2 Dec 403 -> 376, **6-9 Dec 151/151/153/150 -> 141/143/144/141**, **13-14 Dec 158/152 -> 149/145** | -0.5% to -5.7% | **No edit.** Reyhan's -5% on 6-26 Dec (27 Nov 15:02:33Z) is unchanged and still live | **Engine.** The customization ratio fell (for example 7 Dec 0.803 -> 0.765; 13 Dec 0.786 -> 0.745). P04's live customizations: last-minute -5% gradual within 15 days; Aggressive occupancy profile (0-15 days: -30% at 10% occupancy up to 0% at 100%); Booking Recency on (default). Which of these moved: NOT KNOWN |
| **P04, 15-30 Dec: UP +7% to +33%.** Open nights **20-23 Dec 146/145/145/150 -> 194/192/191/199** (+31.7% to +32.9%), 15 Dec 136 -> 146. The newly booked nights now read **16-19 Dec 183/185/190/198** and **24-26 Dec 199/199/199** | **+16% to +18%** (for example 20 Dec 182 -> 215) | No edit; -5% DSO unchanged | **Engine, after the two sales.** The ratio rose too (20 Dec 0.802 -> 0.902). This fits P04's 16-30-day occupancy band (-10% at 40%, 0% at 50-70%, +5% at 80%) and the Booking Recency factor dropping once there is a fresh booking. **Inference, not verified.** **Correction to the pull notes:** 20-23 Dec went **up** 32%, not down |
| **P05 1-2 Dec 425/428 -> 456/461** (+£64) | -2.9% / -2.2% | 21:25:56Z: -10% -> **-2%**, min 3 -> 2 | **Edit** (Reyhan softened her own 27 Nov -10%) |
| **P06 12 Dec 280 -> 500** | 381 -> 383 | 21:26:31Z +50%, then 21:26:40Z **+75%**, min 1 | **Edit.** £500 = about 1.75 x the customized price before the DSO (280 / 0.98 = 286). It is a 1-night orphan between the Airbnb 8-12 Dec stay and the 13 Dec block (P06: numbers only) |
| P06 8 Dec 293 -> 324 | +11.1% | n/a | Engine, on a booked check-in night (Airbnb 8-12 Dec). No effect |
| **P13 8-9 Dec: 3064856 188/189 -> 203/203; 3090701 172/172 -> 185/185** | flat (190 / 193; 166 / 169) | 21:25:10Z: replaced by min 2, **no price** | **Edit.** The ratio rose about 8%, which fits removing the earlier -7% DSO (the earlier value is not in the logs) |
| P13 7 Dec 193 -> 198 / 3090701 180 | flat | 21:25:04Z -5%, min 3 | Edit (about -7% -> -5%) |
| **P14, all 31 Dec nights: 450 -> 565** (29-31 Dec 564/592/588 -> 607/637/633) | **+7.6%** | 20:51Z base 525 -> 565, min 450 -> 565 | **Edit.** The +7.6% uncustomized move equals 565 / 525. The new £565 floor binds on 1-28 Dec. Special setup: numbers only |
| P12 1 Dec 234 -> 228; 7-11 Dec 240/243/246/247/271 -> 234/236/240/241/258 | small | Reyhan -5% (21:23Z) | Edit, -£50 over 6 nights (estimate, against the earlier DSOs) |
| P11 14-16 Dec 197/216/222 -> 193/211/218; 23 Dec 273 -> 268; 1 Dec 221 | flat | Reyhan -2% (21:24Z) | Edit, -£23 (estimate) |
| 3588993 Scott Ellis, all December nights **+8.6% to +9.1%** (for example 18 Dec 466 -> 506); **29 Dec 630 -> 1,374** | +8.6% to +9.1%; 29 Dec 630 -> 687 | Base unchanged (450). 29 Dec +150%, min 1 (21:27:43Z) | Engine plus the edit on 29 Dec. **29 Dec's ratio is 2.00, not the 2.50 that +150% implies: NOT EXPLAINED** |
| P20, 3-28 Jan, each night -£4 to -£5 (£5,808 -> £5,691) | flat | 21:27:03Z -5% -> **-7%** | Edit. Each night moved under 5%, so the Dispatcher did not list it |
| P01, P02, P03, P08 small cuts | similar | n/a | Engine, on blocked / handback nights. No effect |

- **The evening push batch was edit-triggered** (see H4). Each listing pushed 18-34 s after Reyhan's last edit on it.

**H2. a-reyhan-2011. Two of Reyhan's 27 Nov discounts were softened, by Reyhan, on 29 Nov. The rest are live. She added new PriceLabs discounts on 29 Nov.** (Live overrides, read 30 Nov.)

| DSO | Status 30 Nov | Pushed (Smoobu) |
|---|---|---|
| P05 29 Nov-2 Dec -10%, min 3 | **Softened by Reyhan:** 30 Nov now -5% (lapses tonight); **1-2 Dec now -2%, min 2** | 1-2 Dec **456 / 461 = £917** (was £853). Sells only as 1-3 Dec (arrival 3 Dec) |
| P05 4-31 Jan -10%, min 3 | **Live** (27 Nov 15:00:31Z) | 4-28 Jan 25 n **£8,575** (uncustomized £9,508; gap £933, which includes the customizations, not just the DSO) |
| P05 1-28 Feb -8%, min 4 | **Live** (15:00:37Z) | Outside the file window: NOT CHECKED |
| **P04 6-26 Dec -5%**, min 3 | **Live** (15:02:33Z, unchanged) | See H3 |
| P06 3-13 Dec -2%, min 3 | Live on 3-5, 8-11 and 13 Dec (all booked or blocked). **6-7 Dec: the -2% was removed** (min 2). **12 Dec now +75%** | 6-7 Dec 276 / 263; 12 Dec 500 |
| P12 30 Nov-10 Dec -2%, min 2 | Live on 2-6 Dec. **Deepened to -5%, min 3** on 30 Nov-1 Dec and 7-10 Dec (and 11 Dec) | See H5 |

- **New PriceLabs discounts on 29 Nov** (all Reyhan). Corentin's direction is to cut PriceLabs discounts, so each one is **confirm or revert**:
  - P20 Jan -5% -> **-7%**: 3-28 Jan **-£117** (£5,691, against an uncustomized £6,253). It also puts **10 Jan and 18 Jan on the £200 floor**.
  - P12 -5% (H5).
  - P11 -2% on 30 Nov-1 Dec, 14-16 Dec and 23 Dec. **14-16 Dec are Camden darts nights that Corentin raised on 21 Oct** (`policy.json` `price_changes`). That one conflicts with policy.
  - P13 7 Dec -5%.
- **Still in place from earlier:** P13 1 Dec +25%, min 1 (policy says +50%). 1 Dec is **still unsold** on both twins: **206 / 187** (21:25Z files; Smoobu 206). It falls inside tomorrow's window, so this is moot after tonight. Corentin: confirm or revert.
- Corentin's approval of any of these: NOT CHECKED (no source).

**H3. P04 Barking. Both new Airbnb sales are registered in PriceLabs. The -5% is still live on the three remaining December gaps. Estimated cost of the -5% on the two sales: about £41.** (Sources: `raw/prices_3562176.json` 29 and 30 Nov; `prices.csv`; `reservations.csv`; live P04 DSOs and customizations.)
- **Registered:** 16-19 Dec = Booked, `booked_date` 2026-11-30, PriceLabs ADR **£109.40** (x4 = £437.60; Smoobu £437.58). 24-26 Dec = Booked, `booked_date` 2026-11-29, ADR **£115.00** (x3 = £345.00; Smoobu £345.01). Both were registered at the 30 Nov 06:42:50Z refresh. **Which Airbnb listing took them (1657 or 1455): NOT VISIBLE in PriceLabs** (it only knows Smoobu 3562176).
- **Price at sale** (`booked_price` = the 29 Nov pushed price): 16-19 Dec **138 / 140 / 144 / 150 = £572**; 24-26 Dec **151 / 150 / 150 = £451**. Paid = 0.765 x Smoobu on both.
- **Cost of Reyhan's -5% (estimate):** without it, Smoobu would have been 572 / 0.95 = £602.11 and 451 / 0.95 = £474.74. At 0.765, room revenue would have been **+£23.03 and +£18.16 = about £41.19**, assuming the same sale at the higher price.
  - Upper reference: PriceLabs' own uncustomized prices at sale were **699** and **578**. At 0.765 that is **+£97.16 each, £194.32 in total**. This is the whole customization + DSO layer (last-minute, occupancy, booking recency, -5%).
  - The engine now prices the booked nights at 183-198 / 199 (£756 / £597). That is after-sale repricing, not a fair counterfactual.
  - **Add to a-airbnb-rules, t-p04-xmas-1711 and a-reyhan-2011.**
- **Remaining December gaps** (min 3 everywhere; P04 rule: never under 3):

| Gap | Nights | Pushed | Uncustomized | Yesterday | Sells as |
|---|---|---|---|---|---|
| 6-9 Dec | 4 | **141 / 143 / 144 / 141 = £569** | £739 | £605 | 6-10, 6-9 or 7-10. A 3-night sale leaves 1 night that cannot sell |
| **13-15 Dec** | 3 | **149 / 145 / 146 = £440** | £578 | £446 | 13-16 exactly |
| **20-23 Dec** | 4 | **194 / 192 / 191 / 199 = £776** | £857 | £586 | 20-24, 20-23 or 21-24. A 3-night sale leaves 20 or 23 Dec that cannot sell |
| 2 Dec | 1 | £376 (+200%, min 1) | £168 | £403 | deprioritised (policy) |

  - The -5% is still on all of these except 2 Dec. Removing it would add about £30 / £23 / £41 at today's prices (estimate).
  - **27 Dec min 7 (DSO -5%, 20 Oct) sits on a booked night** (Airbnb 27 Dec-4 Jan, booked 18 Nov). No effect.
- **Check:** 3562176 > DSO 6-26 Dec -5% (t-p04-xmas-1711 / a-p04-dec-1611: still the opposite direction). Customizations > Occupancy Based Adjustment and Booking Recency Factor.

**H4. t-pl-push-1811, day 13. The 29 Nov evening batch was edit-triggered. "By 07:00Z" held on all 17 Smoobu listings. Strictly read, "<24 h after the last push" failed on 7 listings, by 6 s to 8 m. Eight listings had no overnight push, so they must push again by about 21:24-21:29Z tonight.** (Sources: `listings.csv` 29 / 30 Nov; live `get_listing_data` 07:2xZ 30 Nov; `get_user_logs`.)

| Listing | Previous push (Z) | Latest push (Z) | Gap | By 07:00Z 30 Nov? | Trigger |
|---|---|---|---|---|---|
| P14 3267077 | 29 Nov 04:48:16 | **29 Nov 20:51:57** | 16 h 04 m | yes | Edit 20:51:32Z (+25 s) |
| P12 2699998 | 06:38:48 | **21:24:04** | 14 h 45 m | yes | Edit 21:23:46Z (+18 s) |
| P11 3064196 | 07:07:50 | **21:24:51** | 14 h 17 m | yes | Edit 21:24:30Z (+21 s) |
| P13 3064856 / 3090701 | 06:52:29 | **21:25:42** | 14 h 33 m | yes | Edit 21:25:21Z (+21 s) |
| P05 3166592 | 06:38:49 | **21:26:21** | 14 h 48 m | yes | Edit 21:25:56Z (+25 s) |
| P06 3288517 | 06:38:56 | **21:27:08** | 14 h 48 m | yes | Edit 21:26:40Z (+28 s) |
| P20 3547481 | 06:08:27 | **21:27:20** | 15 h 19 m | yes | Edit 21:27:03Z (+17 s) |
| 3588993 Scott Ellis | 07:08:58 | **21:29:02** | 14 h 20 m | yes | Edit 21:28:29Z (+33 s) |
| **P04 3562176** | 29 Nov 06:38:52 | **30 Nov 06:42:51** | **24 h 03 m 59 s** | yes | Nightly; no edit |
| P02 2999946 | 00:22:50 | 30 Nov 00:22:56 | 24 h 00 m 06 s | yes | Nightly |
| P07 3288427 | 02:39:02 | 02:42:06 | 24 h 03 m | yes | Nightly |
| P01 3320302 | 02:52:41 | 02:57:26 | 24 h 05 m | yes | Nightly |
| P10 3318177 | 03:26:03 | 03:33:20 | 24 h 07 m | yes | Nightly |
| P08 3318167 | 04:18:45 | 04:27:09 | 24 h 08 m | yes | Nightly |
| P09 3318172 | 04:28:44 | 04:36:53 | 24 h 08 m | yes | Nightly |
| P03 (Channex) | 02:33:49 | 02:43:44 | 24 h 10 m | yes | Nightly |

- **Rule (b) verdict: "by 07:00Z" HOLDS (17 of 17). "<24 h" FAILS on P04 by 3 m 59 s** (the only live, sellable listing affected), and on P01, P02, P07, P08, P09 and P10 by 6 s to 8 m (all blocked or handed back).
  - This assumes no unseen intermediate push: PriceLabs keeps only the latest push time.
  - The nightly cycle is drifting a few minutes later each day, so a strict 24 h test will keep failing. Corentin should set the tolerance on the ticket.
- **Pattern to watch: none of the 8 edit-triggered listings pushed overnight.** Their nightly ~06:08-07:08Z push did not happen. If they next push in the ~06:40Z slot on 1 Dec, the gap is about 33 h and rule (b) fails.
  - The deadline is **30 Nov 20:51Z (P14) and 21:24-21:29Z (the rest)**. Re-check at the 1 Dec run.
- **Vrbo copies were all past 24 h when they pushed, and all edit-triggered (copied DSOs):**
  - P13 `_3d48…`: 28 Nov 09:07:54 -> **29 Nov 21:26:09** (36 h 18 m).
  - P11 `_7fd3…`: 18:27:45 -> 21:30:10 (27 h 02 m).
  - P12 `_386e…`: 19:59:30 -> 21:25:27 (25 h 26 m).
  - P02 `_ca1c…`: still 24 Feb 07:31:33Z.
- **Both P04 bookings are registered** (H3). The Scott Ellis 26-29 Dec booking is registered too (H8).
- **Check:** PriceLabs > Listings > Last Sync for 2699998, 3064196, 3064856, 3090701, 3166592, 3288517, 3547481, 3588993 and 3267077 before 21:24Z tonight. Add 30 Nov to the support ticket (whether it was sent: NOT CHECKED).

**H5. P12 Mile End, last open nights before the 13 Dec handback: 10 nights, £2,450. Reyhan cut 30 Nov-1 Dec and 7-11 Dec to -5% and set 12-13 Dec to min 2. 13 Dec min 1 was not applied.** (Sources: `prices.csv`; `raw/prices_2699998.json` 21:24:03Z; live P12 DSOs.)
- **1-3 Dec: 228 / 246 / 250 = £724**, min **3** / 2 / 2 (yesterday 234 / 245 / 249 = £728, min 2 / 2 / 2). It is a 3-night gap before the Booking.com 4-7 Dec stay. **A 1 Dec arrival now sells only as 1-4 Dec.** Tonight (30 Nov) lapses.
- **7-13 Dec: 234 / 236 / 240 / 241 / 258 / 271 / 246 = £1,726**, min **3 / 3 / 3 / 3 / 3 / 2 / 2** (yesterday £1,761, min 2 / 2 / 2 / 2 / 3 / 3 / 3).
  - The -5% on 7-11 Dec cost about -£44 against the earlier DSOs (estimate).
  - 7-10 Dec min stay **rose** from 2 to 3.
- **Orphans:** a 12 Dec arrival can now sell 12-14 Dec (£517). **A 13 Dec arrival still cannot** (min 2, 14 Dec blocked), so £246 sells only inside a longer stay. Any stay ending 13 Dec leaves 13 Dec unsellable.
- t-p12-0713-2811: partly applied. Reyhan applied -5% (not the proposed -7% / -10%) and min 2 on 12-13 Dec; 13 Dec min 1 was not applied. **Check:** 2699998 > DSO 13 Dec (min 2) and 7-10 Dec (min 3).

**H6. P11 Camden.** (Sources: `prices.csv`; `raw/prices_3064196.json` 21:24:50Z; live P11 DSOs; `market.csv` 30 Nov: 2 BR P50 £293 / P75 £325.)
- **8 Dec (t-p11-8dec-orphan): £292, min 1** (+50% DSO, 15 Nov 18:48:33Z; uncustomized 239). It is still a single open night between the Booking.com 4-8 and 9-14 Dec stays. Sellable, not filled.
- **January (a-discount-cut): 3-28 Jan 26 n £4,418, against an uncustomized £4,775.** The -8%, min 3 DSO on 2 Jan-28 Feb (20 Nov 22:50:18Z) costs **£357** on those nights. It is live and unchanged. 29 Jan adds £224.
- **New -2% DSOs (Reyhan 21:24Z):**
  - 14-16 Dec **193 / 211 / 218 = £622** (-£13; min 2 -> 3). These are inside the 13-17 Dec darts nights Corentin raised (policy 21 Oct): **confirm or revert**.
  - 23 Dec **£268**, min 2 -> 3. The 23-25 Dec gap is now **268 / 252 / 258 = £778**, min 3 / 2 / 2. A 24-26 Dec sale leaves 23 Dec unsellable.
  - 1-3 Dec **221 / 237 / 267 = £725** (min 3 / 2 / 2), a 3-night gap before 4 Dec.
- **Check:** 3064196 > DSO 14-16 Dec, 23 Dec, 2-31 Jan.

**H7. P13 twins (t-p13-twins): the gap is unchanged at about 16% on 15-21 Dec. Reyhan's edits went to both twins, so they did not close it.** (Sources: `raw/prices_3064856.json` / `prices_3090701.json` 21:25:40-41Z; live 3064856 DSOs; logs.)
- **13-21 Dec: 3064856 £2,112 vs 3090701 £1,842 (+£270, +14.7%)**, the same as yesterday. 15-21 Dec runs +15.5% to +16.2% (for example 19 Dec 261 / 225). 1-14 Dec is about +10%.
- 3-23 Jan: £3,339 vs £3,477 (-£138, -4.0%).
- **7-9 Dec (reopened by the 29 Nov cancellation): 198 / 203 / 203 = £604 vs 180 / 185 / 185 = £550.** 7 Dec is now **min 3** (Reyhan), with 6 Dec booked and 10 Dec booked. An 8-10 Dec sale leaves **7 Dec (198 / 180) unsellable**.
- 19-21 Dec min 3 -> 2 (Reyhan).
- **Check:** 3090701 > DSO 13-21 Dec. The +5% on 3090701 16-18 Dec is still not applied.

**H8. Scott Ellis Gardens 3588993 (unmapped): a new 26-29 Dec booking was paid 0.72 x the pushed price, and the orphan it left is priced at 2x.** (Sources: `raw/prices_3588993.json` 21:29:01Z vs 07:08:57Z; live DSOs; logs. Channel and guest data are not in PriceLabs.)
- **New reservation:** 26-28 Dec (3 nights, check-out 29 Dec), `booked_date` 2026-11-29, PriceLabs ADR **£393.60** (x3 = £1,180.80).
  - The pushed price for those nights on 29 Nov was 513 / 503 / 624 = **£1,640**. £1,180.80 / £1,640 = **0.720** exactly, the same 0.72x layer as before. Cause: NOT VERIFIED.
  - Channel: NOT VISIBLE in PriceLabs. Dispatcher: apartment level only.
- **29 Dec is now a 1-night orphan** before the 30 Dec-3 Jan stay. Reyhan set **+150%, min 1 -> £1,374** (uncustomized 687, ratio 2.00; why it is not 2.50 is NOT EXPLAINED). Gap-filling normally means a discount, so pricing it at 2x makes the orphan unlikely to sell. **Question for Corentin.**
- Also: 16-20 Dec 435 / 460 / 506 / 535 / 477 = **£2,413** (min 3 / 3 / 3 / 2 / 2). The 3-4 Jan and 7-9 Jan DSOs were removed, so **4 Jan is min 3 (was 2) and 8-9 Jan min 4 (was 3)**.
- The engine raised every December night by +8.6% to +9.1% (uncustomized). Base unchanged at 450.
- Smoobu rates for 3588993 are blank in `prices.csv`: sync not checked.
- **Question (unchanged): is this flat ours? Is it P21 for `id_map.json`, `policy.json` and the pack?**

**H9. P20 Waterford Court.** (Sources: `raw/prices_3547481.json` 21:27:20Z; live DSOs; `policy.json` `listing_facts.P20`.)
- **26 Dec +100%, min 1** (18 Nov 12:17:57Z) is unchanged: **£555** (uncustomized £381). It is a 1-night gap between the 19-26 Dec and 27 Dec-3 Jan Airbnb stays.
- **14-18 Dec: 284 / 299 / 295 / 312 / 328 = £1,518**, min 3 (unchanged).
- **t-p20-minstay-2711:** the policy min stay ("3 nights from 25 Oct to 30 Nov") **ends today**.
  - From 1 Dec, PriceLabs DSOs set: min 3 on 1-20 Dec (0%) and 1-31 Jan (-7%); min 4 on February (-5%); 26 Dec min 1; 27-28 Dec min 6; 29-31 Dec min 5 (booked).
  - **Policy after 30 Nov: UNKNOWN** (`policy.json` `listing_facts.P20`). Corentin should decide whether min 3 stays. If it does not, the DSO min stays are what holds it at 3.
- Jan -7% (H2): 10 Jan and 18 Jan now sit at the £200 floor.

**H10. Plan items (PriceLabs side)**

| Item | Status 30 Nov | Numbers |
|---|---|---|
| t-pl-push-1811 | Day 13. By 07:00Z held. "<24 h" failed on P04 by 4 m. 8 listings due by about 21:24Z tonight (H4) | P04 24 h 03 m 59 s |
| a-reyhan-2011 | P05 30 Nov-2 Dec softened by Reyhan; everything else live; new -2% / -5% / -7% added (H2) | P04 -5% on the 2 sales about £41 (estimate) |
| a-discount-cut | Nothing cut; discounts deepened on P12 and P20 and added on P11 and P13 | P11 Jan £357; P05 Jan gap to uncustomized £933; P20 Jan -£117 more |
| t-p04-xmas-1711 | Still -5% (opposite direction). Christmas Eve-Boxing Day sold at 151 / 150 / 150 Smoobu, £115.00 / n paid | 20-23 Dec still open, £776 |
| a-p04-dec-1611 | -5% live on 6-26 Dec | 6-9 Dec £569; 13-15 Dec £440 |
| a-p05-dec | +300%, min 1 unchanged | 21 Dec **£2,175** (uncustomized £692); 29 Dec **£2,615** (£968); 7-8 Dec **384 / 372 = £756**; 13-14 Dec **392 / 389 = £781** (min 2) |
| t-p05-valentine-2211 | -8%, min 4 live on 1-28 Feb | 13-16 Feb: NOT CHECKED (outside the 29 Jan window) |
| t-p13-twins | Not applied (H7) | 13-21 Dec £2,112 vs £1,842 |
| t-p12-0713-2811 | Partly applied by Reyhan (H5) | 7-13 Dec £1,726 |
| t-p11-8dec-orphan | Sellable at min 1, not filled | £292 |
| P20 26 Dec +100% | Unchanged | £555 |
| t-p20-minstay-2711 | Policy end date is today; after that UNKNOWN (H9) | min 3 via DSOs |

### MEDIUM

**M1. Sync: 0 differences over £2** on every open night with a Smoobu rate in `prices.csv` (1 Dec-29 Jan). `kpi_pack` `sync_issues` is empty everywhere.
- Smoobu rates are blank for **3090701** (40 open nights) and **3588993** (37), so those two are not checked.
- Status mismatch: P03 (Channex) shows every night 1 Dec-29 Jan **open in PriceLabs** (210-553) but closed in `prices.csv`. P03 is an intentional block, priced via Channex: numbers only.
- The P06 mismatch from yesterday (6-7 Dec and 12 Dec closed in Smoobu, open in PriceLabs) is **gone**: Smoobu has reopened them.

**M2. Min stay and orphans, 1 Dec-29 Jan** (`an30.py`). Policy is 2-3 nights inside 2 months. Every night in the window is inside 2 months, so the 5- and 7-night tiers are NOT CHECKED.
- **Cannot sell:**
  - P12 13 Dec as an arrival (H5).
  - P13 7 Dec after an 8-10 Dec sale (H7).
  - P11 23 Dec after a 24-26 Dec sale (H6).
  - P04 1 night left over after a 3-night sale in 6-9 or 20-23 Dec (H3).
  - 3588993 29 Dec at £1,374 (H8; sellable in principle at min 1).
- **Gaps covered by min-1 or min-2 DSOs:**
  - P13 1 Dec 206 / 187.
  - P11 8 Dec £292.
  - P05 7-8 Dec £756, 13-14 Dec £781, 21 Dec £2,175, 29 Dec £2,615.
  - P20 26 Dec £555.
  - **P06 2 Dec £328, 6-7 Dec 276 / 263 = £539 (min 2), 12 Dec £500 (min 1)** (P06 numbers only).
  - P04 2 Dec £376 (deprioritised).
- **Above 3 inside 2 months:**
  - 3588993 25 Dec (booked) and 8-10, 15-17, 22-24 and 29 Jan (4).
  - P14 weekends (4) and 29 Jan (5) (special setup).
- `kpi_pack` `gaps` is empty for every ref and misses all of the above. The Gap-fill / Orphan Day setting is **UNKNOWN**: the P04 `get_customizations` returns no orphan field.

**M3. Floor and ceiling, 1 Dec-29 Jan** (`prices.csv` open nights vs `listings.csv` min / max)
- **P14: 57 of 60 (95.0%) at the new £565 minimum** (`kpi_pack` `bounds` 0.95). Only 29-31 Dec are above it (607 / 637 / 633). Special setup: numbers only.
- **P20: 2 of 33 (6.1%) at the £200 minimum** (10 Jan and 18 Jan, after the -7% DSO). This is under the 20% threshold.
- Every other listing: 0 at min and 0 at max. Open nights: P04 38, P11 39, P13 40 per twin, 3588993 37, P05 33, P20 33, P12 10, P06 4.
- 180-night shares: NOT CHECKED (no 180-night pull).

**M4. Base vs market** (`market.csv` 30 Nov 07:22-07:24Z, bedroom-matched)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| P12 | 284 | 203 / 234 | **+39.9% / +21.4%** |
| P20 | 330 | 252 / 314 | +31.0% / +5.1% |
| 3588993 (3 BR) | 450 | 377 / 474 | +19.4% / -5.1% |
| P13 | 250 | 214 / 267 | +16.8% / -6.4% |
| P04 | 200 | 174 / 210 | +14.9% / -4.8% |
| P11 | 286 | 293 / 325 | -2.4% / -12.0% |
| P01 | 253 | 260 / 333 | -2.7% / -24.0% |
| P05 (4 BR) | 550 | 570 / 685 | -3.5% / -19.7% |
| P06 | 357 | 414 / 529 | -13.8% / -32.5% |

- UNKNOWN (no row in `market.csv`): P02, P03, P07, P08, P09, P10, **P14** (base now 565). `kpi_pack` `market_percentiles` is empty for every ref.

**M5. Listing hygiene and the info pack** (live `get_listing_data`; `data/id_map.json` and `seeker-estates/build/properties.py`, both last committed 22 Oct and likely out of date)
- **21 PriceLabs listings, all push on, none hidden.**
- **P14 vs pack:** pack min 400 / base 475 / max 800; PriceLabs now **565 / 565 / 2000**. `policy.json` says "£500 minimum". **All three disagree.** The pack and policy text are likely stale. Special setup: numbers only. **Question for Corentin: is £565 the intended floor?**
- **Unchanged:**
  - Vrbo copies push separately and inherit DSOs (H4).
  - P02 Vrbo `_ca1c…` has been stale since 24 Feb.
  - 3588993 is not in id_map, policy or the pack (H8).
  - id_map entries not in PriceLabs: `_unmatched` Marylebone Vrbo x3; P01 / P04 / P08 / P09 / P10 `pricelabs_other`; P13 Vrbo `_d0a5…` / `_125c…`.
  - P13 twins share coordinates 51.5088201, -0.2342476 (one flat, policy).
  - P03 is priced via Channex.
  - P15-P19 have no PriceLabs listing. P20 is not in the info pack.
  - Other bases differ from the pack. P05 is 5-bed in the pack, 4-bed in PriceLabs (policy: 4).

Data gaps:
1. Whether any listing pushed between its 29 Nov and 30 Nov recorded push times: NOT KNOWN (PriceLabs keeps only the latest). The P04 24 h 03 m 59 s gap assumes no intermediate push.
2. Which P04 customization drove 1-13 Dec down and 15-30 Dec up (occupancy band, last-minute, booking recency): NOT KNOWN (inferred only).
3. The previous value of the P13 8-9 Dec DSO, and of P12 / P11 DSOs that Reyhan replaced (logs show new values only).
4. 3588993 29 Dec: ratio 2.00 vs the +150% DSO: NOT EXPLAINED. Channel of the 26-29 Dec booking and the cause of the 0.72x: NOT VERIFIED.
5. Who reopened P06 6-7 / 12 Dec in Smoobu, and when: NOT KNOWN (Smoobu not read).
6. Smoobu rates are blank for 3090701 and 3588993 in `prices.csv`: sync not checked on them.
7. Which Airbnb listing (1657 or 1455) took the two P04 sales: not visible in PriceLabs (channel section).
8. February (P05 Valentine 13-16 Feb), 180-night floor/ceiling, and the 5- / 7-night min-stay tiers: NOT CHECKED (window ends 29 Jan).
9. Corentin's approval of Reyhan's 27-29 Nov edits; P20 min stay after 30 Nov (`policy.json`); P14 intended floor: UNKNOWN. Support ticket for t-pl-push-1811: NOT CHECKED.
10. The Gap-fill / Orphan setting is not exposed by `get_customizations`: UNKNOWN.
11. OTA displayed prices: NOT CHECKED in this section.
