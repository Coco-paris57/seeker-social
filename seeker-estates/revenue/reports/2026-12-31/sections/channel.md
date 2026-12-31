## Channel parity

Run date D = 2026-12-31 (Thursday, New Year's Eve, GMT). I read `data/policy.json` first. This section does not re-raise anything policy settles: 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, P02/P03/P06/P07 blocks, P14 setup. P06 and P14 get numbers only.

**Sources (all read-only)**
- **Smoobu GET** at **2026-12-31T06:57:56Z-06:57:57Z**:
  - `/api/rates` for 18 apartments, 31 Dec 2026-10 May 2027.
  - `/api/reservations` `modifiedFrom` 30 Dec, with cancellations (1 record).
  - All reservations Sep 2026-Jun 2027 (351, same as 30 Dec), diffed against the 30 Dec pull.
  - I used amounts, dates, fees, types and timestamps only. No guest fields, booking numbers or guest counts.
- **PriceLabs**, one call: `get_listing_prices` P12 (2699998, smoobu), 19 Jan-21 Feb, to see whether PriceLabs still treats the cancelled nights as booked. Everything else comes from `data/snapshots/2026-12-31/` and the 30 Dec files.
- **Live Airbnb**: 79 public airbnb.co.uk map searches (curl), **06:58:40Z-07:02:15Z**. None were blocked. I also loaded two room pages at **07:02:26Z-07:02:27Z**. "Room" means the first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-31/channel_checks.csv` with **73 Airbnb rows**, written under `flock .channel_checks.csv.lock`. Date = check-in. The source column holds the URL, timestamp, stay, search guests, card lines and Smoobu stay total. Cleaning is excluded, except on 1455 rows (fee NOT CHECKED, so included).
- **Booking.com live: NOT CHECKED.** One plain search (Maida Vale, 5-9 Jan, 2 adults) at **07:02:35Z** returned an AWS WAF challenge (HTTP 202). I did not retry and tried no other route.
- **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com with 403 at 07:02:35Z). **Agoda: NOT CHECKED** (not live, a-agoda-0112). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

**What changed since 30 Dec**
1. **P12 Booking.com 20 Jan-20 Feb (31 n, room £3,051.13) is cancelled, and its 31 nights are open again in Smoobu at £7,017** (§1). It is the only change in Smoobu. The 31 Dec pull has the same 351 records as 30 Dec; only this one changed ("modification of booking" -> "cancellation"). There is no new booking on any flat, mapped or unmapped.
2. **PriceLabs still holds the 31 nights as booked** (ADR £82.02, `booked_date` 29 Dec, last refresh 30 Dec 07:26:54Z) (§1).
3. **The P12 Airbnb listing sells a 28+ night stay at Monthly 25%, not the policy 20%** (new finding, first P12 monthly test; §1, §8).
4. **P04: synced 1657 is still gone (day 4). Unsynced 1455 still sells all three booked windows** at the same prices as 30 Dec (§3).
5. **`rate_leak_next_30` P04 went from -19.6% to -29.5% with no booking.** `booked_price` rose £22-£23 on its sold nights (§2).
6. **EW19's 52-night stay arrives today.** 31 Dec-1 Jan is no longer returned. The 30 Dec orphan night went unsold (§7).

### 1. P12: the Booking.com 20 Jan-20 Feb stay is cancelled; the nights are open again

**What Smoobu shows**
- `type` "cancellation". `modifiedAt` **2026-12-30 09:36:53**. That is Smoobu's clock, and its offset is still unresolved (a-tidy). The booking was created 29 Dec 17:29, so it was cancelled about 16 hours after it was made, 21 days before arrival.
- **Who cancelled: NOT CHECKED.** Smoobu does not record it.
- **Fee or payout: NOT CHECKED.** Smoobu still shows:
  - price £3,201.13 (room £3,051.13 + £150 cleaning; VAT £508.52 in the price details);
  - commission £480.17;
  - `price-paid` "No", prepayment-paid "No";
  - no cancellation-fee field.
- The Booking.com note on the record says the stay was pre-paid (£3,201.13) with a "payment charge" of £51.22. It also marks the booking as Genius, so the Genius layer did apply to the stack.
- Whether any of that was kept or refunded can only be read in the Booking.com extranet (Reservations > this stay > cancellation and payout).
- **Timing:** P12 was last pushed at 07:26:55Z on 30 Dec. If Smoobu's clock is GMT, that push came about 2 h 10 min before the cancellation.

**Smoobu 20 Jan-19 Feb (31 nights): all open**
- Total **£7,017**, £202-£255 a night. On 30 Dec (06:57Z read, before the 07:26Z push) it was £6,302.
- Min stay is 2 on 20-21 Jan and 3 after that.
- These prices came from the 07:26:55Z push, which ran while PriceLabs still treated the nights as booked.

**PriceLabs (get_listing_prices, read about 07:03Z)**
- `last_refreshed_at` is 30 Dec 07:26:54Z.
- **20 Jan-19 Feb still show `booking_status` "Booked" / "Booked (Check-In)", ADR £82.02, `booked_date` 2026-12-29, `user_price` -1, occupancy 1.**
- So PriceLabs has not seen the cancellation. The listing_data figures next_30 53% / next_60 63% still count these nights as booked, and any P12 leak or pace figure built from PriceLabs is wrong until P12 refreshes.
- `price` on those nights equals Smoobu (£213 on 21 Jan, and so on).
- Setting: after the reopening is decided, refresh P12 in PriceLabs (a human action; I made no refresh call).

**Each channel, same nights**

| Channel | Stay | Search guests | Smoobu | Expected | Displayed room (host side) | Gap |
|---|---|---|---|---|---|---|
| Airbnb 1414703602412646285 | 20-23 Jan (lead 20) | 2 | £654 | £654 | **£500.30 (0.765)** | -23.5% |
| Airbnb | 24-27 Jan (24) | 2 | £630 | £630 | £481.94 (0.765; Last-minute line) | -23.5% |
| Airbnb | 1-8 Feb, 7 n (32) | 2 | £1,578 | £1,341.30 (weekly 15%) | £1,207.16 (hidden 0.9 + weekly 15% = 0.765) | -10.0% |
| Airbnb | **20 Jan-20 Feb, 31 n (20)** | 2 | **£7,017** | **£5,613.60 (monthly 20%)** | **£5,262.75: Monthly stay discount -£1,754.25 = 25.0%** (Airbnb adds -£167.80 monthly savings of its own) | **-6.25% (-£350.85)** |
| Airbnb | 10-13 Feb | 2 | £702 (open, min 3) | - | not returned (07:02:09Z; cause NOT CHECKED) | - |
| Booking.com | 20 Jan-20 Feb | - | £7,017 | Standard £8,085; Monthly plan (Std x 0.80) £6,468 | NOT CHECKED: AWS WAF 07:02:35Z | - |
| Vrbo (PriceLabs copy pushed 30 Dec 07:26:42Z) | - | - | - | +8% (unconfirmed default) | NOT CHECKED: proxy 403 | - |

- **The cancelled guest paid £3,051.13.** Airbnb now offers the same 31 nights at £5,262.75 host side (+£2,211.62). Booking.com Standard is £8,085 before promotions.
- **Handback (a-p12-handback-0412, day 28):**
  - The "committed to 20 Feb" point from 30 Dec no longer holds. The decision is open again with no constraint from a confirmed guest.
  - The continuing view loses the +31 nights / £3,051.13 (£2,542.61 ex VAT) added yesterday.
  - What this does to the 18 Oct raised-group continuing figures: NOT CHECKED here (occupancy / strategy sections).
- **Settings:**
  - If P12 hands back after 20 Feb: block 20 Jan-20 Feb in Smoobu on all channels.
  - If P12 continues: Airbnb 1414703602412646285 > Pricing > Discounts > Monthly 25% -> 20% (+£350.85 on this 31-night stay), plus a-p12-hold as sized.
  - Policy keeps the Booking.com promotions, so read the stack (a-p11-bcom-stack) and do not cut it.

### 2. `rate_leak_next_30` (pack): no real change; P04's jump is a `booked_price` move

- Window: 31 Dec-29 Jan.
- Expected = today's `booked_price`, which moves daily.
- Paid = `booked_adr`, which is **ex VAT on Booking.com**. "Incl. VAT" grosses Booking.com nights up by 1.2.

| Flat | 30 Dec | 31 Dec | Why it moved | Gap with Booking.com ADR incl. VAT |
|---|---|---|---|---|
| **P04** | -19.6% (10 n) | **-29.5% (9 n)** | **Not real (no booking).** The roll dropped 31 Dec (paid £134.59 vs £141). PriceLabs raised `booked_price` on sold nights: 16-17 Jan £125/£124 -> £148/£146 (Airbnb, paid £95.62) and 22-25 Jan £122-£127 -> £144-£150 (Booking.com, £73.97 ex VAT). | **-24.8%** (was about -14.9%) |
| P05 | -10.4% (12 n) | -15.2% (11 n) | **Not real.** The roll dropped 31 Dec, a night paid above reference (£637.74 vs £497). `booked_price` +£17. | n/a (Airbnb) |
| P06 | -46.0% (11 n) | -46.3% (10 n) | Roll (numbers only, policy). | -41.1% |
| P11 | -23.2% (5 n) | -22.1% (4 n) | Roll (31 Dec dropped). All P11 nights are Booking.com. | **-6.5%** (was about -7.8%) |
| P20 | -28.6% (14 n) | -27.0% (13 n) | Roll plus a -£9 reference move. | unchanged (Airbnb nights only) |
| P12 | not in pack | not in pack | prices.csv still shows 21-29 Jan as booked at £82.02 ex VAT, but **the stay is cancelled** (§1). Any P12 leak figure is void. | - |

- Setting (pipeline, t-rateleak-vat-3012): in `rm/audit.py` `rate_leak`, gross up Booking.com `booked_adr` by 1.2. Also exclude stays that Smoobu marks cancelled, because PriceLabs lags.

### 3. P04 (critical): 1657 is still gone; unsynced 1455 is still on sale over all three booked windows (t-p04-1657gone-2812 day 4, t-p04-doublebook day 62)

**The two Airbnb listings**
- **1657859794156786222 returns HTTP 410** ("404 Page Not Found - Airbnb") at **07:02:26Z**, the fourth day running.
  - It appears in **none of today's 46 P04 searches** (5 wide-box, 41 tight-box).
- **1455876748739910219 returns HTTP 200** at 07:02:27Z. It is still P04's only live Airbnb listing.

**1455 sells booked nights**
- Smoobu 3562176 at 06:57:56Z has 31 Dec-3 Jan, 15-17 Jan and 21-25 Jan closed.
- Prices include cleaning (fee NOT CHECKED). They are identical at 2 and 4 guests. **Every repeated stay is unchanged to the penny since 30 Dec**; the only change is 26-29 Jan, £567.51 -> £542.80.

| Stay | 4 guests | 2 guests | 30 Dec | Smoobu 3562176 |
|---|---|---|---|---|
| **2-5 Jan** | £599.41 (06:59:59Z) | £599.41 (07:00:44Z; also wide box 06:59:45Z) | £599.41 | 2-3 Jan booked (in-house stay to 4 Jan) |
| **2-4 Jan** | £451.77 (07:00:02Z) | £451.77 (07:00:47Z) | £451.77 | booked |
| **3-5 Jan** | £419.64 (07:00:05Z) | £419.64 (07:00:50Z) | £419.64 | 3 Jan booked |
| **15-18 Jan** | £543.57 (07:00:07Z) | £543.57 (07:00:52Z; wide 06:59:51Z) | £543.57 | booked |
| 14-17 / 15-17 / 16-18 / 17-20 Jan | £542.80 / £402.81 / £404.34 / £539.75 | same (07:00:55Z-07:01:03Z) | same | booked |
| **21-26 Jan (Booking.com stay)** | **£828.90 (07:00:21Z)** | **£828.90 (07:01:07Z; wide 06:59:54Z)** | £828.90 | booked (Booking.com, room £443.81 + £129) |
| 21-24 / 22-25 / 23-26 / 24-27 Jan | £548.92 / £547.39 / £543.56 / £541.27 | same (07:01:09Z-07:01:17Z) | same | booked |
| 18-21 Jan (open gap, min 2) | £541.28 | £541.28 | same | £478 |
| 4-7 / 12-15 / 26-29 Jan (open) | £561.16 / £545.10 / £542.80 | same | £561.16 / £545.10 / £567.51 | £315 / £337 / £429 |
| 31 Dec-3 Jan / 1-4 Jan | - | not returned (07:01:31Z / 07:01:33Z) | not returned | booked |

**What is at risk**
- **2-3 Jan are the last two nights of the Airbnb stay already in residence (27 Dec-4 Jan).** A 1455 sale of 2-4 Jan would put two parties in the flat on the night of 2 Jan, **2 days from now**.
- 15-17 Jan (Airbnb) and 21-25 Jan (Booking.com) are booked too and can also be double-booked.
- **Checkout: NOT RUN, so NOT VERIFIED.** The evidence is search-card availability plus a room page that loads.
- 1455 still sells **2-night stays** (2-4, 3-5, 15-17, 16-18 Jan) against the P04 minimum of 3.

**Settings, unchanged since 30 Dec, none done**
1. **Airbnb 1455876748739910219 > Calendar: block 2-4 Jan, 14-20 Jan and 21-26 Jan today.**
2. Airbnb > Listings: find out why 1657859794156786222 is gone. Relist it and confirm its Smoobu link to 3562176.
3. Then unlist 1455 or map it.

### 4. SEG (3588993, unmapped) January: open on each channel, and at what price (t-seg-cancel-2712)

**Smoobu (06:57:56Z)**
- **Nothing sold.** There is no SEG record in `modifiedFrom` 30 Dec.
- All 30 nights 2-31 Jan are open, £214-£367 a night, min 3 (31 Jan min 4).
- 2 Jan-1 Feb (30 n): **£7,302** (was £7,309).
- 2-23 Jan: **£5,094** (was £5,097). 3-24 Jan: £4,993 (was £4,994).
- The 30 Dec 08:32:41Z push moved SEG only by pennies. SEG recommended base 450 -> 433 is in listing_data; see the pricelabs section.

**Airbnb: still exactly 0.720** (hidden 0.9 plus the 20% Special offer) on every short and 21-night stay, 4 guests (06:58:40Z-07:02:15Z)

| Stay | Room (after offer) | Smoobu | 30 Dec room |
|---|---|---|---|
| 2-6 Jan | £810.00 | £1,125 | £808.56 |
| 3-7 Jan | £720.72 | £1,001 | £718.56 |
| 3-10 Jan | £1,235.52 | £1,716 | £1,239.84 |
| 9-13 Jan | £637.92 | £886 | £643.68 |
| 17-24 Jan | £1,199.52 | £1,666 | £1,198.80 |
| 24-28 Jan | £642.24 | £892 | £635.76 |
| **2-23 Jan (21 n)** | **£3,667.68** | **£5,094** | £3,669.84 |
| **3-24 Jan (21 n)** | **£3,594.96** | £4,993 | £3,595.68 |
| 5 Jan-2 Feb (28 n) | £5,329.60 host side (0.800: Special offer only; Airbnb adds -£170.33 of its own) | £6,662 | £5,337.60 |
| 2-31 Jan (29 n) | £5,640.80 host side (0.800; Airbnb adds -£179.98) | £7,051 | not tested |

- **The 3-24 Jan card is £233.72 below the cancelled 3-24 Jan booking's room (£3,828.68).** It was £233.00 below yesterday.
- On 7-27 night stays the card is 15.3% under the policy expectation (Smoobu x 0.85). On short stays it is 28.0% under.
- 28+ nights land exactly on policy 20%, so there is no monthly leak on SEG.
- 2-4 Jan is not offered (min 3, 06:59:03Z).

**Other channels**
- **Booking.com: NOT CHECKED** (AWS WAF, 07:02:35Z). Expected Standard = ceil(Smoobu x 1.15):
  - 3-6 Jan **£302 / £291 / £280 / £280** (t-bcom-markup-2511; 30 Dec was £299 / £291 / £279 / £280).
  - 3-7 Jan £1,153; 2-23 Jan £5,869.
- **Vrbo: NOT CHECKED** (proxy 403). **Agoda / Direct: NOT CHECKED.**
- SEG 3-24 Jan cancellation fee or payout: NOT CHECKED (extranet).

### 5. Hidden Airbnb layers (a-airbnb-rules), day 63: ledger carried

- **No new Airbnb booking** (Smoobu `modifiedFrom` 30 Dec returns the P12 Booking.com cancellation only). The ledger stays at **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16 post-21 Oct Airbnb bookings below policy.**
- Today's cards (ratio = room after visible discounts / Smoobu) are the same pattern for the fifth day running:
  - **All nights within 28 days: 0.765.** P05 4-7 / 24-27 / 24-28 Jan; P06 4-7 / 9-13 / 21-24 Jan; P12 10-13 / 16-20 / 20-23 / 24-27 Jan; P13 both 4-7 / 25-28 Jan; P20 3-6 / 3-7 / 22-25 / 25-28 Jan.
  - Some cards show a "Last-minute discount" line (from 0.9) and some do not. Both land on 0.765.
  - **Straddling 28 days:** P06 27-30 Jan 0.814.
  - **Lead 29+: 0.900** (P20 15-19 Feb), and **0.765 with the visible weekly 15%** (P12 1-8 Feb).
  - **28+ nights: no hidden layer, visible Monthly only.** P13 both and P12 at 25% (0.750); SEG Special offer 0.800.
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules.
  - Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%. Keep the visible weekly and monthly discounts.
  - **Read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns first. Change nothing until they are read.**

### 6. P04 18-20 Jan: still min 2 on the gap, against the P04 rule

- Smoobu at 06:57:56Z: **18, 19 and 20 Jan at min 2**, at £158 / £158 / £162 (30 Dec: £160 / £160 / £164).
- Policy `listing_facts.P04.min_stay_rule`: never open for less than 3 nights. The gap is exactly 3 nights.
- Smoobu sends this min stay to the mapped Booking.com Standard plan. Whether Booking.com shows min 2: NOT CHECKED (WAF).
- Setting: PriceLabs 3562176 > minimum stay / orphan-gap rule floor 3, or a DSO min 3 on 18-20 Jan (part of a-reyhan-3012, "confirm or revert" to Corentin).

### 7. Eagle Wharf long stays (t-ew-longstay-1812)

- **EW19's 31 Dec-21 Feb stay (52 n) arrives today.** EW19 31 Dec-1 Jan is not returned (07:01:50Z), which is consistent with the stay.
  - **The 30 Dec orphan night went unsold** (£339 list, Airbnb £271.20 yesterday). It is now past.
- EW13 4 Jan-8 Feb (35 n) arrives in 4 days. EW13 3 Jan is still not returned (06:59:08Z; blocked since 27 Dec).
- Both payouts are fixed: **EW13 -£750.24 exact, EW19 -£1,183.20 estimate**. No action changes these two stays now. The rule matters only for the next long stay.
- **Next long stays could not be tested.**
  - EW13 8 Feb-8 Mar and EW19 21 Feb-21 Mar are fully open in Smoobu (£5,572 / £6,217, 28 of 28 nights each).
  - Neither was returned in the 28-night searches (07:01:53Z / 07:01:58Z).
  - So whether the 0.68 layer still applies to a 28+ night EW stay is NOT CHECKED. Policy expectation is 0.80: £4,457.60 / £4,973.60.
- Settings: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules (no last-minute layer on 28+ night stays). PriceLabs 3593000 / 3593001 minimum 150 -> 165.

### 8. Airbnb Monthly 25% on P13 (both, t-p13-monthly25-0512, eleventh day on 3090701) and now P12

| Listing | Stay (lead) | Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|---|
| P13 3064856 (1571600691689064213) | 3-31 Jan (3) | £4,012 | -£1,003.00 (25.0%) | £3,009.00 (0.750) | **-£200.60** |
| P13 3090701 (1587576514709814818) | 3-31 Jan (3) | £4,259 | -£1,064.75 (25.0%) | £3,194.25 (0.750) | **-£212.95** |
| P13 3064856 | 4 Jan-1 Feb (4) | £4,052 | -£1,013.00 (25.0%) | £3,039.00 | -£202.60 |
| P13 3090701 | 4 Jan-1 Feb (4) | £4,276 | -£1,069.00 (25.0%) | £3,207.00 | -£213.80 |
| **P12 (1414703602412646285)** | **20 Jan-20 Feb, 31 n (20)** | **£7,017** | **-£1,754.25 (25.0%)** | **£5,262.75 (0.750)** | **-£350.85** |

- Sources: p13n_01-03_01-31 at 06:59:30Z, p13n_01-04_02-01 at 06:59:32Z and p12_01-20_02-20 at 07:02:04Z. Airbnb also funds its own "monthly stay savings" on the guest side (about £98-£168).
- P13 is one flat, so its cost is about £201-£214 per 28-night stay. **None is on the books.**
- P12 matters only if it continues (§1).
- Settings:
  - Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 25% -> 20%.
  - Airbnb 1414703602412646285 > Pricing > Discounts > Monthly 25% -> 20% (if P12 continues).
- **Twins (t-p13-parent-2712, twin rule in policy):**
  - Airbnb shows **identical cards on both listings for 25-28 Jan: £496.53 each (3 x £165.51)** (06:59:37Z), for the third day.
  - Smoobu has **86 open nights with the same price on both twins**: 15 in January (15-29 Jan; 16 on 30 Dec) and every open night from 1 Mar to 10 May (71).
  - Give 3090701 its own DSO rows, slightly apart.

### 9. Discount stacking seen (31 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, all nights within 28 days | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P05, P06, P12, P13 x2, P20) |
| Airbnb synced, straddling 28 days | hidden 0.9 + 15% on nights at lead 28 or less | 0.814 (P06 27-30 Jan) |
| Airbnb synced, lead 29+ | hidden 0.9 (no line) | **0.900** (P20 15-19 Feb) |
| Airbnb synced, lead 29+, 7 n | hidden 0.9 + visible weekly 15% | 0.765 (P12 1-8 Feb) |
| Airbnb 28+ n, P13 x2 and P12 | **Monthly 25%** (no hidden layer), plus Airbnb-funded savings | **0.750** host side |
| Airbnb SEG short / 21 n | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb SEG 28-29 n | Special offer 20% only | 0.800 |
| Airbnb 1455 (unsynced) | own static prices; Last-minute line on some stays | not comparable (includes cleaning) |
| Booking.com paid, P11 15-18 Jan / P04 21-26 Jan (carried) | +15%, then stacked layers (P04 matches the Monthly-plan stack) | 0.756 / 0.711 |
| Booking.com paid, P12 20 Jan-20 Feb | +15%, Monthly -20% and the documented layers, Genius confirmed by the booking note | 0.480 (**cancelled**) |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 07:02:35Z) |

### 10. Parity table

- Expected = Smoobu x (1 + markup) x (1 - channel discount) x the policy stay discount where the channel shows one. Airbnb markup is 0%. Booking.com Standard = ceil(Smoobu x 1.15).
- Displayed = room after visible discounts, before taxes, excluding cleaning, host side.
- Source = the matching row in `data/snapshots/2026-12-31/channel_checks.csv` (URL + timestamp) unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P12** | Airbnb | **20 Jan-20 Feb, 31 n (20)** | 2 | £7,017 | £5,613.60 (20%) | **£5,262.75 host side (Monthly 25%)** | **-6.25% (-£350.85)** | **FLAG** | p12_01-20_02-20 07:02:04Z |
| P12 | Airbnb | 20-23 / 24-27 Jan (20 / 24) | 2 | £654 / £630 | same | £500.30 / £481.94 | -23.5% x2 | FLAG (reopened nights) | p12_01-20_01-23 07:02:01Z, p12_01-24_01-27 07:02:06Z |
| P12 | Airbnb | 1-8 Feb, 7 n (32) | 2 | £1,578 | £1,341.30 (15%) | £1,207.16 | -10.0% | FLAG | p12_02-01_02-08 07:02:12Z |
| P12 | Airbnb | 10-13 / 16-20 Jan | 2 | £559 / £844 | same | £427.63 / £645.65 | -23.5% x2 | FLAG | p12_01-10_01-13 06:59:11Z, p12_01-16_01-20 06:59:13Z |
| P12 | Booking.com | 20 Jan-20 Feb | 2 | £7,017 | Std £8,085 / Monthly £6,468 | NOT CHECKED: AWS WAF challenge 07:02:35Z | - | - | - |
| P12 | Booking.com paid (cancelled) | 20 Jan-20 Feb | - | £6,358 (±1%) | £5,861.60 | £3,051.13, **cancelled 30 Dec 09:36:53 (Smoobu time)**; fee / payout NOT CHECKED | - | - | Smoobu `modifiedFrom` 30 Dec 06:57:57Z |
| **SEG** | Airbnb | **2-23 Jan, 21 n (2)** | 4 | £5,094 | £5,094 (weekly not shown) | **£3,667.68** | -28.0% | FLAG | se4_01-02_01-23 06:58:48Z |
| **SEG** | Airbnb | 3-24 Jan, 21 n (3) | 4 | £4,993 | £4,993 | £3,594.96 | -28.0% | FLAG (£233.72 below cancelled £3,828.68) | se4_01-03_01-24 06:58:51Z |
| SEG | Airbnb | 2-6 / 3-7 / 3-10 / 9-13 / 17-24 / 24-28 Jan | 4 | £1,125 / £1,001 / £1,716 / £886 / £1,666 / £892 | same | £810.00 / £720.72 / £1,235.52 / £637.92 / £1,199.52 / £642.24 | -28.0% x6 | FLAG | se4_* 06:58:40Z-06:59:00Z |
| SEG | Airbnb | 5 Jan-2 Feb (28 n) / 2-31 Jan (29 n) | 4 | £6,662 / £7,051 | £5,329.60 / £5,640.80 (20%) | £5,329.60 / £5,640.80 host side | 0.0% | OK | se4_01-05_02-02 06:59:05Z, se4_01-02_01-31 07:02:15Z |
| SEG | Airbnb | 2-4 Jan | 4 | min 3 | not for sale | not returned | - | OK (min stay as set) | se4_01-02_01-04 06:59:03Z |
| SEG | Booking.com | 3-7 Jan | 2 | £1,001 | Standard £1,153 | NOT CHECKED: AWS WAF challenge 07:02:35Z | - | - | - |
| **P04 synced 1657** | Airbnb | 2-5 / 4-7 / 15-18 / 21-26 / 27-30 Jan | 2 | booked / £315 / booked / booked / open | same | **not returned; room page HTTP 410** | - | **FLAG: listing gone (day 4)** | p04x_* 06:59:45Z-06:59:56Z; room page 07:02:26Z |
| **P04 unsynced 1455** | Airbnb | **2-5 / 2-4 / 3-5 Jan** | 2 and 4 | **booked** (£348 / £243 / £224) | not for sale | **£599.41 / £451.77 / £419.64 incl. cleaning** | n/a | **FLAG: booked nights on sale (collision 2 Jan, in 2 days)** | p04t4_* / p04t2_* 06:59:59Z-07:00:50Z |
| **P04 unsynced 1455** | Airbnb | **15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan** | 2 and 4 | **booked 15-17 Jan** | not for sale | **£543.57 / £542.80 / £402.81 / £404.34 / £539.75 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 07:00:07Z-07:01:03Z |
| **P04 unsynced 1455** | Airbnb | **21-26 / 21-24 / 22-25 / 23-26 / 24-27 Jan** | 2 and 4 | **booked (Booking.com stay)** | not for sale | **£828.90 / £548.92 / £547.39 / £543.56 / £541.27 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 07:00:21Z-07:01:17Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 12-15 / 18-21 / 26-29 Jan | 2 and 4 | £315 / £337 / £478 / £429 | not synced | £561.16 / £545.10 / £541.28 / £542.80 incl. cleaning | n/a | FLAG (only live P04 listing) | p04t*_01-04_01-07, 01-12_01-15, 01-18_01-21, 01-26_01-29 |
| P04 unsynced 1455 | Airbnb | 31 Dec-3 Jan / 1-4 Jan | 2 | booked | not for sale | not returned | - | OK | p04t2_12-31_01-03 07:01:31Z, p04t2_01-01_01-04 07:01:33Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (3) | 4 | £4,012 | £3,209.60 | £3,009.00 host side | **-6.25% (-£200.60)** | FLAG | p13n_01-03_01-31 06:59:30Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (3) | 4 | £4,259 | £3,407.20 | £3,194.25 host side | **-6.25% (-£212.95)** | FLAG | p13n_01-03_01-31 06:59:30Z |
| P13 3064856 / 3090701 | Airbnb | 4-7 Jan (4) | 4 | £380 / £442 | same | £290.69 / £338.12 | -23.5% x2 | FLAG | p13n_01-04_01-07 06:59:35Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (25) | 4 | £453 / £453 | same | £346.53 / £346.53 | -23.5% x2 | FLAG (+ identical twins) | p13n_01-25_01-28 06:59:37Z |
| P20 | Airbnb | 3-6 / 3-7 / 22-25 / 25-28 Jan | 2 | £594 / £799 / £618 / £593 | same | £454.40 / £611.22 / £472.77 / £453.63 | -23.5% x4 | FLAG | p20_* 06:59:16Z-06:59:24Z |
| P20 | Airbnb | 15-19 Feb (46) | 2 | £953 | same | £857.70 | -10.0% | FLAG | p20_02-15_02-19 06:59:27Z |
| P05 | Airbnb | 4-7 Jan (4) / 24-27 Jan (24) | 6 | £862 / £977 | same | £659.42 / £747.40 | -23.5% x2 | FLAG | p05_01-04_01-07 06:59:40Z, p05_01-24_01-27 06:59:43Z |
| P05 | Airbnb | 24-28 Jan (24) | 4 | £1,315 | same | £1,005.97 | -23.5% | FLAG | se4_01-24_01-28 06:59:00Z |
| EW19 | Airbnb | 31 Dec-1 Jan (0) | 2 | booked (52-night stay arrives) | not for sale | not returned | - | OK | ew2_12-31_01-01 07:01:50Z |
| EW13 | Airbnb | 3-4 Jan | 2 | blocked | not for sale | not returned | - | OK (blocked 27 Dec) | ew2_01-03_01-04 06:59:08Z |
| EW13 / EW19 | Airbnb | 8 Feb-8 Mar / 21 Feb-21 Mar (28 n) | 2 | £5,572 / £6,217 (open) | £4,457.60 / £4,973.60 | not returned | - | NOT CHECKED (not returned) | ew2_02-08_03-08 07:01:58Z, ew2_02-21_03-21 07:01:53Z |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations 06:57:57Z |
| P06 | Airbnb | 4-7 / 9-13 / 21-24 / 27-30 Jan | 2 | £607 / £790 / £710 / £673 | (policy block) | £464.35 / £604.34 / £543.14 / £547.92 | -23.5% x3 / -18.6% | numbers only | p06w_* 07:01:36Z-07:01:44Z |
| P06 | Airbnb | 13-16 Jan | 2 | booked | not for sale | not returned | - | OK (closed) | p06w_01-13_01-16 07:01:47Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:02:35Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403, 07:02:35Z) / not live / no URL | - | - | - |

**Realised since yesterday:** nothing new was sold. The P12 Booking.com -£2,810.47 (against Std x 0.80) is undone by the cancellation. P04 21-26 Jan (-£276.19) and P11 15-18 Jan (-£194.68) stand.

The open-card gaps overlap, so do not add them. The largest are:
- SEG 2-23 Jan £1,426.32 (21 n)
- SEG 3-10 Jan £480.48
- P12 20 Jan-20 Feb monthly £350.85 (new)
- P05 24-28 Jan £309.03
- P13 monthly about £201-£214 (one flat)
- P20 3-7 Jan £187.78

### 11. Net to owner per £100 Smoobu base (`channel_economics`)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Booking.com paid, P11 15-18 Jan / P04 21-26 Jan | £75.58 / £71.12 | £64.24 / £60.45 |
| Booking.com paid, P12 20 Jan-20 Feb (**cancelled**; payout NOT CHECKED) | £47.99 | £40.79 if it had stayed |
| Booking.com paid, P20 22-28 Feb / SEG 29 Dec-2 Jan / P06 13-21 Jan / P11 1-7 Feb (carried) | £75.45 / £71.33 / £64.19 / £84.38 | £64.13 / £60.63 / £52.64 / £71.72 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.765 / 0.750 (Monthly 25%) / 0.720 (today's cards) | £90.00 / £76.50 / £75.00 / £72.00 | £76.05 / £64.64 / £63.38 / £60.84 |
| Airbnb paid, EW long stays (0.680, carried) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- Booking.com net = room x 0.85. The commission also falls on cleaning; that cost is not in this table.
- `channel_economics` is identical to 30 Dec and `warnings` is empty. In the model, Booking.com nets more than Airbnb (£97.75 vs £84.50).
- **In paid data it does not.**
  - The two remaining new Booking.com stays net £64.24 (P11) and £60.45 (P04), against £64.64 on today's Airbnb cards at the same lead.
  - The P12 31-night Airbnb card now nets £63.38 against the £40.79 the cancelled Booking.com stay would have netted.
- **"Direct is the cheapest guest price" fails** on every Airbnb card (0.720-0.900) and every paid Booking.com stay (0.480-0.844), all at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct: NOT CHECKED.

### 12. Fees and min stay

- **Cleaning reconciles on every card.** P05 £195; P06 £129; P12 £150; P13 / P20 £150. The 31-night P12 monthly card's first line is Smoobu + £150 exactly.
  - **SEG Airbnb is still £165 (+£15; t-seg-fee-1312, day 19).** Its monthly cards are Smoobu + £165.
  - 1455 fee: NOT CHECKED.
- **Displayed min stay matches Smoobu on every date tested.** SEG 2-4 Jan is not offered (min 3).
  - **Exceptions:** 1455 sells 2-night stays against the P04 minimum of 3. **Smoobu holds P04 18-20 Jan at min 2 (§6).**
- P12 20-21 Jan reopened at min 2, the rest at min 3. Airbnb offers 20-23 Jan.
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED (WAF).

### 13. NYE (tonight, 31 Dec)

- Smoobu at 06:57:56Z: **every apartment is closed tonight except P14 (3267077), open at £536.** P14 is a special setup, so numbers only.
- EW19 and EW13 are in residence or arriving. SEG and P04 are in residence. P12, P13, P05, P06, P11, P20 are closed.
- No mapped or unmapped flat has an unsold NYE night apart from P14. The last unsold orphan was EW19 30 Dec (yesterday), which is now past.

### 14. Airbnb bookings made 18-31 Dec vs 4-17 Dec

- Basis: Smoobu, channel Airbnb, by created date. Room = `total_gbp` (`basePrice`). There was no Airbnb cancellation in either window.
- EW comes from Smoobu: price minus £150 cleaning minus the extra-guest fee (EW19 22-30 Dec £240).
- 1455 is excluded because its bookings are not in Smoobu (NOT CHECKED).

| Ref | Last 14 (18-31 Dec): bookings / nights / £ / £ per night | Prior 14 (4-17 Dec) |
|---|---|---|
| P04 | 2 / 6 / £630.35 / £105.06 | 0 |
| **P05** | **2 / 15 / £6,677.91 / £445.19** | 2 / 14 / £3,404.88 / £243.21 |
| P06 (policy block) | 0 | 1 / 8 / £2,085.00 / £260.63 |
| P13 | 0 | 1 / 7 / £773.06 / £110.44 |
| P20 | 1 / 5 / £868.70 / £173.74 | 2 / 15 / £2,115.20 / £141.01 |
| **Portfolio (mapped)** | **5 / 26 / £8,176.96 / £314.50** | **6 / 44 / £8,378.14 / £190.41** |
| Mapped excl. P05 | 3 / 11 / £1,499.05 / £136.28 | 4 / 30 / £4,973.26 / £165.78 |
| SEG | 0 | 0 |
| EW13 + EW19 | **0** | **5 / 105 / £13,762.36 / £131.07** |
| All incl. EW | 5 / 26 / £8,176.96 / £314.50 | 11 / 149 / £22,140.50 / £148.59 |

- **No new Airbnb booking.** The mapped figures are identical to yesterday.
- **The roll moved both EW long stays (made 17 Dec) from the last window to the prior window.** That is why "all incl. EW" swings from 7 / 113 to 5 / 26. It is not a change in demand.
- **Mapped: count 5 vs 6, nights 26 vs 44 (-40.9%), paid per night +65.2%.** The per-night rise is all mix: two April P05 stays.
- **Excluding P05: -17.8% per night** (£136.28 vs £165.78). All incl. EW: nights 26 vs 149 (-82.6%).
- Paid vs policy, last 14 days (unchanged list):
  - P05 18-24 Apr -£878.21
  - P05 29 Apr-8 May -£673.98
  - P20 17-22 Jan -£153.30
  - P04 21-24 Dec -£105.52
  - P04 15-18 Jan -£88.13
- a-airbnb-rules ledger, day 63: **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16** (carried, no data change).

### Issues ordered by £ impact

1. **Critical: hidden Airbnb layers, day 63 (a-airbnb-rules).** Ledger **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16 below policy** (carried; no new Airbnb booking). Every synced card today is still 0.765 within 28 days and 0.900 beyond.
   - Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%.
   - Read the P05 18-24 Apr and P20 17-22 Jan breakdowns first.
2. **Critical: P04 (t-p04-1657gone-2812 day 4, t-p04-doublebook day 62).** Synced 1657 still returns HTTP 410 (07:02:26Z) and is in none of 46 searches.
   - **Unsynced 1455 (HTTP 200) still sells all three booked windows at unchanged prices:**
     - 2-3 Jan: £599.41 / £451.77 / £419.64. These are the in-house stay's last nights, so a sale collides on the night of 2 Jan, **in 2 days**.
     - 15-17 Jan: £543.57 / £542.80 / £402.81 / £404.34 / £539.75.
     - 21-25 Jan (Booking.com): £828.90 / £548.92 / £547.39 / £543.56 / £541.27 (06:59:45Z-07:01:17Z).
   - Checkout: NOT VERIFIED.
   - Settings: Airbnb 1455876748739910219 > Calendar: **block 2-4, 14-20 and 21-26 Jan today.** Then Airbnb > Listings: why is 1657859794156786222 gone? Relist it and confirm its Smoobu link to 3562176. Then unlist 1455 or map it.
3. **High: P12 Booking.com 20 Jan-20 Feb (£3,051.13) cancelled; 31 nights open again** (Smoobu £7,017; Airbnb 0.765 short, 0.750 for the 31 nights).
   - **PriceLabs still counts them as booked** (last refresh 30 Dec 07:26:54Z).
   - Cancelled 30 Dec 09:36:53 (Smoobu time). Who cancelled and the fee or payout: NOT CHECKED. Smoobu still shows £3,201.13, commission £480.17 and "not paid".
   - The handback decision (a-p12-handback-0412, day 28) is open again: nothing commits P12 to 20 Feb.
   - Settings:
     - Read the cancellation and payout in the Booking.com extranet.
     - Decide: block 20 Jan-20 Feb (hand back) or keep it open.
     - If open: Airbnb 1414703602412646285 Monthly 25% -> 20% (+£350.85 on this stay) and refresh P12 in PriceLabs.
4. **High: SEG January open on Airbnb at 0.720, £233.72 under the cancelled 3-24 Jan stay** (3-24 Jan £3,594.96 vs £3,828.68). Nothing sold. Smoobu 2-23 Jan is £5,094.
   - Setting: PriceLabs 3588993 > Date-specific overrides 2-30 Jan: revert to the pre-save DSOs (t-seg-cancel-2712 / a-reyhan-3012, "confirm or revert" to Corentin). Keep the 20% Special offer. Add nothing.
   - Booking.com / Vrbo: NOT CHECKED.
5. **High: Airbnb Monthly 25% on P13 (both, eleventh day on 3090701) and P12:** -£200.60 / -£212.95 per 3-31 Jan stay (P13, one flat); -£350.85 on P12 20 Jan-20 Feb.
   - Setting: Airbnb 1571600691689064213, 1587576514709814818 (and 1414703602412646285 if P12 continues) > Pricing > Discounts > Monthly 20%.
   - Twins: identical Airbnb cards again (25-28 Jan £496.53 each), and 86 identical open Smoobu nights (t-p13-parent-2712).
6. **High: EW long stays at 0.68 (t-ew-longstay-1812):** -£750.24 exact / -£1,183.20 estimate, fixed. EW19 arrived today. The next 28-night stays (EW13 from 8 Feb, EW19 from 21 Feb) are open but were not returned, so the rule is untested.
   - Settings: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules. PriceLabs 3593000 / 3593001 minimum 150 -> 165.
7. **High (policy rule): P04 18-20 Jan still min 2** (£158 / £158 / £162). Setting: PriceLabs 3562176 min-stay / orphan rule floor 3.
8. **Medium: `rate_leak_next_30` P04 -19.6% -> -29.5% without a booking** (`booked_price` +£22-£23 on sold nights). With VAT it is -24.8%. P11 is -22.1%, about -6.5% with VAT.
   - Setting: `rm/audit.py` `rate_leak`: gross up Booking.com `booked_adr` by 1.2 and drop stays Smoobu marks cancelled.
9. **Medium: Booking.com nets below Airbnb on the two remaining new stays** (£64.24 / £60.45 vs £64.64). Numbers only (policy keeps the promotions).

```json
{"findings":[
{"ref":"Portfolio (a-airbnb-rules)","severity":"critical","finding":"Day 63: no new Airbnb booking (Smoobu modifiedFrom 30 Dec returns only the P12 Booking.com cancellation), so the ledger is carried at £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy. Synced cards are still 0.765 of Smoobu within 28 days (P05, P06, P12, P13 x2, P20), 0.814 straddling, 0.900 at lead 29+; 28+ night cards carry no hidden layer. Remove the hidden -10%, last-minute 15% and early-bird 15% in Smoobu Airbnb Default pricing rules after reading the P05 18-24 Apr and P20 17-22 Jan breakdowns","source":"data/snapshots/2026-12-31/channel_checks.csv (airbnb.co.uk searches 2026-12-31T06:58:40Z-07:02:15Z); Smoobu rates 06:57:56Z; Smoobu reservations modifiedFrom 30 Dec 06:57:57Z"},
{"ref":"P04","severity":"critical","finding":"Synced Airbnb 1657859794156786222 still HTTP 410 (day 4) and in 0 of 46 P04 searches; unsynced 1455876748739910219 (HTTP 200) still on sale over all three booked windows at prices unchanged since 30 Dec, incl. cleaning, 2 and 4 guests: 2-3 Jan (2-5 £599.41, 2-4 £451.77, 3-5 £419.64; the in-house stay's last nights, collision on the night of 2 Jan in 2 days), 15-17 Jan (£543.57/£542.80/£402.81/£404.34/£539.75) and the Booking.com 21-25 Jan stay (21-26 £828.90, 21-24 £548.92, 22-25 £547.39, 23-26 £543.56, 24-27 £541.27); still sells 2-night stays vs min 3; checkout not run = NOT VERIFIED; block 2-4, 14-20 and 21-26 Jan on 1455 today","source":"airbnb.co.uk/rooms/1657859794156786222 HTTP 410 2026-12-31T07:02:26Z; /rooms/1455876748739910219 HTTP 200 07:02:27Z; p04t4_*/p04t2_* 06:59:59Z-07:01:33Z; p04x_* 06:59:45Z-06:59:56Z; Smoobu rates 06:57:56Z"},
{"ref":"P12","severity":"high","finding":"Booking.com 20 Jan-20 Feb (31 n, room £3,051.13) is type 'cancellation' in Smoobu, modifiedAt 2026-12-30 09:36:53 (Smoobu clock, offset unresolved), about 16 h after it was made; who cancelled and any fee/payout NOT CHECKED (Smoobu still shows price £3,201.13, commission £480.17, price-paid No, no fee field; note says pre-paid with a £51.22 payment charge). All 31 nights are open again in Smoobu at £7,017 (min 2 on 20-21 Jan, 3 after), set by the 30 Dec 07:26:55Z push. PriceLabs still shows 20 Jan-19 Feb as Booked at ADR £82.02 (last refresh 30 Dec 07:26:54Z), so P12 next_30/next_60 and leak figures are void. Airbnb sells 20-23 Jan £500.30 and 24-27 Jan £481.94 (0.765) and the 31 nights at £5,262.75 host side; Booking.com NOT CHECKED (WAF). The 20 Feb commitment is gone: the handback decision (day 28) is open again","source":"Smoobu reservations modifiedFrom 30 Dec and all-reservations diff 2026-12-31T06:57:57Z; Smoobu rates 06:57:56Z; PriceLabs get_listing_prices 2699998 19 Jan-21 Feb; p12_* 06:59:11Z-07:02:12Z"},
{"ref":"P12 (Airbnb monthly)","severity":"high","finding":"New: P12 Airbnb 1414703602412646285 applies Monthly stay discount 25.0% (-£1,754.25 on Smoobu £7,017, 20 Jan-20 Feb) vs policy 20%: host side £5,262.75 vs £5,613.60 (-£350.85); change to 20% only if P12 continues","source":"p12_01-20_02-20 2026-12-31T07:02:04Z (data/snapshots/2026-12-31/channel_checks.csv); Smoobu rates 06:57:56Z"},
{"ref":"SEG (3588993)","severity":"high","finding":"Nothing sold; all 30 nights 2-31 Jan open in Smoobu (2 Jan-1 Feb £7,302; 2-23 Jan £5,094; 3-24 Jan £4,993), min 3; Airbnb exactly 0.720 on all short and 21-night stays (2-23 Jan £3,667.68; 3-24 Jan £3,594.96 = £233.72 below the cancelled stay's £3,828.68 room); 28-29 night cards land on 20% (no monthly leak); cleaning still £165 vs £150; Booking.com expected Standard 3-6 Jan £302/£291/£280/£280 NOT CHECKED (WAF); revert the 29 Dec deeper DSOs (confirm or revert)","source":"Smoobu rates 2026-12-31T06:57:56Z; se4_* 06:58:40Z-07:02:15Z"},
{"ref":"P13","severity":"high","finding":"Airbnb Monthly 25% on both listings (eleventh day on 3090701): 3-31 Jan -£200.60 (3064856) / -£212.95 (3090701) vs policy 20%; identical Airbnb cards 25-28 Jan (£496.53 each) for the third day; 86 open Smoobu nights carry identical prices on both twins (15-29 Jan and all of 1 Mar-10 May)","source":"p13n_01-03_01-31 2026-12-31T06:59:30Z, p13n_01-04_02-01 06:59:32Z, p13n_01-25_01-28 06:59:37Z; Smoobu rates 06:57:56Z"},
{"ref":"EW13 / EW19 (unmapped)","severity":"high","finding":"EW19 52-night stay arrives today (31 Dec-1 Jan not returned); 30 Dec orphan went unsold; long stays fixed at 0.68 (EW13 -£750.24 exact, EW19 -£1,183.20 est.); next 28-night windows EW13 8 Feb-8 Mar (£5,572) and EW19 21 Feb-21 Mar (£6,217) are open but were not returned, so whether the 0.68 layer still applies is NOT CHECKED","source":"Smoobu rates and reservations 2026-12-31T06:57:56Z-06:57:57Z; ew2_* 06:59:08Z-07:01:58Z"},
{"ref":"P04 (min stay)","severity":"high","finding":"18-20 Jan still min 2 in Smoobu at £158/£158/£162 (30 Dec £160/£160/£164), against policy P04 'never open for less than 3 nights'; floor 3 in PriceLabs 3562176","source":"Smoobu rates 2026-12-31T06:57:56Z"},
{"ref":"Portfolio (rate_leak_next_30)","severity":"medium","finding":"P04 -19.6% -> -29.5% with no booking: roll dropped 31 Dec and PriceLabs raised booked_price on sold nights 16-17 Jan (+£23/+£22) and 22-25 Jan (+£21-£23); incl. VAT on the Booking.com nights it is -24.8%. P05 -10.4% -> -15.2% (roll dropped a night paid above reference), P06 -46.3% (-41.1% incl. VAT), P11 -22.1% (-6.5% incl. VAT), P20 -27.0%: all roll or reference moves, none real. P12 prices.csv still holds the cancelled nights as booked","source":"reports/2026-12-30 and 2026-12-31 kpi_pack.json; data/snapshots/2026-12-30 and 2026-12-31 prices.csv and reservations.csv"},
{"ref":"Portfolio (channel_economics)","severity":"medium","finding":"Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty); paid Booking.com nets £64.24 (P11) / £60.45 (P04) per £100 Smoobu vs £64.64 on Airbnb cards; Direct is not the cheapest; Vrbo +8% / Direct -10% are unconfirmed defaults","source":"reports/2026-12-31/kpi_pack.json; rm/config.py CHANNELS; Smoobu reservations"},
{"ref":"Portfolio (Airbnb bookings 14 d)","severity":"medium","finding":"Made 18-31 Dec vs 4-17 Dec: mapped 5 / 26 n / £8,176.96 / £314.50 per night vs 6 / 44 / £8,378.14 / £190.41 (unchanged; per-night rise is P05 April mix; excl. P05 -17.8%); both EW long stays (made 17 Dec) rolled into the prior window, so all incl. EW is 5 / 26 vs 11 / 149 / £22,140.50 / £148.59; no Airbnb booking and no cancellation since 29 Dec","source":"data/snapshots/2026-12-31/reservations.csv; Smoobu all reservations 2026-12-31T06:57:57Z"}
],
"gaps":["Booking.com displayed prices, plan minimums and promotion stacks (P12 reopened nights, SEG January, P04 18-20 Jan): NOT CHECKED (AWS WAF HTTP 202, 2026-12-31T07:02:35Z)","Vrbo: NOT CHECKED (proxy 403, 07:02:35Z); Agoda not live; Direct no URL; same-date ordering untested","Vrbo +8% / Direct -10% unconfirmed defaults","P12 cancellation: who cancelled, fee and payout NOT CHECKED (extranet); Smoobu clock offset unresolved","PriceLabs still shows P12 20 Jan-19 Feb as booked (last refresh 30 Dec 07:26:54Z); P12 refresh not made (read-only)","P12 Airbnb 10-13 Feb and EW 28-night windows not returned in searches (cause NOT CHECKED)","Why 1657859794156786222 returns 410: NOT CHECKED","1455 checkout, cleaning fee and bookings: NOT VERIFIED / not in Smoobu","Airbnb breakdowns of P05 18-24 Apr and P20 17-22 Jan: NOT CHECKED","SEG 3-24 Jan cancellation fee or payout: NOT CHECKED","Effect of the P12 cancellation on the 18 Oct raised-group continuing figures: NOT CHECKED here","EW19 long-stay leak is an estimate"]}
```

Data gaps:
- Booking.com displayed prices, plan minimums and promotion stacks (P12's reopened 31 nights, SEG January, P04 18-20 Jan min 2): NOT CHECKED (AWS WAF challenge, HTTP 202, 07:02:35Z).
- Vrbo: NOT CHECKED (proxy 403, 07:02:35Z). Agoda: not live. Direct: no URL. So the same-date ordering (direct cheapest) cannot be tested.
- Vrbo +8% and Direct -10% markups are config defaults that Corentin has not confirmed.
- P12 cancellation: who cancelled, and any fee kept or payout: NOT CHECKED (Booking.com extranet). Smoobu's clock offset is unresolved, so the 09:36:53 time is Smoobu time.
- PriceLabs has not refreshed P12 since 30 Dec 07:26:54Z and still holds the cancelled nights as booked. No refresh was made (read-only).
- P12 Airbnb 10-13 Feb, EW13 8 Feb-8 Mar and EW19 21 Feb-21 Mar were open in Smoobu but not returned in searches (cause NOT CHECKED).
- Why Airbnb 1657859794156786222 returns 410 (unlisted, snoozed or removed, and by whom): NOT CHECKED.
- 1455: checkout and cleaning fee NOT VERIFIED (not run). Its bookings are not in Smoobu.
- Airbnb price breakdowns of P05 18-24 Apr and P20 17-22 Jan: NOT CHECKED.
- SEG 3-24 Jan cancellation fee or payout: NOT CHECKED.
- Effect of the P12 cancellation on the 18 Oct raised-group continuing figures: left to the occupancy / strategy sections.
- EW19 long-stay leak is an estimate (no PriceLabs price at booking).
