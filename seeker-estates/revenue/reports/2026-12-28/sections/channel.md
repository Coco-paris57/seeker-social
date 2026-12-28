## Channel parity

Run date D = 2026-12-28 (Monday, GMT). I read `data/policy.json` first. This section does not re-raise anything policy settles: 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, P02/P03/P06/P07 blocks, P14 setup. P06, P14 and P12 get numbers only.

**Sources (all read-only)**
- **Smoobu GET** at **2026-12-28T06:56:30Z**:
  - `/api/rates` for 18 apartments, 28 Dec 2026-10 May 2027.
  - `/api/reservations` `modifiedFrom` 27 Dec (5 records).
  - All reservations Sep 2026-Jun 2027 (348).
  - I used amounts, dates and types only. No guest fields, ids or guest counts.
- **PriceLabs**, two calls, one per message:
  - `get_listing_prices` 3166592 (P05), 16-25 Apr, last_refreshed_at **2026-12-27T20:00:09Z**.
  - `get_listing_prices` 3547481 (P20), 14-28 Feb, last_refreshed_at **2026-12-27T20:01:45Z**.
  - Everything else comes from `data/snapshots/2026-12-28/` (prices.csv, raw/prices_*.json, listing_data.json), with the 27 Dec files for day-over-day.
- **Live Airbnb**: 66 public airbnb.co.uk map searches (curl), **06:56:45Z-06:59:41Z**. None were blocked. I also loaded two room pages at **07:02:22Z / 07:02:31Z**. "Room" means the first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-28/channel_checks.csv` with **52 Airbnb rows**, written under `flock .channel_checks.csv.lock`. Date = check-in. The source column holds the URL, timestamp, stay, search guests, card lines and Smoobu stay total. Cleaning is excluded, except on 1455 rows (fee NOT CHECKED, so included).
- **Booking.com live: NOT CHECKED.** One plain search (Maida Vale, 3-7 Jan, 2 adults) at **06:59:59Z** returned an AWS WAF challenge (HTTP 202). I did not retry and tried no other route.
- **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com with 403 at 06:59:59Z). **Agoda: NOT CHECKED** (not live, a-agoda-0112). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**
- Clock: Smoobu `created-at` is UTC+1 (as established on 27 Dec), so I convert it to Z below.

**What changed since 27 Dec (Smoobu, modifiedFrom 27 Dec, 5 records)**
1. **New P05 Airbnb booking, 18-24 Apr**, created 28 Dec 03:08 Smoobu = **02:08Z**. See §1.
2. **New P20 Booking.com booking, 22-28 Feb**, created 27 Dec 17:02 Smoobu = **16:02Z**. See §2.
3. **P05 29 Dec is now blocked.** A "Blocked channel" record was created 27 Dec 12:33 Smoobu. Smoobu 29 Dec is £2,215 (was £1,788), unavailable. Airbnb returned 0 results for 29-30 Dec (06:57:40Z). **So the a-reyhan-0912 gap-blocker card (£1,367.82 yesterday) is off sale.** Who blocked it: NOT CHECKED.
4. **EW13 3-4 Jan is now blocked.** A "Blocked channel" record was created 27 Dec 10:15 Smoobu, and 3-4 Jan was not returned (06:57:07Z). **So yesterday's £144.00 under-floor card is moot.** Who blocked it: NOT CHECKED.
5. **P20 17-22 Jan was touched 28 Dec 01:49:14 with no change.** It is still £868.70 room + £150, commission £157.90, still unavailable. The "Cancellation Payout" text in price-details is Smoobu's payout label: all 122 live Airbnb records carry it. **PriceLabs has now registered 18-21 Jan** (booked_adr £173.74). It has not registered 17 Jan (check-in row has no booked_price).
6. **The P04 synced Airbnb listing 1657 is gone from Airbnb.** Unsynced 1455 is unchanged to the penny. See §6. **This is new and critical.**

### 1. New booking: P05 Airbnb 18-24 Apr (6 n, lead 111, made 28 Dec 02:08Z)

| Layer | £ (6 n) | £/n | Ratio to Smoobu |
|---|---|---|---|
| PriceLabs `uncustomized_price` (refresh 27 Dec 20:00:09Z) | £4,393 (550/528/538/571/788/1,418) | £732.17 | 1.176 |
| PriceLabs `price` = `user_price` = `booked_price` | £3,737 (526/527/532/547/656/949) | £622.83 | 1.000 |
| **Smoobu at booking**: last P05 push 27 Dec 20:00:11Z, no push before my 06:56:30Z read, which shows the same £3,737. The 27 Dec 06:57Z read was £3,671. | **£3,737** | £622.83 | 1.000 |
| Policy expectation (6 n, so the 15% weekly does not apply; no other policy discount) | £3,737 | £622.83 | 1.000 |
| **Paid room (`total_gbp`)** | **£2,858.79** | **£476.47** | **0.765 (0.76500; nightly-rounded 0.9 x 0.85 = £2,858.81)** |
| Cleaning / additional-guest fee | £195 / **£120** (price-details) | | cleaning = Smoobu |
| Commission | £491.94 = **15.50% of £3,173.79** (room + cleaning + guest fee) | | |

- **Vs PriceLabs / Smoobu / policy: -£878.21 (-23.5%).** Vs uncustomized: 0.651.
- **Airbnb layers (inference; the breakdown is NOT CHECKED).** The ratio is exactly 0.9 x 0.85.
  - At lead 111 the 0.85 fits the **60+ day early-bird 15%**.
  - The 0.9 fits either the **P05 long-stay 10% from 5 nights (t-p05-los)** or the hidden -10%.
  - P05 29 Apr-8 May (9 n) paid 0.7225 = 0.85 x 0.85, which reads as weekly 15% replacing the 5-night 10%. That supports the long-stay explanation for this 6-night stay.
  - The visible "12% early booking" in a-p05-earlybird does not fit: 0.765 / 0.88 is not a standard step.
- **Net to owner:** room £2,858.79 x 0.845 = **£2,415.68 = £64.64 per £100 Smoobu.** The model is £84.50.
- **Closed everywhere?**
  - Smoobu: 18-23 Apr unavailable; 24 Apr open (min 5).
  - Airbnb: **closed** (18-24 Apr: P05 not returned, 06:59:33Z). 14-18 and 24-28 Apr were also not returned (06:59:36Z / 06:59:38Z). That matches Smoobu min 5 on 14 Apr and min 5 / 7 from 24 Apr, so it is not a fault.
  - **PriceLabs: still open.** booking_status "" on 18-23 Apr; refresh 27 Dec 20:00:09Z predates the booking.
  - Booking.com: NOT CHECKED (WAF).
- **a-airbnb-rules ledger, day 60:** add P05 18-24 Apr at **-£878.21, confirmed**.
  - **Ledger: £7,786.48 confirmed / £10,385.34 including estimates** (was £6,908.27 / £9,507.13).
  - **15 of 16 post-21 Oct Airbnb bookings are below PriceLabs minus the policy stay discounts.**

### 2. New booking: P20 Booking.com 22-28 Feb (6 n, lead 57, made 27 Dec 16:02Z)

| Layer | £ (6 n) | £/n | Ratio |
|---|---|---|---|
| PriceLabs `uncustomized_price` (refresh 27 Dec 20:01:45Z) | £1,522 (244/246/248/254/263/267) | £253.67 | 1.097 |
| **Smoobu at booking**: 27 Dec 06:57:37Z read; the last P20 push before the booking was 26 Dec 07:25:21Z and the next was 20:01:46Z | **£1,388** (210/212/215/241/252/258) | £231.33 | 1.000 |
| PriceLabs `booked_price` now (registered, booked_date 27 Dec, ADR £145.44 ex-VAT) | £1,390 | £231.67 | 1.001 |
| Booking.com Standard = ceil(Smoobu x 1.15) | **£1,599** (242/244/248/278/290/297) | £266.50 | 1.152 |
| **Paid room** (price £1,197.20 minus £150 cleaning; VAT £174.53 inside) | **£1,047.20** | **£174.53** | **0.754 of Smoobu; 0.655 of Standard** |
| Commission | £179.58 = **15.00% of £1,197.20** (room + cleaning) | | |

- **Booking.com layers: -34.5% under Standard (-£551.80), -24.6% under Smoobu (-£340.80).** All of it is stacked Booking.com promotions. Policy keeps these, so I report size only. Which promotions stacked: NOT CHECKED (extranet not reachable; displayed page WAF).
- **Half term:** the stay runs Monday 22 to Sunday 28 Feb. That is the week after the 15-19 Feb half-term week given in the brief. I did not check borough dates live (NOT CHECKED). Smoobu raised P20 on 14-21 Feb today by £13-£20 a night, and 18-21 Feb went from min 4 to min 3.
- **Net to owner:** £1,047.20 x 0.85 = **£890.12 = £64.13 per £100 Smoobu.**
  - Against Airbnb: today's lead-49/52 P20 cards are 0.900 (15-19 Feb £856.80 on £952; 18-22 Feb £897.30 on £997). The same 6 nights at 0.900 would net about **£1,055.57** (£76.05 per £100, estimate).
  - **"Booking.com nets at least Airbnb" fails by about £165 on this stay (estimate).**
- **Closed everywhere?** Smoobu: 22-27 Feb unavailable. PriceLabs: Booked. **Airbnb: closed** (22-28 Feb not returned, 06:59:25Z). Booking.com: source channel.

### 3. SEG (3588993, unmapped) 2-23 Jan reopened: open on each channel, and at what price

- **Nothing sold into SEG 2-25 Jan.** No SEG record in `modifiedFrom` 27 Dec.
- **Smoobu: open on all 22 nights 2-23 Jan** (06:56:30Z), £229-£404 a night.
  - The 21-night stay 2-23 Jan is **£5,490** (was £5,541). 3-24 Jan is £5,362 (was £5,429).
  - **Smoobu = PriceLabs on every night and every min stay** (prices.csv, refresh 27 Dec 20:02:34Z).
  - **2 Jan min 2 -> 3**, the opposite of the t-seg-cancel-2712 ask (min 1). 3, 8-10, 15-17 and 22-23 Jan went from min 4 to min 3.
- **PriceLabs: open** (as above).
- **Airbnb: open at 0.720** (Special offer 20% on the 0.9 card) on all 9 test stays, 4 guests (06:56:47Z-06:59:19Z):

  | Stay | Room | Smoobu |
  |---|---|---|
  | 2-6 Jan | £900.72 | £1,251 |
  | 3-7 Jan | £814.32 | £1,131 |
  | 3-10 Jan | £1,379.52 | £1,916 |
  | 9-13 Jan | £693.36 | £963 |
  | 10-16 Jan | £1,039.68 | £1,444 |
  | 17-24 Jan | £1,251.36 | £1,738 |
  | 19-23 Jan | £721.44 | £1,002 |
  | 24-28 Jan | £653.76 | £908 |
  | **2-23 Jan (21 n)** | **£3,952.80** | **£5,490** |

  - No weekly line shows on the 7- and 21-night cards.
  - **2-4 Jan is not offered** (min 3 on 2 Jan, 06:59:11Z).
  - The full 21-night card (£3,952.80) is only £124.12 above the cancelled £3,828.68.
- **Booking.com: NOT CHECKED** (AWS WAF, HTTP 202, 06:59:59Z). Expected Standard 3-6 Jan = ceil(289 / 286 / 272 / 284 x 1.15) = **£333 / £329 / £313 / £327**; 2-23 Jan total £6,323.
- **Vrbo: NOT CHECKED** (proxy 403). **Agoda / Direct: NOT CHECKED.**
- Cancellation fee or payout on the 3-24 Jan stay: **NOT CHECKED.** Smoobu still shows price £3,978.68 on the cancelled record.
- Cleaning on the SEG Airbnb cards: £165 vs £150 (t-seg-fee-1312; the ratios land on 0.720 only with £165).

### 4. Hidden Airbnb layers (a-airbnb-rules), day 60

- Ledger: **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16** (§1 adds P05 -£878.21).
- Today's cards (ratio = room after visible discounts / Smoobu), same pattern as 27 Dec:
  - **All nights within 28 days: 0.765.** P05 4-7 Jan; P06 4-7 / 9-13 / 21-24 Jan; P12 10-13 Jan; P13 both 3-6 Jan; P20 3-6 / 3-7 / 22-25 Jan.
  - **Straddling 28 days:** P05 24-27 Jan 0.811; P05 24-28 Jan (4 guests) 0.832; P20 25-28 Jan 0.854; P13 25-28 Jan 0.856 / 0.857.
  - **Lead 29+: 0.900**: P06 27-30 Jan, P20 15-19 / 18-22 Feb.
  - **Special offer flats: 0.720**: SEG, EW19 30-31 Dec.
  - **Paid today: P05 0.765 at lead 111** (§1), the first paid booking to show the early-bird layer at full size on a sub-7-night stay.
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%; keep visible weekly/monthly.
  - For P05, also decide the long-stay 10% from 5 nights (t-p05-los). If it stays, it stacks with early-bird, as here.
  - **Read the Airbnb breakdowns of P05 18-24 Apr and P20 17-22 Jan first. Change nothing until they are read.**

### 5. Eagle Wharf 0.68 long stays (t-ew-longstay-1812)

- No new EW booking. EW13 4 Jan-8 Feb (35 n, £4,251.36 room) and EW19 31 Dec-21 Feb (52 n, £6,704.80) are unchanged: **-£750.24 exact / -£1,183.20 estimate**, payouts fixed.
- **EW19 arrives in 3 days and EW13 in 7.** No action changes these two stays now. The rule matters only for the next long stay.
- **EW13 tonight (28 Dec): open, £229 (was £270), min 2.** 29 Dec is booked, so tonight cannot sell. 28-29 and 28-30 Dec were not returned (06:57:04Z / 06:59:22ZZ). **The 28 Dec min 1 ask (a-reyhan-2112, a-eaglewharf-0212) was not done, and tonight is lost.**
- EW13 3 Jan is blocked (see "what changed"). EW19 30-31 Dec: £341 -> £245.52 (0.720), open.
- Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules (no last-minute layer on 28+ night stays). PriceLabs 3593000 / 3593001 minimum 150 -> 165.

### 6. P04: the synced Airbnb listing 1657 returns 410, and unsynced 1455 still sells both booked windows (t-p04-doublebook, day 59)

- **New: the Airbnb room page of 1657859794156786222 returns HTTP 410 ("404 Page Not Found") at 07:02:22Z and again at 07:02:31Z.** It is the listing whose cards matched Smoobu 3562176 at 0.765 every day up to 27 Dec. It was in none of today's 23 P04 searches. Yesterday the same p04x box returned it.
- **The 1455 room page returns 200** ("Fantastic 2 bed Flat with amazing view in Barking", 07:02:22Z).
- If 1657 was unlisted or deactivated, P04's only live Airbnb listing is now the **unsynced** one. That is the reverse of the planned fix ("block 1455, then unlist or map").
- Who or what removed 1657 (unlisted, snoozed, suspended): NOT CHECKED. Smoobu still shows 3562176 4-14 Jan open at £121-£128.
- **1455 is still on sale over both booked windows.** Every price is the same to the penny as on 22-27 Dec. Prices include cleaning (fee NOT CHECKED):

  | Stay | 4 guests | 2 guests | 27 Dec | Smoobu 3562176 |
  |---|---|---|---|---|
  | **2-5 Jan** | £599.41 (06:57:56Z) | £599.41 (06:58:22Z) | £599.41 | booked |
  | **2-4 Jan** | £451.77 (06:57:58Z) | £451.77 (06:58:25Z) | £451.77 | booked |
  | **3-5 Jan** | £419.64 (06:58:01Z) | £419.64 (06:58:27Z) | £419.64 | booked |
  | **15-18 Jan** | £543.57 (06:58:04Z) | £543.57 (06:58:30Z) | £543.57 | booked 15-17 |
  | **14-17 Jan** | £542.80 (06:58:06Z) | £542.80 (06:58:32Z) | £542.80 | booked 15-16 |
  | **15-17 Jan** | £402.81 (06:58:09Z) | £402.81 (06:58:35Z) | £402.81 | booked |
  | **16-18 Jan** | £404.34 (06:58:12Z) | £404.34 (06:58:38Z) | £404.34 | booked 16-17 |
  | **17-20 Jan** | £539.75 (06:58:14Z) | £539.75 (06:58:40Z) | £539.75 | booked 17 |
  | 4-7 Jan (open) | £561.16 | £561.16 | £561.16 | £364 |
  | 12-15 Jan (open) | £545.10 | £545.10 | £545.10 | £375 |

- **The 2-4 Jan stay arrives in 5 days.**
- **Checkout: NOT RUN, so NOT VERIFIED.** The evidence is search-card availability plus a room page that loads (HTTP 200).
- Settings:
  1. Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan today.
  2. Airbnb hosting dashboard > Listings: find out why 1657859794156786222 is gone. If it was unlisted by mistake, relist it and confirm the Smoobu Channel Manager link for 3562176.
  3. Then unlist 1455 or map it to 3562176.

### 7. P13 Monthly 25% on both listings (t-p13-monthly25-0512), eighth day on 3090701

| Listing | Stay (lead) | Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|---|
| 3064856 (1571600691689064213) | 3-31 Jan (6) | £4,394 (was £4,531) | -£1,098.50 (25.0%) | £3,295.50 (0.750) | **-£219.70** |
| 3090701 (1587576514709814818) | 3-31 Jan (6) | £4,654 (was £4,738) | -£1,163.50 (25.0%) | £3,490.50 (0.750) | **-£232.70** |
| 3064856 | 4 Jan-1 Feb (7) | £4,428 | -£1,107.00 (25.0%) | £3,321.00 | -£221.40 |
| 3090701 | 4 Jan-1 Feb (7) | £4,650 | -£1,162.50 (25.0%) | £3,487.50 | -£232.50 |

- Airbnb funds "monthly stay savings" on the guest side (-£106.81 / -£112.86 on 3-31 Jan). Sources: p13n_01-03_01-31 06:57:32Z and p13n_01-04_02-01 06:59:41Z.
- P13 is one flat, so this is about £220-£233 per 28-night stay. None is on the books.
- Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 25% -> 20%.
- Related (t-p13-parent-2712): **14 open nights in 11-25 Jan are still priced identically on both twins in Smoobu** (for example 12 Jan £157 / £157). 3-5 Jan are distinct (£411 vs £507 for 3-6 Jan).

### 8. Discount stacking seen (28 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, all nights within 28 days | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P05, P06, P12, P13 x2, P20) |
| Airbnb synced, straddling 28 days | hidden 0.9 + 15% on nights at lead 28 or less | 0.811-0.857 |
| Airbnb synced, lead 29+ | hidden 0.9 (no line) | **0.900** (P06, P20) |
| **Airbnb paid, P05 18-24 Apr (new, lead 111, 6 n)** | 0.9 (long-stay 10% from 5 n, or hidden 10%) x early-bird 15% (breakdown NOT CHECKED) | **0.765** |
| Airbnb P13, 28 n | **Monthly 25% on both**, plus Airbnb-funded savings | 0.750 host side |
| Airbnb SEG / EW19 | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb paid, EW long stays (carried) | 20% + extra 15% (estimate) | 0.680 |
| Airbnb 1455 (unsynced) | own static prices; Last-minute line on some stays | not comparable (includes cleaning) |
| **Booking.com paid, P20 22-28 Feb (new, lead 57)** | +15% markup, then stacked promotions (which: NOT CHECKED) | **0.754** (0.655 of Standard) |
| Booking.com paid, SEG 29 Dec-2 Jan / P06 13-21 Jan / P11 1-7 Feb (carried) | +15%, stacked promotions | 0.713 / 0.642 / 0.844 |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 06:59:59Z) |

### 9. Parity table

- Expected = Smoobu x (1 + markup) x (1 - channel discount) x policy stay discount. Airbnb markup is 0%. Booking.com Standard = ceil(Smoobu x 1.15).
- Displayed = room after visible discounts, before taxes, excluding cleaning, host side.
- Source = the matching row in `data/snapshots/2026-12-28/channel_checks.csv` (URL + timestamp) unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed / paid room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P05 booking** | Airbnb paid | 18-24 Apr (111) | - | £3,737 | £3,737 | **£2,858.79** | **-23.5%** | FLAG (ledger) | Smoobu reservations 06:56:31Z; PriceLabs 3166592 refresh 27 Dec 20:00:09Z |
| P05 | Airbnb | 18-24 Apr | 6 | booked | not for sale | not returned | - | OK (closed) | p05_04-18_04-24 06:59:33Z |
| **P20 booking** | Booking.com paid | 22-28 Feb (57) | - | £1,388 | Standard £1,599 (promotions policy) | **£1,047.20** | -34.5% vs Standard (-24.6% vs Smoobu) | numbers only (policy); nets below Airbnb | Smoobu reservations 06:56:31Z; PriceLabs 3547481 refresh 27 Dec 20:01:45Z |
| P20 | Airbnb | 22-28 Feb | 2 | booked | not for sale | not returned | - | OK (closed) | p20_02-22_02-28 06:59:25Z |
| P20 | Airbnb | 15-19 / 18-22 Feb (49 / 52) | 2 | £952 / £997 | same | £856.80 / £897.30 | -10.0% x2 | FLAG | p20_02-15_02-19, p20_02-18_02-22 |
| P20 | Airbnb | 3-6 / 3-7 / 22-25 Jan / 25-28 Jan | 2 | £637 / £843 / £704 / £656 | same | £487.29 / £644.88 / £538.56 / £560.43 | -23.5% x3 / -14.6% | FLAG | p20_* 06:57:21Z-06:57:29Z |
| P20 | Airbnb | 17-22 / 16-19 Jan | 2 | booked / 16 Jan open | not for sale | not returned | - | OK | p20_01-17_01-22, p20_01-16_01-19 |
| **SEG (reopened)** | Airbnb | 2-6 / 3-7 / 3-10 / 9-13 / 10-16 / 17-24 / 19-23 / 24-28 Jan | 4 | £1,251 / £1,131 / £1,916 / £963 / £1,444 / £1,738 / £1,002 / £908 | same | £900.72 / £814.32 / £1,379.52 / £693.36 / £1,039.68 / £1,251.36 / £721.44 / £653.76 | -28.0% x8 | FLAG | se4_* 06:56:47Z-06:59:19Z |
| **SEG** | Airbnb | **2-23 Jan, 21 n (5)** | 4 | £5,490 | £5,490 (weekly not shown) | **£3,952.80** | -28.0% | FLAG | se4_01-02_01-23 06:59:17Z |
| SEG | Airbnb | 2-4 Jan | 4 | min 3 | not for sale | not returned | - | OK (min stay as set) | se4_01-02_01-04 06:59:11Z |
| SEG | Booking.com | 3-7 Jan | 2 | £1,131 | Standard £1,302 | NOT CHECKED: AWS WAF challenge 06:59:59Z | - | - | - |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations |
| EW13 | Airbnb | 28-29 / 28-30 Dec (0) | 2 | £229 min 2 / 29 Dec booked | 28-29 min 1 asked | not returned | - | FLAG (tonight lost) | ew2_12-28_12-29 06:57:04Z, ew2_12-28_12-30 06:59:22ZZ |
| EW13 | Airbnb | 3-4 Jan | 2 | blocked | not for sale | not returned | - | OK (blocked 27 Dec) | ew2_01-03_01-04 06:57:07Z |
| EW19 | Airbnb | 30-31 Dec (2) | 2 | £341 | same | £245.52 | -28.0% | FLAG | ew2_12-30_12-31 |
| P05 | Airbnb | 29-30 Dec | 6 | blocked | not for sale | not returned (0 results) | - | OK (blocked 27 Dec) | p05_12-29_12-30 06:57:40Z |
| P05 | Airbnb | 4-7 Jan (7) / 24-27 Jan (27) | 6 | £937 / £1,036 | same | £716.80 / £839.78 | -23.5% / -18.9% | FLAG | p05_01-04_01-07, p05_01-24_01-27 |
| P05 | Airbnb | 24-28 Jan (27) | 4 | £1,361 | same | £1,132.28 | -16.8% | FLAG | se4_01-24_01-28 |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (6) | 4 | £4,394 | £3,515.20 | £3,295.50 host side | **-6.25% (-£219.70)** | FLAG | p13n_01-03_01-31 |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (6) | 4 | £4,654 | £3,723.20 | £3,490.50 host side | **-6.25% (-£232.70)** | FLAG | p13n_01-03_01-31 |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan (6) | 4 | £411 / £507 | same | £314.41 / £387.85 | -23.5% x2 | FLAG | p13n_01-03_01-06 |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (28) | 4 | £500 / £493 | same | £428.26 / £421.96 | -14.3% / -14.4% | FLAG | p13n_01-25_01-28 |
| **P04 synced 1657** | Airbnb | 4-7 / 12-15 / 19-22 Jan | 2 and 4 | £364 / £375 / open | same | **not returned; room page HTTP 410** | - | **FLAG: listing gone** | p04x_*, p04t*_01-04_01-07 / 01-12_01-15; room page 07:02:22Z, 07:02:31Z |
| **P04 unsynced 1455** | Airbnb | **2-5 / 2-4 / 3-5 Jan** | 2 and 4 | **booked** (£386 / £265 / £251) | not for sale | **£599.41 / £451.77 / £419.64 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 06:57:56Z-06:58:27Z |
| **P04 unsynced 1455** | Airbnb | **15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan** | 2 and 4 | **booked 15-17 Jan** | not for sale | **£543.57 / £542.80 / £402.81 / £404.34 / £539.75 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 06:58:04Z-06:58:40Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 12-15 Jan | 2 and 4 | £364 / £375 | not synced | £561.16 / £545.10 incl. cleaning | n/a | FLAG (only live P04 listing) | p04t*_01-04_01-07, p04t*_01-12_01-15 |
| P06 | Airbnb | 13-21 / 13-16 / 15-19 / 18-21 Jan | 2 | booked | not for sale | not returned | - | OK (closed) | p06w_01-13_* / 01-15_* / 01-18_* |
| P06 | Airbnb | 4-7 / 9-13 / 21-24 Jan / 27-30 Jan | 2 | £645 / £865 / £812 / £666 | (policy block) | £493.42 / £661.71 / £621.17 / £599.40 | -23.5% x3 / -10.0% | numbers only | p06w_* |
| P12 | Airbnb | 10-13 Jan (13) | 2 | £575 | post-handback; policy same | £439.87 | -23.5% | FLAG (+ post-handback) | p12_01-10_01-13 |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 06:59:59Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403, 06:59:59Z) / not live / no URL | - | - | - |

**Realised since yesterday:**
- **P05 Airbnb: -£878.21** vs PriceLabs / Smoobu / policy (confirmed; added to the ledger).
- **P20 Booking.com: -£340.80 vs Smoobu and -£551.80 vs Standard.** These are promotions, which policy keeps, so I report size only. **Against the Airbnb 0.900 card it nets about £165 less (estimate).**
- **EW13 28 Dec: one night lost** (£229 list, unsellable at min 2).

The open-card gaps overlap, so do not add them. The largest are:
- SEG 2-23 Jan £1,537.20 (21 n)
- SEG 3-10 Jan £536.48
- P13 monthly about £220-£233 (one flat)
- P06 9-13 Jan £203.29 (numbers only)
- P20 3-7 Jan £198.12

### 10. Net to owner per £100 Smoobu base (`channel_economics`) and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| **Booking.com paid, P20 22-28 Feb (new, 15.0%)** | **£75.45** | **£64.13** |
| Booking.com paid, SEG 29 Dec-2 Jan / P06 13-21 Jan / P11 1-7 Feb (carried) | £71.33 / £64.19 / £84.38 | £60.63 / £52.64 / £71.72 |
| Airbnb model | £100.00 | £84.50 |
| **Airbnb paid, P05 18-24 Apr (new, 0.765, 15.5%)** | **£76.50** | **£64.64** |
| Airbnb paid, P20 17-22 Jan (0.850, carried) | £85.00 | £71.83 |
| Airbnb observed 0.900 / 0.765 / 0.720 | £90.00 / £76.50 / £72.00 | £76.05 / £64.64 / £60.84 |
| Airbnb EW long stays paid (0.680, carried) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` is identical to 27 Dec and `warnings` is empty. In the model, Booking.com nets more than Airbnb (£97.75 vs £84.50).
- **In paid data, the new P20 Booking.com stay nets £64.13 against £76.05 on the Airbnb 0.900 card for the same lead.** That fails, as P06 did (£52.64).
- **"Direct is the cheapest guest price" fails.** Every Airbnb card (0.72-0.90) and every paid Booking.com stay (0.642-0.844) is at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct: NOT CHECKED.

`rate_leak_next_30` (pack). Expected = today's `booked_price`, which moves daily.

| Flat | 27 Dec | 28 Dec | Why it moved |
|---|---|---|---|
| P04 | -14.1% (9 n) | **-9.5% (8 n)** | **Not a gain.** Window roll: 28 Dec left (ADR £134.59 vs £157). PriceLabs also cut `booked_price` on 29 Dec-3 Jan by **£58**. No booking. |
| P05 | -10.7% (13 n) | -12.5% (12 n) | Window roll: 28 Dec left (ADR £646.85 above £564), plus a **-£61** reference cut on 13-20 Jan. The Apr booking is outside the window. |
| P06 | -44.6% (14 n) | -45.4% (13 n) | Roll plus a +£38 reference rise (numbers only). |
| P11 | -22.5% (6 n) | -23.6% (5 n) | Roll only. |
| P20 | -28.5% (13 n) | **-29.4% (16 n)** | **PriceLabs registered 18-21 Jan** (ADR £173.74 vs booked_price £215-£236), plus a +£95 reference rise and the roll. 17 Jan is not counted (no booked_price). The Feb booking is outside the window. |

**No line improved because of a booking.** P04's "improvement" is the window roll plus PriceLabs lowering the reference on nights already sold.

### 11. Fees and min stay

- **Cleaning reconciles on every card**: P05 £195; P06 £129; P12 £150; P13 / P20 / EW £150. The ratios land exactly on 0.720 / 0.765 / 0.900. **SEG Airbnb is still £165 (+£15; t-seg-fee-1312, day 16).**
- New bookings: P05 cleaning £195 = Smoobu, **plus a £120 additional-guest fee** (a-extra-guest). P20 Booking.com cleaning £150 = Smoobu. 1455 fees and displayed Booking.com fees: NOT CHECKED.
- **Displayed min stay matches Smoobu on every date tested.** SEG 2 Jan min 3 (2-4 not offered, 2-6 offered); EW13 28 Dec min 2 (not offered); P05 14 Apr min 5 and 24 Apr min 5 (4-night stays not offered). Exception: **1455 sells 2-night stays** against the P04 minimum of 3.
- Asks checked in today's Smoobu:
  - EW13 28 Dec min 1: **not done** (tonight lost).
  - SEG 2 Jan min 1: **not done; went 2 -> 3**.
  - **P20 16 Jan min 3 -> 1: done, but its price rose £213 -> £303** (+42%). The orphan night is now priced above its neighbours (15 Jan £233, 17 Jan £215). Who changed it: NOT CHECKED (pricelabs section).
  - P05 29 Dec: blocked. EW13 3 Jan: blocked.
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED. P20 sold 6 nights at lead 57; the plan used is not known.

### 12. Airbnb bookings made 15-28 Dec vs 1-14 Dec

- Basis: Smoobu, channel Airbnb, by created date. Room = `total_gbp` (`basePrice`). There was no Airbnb cancellation in either window.
- Mapped flats come from `reservations.csv`. EW comes from Smoobu: price minus £150 cleaning minus extra-guest fee (EW19 22-30 Dec £240, EW13 29 Dec-3 Jan £150).
- 1455 is excluded because its bookings are not in Smoobu (NOT CHECKED). The new P20 stay is Booking.com, so it is not counted.

| Ref | Last 14 (15-28 Dec): bookings / nights / £ / £ per night | Prior 14 (1-14 Dec) |
|---|---|---|
| P04 | 2 / 6 / £630.35 / £105.06 | 0 |
| **P05** | **2 / 15 / £6,677.91 / £445.19** | 2 / 14 / £3,404.88 / £243.21 |
| P06 (policy block) | 0 | 1 / 8 / £2,085.00 / £260.63 |
| P13 | 0 | 1 / 7 / £773.06 / £110.44 |
| P20 | 2 / 13 / £2,008.54 / £154.50 | 1 / 7 / £975.36 / £139.34 |
| **Portfolio (mapped)** | **6 / 34 / £9,316.80 / £274.02** | **5 / 36 / £7,238.30 / £201.06** |
| Mapped excl. P05 | 4 / 19 / £2,638.89 / £138.89 | 3 / 22 / £3,833.42 / £174.25 |
| SEG | 0 | 0 |
| EW13 + EW19 | 2 / 87 / £10,956.16 / £125.93 | 5 / 29 / £4,580.28 / £157.94 |
| All incl. EW | 8 / 121 / £20,272.96 / £167.55 | 10 / 65 / £11,818.58 / £181.82 |

- **Mapped: count 6 vs 5, nights 34 vs 36, paid per night +36.3%.** That rise is all mix: two April P05 stays.
- **Excluding P05: -20.3% per night (£138.89 vs £174.25).** All flats including EW: -7.9% per night.
- The windows moved one day. The last window gained P05 18-24 Apr and lost P13 15-22 Dec (made 13 Dec). The prior window lost the 29-30 Nov bookings (SEG 1 / 3 n among them).
- Paid vs policy, last 14 days:
  - P05 18-24 Apr 0.765 (-£878.21, new)
  - P05 29 Apr-8 May 0.850 of expected (-£673.98)
  - P20 8-16 Jan 0.854 (-£195.51)
  - P20 17-22 Jan 0.850 (-£153.30)
  - P04 21-24 Dec 0.765 (-£105.52)
  - P04 15-18 Jan 0.765 (-£88.13)
  - EW13 -£750.24
  - EW19 -£1,183.20 (est.)

  **Every one is below policy.**

### Issues ordered by £ impact

1. **Critical: hidden Airbnb layers, day 60 (a-airbnb-rules).** Ledger **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16 below policy.** Today adds **P05 18-24 Apr -£878.21** (0.765 = 0.9 x 0.85 at lead 111: early-bird 15% plus the 5-night 10% or the hidden 10%).
   - Settings: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%.
   - P05 long-stay 10% from 5 nights (t-p05-los): keep and record, or 0%.
   - Read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns first; change nothing until read.
2. **Critical (new): P04's synced Airbnb listing 1657 returns HTTP 410 (07:02:22Z / 07:02:31Z) and is in no search. The unsynced 1455 (HTTP 200) is now P04's only live Airbnb listing.** It still sells booked 2-3 Jan and 15-17 Jan at unchanged prices: £599.41 / £451.77 / £419.64 and £543.57 / £542.80 / £402.81 / £404.34 / £539.75 (day 59). The 2-4 Jan stay arrives in 5 days. Checkout: NOT VERIFIED (not run).
   - Settings: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan today.
   - Airbnb > Listings: find out why 1657859794156786222 is gone. Relist it if that was a mistake, and confirm its Smoobu link to 3562176.
   - Then unlist 1455 or map it to 3562176.
3. **High: SEG 2-23 Jan is open on Airbnb at 0.720** (21-night card £3,952.80 on Smoobu £5,490; 3-7 Jan £814.32). Nothing has sold. Booking.com and Vrbo: NOT CHECKED.
   - **2 Jan went min 2 -> 3**, against the min 1 ask (t-seg-cancel-2712): PriceLabs 3588993 > 2 Jan min stay 1.
   - Airbnb 1823298025501355473 Special offer 20%: keep, as asked. Hold prices.
   - Cancellation fee or payout: NOT CHECKED.
4. **High: EW long stays at 0.68 (t-ew-longstay-1812)**: -£750.24 exact / -£1,183.20 estimate, fixed; EW19 arrives in 3 days, EW13 in 7.
   - **EW13 tonight lost at min 2.**
   - EW13 3 Jan now blocked (under-floor card moot).
   - Settings: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules; PriceLabs 3593000 / 3593001 minimum 150 -> 165.
5. **High (numbers only, policy): P20 Booking.com 22-28 Feb £1,047.20 room (£174.53/n), 0.754 of Smoobu / 0.655 of Standard, 15.0% commission.**
   - It nets £64.13 per £100, about £165 below the Airbnb 0.900 card (estimate), so "Booking.com nets at least Airbnb" fails.
   - Promotions are kept. The stack is NOT CHECKED. Booking.com extranet > Reservations: open this stay to see which promotions applied.
6. **High: P13 Monthly 25% on both (t-p13-monthly25-0512), eighth day on 3090701**: -£219.70 / -£232.70 per 3-31 Jan stay (one flat). Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.
7. **Medium: P20 16 Jan min 1 is done, but the price rose to £303** (from £213), above both neighbours. A one-night orphan at £303 is unlikely to sell. PriceLabs 3547481 > 16 Jan: check which customization set it (pricelabs section).
8. **Medium: `rate_leak_next_30` moves are not gains.** P04 -14.1% -> -9.5% comes from the window roll plus a -£58 reference cut. P20 -28.5% -> -29.4% is the newly registered 18-21 Jan.

Data gaps:
- Booking.com displayed prices, plan minimums and promotion stacks (P20 22-28 Feb, SEG 2-23 Jan): NOT CHECKED (AWS WAF challenge, HTTP 202, 06:59:59Z).
- Vrbo: NOT CHECKED (proxy 403, 06:59:59Z). Agoda: not live. Direct: no URL. Same-date ordering (direct cheapest) cannot be tested.
- Vrbo +8% and Direct -10% markups are config defaults that Corentin has not confirmed.
- Airbnb price breakdowns of P05 18-24 Apr and P20 17-22 Jan: NOT CHECKED.
- Why Airbnb 1657859794156786222 returns 410 (unlisted, snoozed or removed, and by whom): NOT CHECKED.
- 1455 checkout and cleaning fee: NOT VERIFIED (not run). 1455 bookings are not in Smoobu.
- SEG 3-24 Jan cancellation fee or payout: NOT CHECKED.
- Who blocked P05 29 Dec and EW13 3 Jan (Smoobu "Blocked channel", 27 Dec): NOT CHECKED.
- PriceLabs has not registered P05 18-23 Apr (refresh 27 Dec 20:00:09Z) or P20 17 Jan (check-in row).
- London borough half-term dates: NOT CHECKED live.
- EW19 long-stay leak is an estimate (no PriceLabs price at booking).
