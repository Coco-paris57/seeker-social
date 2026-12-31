## PriceLabs audit (D = 2026-12-31)

**Sources**
- Snapshot `data/snapshots/2026-12-31/`: `prices.csv` with the stored Smoobu rates (written 06:54:46Z), `raw/prices_<id>.json` (1 Jan-1 Mar 2027), `listings.csv`, `pl_kpis.csv`, `raw/listing_data.json` (written 06:53:52Z).
- Day-on-day: `data/snapshots/2026-12-30/raw/`, on the overlap 1 Jan-28 Feb.
- Market: `data/snapshots/2026-12-30/market.csv`, one day old. There is no 31 Dec `market.csv`, and `kpi_pack.missing.market` = "empty".
- **Live PriceLabs reads today.** All read-only, one call per message:
  - `get_user_logs`: listing, group and account from 30 Dec, plus one control read of listing logs from 29 Dec.
  - `get_pms_reservations`: P12, stays 20 Jan-20 Feb.
  - `get_listing_prices`: P12 14 Jan-28 Feb. With reason: SEG 5 Jan, P11 5 Jan, P04 14 Jan, P13 3064856 14 Jan, P20 16 Jan, P06 21 Jan.
  - `get_customizations`: OBA on P04, P05 and P20; OBA and booking recency on P13 3064856.
  - `get_listing_data`, as my last call.
  - No write, sync, refresh or nudge tool was called.

### Activity log from 30 Dec 00:00Z: 0 listing, 0 group, 0 account entries
- All three log types return `total: 0` for 30-31 Dec. The control read from 29 Dec returns `total: 31`, so the endpoint works and the empty result is real.
- **Nobody has saved anything in PriceLabs since Reyhan's last save at 29 Dec 22:11:34Z.** No override was removed, and no min, base or max was changed by a person.
- `listings.csv` agrees. Every min, base and max is the same as on 30 Dec (P06 min is still 185).
- **Nothing to "confirm or revert" is new today.** The 31 rows saved on 29 Dec are all still live (C2).

### Push waves since yesterday's pull
**(a) 30 Dec 06:58-07:27Z: automatic.**
- P14 06:58:55Z.
- P12 refresh 07:26:54Z / push 07:26:55Z.
- Vrbo P12 refresh 07:21:58Z / push 07:26:42Z.
- No log entry for any of them.

**(b) 30 Dec 08:32:14-08:54:30Z: not saves. Whether it was the automatic job or a manual refresh is NOT CHECKED.**

| Listing | Refresh (Z) | Push (Z) | Hours since its 29 Dec save-push |
|---|---|---|---|
| P06 | 08:32:14 | 08:32:15 | 10h24m |
| P20 | 08:32:25 | 08:32:26 | 10h23m |
| P04 | 08:32:26 | 08:32:27 | 10h22m |
| SEG | 08:32:40 | 08:32:41 | 10h22m |
| EW13 | 08:32:54 | 08:32:55 | 10h21m |
| EW19 | 08:32:55 | 08:32:56 | 10h21m |
| P13 3064856 | 08:36:53 | 08:36:54 | 10h31m |
| P13 3090701 | 08:36:57 | 08:36:58 | 10h31m |
| P05 | 08:36:57 | 08:36:58 | 10h30m |
| Vrbo P13 | 08:49:34 | 08:54:30 | 10h45m |

- **Facts:**
  - There is no log entry of any type, so these were not saves.
  - These are exactly the nine listings (plus Vrbo P13) that Reyhan's 29 Dec 22:05-22:11Z saves had pushed.
  - None of them pushed in the 30 Dec early-morning job.
  - **PriceLabs records the P12 cancellation at 30 Dec 08:36:53Z** (`cancelled_on`, `get_pms_reservations`). That is the same second as the P13 3064856 refresh, inside this wave.
- **Not chosen without evidence:**
  - (1) the daily job ran these listings later because they had been pushed late on 29 Dec;
  - (2) a reservation sync re-ran them;
  - (3) a manual "Sync Now" or refresh, which is not among the logged action types.
- Whatever triggered it, **this wave moved prices.** It is the source of most of the unlogged engine moves in H3.

**(c) 31 Dec 00:10-06:52Z: automatic, no save.**

| Listing | Push (Z) | Interval since last push |
|---|---|---|
| P02 | 00:10:58 | 23h58m43s |
| P03 Channex | 04:37:44 | 23h29m37s |
| P07 | 05:57:31 | 23h23m19s |
| P10 | 05:57:34 | 23h23m13s |
| P01 | 05:57:44 | 23h23m20s |
| P11 | 06:01:10 | 23h23m28s |
| P08 | 06:12:42 | 23h39m51s |
| **P09** | 06:19:52 | **24h04m59s** |
| Vrbo P11 | 06:30:01 | 46h52m02s since the last push I can see (29 Dec 07:37:59Z). A push on 30 Dec in between is NOT CHECKED |
| P14 | 06:52:33 | 23h53m38s (from 30 Dec 06:58:55Z) |

The early-morning job ran about 20-37 minutes earlier than on 30 Dec (P07, P10, P01, P11).

---

### CRITICAL

**C1. P12: PriceLabs has recorded the cancellation, but its calendar still treats the 31 cancelled nights as booked.** It has not re-opened or re-priced them.
- **Reservation feed** (`get_pms_reservations`, P12 2699998):
  - Booking.com, 20 Jan-20 Feb, 31 nights, booked 29 Dec 17:29Z.
  - `booking_status: cancelled`, `cancelled_on: 2026-12-30T08:36:53Z`.
  - Rental revenue £2,542.61, which is the £3,051.13 room / 1.2 (ex-VAT).
  - Smoobu `reservations.csv` 31 Dec: status cancelled.
- **Calendar** (raw 31 Dec, and a live `get_listing_prices` read at about 06:58Z):
  - `last_refreshed_at` is still 30 Dec 07:26:54Z. That is **69 minutes before** PriceLabs recorded the cancellation.
  - 20 Jan (Check-In) through 19 Feb are still "Booked", with ADR £82.02 and `user_price` -1.
  - P12 has not refreshed since. It was not in wave (b), and it was not in this morning's job before the snapshot.
- **Effect:**
  - **next_30 53% / next_60 63% are overstated** (`listing_data` and `pl_kpis` 31 Dec; the Vrbo P12 copy shows the same).
  - My estimate, counting the Booked nights in the files: without the stay, P12 has 6 booked nights (31 Dec-5 Jan) out of 30 / 60, which is **about 20% / 10%**.
  - The 31 nights are not being priced as open nights. Open-night factors such as OBA and last-minute logic are not applied.
  - In Smoobu they hold the rates that the 07:26:55Z push wrote for them: **£7,017 in total**, £213-£255 a night. On 30 Dec the Smoobu total for the same nights was £6,302.
  - Whether these nights are open for sale in Smoobu and on the channels is NOT CHECKED. That needs a Smoobu GET of availability.
- **Effect on handback:** P12 is no longer committed to 20 Feb (a-p12-handback-0412, day 28). In the 1 Jan-1 Mar file, P12 has 24 open nights now, or 55 once the 31 re-open.
- **Freshness:**
  - At the 06:53:52Z snapshot, P12's last push was 23h26m57s old. It crosses 24 h at **31 Dec 07:26:55Z**.
  - If no push follows by then, it is critical under the freshness rule. See the Morning wave section.
- **Check in PriceLabs:** P12 2699998 > Calendar, 20 Jan-19 Feb. These should show open and priced after the next refresh. Check whether the refresh or push due about 07:27Z happened, and re-read occupancy_next_30 / 60.
- **Check in Smoobu:** P12 availability for 20 Jan-19 Feb.

**C2. Reyhan's 29 Dec saves are all still live, and nothing confirms or reverts them** (a-reyhan-3012; 0 log entries since). Confirm or revert, for Corentin:
- **P06 minimum price 185** (was 200; saved 29 Dec 22:07:53Z).
  - `listings.csv` 31 Dec min 185; pack min 200.
  - **5 of 19 open nights are below £200:** 6 Jan £199, 7 Jan £198, **10 Jan £191**, 11 Jan £196, 12 Jan £198. That is £18 below £200 in total (yesterday £30).
  - P06 is a policy `intentional_blocks` flat, and its reopening is still undecided (a-p06-reopen-0912, day 23).
- **P04 18-20 Jan min stay 2** (saved 22:09:29Z). It goes against the policy's P04 "never open for fewer than 3".
  - Raw 31 Dec: 18 / 19 / 20 Jan min 2, at £158 / £158 / £162.
  - 20 Jan still can't be sold as an arrival.
- **The other 29 deeper rows** are all still in the reason reads:
  - SEG 5 Jan DSO -8%
  - P11 5 Jan -10% (from before 29 Dec)
  - P04 14 Jan -15%
  - P13 3064856 14 Jan -10%
  - P06 21 Jan -5%
  - P20 16 Jan +50% min 1 (from before 29 Dec)
- **Check in PriceLabs:**
  - P06 3288517 > Min Price.
  - P04 3562176 > DSO 18-20 Jan, min stay.
  - DSOs dated 29 Dec 22:05-22:11Z on P05, P06, P20, P04, SEG, EW13, EW19, P13 3064856 and 3090701.

### HIGH

**H1. Proposals: applied or not.** No proposal was applied. There are no saves at all since 29 Dec 22:11:34Z.

| Proposal | Status 31 Dec | Evidence |
|---|---|---|
| (1) Barking: block 1455 on 2-4 / 14-20 / 21-26 Jan; why 1657 is gone | **Not visible in PriceLabs.** 1455 and 1657 have no PriceLabs listing, and P04 3562176 still has no `channel_listing_details`. In PriceLabs, 2-3 Jan, 15-17 Jan and 21-25 Jan are Booked | `listing_data`; raw `prices_3562176` |
| (2) a-reyhan-3012: confirm or revert the 31 saves; P06 min 200 -> 185; P04 18-20 Jan min 2 | **Neither confirmed nor reverted** (C2) | logs; `listings.csv`; raw |
| (3) P12 decision | **No PriceLabs action.** The stay that drove "committed to 20 Feb" is cancelled (C1) | logs; `get_pms_reservations` |
| (3) P06 reopening and floor | **Not decided.** Floor still £185 | `listings.csv` |
| (4) Undo the cuts the comps reject | **Not applied:** P05 Jan / Feb still -20% / -12% / -8%; SEG 2-30 Jan still -8% (5 Jan £243); P04 4-14 Jan still -15% (14 Jan £115), Feb -10% min 4; **P20 3-5 Jan still min 3** (£204 / £199 / £191; proposal was 0%, min 2); **P20 16 Jan still +50% min 1** (£267); P20 24-27 Jan still in the -10% row; P13 15-23 Jan still -10% (£1,381 on each twin) | logs; raw; reason reads |
| (5) OBA -20% on SEG / P11 / P04 / P13 | **Still on, and stronger on P13** (H2) | reason reads |
| (5) OBA Market Driven on P05 / P20 / P04 | **Not applied.** All three are still **"Aggressive"** (0-15 days -30% at 10% occupancy to 0% at 100%; 16-30 days -20% to +10%; 31-60 days -15% to +20%). P13 3064856 is Aggressive too | `get_customizations` 3562176 / 3166592 / 3547481 / 3064856 |
| a-discount-cut (P11 3-14 Jan -10% -> -5%) | **Not applied.** P11 5 Jan DSO -10%, £146. 3-14 Jan 12 nights £1,718 | reason P11 5 Jan; raw |
| t-p13-parent-2712: untick copy-to-children on 3090701 | **No save, so no change.** Twins identical on 16 nights (H4) | logs; raw |
| t-p13-monthly25-0512: both P13 Monthly to 20%; P05 Apr / P20 17-22 Jan Airbnb breakdowns; Smoobu Airbnb rules | **Not visible in PriceLabs** (Airbnb / Smoobu settings) | - |

**H2. Occupancy-based adjustment (OBA) is still on, and P13 is now at -30% on near dates** (reason reads, live, against the 30 Dec 08:32-08:36Z refresh)

| Listing / date | Price | Factor chain | Share of the market-adjusted price |
|---|---|---|---|
| SEG 5 Jan | £243 | seasonality -27% (£328), OBA **-20%** (£264), DSO -8% | 0.74x |
| P11 5 Jan | £146 | seasonality -30% (£201), demand +1% (£202), OBA **-20%** (£162), DSO -10% | 0.72x |
| P04 14 Jan | **£115** (was £145) | seasonality -17%, demand +2% (£169), OBA **-20%** (£135), DSO -15% | 0.68x |
| **P13 3064856 14 Jan** | **£131** (was £150) | seasonality -19%, demand -0% (£219), **OBA -30%** (£154), booking recency -5% (£145), DSO -10% | **0.60x** |
| P20 16 Jan | **£267** (was £300) | seasonality -27%, demand +3% (£247), **orphan day -20%** (£198), OBA -10% (£178), DSO +50% | 1.08x |
| P06 21 Jan | **£226** (was £253) | seasonality -29%, demand +4% (£265), **OBA -10%** (£238), DSO -5% | 0.85x |

- P04's "-20% to 13 Jan" now reaches 14 Jan. That fits 14 Jan moving into the 0-15-day band (inference). It cost 14 Jan £30.
- P13's -30% is the Aggressive 0-15-day step at 10% occupancy. P13 next_30 fell 17% -> 13%.
- P13's booking recency is "default": a gradual discount of 5-15% when there are no bookings for 15-45 days, applied to the next 30 days.
- **Check in PriceLabs:** Customizations > Occupancy Based Adjustment on SEG, P11, P04, P13 3064856 / 3090701, P05 and P20. Also Booking Recency Factor on P13. The question to PriceLabs support (t-pl-1819dec-0412) is still open.

**H3. Unlogged engine moves: -£1,225 list on open nights, 30 -> 31 Dec** (open on both days, 1 Jan-28 Feb). There was no save, so all of it is the engine. Most comes from the 30 Dec 08:32-08:36Z refresh (wave b).

| Listing | List change (open nights) | Uncustomized | Main runs |
|---|---|---|---|
| EW13 | **-£253** (21 n) | -£124 | 8-27 Feb -£10 to -£14 every night; 28 Feb £199 -> £179 |
| P20 | **-£208** (31 n) | -£105 | 16 Jan £300 -> £267 (orphan -20%, OBA -10%); 22-29 Jan -£18 to -£25 a night (-£170 on 8 n) |
| P06 | **-£178** (19 n) | -£26 | 21-28 Jan -£24 to -£27 a night (-£205 on 8 n; OBA now -10%); 29 Jan £234 -> £245; 6-12 Jan +£2 to +£6 |
| P13 3090701 | -£145 (57 n) | -£168 | 3-13 Jan -£5 / -£6 a night; 28-29 Jan -£10 / -£9; 28 Feb £197 -> £164 |
| P04 | -£118 (48 n) | -£160 | **14 Jan £145 -> £115**; 29 Jan £128 -> £148; 28 Feb £150 -> £127; other nights -£1 to -£3 |
| P13 3064856 | -£102 (57 n) | -£128 | **14 Jan £150 -> £131**; 28-29 Jan -£10 / -£11; 28 Feb £197 -> £166 |
| SEG | -£88 (58 n) | -£96 | 28 Feb £300 -> £243; 8 Feb £266 -> £255 |
| P12 | -£60 (23 n) | -£24 | 20-27 Feb -£9 to -£11 a night; 28 Feb £227 -> £241 |
| P05 | -£59 (38 n) | -£57 | 28 Feb £434 -> £389; other nights within £4 |
| P11 | -£27 (48 n) | -£99 | 30 Jan £220 -> £194; 8 Feb £190 -> £184 |
| EW19 | +£13 (8 n) | +£13 | 28 Feb £198 -> £218 |
| P14 | £0 (59 n) | -£320 | held at the £536 floor |

- **28 Feb fell on most listings** (twins, SEG, P05, P04, EW13), with the uncustomized price falling by similar amounts. It was 28 Feb's last day as the file edge: the far-edge step, as with 27 Feb yesterday (inference).
- **Smoobu now holds all of these.** `prices.csv` shows Smoobu = PriceLabs on every checkable open night, so the 08:32-08:36Z pushes delivered them.
- **Check in PriceLabs:** Price history for EW13 8-27 Feb, P20 22-29 Jan and P06 21-28 Jan. All three are explained by OBA or orphan factors, not DSOs.

**H4. The P13 twins are still priced identically on 16 open nights: 15-29 Jan and 1 Mar** (yesterday 14-28 Jan and 28 Feb). For example, 15-23 Jan is £1,381 on each.
- **Policy** (`listing_facts.P13.twin_listings`): keep slightly different prices.
- The gap is elsewhere: 3-14 Jan is £20-£21 apart (e.g. 14 Jan £131 / £152); 30 Jan-1 Feb is £2-£3 apart.
- **Check in PriceLabs:** 3090701 > DSO copy-from-parent link (t-p13-parent-2712).

### MEDIUM

**M1. Push freshness and refresh rule (t-pl-push-1811, day 44)**
- **At the 06:53:52Z snapshot, no Smoobu listing was over 24 h:**
  - P12 23h26m57s (due 07:26:55Z)
  - Wave (b) listings 21h59m-22h21m (due from 08:32Z)
  - Everything else pushed today
- **sync_on / push_enabled is True on all 23 listings**, none hidden (`listings.csv`, `listing_data`).
- **Over 24 h:**
  - P09's interval was 24h04m59s (30 Dec 06:14:53Z -> 31 Dec 06:19:52Z). It is an intentional handback flat with 0 open nights.
  - Vrbo P11 shows 46h52m between the pushes I can see. Whether it pushed on 30 Dec is NOT CHECKED.
  - **P02 Vrbo:** last push 24 Feb 2026 07:31:33Z, 309 days 23h. P02 is an intentional block (t-p02-vrbo).

**M2. Sync: 0 open nights differ by more than £2** (`prices.csv` 31 Dec)
- Checked: P12 24, P11 49, P13 3064856 58, P05 39, P14 60, P06 19, P20 32, P04 49.
- **Yesterday's P12 gap of £398 is closed.** Smoobu now equals PriceLabs:
  - 14-19 Jan: £1,258 (Smoobu was £1,141)
  - 20-27 Feb: £1,909 (Smoobu was £1,714)
  - The 30 Dec 07:26:55Z push did it.
- **Can't be verified:** 3090701 (58 open), SEG (59), EW13 (22) and EW19 (9) have no Smoobu column. P03 is on Channex.

**M3. Floor and ceiling** (60-night files; the 180-night share is NOT CHECKED)
- **P14: 60 / 60 at the £536 minimum.** Special setup: numbers only. NYE (31 Dec) was open at £536 min 3 in the 30 Dec file, and P14 next_7 is 0%.
- **P06: 0 / 19 at £185.**
- Every other listing: 0 at min and 0 at max.

**M4. Base vs market** (`data/snapshots/2026-12-30/market.csv`, bedroom-matched; average over open nights 1-30 Jan)

| Listing | Base | P50 | P75 | Base vs P50 | Base vs P75 | Avg open (n) | Avg vs P50 | Nights under P25 |
|---|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 174 | 207 | +69.5% | +42.5% | none in Jan (Feb-1 Mar avg £192.59 / £230.56) | - | - |
| P12 | 299 | 206 | 243 | +45.1% | +23.0% | £199.21 (14) | -3.3% | 0 |
| P20 | 330 | 248 | 321 | +33.1% | +2.8% | £211.67 (15) | -14.7% | 7 |
| P13 | 270 | 213 | 259 | +26.8% | +4.2% | £143.29 / £152.11 (28) | **-32.7% / -28.6%** | 28 / 28 |
| SEG (3-bed) | 450 | 390 | 492 | +15.4% | -8.5% | £243.14 (29) | **-37.7%** | 28 |
| P04 | 200 | 174 | 225 | +14.9% | -11.1% | £124.32 (19) | **-28.6%** | 13 |
| P05 (4-bed) | 580 | 565 | 692 | +2.7% | -16.2% | £323.19 (16) | **-42.8%** | 16 |
| P11 | 286 | 290 | 331 | -1.4% | -13.6% | £155.88 (25) | **-46.2%** | 25 |
| P06 | 357 | 420 | 525 | -15.0% | -32.0% | £213.58 (19) | **-49.1%** | 19 |

- P01-P03, P07-P10 and P14 have no market row: UNKNOWN (`market.csv`).
- Recommended base moved on SEG (450 -> 433). No base changed.

**M5. Min stay** (raw 31 Dec; policy: 2-3 nights, 5 from 2+ months ahead, 7 from 4+ months)
- **Can't be sold as an arrival** (the minimum is longer than the open run):
  - P12 19 Jan (£209, min 2). This clears if 20 Jan re-opens (C1).
  - P11 14 Jan (£143, min 2); 30 / 31 Jan (£194 / £176, min 3)
  - P20 7 Jan (£205, min 2); 30 Jan (£250, min 2); 21 Feb (£258, min 2)
  - P06 12 Jan (£198, min 2); 29 / 30 Jan (£245 / £229, min 3)
  - P05 11 Jan (£312, min 2); 27 / 28 Jan (£338 / £348, min 3); 5 Feb (£411, min 2)
  - P04 13 / 14 Jan (£112 / £115; P04's own 3-night rule); 20 Jan (£162, min 2, from C2)
- **Gap-fill (t-gapfill-2012) would sell:**
  - P12 19 Jan min 1 (only if the stay is not re-opened)
  - P11 14 Jan min 1; 30 Jan min 2 / 31 Jan min 1
  - P20 7 Jan, 30 Jan and 21 Feb min 1
  - P06 12 Jan min 1; 29 Jan min 2 / 30 Jan min 1
  - P05 11 Jan, 28 Jan and 5 Feb min 1; 27 Jan min 2
  - P04: none, because of its rule. `kpi_pack` gaps is empty.
- **Min 4+ on open nights inside 2 months:** P04 28 (Feb min 4), P14 27 (special setup), SEG 13, P20 12, P05 3, EW19 2.
- **Min 1:** P20 16 Jan £267 (+50% DSO).
- Min stay changes day-on-day are window roll only: P12 28 Feb 4 -> 3, P14 28 Feb 5 -> 4.

**M6. Listing hygiene** (`listing_data` vs `data/id_map.json`). Unchanged: 23 listings, all push on, none hidden.
- **P02 Vrbo:** push on, last push 24 Feb 2026. Keep or remove?
- **Vrbo copies push separately:** P11 31 Dec 06:30:01Z; P12 30 Dec 07:26:42Z; P13 30 Dec 08:54:30Z. Are they live on Vrbo? The Vrbo P12 copy also shows next_30 53% / next_60 63% (C1).
- **P13 3090701 is still a DSO child of 3064856** (H4).
- **Same coordinates:** EW13 / EW19 are two flats at one address. P13 is one flat listed twice (policy).
- **P03** is priced through Channex (id_map `confidence: check`).
- **Not in PriceLabs:** the 3 `_unmatched` Marylebone Vrbo ids (push off per id_map), and the 7 `pricelabs_other` ids.
- **P15-P19:** no PriceLabs listing (t-unmapped).
- **Not in id_map:** SEG, EW13 and EW19.
- **P04:** 1455 (day 62) and 1657 have no PriceLabs listing. P04 3562176 has no `channel_listing_details`, so whether 1657 is back is NOT CHECKED here.

**M7. Min / base / max vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 07:42Z, so out of date)
- No difference changed since yesterday.
- Differences carried:
  - P06 min 185 vs pack 200 (C2)
  - P14 min 536 vs 400 (special setup)
  - Base differs on P01, P04 (200 vs 220), P05, P06, P09, P11, P12, P13 and P14
  - The pack's "high" column is below the PriceLabs max everywhere; no night is at the max
  - P20, SEG, EW13 and EW19 are not in the pack

**M8. Overrides that pin prices or floors**
- No new override.
- **Pins:** P20 16 Jan +50% min 1 (£267, now offset by orphan -20% / OBA -10%) and the P14 £536 floor (60 / 60).
- **Floor cut:** P06 £185.
- Other DSOs are percentages (C2). DSO lists were not re-read today: there were no log entries, so they are carried from 30 Dec.

### Morning wave (one `get_listing_data` call, my last PriceLabs call; evidence only)
- **Read at about 07:08-07:13Z.** The sandbox clock read 07:13:25Z and then 07:08:15Z, so the exact time is uncertain.
- **The result is identical to the 06:53:52Z snapshot on every field I compared**, on all 23 listings:
  - push on, none hidden
  - the same min, base and max (P06 min 185)
  - the same last push and refresh times
  - the same occupancy figures
- **Last push in the read:** P14 31 Dec 06:52:33Z. Nothing has pushed since.
- **P12 at the read:**
  - Still last refreshed 30 Dec 07:26:54Z and last pushed 07:26:55Z.
  - Still next_30 53% / next_60 63%.
  - **So PriceLabs has not yet re-opened the cancelled 20 Jan-19 Feb nights** (C1).
  - It was about 23h45m old at the read, under 24 h. It crosses 24 h at 07:26:55Z. Re-read P12 after 07:30Z: a push without a refresh that picks up the cancellation would not fix C1.
- **Not yet due:**
  - Wave (b) listings: due from 08:32Z.
  - Vrbo P12: 30 Dec 07:26:42Z.
  - Vrbo P13: 30 Dec 08:54:30Z.
- **Already pushed in today's job before the snapshot:** P02 00:10:58, P03 Channex 04:37:44, P07 05:57:31, P10 05:57:34, P01 05:57:44, P11 06:01:10, P08 06:12:42, P09 06:19:52, Vrbo P11 06:30:01, P14 06:52:33.
- P02 Vrbo: 24 Feb 2026 07:31:33Z, unchanged.
- **Read coincidence:** my P12 `get_listing_prices` read at about 06:58Z did not refresh P12 (`last_refreshed_at` unchanged). Other agents' call times are NOT CHECKED.

```json
{"findings":[
{"ref":"P12","severity":"critical","finding":"PriceLabs has recorded the P12 Booking.com 20 Jan-20 Feb (31 n) cancellation (get_pms_reservations: status cancelled, cancelled_on 30 Dec 08:36:53Z, rental revenue £2,542.61 = £3,051.13/1.2), but the calendar is still last refreshed 30 Dec 07:26:54Z (69 min before). 20 Jan-19 Feb are still 'Booked' (ADR £82.02) in raw 31 Dec and in a live read at about 06:58Z, and are not priced as open nights. next_30 53% / next_60 63% (listing_data, pl_kpis; Vrbo copy the same) are overstated; my estimate without the stay is about 20% / 10%. Smoobu holds £7,017 on those 31 nights (£213-£255; £6,302 on 30 Dec). Smoobu availability NOT CHECKED. Last push 30 Dec 07:26:55Z: 23h26m57s at the snapshot, under 24 h at my last read (about 07:08-07:13Z). Check P12 Calendar 20 Jan-19 Feb re-opens after the next refresh","source":"get_pms_reservations 2699998; get_listing_prices 2699998; raw/prices_2699998.json; listing_data; reservations.csv"},
{"ref":"P06 P04 P05 SEG P13 P20 EW13 EW19","severity":"critical","finding":"Reyhan's 31 saves of 29 Dec 22:05-22:11Z are all still live; 0 listing / group / account log entries since (control read from 29 Dec returns 31). Confirm or revert, for Corentin: P06 min 185 (5 of 19 open nights under £200: 6 Jan £199, 7 Jan £198, 10 Jan £191, 11 Jan £196, 12 Jan £198; P06 intentional block, reopening undecided day 23, pack min 200); P04 18-20 Jan min 2 at £158 / £158 / £162 against the P04 3-night rule (20 Jan still unsellable). The other rows show in the reason reads (SEG 5 Jan -8%, P04 14 Jan -15%, P13 14 Jan -10%, P06 21 Jan -5%)","source":"get_user_logs listing/group/account from 2026-12-30; listings.csv; raw/prices_3288517.json, prices_3562176.json; reason reads"},
{"ref":"Portfolio","severity":"high","finding":"No proposal applied. Not done: 1455 / 1657 (not in PriceLabs; P04 no channel_listing_details); a-reyhan-3012 not confirmed or reverted; no P12 / P06 action; comps-rejected cuts not undone (P20 3-5 Jan still min 3 at £204 / £199 / £191, 16 Jan +50% min 1 £267; SEG 2-30 Jan -8%; P04 4-14 Jan -15%, Feb -10% min 4; P13 15-23 Jan -10%, £1,381 each twin); P11 3-14 Jan -10% (£1,718, 12 n); OBA Market Driven not set (P04 / P05 / P20 / P13 all 'Aggressive'). Not visible in PriceLabs: both P13 Monthly 25% -> 20%, P05 Apr / P20 17-22 Jan breakdowns, Smoobu Airbnb rules","source":"get_user_logs; get_customizations 3562176/3166592/3547481/3064856; raw; reason reads"},
{"ref":"SEG P11 P04 P13 P20 P06","severity":"high","finding":"OBA still on: SEG 5 Jan -20% (£243, 0.74x the market-adjusted price); P11 5 Jan -20% (£146, 0.72x); P04 14 Jan -20% now reaching 14 Jan (£145 -> £115, 0.68x); P13 3064856 14 Jan OBA -30% plus booking recency -5% and DSO -10% (£150 -> £131, 0.60x); P20 16 Jan orphan -20% and OBA -10% under the +50% DSO (£300 -> £267); P06 21 Jan OBA -10% (£253 -> £226)","source":"get_listing_prices reason=true; get_customizations"},
{"ref":"EW13 P20 P06 P13 P04 SEG P12 P05 P11","severity":"high","finding":"Unlogged engine moves 30 -> 31 Dec on open nights: -£1,225 list. EW13 -£253 (8-27 Feb -£10 to -£14 a night); P20 -£208 (16 Jan -£33, 22-29 Jan -£170); P06 -£178 (21-28 Jan -£205, OBA -10%); P13 3090701 -£145 / 3064856 -£102 (14 Jan £150 -> £131); P04 -£118 (14 Jan -£30, 29 Jan +£20); SEG -£88; P12 -£60; P05 -£59; P11 -£27 (30 Jan £220 -> £194); EW19 +£13; P14 £0. 28 Feb far-edge falls on most listings (inference). Most from the 30 Dec 08:32-08:36Z refresh; Smoobu holds them all","source":"raw/prices_*.json 30 vs 31 Dec; prices.csv"},
{"ref":"Portfolio","severity":"high","finding":"The 30 Dec 08:32:14-08:54:30Z wave (P06, P20, P04, SEG, EW13, EW19, P13 x2, P05, Vrbo P13; each refresh then push 1 s later, 10h21m-10h45m after the 29 Dec save-pushes) was not saves: 0 log entries. Automatic job vs reservation sync vs manual Sync Now is NOT CHECKED. PriceLabs records the P12 cancellation at 08:36:53Z, the same second as the P13 3064856 refresh. P12 itself was not refreshed in it","source":"listing_data 30/31 Dec; get_user_logs; get_pms_reservations"},
{"ref":"P13","severity":"high","finding":"Twins still priced identically on 16 open nights: 15-29 Jan and 1 Mar (15-23 Jan £1,381 each), against policy listing_facts.P13. 3-14 Jan is £20-£21 apart. No save, so the copy-to-children link (t-p13-parent-2712) is unchanged","source":"raw/prices_3064856.json, prices_3090701.json; policy.json"},
{"ref":"Portfolio","severity":"medium","finding":"Push freshness: no Smoobu listing over 24 h at the snapshot (P12 23h26m57s, wave-b listings 21h59m-22h21m). P09 interval 24h04m59s (handback flat, 0 open). Vrbo P11 46h52m between visible pushes (30 Dec push NOT CHECKED). P02 Vrbo 309 d 23 h (intentional block). push_enabled True on all 23. Early job about 20-37 min earlier than 30 Dec. The P12 £398 sync gap is closed: Smoobu = PriceLabs on 14-19 Jan £1,258 and 20-27 Feb £1,909; 0 nights over £2 on every checkable listing","source":"listing_data; listings.csv; prices.csv 30/31 Dec"},
{"ref":"Portfolio","severity":"medium","finding":"Floor: P14 60/60 at £536 (special setup); P06 0/19 at £185; none at max. Avg open 1-30 Jan vs P50 (30 Dec market.csv): P06 -49.1%, P11 -46.2%, P05 -42.8%, SEG -37.7%, P13 -32.7% / -28.6%, P04 -28.6%, P20 -14.7%, P12 -3.3%. Base vs P50: EW +69.5%, P12 +45.1%, P20 +33.1%, P13 +26.8%, SEG +15.4%, P04 +14.9%, P05 +2.7%, P11 -1.4%, P06 -15.0%. SEG rec base 450 -> 433","source":"raw; listings.csv; data/snapshots/2026-12-30/market.csv"},
{"ref":"P12 P11 P20 P06 P05 P04","severity":"medium","finding":"Unsellable arrivals: P12 19 Jan £209 min 2 (clears if 20 Jan re-opens); P11 14 Jan £143 min 2, 30/31 Jan min 3; P20 7 Jan, 30 Jan, 21 Feb min 2; P06 12 Jan min 2, 29/30 Jan min 3; P05 11 Jan, 27/28 Jan, 5 Feb; P04 13/14 Jan (own rule), 20 Jan (min 2 save). Min 4+ inside 2 months: P04 28, P14 27, SEG 13, P20 12, P05 3, EW19 2. Gap-fill would sell the min-1 / min-2 fixes listed in the section","source":"raw/prices_*.json 2026-12-31"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 P04 P03","severity":"medium","finding":"Hygiene unchanged: 23 listings, push on; P02 Vrbo 309 d; Vrbo copies push separately (P12 copy also shows 53% / 63%); 3090701 DSO child; EW13 / EW19 same coordinates; P03 via Channex; 3 _unmatched and 7 pricelabs_other ids absent; SEG / EW13 / EW19 not in id_map; P15-P19 no listing; 1455 day 62 and 1657 not in PriceLabs. Info pack (3 Nov) out of date: P06 min 185 vs 200, P14 536 vs 400 (special), P04 base 200 vs 220","source":"listing_data; data/id_map.json; build/properties.py"}
],
"gaps":["Smoobu availability of P12 20 Jan-19 Feb and the cancellation fee / payout NOT CHECKED (no Smoobu GET by this agent)","Whether P12 refreshes and re-opens the 31 nights after 07:26:55Z NOT CHECKED (last read about 07:08-07:13Z, sandbox clock not monotonic)","Trigger of the 30 Dec 08:32-08:54Z wave (job, reservation sync or manual Sync Now) NOT CHECKED: Sync Now is not a logged action","Vrbo P11 push on 30 Dec NOT CHECKED (listing_data keeps only the last push)","180-night floor/ceiling NOT CHECKED (60-night files); March DSOs outside the files","No Smoobu column for 3090701, SEG, EW13, EW19; P03 on Channex","market.csv is the 30 Dec file (no 31 Dec pull); get_listing_neighborhood_market not called","DSO lists not re-read (no log entries, so carried from 30 Dec); reason reads on six dates only","1455 / 1657, P13 Airbnb Monthly, Booking.com plans and Smoobu Airbnb rules not visible in PriceLabs","Engine-move causes beyond the six reason reads (EW13 Feb, far-edge step) are inference; other agents' PriceLabs call times NOT CHECKED"]}
```

Data gaps:
1. Smoobu availability of P12 20 Jan-19 Feb, and any cancellation fee or payout: NOT CHECKED. This agent made no Smoobu GET.
2. Whether P12 refreshes and re-opens the 31 nights after its 07:26:55Z mark: NOT CHECKED. My last read was at about 07:08-07:13Z, and the sandbox clock was not monotonic.
3. The trigger of the 30 Dec 08:32-08:54Z wave (job, reservation sync or manual Sync Now): NOT CHECKED. Sync Now is not a logged action type.
4. Whether Vrbo P11 pushed on 30 Dec: NOT CHECKED. `listing_data` keeps only the last push.
5. The 180-night floor / ceiling share is NOT CHECKED: the files cover 60 nights. The March DSOs are outside the files.
6. There is no Smoobu column for 3090701, SEG, EW13 or EW19. P03 is on Channex.
7. The market data is the 30 Dec `market.csv`. There is no 31 Dec pull, and I did not call `get_listing_neighborhood_market`.
8. I did not re-read the DSO lists. With no log entries, they are carried from 30 Dec. I made reason reads on six dates only.
9. 1455 / 1657, the P13 Airbnb Monthly discount, the Booking.com plans and the Smoobu Airbnb rules are not visible in PriceLabs.
10. The causes of the engine moves outside the six reason reads (EW13 February, the far-edge step) are inferences. Other agents' PriceLabs call times are NOT CHECKED.
