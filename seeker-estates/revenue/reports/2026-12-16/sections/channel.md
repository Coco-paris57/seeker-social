## Channel parity

Run date D = 2026-12-16 (Wednesday, GMT). I read `data/policy.json` first and do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived rate plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block) and P12 (handback, last night 13 Dec) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**, 18 apartments, **2026-12-16T07:06:41Z** (`ch16/smoobu_rates16.json`).
- **Smoobu GET `/api/reservations` + `/price-elements`** (amounts, dates and types only; no guest fields):
  - `modifiedFrom` 15 Dec, read at 07:06:42Z: 3 records. **P12 Booking.com 20-28 Dec** (created 15 Dec 23:29), **P20 Airbnb 8-16 Jan** (created 15 Dec 16:29), and P06 Booking.com 17-24 Dec (re-saved 16 Dec 00:20; amount unchanged; policy block).
  - Per-apartment reads with price elements for 3588993, 3593000, 3593001, 2699998 and 3547481 (`ch16/smoobu_ap16.json`), plus `created_from` 1 Nov (07:08:11Z). No new Scott Ellis or Eagle Wharf booking.
- **PriceLabs** (one call at a time): `get_user_logs` (listing, 15-16 Dec): **36 entries, all Reyhan's** (§10). Plus the raw price and listing files for 15 and 16 Dec.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), **07:07:45Z-07:13:03Z**, 57 searches (48 tight, 9 wide). One JSON per search is in `ch16/air/*.json` with URL, dates, search guests and timestamp. "Room" = first price line minus cleaning, before taxes.
- **`channel_checks.csv` (16 Dec)**: copied forward from 15 Dec, then 59 Airbnb rows appended under `flock .channel_checks.csv.lock` (55 + 4 late wide rows).
- **Booking.com live: NOT CHECKED.** One plain search (Mile End, 10-13 Jan, search guests 2) at **07:07:52Z** returned HTTP 202 with an AWS WAF challenge (`ch16/bk/search.html`, 8,859 bytes). I did not try to get past it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403, vrbo.com/12038157, 07:13:19Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/ch16/`. Scripts: `.../ch16s/`. Card summary: `ch16s/summ.txt`.)

### 1. Hidden Airbnb layers (a-airbnb-rules), day 48: new P20 booking

**New: P20 Waterford Court, Airbnb, 8-16 Jan, 8 nights.**
- Created **15 Dec 16:29** (Smoobu clock = GMT). Lead 24.
- Smoobu price elements:
  - Base £1,139.84 (£142.48/n).
  - Cleaning £150.
  - Commission £199.93 (15.5% of £1,289.84, the Airbnb host-only fee).
  - Payout £1,089.91.
- **Price at booking:** 194 / 195 / 180 / 186 / 192 / 199 / 208 / 217 = **£1,571** (Smoobu 15 Dec 07:05Z = PriceLabs).
  - P20's last push before the booking was **14 Dec 18:42:48Z** (15 Dec listing_data). The next one was 15 Dec 23:52:12Z, after the booking.
  - The logs show no P20 edit during the day on 15 Dec.
  - So £1,571 is the price in force. One caveat: listing_data only keeps the latest push, so a daytime refresh cannot be fully ruled out.
- **Paid = 0.7256 x £1,571.**

| Step | Factor | Room | Cut |
|---|---|---|---|
| Smoobu / PriceLabs at booking | 1.000 | £1,571.00 | - |
| Policy expectation (Weekly 15%) | 0.850 | £1,335.35 | paid is **-14.6% (-£195.51)** |
| Hidden 0.9 (lead 24 is inside the ~57-day window) | 0.900 | £1,201.82 | **-£133.54** |
| Card today for the same length and similar lead: P20 16-23 Jan (7 n) and 16-24 Jan (8 n), lead 31 | 0.765 | = £1,201.82 | (hidden 0.9 + Weekly; no last-minute line on 7+ night cards) |
| **Off-card residual** | **0.948** | **£1,139.84 paid** | **-£61.98 (estimate)** |

- **Decomposition: policy weekly -15%, then hidden 0.9, then about 5.2% more that no card shows.**
  - Airbnb Last-minute 15% does not explain it: 0.9 x 0.85 x 0.85 = £1,021.57, which is £118 too low.
  - "Weekly + Last-minute, no hidden 0.9" (£1,135.05) is £4.79 off.
  - "Hidden 0.9 x Weekly x 0.95" (£1,141.72) is £1.88 off.
  - **No standard layer fits to the penny.**
  - Candidates for the 0.948: Airbnb's graded last-minute step (cards show 5% at lead 28, not at 24), a special offer, a P20 Smoobu Airbnb rule, or a price change on 15 Dec that was not captured. All are NOT CHECKED: the Airbnb reservation breakdown and thread have not been seen.
  - Early-booking does not apply: it starts at lead 58.
- `booked_price` does not keep the at-booking price. P20 9-14 Jan `booked_price` reads 184 / 180 / 180 / 180 / 185 / 184. The at-booking prices were 195 / 180 / 186 / 192 / 199 / 208. Today's price is 229 / 203 / 214 / 220 / 229 / 229 (+12% on 8-15 Jan after the booking).

**a-airbnb-rules ledger:**
- Method:
  - The hidden-0.9 share is Smoobu x stay-discount factor x (1 - 0.9). This is the same method as for EW13 on 12 Dec.
  - Any residual goes to the estimates.
- P20 8-16 Jan adds **+£133.54 to confirmed**: the hidden 0.9 is shown on today's card at the same length of stay.
- It also adds **+£61.98 as an estimate** (the off-card 0.948).
- **New totals: £5,137.10 confirmed / £6,552.76 including estimates** (was £5,003.56 / £6,357.25).
- If the caller keeps yesterday's stricter rule (add to confirmed only when the fit is exact to the penny), the totals are **£5,003.56 / £6,552.76**.

**Cut-off: still lead 57 yes / 58 no.** P12, search guests 2, 07:07:53Z-07:08:04Z:

| Check-in (lead) | Room / Smoobu | Visible line | Effective |
|---|---|---|---|
| 10 Feb (56) | 0.900 (£583.20 / £648) | none | 0.900 |
| **11 Feb (57)** | **0.900** (£600.30 / £667) | none | 0.900 |
| **12 Feb (58)** | **1.000** (£674 / £674) | Early booking -£32.85 (4.9%) | 0.951 |
| 13 Feb (59) | 1.000 (£664 / £664) | Early booking -£65.40 (9.8%) | 0.902 |

Other steps, unchanged:
- Lead 0 = 0.850 with the hidden 0.9 skipped: P12 16-19 Dec, P20 16-18 Dec.
- Lead 0 = 0.800 on EW13 / EW19 (Special offer only).
- Lead 1-26 = 0.765.
- Lead 32 = 0.900 (P13 17-20 Jan).

### 2. New Booking.com booking: P12 20-28 Dec, after the handback

**Smoobu record:**
- Created **15 Dec 23:29** (GMT). Lead 5, 8 nights.
- Base **£1,498.33** (£187.29/n, incl. VAT £249.72).
- **Cleaning £150**: the price elements have a cleaning line (total £1,648.33), so the "no cleaning line" in `reservations.csv` is a column gap only.
- Commission **£247.25 = 15.0% of £1,648.33**, standard. No Visibility Booster excess.
- The stay is **after the P12 handback** (`policy.handbacks.P12`: last night 13 Dec; blocked 14 Dec 2026-21 Oct 2027). Booking.com was therefore also selling the post-handback nights.

**Price at booking: uncertain.**
- The 15 Dec 07:05Z Smoobu prices total **£1,902** (216/225/220/224/236/250/255/276), so paid = **0.788x**.
- But Reyhan saved P12 DSOs at **15 Dec 13:27Z**, 10 hours before the booking: 21-23 Dec +5%, 24 Dec +10%, 25 Dec +10%, 26-27 Dec +5%. The Vrbo copy pushed at 13:32:50Z.
- If the Smoobu listing was pushed then too, the at-booking total was about **£2,011** (estimate: 07:05Z prices x those DSOs), and paid = **0.745x**.
- The 23:54:19Z push has overwritten the earlier push time, so this is NOT CHECKED.

**Which plan or promotion fits (estimate only; extranet NOT CHECKED, WAF 07:07:52Z).** Standard = ceil(Smoobu x 1.15) per night:

| Basis | Standard | Paid / Standard | Closest stacks |
|---|---|---|---|
| £1,902 (07:05Z) | £2,191 | 0.684 | **Monthly -20% x one 10% promotion (Mobile, Genius L1 or Last Minute 10%) x -5% occupancy = £1,498.64 (31p off)**; Weekly -15% x a 15% promotion (Genius L2/3 or Last Minute 15%) x -5% occupancy = £1,503.85 |
| ~£2,011 (13:27Z DSOs pushed) | ~£2,317 | 0.647 | Monthly x a 15% promotion x -5% occupancy = £1,496.78; Monthly x 10% x 10% = £1,501.42 |

- The best fits use the **Monthly plan on an 8-night stay**. This repeats the Barking finding (`policy.booking_monthly_rate_issue_24oct`: the Monthly plan's 28-night minimum is not enforced).
- The alternative is Weekly + a 15% promotion + occupancy. Mile End kept Genius Level 2&3 (15%) on 25 Oct, per policy.
- Both fits are **estimates**.
- Check: Booking.com extranet > Mile End > Reservations > this stay > rate plan and "promotions applied".

**Booking.com since 24 Oct** (`reservations.csv`, mapped; P04 20-23 Nov triplicate counted once; `ch15s/bk24.py`):

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **16 Dec, continuing** | **35, £28,417.84** (was 34, £26,919.51) | **19, £16,412.24** (was 18) | 16, £12,005.60 (**42.2%** of £; was 44.6%) |
| **16 Dec, handback-aware** | **33, £25,066.44** (unchanged) | **17, £13,060.84** | 16, £12,005.60 (47.9%) |

- This is the first Booking.com booking since 8 Dec. It is post-handback, so the handback-aware view does not change.

### 3. P12 Mile End: still sold on Airbnb, tonight included (day 13)

Smoobu 2699998 has 16-19 Dec open (246 / 262 / 274 / 285, **min 2**). 20-27 Dec is now booked (Booking.com) and 28 Dec-5 Jan was already booked. Airbnb 1414703602412646285, search guests 2:

| Stay (lead) | Smoobu | Room after | x Smoobu | Source |
|---|---|---|---|---|
| **16-19 Dec (0, tonight)** | £782 | **£664.70** (Last-minute -£117.30) | 0.850 | p12t_1619dec 07:07:45Z, p12w_1619dec 07:10:49Z |
| **17-19 Dec (1), 2 nights** | £536 | **£410.04** (Last-minute -£72.36) | 0.765 | p12t_1719dec 07:07:47Z |
| 20-23 Dec | booked | not offered | - | p12t_2023dec 07:07:49Z, p12w_2023dec 07:11:02Z |
| 10-13 Jan (25) | £624 | £477.36 | 0.765 | p12t_1013jan 07:07:51Z |

- **17-19 Dec is +20%** (213/231/235 to 262/274/285). The only P12 log entry on those dates is Reyhan's **15 Dec 23:53:47Z DSO 16-19 Dec with min 2 and no price value** (plus the Vrbo copy). So:
  - the 14 Dec -5% is gone;
  - the min 3 to 2 change is Reyhan's;
  - the rise itself comes from the engine (most likely occupancy after the 20-28 Dec booking; estimate).
- Reyhan also set P12 **10-14 Jan and 17-21 Jan min 2** (23:53:56Z / 23:54:02Z, +Vrbo). These are post-handback DSOs: **confirm or revert**.
- Settings:
  - Smoobu > Calendar > 2699998: re-block from 16 Dec, except the booked 20 Dec-5 Jan.
  - Airbnb 1414703602412646285 > Calendar: close.
  - Booking.com extranet > Mile End > Calendar: close.
  - Or update `policy.handbacks.P12` if P12 continues.

### 4. Scott Ellis (3588993; Airbnb 1823298025501355473)

**a) Special offer 20% (day 25): still 0.72 on every card.** Search guests 4; tight 07:09:14Z-07:09:26Z, wide 07:11:48Z.

| Stay | Smoobu 16 Dec (15 Dec) | Room after Special offer | x Smoobu | Gap vs Smoobu | Card vs 15 Dec |
|---|---|---|---|---|---|
| 17-20 Dec | **£1,217** (£1,318) | £876.24 | 0.720 | -£340.76 | -7.7% |
| **29 Dec-2 Jan** | **£2,768** (£2,931) | **£1,992.96** | 0.720 | **-£775.04** | -5.6% |
| **29 Dec-3 Jan** (5 n) | **£3,371** (£3,544) | **£2,427.12** | 0.720 | **-£943.88** | -4.9% |
| **30 Dec-3 Jan** | **£2,717** (£2,843) | **£1,956.24** | 0.720 | **-£760.76** | -4.4% |
| 31 Dec-3 Jan | £2,084 (£2,109) | £1,500.48 | 0.720 | -£583.52 | -1.2% |
| 1-3 Jan | £1,219 (£1,235) | £877.68 | 0.720 | -£341.32 | -1.3% |
| 24-28 Jan | £1,194 (£1,217) | £859.68 | 0.720 | -£334.32 | -1.9% |

- The wide 31 Dec-3 Jan search (07:12:05Z) did not show the card, but the tight search did. Tight is the reference.

**b) NYE after 30 Dec -14%, and 17-20 Dec -6/-7%: these are not DSO edits.**
- The 15-16 Dec logs contain **no Scott Ellis entry**.
- The new prices came with the **15 Dec 07:46:37Z push** (no user log behind it).
- The cuts:
  - 29 Dec: 701 to 654.
  - **30 Dec: 734 to 633 (-13.8%)**.
  - 31 Dec: 874 to 865.
  - 17 / 18 Dec: 411 / 426 to 377 / 388.
- On Airbnb they stack under 0.72. 30 Dec-3 Jan is now £1,956.24 for a NYE 4-night stay (£489/n).
- **PriceLabs and Smoobu now differ on 17-18 Dec:**
  - PriceLabs `price` is 382 / 402.
  - Smoobu (and the card) is 377 / 388.
  - Scott Ellis has not been pushed since 07:46Z on 15 Dec (t-pl-push-1811).
- Corentin: **confirm or revert** the NYE level.
- Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer.

**c) The +£15 per stay (t-seg-fee-1312), day 4: still there.**
- Every line = 0.9 x Smoobu + **£165**. Example, 17-20 Dec: £1,095.30 + £165 = £1,260.30.
- Which fee it is: NOT CHECKED. Check Airbnb 1823298025501355473 > Pricing > Fees.

**d) Booking.com 3-24 Jan (carried):**
- Smoobu: room £3,828.68 incl. VAT, £150 cleaning, total £3,978.68, £182.32/n, commission £596.80.
- Promotions: NOT CHECKED (WAF).

### 5. t-p04-doublebook, day 47: 1455 still sells booked P04 nights, including tonight

P04 (3562176) checks in today (16-20 Dec booked). Search guests 2, tight 07:09:55Z-07:10:10Z, wide 07:12:49Z-07:13:03Z:

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **16-19 Dec (tonight)** | **booked** | **£646.85** (was £594.06 on 15 Dec) | not offered |
| **17-19 Dec** | **booked** | **£438.77** | not offered |
| **2-5 Jan** | **booked** | **£599.41** (same) | not offered |
| **2-4 Jan** | **booked** | **£451.77** (same) | not offered |
| **20-22 Dec (2 n)** | open, 171+173 = £344, **min 2** | not offered | **£263.15** (0.765; £129 cleaning) |
| 20-23 Dec | open £516 | not offered | £394.73 (0.765) |
| 4-7 Jan | open £403 | £561.16 (same) | £308.29 (0.765) |

- 1455 still offers nights that are booked on the synced listing, tonight included. It is the same flat, so a booking here would be a double booking.
- The 16-19 Dec card rose £52.79, so someone or something touched the 1455 calendar or pricing. It is still not blocked.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block 16-20 Dec and 24 Dec-4 Jan now. Then block all, or unlist and map to 3562176.
- **P04 20-23 Dec min 2 comes from Reyhan's DSO of 15 Dec 23:51:48Z (-2%, min 2).**
  - A 2-night stay (20-22 Dec) is on sale at £263.15.
  - It conflicts with `policy.listing_facts.P04.min_stay_rule` (never under 3 nights): **confirm or revert**.
  - 22-23 Dec min 2 (yesterday's item) is folded into the same DSO.

### 6. The +15% markup check (t-bcom-markup-2511): still 0 of 5

Booking.com is behind the WAF (07:07:52Z), so nothing is verified. For a screenshot, Standard should be ceil(today's Smoobu x 1.15):

| Flat / night | Smoobu | Standard |
|---|---|---|
| P06 24 Dec (policy block) | £366 | **£421** |
| P06 25 Dec | £389 | **£448** |
| Scott Ellis 30 Dec | £633 | **£728** |
| Scott Ellis 31 Dec | £865 | **£995** |
| P20 26 Dec | £516 | £594 |
| P11 23 Dec | £233 | £268 |

Derived plans = Standard x 0.90 (NR) / 0.85 (Weekly) / 0.80 (Monthly) / 0.82 (NR Weekly).

### 7. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

**Basis:**
- Smoobu `reservations.csv`, channel Airbnb, by `booked_on`, mapped refs.
- Last 14 = **2-15 Dec**; prior 14 = **18 Nov-1 Dec**.
- Paid = room before cleaning, extra-guest fees and commission (`ch15s/air14.py`).
- SEG and EW come from Smoobu price elements (`ch16/smoobu_ap16.json`). This read includes departed stays.
- The unsynced P04 1455 is NOT CHECKED.

| Ref | Last 14: bookings / nights / £ / £ per night | Prior 14: bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | **0** | 5 / 20 / £2,492.15 / £124.61 (+1 cancelled, 3 n, £338.12) |
| P05 | 2 / 14 / £3,404.88 / £243.21 | 0 |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.62 | 3 / 10 / £2,230.46 / £223.05 |
| P13 | 1 / 7 / £773.06 / **£110.44** | 0 |
| **P20** | **2 / 15 / £2,115.20 / £141.01** (new: 8-16 Jan £142.48) | 2 / 4 / £1,140.55 / £285.14 (+1 cancelled, 1 n, £343.33) |
| **Portfolio (mapped)** | **6 / 44 / £8,378.14 / £190.41** | **10 / 34 / £5,863.16 / £172.45** (+2 cancelled, 4 n, £681.45) |
| **SEG (Scott Ellis 3588993)** | **0** | 2 / 8 / £2,662.56 / £332.82 |
| **EW (Eagle Wharf 13+19)** | 4 / 24 / £3,696.12 / £154.01 | 1 / 5 / £884.16 / £176.83 |
| All incl. SEG + EW | 10 / 68 / £12,074.26 / £177.56 | 13 / 47 / £9,409.88 / £200.21 |

- **Mapped:** bookings 10 to 6 (-40%); nights +29.4%; £ +42.9%; £ per night +10.4%.
  - The new P20 stay (£142.48/n) pulls the average down.
  - P13 (£110.44) and P20 (£141.01) are still the lowest.
- **SEG:** no Airbnb booking for 17 days (the last one was 29 Nov).
- **EW:** EW13 29 Dec-3 Jan (made 1 Dec) rolled into the prior window, so EW is 4 vs 1. All EW stays are at 0.72.
- **Paid vs PriceLabs after stay discounts, Airbnb bookings made after 21 Oct. New: P20 8-16 Jan.**
  - PriceLabs £1,571 x 0.85 = £1,335.35 expected. Paid £1,139.84 = **0.854 of expected (-£195.51, -14.6%)**.
  - That is unexplained by policy (§1).
  - It is in line with every other post-21 Oct Airbnb booking: 0.72-0.765 x Smoobu on short stays, and 0.585-0.726 on weekly stays.

### 8. EW13 16 Dec, EW19 NYE, P20 capacity and January, P13 Monthly 25%

**EW13 16 Dec (£400, min 1): tonight, still open, still discounted.**
- Airbnb 1830618525454456201, search guests 2, tight 07:09:30Z and wide 07:12:24Z.
- 16-17 Dec line £550.00 = £400 + £150 (lead 0, no hidden 0.9). Special offer -£80.00. **Room after £320.00 (-£80 vs £400).** Guest total £470.
- Not booked overnight. Confirm or revert the £400 orphan price.
- EW19 16-17 Dec is not offered (min 3: correct).
- EW19 16-19 Dec is on sale at £516.00 (0.80 of £645, lead 0).

**EW19 NYE** (1831296715867275872, search guests 2, 07:09:37Z-07:09:40Z):
- **30 Dec-3 Jan: Smoobu £1,128 (£1,141) to room £812.16** (0.72, gap **-£315.84**).
- 31 Dec-4 Jan: £972 (£989) to £699.84 (-£272.16).
- EW19 31 Dec -5% is from the engine (the only EW19 log entry is 15-17 Dec -2% min 3, at 23:49:09Z).
- EW13 is correctly not offered on NYE (booked 29 Dec-3 Jan).
- EW13 / EW19 January (3-6, 10-13 Jan) are at the £165 floor: £356.40-£362.88 room (0.72).

**P20 Waterford Court** (1791529331262420081):
- **Capacity, day 28: not changed.** 26-27 Dec is offered at **6** search guests (07:08:13Z). The line is £584.74 = £394.74 + £150 + **£40 extra guest**.
  - Policy max is 4. Setting: Airbnb 1791529331262420081 > Guests 4 (Corentin: confirm or revert).
- **January cards after the +15% (engine; P20 has no % DSO on these dates).** Reyhan's 23:51:13Z DSO on 5-7 Jan only sets min 2.

| Stay (lead) | Smoobu 16 Dec (15 Dec) | Room after | x Smoobu | Card vs 15 Dec |
|---|---|---|---|---|
| 3-6 Jan (18) | **£710** (£607) | **£543.14** (Last-minute -£95.86) | 0.765 | **+17.0%** (was £464.35) |
| 3-8 Jan (5 n) | £1,189 | £909.58 | 0.765 | new |
| 5-7 Jan (2 n, min 2 by Reyhan) | £491 | £375.62 | 0.765 | new |
| 8-16 Jan | booked | not offered (tight 07:09:05Z, wide 07:11:19Z) | - | correct |
| 16-23 Jan (7 n, lead 31) | £1,513 | £1,157.43 (Weekly -£204.27) | 0.765 | new |
| 16-24 Jan (8 n) | £1,744 | £1,334.14 | 0.765 | new |
| 16-18 Dec (0) | £535 | £454.75 | 0.850 | - |
| 26-27 Dec (1 n) | £516 | £394.74 | 0.765 | -0.4% |

**P13 Monthly 25% (t-p13-monthly25-0512): still live on 3064856.**
- 3-31 Jan, search guests 4, 07:10:17Z: Monthly **-£1,225.50 = 25.0% of £4,902**. That is **-£245.10 vs policy 20%**. Guest total £3,707.88 after Airbnb monthly savings -£118.62.
- 3090701: -£949.40 = 20.0% of £4,747.
- Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- Other P13 cards (both twins, 0.765): 3-10 Jan (7 n) £904.99 / £910.32; 3-6 Jan £390.91 / £393.20; 11-14 Jan £382.49 / £384.79. 17-20 Jan (lead 32): £480.60 / £453.60 (0.900).

**P05 single nights** (search guests 6):
- 21-22 Dec: Smoobu **£1,988, min 1** (orphan) to £1,520.82 (0.765).
- 29-30 Dec: £2,427 min 1 to £1,856.65 (0.765).
- 4-11 Jan (7 n): £2,284.27 (0.765).

**P06** (policy block, numbers only): 24-27 Dec is not offered (07:10:40Z).

### 9. Discount stacking seen (16 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 1-26 | hidden 0.9 + Last-minute 15% | **0.765** (P04 1657, P05, P12, P13, P20) |
| Airbnb, lead 0 | Last-minute 15% only | 0.850 (P12, P20) |
| Airbnb, lead 29-57 | hidden 0.9 | 0.900 (P12, P13) |
| Airbnb, lead 58+ | Early booking 4.9% / 9.8% | 0.951 / 0.902 |
| Airbnb, 7-8 n (P05, P13, P20) | hidden 0.9 + Weekly 15% | 0.765 |
| Airbnb P13 3064856 / 3090701, 28 n | Monthly 25% / 20% (+ Airbnb monthly savings) | 0.750 / 0.800 host side |
| Airbnb Scott Ellis, EW13, EW19 | hidden 0.9 + Special offer 20% (+£15 per stay on SEG) | **0.720** (0.800 at lead 0) |
| **Airbnb paid, P20 8-16 Jan (new)** | hidden 0.9 + Weekly 15% + off-card ~5.2% (estimate) | **0.726** |
| Airbnb paid, P13 15-22 Dec (carried) | hidden 0.9 + Weekly + Last-minute + Smoobu -10% within 14 days (estimate) | 0.585 |
| **Booking.com paid, P12 20-28 Dec (new)** | Standard (+15%) x Monthly or Weekly plan x 10-15% promotion x -5% occupancy (estimate) | **0.788 of Smoobu** (0.684 of Standard) |
| Booking.com paid, Scott Ellis 3-24 Jan (carried) | Standard x Weekly x promotions of about 31% (estimate) | 0.674 |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED live (WAF) |

### 10. Reyhan's 15 Dec edits (36 log entries): confirm or revert

`get_user_logs` (listing, 15-16 Dec): all 36 entries are Reyhan's, in two batches: **13:27Z** (P12, +Vrbo) and **23:49-23:54Z** (the rest). They came from **three different IP addresses**: one for the 13:27Z batch, and two alternating within the 23:49-23:54Z batch. Addresses are not printed.

| Flat | Edits | Channel effect |
|---|---|---|
| **P12 2699998 (post-handback)** | 13:27Z: 21-23 Dec +5% min 3, 24 Dec +10%, 25 Dec +10%, 26-27 Dec +5% min 2. 23:53-23:54Z: 16-19 Dec min 2, 10-14 Jan min 2, 17-21 Jan min 2 (+Vrbo copies) | Booking.com sold 20-28 Dec after the 13:27Z edits; Airbnb sells 16-19 Dec |
| **P04 3562176** | 20-23 Dec -2% **min 2** (23:51:48Z) | 2-night stay on Airbnb at £263.15; conflicts with the min-3 rule |
| P20 3547481 | 15-17 Dec min 2; 5-7 Jan min 2; 28-30 Jan min 2 (no % change) | 5-7 Jan offered at £375.62 |
| P11 3064196 | 15-18 Dec -2%; 23-25 Dec +2%; 3-7 Jan -3%; 10-14 Jan -2%; all min 2 (+Vrbo) | Booking.com only: NOT CHECKED |
| P13 3064856 (+3090701, +Vrbo) | 3-7 Jan -2% min 2; 10-14 Jan -2% min 2 | On the cards (0.765) |
| P06 3288517 (policy block) | 16 Dec +10% min 1; 24 Dec +5% min 3; 25-26 Dec +10% min 2 | numbers only |
| EW19 3593001 | 15-17 Dec -2% min 3 | - |

- **The "min 3 to 2" steps on 3-21 Jan are Reyhan's DSOs, not a lead-time rule.** That covers P11, P13, P12 and P20 (above).
- **No log entry for Scott Ellis or EW13.** Their 15 Dec 07:46Z push has no user action behind it.

### 11. Parity table

- Expected = Smoobu x policy (Airbnb 0%; weekly 15% at 7+ n; monthly 20% at 28+ n).
- Displayed = room after visible discounts, before taxes, excluding cleaning unless stated.
- Source = `ch16/air/<tag>.json` and the matching 16 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P20** | Airbnb (paid) | **8-16 Jan, 8 n (24)** | - | £1,571 (15 Dec) | £1,335.35 | **£1,139.84** paid | **-14.6% (-£195.51)** | **FLAG** | Smoobu price elements 07:06:42Z; 15 Dec rates |
| **P12** | Booking.com (paid) | **20-28 Dec, 8 n (5)** | - | £1,902 (07:05Z 15 Dec; ~£2,011 if the 13:27Z DSOs pushed) | Weekly £1,862.35 (Standard £2,191 x 0.85) | **£1,498.33** incl. VAT | **-19.5% (-£364.02)** vs Weekly; 0.788x Smoobu | FLAG (promotions, size only) + post-handback | Smoobu price elements 07:06:42Z |
| **Scott Ellis** | Airbnb | 17-20 Dec / **29 Dec-2 Jan / 29 Dec-3 Jan / 30 Dec-3 Jan** / 31 Dec-3 Jan / 1-3 Jan / 24-28 Jan | 4 | £1,217 / £2,768 / £3,371 / £2,717 / £2,084 / £1,219 / £1,194 | same | £876.24 / **£1,992.96 / £2,427.12 / £1,956.24** / £1,500.48 / £877.68 / £859.68 (+£15/stay) | -28.0% each | FLAG | se_t1720dec 07:09:14Z ... se_t2428jan 07:09:26Z; sew_2902jan 07:11:48Z |
| **EW13** | Airbnb | **16-17 Dec (0, tonight)** / 20-23 Dec / 3-6 / 10-13 Jan | 2 | £400 / £560 / £495 / £495 | same | **£320.00** / £403.20 / £356.40 / £356.40 | -20.0% / -28.0% x3 | FLAG | ews_1617dec 07:09:30Z, ewsw_1617dec 07:12:24Z, ews_2023dec 07:09:34Z, ews_0306jan 07:09:41Z, ews_1013jan 07:09:47Z |
| **EW19** | Airbnb | 16-19 Dec (0) / **30 Dec-3 Jan** / 31 Dec-4 Jan / 3-6 / 10-13 Jan | 2 | £645 / £1,128 / £972 / £504 / £495 | same | £516.00 / **£812.16** / £699.84 / £362.88 / £356.40 | -20.0% / -28.0% x4 | FLAG | ews_1619dec 07:09:32Z, ews_3003jan 07:09:37Z, ews_3104jan 07:09:40Z |
| **P12** | Airbnb | **16-19 Dec (0)** / **17-19 Dec (1)** / 10-13 Jan (25) | 2 | £782 / £536 / £624 | not for sale (post-handback) | **£664.70 / £410.04** / £477.36 | -15.0% / -23.5% x2 | FLAG (+ post-handback) | p12t_1619dec 07:07:45Z, p12w_1619dec 07:10:49Z, p12t_1719dec 07:07:47Z, p12t_1013jan 07:07:51Z |
| P12 | Airbnb | 20-23 Dec | 2 | booked | not for sale | not offered | n/a | OK | p12t_2023dec 07:07:49Z, p12w_2023dec 07:11:02Z |
| P12 | Airbnb | 10-13 / 11-14 Feb (56/57) | 2 | £648 / £667 | same | £583.20 / £600.30 | -10.0% each | FLAG | p12t_1013feb 07:07:53Z, p12t_1114feb 07:07:57Z |
| P12 | Airbnb | 12-15 / 13-16 Feb (58/59) | 2 | £674 / £664 | same | £641.15 / £598.60 | -4.9% / -9.8% (Early booking, visible) | OK (visible) | p12t_1215feb 07:08:01Z, p12t_1316feb 07:08:04Z |
| **P20** | Airbnb | 16-18 Dec (0) / 26-27 Dec / **3-6 Jan** / 3-8 Jan / 5-7 Jan | 2 | £535 / £516 / £710 / £1,189 / £491 | same | £454.75 / £394.74 / **£543.14** / £909.58 / £375.62 | -15.0% / -23.5% x4 | FLAG | p20t_1618dec 07:08:07Z, p20t_2627dec 07:08:11Z, p20t_0306jan 07:08:15Z, p20t_0308jan 07:08:24Z, p20t_0507jan 07:08:34Z |
| P20 | Airbnb | 16-23 Jan (7 n) / 16-24 Jan (8 n) | 2 | £1,513 / £1,744 | £1,286.05 / £1,482.40 | £1,157.43 / £1,334.14 | -10.0% each | FLAG | p20t_1623jan 07:08:41Z, p20t_1624jan 07:08:53Z |
| P20 | Airbnb | 26-27 Dec | **6** | £516 | not for sale (max 4) | £434.74 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:08:13Z |
| P20 | Airbnb | 8-16 Jan | 2 | booked | not for sale | not offered | n/a | OK | p20t_0816jan 07:09:05Z, p20w_0816jan 07:11:19Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,902 | £3,921.60 | £3,676.50 host side (£3,707.88 guest) | **-6.25% (-£245.10)** | **FLAG** | p13t_0331jan 07:10:17Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,747 | £3,797.60 | £3,797.60 host side | 0.0% | OK | p13t_0331jan 07:10:17Z |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n (18) | 4 | £1,183 / £1,190 | £1,005.55 / £1,011.50 | £904.99 / £910.32 | -10.0% each | FLAG | p13t_0310jan 07:10:13Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 / 11-14 / 17-20 Jan | 4 | £511 / £500 / £534; £514 / £503 / £504 | same | £390.91 / £382.49 / £480.60; £393.20 / £384.79 / £453.60 | -23.5% / -23.5% / -10.0% | FLAG | p13t_0306jan 07:10:21Z, p13t_1114jan 07:10:25Z, p13t_1720jan 07:10:28Z |
| P05 | Airbnb | **21-22 Dec (1 n)** / 29-30 Dec (1 n) / 4-7 Jan | 6 | £1,988 / £2,427 / £1,258 | same | £1,520.82 / £1,856.65 / £962.37 | -23.5% each | FLAG | p05t_2122dec 07:10:32Z, p05t_2930dec 07:10:34Z, p05t_0407jan 07:10:36Z |
| P05 | Airbnb | 4-11 Jan, 7 n | 6 | £2,986 | £2,538.10 | £2,284.27 | -10.0% | FLAG | p05t_0411jan 07:10:38Z |
| P04 1657 | Airbnb | **20-22 Dec (2 n, min 2)** / 20-23 Dec / 4-7 Jan | 2 | £344 / £516 / £403 | 20-22: not for sale under the min-3 policy; others same | **£263.15** / £394.73 / £308.29 | -23.5% x3 | FLAG (min 2) | p04_2022dec 07:10:04Z, p04w_2022dec 07:13:03Z, p04_2023dec 07:10:06Z, p04_0407jan 07:10:10Z |
| **P04 unsynced 1455** | Airbnb | **16-19 / 17-19 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£646.85 / £438.77 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1619dec 07:09:55Z, p04w_1619dec 07:12:49Z, p04_1719dec 07:09:57Z, p04_0205jan 07:09:58Z, p04w_0205jan 07:12:55Z, p04_0204jan 07:10:02Z |
| P04 1455 | Airbnb | 4-7 Jan | 2 | open £403 | n/a (unsynced) | £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04_0407jan 07:10:10Z |
| P06 | Airbnb | 24-27 Dec | 2 | £1,165 | (policy block) | not offered | n/a | numbers only | p06t_2427dec 07:10:40Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:07:52Z | - | - | ch16/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 07:13:19Z / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. Largest vs Smoobu:

| Item | Gap |
|---|---|
| Scott Ellis 29 Dec-3 Jan | **£943.88** |
| Scott Ellis 29 Dec-2 Jan | **£775.04** |
| Scott Ellis 30 Dec-3 Jan | £760.76 |
| Scott Ellis 31 Dec-3 Jan | £583.52 |
| P05 29-30 Dec (1 n) | £570.35 |
| P05 21-22 Dec (1 n) | £467.18 |
| **P12 Booking.com 20-28 Dec (realised, vs Weekly)** | **£364.02** |
| Scott Ellis 17-20 Dec | £340.76 |
| EW19 30 Dec-3 Jan | £315.84 |
| P13 3064856 monthly excess | £245.10 |
| **P20 8-16 Jan (realised, vs policy)** | **£195.51** |

### 12. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.850 / 0.800 / 0.765 / 0.720 | £90.00 / £85.00 / £80.00 / £76.50 / £72.00 | £76.05 / £71.83 / £67.60 / £64.64 / £60.84 |
| **Airbnb P20 8-16 Jan (paid, 0.726)** | **£72.56** | **£61.31** (15.5%) |
| Airbnb P13 15-22 Dec (paid, 0.585, carried) | £58.52 | £49.45 |
| **Booking.com P12 20-28 Dec (paid, 0.788, incl. VAT)** | **£78.78** | **£66.96** (15%) |
| Booking.com Scott Ellis 3-24 Jan (paid, carried) | £67.42 | £57.31 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics.warnings` is empty.
- The model ordering holds: Vrbo > Booking.com > Direct > Airbnb on net.
- On realised bookings, Booking.com P12 (£66.96) still nets more than the new Airbnb P20 (£61.31) per £100 of Smoobu.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo blocked; no direct URL).

**`rate_leak_next_30`:**
- Top-level `rate_leak_next_30` is `null` in today's pack. The figures below are the per-property values. VAT-corrected = Booking.com nights x 1.2 (`ch16s/vat16.py`).
- **Caveat: the expected side is PriceLabs `booked_price`, and it rolls forward on booked nights.**
  - It changed on **91 of 101** nights that were booked on both days.
  - For the two new stays it is neither the at-booking price nor today's price. P20 9-14 Jan `booked_price` is 180-185, against 180-208 at booking and 203-229 today.
  - Read these figures as "paid vs a moving reference", not as the leak at booking.

| Flat | Pack 15 Dec | Pack 16 Dec | VAT-corrected | Notes |
|---|---|---|---|---|
| P04 | -28.9% | -28.4% (12 n) | -28.4% | all Airbnb |
| P05 | -7.3% | -9.1% (16 n) | -9.1% | all Airbnb |
| P06 | -46.7% | -48.6% (13 n) | -44.4% | Airbnb 7 n -50.9%; Booking.com 6 n -34.0%; policy block |
| P11 | -15.2% | -16.2% (10 n) | +0.6% | all Booking.com |
| P12 | null | null (handback-aware) | continuing 15 n -22.7% | Booking.com. Now includes 21-27 Dec of the new stay: `booked_adr` £156.08 = £1,498.33 / 1.2 / 8 |
| P13 | -47.2% | -46.8% (4 n) | -36.2% | 3064856 Booking.com only. **The pack still omits 3090701** (15-22 Dec Airbnb) |
| P20 | -28.2% | **-27.0% (18 n)** | -27.0% | all Airbnb; now includes 9-14 Jan of the new stay |

### 13. Fees and min stay

**Fees:**
- Cards reconcile with these cleaning fees: P04 £142 (3 n) / £129 (2 n), P05 £195, P12 £150, EW13 / EW19 / P13 / P20 £150.
- **Scott Ellis £165 per stay (+£15; which fee: NOT CHECKED).**
- P20 adds £40 at 6 search guests.
- **P12 Booking.com 20-28 Dec carries £150 cleaning in Smoobu price elements.** `reservations.csv` has an empty cleaning cell for it.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay (Smoobu vs cards):**
- **P04 20-23 Dec min 2** (Reyhan 15 Dec 23:51:48Z): the 2-night 20-22 Dec stay is offered. Policy is min 3: confirm or revert.
- **P12 16-19 Dec min 2** (Reyhan 23:53:47Z): the 2-night 17-19 Dec stay is offered (post-handback).
- **P20 5-7 Jan min 2** (Reyhan 23:51:13Z): the 2-night stay is offered. P20 26 Dec min 1 is offered.
- EW13 16 Dec min 1: offered. EW19 16 Dec min 3: 1 night not offered.
- P05 21 Dec and 29 Dec min 1: single nights offered at £1,988 / £2,427 Smoobu.
- SEG 29-30 Dec min 4 and 31 Dec min 3: consistent with the cards.
- Booking.com plan minimums: NOT CHECKED. The P12 fit suggests the Monthly plan sold 8 nights (estimate).

### Issues ordered by £ impact

1. **High: Scott Ellis Special offer 20% (day 25) on NYE, now on top of the 15 Dec 07:46Z cut (30 Dec -13.8%).**
   - Cards: 29 Dec-3 Jan £2,427.12 (-£943.88); 29 Dec-2 Jan £1,992.96 (-£775.04); 30 Dec-3 Jan £1,956.24 (-£760.76); 31 Dec-3 Jan £1,500.48.
   - The 15 Dec cut has no user log entry.
   - The same 0.72 applies on EW19 (30 Dec-3 Jan £812.16, -£315.84).
   - Setting: Airbnb 1823298025501355473 / 1831296715867275872 / 1830618525454456201 > Pricing > Discounts > Special offer. Corentin: confirm or revert the SEG NYE level.
2. **High (realised): P12 Booking.com 20-28 Dec, £1,498.33 (£187.29/n), 0.788x Smoobu, -£364.02 vs the Weekly plan. It is post-handback.**
   - Best fit (estimate): the Monthly plan on 8 nights x a 10% promotion x -5% occupancy (31p off); or Weekly + 15% + occupancy.
   - Booked 10 hours after Reyhan's 13:27Z P12 DSOs, so the at-booking price may have been about £2,011.
   - Settings:
     - Booking.com extranet > Mile End > Rate plans > Monthly: check the 28-night minimum is enforced. Promotions: check which ones applied.
     - Close the Booking.com calendar, or update `policy.handbacks.P12`.
3. **Critical: hidden Airbnb layers (a-airbnb-rules), day 48: £5,137.10 confirmed / £6,552.76 including estimates** (+£133.54 confirmed, +£61.98 estimate, from P20 8-16 Jan; was £5,003.56 / £6,357.25).
   - The cut-off holds at lead 57 yes / 58 no.
   - P20 paid 0.726 = hidden 0.9 x Weekly x an off-card 0.948 that is not identified.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules (the ~57-day rule and the last-minute rules). Airbnb 1791529331262420081 > reservation 8-16 Jan > price breakdown (to identify the 0.948).
4. **Critical (Corentin): P12 still sold past the handback on Airbnb (day 13) and now sold on Booking.com too.**
   - Airbnb: 16-19 Dec £664.70 (tonight); 17-19 Dec £410.04 (min 2 by Reyhan 23:53:47Z).
   - Reyhan added post-handback DSOs on 15 Dec (13:27Z and 23:53-23:54Z).
   - Fix: re-block on all channels (Smoobu 2699998 from 16 Dec except 20 Dec-5 Jan; Airbnb 1414703602412646285; Booking.com calendar), or update `policy.handbacks.P12`.
5. **Critical: unsynced 1455 still sells booked P04 nights, including tonight (P04 check-in today), day 47.**
   - 16-19 Dec £646.85 (up from £594.06); 17-19 Dec £438.77; 2-5 Jan £599.41; 2-4 Jan £451.77.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block now.
6. **High: P13 3064856 Monthly 25% vs policy 20%: -£245.10 on 3-31 Jan.** Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%.
7. **High (realised): P20 8-16 Jan paid -£195.51 (-14.6%) vs PriceLabs after the policy Weekly discount.** It is part of item 3. P20 £/night in the last 14 days is £141.01, against £285.14 in the prior 14.
8. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Booking.com since 24 Oct: **35 / 19 / 16 continuing; 33 / 17 / 16 handback-aware**. This is the first Booking.com booking since 8 Dec, and it is post-handback.
9. **Medium: P04 20-23 Dec min 2 (Reyhan 23:51:48Z) is live on Airbnb** (20-22 Dec £263.15). Policy min 3: confirm or revert.
10. **Medium: Airbnb monitoring.**
    - Mapped: 6 vs 10 bookings; £ per night +10.4% (£190.41 vs £172.45).
    - SEG: 0 vs 2 (none for 17 days). EW: 4 vs 1.
11. **Medium: P20 capacity 6, day 28** (+£40 at 6 search guests). Setting: Airbnb 1791529331262420081 > Guests 4.
    - January +15% (engine) passes through at 0.765: 3-6 Jan card £543.14 (+17.0%).
12. **Medium: Scott Ellis +£15 per stay (t-seg-fee-1312), day 4.** Check Airbnb 1823298025501355473 > Pricing > Fees.
13. **Medium: EW13 16 Dec £400 min 1, tonight, room £320 after the Special offer.** It was not booked. Confirm or revert.

Data gaps:
1. Booking.com live NOT CHECKED (AWS WAF 07:07:52Z, not circumvented). This covers:
   - Standard vs Smoobu, derived plans and the +15% check;
   - promotions, plan minimums and same-date ordering;
   - the P12 20-28 Dec plan and promotion fit, and Scott Ellis 3-24 Jan.
2. Vrbo (proxy 403), Agoda (not tried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
3. P12 price at booking:
   - Was the Smoobu listing pushed after Reyhan's 13:27Z DSOs, before the 23:29 booking? NOT CHECKED, because listing_data only keeps the latest push (23:54:19Z).
   - So the reference is £1,902, or about £2,011 (estimate).
4. P20 8-16 Jan: the off-card 0.948 is not identified (no Airbnb reservation breakdown or thread). The £1,571 reference assumes no P20 push between 15 Dec 07:05Z and 16:29.
5. Smoobu channel pricing rules cannot be read through the API.
6. PriceLabs `booked_price` rolls forward (91 of 101 booked nights moved overnight), so `rate_leak_next_30` is "paid vs a moving reference". The top-level pack field is null, and the P13 line omits 3090701.
7. Scott Ellis: PriceLabs 17-18 Dec (382 / 402) differs from Smoobu (377 / 388) because there has been no push since 15 Dec 07:46Z. The cards follow Smoobu.
8. Airbnb monitoring leaves out the unsynced 1455. The wide 31 Dec-3 Jan Scott Ellis search did not return the card (the tight search did).
