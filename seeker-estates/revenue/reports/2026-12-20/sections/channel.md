## Channel parity

Run date D = 2026-12-20 (Sunday, GMT). I read `data/policy.json` first. I do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block), P14 (special setup) and P12 (handback, last night 13 Dec) are numbers only.

**Sources (all read-only)**
- **Smoobu GET** (amounts, dates, types and field *names* only; no guest fields, no reservation ids):
  - `/api/rates`, 18 apartments, 20 Dec-21 Feb, **2026-12-20T06:57:25Z**;
  - `/api/reservations` `modifiedFrom` 19 Dec, **06:57:26Z**: 2 records;
  - all reservations Sep 2026-Jun 2027 (334), **06:57:26Z**.
- **PriceLabs**: one call, `get_user_logs` (listing, 19-20 Dec): **14 entries, all Reyhan's, 19 Dec 21:05:31Z-21:09:18Z, from two different IP addresses on one login**. Plus the 19 and 20 Dec snapshot `prices.csv`.
- **Live Airbnb**: public airbnb.co.uk map searches (curl), **06:58:32Z-07:02:36Z**, 41 searches. One JSON per search, with URL, dates, search guests and timestamp. "Room" = first price line minus cleaning (and minus any extra-guest fee), after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-20/channel_checks.csv` with **37 Airbnb rows** (under `flock .channel_checks.csv.lock`). Date = check-in; nightly = room after visible discounts / nights; source = URL + timestamp + stay + search guests + card lines + Smoobu stay total. The 1455 row includes cleaning (its fee is NOT CHECKED). All other rows exclude it.
- **Booking.com live: NOT CHECKED.** One plain search at **07:01:01Z** returned an **AWS WAF challenge** (HTTP 202). I did not retry or try another route.
- **Vrbo: NOT CHECKED.** The session proxy refused www.vrbo.com (403) at 07:01:10Z. **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel20/` (`air/*.json`, `smoobu_*.json`, `calc_rows.json`, `run1.txt`, `run2.txt`, `bk/search.html`). Scripts: `/tmp/claude-0/s/091863761857/scratchpad/channel20s/`.)

**What changed since 19 Dec**
- **t-p20-cxltext-1912 is explained: the text is Smoobu's standard Airbnb label, not a cancellation** (§1).
- **Scott Ellis 19-21 Dec did not sell on any channel** (t-seg-bcom-1812). 19 Dec passed unsold. **20 Dec is now a one-night orphan at min 2, so it cannot sell** (§2).
- **The 19 Dec 21:05-21:09Z push wave was Reyhan's manual batch**: 9 saves + 5 Vrbo copies on P12, P11, P20, P04, SEG, EW13 and EW19. It was not a scheduled sync (§3).
- **No new booking, cancellation or amount change** on any flat, mapped or unmapped. The only two modified records changed guest-detail fields only. So the ledger, the Booking.com counts and the Airbnb 14-day monitoring are unchanged.
- **Airbnb layers unchanged**: 0.765 at lead 1-28; 0.85 at lead 0 (0.80 on the Special-offer flats); 0.90 at lead 29-57; cut-off still lead 57 / 58 (§4).
- **PriceLabs `booked_price` moved again overnight on 195 of 215 booked nights** (11 listings). It follows today's price and is not a booking-time price (§9).
- **New low below the EW floor**: EW13 3-4 Jan card £108.72 (Smoobu fell £208 -> £151 under the 0.72 layer).

### 1. P20 27 Dec-3 Jan "cancellation payout" text (t-p20-cxltext-1912): standard Airbnb label, not a cancellation

- **Every Airbnb record in Smoobu carries the same two lines**: 141 of 141 (115 "modification of booking", 2 "reservation", 24 "cancellation"). That includes 110 completed stays.
- On every one of them, **"Cancellation Host Fee" = 15.5% of the price** (the Airbnb commission). **"Cancellation Payout" = price minus that fee.** On P20 27 Dec-3 Jan: £302.84 / £1,953.78 = 0.1550, and £302.84 + £1,650.94 = £1,953.78.
- The record type is **"modification of booking"**, the same as the 115 live stays. Real Airbnb cancellations arrive as type "cancellation".
- Today the same text appears on two stays that are certainly live: P20 19-26 Dec (in progress) and Scott Ellis 21-26 Dec. Both records were modified on 19 Dec (18:37:50 and 21:11:43). Only guest-detail fields changed; price, dates and type did not.
- What the 18 Dec 15:03 change on the 27 Dec record touched cannot be seen (no earlier pull of that record). Most likely it was the same kind of guest-detail edit (inference).
- Airbnb does not offer P20 27-30 Dec or 28 Dec-2 Jan (06:59:35Z / 06:59:38Z). That is consistent with booked, but not independent proof: Smoobu drives the Airbnb calendar.
- **Proposed: close t-p20-cxltext-1912 as a false alarm.** The 7 n / £1,803.78 room is not at risk on this evidence. A one-click check in the Airbnb host app (Reservations > Upcoming) is optional and NOT CHECKED. This also removes the "cancellation payout" angle from t-airbnb-flex15-1611 (its extra 15% question stays).

### 2. Scott Ellis Booking.com follow-up (t-seg-bcom-1812): 19-21 Dec unsold; 20 Dec orphan at min 2

**Checked from here:**
- No reservation on any channel covers 19 or 20 Dec. The last Scott Ellis record created is 10 Dec. **The 19-21 Dec stay did not sell.**
- **Smoobu 06:57:25Z: 20 Dec £283 (was £367), open, min 2. 21-28 Dec booked.**
  - So 20 Dec can only sell as 1 night, and min 2 blocks it. Airbnb does not offer 20-21 or 20-22 Dec (se4_12-20_12-21 06:58:32Z, se4_12-20_12-22 06:58:35Z).
  - Reyhan saved 19-20 Dec **-8% min 2** at 19 Dec 21:08:20Z, after the 19 Dec arrival had effectively passed. Yesterday's advice was the opposite: revert the cut, and set 20 Dec min 1 if 19 Dec was still open at 23:00.
- **Fix, today only:** set 20 Dec min 1 in PriceLabs (Scott Ellis, DSO 20 Dec, min stay 1, price 0%). At stake: up to £283 Smoobu, or a £226.40 Airbnb room at the 0.80 lead-0 layer (estimate, same-day sale).
- **Booking.com: NOT CHECKED** (WAF, 07:01:01Z). Why the room dropped from the property page on 18 Dec is still unknown. The specific 19-21 Dec stay is now moot.
- Booking.com works on other dates for this flat: the 3-24 Jan booking (made 10 Dec) is confirmed.

**For Corentin (carried, now for NYE):**
1. Property page, 29 Dec-2 Jan, 2 adults. Smoobu: open, min 4, £694 / £653 / £746 / £554. **Expected Standard £799 / £751 / £858 / £638 = £3,046 before promotions** (ceil x 1.15).
2. If it is missing, go to Rates & Availability > Calendar > Room 1770470801 and expand every rate plan on 29 Dec-1 Jan (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD).
3. Then Smoobu "resend availability", then Partner Support.

### 3. Reyhan's 19 Dec 21:05-21:09Z batch: channel effects (confirm or revert)

14 log entries (9 saves + 5 Vrbo copies), two different IP addresses on one login.

| Saved (UTC) | Flat | Dates | DSO | Smoobu now | Effect on the channel | Against |
|---|---|---|---|---|---|---|
| 21:05:31 | **P12** (+Vrbo) | 20-22 Dec | **-10% min 3** (was -8% min 2) | 228 / 233 / 228 | Airbnb 20-23 Dec room £585.65 (0.85, lead 0) | handback (a-p12-handback-0412); **fourth post-handback override** |
| 21:06:00 / 21:06:05 | **P12** (+Vrbo) | 10-14 Jan, 17-21 Jan | -3% min 2 | - | Airbnb 10-13 Jan room £432.99 (0.765) | handback |
| 21:06:30 | **P11** (+Vrbo) | 23-25 Dec | **+5% min 2** (was -4%) | 240 / 240 / 249 (was 226 / 224 / 229) | Booking.com Standard £276 / £276 / £287 expected; display NOT CHECKED | a-reyhan-1812 asked for -1%; Reyhan went to +5% (the right direction). Confirm. |
| 21:07:18 | **P20** | 3-7 Jan | **-5% min 2** (was -3%) | 3-6 Jan £690 (was £711) | Airbnb 3-6 Jan £527.84; 3-7 Jan £698.43 (0.765) | a-p20-dec-0212 proposed 0% |
| 21:07:39 | **P04** | 20-21 Dec | -10% min 3 | 153 / 153 | Airbnb 20-23 Dec £393.55 (0.85, lead 0). Min 3 now matches policy. | a-p04-dec-0912 proposed +2% |
| 21:07:57 | **P04** | **4-31 Jan** | **-10% min 3** | 4-7 Jan £349 (was £371) | Airbnb 1657 4-7 Jan room £266.98 = **£89/n** | a-p04-dec-0912 proposed +5% in January |
| 21:08:20 | **SEG** | 19-20 Dec | -8% min 2 | 20 Dec £283 | orphan night unsellable (§2) | t-seg-bcom-1812 (revert, 20 Dec min 1) |
| 21:08:48 | **EW13** | 20-23 Dec | **-5% min 2** (was -2%) | 185 / 180 / 180 | Airbnb £146.00/n (20-22), £145.33/n (20-23), **below the £150 floor** | a-eaglewharf-0212 (to 0%) |
| 21:09:18 | **EW19** | 19-21 Dec | **-8% min 2** (was -5%) | 213 / 208 | Airbnb 20-22 Dec £168.40/n (0.80, lead 0) | a-eaglewharf-0212 (to 0%) |

This explains the 19 Dec ~21:06-21:09Z pushes on 8 listings in the brief: they were manual edits, not a scheduled sync.

### 4. Hidden Airbnb layers (a-airbnb-rules), day 52: no new booking; ledger unchanged

- **Ledger unchanged: £5,887.34 confirmed / £8,486.20 including estimates** (strict rule £5,753.80 / £8,486.20). No Airbnb booking on any flat since 17 Dec 17:20 (3 days).
- **Today's 37 cards give the same pattern:**
  - **Lead 1-28: 0.765** on P04 1657, P05, P06, P12, P13 (both), P20.
  - **Lead 0: 0.85** (P04 1657 20-23 Dec, no line; P12 20-23 Dec with a "Last-minute discount" line; P12 20-27 Dec Weekly 15% only).
  - Lead 29-57: 0.90 (P12 15-18 Feb, lead 57).
  - **Lead 58: 1.00 with a visible Early booking -£35.55 (5.4%)** (P12 16-19 Feb). So the cut-off is still lead 57 / 58.
- Whether the "Last-minute discount" line is shown varies by listing and date: P12 10-13 Jan and P13 3-6 Jan now show it; P20 3-6 Jan does not. The ratio is 0.765 either way.
- **28-night stays on a synced flat do not get the extra 15%.** P13 3090701 3-31 Jan at lead 14 is Monthly 20% only (host side 0.800). So the EW 0.68 (§5) is an EW-specific layer, not the generic last-minute rule (inference).
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules (remove the hidden -10% and the 15% last-minute within 28 days; keep visible discounts). Read first: 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701.

### 5. Eagle Wharf long stays at 0.68 (t-ew-longstay-1812) and the EW floor

- **No new long stay.** EW13 4 Jan-8 Feb (35 n, £4,251.36, £121.47/n) and EW19 31 Dec-21 Feb (52 n, £6,704.80, £128.94/n) are unchanged in Smoobu (base price, cleaning £150 each, commission £682.21 / £1,062.50).
- The leak vs policy is unchanged: **-£750.24 (EW13, exact against the 18 Dec reference) and -£1,183.20 (EW19, estimate)**. It cannot be tightened, because PriceLabs `booked_price` moved again overnight (EW13 34 of 38 booked nights, EW19 49 of 55).
- **0.68 = 0.80 x 0.85.** Today's synced P13 28-night card shows no 15% layer on 28+ nights (§4). So the extra 15% on EW comes from an EW-only setting:
  - either the EW Special offer combined with a 15% monthly;
  - or a 15% EW last-minute rule that also applies to 28+ nights.
  - Estimate: Airbnb's breakdown of the two stays was not seen.
- A live EW 28-night card was NOT CHECKED: EW13 9 Feb-9 Mar and EW19 22 Feb-22 Mar were not returned (18 results, capped; 07:02:28Z / 07:02:31Z).
- **Open EW cards vs the £150 floor** (PriceLabs min, both flats):
  - **EW13 3-4 Jan (1 n, min 1) £108.72**: Smoobu fell £208 -> £151, x 0.72. **£41.28 under the floor.**
  - **EW13 20-22 Dec £146.00/n and 20-23 Dec £145.33/n** (lead 0, Special offer 20% only; Reyhan -5%).
  - EW13 24-27 Dec £153.60/n; EW19 30-31 Dec (min 1) £254.88; EW19 20-22 Dec £168.40/n.
- Setting:
  - Airbnb 1830618525454456201 / 1831296715867275872 > Pricing > Discounts: end the Special offer 20%; check the Monthly %.
  - Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ night stays.
  - Raising the floor in PriceLabs does not help: the Airbnb layers apply after the floor.

### 6. Scott Ellis Airbnb: Special offer 20% still on every card (day 29)

Search guests 4, 06:58:38Z-06:58:49Z. Every card is hidden 0.9 x Special offer 20% = **0.720**. Cleaning £165 (+£15 per stay, t-seg-fee-1312, day 8).

| Stay | Smoobu 20 Dec (19 Dec) | Room after | Gap vs Smoobu |
|---|---|---|---|
| **29 Dec-2 Jan** | £2,647 (£2,565) | **£1,905.84** | **-£741.16** |
| **29 Dec-3 Jan** | £3,190 (£3,084) | **£2,296.80** | **-£893.20** |
| **30 Dec-3 Jan** | £2,496 (£2,416) | **£1,797.12** | **-£698.88** |
| **31 Dec-3 Jan** | £1,843 (£1,772) | **£1,326.96** | **-£516.04** |
| 1-3 Jan | £1,097 (£1,040) | £789.84 | -£307.16 |

- NYE Smoobu rose overnight (31 Dec £732 -> £746). The guest still pays **£442/n room** for 31 Dec-3 Jan.
- No Scott Ellis Airbnb booking for **21 days** (last 29 Nov).
- Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer. Corentin: **confirm or revert**. That is Corentin's separate call (t-scott-ellis-2011); do not stack it with the NYE DSO.

### 7. Other open cards (Airbnb)

**P12** (post-handback, numbers only; 1414703602412646285, search guests 2):
- 20-23 Dec (lead 0) £585.65; 20-27 Dec (7 n) £1,490.05 (= Weekly 15%, 0.85); 24-27 Dec £632.65 (0.765); 10-13 Jan £432.99 (0.765).
- Smoobu: 54 open nights, open-night total -£149 overnight.

**P13:**
- **Monthly 25% on 3064856 (t-p13-monthly25-0512): still live.** 3-31 Jan, 06:59:44Z: **-£1,209.75 = 25.0% of £4,839**, which is **-£241.95 vs policy 20%**. 3090701: -£961.20 = 20.0% of £4,806.
  - Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- **The twins differ again on 3-6 / 3-10 Jan** (Smoobu 3 Jan £197 vs £228): cards £423.04 vs £470.47 (3-6 Jan), £923.34 vs £970.77 (3-10 Jan). The identical-twin point is cleared for these dates.

**P05** (search guests 6):
- 21-22 Dec (1 n, min 1): Smoobu £2,070, room £1,583.55.
- 29-30 Dec (1 n, min 1): Smoobu £2,390 (was £2,575), room £1,828.35.
- 4-7 Jan: £948.59 (0.765). 4-11 Jan (7 n): £2,259.03 (0.765; -10% vs Weekly policy).

**P20** (1791529331262420081):
- 26-27 Dec (1 n, min 1): room £393.21 (0.765 of £514).
- **6 search guests: £583.21 = £393.21 + £150 cleaning + £40 extra guest** (06:59:41Z). Policy max is 4 (t-p20-guests-1911, day 32).
- 3-6 Jan £527.84 and 3-7 Jan £698.43 (0.765, no line).

**P04:**
- 1657: 20-23 Dec £393.55 (0.85, lead 0); **22-24 Dec (2 n) £242.50 still offered** (22-23 Dec min 2 in Smoobu vs policy min 3; from Reyhan 17 Dec); 4-7 Jan £266.98 (0.765).
- **Unsynced 1455 still sells booked 2-5 Jan at £599.41 incl. cleaning** (07:00:09Z), identical to 18-19 Dec (t-p04-doublebook, day 51).

**P06** (policy block, numbers only): 24-27 Dec room £873.62 = 0.765 of £1,142 (Smoobu fell from £1,206).

### 8. Discount stacking seen (20 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 1-28 | hidden 0.9 + Last-minute 15% (line shown on some cards) | **0.765** (P04 1657, P05, P06, P12, P13 x2, P20) |
| Airbnb, lead 0 | Last-minute 15% or Weekly 15%, no hidden 0.9 | 0.850 (P04 1657, P12) |
| Airbnb, lead 29-57 | hidden 0.9 | 0.900 (P12) |
| Airbnb, lead 58+ | Early booking 5.4% (visible) | 0.946 (P12) |
| Airbnb, 7 n, lead 1-28 | hidden 0.9 + Weekly 15% | 0.765 (P05, P13 x2) |
| Airbnb P13 3064856 / 3090701, 28 n | Monthly 25% / 20% (no hidden 0.9, no last-minute) + Airbnb-funded monthly savings | 0.750 / 0.800 host side |
| Airbnb Scott Ellis, EW13, EW19 | hidden 0.9 + Special offer 20% | **0.720** (0.800 at lead 0) |
| Airbnb paid, EW long stays | 20% + a 15% EW-only layer (estimate) | **0.680** (18 Dec reference) |
| Booking.com paid, Scott Ellis 3-24 Jan (carried) | Standard x Weekly x promotions about 31% (estimate) | 0.674 |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED live (WAF) |

### 9. Parity table

- Expected = Smoobu x policy (Airbnb 0%; weekly 15% at 7+ n; monthly 20% at 28+ n; Booking.com Standard = ceil x 1.15).
- Displayed = room after visible discounts, before taxes, excluding cleaning (and the P20 £40 extra-guest fee).
- Source = the matching row in `data/snapshots/2026-12-20/channel_checks.csv` (URL + timestamp).

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Scott Ellis** | Airbnb | **29 Dec-2 Jan / 29 Dec-3 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan** / 1-3 Jan (9-12) | 4 | £2,647 / £3,190 / £2,496 / £1,843 / £1,097 | same | **£1,905.84 / £2,296.80 / £1,797.12 / £1,326.96** / £789.84 | -28.0% x5 | FLAG | se4_12-29_01-02 06:58:38Z ... se4_01-01_01-03 06:58:49Z |
| Scott Ellis | Airbnb | 20-21 / 20-22 Dec (0) | 4 | £283 (20 Dec, min 2; 21 Dec booked) | £283 (1 n) | not offered (min 2 orphan) | - | FLAG (unsellable) | se4_12-20_12-21 06:58:32Z, se4_12-20_12-22 06:58:35Z |
| **Scott Ellis** | **Booking.com** | 20 Dec / 29 Dec-2 Jan | 2 | £283 / £2,647 | Standard £326 / £3,046 | **NOT CHECKED: AWS WAF challenge 07:01:01Z** | - | - | Smoobu rates 06:57:25Z |
| **EW13 / EW19 paid** | Airbnb | 4 Jan-8 Feb (35 n) / 31 Dec-21 Feb (52 n) | - | PriceLabs £6,252 / ~£9,860 (18 Dec ref.) | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations 06:57:26Z; 18 Dec prices_3593000/1.json |
| **EW13** | Airbnb | **3-4 Jan (14), 1 n** | 2 | £151 | £151 | **£108.72** (< £150 floor) | -28.0% | FLAG | ew2_01-03_01-04 06:59:04Z |
| EW13 | Airbnb | **20-22 Dec / 20-23 Dec (0)** / 24-27 Dec (4) | 2 | £365 / £545 / £640 | same | **£292.00 / £436.00** (£146.00 / £145.33 per n, < floor) / £460.80 | -20.0% / -20.0% / -28.0% | FLAG | ew2_12-20_12-22 06:58:52Z, ew2_12-20_12-23 06:58:55Z, ew2_12-24_12-27 06:58:57Z |
| EW19 | Airbnb | 20-22 Dec (0) / 30-31 Dec (10), 1 n | 2 | £421 / £354 | same | £336.80 / £254.88 | -20.0% / -28.0% | FLAG | ew2t_12-20_12-22 07:02:36Z, ew2_12-30_12-31 06:59:01Z |
| **P12** | Airbnb | 20-23 Dec (0) / 20-27 Dec (0, 7 n) / 24-27 Dec (4) / 10-13 Jan (21) | 2 | £689 / £1,753 / £827 / £566 | not for sale (post-handback); policy: 689 / 1,490.05 / 827 / 566 | £585.65 / £1,490.05 / £632.65 / £432.99 | -15.0% / 0.0% / -23.5% / -23.5% | FLAG (+ post-handback) | p12_12-20_12-23 06:59:07Z ... p12_01-10_01-13 06:59:15Z |
| P12 | Airbnb | 15-18 Feb (57) / 16-19 Feb (58) | 2 | £635 / £663 | same | £571.50 / £627.45 | -10.0% / -5.4% (Early booking, visible) | FLAG / OK (visible) | p12_02-15_02-18 06:59:21Z, p12_02-16_02-19 06:59:24Z |
| **P20** | Airbnb | 26-27 Dec (6) / 3-6 Jan (14) / 3-7 Jan (14) | 2 | £514 / £690 / £913 | same | £393.21 / £527.84 / £698.43 | -23.5% x3 | FLAG | p20_12-26_12-27 06:59:27Z, p20_01-03_01-06 06:59:29Z, p20_01-03_01-07 06:59:32Z |
| P20 | Airbnb | 26-27 Dec | **6** | £514 | not for sale (max 4) | £393.21 + £40 extra guest | - | FLAG (guests) | p20g6_12-26_12-27 06:59:41Z |
| P20 | Airbnb | 27-30 Dec / 28 Dec-2 Jan | 2 | booked | not for sale | not offered | - | OK (booked) | p20_12-27_12-30 06:59:35Z, p20_12-28_01-02 06:59:38Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n (14)** | 4 | £4,839 | £3,871.20 | £3,629.25 host side (£3,512.09 guest) | **-6.25% (-£241.95)** | **FLAG** | p13n_01-03_01-31 06:59:44Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,806 | £3,844.80 | £3,844.80 host side | 0.0% | OK | p13n_01-03_01-31 06:59:44Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan / 3-10 Jan (7 n) | 4 | £553 / £615; £1,207 / £1,269 | same; x0.85 for 7 n | £423.04 / £470.47; £923.34 / £970.77 | -23.5% / -10.0% vs Weekly | FLAG | p13n_01-03_01-06 06:59:46Z, p13n_01-03_01-10 06:59:49Z |
| P05 | Airbnb | **21-22 Dec (1)** / **29-30 Dec (9)** / 4-7 Jan (15) | 6 | £2,070 / £2,390 / £1,240 | same | £1,583.55 / £1,828.35 / £948.59 | -23.5% x3 | FLAG | p05_12-21_12-22 06:59:52Z, p05_12-29_12-30 06:59:55Z, p05_01-04_01-07 06:59:58Z |
| P05 | Airbnb | 4-11 Jan, 7 n | 6 | £2,953 | £2,510.05 | £2,259.03 | -10.0% | FLAG | p05_01-04_01-11 07:00:00Z |
| P04 1657 | Airbnb | 20-23 Dec (0) / **22-24 Dec (2), 2 n** / 4-7 Jan (15) | 2 | £463 / £317 / £349 | same; 22-24 not for sale under min-3 policy | £393.55 / **£242.50** / £266.98 | -15.0% / -23.5% / -23.5% | FLAG (+ min 2) | p04w_12-20_12-23 07:00:03Z, p04w_12-22_12-24 07:00:06Z, p04w_01-04_01-07 07:00:12Z |
| **P04 unsynced 1455** | Airbnb | **2-5 Jan** | 2 | **2-3 Jan booked** | not for sale | **£599.41 incl. cleaning** | n/a | **FLAG (double-booking)** | p04w_01-02_01-05 07:00:09Z |
| P06 | Airbnb | 24-27 Dec (4) | 2 | £1,142 | (policy block) | £873.62 | -23.5% | numbers only | p06w_12-24_12-27 07:00:15Z |
| P11 | Booking.com | 23-25 Dec | - | £240 / £240 / £249 | Standard £276 / £276 / £287 | NOT CHECKED: AWS WAF challenge | - | - | Smoobu rates 06:57:25Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:01:01Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403) / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. Largest vs Smoobu (open cards):

| Item | Gap |
|---|---|
| Scott Ellis 29 Dec-3 Jan | **£893.20** |
| Scott Ellis 29 Dec-2 Jan | **£741.16** |
| Scott Ellis 30 Dec-3 Jan | £698.88 |
| P05 29-30 Dec (1 n) | £561.65 |
| Scott Ellis 31 Dec-3 Jan | £516.04 |
| P05 21-22 Dec (1 n) | £486.45 |
| Scott Ellis 1-3 Jan | £307.16 |
| P05 4-7 Jan | £291.41 |
| P05 4-11 Jan (vs Weekly policy) | £251.02 |
| P13 3064856 monthly excess (vs policy) | £241.95 |

Realised (booked) leaks: none new today. Carried: EW19 -£1,183.20 (estimate) and EW13 -£750.24 vs policy.

### 10. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.850 / 0.800 / 0.765 / 0.720 | £90.00 / £85.00 / £80.00 / £76.50 / £72.00 | £76.05 / £71.83 / £67.60 / £64.64 / £60.84 |
| Airbnb EW long stays (paid, 0.680) | £68.00 | £57.46 |
| Booking.com Scott Ellis 3-24 Jan (paid, carried) | £67.42 | £57.31 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` is identical to 19 Dec, and `warnings` is empty. Model order on net: Vrbo > Booking.com > Direct > Airbnb.
- **Booking.com nets more than Airbnb** in the model (£97.75 vs £84.50) and in every observed Airbnb case.
- **"Direct is the cheapest guest price" fails against Airbnb**: every Airbnb card today (0.72-0.85) is at or below the Direct model (0.90). Same-date ordering against Booking.com / Vrbo / Direct is NOT CHECKED (WAF / proxy / no URL).

**`rate_leak_next_30`** (pack; expected = today's PriceLabs `booked_price`, a moving reference: 195 of 215 booked nights changed overnight):

| Flat | Pack 19 Dec | Pack 20 Dec | After 15/20% stay discounts (19 -> 20 Dec) | Notes |
|---|---|---|---|---|
| P04 | -27.2% (9 n) | **-30.0%** (9 n) | -17.5% -> -20.5% | all Airbnb; same 9 nights, reference +£64 |
| P05 | -13.7% (16 n) | -13.7% (16 n) | -4.4% -> -3.4% | all Airbnb |
| P06 | -50.9% (11 n) | -50.6% (10 n) | -42.2% -> -41.9% | policy block, numbers only |
| P11 | -26.0% (10 n) | **-22.4%** (9 n) | -16.3% -> -11.3% | all Booking.com (promotions, policy); reference -£198 |
| P12 | null | null | null | handback-aware |
| P13 | -46.6% (4 n) | -47.0% (4 n) | -47.0% | 3064856 Booking.com only (promotions, policy); **pack still omits 3090701** |
| P20 | -34.4% (19 n) | **-36.7%** (18 n) | -22.9% -> -25.5% | all Airbnb; reference +£165 |
| Top level | null | null | - | - |

No booking changed, so every move is the window rolling or the reference moving. Do not read them as new leaks.

### 11. Fees and min stay

**Fees:** today's cards reconcile with these cleaning fees:
- P04 1657: £129 (2 n) / £142 (3 n);
- P05 £195; P06 £129; P12 £150 (3+ n);
- EW13 / EW19 / P13 / P20 £150.
- **Scott Ellis £165 per stay (+£15 vs its £150 Smoobu / Booking.com cleaning; day 8).**
- P20 adds £40 at 6 search guests.
- 1455 fees and all Booking.com fees: NOT CHECKED.

**Min stay (Smoobu vs cards):**
- **Scott Ellis 20 Dec min 2 next to booked 21 Dec: unsellable** (§2).
- **P04: 20-21 Dec now min 3** (Reyhan 19 Dec, matches policy). **22-23 Dec still min 2**, and Airbnb sells 22-24 Dec (2 n, £242.50). Policy min 3: confirm or revert.
- P12 20-22 Dec min 2 -> 3 (Reyhan 19 Dec); post-handback.
- EW13 3 Jan min 1 (£108.72) and EW19 30 Dec min 1 (£254.88): orphans, offered.
- P05 21 and 29 Dec min 1: offered. P20 26 Dec min 1: offered.
- Overnight Smoobu min 4 -> 3 on 17-18 Feb across several flats (rolling window; not channel-specific).
- Booking.com rate-plan minimums (t-bcom-minstay-1811): NOT CHECKED.

### 12. Airbnb monitoring: bookings made 6-19 Dec vs 22 Nov-5 Dec

Basis: Smoobu `reservations.csv` (`total_gbp` = base price, before cleaning and commission), channel Airbnb, by `booked_on`, mapped refs. Scott Ellis and EW come from Smoobu price elements. The unsynced P04 1455 is NOT CHECKED.

| Ref | Last 14 (6-19 Dec): bookings / nights / £ / £ per night | Prior 14 (22 Nov-5 Dec) |
|---|---|---|
| P04 | **0** | 3 / 10 / £1,161.26 / £116.13 |
| P05 | 1 / 9 / £1,917.74 / £213.08 | 1 / 5 / £1,487.14 / £297.43 |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.63 | 3 / 10 / £2,230.46 / £223.05 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| P20 | 2 / 15 / £2,115.20 / £141.01 | 1 / 1 / £426.00 / £426.00 |
| **Portfolio (mapped)** | **5 / 39 / £6,891.00 / £176.69** | **8 / 26 / £5,304.86 / £204.03** |
| **Scott Ellis (3588993)** | **0** | 2 / 8 / £2,662.56 / £332.82 |
| **EW (13 + 19)** | **4 / 98 / £12,767.32 / £130.28** | 3 / 18 / £2,769.12 / £153.84 |
| All incl. Scott Ellis + EW | 9 / 137 / £19,658.32 / £143.49 | 13 / 52 / £10,736.54 / £206.47 |

- Identical sets to 19 Dec: no booking was made on 19 Dec, and none falls on the dropped edge dates. The P04 cancelled booking (21 Nov) left the prior window.
- **No Airbnb booking anywhere since 17 Dec.** No mapped Airbnb booking since 15 Dec. Scott Ellis: none for 21 days.
- Mapped bookings fell (5 vs 8) and paid per night fell (-13.4%). EW had more nights but paid £130.28 vs £153.84 per night (-15.3%), with both long stays below the £150 floor.
- **Paid vs PriceLabs after stay discounts (Airbnb bookings made after 21 Oct):** no new booking. Still unexplained by policy:
  - EW13 4 Jan-8 Feb: 0.850 of expected (-£750.24), exact on the 18 Dec reference;
  - EW19 31 Dec-21 Feb: 0.850 (-£1,183.20), estimate;
  - P20 8-16 Jan: 0.854 (-£195.51), carried.
  - 10 of 11 Airbnb bookings made after 21 Oct are below PriceLabs minus policy stay discounts (carried, a-airbnb-rules).

### 13. Booking.com since 24 Oct: unchanged

No Booking.com record was created or modified since 19 Dec (Smoobu `modifiedFrom` 19 Dec has only the two Airbnb records).
- Since 24 Oct: 35 gross / 18 confirmed / 17 cancelled (47.5% of £) continuing; 33 / 17 / 16 handback-aware.
- Last 14 (6-19 Dec): 3 bookings, £3,774.73 (2 confirmed, £2,276.40). Prior 14 (22 Nov-5 Dec): 6, £5,742.85 (5 confirmed, £5,254.50).
- **No Booking.com booking since 15 Dec (5 days).** The last one on a mapped in-management flat is still 8 Dec (12 days).
- t-bcom-markup-2511: still 0 of 5 (WAF). For a screenshot, Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £799 / £751 / £858 / £638; P11 23 / 24 / 25 Dec £276 / £276 / £287; P20 26 Dec £592; P06 24 Dec £411 (policy block).

### Issues ordered by £ impact

1. **High: Scott Ellis Special offer 20% on NYE (day 29).**
   - Cards: 29 Dec-3 Jan £2,296.80 (-£893.20); 29 Dec-2 Jan £1,905.84 (-£741.16); 30 Dec-3 Jan -£698.88; 31 Dec-3 Jan -£516.04.
   - Setting: Airbnb 1823298025501355473 (and EW 1830618525454456201 / 1831296715867275872) > Pricing > Discounts > Special offer. Corentin: confirm or revert.
2. **Critical: hidden Airbnb layers, day 52 (a-airbnb-rules).**
   - Ledger unchanged £5,887.34 confirmed / £8,486.20 including estimates.
   - Every synced card is 0.765 at lead 1-28 (P05 29-30 Dec -£561.65, 21-22 Dec -£486.45; P20, P13, P04 1657, P12 likewise).
   - Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules (remove the hidden -10% and the 15% within 28 days); keep visible discounts.
3. **High: EW long stays at 0.68 and EW cards below the floor (t-ew-longstay-1812).**
   - -£750.24 exact / -£1,183.20 estimate carried.
   - New: synced P13 28-night cards carry no 15% layer, so the EW layer is EW-only.
   - New low: EW13 3-4 Jan £108.72 (-£41.28 under the £150 floor); 20-22 / 20-23 Dec £146.00 / £145.33 per night.
   - Setting: EW Special offer off; Monthly % check; no last-minute rule on 28+ nights.
4. **Critical (Corentin): P12 still on sale after the handback.** Reyhan saved a fourth post-handback override (20-22 Dec -10% min 3) and two January -3% DSOs, each with its Vrbo copy (19 Dec 21:05-21:06Z). Fix unchanged: block from today except 28 Dec-5 Jan, or update `policy.handbacks.P12`.
5. **High: Reyhan's 19 Dec 21:05-21:09Z batch, confirm or revert** (§3). It contradicts open advice on:
   - P04 4-31 Jan -10% (a-p04-dec-0912 proposed +5%; 4-7 Jan card £89/n);
   - P20 3-7 Jan -5% (proposed 0%);
   - EW13 20-23 Dec -5% and EW19 19-21 Dec -8% (proposed 0%; EW13 below the floor);
   - SEG 19-20 Dec -8% min 2 (proposed revert and 20 Dec min 1).
   - P11 23-25 Dec +5% is the right direction (advice was -1%): confirm.
   - Two different IP addresses on one login again.
6. **High: P13 3064856 Monthly 25% vs policy 20%: -£241.95 on 3-31 Jan.** Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%.
7. **High: Scott Ellis 20 Dec orphan at min 2** (t-seg-bcom-1812). 19-21 Dec did not sell. Up to £283 Smoobu / £226.40 Airbnb room tonight (estimate). Setting: PriceLabs Scott Ellis DSO 20 Dec min stay 1 (price 0%). Booking.com cause still NOT CHECKED: test 29 Dec-2 Jan (Standard £3,046).
8. **Critical: unsynced 1455 still sells booked P04 2-5 Jan (£599.41), day 51.** Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block 24 Dec-4 Jan now, then unlist or map to 3562176.
9. **Medium: P04 22-23 Dec min 2 still sells 2-night stays** (22-24 Dec £242.50) against the policy min 3. Confirm or revert.
10. **Medium: Airbnb monitoring.** Mapped 5 vs 8 bookings (£176.69 vs £204.03 per night); Scott Ellis 0 vs 2; EW 4 vs 3 at £130.28 vs £153.84 per night. No Airbnb booking anywhere since 17 Dec.
11. **Medium: P20 capacity 6, day 32** (+£40 at 6 search guests). Setting: Airbnb 1791529331262420081 > Guests 4.
12. **Resolved (proposed close): t-p20-cxltext-1912.** The text is Smoobu's standard Airbnb label (141 of 141 records; fee = 15.5% commission). The stay is a live "modification of booking".

Data gaps:
1. Booking.com live: NOT CHECKED (AWS WAF challenge 07:01:01Z; no retry, no other route). This covers Scott Ellis bookability and the cause of the 18 Dec drop, Standard vs Smoobu (+15%), promotions in force, plan minimums, fees, and whether P12 / P11 dates are on sale.
2. Vrbo (proxy refused, 403), Agoda (not tried), Direct (no URL): NOT CHECKED. Same-date ordering cannot be tested. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
3. PriceLabs `booked_price` is not a booking-time price (195 of 215 booked nights changed overnight). The pack's `rate_leak_*` is paid vs a moving reference. The EW19 -£1,183.20 stays an estimate.
4. Airbnb's own breakdown of the EW 0.68 was not seen. A live EW 28-night card was not returned (capped results). Smoobu channel pricing rules cannot be read through the API.
5. What changed in the P20 27 Dec-3 Jan record on 18 Dec 15:03 (no earlier pull of it). Airbnb host-app status NOT CHECKED (optional).
6. 1455 fees and calendar settings: NOT CHECKED. 1455 is excluded from Airbnb monitoring.
7. P12 Booking.com 20-28 Dec cancellation fee: NOT CHECKED.
8. The pack's P13 rate-leak line omits 3090701. The top-level `rate_leak_next_30` is null.
9. Stored check history: only the 18, 19 and 20 Dec `channel_checks.csv` files exist.
