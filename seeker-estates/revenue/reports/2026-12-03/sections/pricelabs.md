## PriceLabs audit (D = 2026-12-03)

**Sources**
- Snapshot `data/snapshots/2026-12-03/`: `listings.csv`, `prices.csv`, `market.csv` (3 Dec rows, pulled 07:20-07:24Z by another agent), `raw/listing_data.json` and 19 `raw/prices_*.json` (4 Dec 2026-1 Feb 2027). Baseline: `reports/2026-12-02/sections/pricelabs.md`, `reports/2026-12-02/daily-report.md`, `data/snapshots/2026-12-02/`. KPI pack `reports/2026-12-03/kpi_pack.json`.
- **Live PriceLabs reads on 3 Dec, 07:2x-07:3xZ, strictly one call per message, all read-only, all 200:**
  - `get_user_logs` listing, then group, then account (2-3 Dec)
  - `get_listing_data` twice (about 07:21Z and about 07:27Z)
  - `get_listing_prices`: 3547481 (P20), 3166592 (P05), 3562176 (P04), 3288517 (P06), 3593001 (Eagle Wharf 19), 3064196 (P11), 2699998 (P12)
  - `get_customizations` 3593001; `get_listing_date_overrides` 3593001, 3593000, 3588993
- **Live Smoobu reads (GET only):** `/api/rates` at **07:22:41Z** (P20, P05, P04, P06) and **07:24:32Z** (P12, P11, P13 x2, Scott Ellis, Eagle Wharf x2, P14, P02); `/api/reservations` + price elements for 3593000 / 3593001 (amounts and channel only). Dumps and scripts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl03/`.
- No write, sync or refresh tool was called.
- **Policy respected:** P02/P03/P06/P07 blocks intentional; P14 numbers only; P13 one flat; 15%/20% stay discounts, Visibility Booster, P04 min 3, handbacks (P12 after 13 Dec) and the deprioritised items are not raised. Reyhan's edits that conflict with standing decisions are **confirm or revert** for Corentin.

### First questions answered

**(a) Changes since 2 Dec 06:00Z.** `get_user_logs`: **69 listing entries, all by Reyhan (web), 2 Dec 12:52:03-20:43:14Z.** Group and account logs: 0. **Nothing on 3 Dec. No Eagle Wharf entry.**

- **P13 base 250 -> 270: Reyhan, 2 Dec 19:05:39.174Z** on 3064856 (action `base_price`, source "reviewPrices"), copied to 3090701 and the Vrbo copy `_3d48…` at 19:05:39.19Z (`base_price_from_parent`). Min 110 / max 2,000 unchanged. PriceLabs' own `recommended_base_price` is **245 (3064856) / 242 (3090701)**: the new base is **+10.2% / +11.6% above it**.
- Two waves. The first (12:52-12:54Z, different IP) **deepened** discounts; the second (18:19-20:43Z) **reversed most of them and the 27 Nov-1 Dec cuts into premiums**:

| Time (Z) 2 Dec | Listing | Change | Before (27 Nov-1 Dec) | Now live (pushed) |
|---|---|---|---|---|
| 12:52:03 -> 19:02:40 | P12 2699998 (+Vrbo) | 2-6 Dec -5% -> **-1%**, min 2 | -4% | moot (4-6 Dec booked) |
| 12:52:19 -> 19:02:45 | P12 | 7-11 Dec -10% -> **-3%**, min 3 | -8% | see H4 |
| 12:52:12 / 19:02:53 | P12 | 12 Dec **+3%**, min 2 | none | £306 |
| 20:42:04 | P12 | **3 Dec +10%, min 1** | min 2 | £286 tonight |
| 12:52:44 / 20:42:32 | P11 3064196 (+Vrbo) | 2-3 Dec -10% min 2, then **3 Dec +20% min 1** | -7% | £246 tonight |
| 12:52:52 | P11 | **17-18 Dec -3% -> -5%**, min 2 (deepened) | -3% | 200 / 242 |
| 12:53:26-12:53:33 -> 19:03:35-19:04:16 -> 20:43:14 | P13 3064856 (+3090701, +Vrbo) | 13-21 Dec -2% -> 10-18 Dec +4% min 3 -> **13-18 Dec +3% min 2**; **19-21 Dec +5% min 2**; **2-31 Jan -2% min 3; 1-28 Feb -2%** (new) | 19-21 Dec min 2 | H5 |
| 12:54:31-12:54:50 -> 19:08:12-19:08:38 | P20 3547481 | 14-16 Dec -2% -> **+2% min 3**; 17-18 Dec -2% -> **+5% min 2**; **1-31 Jan -7% -> -2% min 3**; **1-28 Feb -2% min 4** (new) | Jan -7% | H7 |
| 18:19:52 | Scott Ellis 3588993 | **29-31 Dec +5% min 4** (29 Dec was **+150% min 1**) | +150% | 29 Dec £696 |
| 18:27:13-18:27:42 | Scott Ellis | 10-13 Dec min 3, 14-16 min 2, 17-18 min 3: **min-stay-only DSOs, the 1 Dec -2% removed** (confirmed by live DSO list); 19 Dec **+2%** min 2 | -2% (11-18 Dec) | 4 Jan-28 Feb **-2% still live** |
| 19:06:41 / 19:06:45 | P05 3166592 | **7-8 Dec -8% -> +5%; 13-14 Dec -5% -> +5%**, min 2 | -8% / -5% | 427/423, 453/441 |
| 19:06:51 / 19:06:56 | P05 | **4-31 Jan -10% -> -2%** min 3; **1-28 Feb -8% -> -2% min 4** | -10% / -8% | Jan 4-28 £9,311 |
| 19:07:33 | P06 3288517 | 6-7 Dec **+5%** min 2 (new) | none | 293 / 268 |
| 19:12:36-19:12:47 | P04 3562176 | **6-26 Dec -5% -> -1%** min 3; **2-31 Jan -8% -> -2%** min 3; **1-28 Feb -2% min 4** (new) | -5% / -8% | H8 |

- **a-reyhan-2011 / a-discount-cut, reverted or not:**
  - **Reverted toward yesterday's proposals (direction matches, size smaller):** P05 7-8 / 13-14 Dec (proposed +11%, set +5%); P05 January (proposed 0%, set -2%); P04 December (proposed +5% / +4% / -2%, set -1%) and January (proposed 0%, set -2%); P12 7-11 Dec (proposed -5% / +1%, set -3%); P12 3 Dec min 1 (as proposed); P20 January -7% -> -2%; Scott Ellis 29 Dec (proposed about £625 pushed, now **£696**); Scott Ellis 11-18 Dec -2% removed.
  - **Still live / new cuts, Corentin: confirm or revert:** **P11 darts 9-16 Dec -7%** (1 Dec; conflicts with `policy.json` `listing_facts.P11.darts_override_24oct`, "+5%, leave as is"); **P11 17-18 Dec deepened -3% -> -5%**; P11 24-25 Dec -2%; P11 January -8%; Scott Ellis 4 Jan-28 Feb -2%; new **February -2%** on P04, P05, P13 (x3) and P20; P13 January -2%; P04 / P05 / P20 January -2%; P20 min 180 (unchanged); P14 565 / 565 (unchanged).
- **"P05 7-8 / 13-14 Dec ~+13%" = Reyhan's DSOs (19:06Z), not the engine. "P12 up" = Reyhan's 19:02Z DSOs (7-11 Dec -8% -> -3%, 12 Dec +3%), plus the engine.** "P11 17 Dec 225 -> 195" compares against the stale 1 Dec 21:32Z file; live it was £202 on 2 Dec and is **£200** now (-5% DSO).
- **Eagle Wharf: none of yesterday's setup (a-eaglewharf-0212) was applied.** Both bases 295; 19 not moved to 289; occupancy profile still "Aggressive"; weekend min still 4; far-out still +30% after 150 days; 13's 27 / 28 Dec DSOs still min 7 / 6 (section d).

**(b) t-pl-push-1811 day 16. Rule (b) HELD on 3 Dec for every Smoobu listing (each had a push <24 h after the previous one, and its latest push by 07:00Z was <24 h old). P02 by 40 s.** Sources: `listings.csv` 2 and 3 Dec; live `get_listing_data` about 07:21Z and 07:27Z.

| Listing | Push 2 Dec morning (Z) | Evening push 2 Dec (Z) | Trigger | Gap | Next push (Z) | Gap | Pushed by 07:00Z 3 Dec |
|---|---|---|---|---|---|---|---|
| P12 2699998 | 06:33:18 | 20:45:05 | Reyhan edit 20:42:04 (+3 m 00 s) | 14 h 11 m 47 s | **3 Dec 07:22:24** | 10 h 37 m 19 s | yes (20:45:05, 10 h 15 m old); morning push **22 min late** |
| P20 3547481 | 06:33:21 | 19:08:58 | edit 19:08:38.6 (+19 s) | 12 h 35 m 37 s | 07:17:46 | 12 h 08 m 48 s | yes; morning 18 min late |
| P11 3064196 | 07:16:20 | 20:45:06 | edit 20:42:32 (+2 m 34 s) | 13 h 28 m 46 s | 07:22:23 | 10 h 37 m 17 s | yes; 22 min late |
| P13 3064856 / 3090701 | 07:16:22 / :28 | 20:45:14 | edit 20:43:14 (+2 m 00 s) | 13 h 28 m 52 s / 46 s | 07:22:33 / :36 | 10 h 37 m 19 s / 22 s | yes; 22 min late |
| P05 3166592 | 07:16:23 | 19:07:16 | edit 19:06:56.8 (+19 s) | 11 h 50 m 53 s | 07:17:45 | 12 h 10 m 29 s | yes; 18 min late |
| P06 3288517 | 06:15:33 | 19:07:51 | edit 19:07:33 (+18 s) | 12 h 52 m 18 s | 07:17:43 | 12 h 09 m 52 s | yes; 18 min late |
| P04 3562176 | 07:16:27 | 19:13:06 | edit 19:12:47.8 (+18 s) | 11 h 56 m 39 s | 07:18:06 | 12 h 05 m 00 s | yes; 18 min late |
| Scott Ellis 3588993 | 07:16:28 | 18:30:09 | edit 18:27:42 (+2 m 27 s) | 11 h 13 m 41 s | 07:18:16 | 12 h 48 m 07 s | yes; 18 min late |
| Eagle Wharf 3593000 / 3593001 | 07:15:56 | 17:45:18 / :20 | **no log entry** | 10 h 29 m | 07:02:42 / :44 | 13 h 17 m | yes; 2-3 min late |
| P14 3267077 | 06:15:05 | 17:36:12 | **no log entry** | 11 h 21 m 07 s | **06:54:25** | 13 h 18 m 13 s | **yes, overnight** |
| P02 2999946 | 00:23:30 | none | - | - | **00:22:50** | **23 h 59 m 20 s** (40 s spare) | **yes, overnight** |
| P01 3320302 | 02:53:34 | 17:34:43 | **no log entry** | 14 h 41 m 09 s | none yet | - | yes (13 h 25 m old); **deadline 3 Dec 17:34:43Z** |
| P07 / P10 / P08 / P09 | 02:33-04:25 (exact time from 2 Dec table not recorded) | 17:34:28 / 17:34:53 / 17:35:15 / 17:35:15 | **no log entry** | under 15 h | none yet | - | yes; **deadlines 3 Dec 17:34:28-17:35:15Z** |
| P03 Channex | 02:33-04:25 | 18:12:25 | **no log entry** | under 16 h | none yet | - | yes; deadline 18:12:25Z |
| P11 Vrbo / P13 Vrbo | 1 Dec 21:33:50 / 21:36:18 | 20:45:30 / 20:57:13 | edit copies | 23 h 11 m 40 s / 23 h 20 m 55 s | none yet | - | deadlines 20:45:30Z / 20:57:13Z |
| **P12 Vrbo `_386e…`** | **1 Dec 11:36:33** (last seen 2 Dec 07:2xZ) | 20:44:03 | edit copy | **33 h 07 m 30 s if no push happened 2 Dec 07:2x-11:36Z** (not observable) | none yet | - | deadline 20:44:03Z |

- **Is the evening batch edit-triggered or a schedule change? Both kinds are present; the log separates them.**
  - **9 listings (P12, P20, P11, P13 x2, P05, P06, P04, Scott Ellis) pushed 18 s-3 m 00 s after Reyhan's last edit on each:** edit-triggered.
  - **P01, P07, P08, P09, P10 (17:34:28-17:35:15Z), P14 (17:36:12Z), Eagle Wharf (17:45:18/20Z) and P03 Channex (18:12:25Z) have NO listing, group or account log entry.** They replaced the 02:33-04:25Z nightly slot seen on 1-2 Dec. Trigger NOT KNOWN: a nightly-sync time change or an unlogged manual "Sync / Refresh all" both fit. **Check:** PriceLabs > Account Settings > sync schedule; ask Reyhan / Corentin whether anyone pressed Sync Now about 17:34Z on 2 Dec.
  - **The 3 Dec morning pushes (06:54:25-07:22:36Z) have no log entry either** (logs end 2 Dec 20:43Z). Same pattern as 2 Dec 07:15-07:16Z. They fall inside our own agents' PriceLabs pull window (06:56-07:24Z); whether our reads trigger them is an untested hypothesis.
- **Net:** only P02 and P14 got a true overnight push. Ten Smoobu listings pushed again at 07:02-07:22Z (after 07:00Z). P01, P07-P10 and P03 rely on their 17:34-18:12Z push; if the old nightly slot does not return, their next push is due by **17:34-18:12Z today**.

**(c) The 25 PriceLabs-vs-Smoobu mismatches (P20 11, P05 7, P04 6, P06 1) are a snapshot timing artefact. 0 real differences over £2.**
- **Why:** the snapshot price files were saved 07:00-07:15Z from the 2 Dec evening refreshes (P20 19:08:57Z, P05 19:07:15Z, P06 19:07:51Z, P04 19:13:05Z). These listings refreshed and **pushed again at 07:17:43-07:18:06Z today**, and the snapshot's Smoobu column was read after that push.
- **Same-minute check:** live Smoobu at 07:22:41Z vs live `get_listing_prices` (refreshes 07:17:42-07:18:05Z, nothing newer) equal on **every open night** of the 25. Examples:
  - P20 14 / 16 / 18 Dec **274 / 273 / 328** = Smoobu (file said 270 / 268 / 375); 18 Jan 200 = 200; 1 Feb 199 = 199.
  - P05 7 / 8 Dec **427 / 423** = Smoobu (file 431 / 429); 29 Dec 2,618 = 2,618; 1 Feb 360 = 360.
  - P04 7 Dec 159, 23 Dec 204, 18 / 26 / 27 Jan 141 / 141 / 142, 1 Feb 145: all equal.
  - P06 12 Dec **535** = 535 (file 512).
- **Second instance found today:** against the snapshot, P12 (4), P11 (8), P13 3064856 (12) / 3090701 (11) and Scott Ellis (23) also "differ". They pushed at **07:22:23-07:22:36Z** (Scott Ellis 07:18:16Z), after their files were saved. Live P11 (refresh 07:22:22Z) and P12 (07:22:23Z) equal Smoobu at 07:24:32Z on every open night (P11 18 Dec 242 = 242, 8 Dec 263 = 263; P12 12 Dec 306 = 306). P13 and Scott Ellis live prices were not re-read: their match is inferred from the same push.
- 3593000 / 3593001, P14 and P02: 0 differences against their files (refreshed 06:54-07:02Z, before the Smoobu read).
- **`kpi_pack` `sync_issues` for P04 / P05 / P06 / P20 are false positives.** The pipeline fix stands: read Smoobu and PriceLabs in the same minute, after 07:25Z, or re-read the price files after reading Smoobu.

**(d) Eagle Wharf 19 (3593001) first booking: Airbnb, 7-13 Dec (6 nights), created 2 Dec 15:56 (Smoobu time zone UNKNOWN), lead time 5 days.**

| Price element (Smoobu) | Amount |
|---|---|
| Base Price (room) | **£889.92 = £148.32/night** (= PriceLabs ADR 148.32) |
| Cleaning fee | £150 |
| Total | £1,039.92 |
| Commission | £161.19 (15.5% of total) |

- No "Additional Guest Fee" element (13's NYE booking had £150). "Cancellation Host Fee £161.19 / Cancellation Payout £878.73" labels appear again on a live "modification of booking".
- **The 0.573x figure is wrong because `booked_price` is not frozen at booking.** Proof: 13's NYE `booked_price` moved from 262 / 256 / 258 / 262 / 255 (£1,293, 2 Dec file) to **291 / 281 / 283 / 271 / 256 (£1,382)** in one day.
- **What Smoobu held when 19 was booked:** the last push before the booking was 2 Dec 07:15:56Z; the next was 17:45:20Z. Smoobu at 07:23:04Z on 2 Dec (yesterday's dump) for 7-12 Dec: **183 / 197 / 207 / 214 / 226 / 209 = £1,236**.
  - **£889.92 / £1,236 = 0.7200 exactly** (£1,236 x 0.72 = £889.92). It is the same 0.72 stack as 13's booking and P20 (`policy.json` `listing_facts.P20`); 0.9 x 0.8 is the likely split (inference, not seen on Airbnb).
  - No 7-night weekly discount (6 nights) and no Smoobu LOS 5+ rule applied (that would give 0.662-0.648).
  - **Below the Smoobu rate: £346.08** (estimate split: hidden 0.9 layer about **£98.88**, 20% new-listing offer about £247.20). For a-airbnb-rules: add **£98.88** if only the hidden layer counts, or £346.08 for the whole stack.
- **What PriceLabs shows now for those nights:** price 220 / 231 / 236 / 256 / 267 / 267 = £1,477; `booked_price` 233 / 247 / 249 / 267 / 284 / 274 = £1,554. Both rose after the booking (Aggressive occupancy profile and Booking Recency Factor no longer discounting; inference).
- **Settings today (both flats, unchanged since 1 Dec):** base **295** / min 165 / max 850; push on; occupancy profile **Aggressive**; last-minute "No Discount (Gradual)"; **Booking Recency Factor on (default)**; **far-out +30% after 150 days**; weekly / monthly / extra-person / weekend-min off; min stay weekday 3 / weekend **4** to 90 days, then 4/5 to 150, 5/6 to 240, 6/7 to 365. DSOs on both: 27 Dec min **7**, 28 Dec min **6**, 29-31 Dec min 4 (no price).
- 19 now: occupancy next 30 33% vs market 54%. Open 13-17 Dec 217 / 202 / 203 / 212 / 214; January 3-31 £5,414 (29 nights, £175-£200). 13 and 19 are no longer identical in December (19 booked 7-12 Dec).
- **13 (3593000):** 26-28 Dec **£236 / £234 / £302 = £772**, min 4 / 7 / 6, still cannot be arrival nights before the 29 Dec booking (yesterday £719).

---

### CRITICAL

None today. No Smoobu listing is past 24 h without a push, push is on everywhere, and the 25 sync mismatches are timing.

### HIGH

**H1. t-pl-push-1811 day 16: rule (b) held on 3 Dec, but only P02 and P14 pushed overnight.** Ten Smoobu listings pushed at 07:02-07:22Z (after 07:00Z). Nine evening pushes were edit-triggered; the 17:34-18:12Z batch (P01, P07-P10, P14, Eagle Wharf, P03 Channex) has no log entry. P02 held by 40 s.
- Deadlines today: **P07 17:34:28Z, P01 17:34:43Z, P10 17:34:53Z, P08 / P09 17:35:15Z, P03 18:12:25Z, P12 Vrbo 20:44:03Z, P11 Vrbo 20:45:30Z, P13 Vrbo 20:57:13Z; P02 4 Dec 00:22:50Z.**
- P12 Vrbo's 1 Dec 11:36:33Z -> 2 Dec 20:44:03Z gap (33 h 07 m 30 s) cannot be checked.
- **Check:** PriceLabs > Listings > Last Sync; Account Settings > sync time; add the 17:34Z batch question to the support ticket (sent? NOT CHECKED).

**H2. Reyhan's 2 Dec batch (69 entries). Most cuts were reversed in the evening; some remain. Corentin: confirm or revert.** Section (a).
- **Measured effect vs yesterday (live prices):** P05 7-8 Dec £748 -> **£850** (+£102); 13-14 Dec £797 -> **£894** (+£97). P12 7-13 Dec £1,708 -> **£1,830** (+£122). P04 6-9 / 13-15 / 20-23 Dec £599 / £468 / £782 -> **£632 / £488 / £810** (+£81). P04 4-29 Jan £3,410 -> **£3,677** (+£267). P20 3-29 Jan £5,584 -> **£5,760** (+£176). P05 4-28 Jan now **£9,311** (25 nights; at -10% about £8,551, estimate). Scott Ellis 29 Dec £1,409 -> **£696** (a cut, as proposed).
- **Still live, confirm or revert:**
  - **P11 darts 14-16 Dec -7%: 178 / 179 / 183 = £540.** Conflicts with `policy.json` `listing_facts.P11.darts_override_24oct` (+5%).
  - **P11 17-18 Dec deepened to -5%: 200 / 242 = £442.**
  - New February -2% on P04 / P05 / P13 / P20 (P04 / P05 / P20 with min 4).
  - January -2% on P04 / P05 / P13 / P20; Scott Ellis 4 Jan-28 Feb -2%.
- DSO `reason` fields are blank.
- **Check:** DSOs on 3064196 (9-16, 17-18, 24-25 Dec, January), 3588993 (4 Jan-28 Feb), and February on 3562176 / 3166592 / 3064856 / 3547481.

**H3. Eagle Wharf 19 (3593001): first booking at exactly 0.720x the Smoobu rate.** 7-13 Dec, Airbnb, room £889.92 vs Smoobu £1,236 at booking (-£346.08; hidden 0.9 part about £98.88, estimate). Not 0.573x: `booked_price` drifts after booking (section d).
- **None of a-eaglewharf-0212 has been applied:** 19 base 295 (not 289); Aggressive profile; weekend min 4; far-out +30%; 13's 27 / 28 Dec min 7 / 6 (26-28 Dec **£772** unsellable as arrivals).
- **Check:** 3593000 / 3593001 > Base, Customizations (Occupancy, Far-out, Min stay), DSO 26-28 Dec on 3593000; the Smoobu / Airbnb 0.9 layer and the new-listing offer are outside PriceLabs (NOT CHECKED here).

**H4. P12 Mile End: 13 Dec is still min 2 with 14 Dec blocked (handback), so a 13 Dec arrival cannot sell.** Live 07:22:23Z:
- **3 Dec (tonight) £286, min 1** (+10% DSO; uncustomized £144).
- **7-13 Dec 244 / 242 / 250 / 253 / 281 / 306 / 254 = £1,830**, min 3 / 3 / 3 / 3 / 3 / 2 / 2 (yesterday £1,708).
- 8 open nights to the handback, including tonight. `kpi_pack` `avg_open_price_next30` £259.29.
- **Check:** 2699998 > DSO 13 Dec min stay 2 -> 1 (not changed in yesterday's batch).

**H5. P13 Shepherd's Bush: base 270 (Reyhan 19:05:39Z) is +10-12% above PriceLabs' own recommended base (245 / 242).** It is +26.2% over the 2-BR P50 £214 and +1.9% over P75 £265 (`market.csv` 3 Dec).
- **7-8 Dec block still there** (3064856 "Blocked"; 3090701 unavailable; no log, no reservation).
- **9 Dec £161 / £167, min 2, between the block and the 10-12 Dec booking: cannot sell** (yesterday £158 / £154).
- Open 13-17 Dec on 3064856 **212 / 207 / 203 / 207 / 212 = £1,041** (yesterday 198 / 192 / 190 / 194 / 203); 19-21 Dec 299 / 288 / 291 (3090701 313 / 301 / 304), min 2.
- **Check:** Smoobu 3064856 calendar 7-8 Dec; PriceLabs 3064856 / 3090701 DSO 9 Dec min stay; base 270 vs recommended 245.

**H6. Scott Ellis Gardens (3588993, unmapped).** 29 Dec +150% min 1 is gone. 29-31 Dec are now **+5%, min 4: 696 / 680 / 679**, then 1-2 Jan 561 / 529 (Smoobu after the 07:18:16Z push).
- Min 4 is above the 2-3 night policy at 26 days out. The 29 Dec-1 Jan run is 4 nights (£2,616), so it can still sell as one stay.
- 10-18 Dec -2% removed (min-stay-only DSOs now). 19 Dec +2% £528.
- January 3-31 £8,061 (29 nights) with -2% still on.
- **Check:** 3588993 > DSO 29-31 Dec min stay.

**H7. P20 Waterford Court.**
- **14-18 Dec 274 / 274 / 273 / 310 / 328 = £1,459** (min 3 / 3 / 3 / 2 / 2; DSOs +2% / +5% since 19:08Z; yesterday £1,454).
- **January 3-29 £5,760** (January -2%; yesterday £5,584). Min price is still **180**. Two January nights are under £200: 10 Jan £192 and 14 Jan £199 (yesterday six).
- 26 Dec **£623**, min 1.
- The min-stay rule after 30 Nov is still UNKNOWN (DSOs hold 3; February 4).

**H8. P04 Barking (min 3 everywhere, policy).**
- **6-9 Dec 157 / 159 / 160 / 156 = £632.**
- **13-15 Dec 165 / 162 / 161 = £488.**
- **20-23 Dec 202 / 202 / 202 / 204 = £810.**
- **January 4-29 £3,677** (£135-£149 a night).
- A 3-night sale inside 6-9 or 20-23 Dec still strands one night.

### MEDIUM

**M1. P05 Abbey Rd (numbers).**
- 7-8 Dec **427 / 423 = £850**; 13-14 Dec **453 / 441 = £894**, min 2. Price/uncustomized is 0.81-0.89 even with +5% DSOs.
- 21 Dec **£2,222** and 29 Dec **£2,618** (+300%, min 1): unchanged, confirm intent.
- January 4-28 £9,311 (£351-£399); 1 Feb £360, min 4.

**M2. P11 Camden (numbers).**
- **3 Dec (tonight) £246, min 1** (+20%; uncustomized £160).
- **8 Dec £263, min 1** (+50%; uncustomized £213).
- 23-25 Dec 291 / 263 / 272 = £826 (min 3 / 2 / 2): a 24-26 Dec sale strands 23 Dec.
- January 3-29 **£4,361** (yesterday £4,383; -8% DSO, no edit).

**M3. P13 twins: equal on 5 January nights** (11, 12, 14, 15, 19 Jan: 176 / 181 / 182 / 186 / 186 on both) and within £1 on every other January night. Both bases are now 270 and the DSOs are copied from the parent. December: 3090701 is 0-4.7% dearer.
- `policy.json` `listing_facts.P13.twin_listings`: never identical.
- **Check:** a small listing-level offset on one twin.

**M4. P14 (numbers only):** 61 of 61 open nights at **£565** = min = base (`kpi_pack` `bounds` at_min_share 1.0). Uncustomized £330-£534 in December. Recommended base 503. Pushed 06:54:25Z.

**M5. Floor and ceiling (3 Dec-1 Feb, live Smoobu = PriceLabs):** 0 nights at min and 0 at max on every listing except P14. Lowest nights: P04 £135 (min 90), P11 £147 (120), P13 £161 (110), Eagle Wharf £166 / £175 (165), P20 £192 (180). 180-night shares: NOT CHECKED (files end 1 Feb).

**M6. Base vs market** (`market.csv` 3 Dec rows, bedroom-matched)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| Eagle Wharf 13 / 19 (1 BR) | 295 | 172 / 211 | **+71.5% / +39.8%** (2-BR 263 / 301: +12.2% / -2.0%) |
| P12 | 284 | 204 / 235 | +39.2% / +20.9% |
| P20 | 330 | 253 / 317 | +30.4% / +4.1% |
| **P13** | **270** (was 250) | 214 / 265 | **+26.2% / +1.9%** |
| Scott Ellis (3 BR) | 450 | 376 / 477 | +19.7% / -5.7% |
| P04 | 200 | 171 / 210 | +17.0% / -4.8% |
| P05 (4 BR) | 550 | 564 / 693 | -2.5% / -20.6% |
| P11 | 286 | 295 / 328 | -3.1% / -12.8% |
| P01 | 253 | 261 / 327 | -3.1% / -22.6% |
| P06 | 357 | 415 / 533 | -14.0% / -33.0% |

- `kpi_pack` `market_percentiles` is null for every ref (pack `missing.market` = "empty").

**M7. Min stay and orphans** (policy 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Cannot sell:**
  - P12 13 Dec as an arrival.
  - P13 9 Dec.
  - Eagle Wharf 13: 26-28 Dec as arrivals.
- **At risk:** P11 23 Dec after a 24-26 Dec sale; P04 the leftover night in 6-9 / 20-23 Dec.
- **Above policy within 2 months:**
  - Eagle Wharf weekend 4 (to 90 days); 27 Dec min 7 and 28 Dec min 6 on both.
  - Scott Ellis 29-31 Dec min 4.
  - Min 4 from 1 Feb on P04 / P05 / P20 sits between the 2-3 and 5 bands.
- **Min-1 DSOs:** P12 3 Dec; P11 3 and 8 Dec; P05 21 / 29 Dec; P20 26 Dec; P06 12 Dec.
- `kpi_pack` `gaps` is empty for every ref. The gap-fill setting is UNKNOWN.

**M8. Listing hygiene** (live `get_listing_data`; `data/id_map.json` and `build/properties.py` last committed 22 Oct, likely out of date)
- **23 PriceLabs listings, all push on, none hidden.**
- **Not in id_map:** 3593000 / 3593001 Eagle Wharf and 3588993 Scott Ellis. Question: refs P21 / P22 / P23?
- **In id_map but gone from PriceLabs:**
  - Channex copies of P01, P08, P09 and P10
  - P04 Vrbo `_20df…`
  - P13 Vrbo `_d0a5…` and `_125c…`
  - three `_unmatched` Vrbo ids
  - Question: prune id_map?
- **P02 Vrbo `_ca1c…`:** stale since 24 Feb 07:31:33Z (P02 blocked by policy).
- **P11, P12 and P13 Vrbo copies push separately** and did not push this morning.
- **P03:** priced via Channex.
- **P15-P19:** no PriceLabs listing.
- **Pack vs PriceLabs:**
  - P13 base 235 vs **270** (new)
  - P14 400 / 475 / 800 vs 565 / 565 / 2,000
  - maxima P05 780 vs 3,500, P04 450 vs 2,000, P12 400 vs 2,000, P11 400 vs 1,200
  - The pack is likely stale.
- **The snapshot pipeline still has no Smoobu rate for 3090701, 3588993, 3593000 or 3593001.**

**M9. DSOs that pin prices** (logs plus live DSO lists)
- Premiums:
  - P05 21 / 29 Dec +300%
  - P20 26 Dec +100% (£623)
  - P06 12 Dec +75% (£535)
  - P11 8 Dec +50%, 3 Dec +20%
  - P12 3 Dec +10%, 12 Dec +3%
  - P13 13-21 Dec +3% / +5%
  - Scott Ellis 28-31 Dec +5%, 19 Dec +2%
- Discounts: as listed in H2.
- Floors: P14 min = base £565; P20 min 180.
- Eagle Wharf: min-stay-only DSOs 27-31 Dec.

Data gaps:
1. The trigger of the 2 Dec 17:34-18:12Z pushes on P01, P07-P10, P14, Eagle Wharf and P03, and of the 3 Dec 06:54-07:22Z pushes: no log entry, NOT KNOWN. The PriceLabs account sync-time setting is not exposed by the read tools.
2. P12 Vrbo push history between 2 Dec 07:2xZ and 20:44:03Z: not observable (only the last push is returned).
3. Live PriceLabs prices for P13 (both twins) and Scott Ellis after their 07:22Z / 07:18Z pushes were not re-read. Their match to Smoobu is inferred from the push times; the numbers quoted are Smoobu at 07:24:32Z.
4. Smoobu `created-at` time zone: UNKNOWN. Either way, Eagle Wharf 19's booking falls between the 07:15:56Z and 17:45:20Z pushes. The Airbnb split of the 0.72 stack (0.9 x 0.8) is not seen on Airbnb: NOT CHECKED.
5. Reasons for Reyhan's 2 Dec edits: NOT RECORDED (blank). Corentin's approval: NOT CHECKED. The 12:52Z wave came from a different IP than the evening wave (fact only).
6. 180-night floor/ceiling shares and February beyond 1 Feb: NOT CHECKED (files end 1 Feb).
7. Gap-fill setting and listing-default min stays for P04 / P05 / P11 / P12 / P13 / P20: UNKNOWN.
8. P13 28 Nov-1 Dec Airbnb reduction (t-p13-alt-0212): not a PriceLabs item, NOT CHECKED here.
