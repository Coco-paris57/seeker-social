## Channel parity

Run date D = 2026-12-19 (Saturday, GMT). I read `data/policy.json` first and do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived rate plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block), P14 (special setup) and P12 (handback, last night 13 Dec) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET** (amounts, dates, types only; no guest fields, no reservation ids):
  - `/api/rates`, 18 apartments, 19 Dec-20 Feb, **2026-12-19T06:57:05Z**.
  - `/api/reservations` `modifiedFrom` 18 Dec, **06:57:06Z**: 1 record (P20 Airbnb 27 Dec-3 Jan, modified 18 Dec 15:03:20, amount unchanged at £1,953.78 incl. cleaning).
  - All reservations Sep 2026-Jun 2027 (334), 06:57:06Z, plus price elements for every Scott Ellis / EW13 / EW19 booking made since 21 Nov.
- **PriceLabs** (one call): `get_user_logs` (listing, 18-19 Dec): **6 entries, all Reyhan's, 18 Dec 12:27:05Z-12:27:38Z, from two different IP addresses on one login**. Plus the 18 and 19 Dec snapshot files (`raw/prices_*.json`, `raw/listing_data.json`).
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), **06:57:59Z-07:00:24Z**, 49 searches (42 + 7 re-runs with a tight box). One JSON per search (URL, dates, search guests, timestamp). "Room" = the first price line minus cleaning (and minus any extra-guest fee), before taxes.
- **`channel_checks.csv`**: **created `data/snapshots/2026-12-19/channel_checks.csv` with today's 45 Airbnb rows** (under `flock .channel_checks.csv.lock`). Each row is one search card: date = check-in, nightly = room after visible discounts / nights, source = URL + timestamp + stay + search guests + card lines + Smoobu stay total. 1455 rows include cleaning (its fee is NOT CHECKED); all other rows exclude it.
- **Booking.com live: NOT CHECKED.** This session's permission check refused the one plain Booking.com search (and the Vrbo search in the same command) at about 07:00Z. I did not try another route. Yesterday the same search hit an AWS WAF challenge.
- **Vrbo: NOT CHECKED** (same refusal). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel19/` (`air/*.json`, `smoobu_*.json`, `calc_rows.json`, `run1.txt`, `run2.txt`). Scripts: `/tmp/claude-0/s/091863761857/scratchpad/channel19s/`.)

**What changed since 18 Dec**
- No new booking, cancellation or amount change on any flat, mapped or unmapped (Smoobu `modifiedFrom` 18 Dec has only the P20 record above; Scott Ellis / EW13 / EW19 records are identical to 18 Dec). So the ledger, the Booking.com counts and the paid-vs-price checks carry over unchanged.
- **Scott Ellis 18 Dec went unsold** (no reservation on any channel covers it). 19-20 Dec is still open in Smoobu (§3).
- **1455 no longer shows tonight** (19-20 and 19-21 Dec not in a 7-result search). It still sells **2-5 Jan, which is booked in Smoobu** (§6).
- **Reyhan, 18 Dec 12:27Z: another post-handback P12 override (20-22 Dec -8% min 2, plus the Vrbo copy)** and P11 23-25 Dec -4% min 2 (§5, §13).
- **PriceLabs `booked_price` on the EW long stays was rewritten overnight** (§1). This affects the reference, not the ledger.
- Airbnb cards now show the "Last-minute discount" line on P04 1657, P05, P12 and P20 at lead 1-16. The hidden 0.9 underneath is unchanged.

### 1. Hidden Airbnb layers (a-airbnb-rules), day 51: no new booking; ledger unchanged; reference moved

- **Ledger unchanged: £5,887.34 confirmed / £8,486.20 including estimates** (strict rule £5,753.80 / £8,486.20). No Airbnb booking has been made on any flat since 17 Dec 17:20.
- **Every synced Airbnb card is still 0.765 of Smoobu at lead 1-28** (hidden 0.9 x Last-minute 15%, or x Weekly 15% at 7 n): P04 1657, P05, P06, P12, P13 (both), P20. Lead 0: 0.85 (P12 19-21 Dec). Lead 29-57: 0.90.
- **Cut-off still lead 57 yes / 58 no** (P12, search guests 2): 13 Feb (56) 0.900; 14 Feb (57) 0.900 (£565.20 / £628); 15 Feb (58) 1.000 with a visible Early booking -£34.35 (5.3%), so 0.947.
- **New: the reference changed under the EW long stays.** In the 18 Dec PriceLabs file, `booked_price` on EW13 4 Jan-8 Feb summed **£6,252** (paid £4,251.36 = 0.6800 to the penny). In today's file the same 35 nights sum **£8,248**. That is exactly the 18 Dec `price` per night (4 Jan: 165 -> 227, 5 Jan: 166 -> 228, ...). EW19's 48 nights moved from £8,951 to £12,463 the same way.
  - Paid / today's `booked_price` would read 0.515 (EW13). I keep the 18 Dec reference, because 0.68 matched it to the penny. That is strong evidence that it was the price Airbnb used.
  - So `booked_price` is not a stable booking-time price. The EW19 estimate (-£1,183.20; 4 nights after 16 Feb missing on 18 Dec) cannot be tightened from today's file.
  - The pack's `rate_leak_*` also uses today's `booked_price` (it says so).

### 2. Booking.com since 24 Oct: unchanged

`reservations.csv`, mapped refs, identical to 18 Dec. The P04 20-23 Nov triplicate is counted once.

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **19 Dec, continuing** | **35, £28,417.84** | **18, £14,913.91** | **17, £13,503.93 (47.5% of £)** |
| **19 Dec, handback-aware** | **33, £25,066.44** | **17, £13,060.84** | 16, £12,005.60 (47.9%) |

- Per day (policy `booking_markup_cut_24oct`): **24 Oct-18 Dec (56 days): 35 gross (0.63/day), 18 confirmed (0.32/day).** The 56 days before (29 Aug-23 Oct): 58 gross (1.04/day), 41 confirmed (0.73/day). This is not a clean test of the markup: P01 and P08-P10 were handed back or blocked in the second window.
- Last 14 days (5-18 Dec): 3 bookings, £3,774.73 (2 still confirmed, £2,276.40). Prior 14: 6, £5,742.85 (5 confirmed).
- **No Booking.com booking since 15 Dec** (P12 20-28 Dec, cancelled 17 Dec). The last one on a mapped in-management flat is still 8 Dec (11 days ago). Scott Ellis: 3-24 Jan, made 10 Dec, confirmed, room £3,828.68 incl. VAT £638.11. EW13 / EW19 have none.
- P12 20-28 Dec cancellation: whether Booking.com kept a fee is NOT CHECKED (Smoobu has no fee or payout line).

### 3. Scott Ellis Booking.com follow-up (t-seg-bcom-1812): 19-21 Dec is still open in Smoobu; Booking.com NOT CHECKED

**Checked from here:**
- **Smoobu (06:57:05Z): 19 Dec £403 and 20 Dec £367, both open, min 2. 21-28 Dec booked** (Airbnb 21-26 and 26-29 Dec). So **19-21 Dec (2 nights, arrival today) is the only stay left in the 18-20 Dec window**. Prices fell from £422 / £380 (PriceLabs push 18 Dec 08:19Z).
- **18 Dec went unsold.** No reservation on any channel covers it. The only Smoobu "Blocked channel" record nearby is 17-18 Dec (created 17 Dec 15:59).
- Since the 18 Dec read there is no new Smoobu record for Scott Ellis (no booking, block or modification), and no PriceLabs log entry for it (all 6 entries since 18 Dec are P11 / P12).
- **Airbnb 1823298025501355473 sells 19-21 Dec at search guests 2, 4 and 6: £781 total** (was £935): room £770.00 before, **£616.00 after the Special offer 20% (0.80 of Smoobu)**, cleaning £165. Times 06:57:59Z-06:58:05Z. 20-21 Dec (1 n) is not offered, which fits min 2. So Smoobu availability, min stay and capacity are accepted by Airbnb.
- **Expected Booking.com Standard** (ceil(Smoobu x 1.15), before promotions, cleaning £150 separate):
  - **19 / 20 Dec = £464 / £423, so £887 for 19-21 Dec.**
  - NR £798.30; Weekly / Monthly cannot sell 2 nights.
- Booking.com works for this flat on other dates: the 3-24 Jan booking (made 10 Dec, 24 days ahead) is confirmed.

**NOT CHECKED:**
- Whether 19-21 Dec is bookable on the Booking.com property page. The live check was refused at about 07:00Z; yesterday it was the WAF.
- The extranet rate-plan restrictions on 19-20 Dec (Standard / NR / Weekly / Monthly / NR Weekly: open/closed, min stay, min stay from arrival, min advance reservation, CTA/CTD).
- The request-to-book lead-time hypothesis, and the guest-count test.
- Whether Corentin ran any of yesterday's tests. The brief has no result.

**For Corentin, today, in this order:**
1. Property page, 19-21 Dec, 2 adults.
2. If the room is dropped, go to Rates & Availability > Calendar > Room 1770470801 and expand every rate plan on 19 and 20 Dec.
3. Test 29 Dec-2 Jan. It is open in Smoobu (29 Dec min 4, £668 / £644 / £732 / £521), lead 10, Standard £2,952 before promotions. If that works and 19-21 does not, the cause is lead time or same-day cut-off (Property > Policies, or Partner Support).

At stake tonight: Booking.com Standard £887 before promotions. Airbnb is selling the same stay at a £616 room.

### 4. Scott Ellis Airbnb: Special offer 20% still on every card (day 28)

Search guests 4, 06:58:10Z-06:58:22Z. Every card is hidden 0.9 x Special offer 20% = **0.720** (0.800 at lead 0). Cleaning £165 (+£15 per stay, day 7; which fee it is: NOT CHECKED).

| Stay | Smoobu 19 Dec (18 Dec) | Room after | Gap vs Smoobu |
|---|---|---|---|
| **29 Dec-2 Jan** | £2,565 (£2,662) | **£1,846.80** | **-£718.20** |
| **29 Dec-3 Jan** | £3,084 (£3,270) | **£2,220.48** | **-£863.52** |
| **30 Dec-3 Jan** | £2,416 (£2,571) | **£1,739.52** | **-£676.48** |
| **31 Dec-3 Jan** | £1,772 (£1,896) | **£1,275.84** | **-£496.16** |
| 1-3 Jan | £1,040 (£1,128) | £748.80 | -£291.20 |
| 19-21 Dec (lead 0) | £770 | £616.00 | -£154.00 |

- NYE (31 Dec) fell from £768 to £732 in Smoobu overnight. Even so, Airbnb guests pay **£425/n** for 31 Dec-3 Jan.
- No Scott Ellis Airbnb booking has been made for **20 days** (the last on 29 Nov).
- Setting: Airbnb 1823298025501355473 (and EW 1830618525454456201 / 1831296715867275872) > Pricing > Discounts > Special offer. Corentin: **confirm or revert**.

### 5. P12 Mile End: post-handback exposure (day 16)

- Smoobu 2699998 (06:57:05Z): **55 open nights between 19 Dec and 20 Feb, £11,850 at Smoobu rates. All are after the 13 Dec handback.**
  - 19-27 Dec is open (261 / 235 / 236 / 230 / 232 / 275 / 275 / 281 / 297; £2,322). Min 2, except 24-25 Dec at min 3.
  - 28 Dec-5 Jan is booked (Booking.com, confirmed). From 6 Jan it is open.
- **New Reyhan DSO: 18 Dec 12:27:05Z, 20-22 Dec -8% min 2, also copied to the Vrbo copy.** It is the third post-handback P12 override (after 16 and 17 Dec). Smoobu 20-22 Dec fell £244 / £244 / £234 -> £235 / £236 / £230. **Confirm or revert.**
- Airbnb 1414703602412646285, search guests 2:

| Stay (lead) | Smoobu | Room after | x Smoobu | Source |
|---|---|---|---|---|
| **19-21 Dec (0, tonight)** | £496 | **£421.60** (no visible line) | 0.850 | p12_12-19_12-21 06:58:41Z |
| 20-23 Dec (1) | £701 | £536.26 (Last-minute -£94.64) | 0.765 | p12_12-20_12-23 06:58:44Z |
| **20-27 Dec (1), 7 n** | £1,764 | **£1,349.44** (Weekly -£238.16) | 0.765 | p12_12-20_12-27 06:58:47Z |
| 24-27 Dec (5) | £831 | £635.70 (Last-minute -£112.20) | 0.765 | p12_12-24_12-27 06:58:50Z |
| 10-13 Jan (22) | £590 | £451.35 | 0.765 | p12_01-10_01-13 06:58:53Z |
| 13-16 / 14-17 / 15-18 Feb | £646 / £628 / £649 | £581.40 / £565.20 / £614.65 | 0.900 / 0.900 / 0.947 | 06:58:55Z-06:59:01Z |

- Vrbo copy: PriceLabs pushed it 18 Dec 12:27:53Z, with the new DSO copied. Whether the public Vrbo page shows it: NOT CHECKED. Booking.com: NOT CHECKED. Smoobu has 19-27 Dec open, so the Standard rate is most likely open too (inference).
- Fix (unchanged): block from today on every channel except the booked 28 Dec-5 Jan:
  - Smoobu > Calendar > 2699998;
  - Airbnb 1414703602412646285 > Calendar;
  - Booking.com extranet > Mile End > Calendar;
  - the Vrbo copy.
  - Or update `policy.handbacks.P12` if P12 continues.

### 6. t-p04-doublebook, day 50: 1455 no longer shows tonight but still sells booked 2-5 Jan

Smoobu 3562176: 16-20 Dec stay in progress (19 Dec booked); 20-23 Dec open (min 2); 24 Dec-3 Jan booked; 4 Jan onward open (min 3). Search guests 2.

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 room | Source |
|---|---|---|---|---|
| **19-20 / 19-21 Dec (tonight)** | booked / booked+open | **not offered** (7 results, not capped) | not offered | p04_12-19_12-20 07:00:08Z, p04_12-19_12-21 07:00:11Z |
| **2-5 Jan** | **2-3 Jan booked**, 4 Jan open | **£599.41** (Last-minute -£84.79), same as 18 Dec | not offered | p04_01-02_01-05 07:00:19Z, p04w 06:59:49Z |
| 4-7 Jan | open £371 | £561.16 (same as 18 Dec) | **£283.80** (0.765) | p04_01-04_01-07 07:00:22Z |
| 20-22 Dec (2 n) | open £317, **min 2** | not offered | **£242.50** (0.765) | p04_12-20_12-22 07:00:13Z |
| 20-23 Dec | open £474 | not offered | £362.60 (0.765) | p04w_12-20_12-23 06:59:44Z |

- Why 1455 stopped showing tonight is NOT CHECKED: it could be a block, a same-day cut-off or its own min stay. **The 2-5 Jan double-booking exposure is unchanged.**
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block 24 Dec-4 Jan now. Then block all of it, or unlist it and map it to 3562176.
- **P04 20-23 Dec min 2** (Reyhan 17 Dec 16:38:16Z, -7%) is still live: 20-22 Dec sells at a £242.50 room. This conflicts with `policy.listing_facts.P04.min_stay_rule`: **confirm or revert.**

### 7. The +15% markup check (t-bcom-markup-2511): still 0 of 5

Booking.com was not reachable from this run, so nothing is verified. For a screenshot, Standard should be ceil(today's Smoobu x 1.15):

| Flat / night | Smoobu 19 Dec | Standard | NR / Weekly / Monthly / NR Weekly |
|---|---|---|---|
| **Scott Ellis 19 / 20 Dec** | £403 / £367 | **£464 / £423** | £417.60 / £394.40 / £371.20 / £380.48; £380.70 / £359.55 / £338.40 / £346.86 |
| Scott Ellis 30 Dec | £644 | £741 | £666.90 / £629.85 / £592.80 / £607.62 |
| Scott Ellis 31 Dec | £732 | £842 | £757.80 / £715.70 / £673.60 / £690.44 |
| P20 26 Dec | £522 | £601 | £540.90 / ... |
| P11 23 / 24 / 25 Dec | £226 / £224 / £229 | £260 / £258 / £264 | NR £234.00 / £232.20 / £237.60 |
| P06 24 Dec (policy block) | £374 | £431 | - |

### 8. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

**Basis:**
- Smoobu `reservations.csv`, channel Airbnb, by `booked_on`, mapped refs.
- Last 14 = **5-18 Dec**; prior 14 = **21 Nov-4 Dec**.
- Paid = room (base price) before cleaning, extra-guest fees and commission.
- Scott Ellis and EW come from Smoobu price elements (06:57Z).
- The unsynced P04 1455 is NOT CHECKED.

| Ref | Last 14: bookings / nights / £ / £ per night | Prior 14: bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | **0** | 3 / 10 / £1,161.26 / £116.13 (+1 cancelled, 3 n, £338.12) |
| P05 | 1 / 9 / £1,917.74 / £213.08 | 1 / 5 / £1,487.14 / £297.43 |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.63 | 3 / 10 / £2,230.46 / £223.05 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| P20 | 2 / 15 / £2,115.20 / £141.01 | 1 / 1 / £426.00 / £426.00 |
| **Portfolio (mapped)** | **5 / 39 / £6,891.00 / £176.69** | **8 / 26 / £5,304.86 / £204.03** (+1 cancelled) |
| **Scott Ellis (3588993)** | **0** | 2 / 8 / £2,662.56 / £332.82 |
| **EW (13 + 19)** | **4 / 98 / £12,767.32 / £130.28** | 3 / 18 / £2,769.12 / £153.84 |
| All incl. Scott Ellis + EW | 9 / 137 / £19,658.32 / £143.49 | 13 / 52 / £10,736.54 / £206.47 |

- The windows moved one day and there were no new bookings. The changes against 18 Dec come only from the window edges: a P05 booking and an EW13 booking made 4 Dec moved into the prior window.
- **No Airbnb booking on any flat since 17 Dec.** No mapped Airbnb booking since 15 Dec. Scott Ellis: none for 20 days.
- EW: more nights (98 vs 18), but **£130.28 vs £153.84 per night (-15.3%)**. Both long stays are below the £150 floor.
- **Paid vs PriceLabs after stay discounts (Airbnb bookings made after 21 Oct):** no new booking. All of these are unexplained by policy:
  - EW13 4 Jan-8 Feb: 0.850 of expected (-£750.24), exact against the 18 Dec reference.
  - EW19 31 Dec-21 Feb: 0.850 (-£1,183.20), estimate.
  - P20 8-16 Jan: 0.854 (-£195.51), carried.

### 9. Eagle Wharf long stays (t-ew-longstay-1812) and EW open cards below the floor

- **No new long stay.** EW13 4 Jan-8 Feb (35 n, £4,251.36, £121.47/n) and EW19 31 Dec-21 Feb (52 n, £6,704.80, £128.94/n) are unchanged in Smoobu. Cleaning £150 each. Commission £682.21 / £1,062.50.
- **0.68 = 0.80 x 0.85.** That is the policy monthly 20% plus one more 15% layer, most likely the Smoobu last-minute rule. **Estimate**: Airbnb's breakdown was not seen. Smoobu channel pricing rules cannot be read through the API.
- **The EW floor is £150** (PriceLabs min, both flats, 19 Dec `listing_data`). Today's open EW cards at 0.72 go below it:
  - **EW13 20-22 Dec £144.36/n, 20-23 Dec £144.00/n, 3-4 Jan £149.76** (min 1 orphan, Reyhan +10%).
  - EW13 24-27 Dec £163.68/n. EW19 19-21 Dec (lead 0) £188.80/n. EW19 30-31 Dec (min 1 orphan) £256.32.
- Setting:
  - Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules (last-minute and LOS rules);
  - Airbnb 1830618525454456201 / 1831296715867275872 > Pricing > Discounts (Special offer 20%; Monthly).
  - If Corentin wants long stays, the monthly discount alone (0.80) keeps EW above the floor on most January nights. The extra 0.85 does not.

### 10. Other open cards (Airbnb)

**P20** (1791529331262420081):
- **Capacity, day 31: not changed.** 26-27 Dec is offered at **6** search guests: £589.33 = £399.33 room + £150 cleaning + **£40 extra guest** (06:59:12Z). Policy max is 4. Setting: Airbnb 1791529331262420081 > Guests 4. Corentin: confirm or revert.
- 26-27 Dec (1 n, min 1): £549.33 (room £399.33, 0.765 of £522).
- 3-6 Jan: room £543.91 (0.765 of £711). 3-7 Jan: room £719.86 (0.765 of £941).
- 3-10 Jan: not offered (8-9 Jan booked in Smoobu).

**P13:**
- **Monthly 25% on 3064856 (t-p13-monthly25-0512): still live.** 3-31 Jan, search guests 4, 06:59:15Z: Monthly **-£1,201.75 = 25.0% of £4,807**, which is **-£240.35 vs policy 20%** (plus Airbnb-funded savings -£116.41).
  - 3090701: -£940.20 = 20.0% of £4,701.
  - Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- **Twins still identical:** 3-6 Jan **£527.13 on both**, 3-10 Jan **£1,030.50 on both** (06:59:18Z / 06:59:21Z). Smoobu prices are equal on 3-7 Jan (167 / 163 / 163 / 162 / 166).
  - `policy.listing_facts.P13.twin_listings`: restore a small gap. This is not a change to the price level.
- 3-10 Jan (7 n): room £880.50 (0.765 of £1,151; -10% vs Weekly policy).

**P05** (search guests 6):
- 21-22 Dec (1 n, min 1): Smoobu £2,045; room £1,564.42 (0.765).
- 29-30 Dec (1 n, min 1): Smoobu £2,575; room £1,969.87 (0.765).
- 4-7 Jan: room £945.53 (0.765). 4-11 Jan (7 n): room £2,259.80 (0.765; -10% vs Weekly policy).

**P06** (policy block, numbers only): 24-27 Dec £1,051.58 total. Room £922.58 = 0.765 of £1,206.

**P14** (special setup, numbers only): PriceLabs min = base = £565. 64 open nights in Smoobu 19 Dec-20 Feb, £36,160. No channel card checked.

### 11. Discount stacking seen (19 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 1-28 | hidden 0.9 + Last-minute 15% (line now shown on P04 1657, P05, P12, P20) | **0.765** (P04 1657, P05, P06, P12, P13, P20) |
| Airbnb, lead 0 | Last-minute 15% only (no line) | 0.850 (P12) |
| Airbnb, lead 29-57 | hidden 0.9 | 0.900 (P12) |
| Airbnb, lead 58+ | Early booking £34.35 (5.3%) | 0.947 (P12) |
| Airbnb, 7 n | hidden 0.9 + Weekly 15% | 0.765 (P05, P12, P13) |
| Airbnb P13 3064856 / 3090701, 28 n | Monthly 25% / 20% (no hidden 0.9) + Airbnb monthly savings | 0.750 / 0.800 host side |
| Airbnb paid, EW13 / EW19 long stays | monthly 20% + a 15% layer (estimate) | **0.680** (18 Dec reference) |
| Airbnb Scott Ellis, EW13, EW19 | hidden 0.9 + Special offer 20% (+£15 per stay on Scott Ellis) | **0.720** (0.800 at lead 0) |
| Airbnb paid, P20 8-16 Jan (carried) | hidden 0.9 + Weekly 15% + off-card ~5.2% (estimate) | 0.726 |
| Booking.com paid, Scott Ellis 3-24 Jan (carried) | Standard x Weekly x promotions of about 31% (estimate) | 0.674 |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED live |

### 12. Parity table

- Expected = Smoobu x policy (Airbnb 0%; weekly 15% at 7+ n; monthly 20% at 28+ n).
- Displayed = room after visible discounts, before taxes, excluding cleaning (and the P20 £40 extra-guest fee).
- Source = the matching row in `data/snapshots/2026-12-19/channel_checks.csv` (URL + timestamp).

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Scott Ellis** | Airbnb | **19-21 Dec (0)** | 2, 4, 6 | £770 | £770 | £616.00 | -20.0% | FLAG | se2/se4/se6_12-19_12-21 06:57:59Z-06:58:05Z |
| **Scott Ellis** | Airbnb | **29 Dec-2 Jan / 29 Dec-3 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan** / 1-3 Jan | 4 | £2,565 / £3,084 / £2,416 / £1,772 / £1,040 | same | **£1,846.80 / £2,220.48 / £1,739.52 / £1,275.84** / £748.80 | -28.0% x5 | FLAG | se4_12-29_01-02 06:58:10Z ... se4_01-01_01-03 06:58:22Z |
| **Scott Ellis** | **Booking.com** | **19-21 Dec** | - | £770 | Standard £887 (+15%) | **NOT CHECKED: live check refused ~07:00Z; room dropped on 18 Dec per Corentin** | - | - | Smoobu rates 06:57:05Z |
| **EW13 / EW19 paid** | Airbnb | 4 Jan-8 Feb (35 n) / 31 Dec-21 Feb (52 n) | - | PriceLabs £6,252 / ~£9,860 (18 Dec ref.) | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu price elements 06:57Z; 18 Dec prices_3593000/1.json |
| EW19 | Airbnb | 19-21 Dec (0) / **30-31 Dec (1 n)** | 2 | £472 / £356 | same | £377.60 / £256.32 | -20.0% / -28.0% | FLAG | ew2_12-19_12-21 06:58:24Z, ew2_12-30_12-31 06:58:36Z |
| EW13 | Airbnb | **20-22 Dec / 20-23 Dec** / 24-27 Dec / **3-4 Jan (1 n)** | 2 | £401 / £600 / £682 / £208 | same | **£288.72 / £432.00** / £491.04 / **£149.76** (all four of the bold are < £150/n floor) | -28.0% x4 | FLAG | ew2_12-20_12-22 06:58:27Z ... ew2_01-03_01-04 06:58:39Z |
| **P12** | Airbnb | **19-21 Dec (0)** / 20-23 Dec / **20-27 Dec (7 n)** / 24-27 Dec / 10-13 Jan | 2 | £496 / £701 / £1,764 / £831 / £590 | not for sale (post-handback) | **£421.60** / £536.26 / **£1,349.44** / £635.70 / £451.35 | -15.0% / -23.5% / -10.0% vs Weekly / -23.5% x2 | FLAG (+ post-handback) | p12_12-19_12-21 06:58:41Z ... p12_01-10_01-13 06:58:53Z |
| P12 | Airbnb | 13-16 / 14-17 / 15-18 Feb (56/57/58) | 2 | £646 / £628 / £649 | same | £581.40 / £565.20 / £614.65 | -10.0% / -10.0% / -5.3% (Early booking, visible) | FLAG / FLAG / OK (visible) | 06:58:55Z, 06:58:58Z, 06:59:01Z |
| P12 Vrbo copy | Vrbo | 19-27 Dec | - | £230-£297 | not for sale | NOT CHECKED: live check refused | - | - | PriceLabs push 18 Dec 12:27:53Z |
| **P20** | Airbnb | 26-27 Dec (1 n) / 3-6 Jan / 3-7 Jan | 2 | £522 / £711 / £941 | same | £399.33 / £543.91 / £719.86 | -23.5% x3 | FLAG | p20_12-26_12-27 06:59:04Z, p20_01-03_01-06 06:59:07Z, p20_01-03_01-07 07:00:24Z |
| P20 | Airbnb | 26-27 Dec | **6** | £522 | not for sale (max 4) | £399.33 + £40 extra guest | - | FLAG (guests) | p20g6_12-26_12-27 06:59:12Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,807 | £3,845.60 | £3,605.25 host side (£3,488.84 guest) | **-6.25% (-£240.35)** | **FLAG** | p13n_01-03_01-31 06:59:15Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,701 | £3,760.80 | £3,760.80 host side | 0.0% | OK | p13n_01-03_01-31 06:59:15Z |
| P13 both twins | Airbnb | 3-6 Jan / 3-10 Jan (7 n) | 4 | £493 / £1,151 | £493 / £978.35 | £377.13 / £880.50 (identical on both) | -23.5% / -10.0% | FLAG (+ identical twins) | p13n_01-03_01-06 06:59:18Z, p13n_01-03_01-10 06:59:21Z |
| P05 | Airbnb | **21-22 Dec (1 n)** / **29-30 Dec (1 n)** / 4-7 Jan | 6 | £2,045 / £2,575 / £1,236 | same | £1,564.42 / £1,969.87 / £945.53 | -23.5% x3 | FLAG | p05_12-21_12-22 06:59:24Z, p05_12-29_12-30 06:59:27Z, p05_01-04_01-07 06:59:30Z |
| P05 | Airbnb | 4-11 Jan, 7 n | 6 | £2,954 | £2,510.90 | £2,259.80 | -10.0% | FLAG | p05_01-04_01-11 06:59:33Z |
| P04 1657 | Airbnb | **20-22 Dec (2 n, min 2)** / 20-23 Dec / 4-7 Jan | 2 | £317 / £474 / £371 | 20-22: not for sale under the min-3 policy; others same | **£242.50** / £362.60 / £283.80 | -23.5% x3 | FLAG (min 2) | p04_12-20_12-22 07:00:13Z, p04w_12-20_12-23 06:59:44Z, p04_01-04_01-07 07:00:22Z |
| **P04 unsynced 1455** | Airbnb | **2-5 Jan** | 2 | **2-3 Jan booked** | not for sale | **£599.41 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_01-02_01-05 07:00:19Z, p04w_01-02_01-05 06:59:49Z |
| P04 1455 | Airbnb | 4-7 Jan / 19-20 Dec / 19-21 Dec | 2 | open £371 / booked / booked+open | n/a (unsynced) | £561.16 incl. cleaning / not offered / not offered | n/a | FLAG (unsynced) | p04_01-04_01-07 07:00:22Z, p04_12-19_12-20 07:00:08Z, p04_12-19_12-21 07:00:11Z |
| P06 | Airbnb | 24-27 Dec | 2 | £1,206 | (policy block) | £922.58 | -23.5% | numbers only | p06w_12-24_12-27 06:59:55Z |
| P11 | Booking.com | 23-25 Dec | - | £226 / £224 / £229 | Standard £260 / £258 / £264 | NOT CHECKED: live check refused | - | - | Smoobu rates 06:57:05Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: live check refused ~07:00Z (WAF on 18 Dec) | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: refused / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. Largest vs Smoobu (open cards):

| Item | Gap |
|---|---|
| Scott Ellis 29 Dec-3 Jan | **£863.52** |
| Scott Ellis 29 Dec-2 Jan | **£718.20** |
| Scott Ellis 30 Dec-3 Jan | £676.48 |
| P05 29-30 Dec (1 n) | £605.13 |
| Scott Ellis 31 Dec-3 Jan | £496.16 |
| P05 21-22 Dec (1 n) | £480.58 |
| P12 20-27 Dec (post-handback) | £414.56 |
| Scott Ellis 1-3 Jan | £291.20 |
| P05 4-7 Jan | £290.47 |
| P13 3064856 monthly excess (vs policy) | £240.35 |

Realised (booked) leaks: none new today. Carried: EW19 -£1,183.20 (estimate) and EW13 -£750.24 vs policy.

### 13. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.850 / 0.800 / 0.765 / 0.720 | £90.00 / £85.00 / £80.00 / £76.50 / £72.00 | £76.05 / £71.83 / £67.60 / £64.64 / £60.84 |
| Airbnb EW long stays (paid, 0.680 of PriceLabs) | £68.00 | £57.46 |
| Airbnb P20 8-16 Jan (paid, 0.726, carried) | £72.56 | £61.31 |
| Booking.com Scott Ellis 3-24 Jan (paid, carried) | £67.42 | £57.31 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` is identical to 18 Dec, and `warnings` is empty.
- The model ordering holds: Vrbo > Booking.com > Direct > Airbnb on net.
- On what guests actually see, **every Airbnb card (0.765-0.90) is at or below the Direct model (0.90)**. So "Direct is the cheapest guest price" fails on Airbnb today, unless the direct site applies its own discount on top. Same-date ordering is NOT CHECKED (Booking.com and Vrbo unreachable, no direct URL).

**`rate_leak_next_30`** (pack 19 Dec; expected = today's PriceLabs `booked_price`, a moving reference, see §1):

| Flat | Pack 18 Dec | Pack 19 Dec | After 15/20% stay discounts (19 Dec) | Notes |
|---|---|---|---|---|
| P04 | -27.9% (10 n) | -27.2% (9 n) | -17.5% | all Airbnb |
| P05 | -12.0% (16 n) | **-13.7%** (16 n) | -4.4% | all Airbnb |
| P06 | -47.9% (12 n) | **-50.9%** (11 n) | -42.2% | policy block, numbers only |
| P11 | -23.8% (10 n) | **-26.0%** (10 n) | -16.3% | all Booking.com: paid £232.20 = 0.84 of price after stay discounts. This is promotions (policy), size about 30% off the x1.2 reference |
| P12 | null | null | null | handback-aware |
| P13 | -46.8% (4 n) | -46.6% (4 n) | -46.6% | 3064856 Booking.com only (promotions, policy); **the pack still omits 3090701** |
| P20 | -34.4% (19 n) | -34.4% (19 n) | -22.9% | all Airbnb |
| Top level | null | null | - | - |

The moves on P05 / P06 / P11 come from the reference rising (no booking changed).

### 14. Fees and min stay

**Fees:**
- Cards reconcile with these cleaning fees:
  - P04 1657: £129 (2 n) / £142 (3 n);
  - P05: £195;
  - P06: £129;
  - P12: £125 (2 n) / £150 (3+ n);
  - EW13 / EW19 / P13 / P20: £150.
- **Scott Ellis £165 per stay (+£15, day 7; which fee it is: NOT CHECKED).** Its Booking.com cleaning is £150 (3-24 Jan price elements).
- P20 adds £40 at 6 search guests.
- 1455 cleaning and all Booking.com fees: NOT CHECKED.

**Min stay (Smoobu vs cards):**
- Scott Ellis 19-20 Dec min 2: Airbnb is consistent (19-21 offered; 20-21 not offered). Booking.com: NOT CHECKED (§3).
- **P04 20-23 Dec min 2** (Reyhan 17 Dec): offered (20-22 Dec). Policy is min 3: confirm or revert.
- **P12 20-22 Dec min 2** (Reyhan 18 Dec 12:27:05Z, -8%), post-handback: confirm or revert.
- **P11 23-25 Dec -4% min 2** (Reyhan 18 Dec 12:27:28Z, plus the Vrbo copy): fills the 3-night gap between booked 22 and 26 Dec. Fits; Booking.com display NOT CHECKED.
- P11 18 Dec +10% min 1 (Reyhan 12:27:38Z): the night has passed. Whether it sold: no reservation covers 18 Dec, so it did not.
- **EW19 30 Dec min 1** (£256.32 room) and **EW13 3 Jan min 1** (£149.76, below the floor): orphan nights still offered.
- P05 21 and 29 Dec min 1: offered. P20 26 Dec min 1: offered.
- Booking.com rate-plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **High: Scott Ellis Special offer 20% (day 28) on NYE.**
   - Cards: 29 Dec-3 Jan £2,220.48 (-£863.52); 29 Dec-2 Jan £1,846.80 (-£718.20); 30 Dec-3 Jan £1,739.52 (-£676.48); 31 Dec-3 Jan £1,275.84 (-£496.16).
   - Setting: Airbnb 1823298025501355473 (and EW 1830618525454456201 / 1831296715867275872) > Pricing > Discounts > Special offer. Corentin: confirm or revert.
2. **Critical: hidden Airbnb layers, day 51.**
   - Ledger unchanged: **£5,887.34 confirmed / £8,486.20 including estimates**.
   - Every synced card is 0.765 at lead 1-28: P05 1-night 21 Dec -£480.58 and 29 Dec -£605.13; P20, P13, P04 1657 and P12 likewise.
   - New: PriceLabs rewrote `booked_price` on the EW long stays overnight (EW13 £6,252 -> £8,248 for the same nights). The ledger stays on the 18 Dec reference.
   - Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules (last-minute and LOS); Airbnb > each listing > Pricing > Discounts.
3. **Critical (Corentin): P12 on sale after the handback (day 16).**
   - 55 open nights / £11,850. Airbnb sells 19-21 Dec (tonight) at a £421.60 room and 20-27 Dec at £1,349.44.
   - **Reyhan added a third post-handback DSO, 20-22 Dec -8% min 2 (18 Dec 12:27:05Z, plus the Vrbo copy): confirm or revert.**
   - Fix: block from today on Smoobu 2699998, Airbnb 1414703602412646285, the Booking.com calendar and the Vrbo copy (except 28 Dec-5 Jan). Or update `policy.handbacks.P12`.
4. **High: Scott Ellis 19-21 Dec on Booking.com, the last night of the window (t-seg-bcom-1812).**
   - Smoobu is open (£403 / £367, min 2). Airbnb sells it (£616 room). 18 Dec went unsold.
   - Booking.com Standard would be £887 before promotions. Bookability is NOT CHECKED.
   - Corentin: property page 19-21 Dec 2 adults; then Room 1770470801 rate-plan restrictions on 19-20 Dec; then test 29 Dec-2 Jan.
5. **Critical: unsynced 1455 still sells booked P04 nights (2-5 Jan, £599.41), day 50.** It no longer shows tonight (cause NOT CHECKED).
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block 24 Dec-4 Jan now, then unlist it or map it to 3562176.
6. **High: P13 3064856 Monthly 25% vs policy 20%: -£240.35 on 3-31 Jan.**
   - Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%.
   - Twins identical on 3-6 and 3-10 Jan (£527.13 / £1,030.50 on both).
7. **High: EW below the £150 floor (t-ew-longstay-1812).**
   - Long stays at £121.47 / £128.94 per night (carried).
   - Open cards EW13 20-22 Dec £144.36/n and 20-23 Dec £144.00/n; 3-4 Jan £149.76.
   - Setting: Smoobu Airbnb Default pricing rules for EW13 / EW19 and the EW Special offer.
8. **High: Reyhan's edits, confirm or revert.**
   - 18 Dec 12:27Z (6 log entries, two different IP addresses on one login): P12 20-22 Dec -8% min 2 (post-handback).
   - Still live from 17 Dec: P04 20-23 Dec min 2 (against the min-3 rule); EW19 30 Dec +25% min 1; EW13 3 Jan +10% min 1 (below the floor at 0.72).
   - P11 23-25 Dec -4% min 2 fits and needs no action.
9. **High: t-bcom-markup-2511 still 0 of 5** (Booking.com not reachable).
   - Booking.com since 24 Oct: 35 / 18 / 17 continuing; 0.63 bookings/day vs 1.04/day in the 56 days before (confounded by handbacks).
   - No Booking.com booking since 15 Dec.
10. **Medium: Airbnb monitoring.**
    - Mapped: 5 vs 8 bookings (£176.69 vs £204.03 per night).
    - Scott Ellis: 0 vs 2.
    - EW: 4 vs 3, but £130.28 vs £153.84 per night.
    - No Airbnb booking anywhere since 17 Dec.
11. **Medium: P20 capacity 6, day 31** (+£40 at 6 search guests). Setting: Airbnb 1791529331262420081 > Guests 4.
12. **Medium: Scott Ellis +£15 per stay (t-seg-fee-1312), day 7.** Check Airbnb 1823298025501355473 > Pricing > Fees.

Data gaps:
1. Booking.com live: NOT CHECKED. The one plain search was refused by this session's permission check at about 07:00Z (the 18 Dec attempt hit the AWS WAF); no other route was tried. This covers:
   - whether Scott Ellis 19-21 Dec is bookable, and why the room dropped on 18 Dec;
   - Standard vs Smoobu, derived plans and the +15% check;
   - promotions in force, plan minimums and fees;
   - whether P12 19-27 Dec and P11 23-25 Dec are on sale.
2. Vrbo (refused), Agoda (not tried) and Direct (no URL): NOT CHECKED. Same-date ordering (Direct < Airbnb / Booking.com / Vrbo) cannot be tested. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
3. PriceLabs `booked_price` changed overnight for booked EW nights (now equals the 18 Dec price). Booking-time prices are not available from PriceLabs, so:
   - the EW19 -£1,183.20 stays an estimate;
   - pack `rate_leak_*` is "paid vs a moving reference".
4. Airbnb's own breakdown of the EW 0.68 and of the P20 8-16 Jan off-card ~5.2% was not seen. Smoobu channel pricing rules cannot be read through the API.
5. Why 1455 stopped showing for 19-21 Dec, and 1455's fees: NOT CHECKED. 1455 is excluded from Airbnb monitoring.
6. Whether Corentin ran yesterday's Scott Ellis Booking.com tests, and which other dates worked: not recorded.
7. P12 Booking.com 20-28 Dec cancellation fee: NOT CHECKED.
8. The pack's P13 rate-leak line omits 3090701. The top-level `rate_leak_next_30` is null.
9. Stored check history: only the 18 and 19 Dec `channel_checks.csv` files exist.
