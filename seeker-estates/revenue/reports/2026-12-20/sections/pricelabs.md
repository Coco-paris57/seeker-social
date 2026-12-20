## PriceLabs audit (D = 2026-12-20)

**Sources**
- Snapshot `data/snapshots/2026-12-20/` (written 06:53-06:55Z): `raw/listing_data.json` (23 listings), 19 `raw/prices_*.json`, `prices.csv` (21 Dec-18 Feb; **20 Dec is not in the file**), `listings.csv`.
- Day-on-day: `data/snapshots/2026-12-19/prices.csv`, `listings.csv` and `raw/listing_data.json`. The overlap is 21 Dec-17 Feb.
- KPI pack `reports/2026-12-20/kpi_pack.json`:
  - `sync_issues` is empty on every ref.
  - `bounds` exists for P04, P05, P06, P11, P13, P14 and P20.
  - `market_percentiles` is null on every ref, and `missing.market` = "empty".
- Market: there is no `market.csv` in the 20 Dec snapshot, so the 19 Dec file `data/snapshots/2026-12-19/market.csv` is used (pulled 19 Dec 06:50-06:59Z).
- **Live PriceLabs reads** (read-only, one per message, all returned status 200):
  - `get_user_logs` at listing, group and account level for 19-20 Dec
  - `get_listing_prices` for SEG 20-21 Dec
  - `get_listing_prices` for EW13 3 Jan with `reason=true`
  - `get_listing_date_overrides` for P04 from 20 Dec
  - `get_customizations` for SEG (occupancy, booking recency, last-minute, demand factor; `toggled_on` false)
- **Not called:** any write, sync, refresh or nudge tool.

### What changed since 19 Dec 07:00Z

**Activity log: 14 listing entries, all by Reyhan (user 209350), on 19 Dec between 21:05:31Z and 21:09:18Z.**
- That is 10 saves, plus 4 Vrbo copies (P12 x3, P11 x1). The group and account logs have 0 entries.
- There is no log entry between 19 Dec 07:00Z and 21:05Z, or after 21:09:18Z.
- **Two different IP addresses on one login, the seventh day.** Within 4 minutes the saves alternate between the two addresses (A, B, B, B, A, A, A, B, A, B). Who else uses the login is NOT CHECKED.

| Save (19 Dec, Z) | Listing | Saved | Was | Effect on open nights (`prices.csv` 19 -> 20 Dec, or live) | Verdict |
|---|---|---|---|---|---|
| 21:05:31 | P12 2699998 (+Vrbo `_386e…`) | **20-22 Dec -10% min 3** | -8% min 2 (18 Dec) | 21 / 22 Dec 236 / 230 -> 233 / 228 (-£5). 20 Dec is not in the file | **Confirm or revert.** Fourth post-handback override (`handbacks.P12`) |
| 21:06:00 | P12 (+Vrbo) | **10-14 Jan -3% min 2** | min 2, no % | 198/194/198/203/202 -> 190/186/190/194/194 (**-£41**) | **Confirm or revert** (handback; cut) |
| 21:06:05 | P12 (+Vrbo) | **17-21 Jan -3% min 2** | min 2, no % | £1,034 -> £992 (**-£42**) | **Confirm or revert** (handback; cut) |
| 21:06:30 | P11 3064196 (+Vrbo `_7fd3…`) | **23-25 Dec +5% min 2** | -4% min 2 (18 Dec) | 226/224/229 -> **240/240/249 (+£50)** | Recognise. It supersedes a-reyhan-1812's ask (-1%) and matches `darts_override_24oct` +5% |
| 21:07:18 | P20 3547481 | **3-7 Jan -5% min 2** | -3% min 2 (17 Dec) | 232/242/237/230/230 -> 227/234/229/223/222, £1,171 -> £1,135 (**-£36**) | **Confirm or revert** (a-p20-dec-0212 says 0%) |
| 21:07:39 | P04 3562176 | **20-21 Dec -10% min 3** | -7% min 2 (17 Dec) | 21 Dec 158 -> 153. 20 Dec is not in the file | **Confirm or revert** on price (a-p04-dec-0912 says +2%). Min 3 now meets `listing_facts.P04.min_stay_rule` |
| 21:07:57 | P04 | **4-31 Jan -10% min 3** | -6% (4-7, 10-14 Jan) / -5% (8-9, 15-16 Jan); 17-31 Jan was UNKNOWN | 28 open nights **£3,690 -> £3,442 (-£248)** | **Confirm or revert** (a-p04-dec-0912 says +5%) |
| 21:08:20 | SEG 3588993 | **19-20 Dec -8% min 2** | -2% min 2 (17 Dec) | **20 Dec £367 (19 Dec file) -> £283 live** (uncustomized £262) | **Confirm or revert** (t-seg-bcom-1812 says 0% and min 1) |
| 21:08:48 | EW13 3593000 | **20-23 Dec -5% min 2** | -2% min 2 (17 Dec) | 21-23 Dec 198/199/203 -> 180/180/186 (**-£54**) | **Confirm or revert** (a-eaglewharf-0212 says 0%) |
| 21:09:18 | EW19 3593001 | **19-21 Dec -8% min 2** | -5% (17 Dec) | 21 Dec 215 -> 208 | **Confirm or revert** (0% proposed) |

**The 19 Dec 21:06-21:09Z push wave is explained by these manual saves. It is not a scheduled sync.**
- Each listing pushed 19-29 s after its own save:

| Listing | Save (Z) | Push (Z) |
|---|---|---|
| P12 | 21:06:05 | 21:06:24 |
| P11 | 21:06:30 | 21:06:51 |
| P20 | 21:07:18 | 21:07:38 |
| P04 | 21:07:57 | 21:08:17 |
| SEG | 21:08:20 | 21:08:46 |
| EW13 | 21:08:48 | 21:09:17 |
| EW19 | 21:09:18 | 21:09:40 |

- The Vrbo copies pushed later: P12 `_386e…` at 21:11:05 and P11 `_7fd3…` at 21:12:02.
- Source: `get_user_logs`; `listings.csv` `last_push`.

**Base, min, max, push and hidden flags:** no change on any of the 23 listings (`listing_data.json` 19 vs 20 Dec).
- EW13 `recommended_base_price` changed from "Unavailable" to 292.
- P04 `booking_pickup_past_30` fell from 20 to 10.

**Booking status:** no change on any listing over 21 Dec-17 Feb, including SEG, EW13 and EW19.
- **SEG 20 Dec is still open: £283, min 2, unbookable 0** (live read at about 07:0xZ). The 21 Dec check-in follows it.
- **So 19-21 Dec did not sell** (t-seg-bcom-1812, t-scott-ellis-2011).
- **20 Dec is now a one-night orphan at min 2, so it cannot be booked.** The 19 Dec advice was to set it to min 1.
- The `occupancy_next_7` rises (SEG 57 -> 71%, EW19 43 -> 57%) come with no new booking. They are the 7-day window rolling past the open 19 Dec (inference; PriceLabs' exact formula is NOT CHECKED).

**Min-stay changes on open nights:**
- P12 21-22 Dec: 2 -> 3 (save)
- P04 21 Dec: 2 -> 3 (save)
- P12 17 Feb: 4 -> 3

**Unlogged engine moves** (open on both days, 21 Dec-16 Feb, excluding the date ranges saved above and the 17 Feb edge date):

| Listing | Nights | Net | Detail |
|---|---|---|---|
| **SEG** | 29 (24 down) | **-£176** | **4 Jan-16 Feb -£282** (29 / 26 / 28 / 30 Jan and 8 Feb -14 to -16 each); NYE 29 Dec-2 Jan **£3,084 -> £3,190 (+£106)**. Settings read: occupancy "Market Driven" on, **Booking Recency ON (default 5% -> 15%, next 30 days)**, last-minute 0% within 28 days. Cause per night NOT CHECKED. The cuts reach beyond 30 days, so Booking Recency alone cannot explain them |
| **EW13** | 15 (12 down) | **-£167 (-4.7%)** | **3 Jan 208 -> £151**; 24-28 Dec 225/225/232/260/296 -> 211/212/217/232/262 (-£104) |
| P05 | 28 | -£155 | All from the 29 Dec +300% blocker (2,575 -> 2,390); 21 Dec 2,045 -> 2,070; **Jan-Feb flat (+£4 on 27 nights): yesterday's -£595 slide has stopped** |
| P04 | 16 Feb nights | -£58 | Every February night -3 to -5. The February DSO (-2% min 4) is unchanged since 2 Dec (live read) |
| P11 | 45 | -£57 | 18 Jan -13; **3 Jan +26 (141 -> 167)** |
| P12 | 37 | -£38 | 27 Dec 297 -> 285 |
| P13 3064856 / 3090701 | 45 / 45 | +£17 / +£82 | **3-4 Jan +30/+31 and +61/+62**. 3 Jan is now at a 14-day lead (cause NOT CHECKED) |
| P20 | 26 | +£17 | 18 Jan 204 -> 227 (+£23) |

- **EW13 3 Jan, priced at £151 against a £150 floor** (`reason`):
  - base 295 -> seasonality -22% = 230 -> demand -6% = 215
  - **orphan -20% = 172 -> occupancy-based -20% = 137**
  - Reyhan's DSO +10% (17 Dec) brings it to **151**
  - Without the DSO, the floor would set the price.
  - At the 0.72 Airbnb offer layer (t-scott-ellis-2011 / a-eaglewharf-0212), the card would be about **£108.72, under the £150 floor** (estimate).
- **17 Feb edge, again:** 17 Feb fell £13-43 on P12, P11, P13 x2, P20, P04 and SEG, and the new 18 Feb sits £21-43 above it. This is an artefact of the file's last day, not a market move.

### Push timing (t-pl-push-1811, day 33)
Source: `raw/listing_data.json` `last_date_pushed`, 19 vs 20 Dec. Ages are at 07:00Z on 20 Dec. Only the latest push is stored, so the gaps below are upper bounds.

| Listing | Last push (Z) | Previous recorded (Z) | Push-to-push | Age at 07:00Z | Trigger |
|---|---|---|---|---|---|
| P02 | 20 Dec 00:12:13 | 19 Dec 00:11:10 | **24 h 01 m 03 s** | 6 h 48 m | nightly (blocked) |
| P03 Channex | 20 Dec 03:09:29 | 19 Dec 03:13:46 | 23 h 55 m 43 s | 3 h 51 m | nightly |
| P14 | 20 Dec 04:46:00 | 19 Dec 04:39:15 | **24 h 06 m 45 s** | 2 h 14 m | nightly (pinned) |
| P07 / P10 / P09 / P01 | 20 Dec 04:57:45-04:59:01 | 19 Dec 05:02:45-05:09:09 | 23 h 49-55 m | about 2 h 01-02 m | nightly (blocked) |
| P08 | 20 Dec 05:36:34 | 19 Dec 05:35:18 | **24 h 01 m 16 s** | 1 h 23 m | nightly (blocked) |
| **P13 3064856 / 3090701** | 20 Dec 06:29:53 / :54 | 18 Dec 07:42:32 / :31 | **46 h 47 m 21-23 s** | 0 h 30 m | **no log** |
| P13 Vrbo `_3d48…` | 20 Dec 06:43:43 | 19 Dec 06:28:28 | **24 h 15 m 15 s** | 0 h 16 m | no log |
| P05 | 20 Dec 06:44:39 | 19 Dec 06:44:34 | **24 h 00 m 05 s** | 0 h 15 m | no log (daily about 06:44Z) |
| **P06 3288517** | **19 Dec 06:58:44** | 18 Dec 07:20:23 | 23 h 38 m 21 s | **24 h 01 m 16 s (crossed 24 h at 06:58:44Z today)** | no log |
| P12 / P11 | 19 Dec 21:06:24 / 21:06:51 | 18 Dec 12:28:05 / :14 | **32 h 38 m** | 9 h 53 m | Reyhan save |
| P20 / P04 / SEG / EW13 / EW19 | 19 Dec 21:07:38-21:09:40 | 18 Dec 08:19:33-52 | **36 h 48-50 m** | 9 h 50-52 m | Reyhan save |
| P12 / P11 Vrbo | 19 Dec 21:11:05 / 21:12:02 | 18 Dec 12:27:53 / 12:28:45 | 32 h 43 m | 9 h 48-49 m | save copy |
| P02 Vrbo `_ca1c…` | 24 Feb 2026 07:31:33 | | | about 299 days | push on, stale |

**Verdicts, 18 Smoobu listings:**
- **Strict rule (b)** (pushed by 07:00Z this morning **and** less than 24 h since the previous push): **FAIL, the twelfth night running, 4/18** (yesterday 5/18).
  - Passing: P07, P10, P09 and P01. All are blocked units.
  - P02 missed by 63 s, P08 by 76 s, P05 by 5 s and P14 by 6 m 45 s.
- **The nightly wave (00:12-05:37Z) again covered only blocked and pinned units plus P03. This is the eighth night.**
  - The only live listings pushed this morning were P13 x2 at 06:29Z, **after 46 h 47 m with no recorded push** (they were over 24 h from 19 Dec 07:42Z), and P05 at 06:44Z.
- **Without Reyhan's 21:0xZ saves, P12, P11, P20, P04, SEG, EW13 and EW19 would have had no push since 18 Dec** (36-37 h on P20/P04/SEG/EW). They all cross 24 h again at 21:06-21:10Z tonight unless something refreshes them.
- **Read-triggers-refresh test (P12, P11, P05, SEG read about 06:57-06:59Z on 19 Dec): not supported again.**
  - P12, P11 and SEG refreshed only at Reyhan's saves, 14 h later.
  - P05 refreshed at its usual about 06:44Z slot.
  - P06, which was not read, refreshed at 06:58:43Z on 19 Dec.

---

### CRITICAL

**C1. P06 Marylebone push is stale: last push 19 Dec 06:58:44Z, 24 h 01 m old at 07:00Z.** Three open nights are being sold on a price older than 24 h: **24-26 Dec 375 / 404 / 434 = £1,213** (min 3 / 2 / 2).
- The P06 block and reopening question stays with a-p06-reopen-0912; it is not re-raised here (policy `intentional_blocks` P06).
- Source: `listings.csv` `last_push`; `prices.csv`.
- **Check:** PriceLabs > 3288517 > Sync / last refresh; Account > Sync settings.

**C2. t-pl-push-1811 day 33: strict rule FAIL 4/18. The P13 twins went 46 h 47 m without a recorded push (18 Dec 07:42:32Z -> 20 Dec 06:29:53Z).**
- P05 missed the rule by 5 s.
- No live listing was in the nightly wave for the eighth night.
- The seven listings Reyhan saved were refreshed only by those saves.
- Source: `raw/listing_data.json` 19 vs 20 Dec.
- **Check with PriceLabs support:**
  - why the nightly sync skips live listings
  - what triggers the unlogged 06:29Z (P13), 06:44Z (P05) and 06:58Z (P06, 19 Dec) refreshes

**C3. P12 Mile End is still fully on sale after the handback, and Reyhan cut it again** (`policy.json` `handbacks.P12`: blocked 14 Dec 2026 to 21 Oct 2027; a-p12-handback-0412).
- **51 open nights, £10,727** in `prices.csv` (21 Dec-18 Feb), plus tonight (not in the file).
  - 21-27 Dec: 233 / 228 / 237 / 275 / 272 / 280 / 285 = **£1,810**
  - 21 Dec-19 Jan: 21 nights, £4,508
- **19 Dec saves:**
  - 20-22 Dec -10% min 3
  - **new -3% on 10-14 and 17-21 Jan (-£83)**
  - all copied to the Vrbo listing `_386e…`
- Day-on-day on the same open nights: **£10,629 -> £10,490 (-£139)**. That is -£88 from the saves and the rest from the engine plus the 17 Feb edge.
- Smoobu equals PriceLabs on all 51 nights.
- **Check:** Corentin's decision on a-p12-handback-0412 (Smoobu > Calendar > 2699998 "Blocked channel"); PriceLabs > 2699998 and Vrbo `_386e…` > DSOs 20-22 Dec, 10-14 and 17-21 Jan.

### HIGH

**H1. Reyhan's 19 Dec batch (10 saves, 21:05:31-21:09:18Z; two different IP addresses on one login, the seventh day): confirm or revert** (table above). **8 of the 10 saves deepen PriceLabs discounts, against Corentin's direction to cut PriceLabs discounts:**
- **P04 4-31 Jan -10% min 3: -£248 on 28 nights.** a-p04-dec-0912 says +5% is supported (comp P0-P25, market under P50).
- **P04 20-21 Dec -10%** (was -7%; a-p04-dec-0912 says +2%). The min 3 is correct.
- **SEG 19-20 Dec -2% -> -8%:** 20 Dec now £283, against the advice to revert to 0% and set min 1.
- **EW13 20-23 Dec -2% -> -5% (-£54)** and **EW19 19-21 Dec -5% -> -8%**, against a-eaglewharf-0212 (Arsenal 20 Dec: to 0%).
- **P20 3-7 Jan -3% -> -5% (-£36)**, against a-p20-dec-0212 (to 0%).
- **P12 x3** (see C3).
- **Recognise:** P11 23-25 Dec -4% -> +5% (+£50). This closes a-reyhan-1812's P11 item and matches `darts_override_24oct`.
- Total effect of the saves on open nights in the file (21 Dec onwards): **-£438 of cuts** (P04 -£253, P12 -£88, EW13 -£54, P20 -£36, EW19 -£7) **and +£50 of rises** (P11). On top of that, SEG 20 Dec fell -£84 (save plus engine, live read). The other 20 Dec nights are not in the file.
- Source: `get_user_logs` listing; `get_listing_date_overrides` 3562176; `prices.csv` 19 vs 20 Dec.

**H2. P04 22-23 Dec is still min 2** (157 / 160, -7%; Reyhan 17 Dec 16:38:16Z, read live). This goes against `listing_facts.P04.min_stay_rule` ("never open for less than 3").
- The 19 Dec save fixed only 20-21 Dec. 23 Dec cannot be booked as an arrival (one night before the 24 Dec check-in).
- **Check:** PriceLabs > 3562176 > DSO 22-23 Dec min stay.

**H3. Unlogged engine cuts against the "cut PriceLabs discounts" direction:**
- **SEG -£282 on 4 Jan-16 Feb.** Occupancy "Market Driven" and Booking Recency ON (default) are live (read today). The cause per night is NOT CHECKED.
- **EW13 -£167**, including 3 Jan £151 (orphan -20% + occupancy -20%, one pound above the £150 floor) and 24-28 Dec -£104.
- **P04 February -£58.**
- **P05 has stabilised:** Jan-Feb +£4 (yesterday -£595). Its customizations were still not read.
- **Check:**
  - PriceLabs > 3588993 > Customizations > Booking Recency Factor (off) and Occupancy profile
  - 3593000 > Orphan Day Price Factor and Occupancy profile
  - 3562176 > Occupancy profile (t-pl-1819dec-0412)

**H4. Scott Ellis 20 Dec: open, £283 min 2, one night before the 21 Dec check-in. It cannot be booked.**
- 19-21 Dec did not sell. The price fell £84 vs yesterday's file: Reyhan's -8% plus the engine (uncustomized £262).
- **Check:** PriceLabs > 3588993 > DSO 20 Dec min stay 1 (gap fill), price back to 0%. A same-day sale is unlikely (not quantified).

### MEDIUM

**M1. Sync:** 0 open nights with a Smoobu-PriceLabs gap over £2 on the 14 listings with a Smoobu column (21 Dec-18 Feb, `prices.csv`). This agrees with `kpi_pack.json` `sync_issues` (empty).
- Not verifiable for 3090701 (47 open nights), SEG (31), EW13 (20) or EW19 (2), which have no Smoobu column.
- P03 is on Channex.
- Live `user_price` differs from `price` on SEG 20 Dec (277 vs 283), so it cannot stand in for Smoobu.

**M2. Floor and ceiling** (60-night window, 21 Dec-18 Feb; the 180-night share is NOT CHECKED)
- **P14: 60/60 open nights at the £565 minimum (£33,900).** Special setup: numbers only.
- Every other listing: 0 nights at min and 0 at max, matching `kpi_pack` `bounds`.
- **Closest to the floor: EW13 3 Jan £151 vs min £150.**

**M3. Base vs market** (`data/snapshots/2026-12-19/market.csv`, Nearby Listings matched by bedroom count; bases unchanged)

| Listing | Base | P50 | P75 | vs P50 | vs P75 | Average open price next 30 vs P50 |
|---|---|---|---|---|---|---|
| EW13 (1-bed) | 295 | 174 | 211 | **+69.5%** | **+39.8%** | £203.44 (9 nights, own calculation) +16.9% |
| P12 | 299 | 206 | 248 | +45.1% | +20.6% | £214.67 (21 nights, own calculation) +4.2% |
| P20 | 330 | 250 | 320 | +32.0% | +3.1% | £260.89 (`kpi_pack`) +4.4% |
| P13 | 270 | 217 | 261 | +24.4% | +3.4% | £167.56 **-22.8%** |
| SEG (3-bed) | 450 | 389 | 486 | +15.7% | -7.4% | £638.00 (5 nights, NYE) |
| P04 | 200 | 174 | 219 | +14.9% | -8.7% | **£124.11 -28.7%** (yesterday -24.2%) |
| P05 (4-bed) | 580 | 573 | 703 | +1.2% | -17.5% | £783.00 (inflated by the two +300% blockers) |
| P11 | 286 | 297 | 332 | -3.7% | -13.9% | **£165.95 -44.1%** |
| P06 | 357 | 421 | 531 | -15.2% | -32.8% | £404.33 -4.0% (3 nights) |

- P01, P02, P03, P07-P10, P14 and EW19 have no market row of their own: UNKNOWN.
- P04's open average is now -28.7% vs P50 on a base of +14.9%. The gap is the stacked DSOs and adjustments, now including January -10%.

**M4. Min stay** (policy: 2-3 nights; 5 if 2+ months ahead, i.e. from 20 Feb, outside the window)
- **Min 1 orphans:**
  - P05 21 Dec **£2,070** and 29 Dec **£2,390** (+300% blockers, a-reyhan-0912)
  - P20 26 Dec **£514**
  - EW19 30 Dec **£354**
  - EW13 3 Jan **£151**
- **Unsellable arrivals** (min stay longer than the open run):
  - **SEG 20 Dec (min 2, one night)**
  - **EW19 21 Dec** (min 2; 22 Dec check-in; 20 Dec not in the file)
  - **P04 23 Dec** (min 2)
  - P11 25 Dec, P06 26 Dec, P20 7 Jan, SEG 2 Jan, P05 5 Feb (each min 2 on the last night of its run)
  - **EW13 28 Dec min 6** before the 29 Dec check-in (unchanged)
  - A gap-fill rule (min 1 on the last night of a run) would sell these.
- **Min 4+ on open nights:**
  - P14 24 (special setup)
  - P04 18 (1-18 Feb, DSO -2% min 4)
  - P20 12 (7-18 Feb)
  - SEG 12
  - P05 9
  - P13 6 each
  - EW13 3
  - P12 1
- P11's profile default of min 4 (see 19 Dec) is unchanged; read on 19 Dec, not re-read.

**M5. Listing hygiene** (`raw/listing_data.json` vs `data/id_map.json`)
- 23 PriceLabs listings: all push on, none hidden (unchanged).
- **P02 Vrbo `_ca1c…`:** push on, last push 24 Feb 2026 (about 299 days). Question: is it live, or should push be off? (t-p02-vrbo)
- **Vrbo copies pushing separately and receiving DSO copies:** P11 `_7fd3…`, P12 `_386e…` (now with 3 more handback DSOs), P13 `_3d48…`. Question: are they live?
- **P13 3090701:** a second Smoobu listing for the same flat. The twins are identical on 15 open nights (5-19 Jan), down from 16; 3-4 Jan now differ by £31.
- **P03:** priced via Channex (`confidence: check`).
- **`_unmatched`:** the three Marylebone Vrbo ids (`_a7f5…`, `_4a98…`, `_380d…`) are push off and not in PriceLabs `listing_data`. Question: remove them from `id_map`?
- **In `id_map` but not in PriceLabs:** P01 / P08-P10 Channex, P04 Vrbo `_20df…`, P13 Vrbo `_d0a5…` / `_125c…`.
- **`confidence: check`:** P15-P19 have no PriceLabs listing (second account, t-unmapped).
- **In PriceLabs but not in `id_map`:** SEG 3588993, EW13 3593000, EW19 3593001 (a-tidy).
- **1455 (Barking Airbnb copy, not synced to Smoobu or PriceLabs), day 51:** it has no PriceLabs listing, so PriceLabs cannot close it. Live Airbnb status was NOT CHECKED by this agent (t-p04-doublebook).

**M6. PriceLabs min / base / max vs the info pack** (`build/properties.py`, last commit 3 Nov, probably out of date): unchanged from 19 Dec.
- Base differs on P01, P04, P05, P06, P09, P11, P12, P13 and P14.
- Min differs only on P14 (565 vs 400, special setup).
- PriceLabs max is above the pack's "high" on every listing.
- P20, SEG, EW13 and EW19 are not in the pack.

**M7. Overrides read live today:**
- **P04:**
  - 20-21 Dec -10% min 3
  - **22-23 Dec -7% min 2**
  - 24-26 Dec -5% min 3
  - 27-31 Dec -5% min 5-7
  - 1 Jan -2% min 4
  - 2-3 Jan -5% min 3
  - **4-31 Jan -10% min 3**
  - 1-28 Feb -2% min 4
- **SEG:** occupancy "Market Driven"; Booking Recency default ON; last-minute 0% within 28 days; demand factor off.
- The remaining DSO sets are unchanged from 19 Dec except where logged (P12, P11, P20, SEG, EW13, EW19).

```json
{"findings":[
{"ref":"P06","severity":"critical","finding":"Push stale: last push 19 Dec 06:58:44Z, 24 h 01 m old at 07:00Z 20 Dec; 24-26 Dec open 375/404/434 = £1,213 on a stale price","source":"data/snapshots/2026-12-20/listings.csv last_push; prices.csv"},
{"ref":"Portfolio","severity":"critical","finding":"t-pl-push-1811 day 33: strict rule FAIL 4/18 (P07/P10/P09/P01 only); P13 twins 46 h 47 m without recorded push (18 Dec 07:42Z -> 20 Dec 06:29Z); P05 24 h 00 m 05 s; nightly wave covered no live listing for the eighth night; P12/P11/P20/P04/SEG/EW13/EW19 pushed only by Reyhan's 19 Dec 21:06-21:09Z saves (32-37 h push-to-push)","source":"raw/listing_data.json 19 vs 20 Dec"},
{"ref":"P12","severity":"critical","finding":"Handed back but 51 open nights £10,727 (21 Dec-18 Feb) plus tonight; Reyhan 19 Dec 21:05-21:06Z: 20-22 Dec -8% -> -10% min 3, new -3% on 10-14 and 17-21 Jan (-£83), copied to Vrbo; -£139 day-on-day","source":"get_user_logs; prices.csv 19 vs 20 Dec; policy handbacks.P12"},
{"ref":"P04 P20 SEG EW13 EW19 P12","severity":"high","finding":"Reyhan 19 Dec batch 21:05:31-21:09:18Z (10 saves + 4 Vrbo copies, two different IP addresses on one login, seventh day) deepens PriceLabs discounts: P04 4-31 Jan -10% min 3 (-£248 on 28 nights), P04 20-21 Dec -7% -> -10% min 3, SEG 19-20 Dec -2% -> -8% (20 Dec £367 -> £283), EW13 20-23 Dec -2% -> -5% (-£54), EW19 19-21 Dec -5% -> -8%, P20 3-7 Jan -3% -> -5% (-£36): confirm or revert; P11 23-25 Dec -4% -> +5% (+£50) recognise (matches darts_override_24oct)","source":"get_user_logs listing; get_listing_date_overrides 3562176; prices.csv"},
{"ref":"P04","severity":"high","finding":"22-23 Dec still -7% min 2 (157/160) against listing_facts.P04.min_stay_rule (min 3); 23 Dec unsellable arrival","source":"get_listing_date_overrides 3562176"},
{"ref":"SEG EW13 P04","severity":"high","finding":"Unlogged engine cuts: SEG -£282 on 4 Jan-16 Feb (Booking Recency ON default, OBA Market Driven), EW13 -£167 incl. 3 Jan 208 -> £151 vs £150 floor (orphan -20%, OBA -20%, DSO +10%), P04 Feb -£58; P05 stabilised (Jan-Feb +£4)","source":"prices.csv 19 vs 20 Dec; get_customizations 3588993; get_listing_prices 3593000 reason"},
{"ref":"SEG","severity":"high","finding":"19-21 Dec did not sell; 20 Dec open £283 min 2 one-night orphan before 21 Dec check-in = unbookable; set min 1","source":"get_listing_prices 3588993 20-21 Dec"},
{"ref":"Portfolio","severity":"medium","finding":"Sync: 0 open nights with Smoobu-PriceLabs gap > £2 on 14 listings; unverifiable on 3090701, SEG, EW13, EW19","source":"prices.csv; kpi_pack sync_issues"},
{"ref":"P04 P11 P13","severity":"medium","finding":"Open average next 30 vs bedroom P50: P11 £165.95 -44.1%, P04 £124.11 -28.7%, P13 £167.56 -22.8% while bases sit -3.7%/+14.9%/+24.4% vs P50","source":"kpi_pack avg_open_price_next30; data/snapshots/2026-12-19/market.csv"},
{"ref":"P14","severity":"medium","finding":"60/60 open nights at £565 min (special setup, numbers only)","source":"prices.csv; kpi_pack bounds"},
{"ref":"Portfolio","severity":"medium","finding":"Unsellable arrivals (min stay > open run): SEG 20 Dec, EW19 21 Dec, P04 23 Dec, P11 25 Dec, P06 26 Dec, P20 7 Jan, SEG 2 Jan, P05 5 Feb; EW13 28 Dec min 6","source":"prices.csv"},
{"ref":"P02 P11 P12 P13 _unmatched","severity":"medium","finding":"P02 Vrbo push on, last push 24 Feb 2026; Vrbo copies of P11/P12/P13 push separately and inherit DSOs; three _unmatched Marylebone Vrbo ids push off and absent from PriceLabs; SEG/EW13/EW19 not in id_map; P15-P19 no PriceLabs listing; 1455 day 51 has no PriceLabs listing","source":"raw/listing_data.json; data/id_map.json"}
],
"gaps":["20 Dec not in prices.csv (file starts 21 Dec); only SEG 20 Dec read live","No market.csv in 20 Dec snapshot (19 Dec file used); kpi_pack market_percentiles null","No Smoobu column for 3090701, SEG, EW13, EW19","last_date_pushed holds only the latest push; push gaps are upper bounds","Causes of unlogged refreshes (P13 06:29Z, P05 06:44Z, P06 19 Dec 06:58Z) UNKNOWN","Previous P04 DSO on 17-31 Jan UNKNOWN","Customizations for P05, P04, P12, P13, P20, EW13 not read today; per-night engine cause NOT CHECKED","180-night floor/ceiling share NOT CHECKED (60-night files)","Who uses the second IP address on Reyhan's login NOT CHECKED","1455 Airbnb status NOT CHECKED"]}
```

Data gaps:
1. 20 Dec is not in the 20 Dec `prices.csv` (the file starts 21 Dec). Only SEG 20 Dec was read live. The P04, P12, EW13 and EW19 20 Dec prices after the saves are NOT CHECKED.
2. No `market.csv` in the 20 Dec snapshot, so the 19 Dec file is used. `kpi_pack` `market_percentiles` are null.
3. No Smoobu column for 3090701, SEG, EW13 and EW19, so sync is unverifiable there.
4. `last_date_pushed` keeps only the latest push, so push-to-push gaps are upper bounds.
5. Causes are UNKNOWN for the unlogged refreshes (P13 x2 06:29Z, P13 Vrbo 06:37Z, P05 06:44Z, P06 19 Dec 06:58Z).
6. The P04 17-31 Jan DSO value before the 19 Dec save is UNKNOWN.
7. Customizations for P05, P04, P12, P13, P20 and EW13 were not read today. The per-night cause of the engine moves is NOT CHECKED. The 3-4 Jan rises on P13 and P11 are unexplained.
8. The 180-night floor/ceiling share is NOT CHECKED (60-night files only).
9. Who is behind the second IP address on Reyhan's login is NOT CHECKED.
10. The live Airbnb status of 1455 and SEG's Booking.com availability are NOT CHECKED.
