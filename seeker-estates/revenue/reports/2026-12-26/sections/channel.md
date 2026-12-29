## Channel parity

Run date D = 2026-12-26 (Saturday, Boxing Day, GMT). I read `data/policy.json` first and do not re-raise what it settles: 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, P02/P03/P06/P07 blocks, P14 setup. P06 (policy block, reopened 4-30 Jan under a-p06-reopen-0912), P14 and P12 (handback) are numbers only.

**Sources (all read-only)**
- **Smoobu GET** at **2026-12-26T06:57:17Z**: `/api/rates` for 18 apartments, 26 Dec 2026-10 May 2027; `/api/reservations` `modifiedFrom` 25 Dec (1 record); all reservations Sep 2026-Jun 2027 (342, was 341). `price-elements` read for the new booking at 06:57:37Z. Amounts, dates and types only: no guest fields, ids or guest counts.
- **PriceLabs** (two calls, one at a time): `get_listing_date_overrides` 3588993, 26 Dec-3 Jan; `get_user_logs` (listing) for 3288517, 3593000, 3588993, 3064856, 3090701, 3562176, 25-26 Dec: **2 entries, both Reyhan, 25 Dec, one IP address.** Prices from `data/snapshots/2026-12-26/raw/prices_*.json` and `prices.csv`; 25 Dec files for day-over-day.
- **Live Airbnb**: public airbnb.co.uk map searches (curl), **06:58:28Z-07:01:09Z**, 59 searches, none blocked; 1455 room pages 2-5 and 15-18 Jan (2 adults) at **07:01:56Z / 07:01:58Z** (HTTP 200). "Room" = first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: created `data/snapshots/2026-12-26/channel_checks.csv`, **55 Airbnb rows** (under `flock .channel_checks.csv.lock`). Date = check-in; source holds URL, timestamp, stay, search guests, card lines, Smoobu stay total. Cleaning excluded except on 1455 rows (fee NOT CHECKED, included).
- **Booking.com live: NOT CHECKED** (one plain search, Marylebone 13-21 Jan, 2 adults, at **07:01:45Z** returned an AWS WAF challenge, HTTP 202; no retry, no other route). **Vrbo: NOT CHECKED** (session proxy refused www.vrbo.com, 403, 07:01:49Z). **Agoda: NOT CHECKED** (not live, a-agoda-0112). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel26/`; scripts `/tmp/claude-0/s/091863761857/scratchpad/channel26s/`.)

**What changed since 25 Dec**
- **One new booking: P06 Booking.com 13-21 Jan** (created 25 Dec 21:18 Smoobu clock, type "modification of booking", modified 21:21:34; what was modified: NOT CHECKED). §1. No new Airbnb booking; no cancellation; no other availability change in Smoobu.
- **Reyhan's 25 Dec saves** (PriceLabs log), each followed by a push in wave (b) ~22 s later, so wave (b) had saves behind P06 and EW13. The P06 booking (21:18) came **9 h after** wave (b), so the wave did not come from the booking.
  - 12:27:04Z: **P06 25-26 Dec -10%, min 2** (was -18%). 26 Dec Smoobu £304 -> **£219**, open, but 27 Dec is booked, so tonight cannot sell at min 2 (cut on an unsellable night).
  - 12:27:55Z: **EW13 25-29 Dec -10%, min 2** (was 24-26 Dec -12% min 3). 26 Dec min 3 -> 2 (done); **28 Dec still min 2 (ask: min 1, not done)**; the -10% is **new on 27-28 Dec** (£242 / £296 -> £223 / £270, -£45).
- **PriceLabs now registers P04 15-17 Jan as booked** (16-17 Jan carry booked_price 124 / 122, ADR £95.62; 15 Jan "Booked (Check-In)" without a price). **It has not registered P06 13-20 Jan** (booking_status blank, user_price 200 on all 8 nights).
- **Scott Ellis**: DSOs unchanged since 24 Dec 15:00:26Z (29 / 30 Dec -8%, 31 Dec 0%, 1 / 2 Jan -8%); engine moved 29 Dec-2 Jan £2,225 -> **£2,251**. Offer still on (day 35).
- **P05 29 Dec gap-blocker** £2,154 -> **£1,979**, still min 1 and open on Airbnb at £1,513.93 room.
- **EW13 3-4 Jan** £204 -> £199: card **£143.28, £6.72 under the £150 floor** (yesterday £3.12).
- 1455: same prices as 22, 24 and 25 Dec over both booked windows (day 57).

### 1. New booking: P06 Booking.com 13-21 Jan (8 n, lead 19), numbers only

| Layer | £ (8 n) | £/n | Ratio |
|---|---|---|---|
| PriceLabs `uncustomized_price` | £1,545 (180/183/200/206/196/192/194/194) | £193.13 | - |
| **PriceLabs / Smoobu price at booking** (floor £200 on 7 of 8 nights) | **£1,606** (200/200/200/206/200/200/200/200) | £200.75 | 1.000 |
| Booking.com Standard = ceil(Smoobu x 1.15) | £1,847 (230 x 7 + 237) | £230.88 | 1.150 |
| Policy expectation: Weekly plan (Standard x 0.85) | £1,569.95 | £196.24 | 0.978 |
| **Paid room (`basePrice`, VAT £171.81 inside)** | **£1,030.88** | **£128.86** | **0.642 of Smoobu, 0.558 of Standard, 0.657 of Weekly** |
| Cleaning (Smoobu `price-details`) | £129 | | matches Smoobu P06 £129 |
| Commission | **£208.78 = 18.00% of £1,159.88** (room + cleaning) | | |

- **Price in force at booking.** P06 was last pushed 25 Dec 12:27:26Z, before the booking; today's Smoobu (06:57:17Z) equals the 25 Dec 06:58Z read on all 8 nights. So £1,606 is the price that was live.
- **Booking.com layers.** Paid is **-£539.07 (-34.3%) below the Weekly-plan expectation**, all from stacked Booking.com promotions (policy: kept; size reported only). Lead 19 puts it inside Last Minute (30 days). No combination of the known promotion sizes (NR 10%, Weekly 15%, Monthly 20%, Mobile 10%, Genius 10/15/20%, Last Minute 10/15%, occupancy -5%, Early Booker, country 10%) reproduces 0.558 exactly (nearest 0.5577). Which plan and promotions stacked: **NOT CHECKED** (needs the Booking.com reservation breakdown; extranet not reachable).
- **The £200 PriceLabs minimum does not hold on Booking.com**: the guest room rate is **£128.86/n, 35.6% under the floor**.
- **Commission 18.0% > 15%.** Policy explains above 15% only where the Visibility Booster is on; the booster is recorded for Camden and Shepherd's Bush, not P06. **Ask Corentin whether the booster is on for P06 in January** (not assumed).
- **Net to owner**: room £1,030.88 x 0.82 = **£845.32 (£105.67/n), £52.64 per £100 Smoobu** (£51.19 if the 18% on cleaning is also charged to the room). On an Airbnb card for the same 8 nights (0.765, hidden 0.9 x Weekly 15%, as on P06 4-30 Jan yesterday and 9-13 / 21-24 Jan today) the net would be about **£1,038.16** (estimate). **Booking.com netted about £192.84 less than Airbnb would have on this stay**, so "Booking.com nets at least Airbnb" fails on this booking (estimate).
- **Closed everywhere?**
  - Smoobu: 13-20 Jan unavailable (06:57:17Z).
  - Airbnb: **closed**. P06 was not returned for 13-21, 13-16, 15-19 or 18-21 Jan (07:00:49Z-07:00:58Z) while it was returned in the same box for 9-13 Jan (£621.18 room, 07:00:46Z) and 21-24 Jan (£475.06, 07:01:01Z). 4-30 Jan (spanning the booking) is no longer returned.
  - Booking.com: source channel; displayed availability NOT CHECKED (WAF 07:01:45Z). Vrbo / Agoda: NOT CHECKED.
  - PriceLabs: **still prices 13-20 Jan as open** (not registered; a-tidy).
- Rest of 4-30 Jan on Airbnb: 4-7 Jan £627 -> £479.65 (0.765); 9-13 Jan £812 -> £621.18 (0.765); 21-24 Jan £621 -> £475.06 (0.765); 25-28 Jan £625 -> £562.50 (0.900); 27-30 Jan £672 -> £604.80 (0.900). Gaps now 4-12 Jan (9 n) and 21-30 Jan (10 n). For a-p06-reopen-0912 (A): the stated floor must be read as a Smoobu floor; the Booking.com stack takes it to 0.558 of Standard.

### 2. Hidden Airbnb layers (a-airbnb-rules), day 58

- **No new Airbnb booking**, so the ledger is unchanged: **£6,754.97 confirmed / £9,353.83 incl. estimates; 13 of 14** post-21 Oct Airbnb bookings below PriceLabs minus the policy stay discounts.
- Today's cards (ratio = room after visible discounts / Smoobu), same pattern as 25 Dec:
  - **All nights within 28 days: 0.765** (hidden 0.9 x Last-minute 15%; line shown on some cards, not others, same total): P04 1657 (4-7, 12-15, 19-22 Jan), P05 (29-30 Dec, 4-7 Jan), P06 (4-7, 9-13, 21-24 Jan), P12 10-13 Jan, P13 both 3-6 Jan, P20 3-6 / 3-7 Jan.
  - **Straddling 28 days: 0.807** P05 22-25 Jan (lead 27-29).
  - **Lead 29+: 0.900**, no line: P05 24-27 Jan, P06 25-28 / 27-30 Jan, P13 both 25-28 Jan, P20 25-28 Jan.
  - **28 nights: 1.000 before Monthly** (P13, §4).
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules: remove the hidden -10%, Last-minute 15% within 28 days and the 60+ day early-bird 15%; keep visible weekly/monthly. Read 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701 first and change nothing until read; open the P05 29 Apr-8 May breakdown.

### 3. Eagle Wharf 0.68 long stays (t-ew-longstay-1812)

- No new EW booking. EW13 4 Jan-8 Feb (35 n, £4,251.36 room) and EW19 31 Dec-21 Feb (52 n, £6,704.80) unchanged: **-£750.24 exact / -£1,183.20 estimate**. EW19 arrives in 5 days, EW13 in 9; payouts fixed.
- Short cards: **0.720** (hidden 0.9 x Special offer 20%) EW13 27-29 Dec (£354.96), 3-4 Jan (**£143.28 < £150 floor**), EW19 30-31 Dec (£244.80); **0.800** EW13 26-28 Dec (lead 0, £355.20, now offered after the min-2 save). 26-27 and 28-29 Dec not offered (min 2).
- Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules (no last-minute on 28+ nights); PriceLabs 3593000 28 Dec min 1. Reyhan's 25 Dec 12:27:55Z EW13 -10% on 27-28 Dec goes to Corentin as **confirm or revert** (-£45).

### 4. Scott Ellis Special offer (t-scott-ellis-2011), day 35, and the NYE card (arrival 29 Dec, in 3 days)

Search guests 4, 06:58:28Z-06:58:39Z. Every card = hidden 0.9 x Special offer 20% = **0.720**. Cleaning £165 (t-seg-fee-1312, day 14).

| Stay (lead) | Smoobu 26 Dec (25 Dec) | Room after | Gap vs Smoobu (25 Dec) |
|---|---|---|---|
| **29 Dec-3 Jan (3)** | **£2,755 (£2,738)** | **£1,983.60** | **-£771.40** (-£766.64) |
| 29 Dec-2 Jan (3) | £2,251 (£2,225) | £1,620.72 | -£630.28 |
| 30 Dec-3 Jan (4) | £2,166 (£2,158) | £1,559.52 | -£606.48 |
| **NYE 31 Dec-3 Jan (5)** | £1,621 (£1,631) | **£1,167.12** | -£453.88 |
| 1-3 Jan (6) | £1,028 (£1,039) | £740.16 | -£287.84 |

- Nightly 29 Dec-2 Jan: 589 / 545 / 593 / 524 / 504 (25 Dec 580 / 527 / 592 / 526 / 513). **No save since 24 Dec 15:00:26Z** (overrides read today); SEG push 25 Dec 08:17:41Z = engine.
- vs the t-scott-ellis-2011 one call (29 Dec -5% £599, 31 Dec +2% £604, 1 Jan -3% £555, hold 30 Dec £527 and 2 Jan £513 = about £2,798, estimate): today £2,755, **-£43**. The 29 / 30 Dec -8% and 1 / 2 Jan -8% DSOs still sit on top of the 20% offer.
- No Scott Ellis Airbnb booking for 27 days (last created 29 Nov).
- Setting: PriceLabs 3588993 DSOs 29-30 Dec and 1-2 Jan to Corentin as **confirm or revert** (revert = the one call above). Airbnb 1823298025501355473 > Pricing > Discounts > Special offer: keep or end, not both.
- Booking.com NYE: NOT CHECKED (WAF 07:01:45Z). For a screenshot, Standard = ceil(Smoobu x 1.15): 29 / 30 / 31 Dec / 1 Jan = **£678 / £627 / £682 / £603** (25 Dec £667 / £607 / £681 / £605).

### 5. P13 Monthly 25% on both listings (t-p13-monthly25-0512), sixth day on 3090701

| Listing | 3-31 Jan Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|
| 3064856 (1571600691689064213) | £4,699 (was £4,720) | -£1,174.75 (25.0%) | £3,524.25 (0.750) | **-£234.95** |
| 3090701 (1587576514709814818) | £4,846 (was £4,838) | -£1,211.50 (25.0%) | £3,634.50 (0.750) | **-£242.30** |

- Airbnb-funded "monthly stay savings" (-£113.90 / -£117.32) on the guest side only. One flat, about £240 per 28-night stay, none on the books. No P13 save in the 25-26 Dec log.
- Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.

### 6. Unsynced P04 copy 1455 (t-p04-doublebook), day 57: still on sale over both booked windows

Search centred on 1455 (Entire home, 2+ bedrooms), prices incl. cleaning (fee NOT CHECKED). Smoobu 3562176: 2-3 Jan and 15-17 Jan booked.

| Stay | 4 guests (timestamp) | 2 guests (timestamp) | 25 Dec |
|---|---|---|---|
| **2-5 Jan** | £599.41 (06:59:40Z) | £599.41 (07:00:10Z) | £599.41 |
| **2-4 Jan** | £451.77 (06:59:43Z) | £451.77 (07:00:13Z) | £451.77 |
| **3-5 Jan** | £419.64 (06:59:46Z) | £419.64 (07:00:16Z) | £419.64 |
| 1-4 Jan | not returned (06:59:48Z) | not returned (07:00:19Z) | not returned |
| **15-18 Jan** | £543.57 (06:59:51Z) | £543.57 (07:00:21Z) | £543.57 |
| **14-17 Jan** | £542.80 (06:59:54Z) | £542.80 (07:00:24Z) | £542.80 |
| **15-17 Jan** | £402.81 (06:59:57Z) | £402.81 (07:00:27Z) | £402.81 |
| **16-18 Jan** | £404.34 (06:59:59Z) | £404.34 (07:00:29Z) | £404.34 |
| **17-20 Jan** | £539.75 (07:00:02Z) | £539.75 (07:00:32Z) | £539.75 |

- Unchanged to the penny since 22 Dec (2-3 Jan) and 25 Dec (15-17 Jan): 1455 does not follow Smoobu. Open dates still double-listed: 4-7 Jan 1455 £561.16 vs 1657 £441.11; 12-15 Jan £545.10 vs £421.99 (incl. cleaning, same search). 1455 accepts 2-night stays against the P04 minimum of 3.
- **Checkout: NOT VERIFIED.** Room pages 2-5 and 15-18 Jan returned HTTP 200 (07:01:56Z / 07:01:58Z); the 15-18 Jan source still carries "Save £74 with a last-minute discount"; the booking widget renders client-side, so checkout was not run.
- Setting: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan today; then unlist 1455 or map it to 3562176 in Smoobu.

### 7. Discount stacking seen (26 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, all nights within 28 days | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P04 1657, P05, P06, P12, P13 x2, P20) |
| Airbnb synced, straddling 28 days | hidden 0.9 + 15% on nights at lead 28 or less | **0.807** (P05 22-25 Jan) |
| Airbnb synced, lead 29-60 | hidden 0.9 (no line) | **0.900** (P05, P06 x2, P13 x2, P20) |
| Airbnb paid, lead 126, 9 n (carried) | Weekly 15% + second 15% (early bird 60+, inference) | 0.7225 (P05 29 Apr-8 May) |
| Airbnb P13 28 n (lead 8) | **Monthly 25% on both** + Airbnb-funded savings | 0.750 host side |
| Airbnb Scott Ellis / EW, lead 1-8 | hidden 0.9 + Special offer 20% (+ SEG DSOs -8% x4 inside Smoobu) | **0.720** |
| Airbnb EW13, lead 0 | Special offer 20% | 0.800 |
| Airbnb paid, EW long stays (carried) | 20% + extra 15% (estimate) | 0.680 |
| Airbnb 1455 (unsynced) | own prices; Last-minute line on some stays | 1.07-1.13 x Smoobu incl. cleaning (not comparable) |
| **Booking.com paid, P06 13-21 Jan (new)** | +15% markup, then stacked promotions (which: NOT CHECKED; inside Last Minute 30 days) | **0.642** (0.558 of Standard) |
| Booking.com paid, P11 1-7 Feb (carried) | +15% markup, stacked promotions | 0.844 (0.733 of Standard) |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 07:01:45Z) |

### 8. Parity table

Expected = Smoobu x (1 + markup) x (1 - channel discount) x policy stay discount. Airbnb markup 0%; Booking.com Standard = ceil(Smoobu x 1.15). Displayed = room after visible discounts, before taxes, excl. cleaning, host side. Source = matching row in `data/snapshots/2026-12-26/channel_checks.csv` (URL + timestamp) unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P06 booking** | Booking.com paid | 13-21 Jan (19) | - | £1,606 | £1,569.95 (Weekly of Standard £1,847) | **£1,030.88** | **-34.3%** (promotions, policy) | numbers only; commission 18% ask | Smoobu reservations + price-elements 06:57:17Z / 06:57:37Z; raw/prices_3288517.json |
| P06 | Airbnb | 13-21 / 13-16 / 15-19 / 18-21 Jan | 2 | booked | not for sale | not returned | - | OK (closed) | p06w_01-13_* / 01-15_* / 01-18_* 07:00:49Z-07:00:58Z |
| P06 | Airbnb | 4-7 / 9-13 / 21-24 Jan (9 / 14 / 26) | 2 | £627 / £812 / £621 | (policy block) | £479.65 / £621.18 / £475.06 | -23.5% x3 | numbers only | p06w_* 07:00:43Z-07:01:01Z |
| P06 | Airbnb | 25-28 / 27-30 Jan (30 / 32) | 2 | £625 / £672 | (policy block) | £562.50 / £604.80 | -10.0% x2 | numbers only | p06w_* 07:01:04Z / 07:01:07Z |
| P06 | Airbnb | 26-28 Dec (0) | 2 | 27 Dec booked | not for sale | not returned | - | OK | p06w_12-26_12-28 07:00:40Z |
| P06 | Booking.com | 13-21 Jan | 2 | booked | closed | NOT CHECKED: AWS WAF challenge 07:01:45Z | - | - | - |
| **Scott Ellis** | Airbnb | 29 Dec-3 Jan / 29 Dec-2 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan / 1-3 Jan (3-6) | 4 | £2,755 / £2,251 / £2,166 / £1,621 / £1,028 | same | £1,983.60 / £1,620.72 / £1,559.52 / £1,167.12 / £740.16 | -28.0% x5 | FLAG | se4_* 06:58:28Z-06:58:39Z |
| Scott Ellis | Booking.com | 29 Dec-2 Jan | 2 | £2,251 | Standard £2,590 | NOT CHECKED: AWS WAF challenge 07:01:45Z | - | - | Smoobu rates 06:57:17Z |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations 06:57:18Z |
| **EW13** | Airbnb | 3-4 Jan (8), 1 n | 2 | £199 | £199 | **£143.28** (< £150 floor) | -28.0% | FLAG | ew2_01-03_01-04 06:58:53Z |
| EW13 | Airbnb | 26-28 Dec (0) / 27-29 Dec (1) | 2 | £444 / £493 | same | £355.20 / £354.96 | -20.0% / -28.0% | FLAG | ew2_12-26_12-28 06:58:45Z, ew2_12-27_12-29 06:58:48Z |
| EW13 | Airbnb | 26-27 / 28-29 Dec | 2 | min 2 / min 2 | not for sale | not returned | - | OK (min stay as set) | ew2_12-26_12-27 06:58:42Z, ew2_12-28_12-29 06:58:50Z |
| EW19 | Airbnb | 30-31 Dec (4) | 2 | £340 | same | £244.80 | -28.0% | FLAG | ew2_12-30_12-31 06:58:56Z |
| **P05** | Airbnb | 29-30 Dec (3) / 4-7 Jan (9) / 22-25 Jan (27) / 24-27 Jan (29) | 6 | £1,979 / £1,090 / £1,204 / £1,050 | same | £1,513.93 / £833.84 / £971.95 / £945.00 | -23.5% x2 / -19.3% / -10.0% | FLAG | p05_* 06:59:21Z-06:59:29Z |
| **P20** | Airbnb | 3-6 / 3-7 Jan (8) / 25-28 Jan (30) | 2 | £656 / £861 / £611 | same | £501.84 / £658.66 / £549.90 | -23.5% x2 / -10.0% | FLAG | p20_* 06:59:05Z-06:59:10Z |
| P20 | Airbnb | 26-27 Dec | 2 | £567 (blocked) | not for sale | not returned | - | OK (blocked; a-reyhan-0912) | p20_12-26_12-27 06:59:02Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (8) | 4 | £4,699 | £3,759.20 | £3,524.25 host side | **-6.25% (-£234.95)** | FLAG | p13n_01-03_01-31 06:59:13Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (8) | 4 | £4,846 | £3,876.80 | £3,634.50 host side | **-6.25% (-£242.30)** | FLAG | p13n_01-03_01-31 06:59:13Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan (8) | 4 | £476 / £553 | same | £364.13 / £423.03 | -23.5% x2 | FLAG | p13n_01-03_01-06 06:59:16Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (30) | 4 | £540 / £523 | same | £486.00 / £470.70 | -10.0% x2 | FLAG | p13n_01-25_01-28 06:59:19Z |
| P04 1657 | Airbnb | 4-7 / 12-15 / 19-22 Jan (9 / 17 / 24) | 2 and 4 | £391 / £366 / £374 | same | £299.11 / £279.99 / £286.10 | -23.5% x3 | FLAG | p04x_*, p04t*_01-04_01-07, p04t*_01-12_01-15 06:59:32Z-07:00:38Z |
| **P04 unsynced 1455** | Airbnb | **2-5 / 2-4 / 3-5 Jan** | 2 and 4 | **booked** (£416 / £285 / £272) | not for sale | **£599.41 / £451.77 / £419.64 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 06:59:40Z-07:00:16Z |
| **P04 unsynced 1455** | Airbnb | **15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan** | 2 and 4 | **booked 15-17 Jan** (£373 / £374 / £250 / £248 / £368) | not for sale | **£543.57 / £542.80 / £402.81 / £404.34 / £539.75 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 06:59:51Z-07:00:32Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 12-15 Jan | 2 and 4 | £391 / £366 | not synced | £561.16 / £545.10 incl. cleaning | n/a (fee NOT CHECKED) | FLAG (duplicate listing) | p04t*_01-04_01-07, p04t*_01-12_01-15 |
| P12 | Airbnb | 10-13 Jan (15) | 2 | £527 | post-handback; policy same | £403.14 | -23.5% | FLAG (+ post-handback) | p12_01-10_01-13 06:58:59Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:01:45Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403, 07:01:49Z) / not live / no URL | - | - | - |

**Realised today: P06 Booking.com -£539.07 vs the Weekly-plan expectation (Booking.com promotions, policy: size only; about -£192.84 net vs an Airbnb sale, estimate). No Airbnb booking, so no new Airbnb leak.**

Open-card gaps overlap; do not add. Largest: Scott Ellis 29 Dec-3 Jan £771.40; P05 29-30 Dec £465.07; P05 4-7 Jan £256.16; P13 monthly about £240 (one flat); P20 3-7 Jan £202.34; P06 9-13 Jan £190.82 (numbers only).

### 9. Net to owner per £100 Smoobu base (`channel_economics`) and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| **Booking.com paid, P06 13-21 Jan (new, 18% commission)** | **£64.19** | **£52.64** |
| Booking.com paid, P11 1-7 Feb (carried) | £84.38 | £71.72 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.807 / 0.800 / 0.765 / 0.720 | £90.00 / £80.70 / £80.00 / £76.50 / £72.00 | £76.05 / £68.19 / £67.60 / £64.64 / £60.84 |
| Airbnb paid, P05 long lead (0.7225, carried) | £72.25 | £61.05 |
| Airbnb EW long stays paid (0.680, carried) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` identical to 25 Dec; `warnings` empty. In the model Booking.com nets more than Airbnb (£97.75 vs £84.50). **On the new P06 stay it nets less (£52.64 vs £64.64 on a 0.765 Airbnb card)**: the model rule fails on real data for the first time since P11 (which still passes at £71.72).
- **"Direct is the cheapest guest price" fails**: every Airbnb card (0.72-0.90) and the P06 Booking.com stay (0.642) are at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct: NOT CHECKED.

`rate_leak_next_30` (pack). Expected = today's `booked_price`, which moves daily.

| Flat | 25 Dec | 26 Dec | After 15/20% (25 -> 26 Dec) | Why it moved |
|---|---|---|---|---|
| P04 | -23.9% (8 n) | **-19.0% (9 n)** | -12.3% -> -7.6% | not a gain: 26 Dec (168 / £115) left the window; PriceLabs cut `booked_price` on 28 Dec-3 Jan by **£67** (1,221 -> 1,154); and PriceLabs now registers the 15-17 Jan booking (16-17 Jan at 124 / 122 vs ADR £95.62; 15 Jan has no price so it is not counted). That booking paid 0.765 of the price at booking |
| P05 | -10.9% (15 n) | -13.0% (14 n) | -0.4% -> -3.1% | window roll (26 Dec £646.85 vs 595 left) |
| P06 | -31.4% (7 n) | -31.7% (7 n) | -19.3% -> -19.7% | `booked_price` +£14; **the 13-20 Jan booking is in the window but PriceLabs has not registered it**; counting it gives about **-33.3%** (estimate, 15 n) |
| P11 | -18.4% (7 n) | **-20.7% (7 n)** | -4.0% -> -6.7% | PriceLabs raised `booked_price` on the 7 sold nights by £58 (2,007 -> 2,065); no booking |
| P13 | -40.1% (1 n) | null | -40.1% -> null | window roll (26 Dec left) |
| P20 | -31.0% (13 n) | -31.3% (13 n) | -18.8% -> -19.2% | `booked_price` +£19 |

**No line improved because of a booking.** P04's 4.9-point "improvement" is window roll plus PriceLabs lowering the reference on sold nights; the one booking it newly includes is a 0.765 leak.

### 10. Fees and min stay

- **Cleaning** reconciles on every card (ratios land exactly on 0.720 / 0.765 / 0.800 / 0.807 / 0.900): P04 1657 £142 (3 n); P05 £195; P06 £129; P12 £150; P13 / P20 / EW £150. **P06 Booking.com booking cleaning £129 = Smoobu.** **Scott Ellis £165 (+£15; t-seg-fee-1312, day 14).** 1455 fees and displayed Booking.com fees: NOT CHECKED.
- **Min stay as displayed matches Smoobu on every tested date**: EW13 26 Dec min 2 (26-27 not offered, 26-28 offered), 28 Dec min 2 (28-29 not offered); P06 9 Jan min 4 (9-13 offered); P20 26 Dec blocked; Scott Ellis 29 Dec min 4, 30-31 Dec min 3, 1 Jan min 2 all offered; P05 29 Dec min 1 offered; P04 1657 min 3. Exception: **1455 sells 2-night stays** (2-4, 3-5, 15-17, 16-18 Jan).
- Asks checked in today's Smoobu: EW13 26 Dec min 2 **done** (25 Dec 12:27:55Z); EW13 28 Dec min 1 **not done**; P11 30 / 31 Jan **min 3 / 3**, not min 2 / 1; P20 26 Dec **still blocked** (£567, tonight).
- **Tonight (26 Dec), as of 06:57:17Z, open and unsold**: P06 £219 min 2 (unsellable: 27 Dec booked); EW13 £221 min 2 (only 26-28 sells, £355.20 room); P14 £565 min 4; P12 £259 min 2 (post-handback). No sale on 25 or 26 Dec anywhere (no reservation created or changed except P06 13-21 Jan; 26 Dec availability unchanged on P12, P11, EW13).
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED. The 8-night P06 stay is consistent with Weekly (7-night) but the plan used is not known.

### 11. Airbnb bookings made 12-25 Dec vs 28 Nov-11 Dec

Basis: Smoobu, channel Airbnb, by created date. Room = `basePrice`. No Airbnb cancellation in either window. Mapped from `reservations.csv`; Scott Ellis / EW from Smoobu (price - £150 cleaning - extra-guest fee; same booking sets as 25 Dec, room totals carried). 1455 excluded (its bookings are not in Smoobu: NOT CHECKED). **No Airbnb booking was created on 25 Dec.**

| Ref | Last 14 (12-25 Dec): bookings / nights / £ / £ per night | Prior 14 (28 Nov-11 Dec) |
|---|---|---|
| P04 | 2 / 6 / £630.35 / £105.06 | 2 / 7 / £782.59 / £111.80 |
| P05 | 1 / 9 / £3,819.12 / £424.35 | 2 / 14 / £3,404.88 / £243.21 |
| P06 (policy block) | 0 | 1 / 8 / £2,085.00 / £260.63 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| P20 | 1 / 8 / £1,139.84 / £142.48 | 1 / 7 / £975.36 / £139.34 |
| **Portfolio (mapped)** | **5 / 30 / £6,362.37 / £212.08** | **6 / 36 / £7,247.83 / £201.33** |
| Mapped excl. P05 | 4 / 21 / £2,543.25 / £121.11 | 4 / 22 / £3,842.95 / £174.68 |
| Scott Ellis | 0 | 1 / 3 / £1,180.80 / £393.60 |
| EW13 + EW19 | 3 / 90 / £11,434.24 / £127.05 | 4 / 26 / £4,102.20 / £157.78 |
| All incl. Scott Ellis + EW | 8 / 120 / £17,796.61 / £148.31 | 11 / 65 / £12,530.83 / £192.78 |

- The last window is unchanged (no booking on 25 Dec). The prior window lost P04 10-13 Dec and P06 8-12 Dec (both created 27 Nov).
- **Mapped: count 5 vs 6, nights 30 vs 36, paid per night +5.3%** (mix: the 9-night April P05 stay). **Excl. P05: -30.7% per night (£121.11 vs £174.68).** All incl. SEG + EW: -23.1% per night.
- Paid vs policy (carried): P04 15-18 Jan 0.765 (-£88.13); P05 29 Apr-8 May 0.850 of expected (-£673.98); P04 21-24 Dec 0.765 (-£105.52); EW13 -£750.24; EW19 -£1,183.20 (est.); P20 8-16 Jan 0.854 (-£195.51). **13 of 14 below policy.**

### 12. Booking.com

- New P06 13-21 Jan stay (§1): 0.558 of Standard, 18% commission. Promotions kept (policy); stack NOT CHECKED. P11 1-7 Feb carried (a-p11-bcom-stack).
- t-bcom-markup-2511 still 0 of 5 (WAF 07:01:45Z). For a screenshot: Scott Ellis 29 / 30 / 31 Dec / 1 Jan Standard **£678 / £627 / £682 / £603**; P06 13-20 Jan Standard should have been £230 x 7 + £237 (check the reservation's per-night Standard).

### Issues ordered by £ impact

1. **Critical: hidden Airbnb layers, day 58 (a-airbnb-rules).** No new Airbnb booking; ledger **£6,754.97 confirmed / £9,353.83 incl. estimates; 13 of 14**. Open cards: P05 29-30 Dec -£465.07, P05 4-7 Jan -£256.16, P20 3-7 Jan -£202.34, P06 9-13 Jan -£190.82 (numbers only). Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules (remove hidden -10%, Last-minute 15% within 28 days, 60+ early-bird 15%; keep visible weekly/monthly); read first, change nothing until read.
2. **High: Scott Ellis NYE, offer still on with DSOs stacked (t-scott-ellis-2011, day 35; arrival in 3 days).** 29 Dec-3 Jan card £1,983.60 vs Smoobu £2,755 (-£771.40); NYE 31 Dec-3 Jan £1,167.12; no booking for 27 days. Setting: PriceLabs 3588993 29-30 Dec / 1-2 Jan -8% DSOs to Corentin as **confirm or revert**; Airbnb 1823298025501355473 > Pricing > Discounts > Special offer: keep or end, not both.
3. **High (numbers only): P06 Booking.com 13-21 Jan paid £1,030.88 (£128.86/n) vs Smoobu / PriceLabs £1,606 (0.642) and £200 floor (-35.6%); 18% commission; nets about £192.84 less than an Airbnb sale (estimate).** Promotions kept (policy). Ask Corentin: is the Visibility Booster on for P06 in January? For a-p06-reopen-0912 (A): record that the £200 floor becomes about £129 room on Booking.com. PriceLabs has not registered the booking (a-tidy).
4. **High: EW long stays at 0.68 (t-ew-longstay-1812)**: -£750.24 exact / -£1,183.20 estimate, fixed. EW13 3-4 Jan £143.28, **£6.72 under the floor**. Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules.
5. **Critical: unsynced 1455 sells two booked windows, day 57 (t-p04-doublebook).** 2-3 Jan £599.41 / £451.77 / £419.64 and 15-17 Jan £543.57 / £542.80 / £402.81 / £404.34 / £539.75, unchanged (06:59:40Z-07:00:32Z). Checkout NOT VERIFIED. Setting: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan; then unlist or map to 3562176.
6. **High: P13 Monthly 25% on both (t-p13-monthly25-0512)**: -£234.95 / -£242.30 per 3-31 Jan stay (one flat). Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.
7. **Medium: Reyhan's 25 Dec saves (one IP address)**: EW13 25-29 Dec -10% min 2 (min-2 ask done; new cut on 27-28 Dec -£45; 28 Dec min 1 not done) and P06 25-26 Dec -10% min 2 (26 Dec £304 -> £219 on a night that cannot sell). Confirm or revert (a-reyhan-2312 family).
8. **Medium: `rate_leak_next_30` moves are not gains**: P04 -23.9% -> -19.0% (window roll, -£67 reference cut, new 0.765 booking added); P11 -18.4% -> -20.7% (reference +£58, no booking); P06 leaves out the 13-20 Jan booking (about -33.3% if counted).
