## Channel parity

Run date D = 2026-12-08 (Tuesday, GMT). I read `data/policy.json` first and do not re-raise what it settles:
- the 15% weekly / 20% monthly stay discounts;
- Booking.com promotion stacking (size only) and the Visibility Booster;
- the +15% Booking.com markup and the derived rate plans;
- P13 = one flat; the P02/P03/P06/P07 blocks; the P14 setup.

P12's handback is still **not settled** (policy: last night 13 Dec; Smoobu has no block; a-p12-handback-0412 day 5). I show both views.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 8 Dec-28 Feb, fetched **2026-12-08T07:05:19Z** (`ch08/smoobu_rates08.json`). Comparison: 7 Dec 07:05:12Z and 6 Dec 07:04:58Z files.
- **Smoobu GET `/api/reservations`** (amounts, dates, types only; no guest fields kept):
  - modifiedFrom 7 Dec with cancellations, plus `/price-elements`, at 07:05:21Z (`ch08/smoobu_mod08.json`). **5 records:**
    - new P05 Airbnb 12-21 Jan;
    - **EW19 Airbnb now 22-30 Dec** (modified 7 Dec 18:29:58);
    - P12 Booking.com 7-15 Dec (modified 7 Dec 13:17:48) and P12 Booking.com 28 Dec-6 Jan (modified 7 Dec 08:12:30), both with no amount change (`reservations.csv` 7 vs 8 Dec: only the P05 row differs);
    - P11 Booking.com 9-12 Dec (yesterday's, unchanged).
  - per-apartment reads of 2699998, 3562176, 3588993, 3593000, 3593001 and 3166592 (`ch08/smoobu_ap08.json`).
- **PriceLabs** `get_user_logs` (listing, 7-8 Dec): **22 entries, all Reyhan's DSOs, 7 Dec 09:48:10Z-09:57:34Z** (after yesterday's run). They are listed in §7. There is no sync or refresh action in the listing log.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), every page read, **07:07:40Z-07:11:52Z**. There were 53 searches (39 tight, 14 wide), one record per search in `ch08/air/*.json` (URL, dates, search guests, timestamp).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P05 £195, the rest £150.
- **`channel_checks.csv`**: the 8 Dec file did not exist. I copied it forward from 7 Dec and **appended 54 rows** under `flock .channel_checks.csv.lock` (1,496 lines now).
- **Booking.com live: NOT CHECKED.** One plain search (Mile End, 15-18 Dec, search guests 2) at 07:12:41Z returned HTTP 202 with an AWS WAF challenge (`ch08/bk/search.html`). I did not try to get around it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403 on vrbo.com/12038157, 07:12:41Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts in `ch08s/`; card summary `ch08s/summ.txt`.)

### 1. P05 Abbey Rd: new Airbnb 12-21 Jan (9 n) paid 0.585 x Smoobu

**Smoobu price elements (amounts only)**

| Element | £ |
|---|---|
| Base Price (room) | **£1,917.74** (9 n, **£213.08/n**) |
| Cleaning fee | £195.00 |
| Total on record | £2,112.74 |
| Commission | **£327.48 = 15.5% of the total** (Airbnb host fee) |
| "Cancellation Host Fee" / "Cancellation Payout" | £327.48 / £1,785.26 (Smoobu's labels on every Airbnb record; type is "modification of booking", not a cancellation) |

- The booking was created 8 Dec 04:51 (Smoobu clock), before today's 06:48:49Z push. The prices in force were therefore the 7 Dec push: Smoobu 358 / 362 / 369 / 384 / 391 / 357 / 350 / 350 / 356 = **£3,277** (£364.11/n). PriceLabs `booked_price` today shows the same values.
- **Paid vs PriceLabs: -41.5%** (£213.08 vs £364.11 per night).
- **After the policy Weekly 15%** (£3,277 x 0.85 = £2,785.45, £309.49/n): paid is **-31.2% (-£867.71)**.
- **Does the hidden 0.9 apply? Yes.** Check-in is 35 days out, well inside the lead window (§4). A public P05 card today shows exactly that layer:
  - 21-28 Jan, 7 n, search guests 6: room £2,571.30 = **0.900 x Smoobu £2,857**; Weekly -£385.71 (15.0%); room after **£2,185.59 = 0.765**. There is no other line.
  - On the card basis this stay should have paid £3,277 x 0.765 = **£2,506.91**. It paid **£589.17 less (-23.5%)**.
- **Does the ×0.85 recur? Yes, and with an extra 0.9.**
  - Best fit: £3,277 x 0.9 x 0.85 x 0.9 x 0.85 = £1,917.78, **4p above paid** (per-night rounding gives £1,917.79). No other clean combination fits.
  - On the 6 Dec prices (£3,079) no clean product fits.
  - So beyond the card's 0.765 (hidden 0.9 + Weekly 15%), there is a further **0.765 that no public card shows**. On 6-11 Feb it was 0.9 x 0.9 x 0.85; on the 1 Feb added night it was 0.9 x 0.85.
  - All three P05 Airbnb bookings since 4 Dec now carry an off-card 0.85. This is an estimate: the Airbnb guest breakdown is still not seen.
- 18 Oct base-rise recompute (P05): add 9 n / £1,917.74 (made 8 Dec, after the rise) to yesterday's +18 n / +£6,663.21. That gives **+27 n / +£8,580.95**. Group raised: +65 n / +£15,933.38. Like-for-like: handback-aware +36 / +£9,794.21; continuing +46 / +£11,836.31. Same method; for the occupancy agent to confirm.
- On channels: Airbnb P05 12-15 Jan is **not offered** (closed, 07:09:28Z). 2-5 Feb is not offered either, which is consistent with Smoobu min 4 on 2 Feb.

### 2. Eagle Wharf 19: booking extended to 22 Dec; NYE still offered, cheaper

**Smoobu record change (amounts only):** the same record (count unchanged), modified **7 Dec 18:29:58** (Smoobu clock); check-in 23 Dec -> **22 Dec**, out 30 Dec (**8 n**).

| Element | 7 Dec | 8 Dec | Change |
|---|---|---|---|
| Base | £1,180.08 | **£1,333.08** | **+£153.00** (the 22 Dec night) |
| Additional guest fee | £210 | £240 | +£30 |
| Cleaning | £150 | £150 | - |
| Total | £1,540.08 | £1,723.08 | +£183.00 |
| Commission | £238.71 | £267.08 (15.5%) | +£28.37 |
| Payout label | £1,301.37 | £1,456.00 | +£154.63 |

- **The opening:** Reyhan's DSO on EW19 21-22 Dec min stay 2 at **7 Dec 09:57:34Z** (PriceLabs log) came before the extension.
- **The added night paid £153.00 = £200 x 0.9 x 0.85, to the penny.** £200 is the 22 Dec price at the 6 Dec push (PriceLabs `user_price` in the 7 Dec file). The 7 Dec Smoobu rate was £195, and 153/195 = 0.785 does not fit a clean factor.
  - This is the same pattern as the P05 1 Feb added night (£341 x 0.9 x 0.85). The original 7 nights stayed at 0.72 (Special offer 20%, no Weekly).
  - Hidden 0.9 share on the added night: £200 x 0.85 - £153.00 = **£17.00** (penny-exact).
- **22 Dec is now closed in Smoobu** (available 0). On Airbnb, EW19 is not offered 20-23 Dec or 23-26 Dec (07:08:16Z / 07:08:19Z), while EW13 is. 21 Dec is open, min 2, and EW19 18-22 Dec (4 n) is offered.

**NYE is still offered on EW19** (search guests 2, 07:08:22-07:08:26Z):

| Stay | Smoobu 19 (8 Dec) | Card line (incl. £150 cleaning) | Special offer | Room after offer | x Smoobu |
|---|---|---|---|---|---|
| **30 Dec-3 Jan (4 n)** | 314 / 316 / 285 / 268 = **£1,183** (was £1,310) | 4 x £303.68 = £1,214.70 | -£212.94 | **£851.76** (total £1,001.76; was £943.20) | 0.720 |
| 31 Dec-4 Jan (4 n) | £1,063 (was £1,178) | £1,106.70 | -£191.34 | £765.36 | 0.720 |
| 30 Dec-2 Jan (3 n) | £915 | not offered (min 4 on 30 Dec; expected) | - | - | - |

- The NYE nights fell about 10% overnight (the 23 Dec-6 Jan -10% move in the pack). The guest now sees **£851.76, -£331.24 vs Smoobu**.

**EW13** (search guests 2):

| Stay | EW13 Smoobu | Room after offer | Gap | EW19 same stay |
|---|---|---|---|---|
| 15-18 Dec | £636 | £457.92 | -£178.08 | £636 / £457.92 (identical) |
| **18-22 Dec** (4 n, min 4) | **£918** | **£660.96** | **-£257.04** | £918 / £660.96 (identical) |
| 20-23 Dec | £641 | £461.52 | -£179.48 | not offered (22 Dec booked) |
| 23-26 Dec | £734 (Reyhan +10%, min 3 on 24-26 Dec) | £528.48 | -£205.52 | not offered (booked) |
| 30 Dec-3 Jan / 31 Dec-4 Jan | booked | not offered | - | §above |
| 6-9 Jan | £557 | £401.04 | - | £569 / £409.68 |
| 2-5 Feb (lead 56) / 3-6 Feb (57) | £559 / £575 | £402.48 / £414.00 (0.72) | - | identical |
| 4-7 Feb (58) | £592 | £473.60 (**0.80**, offer only) | - | identical |
| 5-8 Feb | £627 | not offered (min 4 on 5 Feb; consistent) | - | not offered |

- The twins are **identical again on every December and February stay tested**; they differ only on 6-9 Jan (Reyhan's EW13 -2% DSO 3-31 Jan).
- Both are still 0.9 x Special offer 20% = **0.72**.

### 3. P12 Mile End: Airbnb still sells from 15 Dec (day 5)

- **Smoobu:** the "Blocked channel" record 14 Dec 2026-29 Jun 2029 is still in its 3 Dec 18:55:26 state; **no block has been re-added.** Open 15-27 Dec (13 n, out 28 Dec): **£3,611**, about **£2,762** to the guest at 0.765 (estimate).
  - Reyhan added a DSO on P12 21-25 Dec at +2%, min 3 (and on the Vrbo copy 12038157) at 7 Dec 09:48:10Z. That is a price edit on post-handback nights.
- **Airbnb: yes, still offered on every stay tested from 15 Dec** (listing 1414703602412646285; search guests 2; tight 07:07:45-07:08:05Z, 07:11:49-07:11:52Z; wide control 15-18 Dec 07:09:30Z, 13 pages, 181 cards, same card):

| Stay (check-in lead) | Smoobu | Card line (incl. £150 cleaning) | Room | Visible discount | x Smoobu |
|---|---|---|---|---|---|
| 15-18 Dec (7) | £767 | 3 x £245.58 = £736.75 | £586.75 | none (last-minute folded in) | 0.765 |
| 17-20 Dec | £820 | £777.30 | £627.30 | none | 0.765 |
| 20-23 Dec | £800 | £762.00 | £612.00 | none | 0.765 |
| 23-26 Dec | £856 | 3 x £268.28 = £804.83 | £654.83 | none | 0.765 |
| 15-22 Dec, 7 n | £1,857 | £1,821.30 | £1,671.30 | Weekly -£250.70 | 0.765 |
| 6-9 Jan | £653 | £737.70 | £587.70 | none | 0.900 |
| 19-22 Jan | £623 | £710.70 | £560.70 | none | 0.900 |
| 2-5 Feb (56) | £651 | £735.90 | £585.90 | none | 0.900 |
| **3-6 Feb (57)** | £660 | £744.00 | £594.00 | none | **0.900** |
| 4-7 Feb (58) | £666 | 3 x £272.00 = £816.00 | £666.00 | Early booking -£33.45 | 1.000 / 0.950 |
| 5-8 Feb (59) | £673 | £823.00 | £673.00 | Early booking -£67.50 | 1.000 / 0.900 |

- **Handback-aware:** Airbnb (and, assumed, Booking.com; live NOT CHECKED) is selling nights we do not manage.
  - Smoobu > Calendar > 2699998: re-create the "Blocked channel" block from 15 Dec (except the booked 28 Dec-5 Jan).
  - Airbnb listing 1414703602412646285 > Calendar: close from 15 Dec.
- **Continuing:** update `policy.handbacks.P12`, then fix the 0.9 (§4).

### 4. Hidden Airbnb 0.9 (a-airbnb-rules), day 40: still live; the cut-off moved two days in one day

| Check-in (lead today) | Flats tested | x Smoobu before visible lines |
|---|---|---|
| 12 Jan (35) | P05 paid stay | 0.9 present (fit, §1) |
| 21 Jan (44) | P05 card | **0.900** |
| 2 Feb (56) | P12, EW13, EW19 | **0.900** |
| **3 Feb (57)** | P12, EW13, EW19 | **0.900** |
| 4 Feb (58) | P12, EW13, EW19 | **1.000** |
| 5 Feb (59) | P12 | 1.000 (Early booking line) |

- **Still live.** Today the switch is between **lead 57 (3 Feb) and lead 58 (4 Feb)**.
  - 6 Dec: lead 56 had it and 57 did not (1 Feb). 7 Dec: lead 56 had it and 58 did not (3 Feb on EW13/EW19).
  - So the cut-off date moved from 31 Jan / 1 Feb to 3 Feb in one day, which a fixed 56-day lead does not explain. The rule is lead-like but not exactly 56 days; the mechanism is NOT CHECKED.
  - Either way, a **35-day** check-in (P05 12 Jan) is inside it.
- **Total: £4,950.44 confirmed / £5,878.19 including estimates** (was £4,933.44 / £5,648.11):
  - **+£17.00 EW19 22 Dec added night** (penny-exact, §2), confirmed.
  - **+£213.08 P05 12-21 Jan** (£1,917.74 / 0.9 - £1,917.74), **estimate**: the four-factor fit is 4p off and the Airbnb breakdown is not seen.
- **The unexplained P05 layer:** £589.17 on 12-21 Jan (beyond hidden 0.9 + Weekly). t-p05-0611feb-0412 is still £456.86 (£1,487.14, unchanged). On the 1 Feb night it was £51.15.
- Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3593000 / 3593001) > Default pricing rules. Look for an **8-week / ~2-month** rule, and for a P05 rule worth 15% and 10%. Keep visible discounts.

### 5. t-p04-doublebook, day 39: 1455 still sells booked nights, now including 9-12 Dec

| Stay (search guests 2, wide) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **9-12 Dec** | 9 Dec open (£118); **10-11 Dec booked** | **£590.99** | not offered |
| **10-13 Dec** | **booked** | **£600.94** | not offered |
| **16-19 Dec** | **booked** | **£594.06** | not offered |
| **16-20 Dec** | **booked** | **£763.12** | not offered |
| **2-5 Jan** | **booked** | **£599.41** | not offered |
| **2-4 Jan (2 n)** | **booked** | **£451.77** | not offered |
| 13-16 Dec | open £432 | **not offered** (offered £574.17 yesterday) | £330.47 (Last-minute -£58.33) |
| 20-23 Dec | open £466 | not offered | £356.48 (0.765, folded) |
| 24-27 Dec | booked | not offered | not offered |
| 4-7 Jan | open £511 | £587.22 | £413.72 (0.9 + Last-minute -£46.18, 10%) |
| 2-5 Feb | open £414 | £623.00 | not offered (Smoobu min 4 on 2 Feb) |

- **Yes:** 1455 still sells 10-12 and 16-19 Dec and 2-4 Jan, all booked on 1657. It newly drops 13-16 Dec; the cause is NOT CHECKED (a booking or block on 1455 is possible).
- **P04 9 Dec ("newly unavailable"):**
  - Smoobu has **no block**: available, £118, min 3.
  - PriceLabs marks it `unbookable: 1` (a 1-night orphan before the 10 Dec arrival that min 3 cannot fill), not a block.
  - **Airbnb 1657: closed in effect.** 9-10 Dec and 9-12 Dec are not offered (07:09:52Z / 07:09:56Z).
  - **1455: 9-10 Dec not offered, but 9-12 Dec offered at £590.99.** That stay would double-book 10-11 Dec.
  - Booking.com: NOT CHECKED (WAF).
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 9-12 Dec, 16-19 Dec and 2-4 Jan now; then block everything, or unlist and map it to 3562176.

### 6. Booking.com, Scott Ellis, P13 Monthly, P04 1657, P20

- **Booking.com since 24 Oct (unchanged today):** **33 / 17 / 16 continuing (£25,145.91 / £13,140.31 / £12,005.60); 32 / 16 / 16 handback-aware (£23,292.84 / £11,287.24 / £12,005.60).**
  - There was no new Booking.com booking or cancellation. The two modified P12 records have unchanged amounts.
  - What changed on them (7 Dec 08:12:30 and 13:17:48): NOT CHECKED.
- **t-bcom-markup-2511: still 0 of 5** (WAF 07:12:41Z). For a screenshot: P11 12 Dec Standard vs Smoobu.
- **Scott Ellis Special offer 20%: still on (day 17).** Every card is 0.9 x 0.8 = **0.7200** (search guests 4, 07:08:45-07:08:51Z):

| Stay | Smoobu | Card room | Offer | Gap |
|---|---|---|---|---|
| 10-13 Dec | blocked (block 22 Nov-13 Dec) | **not offered** | - | - |
| 13-16 Dec | £945 | £680.40 | -£170.10 | -£264.60 |
| **29 Dec-2 Jan** | £2,321 | **£1,671.12** (line 4 x £559.73) | -£417.78 | **-£649.88** |
| **30 Dec-3 Jan** | £2,143 | **£1,542.96** | -£385.74 | **-£600.04** |
| 7-10 Jan | £858 | £617.76 | -£154.44 | -£240.24 |

  - Reyhan added a DSO on Scott Ellis 4 Jan-28 Feb at -4% (7 Dec 09:54:25Z). It stacks under the 0.72.
  - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin to keep or end).
- **P13 3064856 Monthly 25% (t-p13-monthly25-0512): unchanged.**
  - 3-31 Jan, 28 n, search guests 4: Monthly **-£1,289.25 = 25.0%** of £5,157 room. The policy 20% would be £1,031.40, so the extra is **-£257.85**. "Airbnb monthly stay savings" -£124.55. Card total £3,893.20 incl. cleaning.
  - 3090701: -£1,042.80 = 20.0% of £5,214 (plus -£133.96).
  - Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- **P13 3-10 Jan, 7 n:** 3064856 £986.07 vs £1,095.65 weekly-expected (-10.0%); 3090701 £1,093.94 vs £1,215.50 (-10.0%). 13-16 Dec: 0.765 on both (Last-minute -£73.04 / -£83.85).
- **P04 1657:**
  - Last-minute **15%** on 13-16 Dec (-£58.33).
  - **10%** on 4-7 Jan (-£46.18, check-in lead 27). Yesterday 4-7 Jan showed no line at 0.854.
  - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts (Weekly 15%, Last-minute 0%).
- **P20 capacity: day 20, not changed.**
  - 26-27 Dec at 6 search guests is still offered: £483.70 room = 0.765 x £580 + £40 extra-guest, exact (07:08:59Z).
  - Setting: Airbnb listing 1791529331262420081 > Guests 4 (Corentin to confirm or revert).

### 7. Reyhan's 7 Dec DSOs (PriceLabs log 09:48:10Z-09:57:34Z): confirm or revert

Corentin's direction is to cut PriceLabs discounts. These add PriceLabs cuts, so they go to Corentin as **confirm or revert** (PriceLabs > listing > Date Specific Overrides):
- P11 3064196 (+ Vrbo 12037367): 2 Jan-28 Feb **-5%** min 3; 23 Dec +2% min 3; 24-25 Dec +2% min 2; 17-18 Dec min 2.
- P04 3562176: **7-26 Dec -5%** min 3; **2-31 Jan -2%** min 3.
- Scott Ellis 3588993: **4 Jan-28 Feb -4%**.
- EW13 3593000: 3-31 Jan -2%; 24-26 Dec +10% min 3.
- EW19 3593001: 21-22 Dec min 2 (enabled the 22 Dec extension, §2).
- P12 2699998 (+ Vrbo 12038157): 21-25 Dec +2% min 3 (post-handback nights, §3).
- P05 3166592: min-stay edits 7-8 Dec, 13-14 Dec, 4-5 Feb (min 2), 15-18 Mar (min 3); 3 Feb -2% min 3.
- P06 3288517: 7 Dec +10% min 1. P06 is a policy block, so this is not raised as an issue.

### 8. Discount stacking seen (8 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead under ~28 days | hidden 0.9 + Last-minute 15% (shown or folded) | **0.765** (P04, P12, P13, P20) |
| Airbnb P04 1657, lead 27 | hidden 0.9 + Last-minute 10% | 0.810 |
| Airbnb, lead to 57 days | hidden 0.9 | **0.900** (P05, P12, P20) |
| Airbnb, lead 58+ | no hidden 0.9; Early booking 5-10% | 0.950 / 0.900 (P12 4-7 / 5-8 Feb) |
| Airbnb P05 / P12 / P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings | 0.755 / 0.803 host side |
| Airbnb Scott Ellis, Eagle Wharf 13/19 | hidden 0.9 + Special offer 20% | **0.720**; 0.800 from lead 58 |
| Airbnb P05 bookings (paid, not on cards) | hidden 0.9 + Weekly 15% + off-card 0.9 x 0.85 | **0.585** (12-21 Jan) |
| Airbnb EW19 added night (paid) | hidden 0.9 + 0.85 (on the 6 Dec price) | 0.765 |
| Booking.com, all flats (displayed) | Mobile / Genius / Early Booker / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 9. Parity table

Columns:
- **Expected** = Smoobu x policy (Airbnb 0%; Booking.com +15% ceil per night; weekly 15% at 7+, monthly 20% at 28+).
- **Displayed** = room after visible discounts, before taxes, cleaning excluded.
- **Search guests** is a search parameter.

Each Airbnb row's source is `ch08/air/<tag>.json` and the matching 8 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P05** | Airbnb (paid) | **12-21 Jan, 9 n, booked 8 Dec** | - | £3,277 (7 Dec push) | £2,785.45 (weekly) | **£1,917.74** (cleaning £195 separate) | **-31.2% (-£867.71)** | **FLAG** | Smoobu price-elements 07:05:21Z |
| P05 | Airbnb | 21-24 Jan (44) | 6 | £1,271 | £1,271.00 | £1,143.90 | -10.0% | FLAG | p05t_2124jan 07:09:23Z |
| P05 | Airbnb | 21-28 Jan, 7 n | 6 | £2,857 | £2,428.45 (weekly) | £2,185.59 | -10.0% (-£242.86) | FLAG | p05t_2128jan 07:09:25Z |
| P05 | Airbnb | 12-15 Jan / 2-5 Feb | 6 | booked / min 4 | not for sale | not offered | n/a | OK | p05t_1215jan, p05t_0205feb |
| **EW19** | Airbnb (paid) | **22 Dec night added, booked 7 Dec** | - | £200 (6 Dec push; Smoobu 7 Dec £195) | £200.00 | £153.00 | **-23.5% (-£47.00)** | FLAG | Smoobu price-elements 07:05:21Z |
| **EW19** | Airbnb | **30 Dec-3 Jan** / 31 Dec-4 Jan | 2 | £1,183 / £1,063 | same | **£851.76** / £765.36 | -28.0% each | FLAG | ews_3003jan 07:08:22Z, ews_3104jan |
| EW19 | Airbnb | 30 Dec-2 Jan / 20-23 Dec / 23-26 Dec | 2 | min 4 / booked / booked | not for sale | not offered | n/a | OK | ews_3002jan, ews_2023dec, ews_2326dec |
| EW13 | Airbnb | 15-18 / **18-22** / 20-23 / 23-26 Dec | 2 | £636 / £918 / £641 / £734 | same | £457.92 / **£660.96** / £461.52 / £528.48 | -28.0% each | FLAG | ews_1518dec ... ews_2326dec |
| EW13 / EW19 | Airbnb | 6-9 Jan; 2-5 Feb (56); 3-6 Feb (57) | 2 | £557 / £569; £559; £575 | same | £401.04 / £409.68; £402.48; £414.00 | -28.0% each | FLAG | ews_0609jan, ews_0205feb, ews_0306feb |
| EW13 / EW19 | Airbnb | 4-7 Feb (58) | 2 | £592 | same | £473.60 | -20.0% | FLAG | ews_0407feb 07:11:38Z |
| P12 | Airbnb | 15-18 / 17-20 / 20-23 / 23-26 Dec | 2 | £767 / £820 / £800 / £856 | same | £586.75 / £627.30 / £612.00 / £654.83 | -23.5% each | FLAG (+ post-handback) | p12t_1518dec 07:07:45Z ... p12t_2326dec |
| P12 | Airbnb | 15-22 Dec, 7 n | 2 | £1,857 | £1,578.45 | £1,420.60 | -10.0% (-£157.85) | FLAG | p12t_1522dec 07:07:54Z |
| P12 | Airbnb | 6-9 / 19-22 Jan; 2-5 Feb; 3-6 Feb (57) | 2 | £653 / £623 / £651 / £660 | same | £587.70 / £560.70 / £585.90 / £594.00 | -10.0% each | FLAG | p12t_0609jan ... p12t_0306feb |
| P12 | Airbnb | 4-7 / 5-8 Feb (58/59) | 2 | £666 / £673 | same | £632.55 / £605.50 | -5.0% / -10.0% (Early booking, visible) | OK (visible) | p12t_0407feb, p12t_0508feb |
| P04 1657 | Airbnb | 13-16 / 20-23 Dec | 2 | £432 / £466 | same | £330.47 / £356.48 | -23.5% each | FLAG | p04_1316dec, p04_2023dec |
| P04 1657 | Airbnb | 4-7 Jan (27) | 2 | £511 | same | £413.72 | -19.0% | FLAG | p04_0407jan 07:10:51Z |
| P04 1657 | Airbnb | 9-10 Dec / 9-12 Dec | 2 | £118 open (orphan) / 10-11 booked | not sellable (min 3) | not offered | n/a | OK | p04_0910dec 07:09:52Z, p04_0912dec |
| **P04 unsynced 1455** | Airbnb | **9-12 / 10-13 / 16-19 / 16-20 Dec; 2-5 / 2-4 Jan** | 2 | **booked** (9 Dec open) | not for sale | **£590.99 / £600.94 / £594.06 / £763.12 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_0912dec ... p04_0204jan |
| P13 3064856 / 3090701 | Airbnb | 13-16 Dec (5) | 4 | £541 / £621 | same | £413.86 / £475.05 | -23.5% each | FLAG | p13t_1316dec 07:09:15Z |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n | 4 | £1,289 / £1,430 | £1,095.65 / £1,215.50 | £986.07 / £1,093.94 | -10.0% each | FLAG | p13t_0310jan 07:09:17Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £5,157 | £4,125.60 (monthly 20%) | £3,867.75 host side (£3,743.20 after the Airbnb line) | **-6.3% (-£257.85)** | **FLAG** | p13t_0331jan 07:09:20Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £5,214 | £4,171.20 | £4,171.20 host side (£4,037.24 after the Airbnb line) | 0.0% | OK | p13t_0331jan |
| P20 | Airbnb | 14-18 Dec (6) | 2 | £1,139 | same | £871.33 | -23.5% (-£267.67) | FLAG | p20t_1418dec 07:08:54Z |
| P20 | Airbnb | 26-27 Dec | **6** | £580 | not for sale (max 4) | £483.70 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:08:59Z |
| P20 | Airbnb | 7-10 Jan | 2 | £645 | same | £580.50 | -10.0% | FLAG | p20t_0710jan 07:09:01Z |
| P20 | Airbnb | 2-5 Feb | 2 | £623 | - | not offered (Smoobu min 4 from 1 Feb) | n/a | OK | p20t_0205feb 07:09:08Z |
| Scott Ellis 3588993 | Airbnb | 13-16 Dec / **29 Dec-2 Jan** / **30 Dec-3 Jan** / 7-10 Jan | 4 | £945 / £2,321 / £2,143 / £858 | same | £680.40 / **£1,671.12** / **£1,542.96** / £617.76 | -28.0% each | FLAG | se_t1316dec, se_t2902jan, se_t3003jan, se_t0710jan |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec | 4 | blocked | not for sale | not offered | n/a | OK | se_t1013dec 07:08:45Z |
| P11 | Airbnb | 12-15 Dec | 2 | £628 | not listed (policy) | no card identified (NOT CHECKED: identity) | n/a | - | p11t_1215dec 07:07:40Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:12:41Z | - | - | ch08/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29 Dec-2 Jan **£649.88** and 30 Dec-3 Jan £600.04;
- EW19 NYE 30 Dec-3 Jan **£331.24**;
- P20 14-18 Dec £267.67;
- Scott Ellis 13-16 Dec £264.60;
- P13 3064856 28 n monthly excess £257.85;
- EW13 18-22 Dec £257.04.

Realised today: **P05 12-21 Jan -£867.71 vs policy weekly** (-£589.17 vs what the public card shows); EW19 22 Dec -£47.00.

### 10. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30` (VAT-corrected)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.765 / 0.720 | £90.00 / £76.50 / £72.00 | £76.05 / £64.64 / £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| **P05 Airbnb 12-21 Jan (paid)** | **£58.52** | **£49.45** (15.5%) |
| P11 Booking.com 9-12 Dec (paid, yesterday) | £76.30 | £62.57 (18.0% booster) |

- The pack's `channel_economics.warnings` is empty, and the model ordering holds.
- **P05's new stay nets £49.45 per £100, the lowest seen.**
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo and Agoda unreachable; no direct URL).

**`rate_leak_next_30` (kpi_pack 8 Dec, per property), VAT note applied**
- Booking.com nights are multiplied by 1.2, because PriceLabs `booked_adr` is ex-VAT for Booking.com.
- Blank-ref nights (Scott Ellis, Eagle Wharf; 35 n) are dropped.
- `ch08s/vat08.py` reproduces the pack unadjusted.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -35.3% (14 n) | -35.3% | all Airbnb |
| P05 | -8.0% (18 n) | -8.0% | all Airbnb. The new 12-21 Jan stay is outside the 30 days; alone it is -41.5% vs PriceLabs |
| P06 | -31.7% (3 n) | -31.7% | all Airbnb |
| **P11** | -27.2% (12 n) | **-12.7%** | all Booking.com; now includes 9-11 Dec |
| **P12 (handback-aware, the pack)** | -48.0% (5 n: 9-13 Dec) | **-37.7%** | `booked_price` on booked nights is still repriced upward (282-368), so this is overstated |
| P12 (continuing) | -44.4% (14 n) | -33.3% | adds 14 Dec and 29 Dec-5 Jan |
| P13 | -45.1% (4 n) | **-34.1%** | all Booking.com |
| P20 | -37.3% (17 n) | -37.3% | all Airbnb |

### 11. Fees and min stay

**Fees**
- P05 Airbnb cleaning £195 on the new stay; commission 15.5%. EW19 extra-guest fee £210 -> £240 with the added night.
- Cards reconcile with cleaning P04 £142, P05 £195, the rest £150. P20 +£40 at 6 search guests.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay**
- **P04 9 Dec: open, min 3, 1-night orphan** (not a block). It is not offered on 1657; 1455 sells it with the booked 10-11 Dec.
- EW19: 21 Dec min 2 (Reyhan DSO). 18-22 Dec is offered (min 4 on 18 Dec); 30 Dec-2 Jan is not offered (min 4), as expected.
- EW13/EW19: 5-8 Feb not offered (min 4 on 5 Feb), as expected.
- P05: 2-5 Feb not offered (min 4 on 2 Feb). P20: 2-5 Feb not offered (min 4 from 1 Feb). Both consistent.
- P12: 3-night stays from 15 Dec are offered, consistent with Smoobu min 3. Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 (a-airbnb-rules), day 40: £4,950.44 confirmed / £5,878.19 including estimates** (+£17.00 EW19 22 Dec, +£213.08 P05 12-21 Jan, estimate).
   - The cut-off moved from lead 56/57 to 57/58 today (4 Feb is the first clean date), so it is lead-like but not a fixed 56 days.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules.
2. **Critical: P05 12-21 Jan paid £1,917.74 = 0.585 x Smoobu £3,277: -£867.71 vs policy weekly, -£589.17 vs the public card.**
   - The off-card ×0.85 recurs (third P05 booking), here with a further 0.9 (fit 4p off; estimate).
   - Net £49.45 per £100.
   - Setting: Smoobu > Channel Manager > Airbnb > 3166592 > Default pricing rules (look for a 15% and a 10% rule), and the Airbnb listing 1618929775762183214 > Pricing > Discounts. Get the Airbnb guest breakdown for this stay.
3. **Critical (Corentin, today): P12 still sold past the handback on Airbnb, day 5, no re-block.**
   - Every stay tested from 15 Dec is offered at 0.765 (15-27 Dec Smoobu £3,611, about £2,762 to the guest; estimate); January to 3 Feb at 0.9.
   - Reyhan priced 21-25 Dec +2% on 7 Dec.
   - Decide: **handed back** (Smoobu > Calendar > 2699998: re-block 15-27 Dec and from 6 Jan; close Airbnb 1414703602412646285 > Calendar) or **continuing** (update `policy.handbacks.P12`; fix the 0.9).
4. **Critical: unsynced 1455 still sells booked nights, day 39:** 9-12 Dec (£590.99, incl. the booked 10-11 Dec), 10-13 and 16-20 Dec, 2-5 Jan (£599.41) and 2-4 Jan (£451.77).
   - P04 9 Dec is an orphan under min 3, not a block. It is closed in effect on 1657; Booking.com NOT CHECKED.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
5. **High: Scott Ellis Special offer 20%, day 17.** NYE 29 Dec-2 Jan sells at £1,671.12 (-£649.88; offer -£417.78) and 30 Dec-3 Jan at £1,542.96 (-£600.04).
   - Plus Reyhan's -4% from 4 Jan (confirm or revert).
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
6. **High: Eagle Wharf.**
   - EW19 extended to 22 Dec (+£153.00 base, 0.765 of the 6 Dec price). The 21-22 Dec min 2 DSO opened it.
   - **NYE 30 Dec-3 Jan still offered, now £851.76 room** (Smoobu £1,183, -£331.24).
   - EW13 18-22 Dec £660.96 (-£257.04). The twins are identical again on December and February stays. Both are at 0.72.
   - Settings: Airbnb host 551951609 > listings 1830618525454456201 / 1831296715867275872 > Discounts > New listing promotion.
7. **High: P13 3064856 Monthly 25% vs policy 20%: -£257.85** on 3-31 Jan.
   - Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
8. **High: Reyhan's 7 Dec PriceLabs cuts (§7)**: P11 -5% Jan-Feb, P04 -5% 7-26 Dec and -2% Jan, Scott Ellis -4%, EW13 -2%. These go to Corentin as **confirm or revert**.
9. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Booking.com since 24 Oct: unchanged at 33 / 17 / 16 continuing and 32 / 16 / 16 handback-aware.
10. **Medium: P04 1657 Last-minute 15% / 10%** (-£58.33 on 13-16 Dec; -£46.18 on 4-7 Jan). Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts.
11. **Medium: P20 capacity 6, day 20** (+£40 at 6 search guests). Setting: Airbnb listing 1791529331262420081 > Guests 4 (confirm or revert).

Data gaps:
1. Booking.com live (Standard vs Smoobu, derived plans, plan minimums, P04 9 Dec, Scott Ellis 10-12 Dec closure, same-date ordering, the +15% check): NOT CHECKED (AWS WAF 07:12:41Z, not circumvented).
2. Vrbo (proxy 403), Agoda (not tried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are unconfirmed defaults.
3. The Airbnb guest breakdown for P05 12-21 Jan (source of the off-card 0.9 x 0.85) and the Smoobu Default pricing rules screen (the lead rule, now 57/58 days): NOT CHECKED.
4. Why 1455 dropped 13-16 Dec; what changed on the two P12 Booking.com records on 7 Dec: NOT CHECKED.
5. Whether the 06:48Z push batch was a manual Sync Now: the PriceLabs listing log shows no sync/refresh action 7-8 Dec; account-level logs: NOT CHECKED (PriceLabs agent).
6. P11 Airbnb card identity (policy: Booking.com-only): NOT CHECKED today.
7. `prices.csv` still has `booked_price` repriced on booked P12 nights (pack gap overstated); for the PriceLabs agent.
