## Channel parity

Run date D = 2026-12-30 (Wednesday, GMT). I read `data/policy.json` first. This section does not re-raise anything policy settles: 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, P02/P03/P06/P07 blocks, P14 setup. P06 and P14 get numbers only.

**Sources (all read-only)**
- **Smoobu GET** at **2026-12-30T06:57:56Z-06:57:57Z**:
  - `/api/rates` for 18 apartments, 30 Dec 2026-10 May 2027.
  - `/api/reservations` `modifiedFrom` 29 Dec (3 records).
  - All reservations Sep 2026-Jun 2027 (351, was 348).
  - I used amounts, dates, fees and types only. No guest fields, ids or guest counts.
- **PriceLabs**, one call: `get_pms_reservations` (smoobu, booked 29 Dec), to read `rental_revenue` and `ota_commission` of the three new stays. Everything else comes from `data/snapshots/2026-12-30/` (prices.csv, raw/prices_3588993.json, refresh 29 Dec 22:11:06Z) and the 29 Dec files.
- **Live Airbnb**: 73 public airbnb.co.uk map searches (curl), **07:00:14Z-07:03:30Z**. None were blocked. I also loaded two room pages at **07:03:43Z**. "Room" means the first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-30/channel_checks.csv` with **68 Airbnb rows**, written under `flock .channel_checks.csv.lock`. Date = check-in. The source column holds the URL, timestamp, stay, search guests, card lines and Smoobu stay total. Cleaning is excluded, except on 1455 rows (fee NOT CHECKED, so included).
- **Booking.com live: NOT CHECKED.** One plain search (Maida Vale, 5-9 Jan, 2 adults) at **07:03:44Z** returned an AWS WAF challenge (HTTP 202). I did not retry and tried no other route.
- **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com with 403 at 07:03:44Z). **Agoda: NOT CHECKED** (not live, a-agoda-0112). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

**What changed since 29 Dec**
1. **Three new Booking.com bookings, all made 29 Dec, no other change.** `modifiedFrom` 29 Dec returns only these three (type "modification of booking", created and modified in the same minute). No cancellation, and no new Airbnb booking. Details in §1.
2. **The 29 Dec evening push moved prices.**
   - SEG 2-23 Jan fell **£5,303 -> £5,097** (-3.9%).
   - P13 3-31 Jan fell £4,383 -> £4,067 (3064856) and £4,654 -> £4,344 (3090701).
   - P04 4-13 Jan fell £6-£8 a night. **P04 18-20 Jan, the 3-night gap between the 15-18 and 21-26 Jan stays, went from £121-£125 at min 3 to £160-£164 at min 2.** That is against the P04 rule "never open for less than 3 nights" (§6).
3. **P04: synced 1657 is still gone (day 3). Unsynced 1455 now also sells the new Booking.com stay 21-26 Jan** (§3).
4. **EW19 30 Dec (tonight) was not sold as of 07:00:42Z.** It is open at min 1 (Smoobu £339).

### 1. The three new Booking.com bookings (made 29 Dec)

- Smoobu price = room + cleaning. VAT (1/6 of the room) is inside the room.
- Smoobu rate at booking time:
  - P11 and P04 use the 06:57Z 29 Dec read. Neither listing was pushed again before its booking (P04 pushed 06:24Z and 22:10Z; P11 pushed next on 30 Dec).
  - **P12 was pushed at 07:47Z, between my read and the 17:29Z booking.** The value in force at booking time is NOT CHECKED. It lies between £6,358 (29 Dec read) and £6,302 (today), so the ratio is good to within 1%.
- Booking.com Standard = ceil(Smoobu x 1.15) per night.

| Ref | Stay (lead at booking) | Room paid (£/night) | Smoobu at booking | Standard | Paid / Smoobu | Paid / Standard | Stack this matches (which plans applied: NOT CHECKED) | Commission |
|---|---|---|---|---|---|---|---|---|
| P11 | 15-18 Jan, 3 n (17) | £370.32 (£123.44) | £490 | £565 | **0.756** | **0.655** | four 10% layers = 0.656 (Mobile, Genius L1, Last Minute 10%, and NR or occupancy) | £77.90 = **15.0% of room + £149 cleaning** (21.0% of room) |
| **P12** | **20 Jan-20 Feb, 31 n (22)** | **£3,051.13 (£98.42)** | £6,358 (±1%) | £7,327 | **0.480** | **0.416** | The documented P12 layers (Monthly -20%, Last Minute 15%, Mobile 10%, Genius 15%, occupancy -5%) reach only 0.494. **A further 0.843 is not matched to any promotion in policy** | £480.17 = 15.0% of room + £150 (15.7% of room) |
| **P04** | 21-26 Jan, 5 n (23) | £443.81 (£88.76) | £624 | £720 | **0.711** | **0.616** | **The 24 Oct Monthly-plan stack, 0.6156** (Monthly -20% x occupancy -5% x Mobile 10% x Genius 10%), within 0.13% | £85.92 = 15.0% of room + £129 (19.4% of room) |

- **Commission is 15.0% of (room + cleaning) on all three.** It is not above 15%, so there is no Visibility Booster question. Camden 15-18 Jan does not show the 18% booster that policy records for Jan-Feb; it is 15.0%. Whether the booster is still on: NOT CHECKED. The cleaning share is already tracked in t-cleaning-commission.
- **P04: a 5-night stay was again priced on the Monthly plan** (a-p04-monthly, t-bcom-minstay-1811). This is the fourth sign that the 28-night minimum is not enforced. Against Standard after the policy stay discount (none at 5 nights), the gap is **-£276.19**. The Monthly plan's -20% alone accounts for about £144 of that.
- **P12: the largest new gap.** £98.42 a night for 31 nights.
  - Policy expectation is Standard x 0.80 = £5,861.60. Paid is £2,810.47 below that (-47.9%; paid is 52.1% of it).
  - The same stay priced like Airbnb (Smoobu x 0.80) would be £5,086.40, so paid is -£2,035.27 below.
  - After the documented layers (0.494 x £7,327 = £3,620), **£569 is still not matched to a documented promotion.** Policy says to keep the Booking.com discounts, so this is a size report plus one question: open the reservation in the extranet and read which plans and deals stacked (a-p11-bcom-stack).
  - **Handback (policy handbacks.P12, a-p12-handback-0412, day 27):**
    - Continuing view: +31 nights and £3,051.13 room (£2,542.61 ex VAT) to 20 Feb.
    - Handback-aware view: these nights are outside inventory. **But the confirmed stay now commits the flat to 20 Feb.** Handing it back earlier would mean cancelling or moving a confirmed Booking.com guest.
    - The decision now has a date: 20 Feb at the earliest, unless Corentin chooses to cancel.
- **PriceLabs records Booking.com revenue ex VAT.** `rental_revenue` = room / 1.2 (£308.60 / £2,542.61 / £369.84), and prices.csv `booked_adr` = room / 1.2 / nights on every Booking.com stay (0.8333 on all 9 Booking.com stays in the window; 1.000 on all 10 Airbnb stays). This affects §2.

### 2. `rate_leak_next_30` (pack): P04 and P11 moved because of real bookings, but the leak is overstated by VAT

- Window: 30 Dec-28 Jan.
- Expected = today's `booked_price`, which moves daily.
- Paid = `booked_adr`. That figure is **ex VAT on Booking.com** (§1), so every Booking.com night looks 16.7% cheaper than it was paid.

| Flat | 29 Dec | 30 Dec | Why it moved | Gap with Booking.com ADR incl. VAT |
|---|---|---|---|---|
| **P04** | -9.7% (7 n) | **-19.6% (10 n)** | **Real booking:** the new Booking.com stay adds 22-25 Jan at £73.97 ex VAT (£88.76 paid) against `booked_price` £122-£127. 21 Jan has no `booked_price` (check-in row). The roll dropped 30 Dec. PriceLabs also cut `booked_price` on sold 31 Dec-3 Jan by £34. | about **-14.9%** |
| P05 | -12.5% | -10.4% (12 n) | **Not real.** No booking. `booked_price` was cut £115 on sold nights (13 Jan 380 -> 322). | n/a (Airbnb) |
| P06 | -45.5% | -46.0% (11 n) | Roll plus reference +£5 (numbers only, policy). Its Booking.com 13-21 Jan nights are ex VAT. | NOT recomputed (numbers only) |
| **P11** | -19.7% (4 n) | **-23.2% (5 n)** | **Real booking:** 16-17 Jan at £102.87 ex VAT (£123.44 paid). The roll dropped 30 Dec (£233.84). Every P11 night is Booking.com. | about **-7.8%** (was about -3.7% on 29 Dec) |
| P20 | -29.3% | -28.6% (14 n) | **Not real.** Roll plus a -£15 reference move. | unchanged (Airbnb nights only) |
| P12 | not in pack | not in pack | The pack leaves P12 out (handback). Its new nights 21-28 Jan are £82.02 ex VAT (£98.42 paid) against `booked_price` £187-£200. | about -49% (my estimate) |

- **Setting (pipeline, not a channel):** in `rm/audit.py` `rate_leak`, gross up Booking.com `booked_adr` by 1.2 (or compare like with like). Until then, read the P04 / P06 / P11 lines as overstated.

### 3. P04 (critical): 1657 is still gone; unsynced 1455 is on sale over all three booked windows (t-p04-1657gone-2812, t-p04-doublebook day 61)

- **1657859794156786222 still returns HTTP 410** ("404 Page Not Found - Airbnb") at **07:03:43Z**, the third day running.
  - It was in **none of today's 42 P04 searches** (5 wide-box, 37 tight-box).
  - No new listing appears in the tight box. Seven new ids appear in the wide boxes only, because today's dates differ.
- **1455876748739910219 returns HTTP 200** at 07:03:43Z. It is still P04's only live Airbnb listing.
- **1455 still sells booked 2-3 Jan and 15-17 Jan, and now also the new Booking.com stay 21-26 Jan.** Prices include cleaning (fee NOT CHECKED) and are identical at 2 and 4 guests. Every repeated stay is unchanged to the penny since 22 Dec.

  | Stay | 4 guests | 2 guests | 29 Dec | Smoobu 3562176 |
  |---|---|---|---|---|
  | **2-5 Jan** | £599.41 (07:01:39Z) | £599.41 (07:02:24Z) | £599.41 | 2-3 Jan booked (in-house stay to 4 Jan) |
  | **2-4 Jan** | £451.77 (07:01:42Z) | £451.77 (07:02:27Z) | £451.77 | booked |
  | **3-5 Jan** | £419.64 (07:01:45Z) | £419.64 (07:02:30Z) | £419.64 | 3 Jan booked |
  | **15-18 Jan** | £543.57 (07:01:47Z) | £543.57 (07:02:32Z) | £543.57 | booked |
  | 14-17 / 15-17 / 16-18 / 17-20 Jan | £542.80 / £402.81 / £404.34 / £539.75 | same | same | booked |
  | **21-26 Jan (new Booking.com stay)** | **£828.90 (07:02:00Z)** | **£828.90 (07:02:46Z)** | not tested | **booked (Booking.com, room £443.81 + £129)** |
  | **21-24 / 22-25 / 23-26 / 24-27 Jan** | **£548.92 / £547.39 / £543.56 / £541.27** | same (07:02:48Z-07:02:57Z) | not tested | booked |
  | 18-21 Jan (open gap) | £541.28 (07:02:13Z) | £541.28 (07:03:00Z) | not tested | £484 at min 2 |
  | 4-7 / 12-15 Jan (open) | £561.16 / £545.10 | same | same | £323 / £371 |
  | 30 Dec-2 Jan / 31 Dec-3 Jan / 1-4 Jan | not returned | not returned (07:03:10Z-07:03:16Z) | not returned | booked |

- **2-3 Jan are the last two nights of the Airbnb stay already in residence (27 Dec-4 Jan).** A 1455 sale of 2-4 Jan would put two parties in the flat on the night of 2 Jan, **3 days from now**.
- **The new 21-26 Jan Booking.com guest can now be double-booked as well.** 1455 shows that stay at £828.90 against the £572.81 the Booking.com guest is paying.
- **Checkout: NOT RUN, so NOT VERIFIED.** The evidence is search-card availability plus a room page that loads. The room HTML carries no price or availability.
- 1455 still sells **2-night stays** (2-4, 3-5, 15-17, 16-18 Jan) against the P04 minimum of 3.
- Settings:
  1. **Airbnb 1455876748739910219 > Calendar: block 2-4 Jan, 15-18 Jan and 21-26 Jan today.** The third window is new.
  2. Airbnb hosting dashboard > Listings: find out why 1657859794156786222 is gone. If it was a mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.
  3. Then unlist 1455 or map it to 3562176.

### 4. SEG (3588993, unmapped) January: open on each channel, and at what price (t-seg-cancel-2712)

- **Nothing sold.** SEG has no record in `modifiedFrom` 29 Dec. **Smoobu: all 30 nights 2-31 Jan are open** (06:57:56Z), £213-£368, min 3 (31 Jan min 4).
  - 2-31 Jan comes to £7,309 (was £7,597).
  - 2-23 Jan is **£5,097** (was £5,303). 3-24 Jan is £4,994 (was £5,202).
- **PriceLabs** (refresh 29 Dec 22:11:06Z): `price` = Smoobu on all 21 nights of 2-23 Jan (£5,097). `user_price` is £5,282 and `uncustomized_price` £5,270.
  - **The pushed price is now 3.3% below the uncustomized price.** Yesterday it was 0.8% below.
  - Why `price` sits below `user_price`: pricelabs section.
- **Airbnb: open at exactly 0.720** (hidden 0.9 plus the 20% Special offer) on all 9 short and 21-night stays, 4 guests (07:00:14Z-07:00:33Z):

  | Stay | Room (after offer) | Smoobu | 29 Dec room |
  |---|---|---|---|
  | 2-6 Jan | £808.56 | £1,123 | £838.80 |
  | 3-7 Jan | £718.56 | £998 | £750.24 |
  | 3-10 Jan | £1,239.84 | £1,722 | £1,283.76 |
  | 9-13 Jan | £643.68 | £894 | £668.16 |
  | 17-24 Jan | £1,198.80 | £1,665 | £1,249.92 |
  | 24-28 Jan | £635.76 | £883 | £655.92 |
  | **2-23 Jan (21 n)** | **£3,669.84** | **£5,097** | £3,818.16 |
  | **3-24 Jan (21 n)** | **£3,595.68** | £4,994 | £3,745.44 |
  | 5 Jan-2 Feb (28 n) | £5,337.60 host side (0.800: Special offer only, no monthly line; Airbnb adds -£170.58 of its own) | £6,672 | not tested |

  - **The 3-24 Jan card is now £233.00 below the cancelled 3-24 Jan booking's room (£3,828.68).** Yesterday the gap was £83.24.
  - The 28-night card lands exactly on policy 20%, so there is no monthly leak on SEG.
  - 2-4 Jan is not offered (min 3, 07:00:36Z).
- **Booking.com: NOT CHECKED** (AWS WAF, 07:03:44Z). Expected Standard = ceil(Smoobu x 1.15):
  - 3-6 Jan **£299 / £291 / £279 / £280** (t-bcom-markup-2511; 29 Dec figures £311 / £304 / £291 / £294 are stale).
  - 3-7 Jan £1,149; 2-23 Jan £5,871.
- **Vrbo: NOT CHECKED** (proxy 403). **Agoda / Direct: NOT CHECKED.** SEG cancellation fee or payout: NOT CHECKED.

### 5. Hidden Airbnb layers (a-airbnb-rules), day 62: ledger carried

- **No new Airbnb booking** (Smoobu `modifiedFrom` 29 Dec: three Booking.com records only). The ledger stays at **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16 post-21 Oct Airbnb bookings below policy.**
- Today's cards (ratio = room after visible discounts / Smoobu) are the same pattern for the fourth day running:
  - **All nights within 28 days: 0.765.** P05 4-7 / 24-27 / 24-28 Jan; P06 4-7 / 9-13 / 21-24 Jan; P12 10-13 / 16-20 Jan; P13 both 4-7 / 25-28 Jan; P20 3-6 / 3-7 / 22-25 / 25-28 Jan.
  - Some cards show a "Last-minute discount" line (from 0.9) and some do not. Both land on 0.765.
  - **Straddling 28 days:** P06 27-30 Jan 0.855.
  - **Lead 29+: 0.900:** P20 15-19 Feb.
  - **Special offer flats:** SEG 0.720. EW19 30 Dec at lead 0: **0.800** (£271.20 on £339; no hidden 0.9 at lead 0).
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules.
  - Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%. Keep the visible weekly and monthly discounts.
  - **Read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns first. Change nothing until they are read.**

### 6. P04 18-20 Jan: min 2 on the gap, against the P04 rule

- After the 21-26 Jan booking and the 22:10Z push, PriceLabs (prices.csv `min_stay`) and Smoobu both show **18, 19 and 20 Jan at min 2**, at £160 / £160 / £164. They were min 3 at £121 / £122 / £125.
- Policy `listing_facts.P04.min_stay_rule`: never open for less than 3 nights.
- The gap is exactly 3 nights, so min 3 still lets it sell whole. Min 2 lets a 2-night sale strand a 1-night orphan.
- Smoobu sends this min stay to the mapped Booking.com Standard plan. Whether Booking.com shows min 2: NOT CHECKED (WAF).
- Setting: PriceLabs 3562176 > Customizations > minimum stay / orphan-gap rule: floor 3 on P04 (or a DSO min 3 on 18-20 Jan). Which rule set min 2: pricelabs section.

### 7. Eagle Wharf long stays (t-ew-longstay-1812)

- No new EW booking. Both stays are unchanged and their payouts are fixed:
  - EW13 4 Jan-8 Feb (35 n): **-£750.24 exact**, arrives in 5 days.
  - EW19 31 Dec-21 Feb (52 n): **-£1,183.20 estimate**, arrives tomorrow.
- No action changes these two stays now. The rule matters only for the next long stay.
- **EW19 30 Dec (tonight) is unsold.** It is open at min 1, Smoobu £339, Airbnb **£271.20** (0.800, 07:00:42Z). If it does not sell today, it is lost (£339 list).
- EW13: every January night is closed in Smoobu. 3 Jan is still blocked (not returned, 07:00:45Z).
- Settings: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules (no last-minute layer on 28+ night stays). PriceLabs 3593000 / 3593001 minimum 150 -> 165.

### 8. P13 Monthly 25% on both listings (t-p13-monthly25-0512), tenth day on 3090701

| Listing | Stay (lead) | Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|---|
| 3064856 (1571600691689064213) | 3-31 Jan (4) | £4,067 | -£1,016.75 (25.0%) | £3,050.25 (0.750) | **-£203.35** |
| 3090701 (1587576514709814818) | 3-31 Jan (4) | £4,344 | -£1,086.00 (25.0%) | £3,258.00 (0.750) | **-£217.20** |
| 3064856 | 4 Jan-1 Feb (5) | £4,107 | -£1,026.75 (25.0%) | £3,080.25 | -£205.35 |
| 3090701 | 4 Jan-1 Feb (5) | £4,357 | -£1,089.25 (25.0%) | £3,267.75 | -£217.85 |

- Sources: p13n_01-03_01-31 at 07:01:09Z and p13n_01-04_02-01 at 07:01:12Z. Airbnb also funds "monthly stay savings" of about £99-£106 on the guest side.
- P13 is one flat, so the cost is about £203-£218 per 28-night stay. **None is on the books.** The per-stay figure fell because the 22:06Z push cut Smoobu about 7%.
- Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 25% -> 20%.
- **Related (t-p13-parent-2712, twin rule in policy):**
  - 16 open nights carry the same Smoobu price on both twins (14-28 Jan and 28 Feb; 17 yesterday).
  - Airbnb shows **identical cards on both listings for 25-28 Jan: £498.84 each (3 x £166.28)** (07:01:17Z), for the second day.
  - Give 3090701 its own DSO rows, slightly apart.

### 9. Discount stacking seen (30 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, all nights within 28 days | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P05, P06, P12, P13 x2, P20) |
| Airbnb synced, straddling 28 days | hidden 0.9 + 15% on nights at lead 28 or less | 0.855 (P06 27-30 Jan) |
| Airbnb synced, lead 29+ | hidden 0.9 (no line) | **0.900** (P20 15-19 Feb) |
| Airbnb P13, 28 n | **Monthly 25% on both**, plus Airbnb-funded savings | 0.750 host side |
| Airbnb SEG short / 21 n | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb SEG 28 n / EW19 lead 0 | Special offer 20% only | 0.800 |
| Airbnb 1455 (unsynced) | own static prices; Last-minute line on some stays | not comparable (includes cleaning) |
| **Booking.com paid, P11 15-18 Jan (new)** | +15% markup, then four 10% layers (which: NOT CHECKED) | **0.756** (0.655 of Standard) |
| **Booking.com paid, P04 21-26 Jan (new)** | +15%, then Monthly plan -20% x occupancy -5% x Mobile 10% x Genius 10% (match within 0.13%) | **0.711** (0.616 of Standard) |
| **Booking.com paid, P12 20 Jan-20 Feb (new)** | +15%, Monthly -20%, documented layers to 0.494 of Standard, plus an unmatched 0.843 | **0.480** (0.416 of Standard) |
| Booking.com paid, P20 22-28 Feb / SEG 29 Dec-2 Jan / P06 13-21 Jan / P11 1-7 Feb (carried) | +15% markup, then stacked promotions | 0.754 / 0.713 / 0.642 / 0.844 |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 07:03:44Z) |

### 10. Parity table

- Expected = Smoobu x (1 + markup) x (1 - channel discount) x the policy stay discount where the channel shows one. Airbnb markup is 0%. Booking.com Standard = ceil(Smoobu x 1.15).
- Displayed = room after visible discounts, before taxes, excluding cleaning, host side. Paid rows are room only.
- Source = the matching row in `data/snapshots/2026-12-30/channel_checks.csv` (URL + timestamp) unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed / paid room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P12** | Booking.com paid | **20 Jan-20 Feb, 31 n (22)** | - | £6,358 (±1%) | £5,861.60 (Std x 0.80) | **£3,051.13** | **-47.9%** | **FLAG** (size; £569 not matched to a documented promotion) | Smoobu `modifiedFrom` 29 Dec 06:57:56Z; PriceLabs get_pms_reservations |
| **P04** | Booking.com paid | 21-26 Jan, 5 n (23) | - | £624 | £720 (Standard) | **£443.81** | **-38.4%** | **FLAG** (Monthly plan on 5 nights) | same |
| P11 | Booking.com paid | 15-18 Jan, 3 n (17) | - | £490 | £565 (Standard) | £370.32 | -34.5% | FLAG (stack size, policy) | same |
| **SEG** | Airbnb | **2-23 Jan, 21 n (3)** | 4 | £5,097 | £5,097 (weekly not shown) | **£3,669.84** | -28.0% | FLAG | se4_01-02_01-23 07:00:22Z |
| **SEG** | Airbnb | 3-24 Jan, 21 n (4) | 4 | £4,994 | £4,994 | £3,595.68 | -28.0% | FLAG (£233.00 below cancelled £3,828.68) | se4_01-03_01-24 07:00:25Z |
| SEG | Airbnb | 2-6 / 3-7 / 3-10 / 9-13 / 17-24 / 24-28 Jan | 4 | £1,123 / £998 / £1,722 / £894 / £1,665 / £883 | same | £808.56 / £718.56 / £1,239.84 / £643.68 / £1,198.80 / £635.76 | -28.0% x6 | FLAG | se4_* 07:00:14Z-07:00:33Z |
| SEG | Airbnb | 5 Jan-2 Feb, 28 n (6) | 4 | £6,672 | £5,337.60 (20%) | £5,337.60 host side | 0.0% | OK | se4_01-05_02-02 07:00:39Z |
| SEG | Airbnb | 2-4 Jan | 4 | min 3 | not for sale | not returned | - | OK (min stay as set) | se4_01-02_01-04 07:00:36Z |
| SEG | Booking.com | 3-7 Jan | 2 | £998 | Standard £1,149 | NOT CHECKED: AWS WAF challenge 07:03:44Z | - | - | - |
| **P04 synced 1657** | Airbnb | 2-5 / 4-7 / 15-18 / 21-26 / 27-30 Jan | 2 | booked / £323 / booked / booked / open | same | **not returned; room page HTTP 410** | - | **FLAG: listing gone (day 3)** | p04x_* 07:01:25Z-07:01:36Z; room page 07:03:43Z |
| **P04 unsynced 1455** | Airbnb | **2-5 / 2-4 / 3-5 Jan** | 2 and 4 | **booked** (£357 / £249 / £231) | not for sale | **£599.41 / £451.77 / £419.64 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 07:01:39Z-07:02:30Z |
| **P04 unsynced 1455** | Airbnb | **15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan** | 2 and 4 | **booked 15-17 Jan** | not for sale | **£543.57 / £542.80 / £402.81 / £404.34 / £539.75 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 07:01:47Z-07:02:43Z |
| **P04 unsynced 1455** | Airbnb | **21-26 / 21-24 / 22-25 / 23-26 / 24-27 Jan** | 2 and 4 | **booked (new Booking.com stay)** | not for sale | **£828.90 / £548.92 / £547.39 / £543.56 / £541.27 incl. cleaning** | n/a | **FLAG: booked nights on sale (new)** | p04t4_* / p04t2_* 07:02:00Z-07:02:57Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 12-15 / 18-21 / 26-29 Jan | 2 and 4 | £323 / £371 / £484 / £437 | not synced | £561.16 / £545.10 / £541.28 / £567.51 incl. cleaning | n/a | FLAG (only live P04 listing) | p04t*_01-04_01-07, 01-12_01-15, 01-18_01-21, 01-26_01-29 |
| P04 unsynced 1455 | Airbnb | 30 Dec-2 Jan / 31 Dec-3 Jan / 1-4 Jan | 2 | booked | not for sale | not returned | - | OK | p04t2_12-30_01-02 etc. 07:03:10Z-07:03:16Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (4) | 4 | £4,067 | £3,253.60 | £3,050.25 host side | **-6.25% (-£203.35)** | FLAG | p13n_01-03_01-31 07:01:09Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (4) | 4 | £4,344 | £3,475.20 | £3,258.00 host side | **-6.25% (-£217.20)** | FLAG | p13n_01-03_01-31 07:01:09Z |
| P13 3064856 / 3090701 | Airbnb | 4-7 Jan (5) | 4 | £382 / £458 | same | £292.22 / £350.36 | -23.5% x2 | FLAG | p13n_01-04_01-07 07:01:14Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (26) | 4 | £456 / £456 | same | £348.84 / £348.84 | -23.5% x2 | FLAG (+ identical twins) | p13n_01-25_01-28 07:01:17Z |
| P20 | Airbnb | 3-6 / 3-7 / 22-25 / 25-28 Jan | 2 | £594 / £800 / £686 / £650 | same | £454.40 / £611.99 / £524.78 / £497.24 | -23.5% x4 | FLAG | p20_* 07:00:56Z-07:01:04Z |
| P20 | Airbnb | 15-19 Feb (47) | 2 | £957 | same | £861.30 | -10.0% | FLAG | p20_02-15_02-19 07:01:06Z |
| P05 | Airbnb | 4-7 Jan (5) / 24-27 Jan (25) | 6 | £862 / £978 | same | £659.42 / £748.17 | -23.5% x2 | FLAG | p05_01-04_01-07 07:01:20Z, p05_01-24_01-27 07:01:23Z |
| P05 | Airbnb | 24-28 Jan (25) | 4 | £1,316 | same | £1,006.74 | -23.5% | FLAG | se4_01-24_01-28 07:00:33Z |
| EW19 | Airbnb | 30-31 Dec (0) | 2 | £339 (min 1) | same | £271.20 | -20.0% | FLAG (tonight, unsold) | ew2_12-30_12-31 07:00:42Z |
| EW13 | Airbnb | 3-4 Jan | 2 | blocked | not for sale | not returned | - | OK (blocked 27 Dec) | ew2_01-03_01-04 07:00:45Z |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations 06:57:57Z |
| P06 | Airbnb | 4-7 / 9-13 / 21-24 / 27-30 Jan | 2 | £607 / £780 / £789 / £714 | (policy block) | £464.35 / £596.69 / £603.58 / £610.74 | -23.5% x3 / -14.5% | numbers only | p06w_* 07:03:19Z-07:03:27Z |
| P06 | Airbnb | 13-16 Jan | 2 | booked | not for sale | not returned | - | OK (closed) | p06w_01-13_01-16 07:03:30Z |
| P12 | Airbnb | 10-13 Jan (11) / 16-20 Jan (17) | 2 | £560 / £761 | same | £428.40 / £582.15 | -23.5% x2 | FLAG | p12_01-10_01-13 07:00:47Z, p12_01-16_01-20 07:00:53Z |
| P12 | Airbnb | 20-23 Jan | 2 | booked (new Booking.com stay) | not for sale | not returned | - | OK (synced, closed) | p12_01-20_01-23 07:00:50Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:03:44Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403, 07:03:44Z) / not live / no URL | - | - | - |

**Realised since yesterday (paid, three Booking.com stays):**
- P12 -£2,810.47 against Std x 0.80.
- P04 -£276.19 against Standard.
- P11 -£194.68 against Standard.
- These are the size of the promotion stack (policy keeps it), not a parity error. The P04 part is the unenforced Monthly-plan minimum (about £144).

The open-card gaps overlap, so do not add them. The largest are:
- SEG 2-23 Jan £1,427.16 (21 n)
- SEG 3-10 Jan £482.16
- P13 monthly about £203-£218 (one flat)
- P05 24-28 Jan £309.26
- P20 3-7 Jan £188.01

### 11. Net to owner per £100 Smoobu base (`channel_economics`)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| **Booking.com paid, new: P11 15-18 Jan / P04 21-26 Jan / P12 20 Jan-20 Feb** | £75.58 / £71.12 / £47.99 | **£64.24 / £60.45 / £40.79** |
| Booking.com paid, P20 22-28 Feb / SEG 29 Dec-2 Jan / P06 13-21 Jan / P11 1-7 Feb (carried) | £75.45 / £71.33 / £64.19 / £84.38 | £64.13 / £60.63 / £52.64 / £71.72 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.765 / 0.720 (today's cards) | £90.00 / £76.50 / £72.00 | £76.05 / £64.64 / £60.84 |
| Airbnb paid, EW long stays (0.680, carried) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- Booking.com net = room x 0.85. The commission also falls on cleaning; that cost is not in this table.
- `channel_economics` is identical to 29 Dec and `warnings` is empty. In the model, Booking.com nets more than Airbnb (£97.75 vs £84.50).
- **In paid data it does not, on all three new stays.** At the same lead (17-23 days), today's Airbnb cards net £64.64.
  - P11 nets £64.24, about the same.
  - P04 nets £60.45, below.
  - **P12 nets £40.79.** The fairest Airbnb comparison is a 28+ night stay at 0.80, which nets £67.60, so P12 is £26.81 per £100 below it.
- **"Direct is the cheapest guest price" fails.** Every Airbnb card (0.720-0.900) and every paid Booking.com stay (0.480-0.844) is at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct: NOT CHECKED.

### 12. Fees and min stay

- **Cleaning reconciles on every card.** P05 £195; P06 £129; P12 £150; P13 / P20 / EW £150. With those fees the ratios land exactly on 0.720 / 0.765 / 0.800 / 0.900.
  - **SEG Airbnb is still £165 (+£15; t-seg-fee-1312, day 18).**
  - Booking.com cleaning on the new stays matches Smoobu: P11 £149, P12 £150, P04 £129.
  - 1455 fee: NOT CHECKED.
- **Displayed min stay matches Smoobu on every date tested.** SEG 2 Jan min 3 (2-4 not offered). EW19 30 Dec min 1 (offered).
  - **Exceptions:** 1455 sells 2-night stays against the P04 minimum of 3. **Smoobu / PriceLabs now hold P04 18-20 Jan at min 2 (§6).**
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED (WAF). The P04 21-26 Jan price fits the Monthly plan, so the 28-night minimum is still not enforced (§1).

### 13. Airbnb bookings made 17-30 Dec vs 3-16 Dec

- Basis: Smoobu, channel Airbnb, by created date. Room = `total_gbp` (`basePrice`). There was no Airbnb cancellation in either window.
- EW comes from Smoobu: price minus £150 cleaning minus the extra-guest fee (EW19 22-30 Dec £240).
- 1455 is excluded because its bookings are not in Smoobu (NOT CHECKED).

| Ref | Last 14 (17-30 Dec): bookings / nights / £ / £ per night | Prior 14 (3-16 Dec) |
|---|---|---|
| P04 | 2 / 6 / £630.35 / £105.06 | 0 |
| **P05** | **2 / 15 / £6,677.91 / £445.19** | 2 / 14 / £3,404.88 / £243.21 |
| P06 (policy block) | 0 | 1 / 8 / £2,085.00 / £260.63 |
| P13 | 0 | 1 / 7 / £773.06 / £110.44 |
| P20 | 1 / 5 / £868.70 / £173.74 | 2 / 15 / £2,115.20 / £141.01 |
| **Portfolio (mapped)** | **5 / 26 / £8,176.96 / £314.50** | **6 / 44 / £8,378.14 / £190.41** |
| Mapped excl. P05 | 3 / 11 / £1,499.05 / £136.28 | 4 / 30 / £4,973.26 / £165.78 |
| SEG | 0 | 0 |
| EW13 + EW19 | 2 / 87 / £10,956.16 / £125.93 | 3 / 18 / £2,806.20 / £155.90 |
| All incl. EW | 7 / 113 / £19,133.12 / £169.32 | 9 / 62 / £11,184.34 / £180.39 |

- **No new Airbnb booking.** The mapped figures are identical to yesterday. The only roll: EW19 7-13 Dec (made 2 Dec) left the prior window.
- **Mapped: count 5 vs 6, nights 26 vs 44 (-40.9%), paid per night +65.2%.** The per-night rise is all mix: two April P05 stays.
- **Excluding P05: -17.8% per night** (£136.28 vs £165.78). All flats including EW: **-6.1% per night** (was -4.6%).
- For contrast, Booking.com took 3 bookings / 39 nights on 29 Dec alone (£3,865.26 room, £99.11 per night).
- Paid vs policy, last 14 days: every Airbnb booking is below policy (unchanged list):
  - P05 18-24 Apr -£878.21
  - P05 29 Apr-8 May -£673.98
  - P20 17-22 Jan -£153.30
  - P04 21-24 Dec -£105.52
  - P04 15-18 Jan -£88.13
  - EW13 -£750.24
  - EW19 -£1,183.20 (est.)
- a-airbnb-rules ledger, day 62: **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16** (carried, no data change).

### Issues ordered by £ impact

1. **Critical: hidden Airbnb layers, day 62 (a-airbnb-rules).** Ledger **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16 below policy** (carried; no new Airbnb booking). Every synced card today is still 0.765 within 28 days and 0.900 beyond.
   - Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%.
   - Read the P05 18-24 Apr and P20 17-22 Jan breakdowns first.
2. **Critical: P04 (t-p04-1657gone-2812 day 3, t-p04-doublebook day 61).** Synced 1657 still returns HTTP 410 (07:03:43Z) and is in none of 42 searches.
   - **Unsynced 1455 (HTTP 200) sells all three booked windows:**
     - 2-3 Jan: £599.41 / £451.77 / £419.64. These are the in-house stay's last nights, so a sale collides on the night of 2 Jan, in 3 days.
     - 15-17 Jan: £543.57 / £542.80 / £402.81 / £404.34 / £539.75.
     - **The new 21-26 Jan Booking.com stay: £828.90 / £548.92 / £547.39 / £543.56 / £541.27** (07:02:00Z-07:02:57Z).
   - Checkout: NOT VERIFIED.
   - Settings: Airbnb 1455876748739910219 > Calendar: **block 2-4, 15-18 and 21-26 Jan today.** Then Airbnb > Listings: why is 1657859794156786222 gone? Relist it and confirm its Smoobu link to 3562176. Then unlist 1455 or map it.
3. **High: P12 20 Jan-20 Feb Booking.com at £98.42 a night = 0.480 of Smoobu / 0.416 of Standard** (-£2,810.47 against Std x 0.80; £569 beyond the documented layers). Policy keeps the promotions, so the action is to read, not to cut.
   - Setting: Booking.com extranet > Reservations > this stay > price breakdown. List the plan and each deal (a-p11-bcom-stack).
   - Handback: the stay commits P12 to 20 Feb (a-p12-handback-0412).
4. **High: SEG January open on Airbnb at 0.720 and now £233.00 under the cancelled stay** (3-24 Jan £3,595.68 vs £3,828.68). The 29 Dec 22:11Z push cut Smoobu 2-23 Jan to £5,097 (-£206), 3.3% under PriceLabs' uncustomized price.
   - Setting: PriceLabs 3588993 > Date-specific overrides 2-30 Jan: revert to the pre-save DSOs (t-seg-cancel-2712 / a-reyhan-2812, "confirm or revert" to Corentin). Keep the 20% Special offer. Add nothing.
   - Booking.com / Vrbo: NOT CHECKED.
5. **High: EW long stays at 0.68 (t-ew-longstay-1812):** -£750.24 exact / -£1,183.20 estimate, fixed. EW19 arrives tomorrow; its 30 Dec orphan is unsold (£339 list, Airbnb £271.20).
   - Settings: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules. PriceLabs 3593000 / 3593001 minimum 150 -> 165.
6. **High: P04 Booking.com 21-26 Jan sold on the Monthly plan** (0.6156 stack; -£276.19 vs Standard, about £144 of it the Monthly -20%) (a-p04-monthly, t-bcom-minstay-1811).
   - Setting: Booking.com extranet > Rates & availability > Monthly rate (68413541) > restrictions. Ask Booking.com why the 28-night minimum does not bind.
7. **High: P13 Monthly 25% on both (t-p13-monthly25-0512), tenth day on 3090701:** -£203.35 / -£217.20 per 3-31 Jan stay (one flat).
   - Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.
   - Twins: identical Airbnb cards again (25-28 Jan £498.84 each), and 16 identical open Smoobu nights (t-p13-parent-2712).
8. **High (policy rule): P04 18-20 Jan at min 2** after the 22:10Z push (was min 3). Setting: PriceLabs 3562176 min-stay / orphan rule floor 3.
9. **Medium: `rate_leak_next_30` compares ex-VAT Booking.com ADR with gross `booked_price`.**
   - P04 -19.6% is really about -14.9%; P11 -23.2% is really about -7.8%. Both moved because of real bookings.
   - P05 (-10.4%) and P20 (-28.6%) moved without one.
   - Setting: `rm/audit.py` `rate_leak`: gross up Booking.com `booked_adr` by 1.2.
10. **Medium: Booking.com nets below Airbnb on all three new stays** (£64.24 / £60.45 / £40.79 vs Airbnb £64.64 at the same lead). Numbers only (policy keeps the promotions).

```json
{"findings":[
{"ref":"Portfolio (a-airbnb-rules)","severity":"critical","finding":"Day 62: no new Airbnb booking (Smoobu modifiedFrom 29 Dec has three Booking.com records only), so the ledger is carried at £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy. Today's synced cards are still 0.765 of Smoobu within 28 days (P05, P06, P12, P13 x2, P20), 0.855 straddling and 0.900 at lead 29+; remove the hidden -10%, last-minute 15% and early-bird 15% in Smoobu Airbnb Default pricing rules after reading the P05 18-24 Apr and P20 17-22 Jan breakdowns","source":"data/snapshots/2026-12-30/channel_checks.csv (airbnb.co.uk searches 2026-12-30T07:00:14Z-07:03:30Z); Smoobu rates 06:57:56Z; Smoobu reservations modifiedFrom 29 Dec"},
{"ref":"P04","severity":"critical","finding":"Synced Airbnb 1657859794156786222 still HTTP 410 (day 3) and in 0 of 42 P04 searches; unsynced 1455876748739910219 (HTTP 200) on sale over all three booked windows, incl. cleaning, 2 and 4 guests: 2-3 Jan (2-5 £599.41, 2-4 £451.77, 3-5 £419.64; the in-house stay's last nights, collision on the night of 2 Jan in 3 days), 15-17 Jan (unchanged since 22 Dec) and NEW the 21-26 Jan Booking.com stay (21-26 £828.90, 21-24 £548.92, 22-25 £547.39, 23-26 £543.56, 24-27 £541.27); still sells 2-night stays vs min 3; checkout not run = NOT VERIFIED; block 2-4, 15-18 and 21-26 Jan on 1455 today","source":"airbnb.co.uk/rooms/1657859794156786222 HTTP 410 2026-12-30T07:03:43Z; /rooms/1455876748739910219 HTTP 200 07:03:43Z; p04t4_*/p04t2_* 07:01:39Z-07:03:16Z; p04x_* 07:01:25Z-07:01:36Z; Smoobu rates and reservations 06:57:56Z"},
{"ref":"P12","severity":"high","finding":"New Booking.com 20 Jan-20 Feb (31 n, made 29 Dec) paid £3,051.13 room = £98.42/night = 0.480 of Smoobu (£6,358, ±1% because of the 07:47Z push) and 0.416 of Standard £7,327; -£2,810.47 vs policy Std x 0.80; the documented P12 stack (Monthly 20%, Last Minute 15%, Mobile 10%, Genius 15%, occupancy 5%) reaches only 0.494, leaving £569 not matched to a documented promotion; commission £480.17 = 15.0% of room + cleaning; net £40.79 per £100 Smoobu vs Airbnb 28+ night £67.60; the stay commits P12 to 20 Feb (handback decision)","source":"Smoobu reservations modifiedFrom 29 Dec (2026-12-30T06:57:56Z); PriceLabs get_pms_reservations booked 29 Dec; Smoobu rates 2026-12-29T06:57:41Z and 2026-12-30T06:57:56Z"},
{"ref":"SEG (3588993)","severity":"high","finding":"All 30 nights 2-31 Jan unsold and open; 29 Dec 22:11Z push cut Smoobu 2-23 Jan £5,303 -> £5,097 (PriceLabs price = Smoobu; user_price £5,282, uncustomized £5,270, so price is 3.3% under uncustomized); Airbnb 0.720 on all short and 21-night stays, 2-23 Jan card £3,669.84; 3-24 Jan card £3,595.68 is now £233.00 below the cancelled stay's £3,828.68 room (was £83.24); 28-night card lands on 20% (no monthly leak); revert Reyhan's -5% to pre-save DSOs (confirm or revert); Booking.com expected Standard 3-6 Jan £299/£291/£279/£280 NOT CHECKED (WAF)","source":"data/snapshots/2026-12-30/raw/prices_3588993.json (refresh 2026-12-29T22:11:06Z); Smoobu rates 2026-12-30T06:57:56Z; se4_* 07:00:14Z-07:00:39Z"},
{"ref":"P04 (Booking.com)","severity":"high","finding":"New 21-26 Jan stay (5 n) paid £443.81 = 0.711 of Smoobu £624 and 0.616 of Standard £720, within 0.13% of the 24 Oct Monthly-plan stack 0.6156: the Monthly plan's 28-night minimum is still not enforced (-£276.19 vs Standard, about £144 from the Monthly -20%); commission 15.0% of room + cleaning","source":"Smoobu reservations modifiedFrom 29 Dec 2026-12-30T06:57:56Z; Smoobu rates 2026-12-29T06:57:41Z; PriceLabs get_pms_reservations"},
{"ref":"P04 (min stay)","severity":"high","finding":"After the 21-26 Jan booking and the 29 Dec 22:10Z push, PriceLabs and Smoobu hold the 3-night gap 18-20 Jan at min 2 (was 3) at £160/£160/£164 (was £121-£125), against policy P04 'never open for less than 3 nights'; floor 3 in PriceLabs 3562176","source":"Smoobu rates 2026-12-29T06:57:41Z vs 2026-12-30T06:57:56Z; data/snapshots/2026-12-30/prices.csv min_stay"},
{"ref":"EW13 / EW19 (unmapped)","severity":"high","finding":"Long stays fixed at 0.68: EW13 -£750.24 exact (arrives in 5 days), EW19 -£1,183.20 est. (arrives tomorrow); EW19 30 Dec orphan still unsold, open min 1, Smoobu £339, Airbnb £271.20 (0.800 at lead 0)","source":"Smoobu reservations and rates 2026-12-30T06:57:56Z; ew2_12-30_12-31 07:00:42Z"},
{"ref":"P13","severity":"high","finding":"Airbnb Monthly 25% on both listings (tenth day on 3090701): 3-31 Jan -£203.35 (3064856) / -£217.20 (3090701) vs policy 20% (Smoobu fell about 7% in the 22:06Z push); twins show identical Airbnb cards 25-28 Jan (£498.84 each) for the second day and 16 open nights carry identical Smoobu prices","source":"p13n_01-03_01-31 2026-12-30T07:01:09Z, p13n_01-04_02-01 07:01:12Z, p13n_01-25_01-28 07:01:17Z; Smoobu rates 06:57:56Z"},
{"ref":"P11","severity":"medium","finding":"New Booking.com 15-18 Jan paid £370.32 = 0.756 of Smoobu £490 / 0.655 of Standard £565 (four 10% layers = 0.656); commission 15.0% of room + £149 cleaning, so the 18% Camden Visibility Booster recorded for Jan-Feb does not show on this stay (whether it is on: NOT CHECKED)","source":"Smoobu reservations modifiedFrom 29 Dec 2026-12-30T06:57:56Z; PriceLabs get_pms_reservations"},
{"ref":"Portfolio (rate_leak_next_30)","severity":"medium","finding":"PriceLabs booked_adr / rental_revenue on Booking.com stays is room / 1.2 (ex VAT; 0.8333 on all 9 Booking.com stays, 1.000 on all 10 Airbnb), so rate_leak overstates Booking.com leaks: P04 -9.7% -> -19.6% (about -14.9% incl. VAT) and P11 -19.7% -> -23.2% (about -7.8%) moved on real bookings; P05 -10.4% and P20 -28.6% moved without one (booked_price cuts -£115 / -£15); P12 not in the pack","source":"reports/2026-12-29 and 2026-12-30 kpi_pack.json; data/snapshots/2026-12-29 and 2026-12-30 prices.csv; reservations.csv; PriceLabs get_pms_reservations"},
{"ref":"Portfolio (channel_economics)","severity":"medium","finding":"Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty); in paid data the three new Booking.com stays net £64.24 (P11) / £60.45 (P04) / £40.79 (P12) per £100 Smoobu vs £64.64 on Airbnb cards at the same lead; Direct is not the cheapest; Vrbo +8% / Direct -10% are unconfirmed defaults","source":"reports/2026-12-30/kpi_pack.json; rm/config.py CHANNELS; Smoobu reservations"}
],
"gaps":["Booking.com displayed prices, plan minimums and promotion stacks: NOT CHECKED (AWS WAF HTTP 202, 2026-12-30T07:03:44Z)","Vrbo: NOT CHECKED (proxy 403, 07:03:44Z); Agoda not live; Direct no URL; same-date ordering untested","Vrbo +8% / Direct -10% unconfirmed defaults","P12 Smoobu rate at booking time (07:47Z push in between): NOT CHECKED, ±1%","Which Booking.com plans and deals stacked on the three new stays: NOT CHECKED (extranet)","Whether the Camden 18% Visibility Booster is on for January: NOT CHECKED","Why 1657859794156786222 returns 410: NOT CHECKED","1455 checkout, cleaning fee and bookings: NOT VERIFIED / not in Smoobu","Which PriceLabs rule set P04 18-20 Jan to min 2: NOT CHECKED (pricelabs section)","Airbnb breakdowns of P05 18-24 Apr and P20 17-22 Jan: NOT CHECKED","SEG 3-24 Jan cancellation fee or payout: NOT CHECKED","EW19 long-stay leak is an estimate"]}
```

Data gaps:
- Booking.com displayed prices, plan minimums and promotion stacks (SEG January, P04 18-20 Jan min 2, the three new stays): NOT CHECKED (AWS WAF challenge, HTTP 202, 07:03:44Z).
- Vrbo: NOT CHECKED (proxy 403, 07:03:44Z). Agoda: not live. Direct: no URL. So the same-date ordering (direct cheapest) cannot be tested.
- Vrbo +8% and Direct -10% markups are config defaults that Corentin has not confirmed.
- P12: the Smoobu rate in force at the 17:29Z booking (after the 07:47Z push) is NOT CHECKED; the ratio is good to ±1%.
- Which Booking.com plans and deals stacked on P11 15-18 Jan, P12 20 Jan-20 Feb (the unmatched 0.843) and P04 21-26 Jan: NOT CHECKED (extranet).
- Whether the Camden Visibility Booster (18%, Jan-Feb per policy) is still on: NOT CHECKED. The 15-18 Jan stay shows 15.0%.
- Why Airbnb 1657859794156786222 returns 410 (unlisted, snoozed or removed, and by whom): NOT CHECKED.
- 1455: checkout and cleaning fee NOT VERIFIED (not run). Its bookings are not in Smoobu.
- Which PriceLabs rule set P04 18-20 Jan to min 2: left to the pricelabs section.
- Airbnb price breakdowns of P05 18-24 Apr and P20 17-22 Jan: NOT CHECKED.
- SEG 3-24 Jan cancellation fee or payout: NOT CHECKED.
- EW19 long-stay leak is an estimate (no PriceLabs price at booking).
