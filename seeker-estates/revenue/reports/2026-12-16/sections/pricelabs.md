## PriceLabs audit (D = 2026-12-16)

**Sources**
- Snapshot `data/snapshots/2026-12-16/`: `raw/listing_data.json` (saved 06:54Z), 19 `raw/prices_*.json` (17 Dec-14 Feb), `prices.csv` (07:03Z), `listings.csv`, `reservations.csv`. Baseline: `data/snapshots/2026-12-15/` and `reports/2026-12-15/sections/pricelabs.md`.
- Market: `data/snapshots/2026-12-15/market.csv` (latest row per ref and bedroom count; most rows were pulled 15 Dec 07:04-07:07Z, the Scott Ellis 3 BR row on 22 Nov). There is no 16 Dec market.csv. `kpi_pack.json` `missing.market` = "empty", and `market_percentiles` is null on every ref.
- KPI pack `reports/2026-12-16/kpi_pack.json`:
  - `sync_issues` is empty on every ref.
  - `bounds` is present for P04, P05, P06, P11, P13, P14 and P20.
  - `gaps` is empty.
- **Live PriceLabs reads on 16 Dec:** all were read-only and returned status 200. I made one call per message, 21 calls in total, none in parallel:
  - `get_user_logs`: listing, then group, then account (15-16 Dec)
  - `get_listing_date_overrides`: P12, P20, P04, SEG, EW13, P11
  - `get_listing_prices` with `reason`, one date each:
    - P12: 17 Dec
    - P20: 3 Jan
    - P04: 4 Jan
    - SEG: 30 Dec and 31 Dec
    - EW13: 5 Jan and 28 Dec
  - `get_customizations` (`toggled_on` false): 3064856, 3090701, P12, P20, P04, EW13, P05, P14
- **Not called:** any write, sync, refresh or nudge tool.

### First questions answered

**(a) Who changed what since 15 Dec 06:00Z, and what caused the 07:45Z, 13:32Z and 18:59Z pushes**

- **Listing log: 36 entries, all by Reyhan (user 209350), in two batches:**
  - 15 Dec 13:27:02-13:27:44Z: P12 only, 4 saves, each copied to the Vrbo copy.
  - 15 Dec 23:49:09-23:54:51Z: 8 listings, 19 saves; the P11 and P13 saves were copied to their Vrbo listings, the P13 saves also to 3090701, and two of the P12 saves to its Vrbo copy.
- **Group log: 0 entries. Account log: 0 entries.** No Sync Now was logged.
- **No base, min or max change.** `listing_data.json` base, min and max are identical to 15 Dec on all 23 listings.
- **No profile or customization change** on the 8 listings read (see (e)). Customizations do not appear in the logs.
- **IP addresses: the saves came from three different IP addresses on the same login.**
  - The 13:27Z batch came from one address.
  - The 23:49-23:55Z batch came from two other addresses, interleaved within seconds. For example, the P13 3-7 Jan save came from one at 23:53:14 and the P13 10-14 Jan save from the other at 23:53:18. The same pattern was seen on 14 Dec.

| Save (Z, 15 Dec) | Listing | DSO saved (live list confirms) | Was (15 Dec live list) |
|---|---|---|---|
| 13:27:02 / :29 | P12 2699998 (+Vrbo `_386e…`) | 24 Dec **+10% min 3**; 25 Dec **+10% min 3** | 25 Dec +9% (0912) |
| 13:27:36 | P12 | 21-23 Dec **+5% min 3** | not in my sources |
| 13:27:44 | P12 | 26-27 Dec **+5% min 2** | 27 Dec +5% (since 3 Dec) |
| 23:49:09 | EW19 3593001 | 15-17 Dec **-2% min 3** | 14-17 Dec -4% |
| 23:50:58 | P20 3547481 | 15-17 Dec **min 2, no price** | 14-16 Dec -5% min 3 |
| 23:51:13 | P20 | 5-7 Jan **min 2, no price** | 3-7 Jan -6% min 3 |
| 23:51:26 | P20 | 28-30 Jan **min 2, no price** | -5% min 3 (9 Dec series) |
| 23:51:48 | P04 3562176 | 20-23 Dec **-2% min 2** | 20-21 Dec -5% min 3; 22-23 Dec +2% min 2 |
| 23:52:32 | P11 3064196 (+Vrbo) | 15-18 Dec **-2% min 2** | 14-16 Dec -4% min 3 |
| 23:52:40 | P11 | 23-25 Dec **+2% min 2** | 25 Dec +9% (0912) |
| 23:52:54 / :59 | P11 | 3-7 Jan **-3% min 2**; 10-14 Jan **-2% min 2** | -6% min 3 |
| 23:53:14 / :18 | P13 3064856 (+3090701 and Vrbo `_3d48…` from parent) | 3-7 Jan **-2% min 2**; 10-14 Jan **-2% min 2** | -6% min 3 |
| 23:53:47 | P12 (+Vrbo) | 16-19 Dec **min 2, no price** | 15-17 Dec -5% min 3 |
| 23:53:56 / 23:54:02 | P12 (+Vrbo) | 10-14 Jan and 17-21 Jan **min 2, no price** | -5% (9 Sep series) |
| 23:54:36 | P06 3288517 | 16 Dec **+10% min 1** | 14-16 Dec min 2 |
| 23:54:45 | P06 | 24 Dec **+5% min 3** | +10% min 3 |
| 23:54:51 | P06 | 25-26 Dec **+10% min 2** | 25 Dec +15% min 2 |

- **The 23:50-23:55Z "night wave" was triggered by these saves.** It was not the scheduled nightly push. Each listing was pushed 17-77 s after its last save:

| Listing | Last save | Push |
|---|---|---|
| EW19 | 23:49:09 | 23:50:12 |
| P20 | 23:51:26 | 23:52:12 |
| P04 | 23:51:48 | 23:52:11 |
| P11 | 23:52:59 | 23:54:04 (Vrbo 00:22:53Z) |
| P13 x2 | 23:53:18 | 23:54:11 / :12 (Vrbo 00:23:24Z) |
| P12 | 23:54:02 | 23:54:19 |
| P06 | 23:54:51 | 23:55:09 |

  P05, SEG and EW13 had no save, so they were not pushed. **For the fourth night running, no listing that was edited in the daytime received a push that was not triggered by a save.**
- **P12 Vrbo push at 13:32:50Z** came about 5 min after Reyhan's 13:27Z P12 saves, which were copied to the Vrbo copy. The parent's matching push was overwritten by its 23:54:19Z push.
  - **The Vrbo copy was not pushed after the 23:53-23:54Z saves.** It was refreshed at 00:09:47Z on 16 Dec but its last push is still 13:32:50Z.
  - Whether the Vrbo copy still carries the -5% / min 3 on 16-19 Dec and 10-21 Jan is NOT CHECKED (Vrbo prices not read).
- **P05, SEG and EW13 refresh/push at 15 Dec 07:45:16Z and 07:46:37Z (refreshed 07:45:15Z and 07:46:36Z): no log entry of any type. Cause: UNKNOWN.**
  - It came 4-6 min after yesterday's run wrote its last file (07:41Z).
  - Yesterday's read-only `reason` calls covered P05, SEG and EW13, but also P11, P20 and P12. No link is established.
- **P03 Bayswater (Channex) push at 15 Dec 18:59:55Z (refreshed 18:59:52Z): no log entry. Cause: UNKNOWN.** This is the third day running (13 Dec 15:52:04Z, 14 Dec 16:50:54Z).

**(b) t-pl-push-1811, day 29** (`raw/listing_data.json` 15 vs 16 Dec; ages at 07:00Z 16 Dec; push-to-push gaps are upper bounds because an intermediate push would be overwritten)

| Listing | Push 16 Dec (or last) | Push-to-push | Age at 07:00Z |
|---|---|---|---|
| P02 2999946 | 00:11:37Z | **23 h 58 m 40 s** | 6 h 48 m |
| P14 3267077 | 05:12:32Z | **23 h 44 m 08 s** | 1 h 47 m |
| P07 3288427 | 05:25:39Z | 24 h 00 m 53 s | 1 h 34 m |
| P10 3318177 | 05:25:50Z | 24 h 00 m 44 s | 1 h 34 m |
| P01 3320302 | 05:25:56Z | 24 h 00 m 50 s | 1 h 34 m |
| P09 3318172 | 05:26:30Z | 24 h 00 m 49 s | 1 h 33 m |
| P08 3318167 | 05:40:56Z | **24 h 32 m 27 s** | 1 h 19 m |
| P12 / P11 / 3064856 / 3090701 / P06 / P20 / P04 / EW19 | 15 Dec 23:50:12-23:55:09Z (save-triggered) | 29 h 03 m 13 s (EW19) to 29 h 14 m 11 s (P12) | 7 h 05 m-7 h 10 m |
| P05 | 15 Dec 07:45:16Z | 13 h 04 m 34 s | **23 h 14 m 44 s** |
| SEG / EW13 | 15 Dec 07:46:37Z | 13 h 00 m 33 s / 13 h 00 m 04 s | **23 h 13 m 23 s** |
| P03 (Channex) | 15 Dec 18:59:55Z | 26 h 09 m 01 s | 12 h 00 m |

**Verdicts, 18 Smoobu listings:**
- **Strict rule (b)** (pushed this morning by 07:00Z **and** gap under 24 h): **FAIL, eighth night running.**
  - **2/18 pass: P02 and P14.**
  - P07, P10, P01 and P09 missed the 24 h gap by 44-53 s, and P08 by 32 m 27 s.
  - All 7 morning pushes were blocked or pinned units. **Count stays 0 of 3.**
- **Redefinition as written** (last push by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu):
  - **Reading "gap" as age at 07:00Z: PASS 18/18.** The oldest is P05 at 23 h 14 m 44 s. **P05, SEG and EW13 cross 24 h at 07:45-07:47Z today**, so a check after then fails all three.
  - **Reading "gap" as push-to-push: FAIL 9/18.**
    - Pass: P02, P14, P07, P10, P01, P09, P05, SEG, EW13.
    - Fail: P08 (24 h 32 m 27 s) and the 8 save-triggered listings (29 h 03-14 m).
  - PriceLabs = Smoobu: 0 open nights more than £2 apart on the 14 listings with a Smoobu column (`prices.csv`). It is **not verifiable for 3090701, SEG, EW13 and EW19** (no Smoobu column); the Dispatcher's byte check is separate.
- **With "refreshed since 00:00Z": FAIL 7/18** (P02, P14, P07, P10, P01, P09, P08; 7/19 including P03). The 8 listings refreshed at 23:50-23:55Z miss it by 5-10 minutes.
- **Measured price effect:** the 23:5xZ refreshes did step 30 Dec and 14 Jan on 8 listings. **P05, SEG and EW13 stepped 30 Dec and 14 Jan in their 07:45Z refresh.** Nothing is pending today except 31 Dec and 15 Jan (see (d)), and those step only if the listings are refreshed.

**(c) Every change since 15 Dec 06:00Z, with factors** (`reason`; open-night sums are 15 vs 16 Dec `prices.csv`)

- **P12 17-19 Dec 213 / 231 / 235 -> 262 / 274 / 285 (+£142): Reyhan removed the -5% DSO (23:53:47Z), and the occupancy factor rose.**
  - 17 Dec now: Seasonality -10% (£268), Demand (Moderately Conservative) -2% (£262), **Occupancy +0%**, no price DSO, min "2 (Listing Override)".
  - Yesterday's P12 0-15-day reading was **Occupancy -15%** (27 Dec). The new Booking.com stay on 20-28 Dec filled the band.
  - Check: 213 / 0.95 / 0.85 = £264, against £262 actual.
  - **The -5% of a-reyhan-1412 is removed. Min 3 -> 2 is a DSO, not the lead-time rule.** 17-19 Dec is a 3-night gap at min 2.
- **P12 10-21 Jan: the -5% DSO was removed on 10-14 and 17-21 Jan (min 2).** Open 12 nights **£2,446 -> £2,510 (+£64)**.
  - 14 and 17-21 Jan rose 5-6%.
  - 10-13 Jan were flat (211 -> 210 … 213 -> 213): the engine cut about 5% in the same refresh.
  - 6-9 Jan fell 5-6% under an unchanged -5% DSO (**£860 -> £812, -£48**).
  - January factors were not read.
- **P12 21-27 Dec +5% / +10% premiums (13:27Z)** are now on booked nights (new Booking.com stay 20-28 Dec). Whether they were saved before or after that booking: NOT CHECKED (`reservations.csv` `booked_on` has the date only).
- **P20 3-7 Jan 196 / 207 / 204 / 199 / 194 -> 225 / 235 / 250 / 241 / 238 (£1,000 -> £1,189, +£189).**
  - **3-4 Jan (DSO -6% still live): engine.**
    - 3 Jan now: Seasonality -19% (£267), Demand -10% (£239), **Occupancy +0%** (was -15% on 15 Dec), DSO -6% = **£225**.
    - The new Airbnb stay on 8-16 Jan lifted next-30 occupancy to 67% (Aggressive 16-30-day band: 0% at 50-70%).
  - **5-7 Jan: Reyhan removed the -6% (23:51:13Z, min 2)** on top of the same occupancy move.
  - **Reyhan's -6% is removed on 5-7 Jan only. It is still live on 3-4 and 10-14 Jan** (10-14 Jan are now booked).
- **P20 other changes:**
  - 16-17 Dec: -5% removed, min 2. 17 Dec still fell 306 -> 286 (-7%): engine, 0-15-day band (not read).
  - 28-30 Jan: -5% removed, min 2 (£663 -> £696).
  - 26 Dec +100% min 1 still live (£516).
- **P04 4-13 Jan -5% / -6% on every open night (£1,409 -> £1,334, -£75): engine. DSOs are unchanged** (-6% saved 13 Dec on 4-7 and 10-14 Jan; -5% on 8-9 Jan saved 9 Dec).
  - 4 Jan now: Seasonality -7% (£186), Demand (Conservative) -8% (£171), **Occupancy -15%** (£146), DSO -6% = **£137**.
  - The pre-DSO price fell from about £154 to £146 (-5.6%), which matches a band step from -10% to -15% (estimate; the 15 Dec factor was not read).
  - P04's last booking was made on 30 Nov, but no Booking Recency line appears in the breakdown.
- **P04 20-23 Dec: Reyhan saved -2% min 2 on all 4 nights** (20-21 Dec was -5% min 3; 22-23 Dec was +2% min 2).
  - Prices 166 / 166 / 177 / 179 -> 171 / 173 / 172 / 173 (+£1).
  - **Min 2 conflicts with policy** (`listing_facts.P04.min_stay_rule`, "never under 3"), see H3.
- **Scott Ellis (SEG): no DSO change.**
  - DSOs are unchanged: 29-30 Dec +5% min 4 and 31 Dec +25% min 3 (14 Dec saves); 17-18 Dec min 3 and 19 Dec +2% min 2 (2 Dec).
  - All moves came from the unexplained 07:46Z refresh.
  - **30 Dec 734 -> 633 (-14%):** Seasonality -7% (£419), Demand +50% (£629), **Occupancy -4%** (£602; was +10% in the 16-30-day band), DSO +5% = **£633**. It is a band step: 629 x 0.96 x 1.05 = £634.
  - **29 Dec 701 -> 654 (-7%)** and **17-20 Dec -6% / -7%** (411 / 426 / 481 / 418 -> 382 / 402 / 452 / 387, **-£113**): engine. These fit the 0-15-day band moving from +1% (29 Dec read on 15 Dec) to -4% (30 Dec read today), about -5% (estimate).
  - 29-31 Dec open **£2,309 -> £2,152 (-£157)**.
  - `user_price` 734 vs `price` 633 on 30 Dec; 874 vs 865 on 31 Dec.
- **EW13 (no DSO change; the 07:46Z refresh):**
  - **5 Jan 174 -> 165:** Seasonality -26% (£219), Demand -2% (£215), **Occupancy -20%** (£172; it was -15% on 10 Jan yesterday), DSO -4% (£165.1) -> **"Your Min Price is being applied", £165**.
  - **3-14 Jan: 11 of 12 open nights are now at £165** (8 Jan £167). **£2,050 -> £1,982 (-£68).**
  - **28 Dec 261 -> 280 (+7%):** Seasonality -17%, **Demand +44%** (£350), Occupancy -20%, no price DSO, min "6 (Listing Override)". This is demand-driven; the 15 Dec factors were not read, so the split is NOT CHECKED.
  - 16 Dec fixed £400 min 1 (a-reyhan-1312) is still live tonight.
- **P11:**
  - **Reyhan softened the January -6% to -3% (3-7 Jan) and -2% (10-14 Jan), min 2.**
  - Prices still fell: 3-14 Jan **£1,883 -> £1,831 (-£52)**. The engine cut more than the DSO gave back: 8 Jan fell 170 -> 161 under an unchanged -5%.
  - 23-25 Dec +2% min 2 replaces 25 Dec +9% (0912); 23 Dec 220 -> 233.
  - 15-18 Dec -2% min 2 replaces -4% min 3.
  - P11 0-15 and 16-30-day factors were not read today.
- **P13 twins: Reyhan changed -6% to -2% min 2 on 3-7 and 10-14 Jan** (copied to 3090701 and the Vrbo copy).
  - Prices rose only 2-4%: 3064856 **£1,960 -> £2,012 (+£52)**; 3090701 **£1,998 -> £2,024 (+£26)**. The engine offset the rest (not read).
  - 30 Dec moves (+23% / +32%) are on blocked or booked nights.
- **P06:** 16 Dec +10% min 1 (new, tonight); 24 Dec +10% -> +5% min 3; 25 Dec +15% -> +10%; 26 Dec +10% min 2 (new). The 3 open nights 24-26 Dec went **£1,211 -> £1,165 (-£46)**.
- **EW19:** 15-17 Dec -4% -> -2% min 3. 31 Dec 347 -> 329 (-5%; not read); 14 Jan 173 -> **165 (floor)**.
- **P05:** no log entry. Open nights **£13,960 -> £13,886 (-£74)**. The +300% min 1 gap-blockers are still priced on 21 Dec (£1,988) and 29 Dec (£2,427).
- **The min 3 -> 2 steps on 3-21 Jan are Reyhan's DSO edits, not the lead-time rule.** Every one matches a 23:5xZ save with `min_stay` 2:
  - P11 3-7 and 10-14 Jan
  - P13 (both twins) 3-7 and 10-14 Jan
  - P12 10-14 and 17-21 Jan
  - P20 5-7 and 28-30 Jan
  - Also P12 16-19 Dec, P20 16-17 Dec, P11 16-18 and 23-25 Dec, P04 20-23 Dec

  **Only the 13 Feb steps** (P12 4 -> 3, P03 4 -> 3, P06 5 -> 4) are the 60-day edge of the lead-time rule.

*Reyhan's open items (live DSO lists, 16 Dec):*
- **a-reyhan-1412:**
  - **Removed:** P12 15-17 Dec -5% (now 16-19 Dec min 2 only); P20 14-16 Dec -5% (now 16-17 Dec min 2 only); P20 5-7 Jan -6%.
  - **Softened:** P11 -4% -> -2% (15-18 Dec); EW19 -4% -> -2% (15-17 Dec); P04 20-21 Dec -5% -> -2%; P11 January -6% -> -3% / -2%; P13 January -6% -> -2%.
  - **Still live:**
    - P20 3-4 Jan and 10-14 Jan -6% (10-14 Jan now booked)
    - P04 4-7 and 10-14 Jan -6%
    - EW13 3-7 and 10-14 Jan -4%
    - EW13 17-23 Dec -2% min 3
    - SEG 29-30 Dec +5% min 4 and 31 Dec +25% min 3
    - P05 4-7 Jan and 12-31 Jan -5% (no P05 log entry; not re-read today)
- **a-reyhan-1312:**
  - **P04 22-23 Dec is now -2% min 2** (was +2% min 2; the min 2 conflict persists).
  - P20 14-16 Dec replaced (above).
  - **EW13 16 Dec fixed £400 min 1 is still live.**
- **a-reyhan-0912:**
  - Still live: P05 21 / 29 Dec +300% min 1; P20 26 Dec +100% min 1; EW13 25 Dec +10%.
  - Changed: P12 25 Dec +9% -> +10% min 3 (now booked); P11 25 Dec +9% -> +2% min 2.
  - EW19 3-31 Jan -2%: not re-read (no log entry).
- **Booking Recency on the P13 twins: still ON, "default", on both 3064856 and 3090701** (5% after 15 booking-free days, up to 15% at 45 days). The last P13 booking was made on 13 Dec, so the factor returns about 28 Dec (estimate). **t-p13-recency-0512 is still not actioned.**

**(d) Forecast for tomorrow** (estimates; each applies only if the listing is refreshed on 16 Dec. P05, SEG and EW13 have no nightly push, see C1.)
- **31 Dec enters the 0-15-day band.** It is open only on:
  - **SEG £865 -> about £755 (-£110, -12.7%).** Read today: 31 Dec Occupancy **+10%** (16-30-day band), Demand +50%, DSO +25%. Calculation: 629 x 0.96 x 1.25, using the 30 Dec 0-15-day value of -4%.
  - **EW19 £329 (min 4) -> about £336.** This is scaled from today's measured 30 Dec step (318 -> 325, +2.2%); the factor was not read.
  - P14 £565 (pinned).
- **15 Jan enters the 16-30-day band** (scaled from today's measured 14 Jan step on the same listing, net of DSO changes):

| Listing | Today | About | Basis |
|---|---|---|---|
| P12 | £211 | £211 | 14 Jan +5.4% = DSO removal only; 15 Jan keeps -5% |
| P11 | £179 | £167 | 14 Jan net band step about -6.5% |
| 3064856 | £178 | £167 | about -6.3% |
| 3090701 | £168 | £168 | about 0% |
| P04 | £143 | £143 | 14 Jan unchanged |
| EW13 | £184 | about £171 | 8 Jan step -7% (14 Jan was capped at the floor) |
| EW19 | £185 | about £172 | 14 Jan was capped at the floor |
| P14 | £565 | £565 | pinned |

  P20, SEG and P05 are booked on 15 Jan.
- **Yesterday's forecast vs actual:**
  - **SEG 30 Dec: about £674 forecast, actual £633.** The 0-15-day band fell to -4%; yesterday's forecast assumed +1%.
  - 14 Jan:

| Listing | Forecast | Actual | Note |
|---|---|---|---|
| P12 | £213 | £213 | |
| EW13 | £166 | £165 | |
| EW19 | £165 | £165 | |
| P11 | £162 | £157 | |
| 3064856 | £164 | £169 | DSO softened |
| 3090701 | £167 | £170 | DSO softened |
| P04 | £147 | £140 | |
| P20 | | booked | |

**(e) Profiles, P13, P05, P12, P14** (numbers only)
- **No profile or customization change on the 6 listings also read on 15 Dec** (3064856, 3090701, P05, P14, plus P12 and P20 per the logs).
  - 3064856 is Aggressive (same table: 0-15 days -30% to 0%; 16-30 days -20% to +10%; 31-60 days -15% to +20%).
  - 3090701 is Market Driven.
  - Both have Booking Recency on (default) and last-minute "No discount within 14 days".
- **First reads today** (whether these changed is NOT CHECKED, but no log entry):
  - **P12: Custom.**
    - 0-15 days: -15% to 0% (0% at 60%+)
    - 16-30 days: -10% to +10%
    - 31-60 days: -5% to +15%
    - Recency on (default); last-minute 0 within 15 days
  - **P20: Aggressive.** Recency on; last-minute 0.
  - **P04: Aggressive.** Recency on; **last-minute -5% within 15 days (gradual)**.
  - **EW13: Aggressive.** Recency on; last-minute 0.
- **P05 3166592: Aggressive**, unchanged. Recency on (default); **last-minute -1% within 15 days (gradual)**.
  - Base **£580 vs recommended £536: +8.2%** (unchanged).
  - Last P05 booking was made on 8 Dec, so recency starts about 23 Dec (estimate).
- **P13: base £270 on both twins and the Vrbo copy vs recommended £250: +8.0%** (unchanged).
- **P12: base £299 vs recommended £288: +3.8%.** The recommendation fell from £299 on 15 Dec (-3.7%). The Vrbo copy's recommendation is £289.
- **P14 3267077:**
  - Base 565 = min 565, max 2000, recommended 523: **+8.0%**.
  - Toggles unchanged: occupancy off, booking factor off, seasonality off, demand off; **last-minute -25% within 30 days (gradual)**.
  - **60/60 open nights are at the £565 floor = £33,900.** Occupancy is 0/0/0%.
- Other bases vs recommended:

| Listing | Base | Recommended |
|---|---|---|
| P20 | 330 | 328 |
| P04 | 200 | 201 |
| SEG | 450 | 446 |
| P11 | 286 | 278 |
| EW13 / EW19 | 295 | "Unavailable" |

---

### CRITICAL

**C1. t-pl-push-1811, day 29: strict rule (b) FAILED for the eighth night running, 2/18 (P02, P14).**
- **The 23:50-23:55Z wave was triggered by saves.** Every listing in it was pushed 17-77 s after Reyhan's save on that listing. No listing edited in the daytime has received a scheduled nightly push for four nights.
- **P05, SEG and EW13 were last pushed at 07:45-07:46Z on 15 Dec.** That refresh has no log entry; cause UNKNOWN.
  - They had not been pushed again by 06:54Z today and cross 24 h at 07:45-07:47Z.
  - **SEG 31 Dec (about -£110) and EW13 15 Jan will not step until they are refreshed.**
- P07, P10, P01 and P09 missed 24 h by 44-53 s; P08 by 32 m 27 s.
- Redefinition: **18/18 by age** (oldest P05 at 23 h 14 m 44 s); **9/18 push-to-push**; **refresh clause 7/18** (the 8 save-triggered listings miss 00:00Z by 5-10 min).
- **P03 Channex push at 18:59:55Z: no log entry for the third day.**
- Source: `data/snapshots/2026-12-16/raw/listing_data.json` (`last_date_pushed`, `last_refreshed_at`); `get_user_logs` listing, group and account.
- **Check:** PriceLabs support (why daytime-touched listings drop out of the nightly push, and what triggered the 07:45Z P05 / SEG / EW13 refresh and the P03 Channex pushes). Corentin: adopt the redefinition plus "refreshed since 00:00Z" or not.

**C2. P12 Mile End is still on sale after the handback and was edited twice on 15 Dec** (`policy.json` `handbacks.P12`: last night 13 Dec, "blocked 14 Dec 2026 to 21 Oct 2027"; day 14).
- **A new Booking.com stay on 20-28 Dec was taken** (`reservations.csv`, booked 15 Dec, room £1,498.33).
- `prices.csv`: **43 open nights on 17 Dec-14 Feb, £9,105**, with Smoobu equal to PriceLabs on every one.
- **Reyhan's saves:**
  - 13:27Z: 21-27 Dec +5% / +10%
  - 23:53-23:54Z: removed -5% and set min 2 on 16-19 Dec, 10-14 Jan and 17-21 Jan
  - 17-19 Dec is now a 3-night gap at **£262 / £274 / £285, min 2**
- **Check:** Corentin's decision on a-p12-handback-0412. Smoobu > Calendar > 2699998 "Blocked channel"; Vrbo `_386e…` (last push 13:32:50Z, not pushed after the 23:5xZ saves).

### HIGH

**H1. Reyhan's 15 Dec edits: 36 log entries in two batches (13:27Z and 23:49-23:55Z) from three different IP addresses on one login. This time most edits cut PriceLabs discounts, in line with Corentin's direction. Confirm or revert as a batch.**
- **Discounts removed:**
  - P12 16-19 Dec, 10-14 Jan and 17-21 Jan (-5%)
  - P20 16-17 Dec, 5-7 Jan and 28-30 Jan (-5% / -6%)
- **Discounts softened:**
  - P11 Jan -6% -> -3% / -2%
  - P13 Jan -6% -> -2%
  - EW19 -4% -> -2%
  - P04 20-21 Dec -5% -> -2%
- **Against that:**
  - P04 22-23 Dec +2% -> -2%
  - P06 24 Dec +10% -> +5% and 25 Dec +15% -> +10%
  - P11 25 Dec +9% -> +2%
  - **P06 16 Dec +10% min 1**
- **Most saves also set min 2** (see M3).
- Effect on open nights vs 15 Dec:

| Listing | Change |
|---|---|
| P12 | +£119 (17-19 Dec +£142) |
| P20 | +£161 (3-7 Jan +£189) |
| 3064856 | -£1 |
| 3090701 | -£45 |
| P11 | -£36 |
| P06 | -£46 |
| EW19 | -£86 |

- **Still live from a-reyhan-1412:** -6% on P20 3-4 Jan and P04 4-7 / 10-14 Jan; -4% on EW13 3-7 / 10-14 Jan; P05 -5% on 4-7 / 12-31 Jan.
- Question for Corentin: who else uses Reyhan's login (three different IP addresses in one day)?
- Source: `get_user_logs` listing (15 Dec); live `get_listing_date_overrides` (P12, P20, P04, P11, SEG, EW13).

**H2. EW13 floor is now setting the January price: 11/52 open nights (21.2%) at the £165 min (above the 20% line).**
- The nights are 3-7, 9-14 Jan (2 yesterday). EW19 is at 6/52 (11.5%).
- EW13 5 Jan: Occupancy -20% (16-30-day band bottom step, Aggressive) plus DSO -4% gives £165.1, so the floor applies. **The -4% DSO adds nothing on those nights.**
- P04 4-13 Jan fell another 5-6% (Occupancy -15%, DSO -6%, -£75).
- **Check:** Customizations > Occupancy Based Adjustment (Aggressive) on EW13 / P04; the January DSOs (a-reyhan-1412); EW13 / EW19 min £165.

**H3. Policy conflicts still live:**
- **P04 20-23 Dec -2% min 2** (now all 4 nights, 171 / 173 / 172 / 173), against `listing_facts.P04.min_stay_rule` ("never under 3").
- **EW13 16 Dec fixed £400 min 1** (tonight).
- **P06 16 Dec +10% min 1** (tonight; 16 Dec is outside the price file, so its open status is NOT CHECKED).
- Source: `get_listing_date_overrides` 3562176 and 3593000; `get_user_logs` (P06).

**H4. Booking Recency is still on, "default", on both P13 twins.** It returns about 28 Dec (estimate). 3064856 is still Aggressive and 3090701 Market Driven.
- **Check:** Customizations > Booking Recency Factor on 3064856 and 3090701 (t-p13-recency-0512).

**H5. Scott Ellis New Year: 30 Dec fell 734 -> 633 (-14%) from the band step (Occupancy +10% -> -4%), not from any DSO.**
- 29-31 Dec open: **£2,309 -> £2,152**.
- **31 Dec £865 will fall to about £755 at the next refresh** (estimate).
- The +5% / +25% DSOs are unchanged since 14 Dec.
- **Check:** SEG DSOs 29-31 Dec against the comps proposal; Occupancy Based Adjustment on 3588993 (profile not read).

### MEDIUM

**M1. Sync:** no open night where PriceLabs ≠ Smoobu by more than £2 (`prices.csv`; `kpi_pack.json` `sync_issues` empty). Not verifiable for 3090701, SEG, EW13 and EW19 (no Smoobu column).

**M2. Floor and ceiling** (60-night files; the 180-night share is NOT CHECKED)
- P14 **60/60 at min** (100%)
- **EW13 11/52 (21.2%)**
- EW19 6/52 (11.5%)
- 0 at min on all others
- 0% at max everywhere (`kpi_pack.json` `bounds` agrees for P04, P05, P06, P11, P13, P14 and P20)

**M3. Min stay** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Min 1:**
  - P05 21 Dec (£1,988) and 29 Dec (£2,427) (+300% gap-blockers)
  - P20 26 Dec (£516)
  - EW13 16 Dec (£400)
  - P06 16 Dec (+10%)
- **Short open runs:**
  - P12 17-19 Dec 262 / 274 / 285 (min 2)
  - P11 17-18 Dec 200 / 233 (min 2) and 23-25 Dec 233 / 225 / 233 (min 2)
  - P06 24-26 Dec 366 / 389 / 410 (min 3 / 2 / 2)
  - P20 17-18 Dec 286 / 313 (min 2)
- **Min 4+ within 60 days:**

| Listing | Nights |
|---|---|
| P14 | 27 |
| EW19 | 16 |
| P04 | 14 |
| EW13 | 13 (incl. 28 Dec min 6) |
| SEG | 12 |
| P20 | 8 |
| P13 | 6 each |
| P05 | 5 |

- Min-stay DSOs: P12 28 Dec-1 Jan min 5 (booked), P04 27 Dec min 7.
- `kpi_pack.json` `gaps`: empty.

**M4. Listing hygiene** (`listing_data.json` vs `data/id_map.json`, unchanged since 22 Oct)
- 23 PriceLabs listings, all push on.
- **P12 Vrbo `_386e…`: last push 15 Dec 13:32:50Z, refreshed 16 Dec 00:09:47Z, not pushed after the 23:5xZ parent edits.**
- P11 Vrbo 00:22:53Z and P13 Vrbo 00:23:24Z: pushed.
- **P02 Vrbo `_ca1c…`:** last push 24 Feb 2026, recommended base "Unavailable".
- EW13 / EW19 recommended base is "Unavailable".
- Not in PriceLabs:
  - P01 Channex `d1f3…`
  - P04 Vrbo `_20df…`
  - P08 / P09 / P10 Channex
  - P13 Vrbo `_d0a5…` / `_125c…`
  - three `_unmatched`
- Not in id_map: SEG 3588993, EW13 3593000, EW19 3593001.
- P03 is priced via Channex. P15-P19 have no PriceLabs listing.

**M5. Base vs market** (`data/snapshots/2026-12-15/market.csv`, latest rows, bedroom-matched; vs P50 / vs P75)

| Listing | Base | P50 / P75 | vs P50 | vs P75 |
|---|---|---|---|---|
| EW13 / EW19 (1 BR; EW19 uses the EW13 row) | 295 | 174 / 212 | **+69.5%** | +39.2% |
| P12 | 299 | 204 / 246 | +46.6% | +21.5% |
| P20 | 330 | 253 / 318 | +30.4% | +3.8% |
| P13 | 270 | 219 / 263 | +23.3% | +2.7% |
| P04 | 200 | 172 / 213 | +16.3% | -6.1% |
| SEG (3 BR row from 22 Nov) | 450 | 389 / 477 | +15.7% | -5.7% |
| P05 | 580 | 572 / 696 | +1.4% | -16.7% |
| P11 | 286 | 297 / 329 | -3.7% | -13.1% |
| P01 | 253 | 264 / 323 | -4.2% | -21.7% |
| P06 | 357 | 420 / 528 | -15.0% | -32.4% |
| P03 | 323 | 465 / 538 | -30.5% | -40.0% |
| P14 | | | UNKNOWN (no row) | |

**M6. PriceLabs min/max vs info pack:** no base, min or max change since 15 Dec, so the earlier comparison stands. P05 base is 580 vs pack 455; P14 min is 565 vs pack 400. The pack is probably out of date.

Data gaps:
1. Cause of the P05 / SEG / EW13 refresh at 15 Dec 07:45-07:46Z and of the P03 Channex pushes (13 Dec 15:52Z, 14 Dec 16:50Z, 15 Dec 18:59Z): UNKNOWN (no log entry of any type).
2. Push-to-push gaps are upper bounds. Example: the P12 Smoobu push after the 13:27Z saves was overwritten at 23:54Z.
3. Factors not read:
   - P11, P13 (January), P12 (January), EW19 31 Dec, SEG 17-20 Dec
   - The 15 Dec factors for P04 4 Jan and EW13 28 Dec, so the band-step splits are estimates.
4. Profiles of P11, SEG and EW19 not read. P12, P20, P04 and EW13 were read for the first time today, so change vs earlier is NOT CHECKED beyond the logs.
5. P05 and EW19 DSO lists not re-read (no log entries); P06 DSOs are taken from the log only.
6. Sync not verifiable for 3090701, SEG, EW13 and EW19 (no Smoobu column). P12 Vrbo current prices: NOT CHECKED.
7. Whether Reyhan's 13:27Z P12 premiums on 21-27 Dec preceded the Booking.com booking: NOT CHECKED.
8. Who was behind the three IP addresses: NOT CHECKED.
9. No 16 Dec market.csv; `market_percentiles` null; 180-night floor/ceiling NOT CHECKED. `user_price` differs from the pushed `price` (P12 17 Dec 177 vs 262; SEG 30 Dec 734 vs 633). The meaning of the field is NOT CHECKED.
10. Forecasts in (d) are estimates.
