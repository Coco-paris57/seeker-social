## PriceLabs audit (D = 2026-12-30)

**Sources**
- Snapshot `data/snapshots/2026-12-30/`: `prices.csv` (with the stored Smoobu rates, written 06:54:55Z), `raw/prices_<id>.json` (31 Dec 2026-28 Feb 2027), `listings.csv`, `raw/listing_data.json` (written 06:54:03Z).
- Day-on-day: `data/snapshots/2026-12-29/raw/` on the overlap 31 Dec-27 Feb.
- Market: `data/snapshots/2026-12-29/market.csv` (pulled 29 Dec about 06:57-06:59Z, one day old; `kpi_pack.missing.market` = "empty").
- **Live PriceLabs reads today** (read-only, one call per message): `get_user_logs` listing / group / account from 29 Dec; `get_listing_prices` with reason on SEG 5 Jan, P11 5 Jan, P04 12 Jan; `get_customizations` (occupancy_based_adjustment) on P05, P20, P04; `get_listing_date_overrides` on P13 3090701; `get_listing_data` as my last call. No write, sync, refresh or nudge tool was called.

### Activity log from 29 Dec: 31 listing entries, 0 group, 0 account
**All 31 entries are Reyhan's login, one IP address, web, 29 Dec 22:05:25-22:11:34Z (about 6 minutes).** Nothing else was saved from 29 Dec 00:00Z to this morning's read. No entry removes an override (`remove_custom_pricing`): every earlier save is either still live or was overwritten by these.

| Time (Z) | Listing | Save |
|---|---|---|
| 22:05:25 | P13 3064856 (copied to 3090701 and Vrbo P13 at the same second) | 3-7 Jan -10%, min 2 |
| 22:05:37 | P13 3064856 (copied to 3090701, Vrbo P13) | 3-31 Jan -10%, min 3 (supersedes the 22:05:25 row) |
| 22:05:45-46 | P13 3064856 (copied to 3090701, Vrbo P13) | 1-28 Feb -8%, min 3 |
| 22:06:12 | P05 | 4-7 Jan -20%, min 3 (was -15%, 27 Dec) |
| 22:06:20 | P05 | 10-11 Jan -10%, min 2 |
| 22:06:33 | P05 | 21-28 Jan -20%, min 3 (was -15% on 24-28 Jan) |
| 22:06:40 | P05 | 2-3 Feb -12%, min 3 (was -8%) |
| 22:06:46 | P05 | 11-25 Feb -8%, min 3 (was -1%) |
| 22:07:30 / 37 / 41 | P06 | 4-10 Jan -8% min 3; 11-12 Jan -5% min 2; 21-30 Jan -5% min 3 (all were -2%) |
| **22:07:53** | **P06** | **Minimum price 200 -> 185** |
| 22:08:27 | P20 | 3-5 Jan -15%, min 3 |
| 22:08:38 | P20 | 17-27 Jan -10%, min 3 |
| 22:08:45 | P20 | 1-17 Feb -8%, min 4 |
| 22:08:55 | P20 | 20-21 Feb min stay 2 (no price) |
| 22:09:17 | P04 | 4-31 Jan -15%, min 3 (was -10%) |
| 22:09:29 | P04 | 18-20 Jan -5%, **min 2** |
| 22:09:35 | P04 | 1-28 Feb -10%, min 4 (was -5%) |
| 22:09:52 | P04 | 1-31 Mar -2%, min 4 |
| 22:10:24 | SEG 3588993 | 2-30 Jan -8%, min 3 (was -5%, 27 Dec) |
| 22:10:33 | SEG | 31 Jan-28 Feb -6% |
| 22:10:43 | SEG | 1-31 Mar -2% |
| 22:11:01 | EW13 3593000 | 1-31 Mar -2% |
| 22:11:34 | EW19 3593001 | 21 Feb-31 Mar -5% |

### Push waves
**(a) 29 Dec 07:00:53-08:31:17Z: the automatic job.** P14 07:00:53 (interval 24h01m44s), Vrbo P11 07:37:59 (24h40m53s), P12 07:47:34 (23h52m20s), Vrbo P12 08:31:17 (23h53m42s). No log entry.

**(b) 29 Dec 22:06:03-22:11:54Z: a person, not the job.** Every push follows that listing's last save by 17-31 s:

| Listing | Last save (Z) | Push (Z) | Lag |
|---|---|---|---|
| P13 3064856 / 3090701 | 22:05:46 | 22:06:03 / 22:06:08 | 17 s / 22 s |
| P05 | 22:06:46 | 22:07:17 | 31 s |
| P06 | 22:07:53 (min price) | 22:08:13 | 20 s |
| P20 | 22:08:55 | 22:09:17 | 22 s |
| Vrbo P13 | 22:05:46 (copied) | 22:09:33 | 3m47s |
| P04 | 22:09:52 | 22:10:09 | 17 s |
| SEG | 22:10:43 | 22:11:07 | 24 s |
| EW13 | 22:11:01 | 22:11:25 | 24 s |
| EW19 | 22:11:34 | 22:11:54 | 20 s |

- P04 and EW19 had already pushed in the morning job (29 Dec 06:24:52Z / 06:23:53Z), so these were second, save-triggered pushes (15h45m17s / 15h48m01s later).
- **P12 refreshed at 22:04:36Z with no push and no log entry**, 49 s before the first save. The 31-night P12 stay (20 Jan-20 Feb) made on 29 Dec shows Booked in today's file, so a booking-triggered refresh fits, but the cause is NOT CHECKED. See H1.

**(c) 30 Dec 00:12:15-06:37:42Z: automatic, no save.** P02 00:12:15 (24h04m28s), P03 Channex 05:08:07 (24h01m15s), P09 06:14:53 (23h40m55s), P08 06:32:51 (23h46m52s), P07 06:34:12 (23h46m38s), P10 06:34:21 (23h46m42s), P01 06:34:24 (23h46m40s), P11 06:37:42 (23h46m15s). The job ran about 13-14 minutes earlier than on 29 Dec (P08 to P11). EW19 and P04, which opened the job on 29 Dec, did not push this morning before the snapshot.

---

### CRITICAL

**C1. Reyhan's 31 saves on 29 Dec 22:05-22:11Z cut prices deeper. That is the opposite of every open proposal and of the rule "keep Booking.com discounts, cut PriceLabs discounts". Confirm or revert, for Corentin.**
Day-on-day change on the saved date ranges (open nights on both days, 31 Dec-27 Feb). These figures include engine moves; the uncustomized column shows how much of the move is the engine.

| Listing | Ranges saved | List price 29 -> 30 Dec | Uncustomized | Conflicts with |
|---|---|---|---|---|
| P05 | 4-7 Jan -20%; 10-11 Jan -10%; 21-28 Jan -20%; 2-3 Feb -12%; 11-25 Feb -8% | **-£803** (4-7 Jan £1,229 -> £1,148; 21-28 Jan £2,944 -> £2,732; 2-3 Feb £712 -> £679; 11-25 Feb £6,085 -> £5,643) | -£92 | a-reyhan-2812 (4-7 Jan revert to 0%), t-p05-valentine-2211 (13-14 Feb +10%: now £395 / £371), a-discount-cut |
| SEG | 2-30 Jan -8% min 3; 31 Jan-28 Feb -6%; Mar -2% | **-£544** (2-30 Jan 29 n £7,337 -> £7,056; 2 Jan £378 -> £368) | -£193 | t-seg-cancel-2712 (revert the -5% to the pre-save rows; it is now -8%) |
| P13 3064856 | 3-31 Jan -10% min 3; Feb -8% min 3 | **-£530** (Jan 29 n £4,555 -> £4,236) | -£218 | a-reyhan-1612 (15-24 Jan 0% / -1%), t-feb-compression-2312 (14-15 Feb +5%), t-p13-parent-2712 |
| P13 3090701 (copied from parent) | same rows | **-£466** | -£229 | t-p13-parent-2712; policy listing_facts.P13 (see H3) |
| P06 | 4-10 Jan -8%; 11-12 Jan -5% min 2; 21-30 Jan -5%; **min 200 -> 185** | **-£162** (19 n £4,398 -> £4,236) | -£5 | a-p06-reopen-0912 (see C2) |
| P04 | 4-31 Jan -15%; 18-20 Jan -5% **min 2**; Feb -10% min 4; Mar -2% | **-£136** (4-17 Jan -£46; 18-20 Jan +£116; 21-31 Jan +£41; Feb -£247 on 27 n) | +£61 | a-p04-dec-0912 (4-14 / 18 Jan to 0%, 19-31 Jan to -5%, Feb to -2%); policy P04 3-night minimum (see C3) |
| EW19 | 21 Feb-31 Mar -5% | **-£99** (21-27 Feb £1,761 -> £1,662) | -£12 | none open; new cut |
| P20 | 3-5 Jan -15% min 3; 17-27 Jan -10%; 1-17 Feb -8% min 4; 20-21 Feb min 2 | **-£77** (3-5 Jan £633 -> £594; 20-21 Feb +£29) | -£60 | a-p20-dec-0212 (3-5 Jan to 0%, 24-27 Jan -8% to -4%), a-reyhan-2011 (7-17 Feb -2% was recognised) |
| **Total** | | **-£2,817** on the saved ranges in the 60-night files | | March rows (P04, SEG, EW13 -2%; EW19 -5%) are outside the files: NOT CHECKED |

- Most of the fall is from the saves, not the engine: on P05 11-25 Feb the list fell £442 while the uncustomized price rose £14, and on P06 the list fell £162 while the uncustomized fell only £5.
- **Check in PriceLabs:** Calendar > Date Specific Overrides on P05, P06, P20, P04, SEG, EW13, EW19, P13 3064856 and P13 3090701 (rows updated 29 Dec 22:05-22:11Z).

**C2. P06 minimum price 200 -> 185: Reyhan's login, 29 Dec 22:07:53Z, one IP address. Confirm or revert, inside a-p06-reopen-0912 (day 22).**
- Saved 12 s after the three deeper P06 discounts (22:07:30-22:07:41Z) and pushed at 22:08:13Z.
- **Effect:** 5 of 19 open nights are now below the old £200 floor: 6 Jan £197, 7 Jan £196, **10 Jan £187** (it was £200 at the floor yesterday), 11 Jan £194, 12 Jan £196. That is £30 below £200 on those nights, a cost the old floor would have blocked. No night is at the new £185 floor.
- **Conflict:** policy lists P06 under `intentional_blocks`. The reopening of 4-30 Jan is still undecided (critical, day 22): the open ask to Corentin is to confirm it with a guest-paid floor, or revert. This change lowers the floor and deepens the discount (-2% -> -8% / -5%) before that decision. The pack's P06 minimum is also 200 (`build/properties.py`).
- **Check in PriceLabs:** P06 3288517 > Min Price (now 185). Also check its DSOs for 4-12 and 21-30 Jan.

**C3. P04 18-20 Jan minimum stay 2: against the P04 3-night rule. Confirm or revert.**
- Saved 22:09:29Z with -5%. 18-20 Jan is a 3-night gap between the 15-18 Jan stay and the new Booking.com 21-26 Jan stay; it sells at £160 / £160 / £164.
- **Policy:** `price_changes` 24 Oct, P04: "Minimum stay stays 3 nights: never open for fewer than 3". At min 2, a 2-night sale would leave a 1-night orphan (20 Jan arrival with min 2 already can't be sold as an arrival).
- **Check in PriceLabs:** P04 3562176 DSO 18-20 Jan, min stay.

### HIGH

**H1. Sync: P12 Smoobu is below PriceLabs on 14 open nights by £20-£37, £398 in total** (`prices.csv` 30 Dec; `kpi_pack` P12 `sync_issues` is empty and `bounds` is null, so the pack does not check P12).

| Dates | Nights | PriceLabs | Smoobu | Gap |
|---|---|---|---|---|
| 14-19 Jan | 6 | £199 / £223 / £224 / £210 / £202 / £210 = £1,268 | £179 / £201 / £201 / £189 / £182 / £189 = £1,141 | **+£127** |
| 20-27 Feb | 8 | £261 / £238 / £230 / £233 / £241 / £243 / £270 / £269 = £1,985 | £225 / £206 / £199 / £201 / £208 / £210 / £233 / £232 = £1,714 | **+£271** |

- The other 9 open nights match (6-13 Jan and 28 Feb).
- **Facts:** P12 refreshed at 29 Dec 22:04:36Z, but its last push is still 29 Dec 07:47:34Z. The 14 nights are the two runs that touch the new 20 Jan-20 Feb stay, and their uncustomized prices rose £845 in total. raw `user_price` on these nights equals the Smoobu rate.
- **Likely causes** (none chosen): (1) the 22:04:36Z refresh was not pushed and the next push is due about 07:47Z, the most likely given the timestamps (inference); (2) push failure; (3) a manual Smoobu rate; (4) a DSO. No P12 DSO was logged, so (4) is unlikely.
- **Who decides:** P12 is on day 27 of the handback decision (policy `handbacks.P12`). Whether these nights count is the handback-aware vs continuing question. The numbers stand either way.
- **Check in PriceLabs:** P12 2699998 > last sync after 07:47Z. In Smoobu, check the 14 Jan and 20 Feb rates. See the morning wave below.

**H2. Proposals: applied or not.** The only saves were Reyhan's 31 on 29 Dec. No proposal was applied as proposed.

| Proposal | Status 30 Dec | Evidence |
|---|---|---|
| Top 5 (1): Barking, block 1455 on 2-4 / 15-18 Jan; why 1657 is gone | **Not visible in PriceLabs.** 1455 has no PriceLabs listing, and P04 3562176 still has no channel field. 2-3 and 15-17 Jan show Booked; the new 21-25 Jan nights are Booked (21 Jan Check-In) | `listing_data`; raw `prices_3562176` |
| (2) Scott Ellis: revert Reyhan's 2-30 Jan -5% | **Not applied, and deepened to -8%** (22:10:24Z). 2-30 Jan 29 n £7,056 | logs; raw |
| (2) Ask PriceLabs about OBA -20% on SEG / P11 / P04 | **OBA is still -20% on all three** (see H4) | reason reads |
| (3) P12 decision (day 27) | **No PriceLabs action** (no P12 log entry). The 31-night stay arrived; next_30 30% -> 53%, next_60 15% -> 65% | logs; `listing_data` |
| (3) P06 decision (day 22) | **Not decided, but P06 was re-priced**: deeper DSOs and min 185 (C2) | logs |
| (3) Both P13 Monthly to 20% (t-p13-monthly25-0512) | **Not visible in PriceLabs** (Airbnb / Smoobu setting) | - |
| (3) t-p13-parent-2712: give 3090701 its own rows | **Not done.** All 3090701 rows from 3 Jan to 28 Feb were overwritten by parent copies at **22:05:37Z / 22:05:46Z** (`add_custom_pricing_from_parent`) | `get_listing_date_overrides` 3090701; logs |
| (4) a-reyhan-2812: P05 4-9 Jan 0%, 21-24 Jan -8%, 25-28 Jan 0%, 2-3 Feb 0% | **Not applied, cut deeper:** 4-7 Jan -20%, 21-28 Jan -20%, 2-3 Feb -12% | logs |
| (4) EW13 8-22 Feb 0% | **Not applied.** No EW13 Feb save, so the 27 Dec -5% row is still live: 8-22 Feb 15 n £3,036 | logs; raw |
| (4) P20 16 Jan +50% -> 0%, min 1 | **Not applied.** 16 Jan is £300, min 1 | raw |
| (5) a-discount-cut / comps-rejected discounts: P04 Jan / Feb, P20 3-7 / 24-27 Jan, P13 15-24 Jan, P05 13-15 Feb | **Not applied, all deepened:** P04 Jan -15% / Feb -10%; P20 3-5 Jan -15%, 17-27 Jan -10%; P13 Jan -10% (15-24 Jan £1,535 on each twin); P05 11-25 Feb -8% (13-15 Feb £395 / £371 / £370) | logs; raw |
| P11 3-14 Jan -10% -> -5% | **Not applied** (no P11 entry). The -10% is still in the reason read. 3-14 Jan 12 n **£1,712** (+£13, engine) | logs; reason P11 5 Jan |
| OBA Market Driven on P05 / P20 / P04 | **Not applied.** All three are still **"Aggressive"**: 0-15 days -30% at 10% occupancy to 0% at 100%; 16-30 days -20% to +10%; 31-60 days -15% to +20% | `get_customizations` 3166592 / 3547481 / 3562176 |
| Gap-fill (t-gapfill-2012) | **Partly, as a side effect:** P20 20-21 Feb min 3 -> 2 (proposal: 20 Feb min 2 / 21 Feb min 1); P06 11 Jan min 2 (proposal 11 Jan min 2 / 12 Jan min 1). Neither is complete: 21 Feb (P20) and 12 Jan (P06) still can't be sold as an arrival | logs; raw |

**H3. P13 twins are now priced identically on 16 open nights: 14-28 Jan and 28 Feb** (e.g. 15 Jan £153 / £153; 15-24 Jan £1,535 on each).
- **Policy** (`listing_facts.P13.twin_listings`): the two Airbnb listings must keep slightly different prices, or Airbnb blocks them as duplicates.
- **Cause:** 3090701 copies the parent DSOs (C1, H2), and on these dates the uncustomized prices are equal too.
- The gap is elsewhere: 3-13 Jan £124-£131 vs £149-£157 (£25-£26 apart; yesterday £28).
- **Check in PriceLabs:** 3090701 > DSO parent link (t-p13-parent-2712).

**H4. OBA is still -20% on SEG, P11 and P04** (live reason reads; no booking on these dates):
- **SEG 5 Jan £242:** seasonality -27% (£329), OBA -20% (£263), DSO -8% (£242). nhood occupancy 31%.
- **P11 5 Jan £145:** seasonality -30% (£201), OBA -20% (£161), DSO -10% (£145). Min 2.
- **P04 12 Jan £112:** seasonality -15%, demand -3% (£165), last-minute -0%, OBA -20% (£132), DSO -15% (£112). nhood occupancy 10%.
- Stacked on OBA -20%, the new DSOs take P04 to 0.68x and SEG to 0.74x of the market-adjusted price.
- **Check in PriceLabs:** Customizations > Occupancy Based Adjustment on SEG, P11, P04 (the question to PriceLabs support is still open).

**H5. Engine moves with no log entry** (29 -> 30 Dec, open on both days, outside the saved ranges):
- **P12 +£302 on 22 nights** (uncustomized +£845). 14-19 Jan +£19 to +£23 a night and 20-27 Feb +£21 to +£37: the runs next to the new 31-night stay. 6-12 Jan -£9 to -£12 a night; 13 Jan £180 -> £189.
- **P20 +£70:** 6-7 Jan £202 / £196 -> £206 / £206; 28-30 Jan +£6 to +£9; 18-19 Feb £251 / £255 -> £267 / £273.
- **P05 -£56:** mostly 27 Feb £469 -> £420.
- **EW13 -£20:** 27 Feb £230 -> £217.
- **P11 -£8 on 36 nights** (uncustomized +£145): 29 Jan £206 -> £185 (-£21). P11 refreshed at 06:37:41Z after the 15-18 Jan sale.
- **27 Feb fell on the twins (£219 -> £178 / £176) and SEG (£379 -> £300),** with the uncustomized price down by the same amount. This was 27 Feb's last day as the file edge (inference: the far-edge step).
- P04's 14 Jan and 26-28 Jan rose £22 a night (£123 -> £145; £124 -> £146), with the uncustomized up £17-£19. These nights border the new 21-26 Jan stay. They sit inside a saved range, but the move is not the -15%.
- P14: no move (60 / 60 at £536).

### MEDIUM

**M1. Push freshness (rule: over 24 h or sync_on false = critical).**
- **At the 06:54:03Z snapshot, no Smoobu listing was over 24 h:**
  - P14 23h53m10s (due about 07:01Z)
  - P12 23h06m29s
  - Vrbo P11 23h16m04s, Vrbo P12 22h22m46s
  - The save-pushed listings 8h42m-8h48m
- **P02 Vrbo:** 308 days (last push 24 Feb 2026 07:31:33Z). P02 is an intentional block (t-p02-vrbo).
- **sync_on is True on all 23 listings** (`listings.csv`).
- **Refresh rule (t-pl-push-1811, day 43):**
  - 3 intervals in the 29 -> 30 Dec job were just over 24 h: P02 24h04m28s, P03 24h01m15s, P14 24h01m44s (29 Dec).
  - Vrbo P11 ran 24h40m53s (28 -> 29 Dec).
  - The 30 Dec batch was 23h40m-23h47m, so earlier, not later.
  - The save pushes reset nine listings to 29 Dec 22:06-22:11Z, so their next 24-hour line is tonight.
- **Morning wave:** P14 pushed at 06:58:55Z (23h58m02s), so it is not stale. P12 is due about 07:47Z.

**M2. Sync on the other listings: 0 open nights differ by more than £2** (`prices.csv`): P11 48, P13 3064856 57, P05 38, P14 60, P06 19, P20 31, P04 48.
- **Can't be verified:** 3090701 (57 open), SEG (58), EW13 (21) and EW19 (8) have no Smoobu column, and P03 is on Channex.
- P01, P02 and P07-P10 have 0 open nights.

**M3. Floor and ceiling** (60-night files; the 180-night share is NOT CHECKED)
- **P14: 60 / 60 at the £536 minimum (100%).** Special setup: numbers only.
- **P06: 0 / 19 at the new £185 minimum** (yesterday: 1 / 19 at £200). 5 nights sit below the old floor (C2).
- Every other listing: 0 at min and 0 at max.

**M4. Base vs market** (`data/snapshots/2026-12-29/market.csv`, bedroom-matched; average over open nights 31 Dec-29 Jan)

| Listing | Base | P50 | P75 | Base vs P50 | Base vs P75 | Avg open (n) | Avg vs P50 | Nights under P25 |
|---|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 174 | 207 | +69.5% | +42.5% | none open | - | - |
| P12 | 299 | 204 | 242 | +46.6% | +23.6% | £199.07 (14) | -2.4% | 0 |
| P20 | 330 | 249 | 319 | +32.5% | +3.4% | £223.57 (14) | -10.2% | 2 |
| P13 | 270 | 214 | 258 | +26.2% | +4.7% | £144.04 / £154.37 (27) | **-32.7% / -27.9%** | 27 / 27 |
| SEG (3-bed) | 450 | 389 | 492 | +15.7% | -8.5% | £241.82 (28) | **-37.8%** | 27 |
| P04 | 200 | 174 | 223 | +14.9% | -10.3% | £126.72 (18) | **-27.2%** | 11 |
| P05 (4-bed) | 580 | 562 | 690 | +3.2% | -15.9% | £323.44 (16) | **-42.4%** | 16 |
| P11 | 286 | 288 | 330 | -0.7% | -13.3% | £153.71 (24) | **-46.6%** | 24 |
| P06 | 357 | 418 | 527 | -14.6% | -32.3% | £222.50 (18) | **-46.8%** | 18 |

- P01-P03, P07-P10 and P14 have no market row: UNKNOWN (`market.csv`).
- **Recommended base moved** on P05 (546 -> 580, equal to base), P12 (290 -> 299) and P11 (277 -> 284). No base changed.
- P13, P05 and SEG moved further below P50 than yesterday (-27.4% -> -32.7%, -38.5% -> -42.4%, -35.7% -> -37.8%), mainly from C1.

**M5. Min stay** (raw 30 Dec; policy: 2-3 nights, 5 from 2+ months ahead, 7 from 4+ months)
- **Can't be sold as an arrival** (the minimum is longer than the open run):
  - **New today:** P12 19 Jan (£210, min 2, 1-night gap before the 20 Jan arrival); P11 14 Jan (£142, min 2, 1-night gap before the 15 Jan sale); P04 20 Jan (£164, min 2, created by C3) and 14 Jan (£145, min 3, run 13-14 Jan)
  - **Carried:** P20 7 Jan (£206, min 2), 30 Jan (£250, min 2), 21 Feb (£254, min 2); P06 12 Jan (£196, min 2), 29-30 Jan (£234 / £231, min 3); P05 11 Jan (£314, min 2), 27-28 Jan (£338 / £349, min 3), 5 Feb (£413, min 2); P11 30-31 Jan (£220 / £176, min 3); P04 13 Jan (£114, min 3 rule)
- **Gap-fill (t-gapfill-2012) would sell:**
  - P12 19 Jan min 1
  - P11 14 Jan min 1; 30 Jan min 2 / 31 Jan min 1
  - P20 7 Jan, 30 Jan and 21 Feb min 1
  - P06 12 Jan min 1; 29 Jan min 2 / 30 Jan min 1
  - P05 11 Jan, 28 Jan and 5 Feb min 1; 27 Jan min 2
  - P04 is held at 3 nights by its own rule, so no change is proposed. `kpi_pack` gaps is empty on every ref.
- **Min stay changed by the saves:**
  - P13 3-14 Jan 2 -> 3 and the February weekends 4 -> 3 (both twins)
  - P20 3-5 Jan 2 -> 3, 20-21 Feb 3 -> 2
  - P06 11-12 Jan 3 -> 2
  - P04 18-20 Jan 3 -> 2
- **Min 4+ on open nights inside 2 months:** P04 27 (Feb min 4, against its 3-night rule), P14 26 (special setup), SEG 12, P20 11, P05 2, EW19 2. The P13 twins are now 0 (was 11 each).
- **Min 1:** P20 16 Jan £300 (+50% DSO).
- P20's min-stay profile and P05's beyond-180-day minimum were not re-read today (carried from 28 Dec: weekend 4 within 90 days; 10 nights beyond 180 days).

**M6. Listing hygiene** (`listing_data` vs `data/id_map.json`). Unchanged since yesterday: 23 listings, all push on, none hidden.
- **P02 Vrbo:** push on, last push 24 Feb 2026. Keep or remove (t-p02-vrbo)?
- **Vrbo copies push separately:** P11 (29 Dec 07:37:59Z), P12 (08:31:17Z), P13 (22:09:33Z, after the copied saves). Are they live on Vrbo?
- **P13 3090701 is still a DSO child of 3064856** (H3). Is that link intended?
- **Same coordinates:** EW13 / EW19 are two flats at one address; P13 is one flat listed twice (policy).
- **P03** is priced via Channex (id_map `confidence: check`).
- **Not in PriceLabs:** the 3 `_unmatched` Marylebone Vrbo ids, and the 7 `pricelabs_other` ids (P01 / P08 / P09 / P10 Channex, P04 Vrbo, two P13 Vrbo copies).
- **P15-P19:** no PriceLabs listing (t-unmapped).
- **SEG, EW13 and EW19** are in PriceLabs but not in id_map.
- **P04 1455 (day 61):** no PriceLabs listing, so PriceLabs can't close it. P04 3562176 shows no `channel_listing_details`, so whether 1657 is linked is NOT CHECKED here.

**M7. Min / base / max vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 07:42Z, so out of date)
- **New difference:** P06 min 185 vs pack 200.
- Carried:
  - Min P14 536 vs 400 (special setup).
  - Base differs on P01, P04, P05, P06, P09, P11, P12, P13 and P14.
  - The pack's "high" column is below the PriceLabs max everywhere. No night is at the max.
  - P20, SEG, EW13 and EW19 are not in the pack.

**M8. Overrides that pin prices or floors**
- All 31 new rows are percentages, except P20 20-21 Feb (min stay only).
- **Pins:**
  - P20 16 Jan +50% min 1 (£300)
  - P14 £536 floor (60 / 60)
- The P06 £200 pin on 10 Jan is gone: the floor was cut (C2).

### Morning wave (one `get_listing_data` call, my last call; evidence only)
- **Read at about 07:04Z.** All 23 listings: push on, none hidden. min / base / max are the same as the snapshot (P06 min 185).
- **One change since the 06:54:03Z snapshot: P14 pushed at 30 Dec 06:58:55Z** (refresh 06:58:54Z). Its interval from 29 Dec 07:00:53Z was **23h58m02s**, so P14 is **not stale**: it pushed 4m55s after the snapshot and inside 24 h. The snapshot's 60 / 60 nights at £536 stand; whether this push changed any Smoobu rate is NOT CHECKED.
- **Not yet pushed at the read, but not yet due:**
  - P12: 29 Dec 07:47:34Z, about 23h16m at the read, due about 07:47Z. **H1's £398 gap stays open until it pushes.** Re-read P12 and the Smoobu 14 Jan / 20 Feb rates after 08:00Z.
  - Vrbo P11: 29 Dec 07:37:59Z
  - Vrbo P12: 29 Dec 08:31:17Z
- **Save-pushed on 29 Dec 22:06-22:11Z, no push this morning:** P13 x2, Vrbo P13, P05, P06, P20, P04, SEG, EW13, EW19.
- **Already in today's job before the snapshot:** P02 00:12:15, P03 Channex 05:08:07, P09 06:14:53, P08 06:32:51, P07 06:34:12, P10 06:34:21, P01 06:34:24, P11 06:37:42.
- P02 Vrbo: 24 Feb 2026 07:31:33Z, unchanged.
- **Read coincidence:** none of my calls touched P14 or P12. Other agents' call times are NOT CHECKED.

```json
{"findings":[
{"ref":"P05 SEG P13 P06 P04 EW19 P20 EW13","severity":"critical","finding":"Reyhan's login, one IP address, 29 Dec 22:05:25-22:11:34Z: 31 listing log entries, 0 group, 0 account. All deepen PriceLabs discounts, against every open proposal: P05 4-7 Jan -20%, 10-11 Jan -10%, 21-28 Jan -20%, 2-3 Feb -12%, 11-25 Feb -8% (-£803); SEG 2-30 Jan -8% (was -5%), 31 Jan-28 Feb -6%, Mar -2% (-£544); P13 3-31 Jan -10% min 3 and Feb -8% min 3, copied to 3090701 and Vrbo (-£530 / -£466); P06 -8% / -5% plus min 200->185 (-£162); P04 4-31 Jan -15%, 18-20 Jan -5% min 2, Feb -10% min 4, Mar -2% (-£136 net); EW19 21 Feb-31 Mar -5% (-£99); P20 3-5 Jan -15%, 17-27 Jan -10%, 1-17 Feb -8%, 20-21 Feb min 2 (-£77); EW13 Mar -2%. Total -£2,817 on the saved ranges in the 60-night files (engine included). Confirm or revert","source":"get_user_logs listing/group/account from 2026-12-29; raw/prices_*.json 29 vs 30 Dec"},
{"ref":"P06","severity":"critical","finding":"MIN PRICE 200 -> 185 saved by Reyhan's login 29 Dec 22:07:53Z (one IP address), pushed 22:08:13Z, 12 s after the P06 DSOs were deepened from -2% to -8% / -5%. 5 of 19 open nights are now below the old £200 floor (6 Jan £197, 7 Jan £196, 10 Jan £187, 11 Jan £194, 12 Jan £196; £30 in total). P06 is a policy intentional block and the reopening (a-p06-reopen-0912, day 22) is undecided. Pack min is 200. Confirm or revert","source":"get_user_logs; listings.csv; raw/prices_3288517.json; policy.json; build/properties.py"},
{"ref":"P04","severity":"critical","finding":"18-20 Jan DSO -5% with min stay 2 (22:09:29Z) on a 3-night gap between the 15-18 Jan stay and the new 21-26 Jan stay (£160 / £160 / £164), against the policy 'never open for fewer than 3' (price_changes 24 Oct). 20 Jan can't be sold as an arrival. Confirm or revert","source":"get_user_logs; raw/prices_3562176.json; policy.json"},
{"ref":"P12","severity":"high","finding":"Sync: PriceLabs above Smoobu by £20-£37 on 14 open nights, £398 in total: 14-19 Jan (+£127) and 20-27 Feb (+£271). P12 refreshed 29 Dec 22:04:36Z (no log entry; the 20 Jan-20 Feb stay is now Booked), but its last push is 29 Dec 07:47:34Z, still unpushed at the 07:04Z read. kpi_pack does not check P12 (sync_issues empty, bounds null). Causes not chosen: refresh not pushed yet (most likely by timestamps), push failure, manual Smoobu rate, DSO (none logged)","source":"prices.csv 2026-12-30; raw/prices_2699998.json; get_listing_data 07:04Z; kpi_pack.json"},
{"ref":"Portfolio","severity":"high","finding":"No proposal applied as proposed: SEG -5% revert (now -8%); a-reyhan-2812 P05 / EW13 8-22 Feb 0% (EW13 still -5%, £3,036) / P20 16 Jan +50% (£300 min 1) not done; t-p13-parent-2712 not done (3090701 rows overwritten by parent copies 22:05:37Z / 22:05:46Z); P11 3-14 Jan -10% still live (£1,712); a-discount-cut nothing removed; OBA still Aggressive on P05 / P20 / P04; P13 Monthly and 1455 not visible in PriceLabs; P12 / P06 decisions not taken. Gap-fill partly: P20 20-21 Feb min 2, P06 11-12 Jan min 2","source":"get_user_logs; get_customizations 3166592/3547481/3562176; get_listing_date_overrides 3090701; raw"},
{"ref":"P13","severity":"high","finding":"Twins priced identically on 16 open nights (14-28 Jan and 28 Feb; 15-24 Jan £1,535 each), against policy listing_facts.P13 (keep prices slightly different). 3-13 Jan is £25-£26 apart","source":"raw/prices_3064856.json, prices_3090701.json; policy.json"},
{"ref":"SEG P11 P04","severity":"high","finding":"OBA still -20%: SEG 5 Jan £242 (seasonality -27%, OBA -20%, DSO -8%); P11 5 Jan £145 (seasonality -30%, OBA -20%, DSO -10%); P04 12 Jan £112 (seasonality -15%, demand -3%, OBA -20%, DSO -15%; 0.68x the market-adjusted £165)","source":"get_listing_prices reason=true"},
{"ref":"P12 P20 P05 P11 EW13 P13 SEG","severity":"high","finding":"Unlogged engine moves (29 -> 30 Dec, outside saved ranges): P12 +£302 (uncustomized +£845; 14-19 Jan and 20-27 Feb next to the new stay); P20 +£70 (6-7 Jan, 28-30 Jan, 18-19 Feb); P05 -£56 (27 Feb £469 -> £420); EW13 -£20; P11 -£8 (29 Jan £206 -> £185); 27 Feb far-edge fall on the twins (£219 -> £178 / £176) and SEG (£379 -> £300); P04 14 Jan and 26-28 Jan +£22 (next to the new 21-26 Jan stay)","source":"raw/prices_*.json 29 vs 30 Dec"},
{"ref":"Portfolio","severity":"medium","finding":"Push waves: (a) 29 Dec 07:00:53-08:31:17Z automatic; (b) 22:06:03-22:11:54Z save-triggered (each push 17-31 s after that listing's last save; Vrbo P13 3m47s; P04 and EW19 pushed a second time); P12 refresh 22:04:36Z with no push; (c) 30 Dec 00:12-06:37Z automatic, about 13-14 min earlier than 29 Dec. P14 pushed 30 Dec 06:58:55Z (23h58m02s), not stale. No Smoobu listing over 24 h at the snapshot or the 07:04Z read; P02 Vrbo 308 days (intentional block). sync_on True on all 23","source":"raw/listing_data.json 29/30 Dec; get_listing_data 07:04Z; get_user_logs"},
{"ref":"Portfolio","severity":"medium","finding":"Sync 0 over £2 on P11, P13 3064856, P05, P14, P06, P20, P04 (unverifiable: 3090701, SEG, EW13, EW19, P03 Channex). Floor: P14 60/60 at £536 (special setup); P06 0/19 at £185; no night at max. Avg open 31 Dec-29 Jan vs P50 (29 Dec market.csv): P06 -46.8%, P11 -46.6%, P05 -42.4%, SEG -37.8%, P13 -32.7% / -27.9%, P04 -27.2%, P20 -10.2%, P12 -2.4%","source":"prices.csv; raw; data/snapshots/2026-12-29/market.csv"},
{"ref":"P12 P11 P04 P20 P06 P05","severity":"medium","finding":"Unsellable arrivals: new P12 19 Jan £210 min 2, P11 14 Jan £142 min 2, P04 20 Jan £164 min 2 and 14 Jan £145 min 3; carried P20 7 Jan / 30 Jan / 21 Feb, P06 12 Jan / 29-30 Jan, P05 11 Jan / 27-28 Jan / 5 Feb, P11 30-31 Jan. Min 4+ inside 2 months: P04 27, P14 26, SEG 12, P20 11, P05 2, EW19 2 (P13 now 0)","source":"raw/prices_*.json 2026-12-30"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 P04 P06","severity":"medium","finding":"Hygiene unchanged: 23 listings, push on; P02 Vrbo 308 d; Vrbo copies push separately; 3090701 DSO child of 3064856; EW13 / EW19 same coordinates; P03 via Channex; 3 _unmatched and 7 pricelabs_other ids absent; SEG / EW13 / EW19 not in id_map; P15-P19 no listing; 1455 day 61 no PriceLabs listing; P04 has no channel_listing_details. Info pack (3 Nov) out of date; new difference P06 min 185 vs 200","source":"get_listing_data; data/id_map.json; build/properties.py"}
],
"gaps":["180-night floor/ceiling NOT CHECKED (60-night files)","March DSOs (P04, SEG, EW13 -2%; EW19 -5%) outside the price files: effect NOT CHECKED","P12 22:04:36Z refresh cause and whether the 07:47Z push closes the £398 gap NOT CHECKED (re-read after 08:00Z)","No Smoobu column for 3090701, SEG, EW13, EW19; P03 Channex","Reason reads only on SEG 5 Jan, P11 5 Jan, P04 12 Jan; DSOs read only on 3090701; OBA customization only on P05 / P20 / P04","market.csv is the 29 Dec file (no 30 Dec pull); get_listing_neighborhood_market not called","1455 / 1657 status, P13 Airbnb Monthly and Booking.com plans not visible in PriceLabs","Whether P14's 06:58:55Z push changed any Smoobu rate NOT CHECKED","Engine-move causes (OBA, booking-adjacent repricing, far-edge step) are inference","Other agents' PriceLabs call times NOT CHECKED"]}
```

Data gaps:
1. The 180-night floor/ceiling share is NOT CHECKED: the files cover 60 nights.
2. Reyhan's March rows (P04, SEG and EW13 -2%; EW19 -5% to 31 Mar) are outside the price files, so their effect is NOT CHECKED.
3. The cause of P12's 29 Dec 22:04:36Z refresh is NOT CHECKED. Whether the push due about 07:47Z closes the £398 gap is not known at my 07:04Z read: re-read after 08:00Z.
4. There is no Smoobu column for 3090701, SEG, EW13 or EW19, so their sync can't be verified. P03 is on Channex.
5. I made reason reads on three dates only, DSO reads on 3090701 only, and OBA customization reads on P05, P20 and P04 only.
6. The market data is the 29 Dec `market.csv`. There is no 30 Dec pull, and I did not call `get_listing_neighborhood_market`.
7. The 1455 / 1657 status, the P13 Airbnb Monthly discount and the Booking.com plans are not visible in PriceLabs.
8. Whether P14's 06:58:55Z push changed any Smoobu rate is NOT CHECKED.
9. The causes of the engine moves are inferences.
10. Other agents' PriceLabs call times are NOT CHECKED.
