## Channel parity

Run date D = 2026-12-10 (Thursday, GMT). I read `data/policy.json` first and do not re-raise what it settles:
- the 15% weekly / 20% monthly stay discounts;
- Booking.com promotion stacking (size only) and the Visibility Booster (Camden / Shepherd's Bush);
- the +15% Booking.com markup and the derived rate plans;
- P13 = one flat; the P02/P03/P06/P07 blocks; the P14 setup.

P12's handback is still **not settled** (policy: last night 13 Dec; Smoobu block still starts 14 Dec; day 7). P06 is a policy block, but its Smoobu block still starts 4 Jan, so 12-16 Dec and 24-26 Dec are on sale (§2). I report numbers only for both and show both views where they differ.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 10 Dec-28 Feb, fetched **2026-12-10T07:06:30Z** (`ch10/smoobu_rates10.json`), compared with 9 Dec 07:05:44Z.
- **Smoobu GET `/api/reservations`** (amounts, dates and types only; no guest fields kept):
  - modifiedFrom 9 Dec with cancellations, plus `/price-elements`, at 07:06:35Z (`ch10/smoobu_mod10.json`). **3 records, none new, no amount changed** (§1).
  - per-apartment reads of 3288517, 2699998, 3064196, 3562176 and 3547481 at 07:07:02Z (`ch10/smoobu_ap10.json`), diffed against 9 Dec.
- `reservations.csv` 10 Dec is byte-identical to 9 Dec (`cmp`); the latest booked_on is 8 Dec.
- **PriceLabs** (one call at a time): `get_user_logs` (listing, 9-10 Dec; 24 entries), `get_listings` (Camden), and `get_listing_prices` for the P11 Vrbo copy, 11-15 Dec.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl). Every page was read **07:07:29Z-07:11:21Z**: 45 searches (34 tight, 11 wide), one record per search in `ch10/air/*.json` (URL, dates, search guests, timestamp).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P05 £195, P06 £129, the rest £150.
- **`channel_checks.csv`**: the 10 Dec file did not exist. I copied it forward from 9 Dec and **appended 44 rows** under `flock .channel_checks.csv.lock` (1,700 lines now).
- **Booking.com live: NOT CHECKED.** One plain search (Marylebone, 13-16 Dec, search guests 2) at 07:12:09Z returned HTTP 202 with an AWS WAF challenge (`ch10/bk/search.html`). I did not try to get around it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403 on vrbo.com/12037367, 07:12:09Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts in `ch10s/`; card summary `ch10s/summ.txt`.)

### 1. Overnight: no new booking; hidden Airbnb layers carried forward and re-checked

**Smoobu since 9 Dec: 3 records were touched, but no new booking and no amount change.**

| Record | Modified (Smoobu clock) | What changed |
|---|---|---|
| P11 Booking.com 9-14 Dec | 9 Dec 01:11:50 -> **9 Dec 20:25:55** | Nothing visible: Base £502.80, commission £117.32 (18.0%), cleaning £149, VAT £83.80, total £651.80, all identical |
| P04 Airbnb 16-20 Dec | 30 Nov 00:12:13 -> **10 Dec 01:40:26** | Nothing visible: Base £437.58, cleaning £142, commission £89.83 identical |
| P04 Airbnb 27 Dec-4 Jan | 18 Nov 09:27:08 -> **9 Dec 08:51:57** | Nothing visible: Base £1,076.74, commission £188.91 identical |

- What the three modification stamps were (message, alteration request, guest-count change): NOT CHECKED. The Smoobu API does not say.
- Blocks are unchanged: P06 4 Jan-31 Dec 2027 (8 Dec 18:12:18); P12 14 Dec 2026-29 Jun 2029 (3 Dec 18:55:26); P11 from 5 Jan 2027.

**Hidden 0.9 total (a-airbnb-rules), day 42: unchanged at £4,950.44 confirmed / £6,218.23 including estimates.** No Airbnb booking was made, changed or cancelled.
- **P20 31 Jan-7 Feb £975.36: re-verified.** Its basis is the 8 Dec 07:05:19Z Smoobu rates, still on disk: **£1,500 x 0.9 x 0.85 x 0.85 = £975.38, 2p from paid.** Estimate +£108.37 stands.
- **P06 27 Dec-4 Jan £2,085.00: still an estimate, and the basis is weaker today.**
  - The fit needs a pre-discount basis of **£3,206.46** (£2,085.00 / 0.65025). The 9 Dec PriceLabs raw file's `booked_price` gives £3,207.
  - **Today's PriceLabs `booked_price` for the same nights reads £4,181.** It now equals the 9 Dec PriceLabs price on every booked P06 night (17-23 Dec £2,346 -> £2,761), and P20's moved too (£1,500 -> £1,574).
  - So `booked_price` on already-booked nights rolls forward and is **not a fixed record of the price at booking**. The 8 Dec Smoobu basis (£3,839) gives no clean fit.
  - Estimate +£231.67 kept; how strong this fit is depends on that one 9 Dec file.
- **0.9 x Weekly 0.85 x off-card 0.85 still fits 5 stays** (P05 x3, P20, P06; P06 as above).

**Cut-off: still lead 57 yes / 58 no** (P12, search guests 2, 07:08:41Z-07:08:52Z):

| Check-in (lead today) | Room / Smoobu before visible lines | Visible line |
|---|---|---|
| 4 Feb (56) | 0.900 (£585.00 / £650) | none |
| **5 Feb (57)** | **0.900** (£579.60 / £644) | none |
| **6 Feb (58)** | **1.000** (£646.00 / £646) | Early booking -£32.85 (5.1%) -> 0.949 |
| 7 Feb (59) | 1.000 (£646.00 / £646) | Early booking -£65.55 (10.1%) -> 0.899 |

- The EW13/EW19 cross-check is not possible today: 5-8 and 6-9 Feb are not offered, which is consistent with Smoobu min 4 on 5-6 Feb.

**New on Airbnb cards today: one new visible line.**
- **P20 7-10 Jan (lead 28): a visible "Last-minute discount" -£31.05 (5.1%)** on top of the hidden 0.9, giving 0.854 (07:09:37Z).
- That makes the 0.855 tier seen yesterday on P12 6-9 Jan a **5% last-minute step at lead 28**, not an unknown factor. P12 7-10 Jan (lead 28) shows the same 0.855 today with no line (folded).
- Everything else matches 9 Dec:
  - hidden 0.9 + Last-minute 15% = 0.765 under 28 days, shown on some cards and folded on others;
  - Special offer 20% = 0.72 on Scott Ellis / EW;
  - Weekly 15%; Monthly 25% on 3064856;
  - Early booking 5-10% from lead 58.
- P20 26-27 Dec shows the Last-minute line at 6 search guests but folds it at 2 (both 0.765 on the room).

### 2. P06 Marylebone open nights: offered on Airbnb at 0.765

**Smoobu 3288517 today (PriceLabs = Smoobu):**
- **11 Dec is booked**, so it is not open. That is the existing 10-11 Dec stay (PriceLabs Booked).
- 12 Dec £401 (min 4); **13 Dec £351** (min 4); 14-16 Dec £324 / £338 / £333 (min 2).
- 24 Dec £390 (min 3); **25 Dec £412** (min 2); 26 Dec £507 (min 2; up from £490).
- The PriceLabs figures in the brief (13 Dec 351, 25 Dec 412) match Smoobu exactly.

**Airbnb (listing 1671691529957957272; search guests 2; 07:07:29Z-07:08:19Z):**

| Stay | Smoobu | Card line (incl. £129 cleaning) | Visible discount | Room after | x Smoobu | Gap £ |
|---|---|---|---|---|---|---|
| 12-16 Dec (4 n) | £1,414 | £1,210.70 | none (folded) | £1,081.70 | 0.765 | -£332.30 |
| 13-17 Dec (4 n) | £1,346 | £1,158.68 | none (folded) | £1,029.68 | 0.765 | -£316.32 |
| 14-16 Dec (2 n) | £662 | £635.43 | none (folded) | £506.43 | 0.765 | -£155.57 |
| 24-27 Dec (3 n) | £1,309 | £1,130.38 | none (folded) | £1,001.38 | 0.765 | -£307.62 |
| 25-27 Dec (2 n) | £919 | £832.03 | none (folded) | £703.03 | 0.765 | -£215.97 |
| 11-14 Dec | 11 Dec booked | not offered | - | - | - | OK |
| 17-20 Dec | booked | not offered | - | - | - | OK |

- At 0.765, 13 Dec sells at about **£268.52** to the guest (PriceLabs 351) and 25 Dec at about **£315.18** (PriceLabs 412). These are derived per night.
- Yesterday the 14-16 and 25-27 Dec cards showed a Last-minute line; today it is folded. The ratio is the same.
- **Booking.com (are these nights on sale, and at what price): NOT CHECKED (AWS WAF 07:12:09Z).**
- **Visibility Booster on P06 (the 17-24 Dec stay paid 18.0% commission): NOT CHECKED.** No evidence; the policy booster covers Camden and Shepherd's Bush only. Ask Corentin.
- **Policy:** P06 is an intentional block. The open nights look like a deliberate reopening (block moved 8 Dec 18:12; Reyhan's DSOs). Corentin: **confirm or revert** (a-p06-reopen-0912); numbers only until then.

### 3. P11 Camden: the 9-14 Dec Booking.com record is unchanged in amounts

- **£502.80 base (£100.56/n over 5 n), commission £117.32, cleaning £149, VAT £83.80, total £651.80, identical to 9 Dec.** Only the Smoobu modified stamp moved (01:11:50 -> 20:25:55 on 9 Dec).
  - So the question stays open: stale total, or a free 2-night extension. At stake: about **£345-£521** (estimate, from 9 Dec).
  - Check: Booking.com extranet > Reservations > P11 9-14 Dec: price per night and any modification charge.
- **12-13 Dec closures:**
  - Smoobu 3064196: 12-13 Dec **unavailable** (booked).
  - **Airbnb:** P11 is not on Airbnb (policy). The 12-14 Dec search (35 cards, 07:08:27Z) returned no known Seeker listing id. Nothing to close.
  - **Vrbo: still NOT CHECKED live (proxy 403).** The PriceLabs Vrbo copy 12037367 was **last refreshed 9 Dec 00:27:57Z**, about 31 h ago and before the 01:11:50 and 20:25:55 changes. It still shows 12 Dec (£255) and 13 Dec (£200) as available (occupancy 0); 11 Dec shows as Unavailable.
  - That file is stale, so it proves nothing either way. Check Vrbo > listing 12037367 > Calendar, 12-13 Dec.

### 4. P12 Mile End: Airbnb still sells from 15 Dec (day 7)

- **Smoobu:**
  - The block still runs 14 Dec 2026-29 Jun 2029, in its 3 Dec 18:55:26 state.
  - **15-27 Dec is open** in the rates feed. **25 Dec £311** (= PriceLabs 311, with Reyhan's +9% min 3 from 9 Dec).
  - The Booking.com records 7-15 Dec and 28 Dec-6 Jan are unchanged.
  - **New: Reyhan added P12 + Vrbo copy 2 Jan-28 Feb -5%** (9 Dec 15:30:02Z), a third edit on post-handback nights.
- **Airbnb: yes, every stay tested from 15 Dec is offered** (listing 1414703602412646285; search guests 2; 07:08:30Z-07:08:52Z). The wide control (15-18 Dec, 12 pages, 195 cards, 07:10:58Z) shows the same card.

| Stay (lead) | Smoobu | Card line (incl. £150) | Visible discount | Room after | x Smoobu |
|---|---|---|---|---|---|
| 15-18 Dec (5) | £763 | £836.70 | Last-minute -£103.01 | £583.69 | 0.765 |
| 20-23 Dec | £809 | £768.88 | none (folded) | £618.88 | 0.765 |
| 23-26 Dec | £864 | £810.95 | none (folded) | £660.95 | 0.765 |
| **24-27 Dec (incl. 25 Dec £311)** | £902 | £961.80 | Last-minute -£121.78 | **£690.02** | 0.765 (25 Dec about £237.92) |
| 7-10 Jan (28) | £639 | £696.34 | none | £546.34 | 0.855 |

- **Handback-aware:** Airbnb is selling nights we do not manage (Booking.com assumed; live NOT CHECKED). Settings:
  - Smoobu > Calendar > 2699998: re-create the block from 15 Dec, except the booked 28 Dec-5 Jan.
  - Airbnb 1414703602412646285 > Calendar: close from 15 Dec.
- **Continuing:** update `policy.handbacks.P12`.

### 5. t-p04-doublebook, day 41: yes, 1455 still sells booked nights

Wide searches, search guests 2, 07:09:56Z-07:10:48Z:

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **10-13 Dec (check-in today)** | **booked** | **£654.50** (was £600.94; Last-minute line gone) | not offered |
| **16-19 Dec** | **booked** | **£594.06** | not offered |
| **2-5 Jan** | **booked** | **£599.41** (Last-minute -£84.79 shown) | not offered |
| **2-4 Jan** | **booked** | **£451.77** | not offered |
| 24-27 Dec / 27-30 Dec | booked | not offered | not offered |
| 13-16 Dec | open £454 (min 2, Reyhan) | £574.17 | **£347.30** (0.765, folded) |
| 20-23 Dec | open £490 | not offered | £374.84 (0.9 + Last-minute -£66.16) |
| 4-7 Jan (25) | open £478 (was £491; Reyhan 2-31 Jan -5%) | £561.16 | £365.67 (0.765, folded) |

- The two P04 Airbnb records touched overnight (16-20 Dec, 27 Dec-4 Jan) are synced-listing bookings; their amounts did not change.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec (in-house tonight), 16-19 Dec and 2-4 Jan now. Then block everything, or unlist it and map it to 3562176.

### 6. Booking.com since 24 Oct, and the +15% check

Mapped flats; the P04 20-23 Nov triplicate is counted once; room incl. VAT; from `reservations.csv` 10 Dec. This reproduces 9 Dec exactly.

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **10 Dec, continuing** | **34, £26,919.51** | **18, £14,913.91** | **16, £12,005.60 (44.6% of £)** |
| **10 Dec, handback-aware** | **33, £25,066.44** | **17, £13,060.84** | **16, £12,005.60 (47.9% of £)** |

- Unchanged from 9 Dec. No Booking.com booking was made, changed (in amount) or cancelled.
- **t-bcom-markup-2511: still 0 of 5** (WAF 07:12:09Z). For a screenshot: P06 Standard on 13 Dec should be ceil(£351 x 1.15) = **£404**, and on 25 Dec ceil(£412 x 1.15) = **£474**. P12 25 Dec: ceil(£311 x 1.15) = £358. Also the P11 9-14 Dec reservation price.

### 7. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

Smoobu `reservations.csv`, channel Airbnb, by booked_on, mapped refs. Paid = room (basePrice, before cleaning and commission). The unsynced P04 1455 listing is not in Smoobu: NOT CHECKED.

| Ref | Last 14 (26 Nov-9 Dec): bookings / nights / £ / £ per night | Prior 14 (12-25 Nov): bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | 3 / 10 / £1,161.26 / **£116.13** | 3 / 14 / £1,820.48 / £130.03 (+1 cancelled, 3 n, £338.12) |
| P05 | 2 / 14 / £3,404.88 / **£243.21** | 0 (+1 cancelled, 4 n, £1,219.98) |
| P06 (policy block) | 2 / 12 / £3,033.60 / £252.80 | 3 / 11 / £2,291.68 / £208.33 |
| P13 | 0 | 1 / 3 / £468.94 / £156.31 |
| P20 | 2 / 8 / £1,401.36 / **£175.17** | 2 / 10 / £2,518.33 / £251.83 (+1 cancelled, 1 n, £343.33) |
| **Portfolio** | **9 / 44 / £9,001.10 / £204.57** | **9 / 38 / £7,099.43 / £186.83** (+3 cancelled, 8 n, £1,901.43) |

- Nights +16% and paid £/night +9.5% portfolio-wide. That rise is driven by P06's reopened nights (policy block) and P05.
- **P20 paid £/night fell 30%** (£251.83 -> £175.17); its 31 Jan-7 Feb stay fits the 0.650 stack. **P04 fell 11%.**
- No Airbnb bookings were made on 9 Dec (the last 2 days are empty).
- Scott Ellis and Eagle Wharf are not mapped in `reservations.csv`: NOT CHECKED.

### 8. Scott Ellis, Eagle Wharf NYE, P20 26 Dec and P20 capacity

**Scott Ellis Special offer 20%: still on (day 19).** Every card is 0.9 x 0.8 = **0.7200** (search guests 4, 07:09:16Z-07:09:24Z):

| Stay | Smoobu | Card room | Offer | Room after | Gap |
|---|---|---|---|---|---|
| 13-16 Dec | £979 | £881.10 | -£176.22 | £704.88 | -£274.12 |
| **29 Dec-2 Jan** | £2,327 | £2,094.30 | -£418.86 | **£1,675.44** | **-£651.56** |
| **30 Dec-3 Jan** | £2,127 | £1,914.30 | -£382.86 | **£1,531.44** | **-£595.56** |
| 31 Dec-4 Jan | £1,831 | £1,647.90 | -£329.58 | £1,318.32 | -£512.68 |
| 7-10 Jan | £828 | £745.20 | -£149.04 | £596.16 | -£231.84 |

- Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin: keep or end).

**EW19 NYE: 31 Dec 356 -> 317 confirmed in Smoobu** (engine step; Reyhan's +15% DSO is still logged at 9 Dec 00:23:18Z). Still sold at 0.72 (search guests 2, 07:09:00Z-07:09:02Z):
- **30 Dec-3 Jan:** Smoobu **£1,114** (was £1,232) -> room after offer **£802.08** (was £887.04), **-£311.92**.
- 31 Dec-4 Jan: £1,006 (was £1,096) -> £724.32 (-£281.68).
- EW13 is booked on both stays and not offered.
- 18-22 Dec: EW13 £853 -> £614.16; EW19 £906 -> £652.32 (both 0.72).
- Setting: Airbnb listing 1831296715867275872 (EW19) / 1830618525454456201 (EW13) > Discounts > New listing promotion.

**P20 26 Dec single night (Smoobu £562, min 1; PriceLabs uncustomised £342):**
- Airbnb offers it at **£429.93** room (0.765, folded; card £579.93 incl. £150 cleaning; search guests 2, 07:09:33Z).
- That is still +26% above the uncustomised £342 after the stack.
- Booking.com: NOT CHECKED.

**P20 capacity: day 22, not changed.**
- 26-27 Dec at 6 search guests is still offered (07:09:35Z): line £695.80 = £505.80 (0.9 x £562) + £40 extra guest + £150 cleaning. Last-minute -£75.87, total £619.93.
- Policy says max guests 4. Setting: Airbnb listing 1791529331262420081 > Guests 4 (Corentin: confirm or revert).

### 9. New PriceLabs edits since yesterday's run: confirm or revert

`get_user_logs` 9-10 Dec has **13 entries after yesterday's run, all Reyhan's, 9 Dec 15:30:02Z-15:32:28Z**. They explain the ~15:30Z pushes; there is nothing after 15:32Z. Corentin's direction is to cut PriceLabs discounts, so the cuts go to Corentin as **confirm or revert** (PriceLabs > listing > Date Specific Overrides):
- **P12 2699998 + Vrbo copy: 2 Jan-28 Feb -5%.** These are post-handback nights (§4).
- **P13 3064856 (+3090701 and Vrbo copy): 2-31 Jan -5% min 3; 1-28 Feb -5%; 13-18 Dec +1% min 2.**
- **P20 3547481: 1-31 Jan -5% min 3.**
- **P04 3562176: 2-31 Jan -5% min 3.** Min 3 here is consistent with policy; the -5% is a cut.
- Effect seen: P04 4-7 Jan Smoobu £478 (was £491); P13 3-10 Jan £1,184 (was £1,221); P13 3-31 Jan £4,932 (was £5,086).

### 10. Discount stacking seen (10 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead under 28 days | hidden 0.9 + Last-minute 15% (shown or folded) | **0.765** (P04 1657, P06, P12, P20) |
| Airbnb, lead 28 | hidden 0.9 + Last-minute 5% (**shown on P20 today**, folded on P12) | 0.855 |
| Airbnb, lead to 57 days | hidden 0.9 | **0.900** (P05, P12) |
| Airbnb, lead 58+ | no hidden 0.9; Early booking 5% / 10% | 0.949 / 0.899 (P12) |
| Airbnb P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 (both listings) |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings | 0.750 / 0.800 host side |
| Airbnb Scott Ellis, Eagle Wharf 13/19 | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb paid (P05 x3, P20, P06) | hidden 0.9 + Weekly 15% + off-card 0.85 | 0.650 (P20 2p fit; P06 estimate) |
| Booking.com paid, P06 17-24 Dec | Weekly plan 15% + stacked promotions 25% (8 Dec Smoobu basis) | 0.638 of Standard / 0.734 of Smoobu |
| Booking.com, all flats (displayed) | Mobile / Genius / Last Minute / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 11. Parity table

Columns:
- **Expected** = Smoobu x policy (Airbnb 0%; Booking.com +15% ceil per night; weekly 15% at 7+, monthly 20% at 28+).
- **Displayed** = room after visible discounts, before taxes, cleaning excluded unless stated.
- **Search guests** is a search parameter. Each Airbnb row's source is `ch10/air/<tag>.json` and the matching 10 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| P06 | Airbnb | 12-16 / 13-17 / 24-27 Dec | 2 | £1,414 / £1,346 / £1,309 | same | £1,081.70 / £1,029.68 / £1,001.38 | -23.5% each | FLAG (policy block, numbers only) | p06t_1216dec 07:07:29Z, p06t_1317dec, p06t_2427dec |
| P06 | Airbnb | 14-16 / 25-27 Dec | 2 | £662 / £919 | same | £506.43 / £703.03 | -23.5% each | FLAG (policy block) | p06t_1416dec, p06t_2527dec 07:08:11Z |
| P06 | Airbnb | 11-14 / 17-20 Dec | 2 | booked | not for sale | not offered | n/a | OK | p06t_1114dec, p06t_1720dec |
| P06 | Booking.com | 13 Dec / 25 Dec | - | £351 / £412 | £404 / £474 Standard | NOT CHECKED: AWS WAF 07:12:09Z | - | - | ch10/bk/search.html |
| P11 | Booking.com (paid) | 9-14 Dec, 5 n | - | closed | NOT CHECKED (total unchanged) | £502.80 (£100.56/n) | n/a | FLAG (stale total?) | Smoobu 07:06:35Z |
| P11 | Airbnb | 12-14 Dec | 2 | closed (booked) | not listed (policy) | no Seeker card | n/a | OK | p11t_1214dec 07:08:27Z |
| P11 | Vrbo | 12-13 Dec | - | closed | closed | NOT CHECKED: proxy 403 (PriceLabs copy, stale since 9 Dec 00:27:57Z, shows open) | - | - | get_listing_prices 12037367 |
| P12 | Airbnb | 15-18 / 20-23 / 23-26 / **24-27 Dec** | 2 | £763 / £809 / £864 / £902 | same | £583.69 / £618.88 / £660.95 / £690.02 | -23.5% each | FLAG (+ post-handback) | p12t_1518dec 07:08:30Z ... p12t_2427dec |
| P12 | Airbnb | 7-10 Jan (28) | 2 | £639 | same | £546.34 | -14.5% | FLAG | p12t_0710jan 07:08:38Z |
| P12 | Airbnb | 4-7 / 5-8 Feb (56/57) | 2 | £650 / £644 | same | £585.00 / £579.60 | -10.0% each | FLAG | p12t_0407feb, p12t_0508feb |
| P12 | Airbnb | 6-9 / 7-10 Feb (58/59) | 2 | £646 / £646 | same | £613.15 / £580.45 | -5.1% / -10.1% (Early booking, visible) | OK (visible) | p12t_0609feb, p12t_0710feb |
| **EW19** | Airbnb | **30 Dec-3 Jan** / 31 Dec-4 Jan | 2 | £1,114 / £1,006 | same | **£802.08** / £724.32 | -28.0% each | FLAG | ews_3003jan 07:09:00Z, ews_3104jan |
| EW13 / EW19 | Airbnb | 18-22 Dec | 2 | £853 / £906 | same | £614.16 / £652.32 | -28.0% each | FLAG | ews_1822dec 07:08:56Z |
| EW13 / EW19 | Airbnb | 30 Dec-3 Jan, 31 Dec-4 Jan (EW13); 5-8 / 6-9 Feb (both) | 2 | booked; £580 / £572 (min 4 on 5-6 Feb) | not for sale / min stay | not offered | n/a | OK | ews_3003jan, ews_0508feb, ews_0609feb |
| **Scott Ellis 3588993** | Airbnb | 13-16 Dec / **29 Dec-2 Jan** / **30 Dec-3 Jan** / 31 Dec-4 Jan / 7-10 Jan | 4 | £979 / £2,327 / £2,127 / £1,831 / £828 | same | £704.88 / **£1,675.44** / **£1,531.44** / £1,318.32 / £596.16 | -28.0% each | FLAG | se_t1316dec 07:09:16Z ... se_t0710jan |
| P20 | Airbnb | 14-18 Dec / 26-27 Dec / 7-10 Jan (28) | 2 | £1,116 / £562 / £671 | same | £853.73 / £429.93 / £572.85 | -23.5% / -23.5% / -14.6% | FLAG | p20t_1418dec 07:09:27Z, p20t_2627dec, p20t_0710jan |
| P20 | Airbnb | 26-27 Dec | **6** | £562 | not for sale (max 4) | £469.93 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:09:35Z |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n | 4 | £1,184 / £1,398 | £1,006.40 / £1,188.30 | £905.74 / £1,069.46 | -10.0% each | FLAG | p13t_0310jan 07:09:50Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,932 | £3,945.60 (monthly 20%) | £3,699.00 host side (£3,579.68 after the Airbnb line) | **-6.3% (-£246.60)** | **FLAG** | p13t_0331jan 07:09:46Z, p13w_0331jan 07:11:21Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £5,065 | £4,052.00 | £4,052.00 host side (£3,921.74 after the Airbnb line) | 0.0% | OK | p13t_0331jan |
| P05 | Airbnb | 21-24 Jan (42) | 6 | £1,267 | same | £1,140.30 | -10.0% | FLAG | p05t_2124jan 07:09:54Z |
| P04 1657 | Airbnb | 13-16 / 20-23 Dec; 4-7 Jan (25) | 2 | £454 / £490 / £478 | same | £347.30 / £374.84 / £365.67 | -23.5% each | FLAG | p04_1316dec 07:10:33Z, p04_2023dec, p04_0407jan |
| **P04 unsynced 1455** | Airbnb | **10-13 / 16-19 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£654.50 / £594.06 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec 07:09:56Z ... p04_0204jan |
| P04 1455 | Airbnb | 13-16 Dec; 4-7 Jan | 2 | open £454 / £478 | n/a (unsynced) | £574.17 / £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04_1316dec, p04_0407jan |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:12:09Z | - | - | ch10/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29 Dec-2 Jan **£651.56** and 30 Dec-3 Jan £595.56;
- P06 12-16 Dec £332.30 (policy block);
- **EW19 NYE 30 Dec-3 Jan £311.92**;
- Scott Ellis 13-16 Dec £274.12;
- P20 14-18 Dec £262.27;
- P13 3064856 28 n monthly excess £246.60.

Nothing new was realised today: no new booking.

### 12. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30` (VAT-corrected)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.855 / 0.765 / 0.720 | £90.00 / £85.50 / £76.50 / £72.00 | £76.05 / £72.25 / £64.64 / £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| P06 Airbnb 27 Dec-4 Jan (paid, 8 Dec Smoobu basis) | £54.31 | £45.89 (15.5%), still the lowest seen |
| P20 Airbnb 31 Jan-7 Feb (paid) | £65.02 | £54.95 (15.5%) |
| P06 Booking.com 17-24 Dec (paid, incl. VAT) | £73.38 | £60.17 (18.0%) |

- The pack's `channel_economics.warnings` is empty, and the model ordering holds (Vrbo > Booking.com > Direct > Airbnb net).
- On every observed Airbnb tier, Airbnb nets less than the Direct model. **Booking.com must net at least what Airbnb nets: met by the model** (£97.75 vs £84.50). On paid stays, P06 Booking.com £60.17 beat P06 Airbnb £45.89.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo and Agoda unreachable; no direct URL).

**`rate_leak_next_30` (kpi_pack 10 Dec, per property), VAT note applied**
- Booking.com nights are multiplied by 1.2, because PriceLabs `booked_adr` is ex-VAT for Booking.com.
- Blank-ref nights (Scott Ellis, Eagle Wharf; 31 n) are dropped.
- `ch10s/vat10.py` reproduces the pack unadjusted.
- **Caveat (new today):** the pack's expected side is PriceLabs `booked_price`, which rolls forward on booked nights (§1). That is why P06 moved from -34.4% to -48.2% with no booking change. Read these as "paid vs today's price", not as the leak at booking.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -32.0% (14 n) | -32.0% | all Airbnb |
| P05 | -5.5% (17 n) | -5.5% | all Airbnb |
| **P06** | -48.2% (14 n) | **-44.2%** | Airbnb 8 n -49.0%; Booking.com 6 n -36.1%. booked_price rolled up (31 Dec 450 -> 590); policy block (numbers only) |
| **P11** | -35.6% (13 n) | **-22.8%** | all Booking.com. Includes 12-13 Dec at the £100.56 average; overstated if the £502.80 total is stale |
| P12 (handback-aware, the pack) | -49.2% (3 n: 11-13 Dec) | **-39.0%** | |
| P12 (continuing) | -43.5% (12 n) | -32.2% | |
| P13 | -33.0% (4 n) | **-19.5%** | all Booking.com |
| P20 | -35.5% (15 n) | -35.5% | all Airbnb |

### 13. Fees and min stay

**Fees**
- Cards reconcile with cleaning P04 £142, P05 £195, P06 £129, the rest £150. P20 adds £40 at 6 search guests.
- Commission: P11 18.0% (booster, policy); P06 Booking.com 18.0% (booster on P06 NOT CHECKED: ask); Airbnb 15.5%.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay** (Smoobu today vs cards)
- **P04: min 2 on 13-15 Dec** (Reyhan DSO 8 Dec) still breaks the policy min-3 rule (confirm or revert, carried). 1657 13-16 Dec (3 n) is offered; 2-night stays not tested.
- P06: 12-13 Dec min 4, 14-16 Dec min 2, 24 Dec min 3, 25-26 Dec min 2. All the stays tested respect these.
- P20: 26 Dec min 1, and the single night is offered.
- EW: 5-6 Feb min 4, which explains why 3-night stays are not offered.
- P13: new 13-18 Dec min 2 (Reyhan, 9 Dec 15:30:47Z).
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 + off-card 0.85 (a-airbnb-rules), day 42: £4,950.44 confirmed / £6,218.23 including estimates** (unchanged; no new booking).
   - The P20 fit is re-verified at 2p on the 8 Dec Smoobu basis.
   - The P06 fit rests only on the 9 Dec `booked_price` file: today's field reads £4,181, because it rolls forward.
   - The cut-off holds at lead 57 yes / 58 no. New today: a visible Last-minute 5% at lead 28 (P20) explains the 0.855 tier.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3288517, 3547481, 3593000/3593001) > Default pricing rules. Look for an ~8-week (57-day) rule and the 15% rule behind the off-card 0.85. Keep the visible discounts.
2. **Critical (Corentin, today): P12 still sold past the handback on Airbnb, day 7.**
   - Every stay tested from 15 Dec is offered at 0.765, including 24-27 Dec at £690.02 (25 Dec £311 in Smoobu).
   - Reyhan added a third post-handback edit (2 Jan-28 Feb -5%).
   - Decide: **handed back** (Smoobu > Calendar > 2699998: re-block from 15 Dec except 28 Dec-5 Jan; Airbnb 1414703602412646285 > Calendar: close) or **continuing** (update `policy.handbacks.P12`).
3. **Critical: unsynced 1455 still sells booked nights, day 41.**
   - 10-13 Dec at £654.50 (guest in house from today), 16-19 Dec £594.06, 2-5 Jan £599.41, 2-4 Jan £451.77.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
4. **High: Scott Ellis Special offer 20%, day 19.** NYE 29 Dec-2 Jan sells at £1,675.44 (-£651.56) and 30 Dec-3 Jan at £1,531.44 (-£595.56).
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
5. **High: P11 Booking.com 9-14 Dec still at £502.80.** It was touched again on 9 Dec 20:25:55 with no amount change. About £345-£521 at stake (estimate).
   - Check: Booking.com extranet > Reservations, and Vrbo 12037367 > Calendar 12-13 Dec (the PriceLabs copy is stale and shows open).
6. **High: P06 open nights 12-16 and 24-26 Dec sell at 0.765 on Airbnb** (12-16 Dec £1,081.70 vs £1,414; 25-27 Dec £703.03 vs £919).
   - The policy block is in place, so Corentin: confirm or revert.
   - Booking.com and the P06 Visibility Booster: NOT CHECKED.
7. **High: EW19 NYE 30 Dec-3 Jan £802.08 room** (Smoobu £1,114 after the engine step 356 -> 317; -£311.92 at 0.72). Setting: Airbnb listing 1831296715867275872 > Discounts > New listing promotion.
8. **High: P13 3064856 Monthly 25% vs policy 20%: -£246.60** on 3-31 Jan. Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
9. **High: Reyhan's 9 Dec 15:30-15:32Z cuts** (P12 / P13 / P20 / P04 January and February -5%; P13 13-18 Dec min 2), plus the carried P04 min 2. Corentin: confirm or revert (PriceLabs > DSO).
10. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Booking.com since 24 Oct: **34 / 18 / 16 continuing; 33 / 17 / 16 handback-aware**, unchanged.
11. **Medium: P20 capacity 6, day 22** (+£40 at 6 search guests). Setting: Airbnb listing 1791529331262420081 > Guests 4 (confirm or revert).
12. **Medium: Airbnb paid £/night (last 14 vs prior 14)**: P20 -30% (£251.83 -> £175.17); P04 -11%. Portfolio +9.5%, driven by P06's reopened nights and P05.

Data gaps:
1. Booking.com live (Standard vs Smoobu, derived plans, P06 open nights and promotions, P06 Visibility Booster, plan minimums, same-date ordering, the +15% check): NOT CHECKED (AWS WAF 07:12:09Z, not circumvented).
2. Vrbo (proxy 403; includes P11 12-13 Dec), Agoda (not tried), Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are unconfirmed defaults.
3. The price in force on P06 at 22:13 on 8 Dec: NOT CHECKED. PriceLabs `booked_price` rolls forward (P06 27 Dec-3 Jan £3,207 on 9 Dec -> £4,181 today), so it cannot serve as the booking-time price.
4. What the overnight Smoobu modification stamps were (P11 9-14 Dec at 20:25:55; P04 16-20 Dec at 10 Dec 01:40:26 and 27 Dec-4 Jan at 9 Dec 08:51:57): NOT CHECKED; no amounts moved.
5. Airbnb guest breakdowns (P06, P20, P05) and the Smoobu Default pricing rules screen: NOT CHECKED.
6. Airbnb monitoring excludes the unsynced 1455 listing and the unmapped Scott Ellis / Eagle Wharf flats.
