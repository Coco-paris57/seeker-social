## PriceLabs audit (D = 2026-12-29)

**Sources**
- Snapshot `data/snapshots/2026-12-29/`: `prices.csv` (with the stored Smoobu rates), `raw/prices_<id>.json` (30 Dec 2026-27 Feb 2027), `listings.csv`, `reservations.csv`, `raw/listing_data.json` (written 06:53:48Z).
- Day-on-day: `data/snapshots/2026-12-28/raw/` on the overlap 30 Dec-26 Feb.
- Market: `data/snapshots/2026-12-28/market.csv`, pulled 28 Dec about 06:56-06:59Z, so one day old. There is no 29 Dec file, and `kpi_pack.missing.market` = "empty".
- **Live PriceLabs reads today** (read-only, one call per message):
  - `get_user_logs`: listing, group and account from 28 Dec, plus one control read of listing logs from 27 Dec
  - `get_listing_prices` P05 16-25 Apr
  - `get_listing_date_overrides` P13 3090701
  - `get_customizations` (occupancy_based_adjustment) P05 and P20
  - `get_listing_data`, as my last call
- No write, sync, refresh or nudge tool was called.

### Activity log since 28 Dec 06:00Z: 0 listing, 0 group, 0 account entries
- **Nobody saved anything in PriceLabs from 28 Dec 06:00Z up to this morning's read.** All three logs return `total: 0` for 28-29 Dec.
- **Control read:** listing logs from 27 Dec return the same 12 entries as yesterday. They run from 27 Dec 19:59:07Z to 20:03:06Z, all on Reyhan's login from one IP address. So the filter works and the empty result is real.
- **Settings are unchanged.** `listings.csv` 28 vs 29 Dec has the same base, min, max and sync_on on all 23 listings. `listing_data` shows no change to push_enabled or isHidden.
- **None of Reyhan's 27 Dec saves has been reverted** (no `remove_custom_pricing` entry). They are all still live (a-reyhan-2812), and each one is still **confirm or revert** for Corentin:
  - P05 4-7 Jan -15%: now £1,229 (£1,245 yesterday)
  - P05 24-28 Jan -15%: £1,733
  - P05 2-3 Feb -8%: £712
  - P05 11-25 Feb -1%: 13-16 Feb £1,627
  - P06 4-10 and 21-30 Jan -2%: 10 Jan still on the £200 floor
  - P20 16 Jan +50%, min 1: £299 (user_price £303, uncustomized £274)
  - SEG 2-30 Jan -5%, min 3: 29 open nights, £7,337; 2 Jan £378, min 3
  - EW13 8-28 Feb -5%: 8-25 Feb £3,654
  - The EW13 27-28 Dec -15% min 2 row has now lapsed. **28 Dec did not sell:** `reservations.csv` 28 -> 29 Dec has no new row. The only difference is one Dec 2025 P13 stay that dropped out of the 365-day window.

### Push waves (`listing_data` 28 vs 29 Dec, plus the logs)
**(a) 28 Dec 06:57:06-06:59:09Z: automatic.** Vrbo P11 06:57:06, then P14 06:59:09.
- **Correction to yesterday's C1:** P14 did push, at **28 Dec 06:59:09Z (refresh 06:59:08Z)**.
  - That is 14 s after the 06:58:55Z timestamp used in yesterday's age check. ctx29 says "about 3 minutes"; against the 06:58:55Z timestamp the gap is 14 s. The exact time of yesterday's read is NOT CHECKED.
  - The interval from 27 Dec 06:52:31Z was **24h06m38s**: late by 6m38s, but not stuck. Yesterday's "not in today's job" was wrong.
  - Smoobu = PriceLabs on 60 of 60 open nights at £536 (`prices.csv`).

**(b) 28 Dec 07:43:29-08:37:35Z: automatic, not a save.** There is no log entry at any level after 27 Dec 20:03:06Z.

| Listing | Push 28 Dec (Z) | Previous push | Interval |
|---|---|---|---|
| Vrbo P13 | 07:43:29 | 27 Dec 08:55:38 | 22h47m51s |
| P13 3090701 / 3064856 | 07:55:03 / 07:55:05 | 27 Dec 08:10:35 / 37 | 23h44m28s |
| P12 | 07:55:14 | 27 Dec 08:10:36 | 23h44m38s |
| P05 / P06 / P20 / SEG / EW13 | **08:15:52 / 08:15:57 / 08:16:07 / 08:16:15 / 08:16:21** (one 29-second block) | 27 Dec 20:00:11-20:03:25 (save pushes) | 12h12m56s-12h15m41s |
| Vrbo P12 | 08:37:35 | 27 Dec 08:26:52 | **24h10m43s** |

- **The five listings that skipped the 27 Dec job came back into the automatic job on 28 Dec.** They ran as one block, about 20 minutes after P12 and P13.

**(c) 29 Dec 00:07:47-06:51:27Z: automatic, no save.**

| Listing | Push 29 Dec (Z) | Interval |
|---|---|---|
| P02 | 00:07:47 | 23h55m08s |
| P03 Channex | 05:06:52 | **24h07m09s** |
| EW19 | 06:23:53 | 23h51m59s |
| P04 | 06:24:52 | 23h51m53s |
| P09 | 06:33:58 | 23h53m52s |
| P08 | 06:45:59 | **24h07m36s** |
| P07 | 06:47:34 | **24h07m49s** |
| P10 | 06:47:39 | **24h07m50s** |
| P01 | 06:47:44 | **24h07m52s** |
| P11 | 06:51:27 | **47h21m21s since the 27 Dec 07:30:06Z value** |

- **P11:** `last_date_pushed` keeps only the latest push. So whether P11 also pushed on 28 Dec after 06:53Z is NOT CHECKED, and 47h21m21s is an upper bound. The 28 Dec raw file had P11 at refresh 27 Dec 07:30:04Z.

### Refresh rule (t-pl-push-1811, day 42)
- **Status at 06:53:48Z** (snapshot): **seven listings had not pushed since 28 Dec 08:16:21Z**: P05, P06, P20, SEG, EW13, P12 and P13 (both). P14's last push was 28 Dec 06:59:09Z.
  - Their age at the snapshot was 22h37m27s-22h58m45s for the seven, and 23h54m39s for P14. None was over 24 h yet.
  - They cross 24 h at these times today: **P14 06:59:09Z, P13/P12 07:55:03-07:55:14Z, P05/P06/P20/SEG/EW13 08:15:52-08:16:21Z.**
  - See the morning wave below for what had happened by my final read.
- **Interval check (28 -> 29 Dec):**
  - 7 listings are just over 24 h, by 6-8 minutes: P14 24h06m38s, P03 24h07m09s, P08 24h07m36s, P07 24h07m49s, P10 24h07m50s, P01 24h07m52s, and Vrbo P12 24h10m43s.
  - P11 is at most 47h21m21s.
  - The job start drifts: EW19 was at 06:31:54Z on 27 and 28 Dec, and 06:23:53Z today.
- **What the drift costs.** Smoobu still equals PriceLabs on every listing it covers, so nothing is mispriced. The cost is lag: P05, P06, P20, SEG, EW13, P12 and P13 are selling on the 28 Dec 07:55-08:16Z engine prices. Any sale since then is not in their PriceLabs occupancy, and so not in OBA either.
- **Check:** ask PriceLabs support for the scheduled refresh time of each listing, and why P11 shows no 28 Dec push. Corentin to state the rule (exactly 24 h, or "once per calendar day").

---

### CRITICAL
**C1. Push freshness at my final read (`get_listing_data`, about 07:01-07:02Z).**
- **No Smoobu listing was over 24 h at the read.**
  - **P14 pushed at 29 Dec 07:00:53Z** (refresh 07:00:51Z): an interval of **24h01m44s**. From 06:59:09Z to 07:00:53Z (1m44s) it was over the 24-hour line.
  - Smoobu = PriceLabs on 60 of 60 open nights at £536, so no mispricing.
- **Over 24 h at the read, by the rule:**
  - **Vrbo P11 copy:** last push 28 Dec 06:57:06Z, about **24h05m** at 07:02Z. Not yet in today's job.
  - **P02 Vrbo copy:** last push 24 Feb 2026 (308 days). P02 is an intentional block, so impact is nil (t-p02-vrbo).
- **Due within the hour, not yet pushed at the read:** P13 3090701 / 3064856 and P12 cross 24 h at 07:55:03-07:55:14Z. P05, P06, P20, SEG and EW13 cross it at 08:15:52-08:16:21Z.
  - **If they come in as late as today's 06:45-06:51Z batch did** (+6 to +8 min), all seven will be over 24 h for a few minutes again.
  - Re-read at 08:30Z.
- **Check in PriceLabs:** Vrbo P11 > Sync status; P12 / P13 / P05 / P06 / P20 / SEG / EW13 last-sync time after 08:30Z.

### HIGH

**H1. Proposals: what the logs and prices show.** The logs are empty from 28 Dec 06:00Z, so **no proposal was applied in PriceLabs**.

| Proposal | Status 29 Dec | Evidence |
|---|---|---|
| Top 5 (1): Barking, block 1455 on 2-4 / 15-18 Jan; find out why 1657 is gone | **Not visible in PriceLabs**, day 60. 1455 has no PriceLabs listing, and P04 3562176 has no channel field in `listing_data`. P04 2-3 Jan and 15-17 Jan show Booked in PriceLabs | `listing_data`; `raw/prices_3562176.json` |
| (2) EW13 28 Dec min 1 | **Lapsed unsold.** The night has passed with min 2 at £229, and there is no new reservation | logs; `reservations.csv` 28 vs 29 Dec |
| (2) EW13 3 Jan block | **Still Blocked in PriceLabs** (no log entry; who set it is NOT CHECKED) | `raw/prices_3593000.json` |
| (3) P12 decision (day 26) | **No PriceLabs action.** Base 299 / min 100 unchanged; 53 open nights, £10,828 to 27 Feb | `listings.csv`; `prices.csv` |
| (3) P06 decision (day 21) | **No PriceLabs action.** The -2% rows are still live; 19 open nights £4,398 | logs; raw |
| (3) P05 18-24 Apr registered? | **Yes**, at the **28 Dec 08:15:51Z refresh**: 18 Apr "Booked (Check-In)", 19-23 Apr Booked, booked_date 28 Dec, **ADR £476.46 x 6 = £2,858.76** (Smoobu room £2,858.79). booked_price 18-23 Apr = £526 / £527 / £532 / £547 / £656 / £949 = **£3,737**, so paid = **0.765** (unchanged). 24-25 Apr are open at £946 / £872, min 5 | live `get_listing_prices` 3166592 16-25 Apr |
| (3) Both P13 Monthly to 20% (t-p13-monthly25-0512) | **Not visible in PriceLabs** (an Airbnb / Smoobu setting) | - |
| (4) a-reyhan-2812: P05 Jan 0% / -8% / 0%; SEG back to the pre-save DSOs; EW13 8-22 Feb 0%; P20 16 Jan +50% -> 0%, min 1 | **Not applied. All still live** (no removal logged): P05 4-7 Jan £1,229; SEG 2 Jan £378 min 3; EW13 8-25 Feb £3,654; P20 16 Jan £299, min 1 | logs; raw |
| t-p13-parent-2712 | **Not applied.** 3090701's rows still carry the 26 Dec 19:56:12Z / 19:56:16Z times. **16 of 56 open nights are priced identically** (13-27 Jan and 27 Feb), e.g. 15 Jan £164 / £164 | `get_listing_date_overrides` 3090701; raw |
| P11 3-14 Jan -10% -> -5% | **Not applied** (no log entry). 3-14 Jan is now **£1,699 for 12 n**: -£83 since the 28 Dec file, all from the engine | raw `prices_3064196` |
| SEG 2 Jan | **Min 3 kept** (as proposed yesterday) at **£378** (£404 yesterday; engine -£26) | raw |
| a-discount-cut | **No cut removed; no new cut** | logs |
| OBA Market Driven on P05 / P20 (t-pl-1819dec-0412) | **Not applied.** Both still **"Aggressive"**: 0-15 days -30% at 10% occupancy to 0% at 100%; 16-30 days -20% to +10%; 31-60 days -15% to +20% | `get_customizations` 3166592 / 3547481 |
| t-p05-valentine-2211 (+10%) / t-feb-compression-2312 (+3%) | **Not applied.** 13-16 Feb £1,627, 17-18 Feb £807 | raw |

**H2. Engine moves with no log entry** (28 -> 29 Dec files, open nights on both days, 30 Dec-26 Feb). No setting changed (logs and `listings.csv`). Seven listings in the 28 Dec file were on the 27 Dec refresh, so their moves are 27 Dec -> 28 Dec 07:55-08:16Z. P11 is 27 Dec 07:30Z -> 29 Dec 06:51Z.

| Listing | Net move | Where |
|---|---|---|
| **SEG** | **-£388 on 57 nights** | **2-11 Jan -£182** (2 Jan £404 -> £378, 6 Jan £284 -> £255); 8 Feb -£16; 26 Feb £379 -> £305. Uncustomized fell by the same amount, so the -5% DSO is not the cause. Fits OBA / lead time at next_30 20% -> 17% (inference) |
| **P11** | **-£150** | **3-14 Jan -£83** (9 Jan £164 -> £153, 11 Jan £142 -> £131); 27-28 Jan -£37; 26 Feb -£20 |
| **P05** | -£105 | 26 Feb £469 -> £418 (-£51); 4-11 Jan -£27; 27 Jan £325 -> £358 (+£33) |
| **P04** | -£84 | **4-12 Jan -£75** (-£7 to -£10 a night, e.g. 12 Jan £128 -> £118); 28 Jan -£7 |
| P13 3064856 | -£24 | **12 Jan £157 -> £138 (-£19) with uncustomized +£1**; 27 Jan -£10; 26 Feb -£33 |
| P13 3090701 | +£46 | 3-11 Jan -£25 total; 12 Jan £157 -> £167; February +£2 to +£6 a night |
| P20 | -£14 | 7 Jan £204 -> £196; 27 Jan £217 -> £232 |
| EW19 / P06 / EW13 / P12 | +£13 / +£6 / +£5 / +£3 | P06 12 Jan £243 -> £206 and 27 Jan £207 -> £244 (uncustomized swapped the same way) |
| P14 | 0 | 60 of 60 nights at the £536 floor |

- **The same dates move on most listings.** 12-13 Jan and 27-28 Jan move on P06, P12, P11, P13, P05, P20, P04 and SEG, and 26 Feb falls on most listings. This looks like a market or seasonality refresh plus the far-edge lead-time step (inference).
- **Twins on 3 Jan: £139 vs £167 (gap £28; yesterday £32).** On 12 Jan the twins now differ, £138 vs £167. Both carry the same 3090701 DSO (-8%, min 2), so the difference is not a DSO.
- **Correction to yesterday's H4:** the P03 Channex "-£160" was on **blocked** nights. All 60 nights are user_price -1 in both files (`intentional_blocks` P03), so it is not inventory. Today P03 moved -£265, also on blocked nights only.

**H3. Occupancy changes in `listing_data`: all window roll, no sale and no calendar change.**
- Not one date changed booking status on the 30 Dec-26 Feb overlap, on any listing (raw 28 vs 29 Dec).
- `reservations.csv` has no new, changed or cancelled stay.
- How each next_7 change comes from the window moving:

| Listing | next_7 | Why |
|---|---|---|
| P11 | 100% -> 71% | 3-4 Jan open entered the window |
| P13 | 100% -> 86% | 3 Jan open entered |
| P20 | 100% -> 86% | 3 Jan open entered |
| P04 | 100% -> 86% | 4 Jan open entered |
| SEG | 86% -> 71% | 2 and 3 Jan open |
| EW13 | 71% -> 86% | 27 Dec (open) left; 3 Jan Blocked counts as occupied |
| P12 | 86% -> 100% | 27 Dec (open) left |

- **next_30 moves the same way:** P11 23% -> 17%, P13 23% -> 20%, P05 57% -> 53%, P06 53% -> 50%, P20 67% -> 63%, P04 33% -> 30%, SEG 20% -> 17%, EW13 93% -> 97% (28 Dec, open and unsold, left the window).
- **Seven listings were refreshed only once,** at 28 Dec 07:55-08:16Z. Their "29 Dec" figures are therefore the 28 Dec window.

### MEDIUM

**M1. Sync: 0 open nights differ by more than £2 on every listing with a Smoobu column** (`prices.csv`; `kpi_pack` sync_issues empty on every ref).
- Open nights per listing: P12 53, P11 50, P13 3064856 56, P05 37, P14 60, P06 19, P20 30, P04 52. P01, P02 and P07-P10 have 0 open nights.
- **Can't be verified:** 3090701 (56 open), SEG (57), EW13 (20) and EW19 (8) have no Smoobu column, and P03 is on Channex.
- **Note:** equal does not mean current. Seven listings match prices that PriceLabs computed on 28 Dec 07:55-08:16Z.

**M2. Floor and ceiling** (60 nights; the 180-night share is NOT CHECKED, `kpi_pack.bounds` covers the 60-night file)
- **P14: 60 / 60 at the £536 minimum (100%).** This is the special setup, so numbers only.
- **P06: 1 / 19 at the £200 floor (5.3%)**, on 10 Jan.
- Every other listing: 0 at min and 0 at max.

**M3. Base vs market** (`data/snapshots/2026-12-28/market.csv`, bedroom-matched; average over open nights 30 Dec-28 Jan)

| Listing | Base | P50 | P75 | Base vs P50 | Base vs P75 | Avg open | Avg vs P50 | Nights under P25 |
|---|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 173 | 207 | +70.5% | +42.5% | EW19 £338 (1 n); EW13 none open | +95.4% | 0 |
| P12 | 299 | 206 | 242 | +45.1% | +23.6% | £195.09 (23 n) | -5.3% | 0 |
| P20 | 330 | 251 | 318 | +31.5% | +3.8% | £224.85 (13 n) | -10.4% | 2 |
| P13 | 270 | 213 | 258 | +26.8% | +4.7% | £154.69 / £165.46 (26 n) | **-27.4% / -22.3%** | 26 / 26 |
| SEG (3-bed) | 450 | 389 | 490 | +15.7% | -8.2% | £250.00 (27 n) | **-35.7%** | 26 |
| P04 | 200 | 175 | 223 | +14.3% | -10.3% | £120.05 (22 n) | **-31.4%** | 22 |
| P05 (4-bed) | 580 | 560 | 691 | +3.6% | -16.1% | £344.12 (16 n) | **-38.5%** | 16 |
| P11 | 286 | 287 | 329 | -0.3% | -13.1% | £152.81 (26 n) | **-46.8%** | 26 |
| P06 | 357 | 419 | 527 | -14.8% | -32.3% | £230.18 (17 n) | **-45.1%** | 17 |

- P01-P03, P07-P10 and P14 have no market row: UNKNOWN (`market.csv`).
- Bases are unchanged. PriceLabs recommended_base moved only on P13: 3064856 250 -> 254, 3090701 254 -> 258.

**M4. Min stay** (raw files; policy is 2-3 nights, 5 from 2+ months, 7 from 4+ months)
- **Can't be sold as an arrival** (the minimum is longer than the open run). Unchanged since yesterday:
  - P20: 7 Jan (£196, min 2, run 1), 30 Jan (£244, min 2, run 1), 20-21 Feb (£252 / £241, min 3, runs 2 / 1)
  - P06: 11-12 Jan (£205 / £206, min 3), 29-30 Jan (£244 / £241, min 3)
  - P05: 11 Jan (£331, min 2), 27-28 Jan (£358 / £336, min 3), 5 Feb (£416, min 2)
  - P11: 30-31 Jan (£218 / £175, min 3)
  - P04: 13-14 Jan (£120 / £123): the 3-night rule (`listing_facts.P04`), so no change proposed
- **Gap-fill (t-gapfill-2012) would sell these:**
  - P20: 7 Jan and 30 Jan min 1; 20 Feb min 2 / 21 Feb min 1
  - P06: 11 Jan min 2 / 12 Jan min 1; 29 Jan min 2 / 30 Jan min 1
  - P05: 11 Jan, 28 Jan and 5 Feb min 1; 27 Jan min 2
  - P11: 30 Jan min 2 / 31 Jan min 1
  - EW13 28 Dec has lapsed.
  - `kpi_pack` gaps is empty on every ref.
- **Min 4+ on open nights inside about 2 months** (30 Dec-27 Feb): P04 27 (against its own 3-night rule), P14 26 (special setup), SEG 12, P13 11 each, P20 11, P05 2, EW19 2, P12 1.
- **Settings against the policy** (customizations not re-read today, carried from 28 Dec):
  - P20's min-stay profile is weekend 4 within 90 days (policy 2-3).
  - P05 is 10 nights beyond 180 days (policy 7).
- **Min 1:** P20 16 Jan £299; EW19 30 Dec £338 (one-night gap before the 31 Dec long stay).
- **P05 24-28 Apr** is a 5-night gap at min 5 (24 Apr £946, 25 Apr £872). Do not discount it (t-gapfill-2012).

**M5. Listing hygiene** (`listing_data` vs `data/id_map.json`)
- 23 listings, all with push on, none hidden; unchanged.
- **P02 Vrbo:** push on, last push 24 Feb 2026 07:31:33Z (308 days). P02 is blocked on purpose (t-p02-vrbo). Keep or remove?
- **Vrbo copies push separately:** P11 (28 Dec 06:57:06Z), P12 (28 Dec 08:37:35Z), P13 (28 Dec 07:43:29Z). Are they live on Vrbo?
- **P13 3090701 still takes its DSOs from 3064856** (t-p13-parent-2712). Is that link intended?
- **Same coordinates:**
  - P13 3064856 / 3090701 are one flat (policy).
  - EW13 / EW19 are two flats at 51.534603, -0.0905508.
- **P03** is priced via Channex (id_map `confidence: check`).
- **id_map gaps:**
  - `_unmatched`: the three Marylebone Vrbo ids are not in PriceLabs.
  - The 7 `pricelabs_other` ids (P01 / P08 / P09 / P10 Channex copies, P04 Vrbo, P13 two Vrbo copies) are not in PriceLabs either (a-tidy).
  - P15-P19 have no PriceLabs listing (t-unmapped).
  - SEG, EW13 and EW19 are in PriceLabs but not in id_map.
- **P04 1455 (day 60):** it has no PriceLabs listing, so PriceLabs can't close it (t-p04-doublebook). Whether 1657 is back is NOT CHECKED here; that is for the channel and comp-east agents. The 2 Jan stay is 4 days away.

**M6. Min / base / max vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 07:42Z, so out of date). Unchanged since yesterday.
- Min differs only on P14: 536 vs 400 (special setup).
- Base differs on P01 253 / 230, P04 200 / 220, P05 580 / 455, P06 357 / 340, P09 176 / 160, P11 286 / 260, P12 299 / 270, P13 270 / 235 and P14 565 / 475.
- The pack's "high" column (if it is meant as max) is below the PriceLabs max on every listing, e.g. P04 450 vs 2000, P05 780 vs 3500, P12 400 vs 2000. No night is at the max, so it costs nothing today.
- P20, SEG, EW13 and EW19 are not in the pack.

**M7. Overrides that pin prices or floors**
- No DSO changed since 27 Dec 20:03:06Z. All the DSOs that were read or logged are percentages.
- **Pins:**
  - P20 16 Jan +50% min 1 (£299)
  - P14 £536 floor (60 / 60)
  - P06 £200 floor (10 Jan)
- **3090701 rows, unchanged:**
  - 29 Dec-1 Jan -3%, min 4 (updated 17 Oct)
  - 2 Jan -5%, min 3
  - 3-7 and 10-14 Jan -8%, min 2 (21 Dec)
  - 8-9 and 15-31 Jan -8%, min 3 (26 Dec)
  - 1-28 Feb -5% (9 Dec)

### Morning wave (one `get_listing_data` call, my last call; evidence only)
- **Today's job, no save at any level:**
  - P02 00:07:47, P03 Channex 05:06:52
  - EW19 06:23:53, P04 06:24:52
  - P09 06:33:58, P08 06:45:59
  - P07 06:47:34, P10 06:47:39, P01 06:47:44
  - P11 06:51:27
  - **P14 07:00:53** (refresh 07:00:51; after the 06:53:48Z snapshot)
- **Not yet pushed today at the read:**
  - P13 3090701 / 3064856 and P12: 28 Dec 07:55:03 / 07:55:05 / 07:55:14
  - P05 / P06 / P20 / SEG / EW13: 28 Dec 08:15:52-08:16:21
  - Vrbo P13: 28 Dec 07:43:29
  - Vrbo P11: 28 Dec 06:57:06 (refresh 06:51:46)
  - Vrbo P12: 28 Dec 08:37:35
  - P02 Vrbo: 24 Feb 2026 07:31:33
- **Start times** (EW19 first each day): 27 Dec 06:31:54Z, 28 Dec 06:31:54Z, **29 Dec 06:23:53Z**. The order changed today: EW19, P04, then P09, ahead of P08 / P07 / P10 / P01.
- **New field in this read:** `channel_listing_details` on SEG shows one Airbnb listing. P04 3562176 shows no channel field, so whether 1657 is linked is NOT CHECKED here.
- **Read coincidence:** none of my calls today (logs, P05 April prices, 3090701 DSOs, P05 / P20 customizations) touched P14, yet P14 pushed at 07:00:53Z. Other agents' call times are NOT CHECKED.

```json
{"findings":[
{"ref":"P11 (Vrbo copy) P12 P13 P05 P06 P20 SEG EW13","severity":"critical","finding":"Push freshness at final get_listing_data (~07:02Z): Vrbo P11 copy last push 28 Dec 06:57:06Z = ~24h05m, over 24 h and not yet in today's job; P02 Vrbo 308 days (intentional block). P14 pushed 29 Dec 07:00:53Z (interval 24h01m44s; over 24 h for 1m44s). Seven listings not pushed since 28 Dec 07:55:03-08:16:21Z (P13 x2, P12, P05, P06, P20, SEG, EW13) are due 07:55-08:16Z; 7 listings ran 6-8 min over 24 h on 28->29 Dec. Smoobu = PriceLabs everywhere, so lag not mispricing. Re-read after 08:30Z; ask PriceLabs for per-listing schedule","source":"get_listing_data ~07:02Z; raw/listing_data.json 28/29 Dec; prices.csv"},
{"ref":"P14","severity":"high","finding":"Correction to 28 Dec C1: P14 did push on 28 Dec 06:59:09Z (refresh 06:59:08Z), 14 s after the 06:58:55Z read time, interval 24h06m38s; it was late, not stuck","source":"raw/listing_data.json 2026-12-29"},
{"ref":"Portfolio","severity":"high","finding":"get_user_logs listing/group/account from 28 Dec: 0 entries (control read from 27 Dec returns the known 12 entries 27 Dec 19:59:07-20:03:06Z). Wave 28 Dec 07:43:29-08:37:35Z (P13 Vrbo, P13 x2, P12, then P05/P06/P20/SEG/EW13 as one block 08:15:52-08:16:21Z, Vrbo P12) and 29 Dec 00:07-07:00Z were automatic. No base/min/max/sync change","source":"get_user_logs; listings.csv 28 vs 29 Dec"},
{"ref":"P05 P06 P20 SEG EW13","severity":"high","finding":"Reyhan's 27 Dec saves still live (no removal logged), confirm or revert: P05 4-7 Jan -15% (£1,229), 24-28 Jan -15% (£1,733), 2-3 Feb -8% (£712), 11-25 Feb -1% (13-16 Feb £1,627); SEG 2-30 Jan -5% min 3 (29 n £7,337; 2 Jan £378 min 3); EW13 8-28 Feb -5% (8-25 Feb £3,654); P20 16 Jan +50% min 1 (£299); P06 4-10 / 21-30 Jan -2% (10 Jan at £200 floor). EW13 28 Dec lapsed unsold at £229 min 2","source":"get_user_logs; raw/prices_*.json 2026-12-29; reservations.csv 28 vs 29 Dec"},
{"ref":"P05","severity":"high","finding":"P05 18-24 Apr registered at the 28 Dec 08:15:51Z refresh: 18 Apr Check-In, 19-23 Apr Booked, booked_date 28 Dec, ADR £476.46 x 6 = £2,858.76 (room £2,858.79); booked_price 18-23 Apr £3,737, paid 0.765. 24-25 Apr open £946 / £872 min 5","source":"get_listing_prices 3166592 16-25 Apr"},
{"ref":"P05 P20 P11 P13 P04 SEG","severity":"high","finding":"No proposal applied in PriceLabs since 28 Dec 06:00Z: OBA still Aggressive on P05 and P20; P11 3-14 Jan still -10% (£1,699 for 12 n); t-p13-parent-2712 not done (3090701 rows keep 26 Dec 19:56:12/16Z times; 16 of 56 open nights identical, 13-27 Jan and 27 Feb); a-reyhan-2812 reverts not done; a-discount-cut nothing removed; Valentine +10% / Feb +3% not done; P12 / P06 no action; 1455 and P13 Airbnb Monthly not visible in PriceLabs","source":"get_customizations 3166592/3547481; get_listing_date_overrides 3090701; get_user_logs; raw/prices_*.json"},
{"ref":"SEG P11 P05 P04 P13","severity":"high","finding":"Unlogged engine moves (overlap 30 Dec-26 Feb, uncustomized moved alike): SEG -£388 (2-11 Jan -£182, 2 Jan £404 -> £378); P11 -£150 (3-14 Jan -£83); P05 -£105 (26 Feb -£51, 27 Jan +£33); P04 -£84 (4-12 Jan -£75); P13 3064856 12 Jan £157 -> £138 (uncustomized +£1) while 3090701 went £157 -> £167; twins 3 Jan £139 vs £167. Same dates (12-13, 27-28 Jan, 26 Feb) moved on most listings (inference: market/seasonality refresh plus far-edge step). Correction: yesterday's P03 -£160 was on blocked nights","source":"raw/prices_*.json 2026-12-28 vs 2026-12-29"},
{"ref":"Portfolio","severity":"medium","finding":"listing_data next_7/next_30 changes are window roll only: no date changed status on the overlap and reservations.csv has no new/changed/cancelled stay (P11 3-4 Jan, P13/P20 3 Jan, P04 4 Jan, SEG 2-3 Jan entered; EW13 / P12 27 Dec left)","source":"raw/prices_*.json 28 vs 29 Dec; reservations.csv; raw/listing_data.json"},
{"ref":"Portfolio","severity":"medium","finding":"Sync 0 open nights over £2 on all listings with a Smoobu column (unverifiable: 3090701, SEG, EW13, EW19; P03 Channex). Floor: P14 60/60 at £536 (special setup), P06 1/19 at £200 (10 Jan); no night at max. Avg open 30 Dec-28 Jan vs P50 (28 Dec market.csv): P11 -46.8%, P06 -45.1%, P05 -38.5%, SEG -35.7%, P04 -31.4%, P13 -27.4% / -22.3%, P20 -10.4%, P12 -5.3%; bases EW +70.5%, P12 +45.1%, P20 +31.5%, P13 +26.8%","source":"prices.csv; kpi_pack; data/snapshots/2026-12-28/market.csv"},
{"ref":"P20 P06 P05 P11 P04","severity":"medium","finding":"Unsellable arrivals: P20 7 Jan £196 min 2, 30 Jan £244 min 2, 20-21 Feb £252/£241 min 3; P06 11-12 Jan £205/£206, 29-30 Jan £244/£241 min 3; P05 11 Jan £331 min 2, 27-28 Jan £358/£336 min 3, 5 Feb £416 min 2; P11 30-31 Jan £218/£175 min 3; P04 13-14 Jan (3-night rule). Min 4+ inside 2 months: P04 27, P14 26, SEG 12, P13 11 each, P20 11","source":"raw/prices_*.json 2026-12-29"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 P04","severity":"medium","finding":"23 listings, push on, none hidden; P02 Vrbo 308 d; Vrbo copies push separately; 3090701 DSO child of 3064856; EW13/EW19 same coordinates; P03 via Channex; 3 _unmatched and 7 pricelabs_other ids absent; SEG/EW13/EW19 not in id_map; P15-P19 no listing; 1455 day 60 no PriceLabs listing; P04 3562176 has no channel_listing_details. Info pack (3 Nov) out of date: base differs on 9 listings, P14 min 536 vs 400, pack high below PL max everywhere","source":"get_listing_data; data/id_map.json; build/properties.py; listings.csv"}
],
"gaps":["No market.csv for 29 Dec; 28 Dec file used; get_listing_neighborhood_market not called","180-night floor/ceiling NOT CHECKED (60-night files)","last_date_pushed keeps only the latest push: whether P11 pushed on 28 Dec is NOT CHECKED (47h21m21s upper bound)","Seven listings in the 28 Dec file were on 27 Dec refreshes, so their day-on-day moves span 27 Dec -> 28 Dec 08:16Z","No Smoobu column for 3090701, SEG, EW13, EW19; P03 Channex","DSOs re-read only on 3090701; customizations only OBA on P05 / P20; P20 / P05 min-stay profiles carried from 28 Dec","EW13 3 Jan and P05 29 Dec block authors NOT CHECKED (no PriceLabs log; Smoobu GET not done)","1455 / 1657 status, SEG 20% offer and P13 Airbnb Monthly not visible in PriceLabs","Engine-move causes (OBA, seasonality, lead time) are inference","Other agents' PriceLabs call times NOT CHECKED; my own call times approximate (about 06:56-07:02Z)"]}
```

Data gaps:
1. There is no 29 Dec `market.csv`. I used the 28 Dec file and did not call `get_listing_neighborhood_market`.
2. The 180-night floor/ceiling share is NOT CHECKED: the files cover 60 nights.
3. `last_date_pushed` keeps only the latest push, so whether P11 pushed on 28 Dec is NOT CHECKED. Its interval of up to 47h21m21s is an upper bound.
4. Seven listings in the 28 Dec file were still on their 27 Dec refresh. Their day-on-day moves therefore cover 27 Dec to 28 Dec 08:16Z.
5. There is no Smoobu column for 3090701, SEG, EW13 or EW19. P03 is on Channex.
6. DSOs were re-read only on 3090701, and customizations (OBA only) only on P05 and P20. The P20 and P05 min-stay profiles are carried from 28 Dec.
7. Who blocked EW13 3 Jan and P05 29 Dec is NOT CHECKED: there is no PriceLabs log entry and no Smoobu GET was done.
8. The 1455 / 1657 status, the SEG Booking.com 20% offer and the P13 Airbnb Monthly discount are not visible in PriceLabs.
9. The causes of the engine moves (OBA, seasonality, lead time) are inferences.
10. Other agents' PriceLabs call times are NOT CHECKED. My own call times are approximate (about 06:56-07:02Z).
