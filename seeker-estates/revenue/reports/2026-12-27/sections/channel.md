## Channel parity

Run date D = 2026-12-27 (Sunday, GMT). I read `data/policy.json` first and do not re-raise what it settles: 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, P02/P03/P06/P07 blocks, P14 setup. P06 (policy block, reopened 4-30 Jan under a-p06-reopen-0912), P14 and P12 (handback) are numbers only.

**Sources (all read-only)**
- **Smoobu GET** at **2026-12-27T06:57:37Z**: `/api/rates` for 18 apartments, 27 Dec 2026-10 May 2027; `/api/reservations` `modifiedFrom` 26 Dec (5 records); all reservations Sep 2026-Jun 2027 (344, was 342). Amounts, dates and types only. No guest fields, ids or guest counts.
- **PriceLabs** (two calls, one per message): `get_listing_prices` 3588993 (Scott Ellis) 28 Dec-26 Jan, **last_refreshed_at 2026-12-27T06:56:49Z**; `get_listing_prices` 3547481 (P20) 15-23 Jan, **last_refreshed_at 2026-12-26T07:25:20Z**. Everything else comes from `data/snapshots/2026-12-27/prices.csv` and `raw/prices_*.json`, with the 26 Dec files for day-over-day.
- **Live Airbnb**: public airbnb.co.uk map searches (curl), **07:00:09Z-07:02:43Z**, 56 searches, none blocked. "Room" means the first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: created `data/snapshots/2026-12-27/channel_checks.csv` with **55 Airbnb rows**, written under `flock .channel_checks.csv.lock`. Date = check-in. Source holds the URL, timestamp, stay, search guests, card lines and Smoobu stay total. Cleaning is excluded, except on 1455 rows (fee NOT CHECKED, so included).
- **Booking.com live: NOT CHECKED.** One plain search (Maida Vale 3-7 Jan, 2 adults) at **07:03:19Z** returned an AWS WAF challenge (HTTP 202). No retry and no other route. **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com with 403 at 07:03:19Z). **Agoda: NOT CHECKED** (not live, a-agoda-0112). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel27/`. Scripts: `/tmp/claude-0/s/091863761857/scratchpad/channel27s/`.)

**What changed since 26 Dec (Smoobu, modifiedFrom 26 Dec)**
1. **New P20 Airbnb booking, 17-22 Jan** (created 26 Dec 12:00 Smoobu clock). See §1.
2. **New Scott Ellis stay, 29 Dec-2 Jan, came through Booking.com, not Airbnb** (created 26 Dec 08:00). See §2.
3. **NEW: Scott Ellis Booking.com 3-24 Jan (21 n, £3,978.68 incl. £150 cleaning; room £3,828.68 = £182.32/n) was CANCELLED** on 26 Dec at 10:56:57 (Smoobu clock; created 10 Dec). Smoobu reopened 3-23 Jan. **PriceLabs registered the cancellation only at the 27 Dec 06:56:49Z refresh.** The morning snapshot (refreshed 26 Dec 09:56:41Z) and listing_data still show 3-23 Jan as Booked, so **SEG next_30 93% in listing_data is stale.** On today's Smoobu calendar only 27 Dec-1 Jan are taken (6 of 30 nights, about 20%). See §2.
4. Records touched with no change to dates or amounts: P13 3090701 27 Dec-3 Jan (Airbnb, 26 Dec 09:45:33), P06 27 Dec-4 Jan (Airbnb, 26 Dec 17:27:27), P04 21-24 Dec (Airbnb, 27 Dec 04:37:10).
5. **PriceLabs now registers P06 13-20 Jan as booked** (13 Jan "Booked (Check-In)", 14-20 Jan Booked, ADR £107.38, which is the room ex-VAT). **It has not registered P20 17-21 Jan**: the live call shows the dates open, last refreshed 26 Dec 07:25:20Z, before the booking.
6. 1455 shows the same prices as on 22, 24, 25 and 26 Dec over both booked windows (day 58). See §6.

### 1. New booking: P20 Airbnb 17-22 Jan (5 n, lead 22, made 26 Dec)

| Layer | £ (5 n) | £/n | Ratio to Smoobu |
|---|---|---|---|
| PriceLabs `uncustomized_price` (26 Dec 07:25:20Z) | £1,212 (233/230/243/253/253) | £242.40 | 1.186 |
| PriceLabs `user_price` | £1,031 (198/196/207/215/215) | £206.20 | 1.009 |
| **PriceLabs `price` = Smoobu live at booking** (push 26 Dec 07:25:21Z; no push until the booking; Smoobu still 196/194/205/214/213 today) | **£1,022** | £204.40 | 1.000 |
| Policy expectation (5 n, no stay discount) | £1,022 | £204.40 | 1.000 |
| Today's Airbnb card pattern within 28 days (0.765) | £781.83 | £156.37 | 0.765 |
| **Paid room (`total_gbp`)** | **£868.70** | **£173.74** | **0.850** |
| Cleaning | £150 | | matches Smoobu |
| Commission | £157.90 = 15.50% of £1,018.70 | | |

- **Vs PriceLabs / Smoobu: -£153.30 (-15.0%). It is exactly 0.850.** It matches one 15% layer (Last-minute 15% within 28 days) and **no hidden -10%**. Today's live P20 cards inside 28 days still show 0.765 (3-6 Jan £493.41, 3-7 Jan £649.47 with "Last-minute discount -£114.63", 22-25 Jan £494.95 with "-£87.35"). This is the first paid booking that is 0.85 where the card says 0.765. **One inference, not verified:** the hidden 0.9 may be an optional Airbnb rate (for example a non-refundable rate) that this guest did not take. Only the Airbnb price breakdown answers this: NOT CHECKED.
- **Engine and DSO layers above Smoobu:** £1,212 uncustomized becomes £1,022 (-15.7%). That fits Reyhan's -8% DSO on 16-21 Jan (1,212 x 0.92 = £1,115) plus about -8% more from the engine, consistent with the OBA about -10% on 9-23 Jan reported in t-pl-1819dec-0412. Split by customization: NOT CHECKED (no reason payload pulled). With the -8% DSO at 0% (a-p20-dec-0212), Smoobu would have been about £1,111 (estimate) and the same 0.85 room about £944 (estimate, +£76).
- **Net to owner:** room £868.70 x 0.845 = **£734.05, which is £71.83 per £100 Smoobu.**
- **Closed everywhere?** Smoobu: 17-21 Jan unavailable. Airbnb: **closed** (17-22 Jan and 16-19 Jan not returned at 07:00:46Z / 07:00:49Z, while the same box returned P20 for 22-25 Jan and 3-6 Jan). **PriceLabs: still open** (not registered; a-tidy). Booking.com: NOT CHECKED (WAF).
- **a-airbnb-rules ledger, day 59:** add P20 17-22 Jan at -£153.30 confirmed. **Ledger £6,908.27 confirmed / £9,507.13 incl. estimates (was £6,754.97 / £9,353.83). 14 of 15 post-21 Oct Airbnb bookings are below PriceLabs minus the policy stay discounts.**

### 2. Scott Ellis (3588993, unmapped): NYE sold on Booking.com, and the 3-24 Jan Booking.com stay cancelled

**NYE 29 Dec-2 Jan (4 n, lead 3), Booking.com, created 26 Dec 08:00**

| Layer | £ (4 n) | £/n | Ratio |
|---|---|---|---|
| Smoobu 26 Dec 06:57Z (before the 07:33:19Z push) | £2,251 (589/545/593/524) | £562.75 | 1.000 |
| PriceLabs `booked_price` (refresh 26 Dec 09:56:41Z) | £2,295 (611/553/603/528) | £573.75 | 1.020 |
| Booking.com Standard = ceil(Smoobu x 1.15) | £2,590 (678/627/682/603) to £2,641 | £647.50-£660.25 | 1.150 |
| Airbnb card for the same 4 nights (26 Dec 06:58Z, 0.720) | £1,620.72 | £405.18 | 0.720 |
| **Paid room** (price £1,755.74 minus £150 cleaning; VAT £267.62 inside) | **£1,605.74** | **£401.44** | **0.713 of £2,251 / 0.700 of £2,295; 0.620 / 0.608 of Standard** |
| Commission | £263.36 = 15.00% of £1,755.74 (room + cleaning) | | |

- **Smoobu live at booking: NOT CHECKED exactly.** The push at 07:33:19Z came 27 minutes before the booking and there was no read in between, so it lies between £2,251 and £2,295.
- **Booking.com layers:** -38.0% / -39.2% under Standard, all from stacked Booking.com promotions (policy: kept, size only). Lead 3 puts the stay inside Last Minute. Which promotions stacked: NOT CHECKED (extranet not reachable).
- **Vs the Airbnb card (brief: £1,983.60 / Smoobu £2,755):** that card was 5 nights (29 Dec-3 Jan). Like for like, the 4-night Airbnb card was **£1,620.72**, so **Booking.com paid £14.98 less than the Airbnb card.** Against the 5-night card the comparison is not like for like: 2 Jan is still open (Smoobu £391, min 2).
- **Net to owner:** £1,605.74 x 0.85 = **£1,364.88 = £60.63 per £100 Smoobu**, against about £1,369.51 (£60.84) on the 0.720 Airbnb card (estimate). **"Booking.com nets at least Airbnb" fails by about £4.63 (estimate); in practice the two are equal.** Both are far below the model (£97.75 / £84.50).
- **t-seg-bcom-1112 / t-seg-bcom-1812 answered by data:** Scott Ellis **is bookable on Booking.com**. Two Booking.com reservations were created on it, on 10 Dec and 26 Dec. The rate-plan restrictions are still NOT CHECKED.
- **t-scott-ellis-2011 is moot for NYE:** the stay sold at £401.44/n room. The 29-30 Dec / 1 Jan -8% DSOs were in the price (Smoobu 26 Dec). The Airbnb Special offer did not apply to this sale.
- **Closed everywhere?** Smoobu: 29 Dec-1 Jan unavailable. Airbnb: **closed** (29 Dec-2 Jan not returned, 07:00:09Z). PriceLabs: Booked (booked_date 26 Dec).

**Cancelled Booking.com 3-24 Jan (21 n, room £3,828.68), now back on sale cheaper**
- Smoobu 3-23 Jan now totals **£5,429**, against £7,301 on the same nights yesterday (while booked). The PriceLabs engine cut `uncustomized_price` on the reopened nights, for example 3 Jan 369 -> 271 and 12 Jan 330 -> 237 (live call, 06:56:49Z). Smoobu matches PriceLabs `price` on every night (pushed before 06:57:37Z).
- On Airbnb the reopened nights sell at **0.720** (hidden 0.9 x Special offer 20%, day 36): 2-6 Jan £906.48 (Smoobu £1,259), 3-7 Jan £831.60 (£1,155), 3-10 Jan 7 n £1,403.28 (£1,949, no weekly line), 9-13 Jan £699.84 (£972), 17-24 Jan 7 n £1,264.32 (£1,756), 24-28 Jan £661.68 (£919). **Sold in full at the card ratio, 3-23 Jan would bring about £3,908.88 room (estimate), barely above the cancelled £3,828.68.**
- **Is 3-23 Jan open on each channel?** Smoobu: **open** on all 21 nights (06:57:37Z), £5,429 in total, £231-£304 a night, min 3-4. PriceLabs: **open** (refresh 27 Dec 06:56:49Z, `price` = Smoobu). Airbnb: **open**; all six test stays inside 2-28 Jan were returned at 0.720 (07:00:12Z-07:00:27Z, figures above). Booking.com: **NOT CHECKED** (AWS WAF challenge, HTTP 202, 07:03:19Z). Expected Standard = ceil(Smoobu x 1.15), for example 3-6 Jan £350 / £333 / £317 / £331. Vrbo: **NOT CHECKED** (proxy 403, 07:03:19Z). Agoda / Direct: NOT CHECKED (not live / no URL).
- Cancellation fee or payout on the cancelled stay: NOT CHECKED. Smoobu keeps price £3,978.68 on the cancelled record, which does not show what was retained. Open the reservation in the Booking.com extranet.
- Cleaning on Airbnb cards is still **£165** (t-seg-fee-1312, day 15). The Booking.com stay carries **£150**.

### 3. Hidden Airbnb layers (a-airbnb-rules), day 59

- Ledger: **£6,908.27 confirmed / £9,507.13 incl. estimates; 14 of 15 below policy** (§1 adds P20 -£153.30).
- Today's cards (ratio = room after visible discounts / Smoobu) follow the same pattern as 26 Dec:
  - **All nights within 28 days: 0.765** (the line shows on some cards and not others, same total): P04 1657 4-7 / 12-15 / 19-22 Jan; P05 29-30 Dec and 4-7 Jan; P06 4-7 / 9-13 / 21-24 Jan; P12 10-13 Jan; P13 both 3-6 Jan; P20 3-6 / 3-7 / 22-25 Jan.
  - **Straddling 28 days:** P05 24-27 Jan **0.853**; P05 24-28 Jan (4 guests) 0.865.
  - **Lead 29+: 0.900**, no line: P06 27-30 Jan, P13 both 25-28 Jan, P20 25-28 Jan.
  - **Special offer flats: 0.720** (SEG, EW13 3-4 Jan, EW19 30-31 Dec). **EW13 lead 0: 0.800.**
  - **Paid today: P20 0.850.** This is new evidence that the 0.9 layer does not reach every booking (§1).
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%; keep visible weekly/monthly. Read 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856 and 3090701 first, and change nothing until they are read. Open the P20 17-22 Jan breakdown to see which 15% applied and why the 10% did not.

### 4. Eagle Wharf 0.68 long stays (t-ew-longstay-1812)

- No new EW booking. EW13 4 Jan-8 Feb (35 n, £4,251.36 room) and EW19 31 Dec-21 Feb (52 n, £6,704.80) are unchanged: **-£750.24 exact / -£1,183.20 estimate**, payouts fixed. **EW19 arrives in 4 days and EW13 in 8.**
- Short cards: EW13 3-4 Jan Smoobu £200 (was £199), card **£144.00, £6.00 under the £150 floor** (yesterday £6.72). EW19 30-31 Dec £338 -> £243.36 (0.720). EW13 27-29 Dec (lead 0) £502 -> £401.60 (0.800). EW13 27-28 and 28-29 Dec are not offered (min 2 on both, so **28 Dec min 1 is still not done**).
- Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules (no last-minute layer on 28+ nights). PriceLabs 3593000: 28 Dec min 1. Minimum price 150 -> 165 (a-eaglewharf-0212).

### 5. P13 Monthly 25% on both listings (t-p13-monthly25-0512), seventh day on 3090701

| Listing | 3-31 Jan Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|
| 3064856 (1571600691689064213) | £4,531 (was £4,699) | -£1,132.75 (25.0%) | £3,398.25 (0.750) | **-£226.55** |
| 3090701 (1587576514709814818) | £4,738 (was £4,846) | -£1,184.50 (25.0%) | £3,553.50 (0.750) | **-£236.90** |

- On the guest side only, Airbnb funds "monthly stay savings" (-£110.00 / -£114.81). P13 is one flat, so this is about £230 per 28-night stay; none is on the books (p13n_01-03_01-31, 07:01:03Z).
- Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.

### 6. Unsynced P04 copy 1455 (t-p04-doublebook), day 58: still on sale over both booked windows

The search is centred on 1455 (Entire home, 2+ bedrooms). Prices include cleaning (fee NOT CHECKED). In Smoobu 3562176, 2-3 Jan and 15-17 Jan are booked.

| Stay | 4 guests (timestamp) | 2 guests (timestamp) | 26 Dec |
|---|---|---|---|
| **2-5 Jan** | £599.41 (07:01:28Z) | £599.41 (07:01:55Z) | £599.41 |
| **2-4 Jan** | £451.77 (07:01:31Z) | £451.77 (07:01:58Z) | £451.77 |
| **3-5 Jan** | £419.64 (07:01:33Z) | £419.64 (07:02:01Z) | £419.64 |
| **15-18 Jan** | £543.57 (07:01:36Z) | £543.57 (07:02:04Z) | £543.57 |
| **14-17 Jan** | £542.80 (07:01:39Z) | £542.80 (07:02:06Z) | £542.80 |
| **15-17 Jan** | £402.81 (07:01:41Z) | £402.81 (07:02:09Z) | £402.81 |
| **16-18 Jan** | £404.34 (07:01:44Z) | £404.34 (07:02:12Z) | £404.34 |
| **17-20 Jan** | £539.75 (07:01:47Z) | £539.75 (07:02:14Z) | £539.75 |

- Every price is unchanged to the penny since 22 Dec (2-3 Jan) and 25 Dec (15-17 Jan), and the "Last-minute discount" lines are the same. 1455 does not follow Smoobu. Open dates are still double-listed: 4-7 Jan 1455 £561.16 vs 1657 £421.98; 12-15 Jan £545.10 vs £423.51 (incl. cleaning, same search). 1455 accepts 2-night stays, against the P04 minimum of 3.
- **Checkout: NOT RUN, so NOT VERIFIED.** No room page was loaded today; the evidence is search-card availability only.
- Setting: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan today. Then unlist 1455 or map it to 3562176 in Smoobu.

### 7. P06 13-21 Jan: closed everywhere?

- **Smoobu: closed** (13-20 Jan unavailable). **Airbnb: closed.** P06 was not returned for 13-21, 13-16, 15-19 or 18-21 Jan (07:02:29Z-07:02:37Z), while the same box returned it for 4-7, 9-13, 21-24 and 27-30 Jan. **PriceLabs: now registered** (Booked). **Booking.com: source channel**; displayed availability NOT CHECKED (WAF). Vrbo / Agoda: NOT CHECKED.
- After registration, PriceLabs **raised P06's open nights**: 9-13 Jan Smoobu £812 -> £907 (card £693.85), 21-24 Jan £621 -> £821 (card £628.05), 4-7 Jan £627 -> £661 (card £505.65), 27-30 Jan £672 -> £680 (card £612.00, 0.900). Numbers only (policy block).

### 8. Discount stacking seen (27 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, all nights within 28 days | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P04 1657, P05, P06, P12, P13 x2, P20) |
| Airbnb synced, straddling 28 days | hidden 0.9 + 15% on nights at lead 28 or less | 0.853 / 0.865 (P05) |
| Airbnb synced, lead 29+ | hidden 0.9 (no line) | **0.900** (P06, P13 x2, P20) |
| **Airbnb paid, P20 17-22 Jan (new, lead 22)** | one 15% layer, no hidden 10% (breakdown NOT CHECKED) | **0.850** |
| Airbnb P13, 28 n (lead 7) | **Monthly 25% on both** + Airbnb-funded savings | 0.750 host side |
| Airbnb Scott Ellis / EW, lead 3-28 | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb EW13, lead 0 | Special offer 20% | 0.800 |
| Airbnb paid, EW long stays (carried) | 20% + extra 15% (estimate) | 0.680 |
| Airbnb 1455 (unsynced) | own prices; Last-minute line on some stays | not comparable (incl. cleaning) |
| **Booking.com paid, Scott Ellis 29 Dec-2 Jan (new, lead 3)** | +15% markup, then stacked promotions (which: NOT CHECKED; inside Last Minute) | **0.713** (0.620 of Standard) |
| Booking.com paid, P06 13-21 Jan (carried) | +15% markup, stacked promotions | 0.642 (0.558 of Standard) |
| Booking.com paid, P11 1-7 Feb (carried) | +15% markup, stacked promotions | 0.844 (0.733 of Standard) |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 07:03:19Z) |

### 9. Parity table

Expected = Smoobu x (1 + markup) x (1 - channel discount) x policy stay discount. Airbnb markup is 0%; Booking.com Standard = ceil(Smoobu x 1.15). Displayed = room after visible discounts, before taxes, excluding cleaning, host side. Source = the matching row in `data/snapshots/2026-12-27/channel_checks.csv` (URL + timestamp) unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed / paid room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P20 booking** | Airbnb paid | 17-22 Jan (22) | - | £1,022 | £1,022 | **£868.70** | **-15.0%** | FLAG (ledger) | Smoobu reservations 06:57:37Z; PriceLabs 3547481 refresh 26 Dec 07:25:20Z |
| P20 | Airbnb | 17-22 / 16-19 Jan | 2 | booked / 16 Jan open | not for sale | not returned | - | OK (closed) | p20_01-17_01-22 07:00:46Z, p20_01-16_01-19 07:00:49Z |
| P20 | Airbnb | 3-6 / 3-7 Jan (7) / 22-25 Jan (26) / 25-28 Jan (29) | 2 | £645 / £849 / £647 / £611 | same | £493.41 / £649.47 / £494.95 / £549.90 | -23.5% x3 / -10.0% | FLAG | p20_* 07:00:52Z-07:01:00Z |
| **SEG booking** | Booking.com paid | 29 Dec-2 Jan (3) | - | £2,251-£2,295 | Standard £2,590-£2,641 (promotions policy) | **£1,605.74** | -38.0% / -39.2% vs Standard (-28.7% / -30.0% vs Smoobu) | numbers only (policy) | Smoobu reservations 06:57:37Z; prices_3588993 |
| SEG | Airbnb | 29 Dec-2 Jan | 4 | booked | not for sale | not returned | - | OK (closed) | se4_12-29_01-02 07:00:09Z |
| **SEG (reopened)** | Airbnb | 2-6 / 3-7 Jan (6-7) / 3-10 Jan / 9-13 Jan / 17-24 Jan / 24-28 Jan (28) | 4 | £1,259 / £1,155 / £1,949 / £972 / £1,756 / £919 | same (7 n: weekly not shown) | £906.48 / £831.60 / £1,403.28 / £699.84 / £1,264.32 / £661.68 | -28.0% x6 | FLAG | se4_* 07:00:12Z-07:00:27Z |
| SEG | Booking.com | 3-7 Jan | 2 | £1,155 | Standard £1,331 | NOT CHECKED: AWS WAF challenge 07:03:19Z | - | - | - |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations 06:57:37Z |
| **EW13** | Airbnb | 3-4 Jan (7), 1 n | 2 | £200 | £200 | **£144.00** (< £150 floor) | -28.0% | FLAG | ew2_01-03_01-04 07:00:38Z |
| EW13 | Airbnb | 27-29 Dec (0) | 2 | £502 | same | £401.60 | -20.0% | FLAG | ew2_12-27_12-29 07:00:29Z |
| EW13 | Airbnb | 27-28 / 28-29 Dec | 2 | min 2 / min 2 | not for sale | not returned | - | OK (min stay as set) | ew2_12-27_12-28 07:00:32Z, ew2_12-28_12-29 07:00:35Z |
| EW19 | Airbnb | 30-31 Dec (3) | 2 | £338 | same | £243.36 | -28.0% | FLAG | ew2_12-30_12-31 07:00:40Z |
| P05 | Airbnb | 29-30 Dec (2) / 4-7 Jan (8) / 24-27 Jan (28) | 6 | £1,788 / £1,002 / £1,060 | same | £1,367.82 / £766.53 / £904.45 | -23.5% x2 / -14.7% | FLAG | p05_* 07:01:11Z-07:01:17Z |
| P05 | Airbnb | 24-28 Jan (28) | 4 | £1,404 | same | £1,214.05 | -13.5% | FLAG | se4_01-24_01-28 07:00:27Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (7) | 4 | £4,531 | £3,624.80 | £3,398.25 host side | **-6.25% (-£226.55)** | FLAG | p13n_01-03_01-31 07:01:03Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (7) | 4 | £4,738 | £3,790.40 | £3,553.50 host side | **-6.25% (-£236.90)** | FLAG | p13n_01-03_01-31 07:01:03Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan (7) | 4 | £445 / £534 | same | £340.41 / £408.50 | -23.5% x2 | FLAG | p13n_01-03_01-06 07:01:05Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (29) | 4 | £514 / £502 | same | £462.60 / £451.80 | -10.0% x2 | FLAG | p13n_01-25_01-28 07:01:08Z |
| P04 1657 | Airbnb | 4-7 / 12-15 / 19-22 Jan (8 / 16 / 23) | 2 and 4 | £366 / £368 / £380 | same | £279.98 / £281.51 / £290.69 | -23.5% x3 | FLAG | p04x_*, p04t*_01-04_01-07, p04t*_01-12_01-15 07:01:19Z-07:02:20Z |
| **P04 unsynced 1455** | Airbnb | **2-5 / 2-4 / 3-5 Jan** | 2 and 4 | **booked** (£388 / £266 / £252) | not for sale | **£599.41 / £451.77 / £419.64 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 07:01:28Z-07:02:01Z |
| **P04 unsynced 1455** | Airbnb | **15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan** | 2 and 4 | **booked 15-17 Jan** (£377 / £378 / £253 / £251 / £372) | not for sale | **£543.57 / £542.80 / £402.81 / £404.34 / £539.75 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 07:01:36Z-07:02:14Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 12-15 Jan | 2 and 4 | £366 / £368 | not synced | £561.16 / £545.10 incl. cleaning | n/a (fee NOT CHECKED) | FLAG (duplicate listing) | p04t*_01-04_01-07, p04t*_01-12_01-15 |
| P06 | Airbnb | 13-21 / 13-16 / 15-19 / 18-21 Jan | 2 | booked | not for sale | not returned | - | OK (closed) | p06w_01-13_* / 01-15_* / 01-18_* 07:02:29Z-07:02:37Z |
| P06 | Airbnb | 4-7 / 9-13 / 21-24 Jan (8 / 13 / 25) | 2 | £661 / £907 / £821 | (policy block) | £505.65 / £693.85 / £628.05 | -23.5% x3 | numbers only | p06w_* 07:02:23Z-07:02:40Z |
| P06 | Airbnb | 27-30 Jan (31) | 2 | £680 | (policy block) | £612.00 | -10.0% | numbers only | p06w_01-27_01-30 07:02:43Z |
| P12 | Airbnb | 10-13 Jan (14) | 2 | £550 | post-handback; policy same | £420.75 | -23.5% | FLAG (+ post-handback) | p12_01-10_01-13 07:00:43Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:03:19Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403, 07:03:19Z) / not live / no URL | - | - | - |

**Realised today:**
- **P20 Airbnb -£153.30 vs PriceLabs/Smoobu**, confirmed and added to the ledger.
- **Scott Ellis Booking.com -£645.26 vs Smoobu £2,251 / -£984.26 vs Standard £2,590.** These are Booking.com promotions, which policy keeps; I report size only. The stay nets about the same as the Airbnb card would have.
- **Scott Ellis 3-24 Jan Booking.com cancelled: -£3,828.68 room on the books.** Any fee is NOT CHECKED.

The open-card gaps overlap, so do not add them. The largest are:
- Scott Ellis 3-10 Jan £545.72
- 17-24 Jan £491.68
- P05 29-30 Dec £420.18
- EW13 long stays (fixed)
- P13 monthly about £230 (one flat)
- P06 9-13 Jan £213.15 (numbers only)
- P20 3-7 Jan £199.53

### 10. Net to owner per £100 Smoobu base (`channel_economics`) and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| **Booking.com paid, Scott Ellis 29 Dec-2 Jan (new, 15.0%)** | **£71.33** | **£60.63** |
| Booking.com paid, P06 13-21 Jan (18%, carried) | £64.19 | £52.64 |
| Booking.com paid, P11 1-7 Feb (carried) | £84.38 | £71.72 |
| Airbnb model | £100.00 | £84.50 |
| **Airbnb paid, P20 17-22 Jan (new, 0.850)** | **£85.00** | **£71.83** |
| Airbnb observed 0.900 / 0.865 / 0.853 / 0.800 / 0.765 / 0.720 | £90.00 / £86.50 / £85.30 / £80.00 / £76.50 / £72.00 | £76.05 / £73.09 / £72.08 / £67.60 / £64.64 / £60.84 |
| Airbnb EW long stays paid (0.680, carried) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` is identical to 26 Dec and `warnings` is empty. In the model, Booking.com nets more than Airbnb (£97.75 vs £84.50). **In paid data, the Scott Ellis Booking.com stay nets £60.63 against £60.84 on the Airbnb card for the same nights.** P06 (£52.64 vs £64.64) still fails.
- **"Direct is the cheapest guest price" fails.** Every Airbnb card (0.72-0.90) and both paid Booking.com stays (0.642, 0.713) are at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct: NOT CHECKED.

`rate_leak_next_30` (pack). Expected = today's `booked_price`, which moves daily.

| Flat | 26 Dec | 27 Dec | After 15/20% (26 -> 27 Dec) | Why it moved |
|---|---|---|---|---|
| P04 | -19.0% (9 n) | **-14.1% (9 n)** | -7.6% -> -2.2% | **Not a gain.** Same 9 nights and same ADR £125.93. PriceLabs cut `booked_price` on the sold nights by **£81** (1,400 -> 1,319). No booking. |
| P05 | -13.0% (14 n) | -10.7% (13 n) | -3.1% -> -0.7% | **Not a gain.** Window roll (27 Dec left, £646.85 ADR) and PriceLabs cut `booked_price` on 28 Dec-3 Jan by **£292** (for example 28 Dec 643 -> 564). No booking. |
| P06 | -31.7% (7 n) | **-44.6% (14 n)** | -19.7% -> -34.8% | **Not a real fall.** PriceLabs registered 13-20 Jan with `booked_price` 243-269 (£1,796 on 14-20 Jan vs £1,406 live at booking) and an ADR ex-VAT of £107.38 (room incl. VAT £128.86). It also raised 28 Dec-3 Jan by £181. On the price at booking, the stay is 0.642 (§1 of the 26 Dec section). |
| P11 | -20.7% (7 n) | -22.5% (6 n) | -6.7% -> -8.9% | Window roll (27 Dec left at 254 / £233.84). The other nights are unchanged. |
| P20 | -31.3% (13 n) | **-28.5% (13 n)** | -19.2% -> -15.9% | **Not a gain.** Same 13 nights. PriceLabs cut `booked_price` by **£145** (3,704 -> 3,559, mostly 9-15 Jan). **The new 17-21 Jan booking is not in the pack (PriceLabs has not registered it).** Counting it at £1,022 gives about **-25.5%** over 18 n (estimate). |

**No line improved because of a booking.** The P04, P05 and P20 "improvements" come from PriceLabs lowering the reference on nights already sold. P06's jump comes from the reference rising after a late registration.

### 11. Fees and min stay

- **Cleaning reconciles on every card.** The ratios land exactly on 0.720 / 0.765 / 0.800 / 0.900: P04 1657 £142 (3 n); P05 £195; P06 £129; P12 £150; P13 / P20 / EW £150. **Scott Ellis Airbnb is £165 (+£15; t-seg-fee-1312, day 15).** The Scott Ellis Booking.com stay carries £150 and P20's booking £150, both matching Smoobu. 1455 fees and displayed Booking.com fees: NOT CHECKED.
- **Displayed min stay matches Smoobu on every date tested.** EW13 27 and 28 Dec are min 2 (1-night stays not offered, 27-29 offered). EW13 3 Jan is min 1 (offered). SEG 2 Jan min 2 / 3 Jan min 4 (2-6, 3-7 offered). P20 3 Jan min 2 and 22 Jan min 3 (offered). P05 29 Dec min 1 (offered). P04 1657 min 3. P06 9 Jan min 4 (9-13 offered). Exception: **1455 sells 2-night stays.**
- Asks checked in today's Smoobu:
  - EW13 28 Dec min 1: **not done**.
  - P11 30 / 31 Jan: **min 3 / 3**, not min 2 / 1.
  - **P14 Smoobu now £536** on 27-28 Dec (was £565), so Smoobu took the £536 minimum.
  - **P12 27 Dec min 2 -> 1** (£336, open tonight). Who changed it: NOT CHECKED (pricelabs section).
  - P20 27 Dec (tonight) is booked.
- **Tonight (27 Dec), as of 06:57:37Z, open and unsold:** EW13 £232 min 2 (only 27-29 sells, £401.60 room); P12 £336 min 1; P14 £536 min 4. No other open night tonight among the synced flats checked.
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED. Scott Ellis sold a 4-night stay at lead 3; the plan used is not known.

### 12. Airbnb bookings made 13-26 Dec vs 29 Nov-12 Dec

Basis: Smoobu, channel Airbnb, by created date. Room = `total_gbp` (`basePrice`). There was no Airbnb cancellation in either window. Mapped flats come from `reservations.csv`. Scott Ellis and EW come from Smoobu: price minus £150 cleaning minus extra-guest fee (EW19 22-30 Dec £240, EW13 29 Dec-3 Jan £150). 1455 is excluded because its bookings are not in Smoobu (NOT CHECKED). **The new Scott Ellis stay is Booking.com, so it is not counted.**

| Ref | Last 14 (13-26 Dec): bookings / nights / £ / £ per night | Prior 14 (29 Nov-12 Dec) |
|---|---|---|
| P04 | 2 / 6 / £630.35 / £105.06 | 2 / 7 / £782.59 / £111.80 |
| P05 | 1 / 9 / £3,819.12 / £424.35 | 2 / 14 / £3,404.88 / £243.21 |
| P06 (policy block) | 0 | 1 / 8 / £2,085.00 / £260.63 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| **P20** | **2 / 13 / £2,008.54 / £154.50** | 1 / 7 / £975.36 / £139.34 |
| **Portfolio (mapped)** | **6 / 35 / £7,231.07 / £206.60** | **6 / 36 / £7,247.83 / £201.33** |
| Mapped excl. P05 | 5 / 26 / £3,411.95 / £131.23 | 4 / 22 / £3,842.95 / £174.68 |
| Scott Ellis | 0 | 1 / 3 / £1,180.80 / £393.60 |
| EW13 + EW19 | 2 / 87 / £10,956.16 / £125.93 | 5 / 29 / £4,580.28 / £157.94 |
| All incl. Scott Ellis + EW | 8 / 122 / £18,187.23 / £149.08 | 12 / 68 / £13,008.91 / £191.31 |

- **Mapped: count 6 vs 6, nights 35 vs 36, paid per night +2.6%.** The mix is flattered by the 9-night April P05 stay. **Excluding P05: -24.9% per night (£131.23 vs £174.68).** All flats including SEG and EW: -22.1% per night.
- The window moved one day. The last window gained P20 17-22 Jan (26 Dec) and lost EW13 / EW19 bookings created 12 Dec or earlier. The prior window now starts 29 Nov.
- Paid vs policy in the last 14 days:
  - P20 8-16 Jan 0.854 (-£195.51)
  - EW13 -£750.24
  - EW19 -£1,183.20 (est.)
  - P04 21-24 Dec 0.765 (-£105.52)
  - P04 15-18 Jan 0.765 (-£88.13)
  - P05 29 Apr-8 May 0.850 of expected (-£673.98)
  - **P20 17-22 Jan 0.850 (-£153.30)**

  **14 of 15 below policy.**

### 13. Booking.com

- New Scott Ellis 29 Dec-2 Jan stay (§2): 0.620 of Standard, 15.0% commission. Promotions are kept (policy); the stack is NOT CHECKED. **Scott Ellis 3-24 Jan Booking.com cancelled** (§2); fee NOT CHECKED. P06 13-21 Jan and P11 1-7 Feb are carried (a-p11-bcom-stack, a-p06-reopen-0912).
- t-bcom-markup-2511 is still 0 of 5 (WAF 07:03:19Z). The NYE Standard screenshot is now moot (sold). For a check on the reopened Scott Ellis January: 3-6 Jan Standard = ceil(304 / 289 / 275 / 287 x 1.15) = **£350 / £333 / £317 / £331**.

### Issues ordered by £ impact

1. **Critical (new): Scott Ellis Booking.com 3-24 Jan cancelled (26 Dec 10:56:57 Smoobu clock), -£3,828.68 room. 21 nights are back on sale at £5,429 Smoobu and 0.720 on Airbnb.** PriceLabs registered it only at 27 Dec 06:56:49Z, so listing_data's SEG next_30 93% is stale; the real figure is about 20%. Settings:
   - Booking.com extranet > Reservations: read the cancelled stay for any fee or payout.
   - PriceLabs 3588993: review the 3-23 Jan prices the engine just cut (3 Jan uncustomized 369 -> 271). Today that is numbers only; any DSO goes to Corentin.
   - Airbnb 1823298025501355473 > Pricing > Discounts > Special offer 20%: keep or end. It now applies to 21 more nights (at full card ratio about £3,908.88 for the lot, estimate).
2. **Critical: hidden Airbnb layers, day 59 (a-airbnb-rules).** Ledger **£6,908.27 confirmed / £9,507.13 incl. estimates; 14 of 15** (P20 17-22 Jan added at -£153.30). Open cards: P05 29-30 Dec -£420.18, P20 3-7 Jan -£199.53, P06 9-13 Jan -£213.15 (numbers only). **New clue: P20 paid 0.850, not the card's 0.765. Read its breakdown first.** Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ early-bird 15%; keep visible weekly/monthly. Read first and change nothing until read.
3. **High: EW long stays at 0.68 (t-ew-longstay-1812)**: -£750.24 exact / -£1,183.20 estimate, fixed; arrivals in 4 and 8 days. EW13 3-4 Jan £144.00 is **£6.00 under the floor**. Settings: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules; PriceLabs 3593000 / 3593001 minimum 150 -> 165; 3593000 28 Dec min 1.
4. **High (numbers only, policy): Scott Ellis NYE sold on Booking.com at £1,605.74 room (£401.44/n), 0.713 of Smoobu / 0.620 of Standard, 15.0% commission. It nets £60.63 per £100, about equal to the Airbnb card (£60.84).** Promotions are kept. t-scott-ellis-2011 NYE part is moot. t-seg-bcom-1112 / 1812: bookability shown by data.
5. **Critical: unsynced 1455 still sells two booked windows, day 58 (t-p04-doublebook).** 2-3 Jan £599.41 / £451.77 / £419.64 and 15-17 Jan £543.57 / £542.80 / £402.81 / £404.34 / £539.75, unchanged (07:01:28Z-07:02:14Z, 2 and 4 guests). Checkout NOT VERIFIED (not run). Setting: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan; then unlist or map to 3562176.
6. **High: P13 Monthly 25% on both (t-p13-monthly25-0512), seventh day on 3090701**: -£226.55 / -£236.90 per 3-31 Jan stay (one flat). Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.
7. **High: P20 17-22 Jan paid -£153.30 vs PriceLabs.** The -8% DSO (a-p20-dec-0212) and the engine's ~-8% sat under the 15% Airbnb layer, so the room was 0.717 of uncustomized £1,212. PriceLabs has not registered the booking (a-tidy). Settings: PriceLabs 3547481 DSO 22-23 Jan -8% -> 0% (a-p20-dec-0212); confirm or revert. Airbnb: see item 2.
8. **Medium: `rate_leak_next_30` moves are not gains.** P04 -19.0% -> -14.1% (-£81 reference cut), P05 -13.0% -> -10.7% (window roll and -£292 reference cut), P20 -31.3% -> -28.5% (-£145 reference cut; new booking not registered, about -25.5% if counted). P06 -31.7% -> -44.6% is a late-registration artefact.

Data gaps:
- Booking.com displayed prices, plan minimums and promotion stacks: NOT CHECKED (AWS WAF challenge, HTTP 202, 07:03:19Z).
- Vrbo: NOT CHECKED (proxy 403, 07:03:19Z). Agoda: not live. Direct: no URL. Same-date ordering (direct cheapest) cannot be tested.
- Vrbo +8% and Direct -10% markups are config defaults that Corentin has not confirmed.
- Scott Ellis 3-24 Jan Booking.com cancellation fee or payout: NOT CHECKED. Smoobu price live at the moment of the NYE booking: NOT CHECKED exactly (£2,251-£2,295).
- Airbnb price breakdown of P20 17-22 Jan (which 15% applied; why no hidden 10%): NOT CHECKED.
- 1455 checkout and cleaning fee: NOT VERIFIED (not run). 1455 bookings are not in Smoobu.
- PriceLabs has not registered P20 17-21 Jan (refresh 26 Dec 07:25:20Z). The morning snapshot for SEG predates the cancellation (09:56:41Z refresh).
- EW19 long-stay leak is an estimate (no PriceLabs price at booking).
