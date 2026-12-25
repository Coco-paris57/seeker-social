## PriceLabs audit (D = 2026-12-25)

**Sources**
- Snapshot `data/snapshots/2026-12-25/`: `prices.csv` (26 Dec-23 Feb; **25 Dec, tonight, is not in the file**), `listings.csv`, `reservations.csv`, `raw/listing_data.json` (23 listings), `raw/prices_<id>.json` (19 listings). Day-on-day comparison is against `data/snapshots/2026-12-24/raw/` on the overlap 26 Dec-22 Feb.
- Market: `data/snapshots/2026-12-24/market.csv` (**carried from 24 Dec**; there is no 25 Dec file, and `kpi_pack.missing.market` = "empty"). `market_percentiles` is null on every ref in `reports/2026-12-25/kpi_pack.json`, and `sync_issues` is empty on every ref.
- `pricelabs_price` in `prices.csv` = the raw `price` field (it matches on every open night). `user_price` differs by £1-£23 and is not what Smoobu holds.
- **Live PriceLabs reads, 25 Dec** (all read-only, all 200, times in Z):

| Time | Call |
|---|---|
| 06:58:08 | `get_user_logs` listing (from 24 Dec) |
| 06:59:38 / 06:59:39 | `get_user_logs` group / account |
| 06:59:44 | DSO SEG |
| 06:59:49 | customizations SEG |
| 06:59:53 | DSO EW13 |
| 07:00:00 | DSO P11 |
| 07:00:06 | DSO P12 |
| 07:00:14 | DSO P06 |
| 07:00:20 | prices P06 15 Jan (reason) |
| 07:00:27-07:00:45 | tonight's prices: P12, EW13, P06, P11, P14 |
| 07:00:50 | prices SEG 30 Dec (reason) |
| 07:03:37 | prices P04 14-18 Jan |
| 07:04:17 | `get_listing_data` (last call) |

- **Process note:** the group and account `get_user_logs` calls (06:59:38 / 06:59:39Z) went out together in one message. That breaks the one-call-per-message rule. Both were read-only. Every other call was sent on its own.
- **Not called:** any write, sync, refresh or nudge tool.

### Activity log since 24 Dec 07:00Z: 12 entries, all Reyhan (user 209350), all date-specific overrides
- Group level: 0 entries. Account level: 0 entries.
- No base, min, max or sync change: `listings.csv` 24 vs 25 Dec is identical on those columns. The only change in the file is P20's recommended base, 331 -> 335.
- All 12 saves came from **one IP address on one login**.
- The PriceLabs connector used by this run also signs in as user 209350. Reads leave no log entry, so "one login, several IP addresses" (23 Dec) may include connector sessions.

| Time (24 Dec, Z) | Listing | Dates | Saved (live DSO confirms) | Before |
|---|---|---|---|---|
| 14:57:30 | P12 2699998 + Vrbo copy `_386e…` | 24-25 Dec | **-20%**, min 3 | -12% min 3 (23 Dec 21:01:39Z) |
| 14:57:41 | P12 + Vrbo copy | 2-9 Jan | **-10%** (no min stay) | open part is 6-9 Jan (2-5 Jan booked); a-p12-hold asked for 0% |
| 14:58:04 | P11 3064196 + Vrbo copy `_7fd3…` | 24-25 Dec | -2%, min 2 | 25 Dec is a one-night run before the 26 Dec check-in |
| 14:58:16 | P11 + Vrbo copy | 3-7 Jan | **-8%**, min 2 | the neighbouring 2 / 8 / 9 Jan DSOs are -5% (7 Dec), so the previous value was probably -5% (inference) |
| 14:58:54 | P06 3288517 | 24-25 Dec | **-18%**, min 2 | -10% (23 Dec 21:02:27Z) |
| 15:00:19 | SEG 3588993 | 29 Dec | **-8%**, min 4 | -5% |
| 15:00:26 | SEG | 30 Dec | **-8%**, min 3 | -5% |
| 15:01:59 | EW13 3593000 | 24-26 Dec | **-12%**, min 3 | -8% min 3 (fourth save at min 3) |

### The three push waves (`listing_data` 24 vs 25 Dec, plus the logs)
**(a) 24 Dec 07:16:27-07:26:32Z, then P20 at 08:10:52Z: automatic. No save at any level** (the first log entry of the day is 14:57:30Z).
- Each listing was pushed **23h16m17s-23h16m59s after its 23 Dec morning push**, in the same order: EW19, P04, P13 x2, P05, P14, P07, P10, P01, P09, P08. The P13 Vrbo copy came at 23h12m49s.
- Each push came 1 s after a refresh.
- P20 came 11h07m47s after its 23 Dec 21:03:05Z save push.
- P11 and the P11 Vrbo copy are not in the recorded wave; their 24 Dec push came from Reyhan's saves.
- A queued or scheduled job (inference). The cadence is not 24 h: 22 Dec 18:38Z -> 23 Dec 08:00Z was 13h21m, then 23h16m.

**(b) 24 Dec 14:58:03-15:05:51Z: a person.** Every push followed Reyhan's last save on that listing:

| Listing | Last save | Push | Gap |
|---|---|---|---|
| P12 | 14:57:41 | 14:58:03 | 22 s |
| P11 | 14:58:16 | 14:58:33 | 17 s |
| P06 | 14:58:54 | 14:59:18 | 24 s |
| SEG | 15:00:26 | 15:00:53 | 27 s |
| P12 Vrbo copy | 14:57:41 | 15:01:26 | 3m45s |
| EW13 | 15:01:59 | 15:02:17 | 18 s |
| P11 Vrbo copy | 14:58:16 | 15:05:51 | 7m35s |

**(c) Nightly: automatic, no save.**
- P02 25 Dec 00:11:55Z, 23h58m44s after its previous push.
- P03 (Channex) 05:53:48Z, 23h57m27s after its previous push.

### Read-coincidence test (evidence, not a conclusion)
Sources: subagent transcripts (tool_use timestamps only, no content copied), plus `listing_data` 23 / 24 / 25 Dec and today's 07:04:17Z read.

- **24 Dec: our reads did not overlap wave (a).**
  - Our last PriceLabs call that day was **07:03:26.9Z**. The wave began **07:16:27Z**, 13m00s later.
  - There was no call from our session between 07:03:27Z on 24 Dec and 06:53:50Z on 25 Dec, including the main session (its Bash steps were file operations, not API calls).
  - Lag from our last read of each listing to its push: P04 17m04s, EW19 21m34s, P13 23m09s / 28m58s, P05 26m10s, P14 30m27s, P07 / P10 / P01 / P09 31m03s-31m24s, P08 31m57s, P20 1h10m33s.
  - Our 06:54Z price pulls ran P05 first (06:54:28Z) and EW19 last (06:54:52Z). The wave ran EW19 first.
  - This contradicts the brief's statement that wave (a) ran *while* our 24 Dec specialists were calling PriceLabs.
- **23 Dec:** our last call was 07:03:44Z and the wave began 08:00:10Z (56m26s later). Lags were 57m58s-1h14m55s.
- **Vrbo copies:** we never read them, yet they were pushed in both waves.
- **22 Dec 18:38-18:52Z evening wave:** from 18 to 25 Dec our session made PriceLabs calls only between 06:xx and 07:xx Z, so no read could have triggered it.
- **25 Dec:** our reads ran from 06:53:50Z (get_me) to 07:04:17Z (about 70 calls across all agents, including the 19 price pulls at 06:58-06:59Z and these 19 of mine). At 07:04:17Z **no listing shows a `last_date_pushed` after 06:56Z**. All 23 values equal the 06:54Z snapshot.
- **Reading:** push times follow each listing's previous push (23h16m ±21 s), not our read times. That is evidence *against* our reads triggering pushes.
- **Limits:** the test stopped at 07:04Z, before the time the job ran on 24 Dec (07:16Z). Whether it repeats today is UNSEEN. Reads leave no log entries.

### Refresh rule (t-pl-push-1811, day 38)
- **Age at 07:00Z today:** all 19 non-Vrbo listings were pushed within the last 24 h. The oldest is EW19 at 23h43m33s.
- **Interval since the previous push:** 18 of 19 pass on recorded data (23 Dec: 15/19). P11 fails at **30h47m29s** (23 Dec 08:11:04Z -> 24 Dec 14:58:33Z), and the P11 Vrbo copy at 30h47m21s. Both are upper bounds, because `last_date_pushed` keeps only the latest push.
- **"Pushed by 07:00Z":** fails for the 12 wave (a) listings. Their last push is 24 Dec 07:16-08:10Z, and none had been pushed again at 07:04:17Z. They breach 24 h at **07:16:27Z (EW19) to 08:10:52Z (P20) today** unless the job repeats.
- **Check:** PriceLabs > Account > Sync settings. Ask support what schedules the ~07:16Z / ~08:00Z job. Corentin to state the rule.

---

### CRITICAL

**C1. P12 Mile End, handback day 22: cut again by Reyhan.** Confirm or revert. Refs: `handbacks.P12` (last night 13 Dec); a-p12-handback-0412, a-p12-hold, a-reyhan-2312.
- **24-25 Dec -12% -> -20% min 3.** 25 Dec £232 -> **£212**. It is open tonight and unsold at the 14:58Z refresh (live read).
- **New: 2-9 Jan -10%.** The open nights 6-9 Jan went **£807 -> £779 (-£28)**: 211 / 210 / 196 / 190 -> 196 / 198 / 204 / 181. a-p12-hold asked for 0% (+£42).
- **Still unfixed:** 24-25 Dec min 3. a-p12-hold asked for 1 / 2.
- **Open: 51 nights 26 Dec-23 Feb, £10,481** (26-27 Dec £557; 6 Jan-23 Feb £9,924 over 49 nights). Plus tonight £212.
- Smoobu equals PriceLabs on every open night. The Vrbo copy receives every DSO ("copied from parent").
- **Check:** 2699998 > DSOs 24-25 Dec and 2-9 Jan. Decide: continue (update `policy.handbacks.P12`) or close (Sync off on 2699998 and `_386e…`).
- Sources: `get_user_logs`; `get_listing_date_overrides` 2699998; `raw/prices_2699998.json` 24 vs 25 Dec.

**C2. P06: PriceLabs is now pricing 4-30 Jan, mostly at the floor.** Numbers only (`intentional_blocks`; reopening unconfirmed, a-p06-reopen-0912).
- **4-30 Jan changed from "unavailable" (occupancy 1) to open: 27 nights, £5,642.** On 24 Dec the same nights carried unsellable list prices of £7,738.
- **12 of 27 nights sit at the £200 min price:** 7, 10-15 and 17-21 Jan.
- Smoobu equals PriceLabs on all 28 open P06 nights, so these prices are what the channels receive.
- **Why (price reason, 15 Jan):** base £357, seasonality -28% (£257), demand +3% (£264), **Occupancy Based Adjustment -20% (£211)**, **Booking Recency (custom) -5%**, then min price £200. "Your Min Price is being applied."
- The calendar change dropped `occupancy_next_30` from 90% to 27% and `next_60` from 95% to 50%. That switched the OBA to a discount. It also pulled the booked nights down by about 25%, e.g. 27 Dec 441 -> 349 (no revenue effect).
- **Also:**
  - 26 Dec 384 -> **304**, an engine-only move. It is a one-night run before the 27 Dec check-in with min 2, so it cannot be booked.
  - Tonight (25 Dec): **£233** (was £320), open, min 2, after Reyhan's -18% (14:58:54Z). Confirm or revert.
  - 29-30 Jan is min 4 on a 2-night run before the 31 Jan block (£244 / £246), so neither night can be booked.
- **Decision on a-p06-reopen-0912:** (A) keep it open, and record that the floor and OBA are setting the price; or (B) revert the block in Smoobu.
- Sources: `raw/prices_3288517.json` 24 vs 25 Dec; `get_listing_prices` reason 15 Jan; `get_listing_date_overrides` 3288517 (no DSO after 3 Jan); `kpi_pack` P06 `at_min_share` 0.429.

### HIGH

**H1. SEG New Year: cut again instead of the proposed partial revert.** Confirm or revert. Refs: t-scott-ellis-2011, a-reyhan-2312.
- **Live DSOs:** 29 Dec **-8%** min 4, 30 Dec **-8%** min 3 (15:00:19 / 15:00:26Z), 31 Dec 0% min 3, 1-2 Jan -8% min 2.
- **29 Dec-2 Jan:** 608 / 599 / 579 / 525 / 510 = £2,821 became **580 / 527 / 592 / 526 / 513 = £2,738 (-£83)**. The proposal (31 Dec +5%, 1 Jan -3%) was about £2,879 (estimate), so the gap is now about £141.
- 31 Dec rose +£13 with no log entry (engine).
- **30 Dec price reason:** seasonality -14%, demand +34% (£523), OBA +9% (£572), DSO -8%, giving **£527**. There is no recency line yet.
- **Booking Recency is still ON (default):** 5% after 15 days without a booking, rising to 15% at 45 days, applied to the next 30 days.
- **Arrival 29 Dec is in 4 days.** 2 Jan is min 2 on a one-night run (£513), so it cannot be booked.
- **Check:** 3588993 > DSOs 29 Dec-2 Jan; Customizations > Booking Recency off.
- Sources: `get_user_logs`; DSO and customizations 3588993; reason 30 Dec.

**H2. EW13 Christmas: cut deeper again, min stay untouched.** Confirm or revert. Refs: a-reyhan-2112, a-eaglewharf-0212.
- **24-26 Dec -8% -> -12% min 3** (15:01:59Z, the fourth save at min 3).
- **Tonight:** **£205**, open, min 3, Low Demand, unsold at the 15:02Z refresh.
- **Next nights:** 26 Dec 211 -> 215; 27 Dec 227 -> 242; **28 Dec 279 -> 296, still -2% min 2 on a one-night run, so it cannot be booked**. The engine rose despite the cut.
- **Run 25-28 Dec: £958.**
- **Did 24 or 25 Dec sell?** Not per PriceLabs: both were open at the 15:02Z refresh. `occupancy_next_7` 14% -> 29% is a window roll: the window is now 24-30 Dec, with 29-30 Dec booked = 2/7. It is not a sale (inference). Smoobu shows no new EW13 booking: NOT CHECKED here (Smoobu GET).
- **Check:** 3593000 > DSOs 24-28 Dec. Set min 2 on 24-26 Dec and min 1 on 28 Dec.

**H3. P11 Camden: two new PriceLabs cuts.** Confirm or revert. Refs: a-discount-cut ("cut PriceLabs discounts"); its P11 January part was held, not cut deeper.
- **3-7 Jan -8% min 2** (14:58:16Z, copied to the Vrbo copy). 153 / 148 / 152 / 153 / 162 = £768 became **149 / 143 / 150 / 148 / 157 = £747 (-£21)**. The engine's uncustomized price rose £1-£5 a night over the same dates.
- **24-25 Dec -2% min 2** (14:58:04Z). Tonight is **£169** (was £215), open, min 2. It is a one-night run before the 26 Dec check-in, so **it cannot be booked at any price**. t-gapfill-2012 asked for min 1.
- Still unchanged: 30-31 Jan min 3 on a 2-night run (£213 / £175).
- **Check:** 3064196 > DSOs 24-25 Dec and 3-7 Jan.

**H4. P04: the new 15-18 Jan Airbnb booking is not yet in PriceLabs.**
- `reservations.csv` has P04 Airbnb 15-18 Jan, confirmed, booked 24 Dec.
- PriceLabs still shows **15 / 16 / 17 Jan open at £126 / £126 / £123** (live read 07:03:37Z). The last refresh was **24 Dec 07:17:50Z**, and there has been no push since.
- `prices.csv` marks the three nights `available` True with Smoobu rates equal to PriceLabs. Which system the `available` column comes from is UNKNOWN (`prices.csv`).
- Booking time is UNKNOWN (`booked_on` is a date only). If it was made after 07:17Z, PriceLabs simply has not refreshed P04 since.
- **Questions:**
  - Are 15-17 Jan closed on Booking.com and the other channels (Smoobu GET)?
  - Will the next P04 refresh pick the booking up?
- P04 `occupancy_next_30` 40% -> 37% does not include this booking.
- Sources: `reservations.csv`; `get_listing_prices` 3562176; `raw/listing_data.json`.

**H5. Yesterday's proposals: none applied.** No log entry touches P04, P05, P13, P20 or EW19. Five listings were cut further.

| Proposal | Status | Evidence (25 Dec) |
|---|---|---|
| EW13 24-26 Dec min 2 / 28 Dec min 1 (keep -8%) | **Not applied; cut to -12% instead** | H2; DSO `updated_at` 15:01:59Z |
| P11 30 Jan min 2 / 31 Jan min 1 | **Not applied** | Min 3 on both (DSO 21 Dec 12:06:38Z); £213 / £175 |
| SEG 31 Dec +5% / 1 Jan -3% | **Not applied; 29-30 Dec cut deeper** | H1 (£2,738) |
| SEG Booking Recency off | **Not applied** | `booking_factor_on` true, default |
| a-reyhan-2312 (P12, SEG, P20 to 0%, P06) | **None reverted; P12, SEG and P06 made deeper; EW13 deeper** | C1, H1, C2, H2. P20 3-7 Jan still £1,056 (231 / 225 / 202 / 201 / 197) and 16-27 Jan unchanged (no P20 log) |
| a-reyhan-2112 (EW13 8-28 Feb -3% -> 0%; min stays) | **Not applied** | No EW13 February log; 8 Feb £213 (was £215) |
| a-reyhan-2012 (P05 Jan -8% -> 0%; P04 Feb; P13 10-14 Jan) | **Not applied** | No P05 / P04 / P13 log. P05 4 Jan £401 (was £404). P04 1-22 Feb still min 4 (18 Feb £169, 20 Feb £171). P13 10 Jan £153 on both twins |
| a-discount-cut | **No cut removed; new or deeper cuts on P11, P12, P06, SEG, EW13** | Log table |
| t-p13-monthly25-0512 | **Not visible in PriceLabs** | Airbnb / Smoobu setting: NOT CHECKED |
| t-feb-compression-2312 | **Not applied** | No February log. P05 17-18 Feb £395 / £403. P13 15-16 Feb £183 / £184 (3064856) and £176 / £177 (3090701). 3064856 20 Feb £188 |

Carried and also not applied (no log): a-p04-dec-0912 (P04 4-18 Jan), a-p20-dec-0212, a-reyhan-1612 (P13 15-20 Jan), t-p05-valentine-2211 (13 Feb £422).

**H6. Unlogged engine moves** (open nights on both days, 26 Dec-22 Feb, excluding the date ranges saved on 24 Dec; `raw/prices_*.json` 24 vs 25 Dec)
- **SEG: -£275 on 33 nights.**
  - 24 Jan-21 Feb: -£4 to -£12 a night under the unchanged -4% DSO (7 Dec). Examples: 24 Jan 238 -> 230, 7 Feb 307 -> 296.
  - 22 Feb 329 -> 272.
  - 31 Dec +£13.
- **P13:**
  - 3064856: -£101. 26 Dec-2 Jan -£8 to -£21 a night; 3-7 Jan -£10 / -£11 each (178 / 171 / 167 / 167 / 171 -> 167 / 160 / 157 / 157 / 161).
  - 3090701: -£45, but 8 Jan 167 -> 196.
  - **The twins are now £27-£29 apart on 3-8 Jan** (e.g. 3 Jan 167 vs 195; 8 Jan 167 vs 196). They were £21-£23 apart yesterday. Policy says narrow the gap, never make the prices identical.
- **P12:** -£89 on 46 nights outside the saved ranges (23 Jan 215 -> 202, 22 Feb 216 -> 204).
- **P06:** 26 Dec -£80 (OBA, C2).
- **P11:** -£20 (23 Jan 211 -> 188, 22 Feb 205 -> 186).
- **P20:** -£13 (8 Jan 220 -> 209, 23 Jan 223 -> 249).
- **P04:** +£31 (8 Jan 116 -> 138, 22 Feb 168 -> 144).
- **P05:** +£9 (**29 Dec blocker £2,116 -> £2,154**; 8 Jan 403 -> 382; 23 Jan 365 -> 407).
- **EW13:** +£30. **EW19:** +£49 on 3 nights (30 Dec 316 -> 327).
- **P14:** 0, held at its floor.
- **The pattern:** the same lead-time jumps as yesterday, moved on one day. 8 Jan sits about 14 days out, 23 Jan about 29 days out, and 22 Feb at the far edge (inference).
- **Check:** price reason on SEG 7 Feb, and on P13 3064856 for 3 Jan.

### MEDIUM

**M1. Sync: 0 open nights with a gap over £2.**
- Checked on P12 (51 open nights), P11 (46), P13 3064856 (52), P05 (34), P14 (60), **P06 (28, including the newly priced 4-30 Jan)**, P20 (37) and P04 (51).
- Both 24 Dec waves reached Smoobu, e.g. P06 4 Jan £216 / £216 and P11 3 Jan £149 / £149.
- **Not verifiable:** 3090701 (52 open), SEG (36), EW13 (20) and EW19 (4) have no Smoobu column; P03 is priced through Channex.
- None of the likely causes (sync off, manual Smoobu override, DSO, push failure) applies, because there is no mismatch. Sources: `prices.csv`; `kpi_pack` `sync_issues`.

**M2. Floor and ceiling** (60-night window, 26 Dec-23 Feb; **the 180-night share is NOT CHECKED**)
- **P06: 12 of 28 open nights (42.9%) at the £200 minimum.** That is over the 20% threshold, so the floor is setting the price (C2).
- **P14: 60/60 at the £565 minimum** (special setup: numbers only).
- Every other listing: 0 nights at min and 0 at max (`kpi_pack` `bounds`; own count).
- Closest to the floor: **P20 26 Jan £194 vs £180 (1.08x)**, P11 11 Jan £142 vs £120 (1.18x), P04 9 Jan £117 vs £90 (1.30x).

**M3. Base vs market** (`data/snapshots/2026-12-24/market.csv`, carried; bedroom-matched; base unchanged on every listing)

| Listing | Base | P50 | P75 | vs P50 | vs P75 | Average open price 26 Dec-24 Jan | vs P50 |
|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 173 | 209 | +70.5% | +41.1% | EW13 £239.25 (4 nights) | +38.3% |
| P12 | 299 | 206 | 245 | +45.1% | +22.0% | £199.57 (21 nights) | -3.1% |
| P20 | 330 | 252 | 319 | +31.0% | +3.4% | £222.57 (14 nights) | **-11.7%** |
| P13 | 270 | 216 | 260 | +25.0% | +3.8% | £165.14 / £172.36 (22 nights) | **-23.5% / -20.2%** |
| SEG (3-bed) | 450 | 390 | 478 | +15.4% | -5.9% | £494.67 (6 nights, New Year) | - |
| P04 | 200 | 174 | 217 | +14.9% | -7.8% | £127.76 (21 nights) | **-26.6%** |
| P05 (4-bed) | 580 | 568 | 706 | +2.1% | -17.8% | £524.38 (13 nights, includes the £2,154 blocker) | - |
| P11 | 286 | 289 | 328 | -1.0% | -12.8% | **£158.55** (22 nights) | **-45.1%** |
| P06 | 357 | 422 | 530 | -15.4% | -32.6% | **£209.68** (22 nights) | **-50.3%** |

- `kpi_pack` `avg_open_price_next30` for comparison: P04 £127.94, P05 £540.08, P06 £209.05, P11 £157.38, P13 £164.62, P20 £224.69.
- Recommended base is unchanged except P20 (331 -> 335).
- P01-P03, P07-P10 and P14 have no market row: UNKNOWN.

**M4. Min stay** (`raw/prices_*.json`; policy 2-3 nights; 5 from 2+ months ahead, which reaches only 23 Feb in this file)
- **Unsellable as an arrival** (a run shorter than its min stay; t-gapfill-2012, none applied):
  - P11 25 Dec (min 2, £169) and 30-31 Jan (£213 / £175)
  - **EW13 28 Dec (min 2, £296)**
  - SEG 2 Jan (min 2, £513)
  - P20 7 Jan (£197) and 30 Jan (£234)
  - P05 11 Jan (£393), 27-28 Jan (£349 / £360) and 5 Feb (£418)
  - P12 27 Dec (£281, handback)
  - P06 26 Dec (£304) and 29-30 Jan (min 4 on 2 nights, £244 / £246), numbers only
- **Min 4 on open nights inside 2 months:**
  - **P04: 22 nights (1-22 Feb)**, against `listing_facts.P04`'s 3-night rule (a-reyhan-2012)
  - P20: 16
  - SEG: 14
  - P05: 13
  - **P06: 11 (new)**
  - P13: 9 on each twin
  - EW13: 4
  - P14: 26 (special setup)
- **23 Feb (60 days out):** min 3-4 on every listing against the policy's 5.
- **Min 1:**
  - P05 29 Dec £2,154 (+300% blocker, a-reyhan-0912)
  - EW13 3 Jan £204 (+20%)
  - EW19 30 Dec £327
- **SEG min-stay profile, unchanged:** weekday 3 / weekend 4 within 90 nights; 4 / 5 within 120; 5 / 6 within 240; 6 / 7 within 365.

**M5. Listing hygiene** (`raw/listing_data.json` vs `data/id_map.json`)
- 23 listings: all push on, none hidden.
- **P02 Vrbo `_ca1c…`:** push on, last push 24 Feb 2026 07:31:33Z (303 days 23 h at 07:00Z). Held at medium because P02 is blocked on purpose (t-p02-vrbo).
- **Vrbo copies push separately and inherit DSOs:**
  - P11 `_7fd3…` now carries Reyhan's P11 saves.
  - P12 `_386e…` carries the P12 saves.
  - P13 `_3d48…` was pushed in wave (a).
  - Are they live on Vrbo?
- **Duplicate coordinates:**
  - P13 3064856 / 3090701: one flat (policy).
  - EW13 / EW19: two flats (carried).
- **P03:** Channex (`confidence: check`).
- **`_unmatched`:** the three Marylebone Vrbo ids are absent from PriceLabs.
- **id_map `pricelabs_other` ids no longer in PriceLabs:** P01 `d1f3…`, P04 `_20df…`, P08 `10339b41…`, P09 `e36c…`, P10 `babe…`, P13 `_d0a5…` / `_125c…` (a-tidy).
- **P15-P19:** no PriceLabs listing (t-unmapped).
- **In PriceLabs but not in `id_map`:** SEG, EW13, EW19 (a-tidy).
- **1455 (the unsynced Barking Airbnb copy), day 56:** it has no PriceLabs listing, so PriceLabs cannot close 2-3 Jan (booked on 3562176) (t-p04-doublebook).
- **`kpi_pack` P12 check:** it still says "no PriceLabs prices pulled", but `prices.csv` has 60 P12 rows (a-tidy).

**M6. Min / base / max vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 07:42Z; the pack is out of date). Unchanged since 24 Dec.
- **Min:** differs only on P14 (565 vs 400, special setup).
- **Base differs on:** P01 253 / 230, P04 200 / 220, P05 580 / 455, P06 357 / 340, P09 176 / 160, P11 286 / 260, P12 299 / 270, P13 270 / 235 and P14 565 / 475.
- P20, SEG, EW13 and EW19 are not in the pack.

**M7. Overrides that pin prices or floors** (DSOs read live on SEG, EW13, P11, P12 and P06)
- All DSOs are percentages, with no fixed prices.
- **Pins:**
  - P05 29 Dec +300% min 1 (£2,154)
  - P20 26 Dec +100% min 1, behind the block (£576, "Blocked")
  - EW13 3 Jan +20% min 1
  - P06 27 Dec-3 Jan +15% (booked)
  - P14 and P06 floors (M2)
- **Long-running cuts still live:**
  - SEG 4 Jan-28 Feb -4%
  - EW13 8-28 Feb -3%
  - P11 8-14 Jan -5% and 15 Jan-28 Feb -2%
  - P12 10-20 Jan -5%

**M8. `listing_data` occupancy changes since 24 Dec, classified.** The price files show no status change on any listing in 26 Dec-22 Feb except P06.
- **Window roll** (each listing was refreshed on 24 Dec, so the window is now 24-30 Dec):
  - P12 29% -> 43% (28-30 Dec booked)
  - P11 57% -> 71%
  - SEG 86% -> 71% (29-30 Dec open)
  - EW13 14% -> 29%
  - EW19 100% -> 86% (30 Dec open)
  - next_30 / next_60 on P04, P13, P05, P20 and EW13
- **Calendar change:** P06 next_30 90% -> 27% and next_60 95% -> 50% (4-30 Jan opened).
- **Sales:** none seen by PriceLabs. The P04 15-18 Jan booking is not yet ingested (H4). The P05 29 Apr-8 May booking is outside the files.

**Tonight (25 Dec), per PriceLabs** (live reads 07:00Z; status as of each listing's last refresh on 24 Dec). Smoobu `reservations.csv` has no new 25 Dec booking.
- P12 £212, min 3
- P06 £233, min 2
- P11 £169, min 2 (cannot be booked)
- EW13 £205, min 3
- P14 £565, min 4

All are open and unsold.

```json
{"findings":[
{"ref":"P12","severity":"critical","finding":"Handback day 22, cut again by Reyhan 24 Dec: 24-25 Dec -12% -> -20% min 3 (14:57:30Z), new 2-9 Jan -10% (14:57:41Z); 25 Dec £232 -> £212 open unsold; open 6-9 Jan £807 -> £779 (a-p12-hold asked 0%, +£42); 51 open nights 26 Dec-23 Feb £10,481; copied to Vrbo copy; confirm or revert (continue and update policy.handbacks.P12, or close)","source":"get_user_logs; get_listing_date_overrides 2699998; get_listing_prices 25 Dec; raw/prices_2699998.json 24 vs 25 Dec"},
{"ref":"P06","severity":"critical","finding":"PriceLabs now prices 4-30 Jan: 27 nights changed from unavailable to open, £5,642 (24 Dec ghost list £7,738), 12 of 27 at the £200 min (7, 10-15, 17-21 Jan); reason 15 Jan: seasonality -28%, OBA -20%, Booking Recency (custom) -5%, min price applied; Smoobu = PriceLabs on all 28 open nights; 26 Dec 384 -> 304 one-night run unsellable; 29-30 Jan min 4 on 2 nights; Reyhan 24-25 Dec -10% -> -18% (14:58:54Z), tonight £320 -> £233; numbers only, decide a-p06-reopen-0912; confirm or revert the -18%","source":"raw/prices_3288517.json 24 vs 25 Dec; get_listing_prices reason 15 Jan; get_listing_date_overrides 3288517; get_user_logs; kpi_pack at_min_share 0.429"},
{"ref":"3588993","severity":"high","finding":"SEG NYE cut again (Reyhan 15:00:19/15:00:26Z): 29 Dec -5% -> -8% min 4, 30 Dec -5% -> -8% min 3; 31 Dec 0% and 1-2 Jan -8% unchanged; 29 Dec-2 Jan £2,821 -> £2,738 (-£83; about £141 under the ~£2,879 proposal, estimate); 30 Dec reason: demand +34%, OBA +9%, DSO -8% = £527, no recency line yet; Booking Recency still ON default; 2 Jan min 2 one-night £513 unsellable; arrival in 4 days; confirm or revert","source":"get_user_logs; get_listing_date_overrides 3588993; get_customizations 3588993; get_listing_prices reason 30 Dec"},
{"ref":"3593000","severity":"high","finding":"EW13 24-26 Dec -8% -> -12% min 3 (Reyhan 15:01:59Z, fourth save at min 3); tonight £205 open unsold at 15:02Z refresh; 26 Dec £215, 27 Dec £242, 28 Dec £296 still -2% min 2 one-night run unsellable; next_7 14% -> 29% = window roll (29-30 Dec booked), not a 24/25 Dec sale (inference); min 2 / min 1 proposal not applied; confirm or revert","source":"get_user_logs; get_listing_date_overrides 3593000; get_listing_prices 25 Dec; raw/prices_3593000.json"},
{"ref":"P11","severity":"high","finding":"New PriceLabs cuts by Reyhan: 3-7 Jan -8% min 2 (14:58:16Z) £768 -> £747 (-£21) while uncustomized rose; 24-25 Dec -2% min 2 (14:58:04Z), tonight £215 -> £169 on a one-night run before the 26 Dec check-in (unsellable); 30-31 Jan still min 3 (£213/£175); copied to Vrbo copy; against a-discount-cut; confirm or revert","source":"get_user_logs; get_listing_date_overrides 3064196; get_listing_prices 25 Dec; raw/prices_3064196.json"},
{"ref":"P04","severity":"high","finding":"New Airbnb booking 15-18 Jan (booked 24 Dec, confirmed in Smoobu) not in PriceLabs: 15/16/17 Jan still open at £126/£126/£123, last refresh 24 Dec 07:17:50Z, no push since; prices.csv shows them available True with Smoobu = PriceLabs (origin of 'available' UNKNOWN); check channel calendars are closed","source":"reservations.csv; get_listing_prices 3562176 14-18 Jan; raw/listing_data.json; prices.csv"},
{"ref":"Portfolio","severity":"high","finding":"Push waves: (a) 24 Dec 07:16:27-07:26:32Z + P20 08:10:52Z automatic, no save at any level, each listing 23h16m17s-23h16m59s after its 23 Dec push in the same order; (b) 14:58:03-15:05:51Z person, each push 17-27 s after Reyhan's last save (Vrbo copies 3m45s/7m35s); (c) P02 00:11:55Z (23h58m44s), P03 05:53:48Z (23h57m27s). Rule: all 19 under 24 h at 07:00Z; interval 18/19 (P11 30h47m29s, upper bound); 12 wave-(a) listings breach at 07:16-08:10Z unless repeated. Read test: our last 24 Dec call 07:03:26.9Z, wave 13m00s later, no call 07:03:27Z 24 Dec-06:53:50Z 25 Dec; 23 Dec gap 56m26s; never-read Vrbo copies pushed; no reads at the 22 Dec 18:38Z wave; 25 Dec reads 06:53:50-07:04:17Z with no push after 06:56Z = evidence against read-triggered pushes. 12 log entries from one IP address on one login (connector also user 209350)","source":"raw/listing_data.json 23/24/25 Dec; get_listing_data 07:04:17Z; get_user_logs listing/group/account; subagent transcripts (timestamps only)"},
{"ref":"EW13 P11 SEG P05 P04 P13 P20 P12 P06","severity":"high","finding":"None of yesterday's proposals applied: EW13 min 2 / 28 Dec min 1 not set (-12% instead); P11 30-31 Jan still min 3; SEG 31 Dec +5% / 1 Jan -3% not set (29-30 Dec cut to -8%); SEG recency still on; a-reyhan-2312 none reverted (P12, SEG, P06, EW13 deeper; P20 3-7 Jan still £1,056); a-reyhan-2112 EW13 Feb -3% live (8 Feb £213); a-reyhan-2012 not reverted (P05 4 Jan £401; P04 1-22 Feb min 4); a-discount-cut no cut removed; t-feb-compression-2312 not applied; t-p13-monthly25-0512 not visible in PriceLabs","source":"get_user_logs; get_listing_date_overrides; raw/prices_*.json"},
{"ref":"3588993 P13 P12 P05 P04","severity":"high","finding":"Unlogged engine moves 24 -> 25 Dec (open nights outside saved ranges): SEG -£275 on 33 nights (24 Jan-21 Feb -£4 to -£12 under unchanged -4% DSO; 22 Feb 329 -> 272; 31 Dec +£13); P13 3064856 -£101 / 3090701 -£45, twins now £27-£29 apart on 3-8 Jan (3 Jan 167 vs 195); P12 -£89; P06 26 Dec -£80 (OBA); P05 29 Dec blocker £2,116 -> £2,154; P04 +£31; lead-time jumps at 8 Jan / 23 Jan / 22 Feb (inference)","source":"raw/prices_*.json 2026-12-24 vs 2026-12-25"},
{"ref":"Portfolio","severity":"medium","finding":"Sync: 0 open nights over £2 on P12, P11, P13 3064856, P05, P14, P06 (28 incl. 4-30 Jan), P20, P04; unverifiable on 3090701 (52), SEG (36), EW13 (20), EW19 (4), P03","source":"prices.csv; kpi_pack sync_issues"},
{"ref":"P06 P14","severity":"medium","finding":"Floor share (60 nights): P06 12/28 = 42.9% at £200 min (>20%); P14 60/60 at £565 (special setup, numbers only); all others 0 at min and 0 at max; closest P20 26 Jan £194 vs £180 (1.08x)","source":"raw/prices_*.json; listings.csv; kpi_pack bounds"},
{"ref":"P11 P06 P04 P13 P20","severity":"medium","finding":"Average open price 26 Dec-24 Jan vs bedroom P50 (24 Dec market.csv, carried): P06 £209.68 vs £422 -50.3%, P11 £158.55 vs £289 -45.1%, P04 £127.76 vs £174 -26.6%, P13 £165.14 vs £216 -23.5%, P20 £222.57 vs £252 -11.7%; bases EW +70.5%, P12 +45.1%, P20 +31.0% vs P50","source":"raw/prices_*.json; data/snapshots/2026-12-24/market.csv; listings.csv"},
{"ref":"Portfolio","severity":"medium","finding":"Unsellable arrivals: P11 25 Dec £169, 30-31 Jan; EW13 28 Dec £296; SEG 2 Jan £513; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; P12 27 Dec; P06 26 Dec, 29-30 Jan. Min 4 inside 2 months: P04 22 (1-22 Feb vs 3-night rule), P20 16, SEG 14, P05 13, P06 11, P13 9 each, EW13 4; 23 Feb min 3-4 vs policy 5","source":"raw/prices_*.json"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 1455","severity":"medium","finding":"23 listings, all push on; P02 Vrbo last push 24 Feb 2026 (303 d 23 h; held medium, P02 blocked on purpose); Vrbo copies push separately and inherit DSOs (P11 and P12 copies carry Reyhan's 24 Dec saves); _unmatched Marylebone Vrbo ids and 7 id_map pricelabs_other ids absent from PriceLabs; SEG/EW13/EW19 not in id_map; P15-P19 no listing; 1455 day 56 no PriceLabs listing; kpi_pack P12 check fault","source":"raw/listing_data.json; data/id_map.json; kpi_pack"}
],
"gaps":["25 Dec (tonight) not in prices.csv; read live for P12, P06, P11, EW13, P14 only; status as of each listing's 24 Dec refresh","No market.csv for 25 Dec; 24 Dec file carried","180-night floor/ceiling NOT CHECKED (60-night files)","last_date_pushed keeps only the latest push; intervals are upper bounds; P11 may have been in wave (a) unseen","Read test ended 07:04:17Z, before the 24 Dec wave time (07:16Z); whether today's job repeats is UNSEEN; reads leave no log entries; get_user_logs has no Sync Now action","Trigger of the ~07:16Z / ~08:00Z job UNKNOWN (ask PriceLabs support)","No Smoobu column for 3090701, SEG, EW13, EW19","DSOs read live on SEG, EW13, P11, P12, P06 only; customizations on SEG only; P04, P05, P13, P20, EW19 not re-read (no log entry)","P04 15-18 Jan: booking time and channel-calendar closure NOT CHECKED (Smoobu GET); origin of prices.csv 'available' UNKNOWN","EW13 24/25 Dec sale status per Smoobu NOT CHECKED","P11 3-7 Jan previous DSO value (-5%) is an inference","Airbnb Monthly discount (t-p13-monthly25-0512) not visible in PriceLabs","Process: the group and account get_user_logs calls went out in one message (06:59:38/06:59:39Z), against the one-call rule"]}
```

Data gaps:
1. 25 Dec (tonight) is not in `prices.csv`. It was read live only for P12, P06, P11, EW13 and P14, and the status is as of each listing's 24 Dec refresh.
2. There is no `market.csv` for 25 Dec. The 24 Dec file was carried.
3. The 180-night floor/ceiling share is NOT CHECKED: the price files cover 60 nights only.
4. `last_date_pushed` keeps only the latest push, so every interval is an upper bound. P11 may have been in wave (a) without it showing.
5. The read test ended at 07:04:17Z, before the time the job ran on 24 Dec (07:16Z), so whether today's job repeats is UNSEEN. Reads leave no log entries, and `get_user_logs` has no Sync Now action.
6. What schedules the ~07:16Z / ~08:00Z job is UNKNOWN. Ask PriceLabs support.
7. There is no Smoobu column for 3090701, SEG, EW13 and EW19, so sync is unverifiable there.
8. DSOs were read live only on SEG, EW13, P11, P12 and P06, and customizations only on SEG. P04, P05, P13, P20 and EW19 were not re-read (there is no log entry on them).
9. P04 15-18 Jan: the booking time and whether the channel calendars are closed are NOT CHECKED (Smoobu GET). Which system the `available` column in `prices.csv` comes from is UNKNOWN.
10. Whether EW13 sold 24 or 25 Dec, per Smoobu, is NOT CHECKED.
11. The previous P11 3-7 Jan DSO value (-5%) is an inference.
12. The Airbnb Monthly discount (t-p13-monthly25-0512) is a Smoobu / Airbnb setting and cannot be seen in PriceLabs.
13. Process: the group and account `get_user_logs` calls went out in one message (06:59:38 / 06:59:39Z), against the one-call rule.
