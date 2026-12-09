## Channel parity

Run date D = 2026-12-09 (Wednesday, GMT). I read `data/policy.json` first and do not re-raise what it settles:
- the 15% weekly / 20% monthly stay discounts;
- Booking.com promotion stacking (size only) and the Visibility Booster;
- the +15% Booking.com markup and the derived rate plans;
- P13 = one flat; the P02/P03/P06/P07 blocks; the P14 setup.

P12's handback is still **not settled** (policy: last night 13 Dec; no Smoobu block re-added; day 6). P06 is a policy block, but its Smoobu block was shortened on 8 Dec and it sold 15 nights (§1, §5). I show both views where they differ.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 9 Dec-28 Feb, fetched **2026-12-09T07:05:44Z** (`ch09/smoobu_rates09.json`). Comparison: the 8 Dec 07:05:19Z and 7 Dec files.
- **Smoobu GET `/api/reservations`** (amounts, dates, types only; no guest fields kept):
  - modifiedFrom 8 Dec with cancellations, plus `/price-elements`, at 07:05:49Z (`ch09/smoobu_mod09.json`). **6 records:** new P06 Booking.com 17-24 Dec, new P06 Airbnb 27 Dec-4 Jan, new P20 Airbnb 31 Jan-7 Feb, **changed P11 Booking.com 9-14 Dec**, **the P06 block (now 4 Jan-31 Dec 2027, modified 8 Dec 18:12:18)**, and yesterday's P05 12-21 Jan (unchanged).
  - per-apartment reads of 3288517, 3064196, 2699998, 3562176 and 3547481 at 07:06:04Z (`ch09/smoobu_ap09.json`).
- **PriceLabs** `get_user_logs` (listing, 8-9 Dec): **24 entries, all Reyhan's**: 13 on 8 Dec 17:12:55Z-17:17:45Z and 11 on 9 Dec 00:19:55Z-00:23:18Z (§7). `get_listing_prices` on the P11 Vrbo copy (10-15 Dec).
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), every page read, **07:08:07Z-07:12:51Z**. There were 47 searches (37 tight, 10 wide), one record per search in `ch09/air/*.json` (URL, dates, search guests, timestamp).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P05 £195, **P06 £129**, the rest £150.
- **`channel_checks.csv`**: the 9 Dec file did not exist. I copied it forward from 8 Dec and **appended 47 rows** under `flock .channel_checks.csv.lock` (1,598 lines now).
- **Booking.com live: NOT CHECKED.** One plain search (Camden, 15-18 Dec, search guests 2) at 07:08:54Z returned HTTP 202 with an AWS WAF challenge (`ch09/bk/search.html`). I did not try to get around it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403 on vrbo.com/12037367, 07:08:54Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts in `ch09s/`; card summary `ch09s/summ.txt`.)

### 1. The three stays made 8 Dec

**What happened on P06 first (timeline, 8 Dec)**
- 17:12:55Z-17:14:14Z: Reyhan removed the 12 Dec +75% and 13 Dec -2% DSOs, then added **12 Dec-3 Jan +15%** and NYE min stays (27 Dec min 7, 28 Dec min 6, 29 Dec min 5, 30-31 Dec min 4, 1-3 Jan +15% min 3).
- **18:12:18 (Smoobu): the P06 "Blocked channel" record was moved to start 4 Jan 2027** (now 4 Jan-31 Dec 2027). That opened 13 Dec-3 Jan. Who changed it is not in the Smoobu API: NOT CHECKED.
- 21:58: Booking.com 17-24 Dec booked. 22:13: Airbnb 27 Dec-4 Jan booked.

**Smoobu price elements (amounts only)**

| Stay | Base (room) | Cleaning | Other | Total | Commission |
|---|---|---|---|---|---|
| P06 Booking.com 17-24 Dec, 7 n | **£1,773.60** (£253.37/n; includes VAT £295.60 = 1/6) | £129 | VAT line £295.60 | £1,902.60 | **£342.47 = 18.0% of total** |
| P06 Airbnb 27 Dec-4 Jan, 8 n | **£2,085.00** (£260.63/n) | £129 | payout label £1,870.83 | £2,214.00 | £343.17 = 15.5% |
| P20 Airbnb 31 Jan-7 Feb, 7 n | **£975.36** (£139.34/n) | £150 | payout label £950.93 | £1,125.36 | £174.43 = 15.5% |

**Price in force at booking.** P20 was booked 14:17, before its 17:16Z push: PriceLabs `booked_price` = the 8 Dec 07:05Z Smoobu rates exactly (£1,500). P06 is harder:
- The 8 Dec 07:05Z Smoobu rates (nights then blocked) sum to **£2,417** (17-23 Dec) and **£3,839** (27 Dec-3 Jan).
- PriceLabs `booked_price` (9 Dec file) for the same nights is **£2,346** and **£3,207**. That points to a PriceLabs reprice after the 17:13Z edits and 18:12 unblock. Whether it was pushed before 21:58 / 22:13 is NOT CHECKED, so I show both bases.

**P20 Airbnb 31 Jan-7 Feb (lead at booking 54; 53 today)**
- Paid vs PriceLabs: **-35.0%** (£975.36 vs £1,500). After the policy Weekly 15% (£1,275.00): **-23.5% (-£299.64)**.
- **Hidden 0.9: yes** (lead 54 is inside the window, §4).
- **The ×0.85 recurs:** £1,500 x 0.9 x 0.85 x 0.85 = £975.38; per-night rounding £975.37, **1p from paid**. No other clean product fits. This is the same off-card 0.85 seen on P05; estimate (Airbnb breakdown not seen).
- Against the public-card basis (0.765 = hidden 0.9 + Weekly) it paid **-£172.14 (-15.0%)**.

**P06 Airbnb 27 Dec-4 Jan (lead at booking 19; 18 today)**
- On the 8 Dec Smoobu basis (£3,839): paid -45.7%; after Weekly (£3,263.15) **-36.1% (-£1,178.15)**. No clean factor product fits.
- On the PriceLabs `booked_price` basis (£3,207): after Weekly (£2,725.95) **-23.5% (-£640.95)**. **£3,207 x 0.9 x 0.85 x 0.85 = £2,085.34, 34p from paid.**
- So on the basis that fits, it is **hidden 0.9 + Weekly 15% + the off-card 0.85**, the same as P20. Estimate.
- Lead 19 is inside the last-minute window too (Smoobu Airbnb rule, policy: -10% within 14 days / -15% within 28 days on other flats). The off-card 0.85 may be that rule; on P06 it does not show on today's 7+ night cards, which show only Weekly. NOT CHECKED.

**P06 Booking.com 17-24 Dec (lead 9)**
- Expected: Standard = ceil(Smoobu x 1.15) per night; Weekly plan = Standard x 0.85.
- On the 8 Dec Smoobu basis: Standard **£2,782**, Weekly **£2,364.70**. Paid £1,773.60 is **-25.0% (-£591.10)** vs Weekly. **£2,782 x 0.85 x 0.75 = £1,773.52, 8p from paid.**
- On the `booked_price` basis: Standard £2,702, Weekly £2,296.70; paid -22.8%. No clean product fits.
- Policy: Booking.com promotions stack and are kept (Corentin), so I report the size only: **a stacked 25% on top of Weekly** (Genius / Mobile / Last Minute; which ones: NOT CHECKED, WAF). Paid is 0.734 x Smoobu.
- **Commission 18.0%.** The booster in policy covers Camden and Shepherd's Bush only. Ask Corentin whether P06 has the Visibility Booster on these dates; do not assume.

**Hidden 0.9 total (a-airbnb-rules), day 41**
- Confirmed is unchanged at **£4,950.44**.
- Estimates added: **P20 +£108.37** (£975.36 / 0.9 - £975.36) and **P06 +£231.67** (£2,085.00 / 0.9 - £2,085.00).
- **Total including estimates: £6,218.23** (was £5,878.19).

**18 Oct base-rise recompute (same method, for the occupancy agent to confirm)**
- P06 +15 n / +£3,858.60, giving +40 n / +£9,301.44. Both stays are on reopened nights, so they are excluded from like-for-like.
- P11: +2 n / £0 (the extension), giving -3 n / -£1,527.55.
- Group raised: **+82 n / +£19,791.98**. Like-for-like: handback-aware **+38 n / +£9,794.21**; continuing **+48 n / +£11,836.31**.

### 2. P11 Booking.com: 9-12 Dec became 9-14 Dec at the same £502.80

| Element | 7-8 Dec record (9-12 Dec) | 9 Dec record (9-14 Dec) |
|---|---|---|
| Modified (Smoobu clock) | 7 Dec 01:52:02 | **9 Dec 01:11:50** (same record, created 7 Dec 01:51) |
| Base | £502.80 | **£502.80** (now £100.56/n) |
| Cleaning | £149 | £149 |
| VAT line | £83.80 | £83.80 |
| Total | £651.80 | £651.80 |
| Commission | £117.32 (18.0%, booster) | £117.32 |
| Prepayment | none | 0 |

- **No amount moved, including commission and VAT.** If Booking.com had repriced the extension, all three would change. So either the total in Smoobu is stale, or the stay was extended at no charge. Smoobu cannot tell which: NOT CHECKED (Booking.com extranet > Reservations > this stay).
- **Value of the 2 added nights** (12-13 Dec), estimate:
  - at the 8 Dec Standard: ceil(£254 x 1.15) + ceil(£198 x 1.15) = **£521**;
  - at the original stay's paid ratio (0.662 of Standard): about **£345**.
- Context: a 9-14 Dec P11 booking of £863.61 was cancelled 6 Dec 01:01:45; this record replaced it.
- **12-13 Dec closure.**
  - Smoobu 3064196: 12-13 Dec **available 0** (open at 8 Dec 07:05Z).
  - Airbnb: P11 is not on Airbnb (policy). No P11 card among 35 cards for 12-14 Dec (07:09:04Z). Nothing to close.
  - **Vrbo: the PriceLabs Vrbo copy 12037367 (refreshed 9 Dec 00:27:57Z) still shows 12-13 Dec available** (occupancy 0; user_price £255 / £200). 10-11 Dec show as Unavailable. That refresh was before the 01:11:50 change, so it does not prove Vrbo is open now. **Live Vrbo: NOT CHECKED (proxy 403).**
  - Check Vrbo > listing 12037367 > Calendar, 12-13 Dec.

### 3. P12 Mile End: Airbnb still sells from 15 Dec (day 6)

- **Smoobu:** the block is still 14 Dec 2026-29 Jun 2029 in its 3 Dec 18:55:26 state, and **15-27 Dec is open in the rates feed (13 n, £3,621)**. About **£2,770** to the guest at 0.765 (estimate).
  - The two Booking.com records (7-15 Dec, 28 Dec-6 Jan) are unchanged.
  - Reyhan added **25 Dec +9% min 3** on P12 and its Vrbo copy (9 Dec 00:19:55Z), a second edit on post-handback nights.
- **Airbnb: yes, every stay tested from 15 Dec is offered** (listing 1414703602412646285; search guests 2; 07:09:07Z-07:09:29Z; wide control 15-18 Dec 07:10:38Z, 12 pages, 191 cards, same card):

| Stay (lead) | Smoobu | Card line (incl. £150 cleaning) | Room | Visible discount | Room after | x Smoobu |
|---|---|---|---|---|---|---|
| 15-18 Dec (6) | £764 | £837.60 | £687.60 | Last-minute -£103.14 | £584.46 | 0.765 |
| 17-20 Dec | £823 | £779.59 | £629.59 | none (folded) | £629.59 | 0.765 |
| 20-23 Dec | £803 | £872.70 | £722.70 | Last-minute -£108.41 | £614.29 | 0.765 |
| 23-26 Dec | £862 | £925.80 | £775.80 | Last-minute -£116.37 | £659.43 | 0.765 |
| 6-9 Jan (28) | £669 | £721.99 | £571.99 | none | £571.99 | **0.855** (new; 0.900 yesterday) |
| 3-6 Feb (56) | £656 | £740.40 | £590.40 | none | £590.40 | 0.900 |
| **4-7 Feb (57)** | £670 | £753.00 | £603.00 | none | £603.00 | **0.900** |
| **5-8 Feb (58)** | £664 | £814.00 | £664.00 | Early booking -£32.25 | £631.75 | **1.000** / 0.951 |
| 6-9 Feb (59) | £667 | £817.00 | £667.00 | Early booking -£66.15 | £600.85 | 1.000 / 0.901 |

- **Handback-aware:** Airbnb (and, assumed, Booking.com; live NOT CHECKED) is selling nights we do not manage.
  - Smoobu > Calendar > 2699998: re-create the block from 15 Dec (except the booked 28 Dec-5 Jan).
  - Airbnb 1414703602412646285 > Calendar: close from 15 Dec.
- **Continuing:** update `policy.handbacks.P12`, then fix the 0.9 (§4).

### 4. Hidden Airbnb 0.9 (a-airbnb-rules), day 41: cut-off still lead 57 yes / 58 no

| Check-in (lead today) | Flats tested | x Smoobu before visible lines |
|---|---|---|
| 31 Jan (54 at booking) | P20 paid stay | 0.9 present (1p fit, §1) |
| 21 Jan (43) | P05 card | **0.900** |
| 3 Feb (56) | P12, EW13, EW19 | **0.900** |
| **4 Feb (57)** | P12, EW13, EW19 | **0.900** |
| **5 Feb (58)** | P12 | **1.000** (Early booking 5% line) |
| 6 Feb (59) | P12 | 1.000 (Early booking 10%) |

- **Still live, and today the cut-off holds at the same lead as 8 Dec (57 yes / 58 no).** The cut-off date moved by one day (4 Feb clean yesterday, 5 Feb today), which a fixed lead explains.
  - The 6-7 Dec readings (56/57, then 56/58) were not consistent with this; the mechanism is NOT CHECKED.
- Under 28 days the 0.9 sits under Last-minute 15% (0.765). P12 6-9 Jan (lead 28) shows a new 0.855 tier = 0.9 x 0.95, with no visible line.
- **Total: £4,950.44 confirmed / £6,218.23 including estimates** (+£108.37 P20, +£231.67 P06; §1).
- Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3288517, 3547481, 3593000/3593001) > Default pricing rules. Look for an **~8-week (57-day) rule** and the **15% rule behind the off-card 0.85** (now on P05 x3, P20 and P06). Keep visible discounts.

### 5. P06 Marylebone open nights 12-16 and 24-26 Dec: offered on Airbnb

**Smoobu 3288517 open nights:**
- 12 Dec £428 (min 4); 13 Dec £380 (min 4); 14-16 Dec £352 / £362 / £355 (min 2);
- 24 Dec £414 (min 3); 25-26 Dec £485 / £490 (min 2).
- These include Reyhan's 9 Dec 00:21Z DSOs: 14-16 Dec +15% min 2, 25-26 Dec +15% min 2, and 25 Dec +20% min 2.

**Airbnb (listing 1671691529957957272; search guests 2; 07:08:07Z-07:08:54Z): offered on every open stay tested**

| Stay | Smoobu | Card line (incl. £129 cleaning) | Visible discount | Room after | x Smoobu |
|---|---|---|---|---|---|
| 12-16 Dec (4 n) | £1,522 | £1,293.33 | none (folded) | £1,164.33 | 0.765 (-£357.67) |
| 13-17 Dec (4 n) | £1,449 | £1,237.48 | none (folded) | £1,108.48 | 0.765 (-£340.52) |
| 14-16 Dec (2 n) | £714 | £771.60 | Last-minute -£96.39 | £546.21 | 0.765 (-£167.79) |
| 24-27 Dec (3 n) | £1,389 | £1,191.59 | none (folded) | £1,062.59 | 0.765 (-£326.41) |
| 25-27 Dec (2 n) | £975 | £1,006.50 | Last-minute -£131.62 | £745.88 | 0.765 (-£229.12) |
| 17-20 Dec | booked | not offered | - | - | OK |

- **Booking.com: NOT CHECKED (WAF).**
- **Policy:** P06 is listed as an intentional block and the policy has no reopening date. The 8 Dec block move plus Reyhan's pricing on these nights looks like a deliberate reopening for 12 Dec-3 Jan.
  - Send Corentin **"confirm or revert"**: either update `policy.intentional_blocks` (P06 open to 3 Jan) or re-block.
  - Until then I report numbers only.

### 6. t-p04-doublebook (day 40), Booking.com, Scott Ellis, Eagle Wharf, P13, P20

**t-p04-doublebook, day 40: yes, 1455 still sells booked nights** (wide searches, search guests 2, 07:10:59Z-07:11:51Z):

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **10-13 Dec** | **booked** | **£600.94** | not offered |
| **16-19 Dec** | **booked** | **£594.06** | not offered |
| **2-5 Jan** | **booked** | **£599.41** | not offered |
| **2-4 Jan** | **booked** | **£451.77** | not offered |
| 24-27 Dec / 27-30 Dec | booked | not offered | not offered |
| 13-16 Dec | open £454 (**min 2**, Reyhan) | £574.17 (offered again; absent yesterday) | £347.30 (0.9 + Last-minute -£61.30) |
| 20-23 Dec | open £490 | not offered | £374.84 (Last-minute -£66.16) |
| 4-7 Jan (26) | open £491 | £561.16 | £375.61 (Last-minute **15%** -£66.29; 10% yesterday at lead 27) |

- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec, 16-19 Dec and 2-4 Jan now; then block everything, or unlist and map it to 3562176.

**Booking.com since 24 Oct** (mapped flats; P04 20-23 Nov triplicate counted once; room incl. VAT; `reservations.csv` 9 Dec; reproduces 8 Dec exactly)

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| 8 Dec, continuing | 33, £25,145.91 | 17, £13,140.31 | 16, £12,005.60 |
| **9 Dec, continuing** | **34, £26,919.51** | **18, £14,913.91** | **16, £12,005.60 (44.6% of £)** |
| 8 Dec, handback-aware | 32, £23,292.84 | 16, £11,287.24 | 16 |
| **9 Dec, handback-aware** | **33, £25,066.44** | **17, £13,060.84** | **16, £12,005.60 (47.9% of £)** |

- The only additions are P06 17-24 Dec (+£1,773.60). The P11 change is £0.
- **t-bcom-markup-2511: still 0 of 5** (WAF 07:08:54Z).
  - For a screenshot: P06 Standard on any open December night vs ceil(Smoobu x 1.15). Also the P11 9-14 Dec reservation price.

**Scott Ellis Special offer 20%: still on (day 18).** Every card is 0.9 x 0.8 = **0.7200** (search guests 4, 07:09:57Z-07:10:04Z):

| Stay | Smoobu | Card room | Offer | Room after | Gap |
|---|---|---|---|---|---|
| 13-16 Dec | £998 | £898.20 | -£179.64 | £718.56 | -£279.44 |
| **29 Dec-2 Jan** | £2,296 | £2,066.40 | -£413.28 | **£1,653.12** | **-£642.88** |
| **30 Dec-3 Jan** | £2,119 | £1,907.10 | -£381.42 | **£1,525.68** | **-£593.32** |
| 31 Dec-4 Jan | £1,850 | £1,665.00 | -£333.00 | £1,332.00 | -£518.00 |
| 7-10 Jan | £865 | £778.50 | -£155.70 | £622.80 | -£242.20 |

- Reyhan added **31 Dec +10% min 4** (9 Dec 00:22:21Z): 31 Dec is now £612 (was £603).
- Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin to keep or end).

**EW19 NYE (31 Dec 316 -> 356) explained:** Reyhan DSO **EW19 31 Dec +15% min 4** at 9 Dec 00:23:18Z. EW19 still sells NYE at 0.72 (search guests 2, 07:09:37Z-07:09:38Z):
- **30 Dec-3 Jan:** Smoobu **£1,232** (was £1,183) -> room after offer **£887.04** (was £851.76), **-£344.96**.
- 31 Dec-4 Jan: £1,096 -> £789.12 (-£306.88).
- EW13 is booked on both stays and not offered.
- Also: EW13 25 Dec +15% min 3 (00:22:55Z); EW19 3-31 Jan -2% (8 Dec 17:17:45Z).
- Not twins today: on 18-22 Dec EW13 is **£865 -> £622.80** and EW19 £920 -> £662.40. On 3-6 / 4-7 Feb they are £1 apart. 6-9 Feb: neither offered.

**P13 3064856 Monthly 25% (t-p13-monthly25-0512): unchanged.**
- 3-31 Jan, 28 n (07:12:30Z wide search guests 4; 07:12:51Z tight search guests 2): room £5,086 = Smoobu (1.000).
  - **Monthly -£1,271.50 = 25.0%**. The policy 20% would be £1,017.20, so the excess is **-£254.30**.
  - Airbnb monthly savings -£122.90. Card total £3,841.60.
- 3090701: -£1,045.20 = **20.0%** of £5,226 (plus -£134.25).
- In the first tight 4-guest search 3064856 did not appear (ranking or map box); in the wide search it did.
- 3-10 Jan, 7 n: both 0.9 + Weekly 15% = 0.765 (£934.05 / £1,103.12).
- Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.

**P20 capacity: day 21, not changed.**
- 26-27 Dec at 6 search guests is still offered: line £712.00 = £522 (0.9 x £580) + £40 extra guest + £150 cleaning; Last-minute -£78.30; **£483.70** after (07:10:14Z).
- Setting: Airbnb listing 1791529331262420081 > Guests 4 (Corentin to confirm or revert).
- P20 14-18 Dec £870.56 (0.765 of £1,138); 7-10 Jan £603.00 (0.900 of £670).

### 7. Reyhan's 8-9 Dec PriceLabs edits (log): confirm or revert

Corentin's direction is to cut PriceLabs discounts. Two of these edits are cuts and one breaks a standing decision. They go to Corentin as **confirm or revert** (PriceLabs > listing > Date Specific Overrides):
- **P04 3562176: min 2 on 8-9 Dec and 13-15 Dec** (8 Dec 17:16:33Z / 17:16:39Z).
  - **Conflicts with `policy.listing_facts.P04.min_stay_rule`** (never open for fewer than 3 nights). Smoobu now shows min 2 on 9 and 13-15 Dec. Revert to 3 unless Corentin says otherwise.
  - Also 20-23 Dec min 3 with no price, which reads as the -5% removed (00:21:59Z).
- **EW19 3593001: 3-31 Jan -2%** (8 Dec 17:17:45Z): a cut.
- P06 3288517: 12 Dec-3 Jan +15% plus NYE min stays (8 Dec), 14-16 Dec +15% min 2, 25-26 Dec +15% min 2, 25 Dec +20% min 2 (9 Dec). These are on policy-blocked nights; see §5.
- P05 3166592: 10-11 Jan min 2 (8 Dec 17:15:31Z).
- Increases, recorded only: P11 + Vrbo 25 Dec +9% min 2; P12 + Vrbo 25 Dec +9% min 3; EW13 25 Dec +15%; EW19 31 Dec +15%; Scott Ellis 31 Dec +10%.
- **The P05 and P20 pushes at 8 Dec 17:16Z follow Reyhan's 17:12:55-17:17:45Z edit batch**, so they were not a fault.

### 8. Discount stacking seen (9 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead under ~28 days | hidden 0.9 + Last-minute 15% (shown or folded) | **0.765** (P04, P06, P12, P13, P20) |
| Airbnb P12, lead 28 | hidden 0.9 + an unshown 5% | 0.855 |
| Airbnb, lead to 57 days | hidden 0.9 | **0.900** (P05, P12, P20, EW) |
| Airbnb, lead 58+ | no hidden 0.9; Early booking 5-10% | 0.951 / 0.901 (P12) |
| Airbnb P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings | 0.750 / 0.800 host side |
| Airbnb Scott Ellis, Eagle Wharf 13/19 | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb paid, P20 and P06 (8 Dec) | hidden 0.9 + Weekly 15% + **off-card 0.85** | **0.650** (fits 1p / 34p) |
| Booking.com paid, P06 17-24 Dec | Weekly plan 15% + stacked promotions 25% (on 8 Dec Smoobu basis) | 0.638 of Standard / 0.734 of Smoobu |
| Booking.com, all flats (displayed) | Mobile / Genius / Last Minute / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 9. Parity table

Columns:
- **Expected** = Smoobu x policy (Airbnb 0%; Booking.com +15% ceil per night; weekly 15% at 7+, monthly 20% at 28+).
- **Displayed** = room after visible discounts, before taxes, cleaning excluded.
- **Search guests** is a search parameter.

Each Airbnb row's source is `ch09/air/<tag>.json` and the matching 9 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P06** | Airbnb (paid) | **27 Dec-4 Jan, 8 n, booked 8 Dec** | - | £3,839 (8 Dec 07:05Z) / PL booked £3,207 | £3,263.15 / £2,725.95 (weekly) | **£2,085.00** (cleaning £129 separate) | **-36.1% (-£1,178.15) / -23.5% (-£640.95)** | **FLAG** | Smoobu price-elements 07:05:49Z |
| **P20** | Airbnb (paid) | **31 Jan-7 Feb, 7 n, booked 8 Dec** | - | £1,500 | £1,275.00 (weekly) | **£975.36** (cleaning £150 separate) | **-23.5% (-£299.64)** | **FLAG** | Smoobu price-elements 07:05:49Z |
| **P06** | Booking.com (paid) | **17-24 Dec, 7 n, booked 8 Dec** | - | £2,417 | Standard £2,782; Weekly £2,364.70 | **£1,773.60** incl. VAT (cleaning £129 separate) | **-25.0% (-£591.10)**, stacked promotions (policy: size only) | FLAG (size) | Smoobu price-elements 07:05:49Z |
| **P11** | Booking.com (paid) | **9-14 Dec, 5 n (was 3 n)** | - | £1,210 (9 Dec) | NOT CHECKED (total unchanged) | £502.80 (£100.56/n) | n/a | FLAG (stale total?) | Smoobu 07:05:49Z |
| P06 | Airbnb | 12-16 / 13-17 / 24-27 Dec | 2 | £1,522 / £1,449 / £1,389 | same | £1,164.33 / £1,108.48 / £1,062.59 | -23.5% each | FLAG (policy block, numbers only) | p06t_1216dec 07:08:26Z, p06t_1217dec, p06t_2427dec |
| P06 | Airbnb | 14-16 / 25-27 Dec | 2 | £714 / £975 | same | £546.21 / £745.88 | -23.5% each | FLAG (policy block) | p06t_1416dec, p06t_2527dec |
| P06 | Airbnb | 17-20 Dec | 2 | booked | not for sale | not offered | n/a | OK | p06t_1720dec 07:08:54Z |
| P12 | Airbnb | 15-18 / 17-20 / 20-23 / 23-26 Dec | 2 | £764 / £823 / £803 / £862 | same | £584.46 / £629.59 / £614.29 / £659.43 | -23.5% each | FLAG (+ post-handback) | p12t_1518dec 07:09:07Z ... p12t_2326dec |
| P12 | Airbnb | 6-9 Jan (28) | 2 | £669 | same | £571.99 | -14.5% | FLAG | p12t_0609jan 07:09:15Z |
| P12 | Airbnb | 3-6 / 4-7 Feb (56/57) | 2 | £656 / £670 | same | £590.40 / £603.00 | -10.0% each | FLAG | p12t_0306feb, p12t_0407feb |
| P12 | Airbnb | 5-8 / 6-9 Feb (58/59) | 2 | £664 / £667 | same | £631.75 / £600.85 | -4.9% / -9.9% (Early booking, visible) | OK (visible) | p12t_0508feb, p12t_0609feb |
| **EW19** | Airbnb | **30 Dec-3 Jan** / 31 Dec-4 Jan | 2 | £1,232 / £1,096 | same | **£887.04** / £789.12 | -28.0% each | FLAG | ews_3003jan 07:09:37Z, ews_3104jan |
| EW13 / EW19 | Airbnb | 18-22 Dec | 2 | £865 / £920 | same | £622.80 / £662.40 | -28.0% each | FLAG | ews_1822dec 07:09:33Z |
| EW13 / EW19 | Airbnb | 3-6 Feb (56); 4-7 Feb (57) | 2 | £566 / £565; £584 / £583 | same | £407.52 / £406.80; £420.48 / £419.76 | -28.0% each | FLAG | ews_0306feb, ews_0407feb |
| EW13 / EW19 | Airbnb | 30 Dec-3 Jan, 31 Dec-4 Jan (EW13); 6-9 Feb | 2 | booked; £613 | not for sale / - | not offered | n/a | OK / NOT CHECKED (cause) | ews_3003jan, ews_0609feb |
| P04 1657 | Airbnb | 13-16 / 20-23 Dec; 4-7 Jan (26) | 2 | £454 / £490 / £491 | same | £347.30 / £374.84 / £375.61 | -23.5% each | FLAG | p04_1316dec 07:11:37Z, p04_2023dec, p04_0407jan |
| **P04 unsynced 1455** | Airbnb | **10-13 / 16-19 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£600.94 / £594.06 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec 07:10:59Z ... p04_0204jan |
| P04 1455 | Airbnb | 13-16 Dec; 4-7 Jan | 2 | open £454 / £491 | n/a (unsynced) | £574.17 / £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04_1316dec, p04_0407jan |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n | 4 | £1,221 / £1,442 | £1,037.85 / £1,225.70 | £934.05 / £1,103.12 | -10.0% each | FLAG | p13t_0310jan 07:12:26Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 / 2 | £5,086 | £4,068.80 (monthly 20%) | £3,814.50 host side (£3,691.60 after the Airbnb line) | **-6.3% (-£254.30)** | **FLAG** | p13w_0331jan 07:12:30Z, p13t_0331jan2 07:12:51Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £5,226 | £4,180.80 | £4,180.80 host side (£4,046.55 after the Airbnb line) | 0.0% | OK | p13t_0331jan 07:10:31Z |
| P20 | Airbnb | 14-18 Dec / 7-10 Jan | 2 | £1,138 / £670 | same | £870.56 / £603.00 | -23.5% / -10.0% | FLAG | p20t_1418dec 07:10:08Z, p20t_0710jan |
| P20 | Airbnb | 26-27 Dec | **6** | £580 | not for sale (max 4) | £483.70 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:10:14Z |
| P05 | Airbnb | 21-24 Jan (43) | 6 | £1,270 | same | £1,143.00 | -10.0% | FLAG | p05t_2124jan 07:10:36Z |
| Scott Ellis 3588993 | Airbnb | 13-16 Dec / **29 Dec-2 Jan** / **30 Dec-3 Jan** / 31 Dec-4 Jan / 7-10 Jan | 4 | £998 / £2,296 / £2,119 / £1,850 / £865 | same | £718.56 / **£1,653.12** / **£1,525.68** / £1,332.00 / £622.80 | -28.0% each | FLAG | se_t1316dec 07:09:57Z ... se_t0710jan |
| P11 | Airbnb | 12-14 Dec | 2 | closed (booked) | not listed (policy) | no P11 card | n/a | OK | p11t_1214dec 07:09:04Z |
| P11 | Vrbo | 12-13 Dec | - | closed | closed | NOT CHECKED: proxy 403 (PriceLabs Vrbo copy at 00:27:57Z showed open) | - | - | get_listing_prices 12037367 |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:08:54Z | - | - | ch09/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29 Dec-2 Jan **£642.88** and 30 Dec-3 Jan £593.32;
- P06 12-16 Dec £357.67 (policy block);
- EW19 NYE 30 Dec-3 Jan **£344.96**;
- Scott Ellis 13-16 Dec £279.44;
- P20 14-18 Dec £267.44;
- P13 3064856 28 n monthly excess £254.30.

Realised today:
- **P06 Airbnb NYE -£1,178.15 vs policy weekly on the Smoobu basis** (-£640.95 on the PriceLabs `booked_price` basis);
- **P20 -£299.64**;
- P06 Booking.com -£591.10 below the Weekly plan (stacked promotions, size only).

### 10. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30` (VAT-corrected)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.765 / 0.720 | £90.00 / £76.50 / £72.00 | £76.05 / £64.64 / £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| **P06 Airbnb 27 Dec-4 Jan (paid, Smoobu basis)** | **£54.31** | **£45.89** (15.5%), lowest seen (P05 £49.45 yesterday) |
| P06 Airbnb, `booked_price` basis | £65.01 | £54.94 |
| P20 Airbnb 31 Jan-7 Feb (paid) | £65.02 | £54.95 (15.5%) |
| P06 Booking.com 17-24 Dec (paid, incl. VAT) | £73.38 | £60.17 (18.0%) |

- The pack's `channel_economics.warnings` is empty, and the model ordering holds.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo and Agoda unreachable; no direct URL).

**`rate_leak_next_30` (kpi_pack 9 Dec, per property), VAT note applied**
- Booking.com nights are multiplied by 1.2, because PriceLabs `booked_adr` is ex-VAT for Booking.com.
- Blank-ref nights (Scott Ellis, Eagle Wharf; 33 n) are dropped.
- `ch09s/vat09.py` reproduces the pack unadjusted.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -34.1% (14 n) | -34.1% | all Airbnb |
| P05 | -6.0% (18 n) | -6.0% | all Airbnb |
| **P06** | -34.4% (15 n) | **-29.7%** | Airbnb 9 n -32.6%; Booking.com 6 n -24.8%. Both new stays; policy block (numbers only) |
| **P11** | -34.2% (14 n) | **-21.0%** | all Booking.com. Includes 12-13 Dec at the £100.56 average; overstated if the £502.80 total is stale |
| P12 (handback-aware, the pack) | -48.1% (4 n: 10-13 Dec) | **-37.7%** | |
| P12 (continuing) | -43.8% (13 n) | -32.6% | |
| P13 | -36.1% (4 n) | **-23.3%** | all Booking.com |
| P20 | -36.4% (16 n) | -36.4% | all Airbnb; the new stay is outside the 30 days |

### 11. Fees and min stay

**Fees**
- P06 cleaning: £129 on both new stays (Airbnb and Booking.com). P20 £150.
- Commission: P06 and P20 Airbnb 15.5%; P06 Booking.com 18.0% (booster on P06 not in policy: ask); P11 18.0% (booster, policy).
- Cards reconcile with cleaning P04 £142, P05 £195, P06 £129, the rest £150. P20 +£40 at 6 search guests.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay**
- **P04: min 2 on 9 Dec and 13-15 Dec** (Reyhan DSO, 8 Dec), against the policy min-3 rule. 1657 13-16 Dec (3 n) is offered; 2-night stays not tested.
- P06: 12-13 Dec min 4, 14-16 Dec min 2, 24 Dec min 3, 25-26 Dec min 2 (DSOs). The P06 Airbnb NYE stay fits the 27 Dec min 7.
- P11: 12-13 Dec closed (booked).
- P20: 7-10 Feb not offered (check-in day after the new stay; cause NOT CHECKED). EW 6-9 Feb not offered (min 4 on 5-6 Feb is consistent).
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 + off-card 0.85 (a-airbnb-rules), day 41: £4,950.44 confirmed / £6,218.23 including estimates** (+£108.37 P20, +£231.67 P06).
   - Both new Airbnb stays fit **0.9 x Weekly 0.85 x 0.85 = 0.650** (P20 1p, P06 34p on the `booked_price` basis). The off-card 0.85 is now on 5 stays (P05 x3, P20, P06).
   - The cut-off holds at lead 57 yes / 58 no.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules.
2. **Critical: P06 Airbnb 27 Dec-4 Jan £2,085.00: -£1,178.15 vs policy weekly** on the 8 Dec Smoobu basis (-£640.95 on PriceLabs `booked_price`). Net £45.89 per £100, the lowest seen.
   - Same setting as row 1. Get the Airbnb guest breakdown.
3. **Critical (Corentin, today): P12 still sold past the handback on Airbnb, day 6, no re-block.**
   - Every stay tested from 15 Dec is offered at 0.765 (15-27 Dec Smoobu £3,621, about £2,770 to the guest; estimate). Reyhan priced 25 Dec +9% today.
   - Decide: **handed back** (Smoobu > Calendar > 2699998: re-block from 15 Dec except 28 Dec-5 Jan; close Airbnb 1414703602412646285 > Calendar) or **continuing** (update `policy.handbacks.P12`).
4. **Critical: unsynced 1455 still sells booked nights, day 40:** 10-13 Dec (£600.94), 16-19 Dec (£594.06), 2-5 Jan (£599.41), 2-4 Jan (£451.77).
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
5. **High: Scott Ellis Special offer 20%, day 18.** NYE 29 Dec-2 Jan sells at £1,653.12 (-£642.88) and 30 Dec-3 Jan at £1,525.68 (-£593.32).
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
6. **High: P06 Booking.com 17-24 Dec paid £1,773.60 = Weekly plan x 0.75 (-£591.10)**, with 18.0% commission.
   - The promotions are kept (policy), so this is size only. Ask Corentin: is the P06 Visibility Booster on (commission 18%)?
   - Setting to read: Booking.com extranet > P06 > Promotions / Opportunities > Visibility Booster.
7. **High: P11 Booking.com 9-14 Dec at the same £502.80** (2 nights added, no amount, commission or VAT change).
   - At stake about **£345-£521** (estimate). Check Booking.com extranet > Reservations (P11 9-14 Dec): price per night and any modification charge.
   - Also check Vrbo 12037367 > Calendar: are 12-13 Dec closed? The PriceLabs Vrbo copy still showed them open at 00:27:57Z.
8. **High: EW19 NYE 30 Dec-3 Jan now £887.04 room** (Smoobu £1,232 after Reyhan's 31 Dec +15%; -£344.96 at 0.72). Setting: Airbnb listing 1831296715867275872 > Discounts > New listing promotion.
9. **High: P06 reopened 12 Dec-3 Jan** (Smoobu block moved to 4 Jan on 8 Dec 18:12; 15 nights sold, £3,858.60). Corentin: **confirm or revert** vs `policy.intentional_blocks`. Open nights sell at 0.765 on Airbnb (12-16 Dec £1,164.33 vs £1,522).
10. **High: P13 3064856 Monthly 25% vs policy 20%: -£254.30** on 3-31 Jan. Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
11. **High: Reyhan's P04 min 2 (9 Dec, 13-15 Dec) breaks the policy min-3 rule; EW19 3-31 Jan -2%.** Corentin: confirm or revert (PriceLabs 3562176 / 3593001 > DSO).
12. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Booking.com since 24 Oct: **34 / 18 / 16 continuing; 33 / 17 / 16 handback-aware** (+P06 £1,773.60).
13. **Medium: P20 capacity 6, day 21** (+£40 at 6 search guests). Setting: Airbnb listing 1791529331262420081 > Guests 4 (confirm or revert).

Data gaps:
1. Booking.com live (Standard vs Smoobu, derived plans, P06 promotions behind the 0.75, plan minimums, same-date ordering, the +15% check): NOT CHECKED (AWS WAF 07:08:54Z, not circumvented).
2. Vrbo (proxy 403; includes P11 12-13 Dec), Agoda (not tried), Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are unconfirmed defaults.
3. The price in force on P06 at 21:58 / 22:13 on 8 Dec (whether PriceLabs pushed between the 17:13Z edits / 18:12 unblock and the bookings): NOT CHECKED. The P06 Airbnb and Booking.com fits use different bases.
4. The Airbnb guest breakdowns (P06, P20, P05) and the Smoobu Default pricing rules screen (57-day rule; the 15% rule behind the off-card 0.85): NOT CHECKED.
5. Who moved the P06 Smoobu block (8 Dec 18:12:18), and whether the P11 £502.80 is stale or a free extension: NOT CHECKED.
6. Why P13 3064856 was missing from one tight 3-31 Jan search and P20 7-10 Feb is not offered: NOT CHECKED (both open in Smoobu).
