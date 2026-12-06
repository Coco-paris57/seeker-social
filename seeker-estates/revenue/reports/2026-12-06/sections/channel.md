## Channel parity

Run date D = 2026-12-06 (Sunday, GMT). I read `data/policy.json` first. I do not re-raise what it settles:
- the 15% weekly / 20% monthly stay discounts;
- Booking.com promotion stacking (size only) and the Visibility Booster (P11's 18.0% commission is expected);
- the +15% Booking.com markup and the derived rate plans;
- P13 = one flat; the P02/P03/P06/P07 blocks; the P14 setup.

P12's handback is still **not settled** (policy says last night 13 Dec; Smoobu has no block; a-p12-handback-0412 not answered). I show both views.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 6 Dec-28 Feb, fetched **2026-12-06T07:04:58Z** (`ch06/smoobu_rates06.json`).
- **Smoobu GET `/api/reservations`** (amounts, dates, types only; no guest fields kept):
  - modifiedFrom 5 Dec with cancellations, plus `/price-elements`, at 07:04:59Z (`ch06/smoobu_mod06.json`). **2 records:** the P11 Booking.com 9-14 Dec cancellation and a new P04 Smoobu block 6-7 Dec (created 5 Dec 12:08:31). **No new booking on any flat.**
  - per-apartment reads of 3064196, 2699998, 3593000, 3593001, 3588993 and 3562176 (`ch06/smoobu_ap06.json`).
- **PriceLabs** `get_user_logs` (listing, 5-6 Dec): 8 entries, all Reyhan. **New since yesterday: 6 Dec 00:01:40Z, a DSO on P11 3064196 for 8-16 Dec** (percent type, price field blank, min stay 3), copied to the P11 Vrbo listing. Nothing on P12, EW19, P13, P05, P20 or Scott Ellis. Pack and raw files: `reports/2026-12-06/kpi_pack.json`, `data/snapshots/2026-12-06/raw/`.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), every page read, **07:06:01Z-07:08:20Z**. 55 searches, one record per search in `ch06/air/*.json` (URL, dates, search guests, timestamp).
  - Tight boxes for P11, P12, P13, P05, P20, Scott Ellis and Eagle Wharf. Wide boxes for P04, and for P11 (9-13 Dec, 10 pages, 165 cards) and P12 (15-18 Dec, 13 pages) as controls.
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P05 £195, the rest £150.
- **`channel_checks.csv`**: the 6 Dec file did not exist. I copied it forward from 5 Dec and **appended 66 rows** under `flock .channel_checks.csv.lock` (1,275 data rows now). This includes P11 Airbnb not offered, plus Booking.com and Vrbo NOT CHECKED.
- **Booking.com live: NOT CHECKED.** One plain search (Camden Town, 9-13 Dec, search guests 2) at 07:06:29Z returned HTTP 202 with an AWS WAF challenge (`ch06/bk/search.html`). I did not try to get past it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403 on vrbo.com/12037367, the P11 Vrbo listing, 07:06:32Z). **Agoda: NOT CHECKED** (not retried). **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy.
  - **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts in `ch06s/`; card summary `ch06s/summ.txt`.)

### 1. P11 Camden: Booking.com 9-14 Dec cancelled; 9-13 Dec reopened

**The cancelled stay (Smoobu price elements, amounts only)**

| Element | £ |
|---|---|
| Base Price (room, incl. VAT) | **£863.61** (5 n, £172.72/n) |
| of which VAT | £143.94 (= 1/6, so room ex-VAT £719.67) |
| Cleaning fee | £149.00 |
| Total on record | £1,012.61 |
| Commission on record | **£182.27 = 18.0% of the total** (Visibility Booster, as policy says) |
| **Cancellation charge / payout** | **None visible.** The record has no cancellation fee, cancellation payout or penalty element, and `price-paid` = "No". |

- Made 14 Nov; Smoobu `modifiedAt` 6 Dec 01:01:45 (Smoobu's clock; the time zone is not stated).
  - If that clock is CET, the cancellation was at 00:01:45Z, five seconds after Reyhan's P11 DSO (00:01:40Z). Whether the timing is linked: NOT CHECKED.
- **Whether Booking.com charges the guest or pays the host anything** (the rate plan's cancellation policy): **NOT CHECKED.** Smoobu shows no amount, and the extranet and public page are not reachable (WAF). Treat it as £0 until Corentin sees a payout in the Booking.com extranet (Finance > Reservations statement).
- **These nights have now been sold and cancelled three times on Booking.com:**
  - 12-14 Dec, cancelled 3 Nov;
  - 8-15 Dec, cancelled 11 Nov;
  - 9-14 Dec, cancelled 6 Dec.
- Since 24 Oct, P11 has had **6 of 11 Booking.com bookings cancelled (£4,304.91 of £6,961.79 = 61.8% of £).**

**Rebook position: 9-13 Dec is now open**
- Smoobu 9-13 Dec: **204 / 209 / 244 / 250 / 184 = £1,091** (min 3). That is £227.39 more than the cancelled room, but a resale would carry new promotions and commission.
- **Expected Booking.com Standard** (ceil x1.15): 235 / 241 / 281 / 288 / 212 = **£1,257**. Displayed: **NOT CHECKED (WAF 07:06:29Z).**
- Estimate only (P11 paid factor 0.762, carried): a resale at 0.762 x £1,091 = **about £831** incl. VAT, which is below the £863.61 lost.
- The darts nights next to it (14-18 Dec) are 167 / 171 / 174 / 176 / 213 = **£901** (yesterday £1,011, -10.9%). Expected Standard £1,039. 8 Dec is £201, min 3 (was £277, min 1).
- **Cause of the P11 drop is Reyhan, not only the engine:** DSO 8-16 Dec at 6 Dec 00:01:40Z (price field blank, min 3), on P11 and its Vrbo copy, pushed at 00:05:06Z.
  - This replaces the 8 Dec +50% / min 1 and the darts override. **Policy `darts_override_24oct` says leave the darts at +5%.**
  - Per the brief, this goes to Corentin as **confirm or revert** (PriceLabs 3064196 + Vrbo > DSO 8-16 Dec). The engine's occupancy share is for the PriceLabs agent.

**Is P11 9-13 Dec now on Airbnb? No.**
- In 4 tight searches (9-13, 9-12, 10-13 and 9-14 Dec; 34-37 cards each) and 1 wide search (165 cards), no card carries P11's name.
- No card fits P11's Smoobu stay sums (£907 / £657 / £703 / £1,091) consistently across the searches at any common cleaning fee and factor (1.0, 0.9, 0.765, 0.72 or 1.15).
- That matches policy (Camden is Booking.com-only). **No Airbnb cards to report.** Vrbo (listing 12037367 exists in PriceLabs) is NOT CHECKED (proxy 403).

**Booking.com since 24 Oct** (mapped flats; P04 20-23 Nov triplicate counted once; room incl. VAT; `reservations.csv` 6 Dec)

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| 5 Dec, continuing | 32, £24,643.11 | 17, £13,501.12 | 15, £11,141.99 |
| **6 Dec, continuing** | **32, £24,643.11** | **16, £12,637.51** | **16, £12,005.60 (48.7% of £; 50.0% by count)** |
| 5 Dec, handback-aware | 31, £22,790.04 | 16, £11,648.05 | 15 |
| **6 Dec, handback-aware** | **31, £22,790.04** | **15, £10,784.44** | **16, £12,005.60 (52.7% of £; 51.6% by count)** |

- The only change is P11 9-14 Dec confirmed -> cancelled (-£863.61). No new Booking.com booking.
- **18 Oct base-rise recompute (P11):** the brief asks for the 9-14 Dec stay (booked 14 Nov, after the rise) to come out of P11. Yesterday P11 was -3 n / -£1,166.74, so taking out 5 n / £863.61 gives **-8 n / -£2,030.35**. This is the same method and is for the occupancy agent to confirm.

### 2. P12 Mile End: Airbnb still sells from 15 Dec; no re-block

- **Smoobu:** the "Blocked channel" record 14 Dec 2026-29 Jun 2029 is still in its 3 Dec 18:55:26 state (removed); **no block re-added.**
  - 15-27 Dec is open (min 3; 26-27 Dec min 2), and so is every night from 6 Jan.
  - No P12 PriceLabs log 5-6 Dec. No new P12 booking.
- **Airbnb: yes, still offered on every stay tested from 15 Dec** (search guests 2; tight box 07:06:15-07:06:31Z; wide control 15-18 Dec 07:08:20Z, same card):

| Stay | Smoobu | Card room | x Smoobu |
|---|---|---|---|
| 15-18 Dec | £797 | £609.69 (no line) | 0.765 |
| 17-20 Dec | £867 | £663.25 | 0.765 |
| 20-23 Dec | £880 | £673.19 | 0.765 |
| 23-26 Dec | £922 | £705.32 (Last-minute -£124.48) | 0.765 |
| 15-22 Dec, 7 n | £1,970 | £1,507.03 (Weekly -£265.97) | 0.765 |
| 6-9 Jan | £633 | £569.70 | 0.900 |
| 19-22 Jan | £622 | £559.80 | 0.900 |
| 2-5 Feb (check-in lead 58) | £657 | £623.55 (Early booking -£33.45) | 0.949: **no hidden 0.9** |

- 15-27 Dec Smoobu **£3,843** (yesterday £3,879) would reach the guest at about **£2,940** (0.765).
- **Handback-aware:** Airbnb (and, assumed, Booking.com; live NOT CHECKED) is selling nights we do not manage.
  - Setting: Smoobu > Calendar > 2699998 > re-create the "Blocked channel" block from 15 Dec (except the booked 28 Dec-5 Jan); Airbnb listing 1414703602412646285 > Calendar, close from 15 Dec.
- **Continuing:** update `policy.handbacks.P12`, then fix the 0.9 (§3).

### 3. Hidden Airbnb 0.9 (a-airbnb-rules), day 38: still live; cut-off now looks like check-in 31 Jan

| Stay (check-in lead) | Flat | x Smoobu before visible lines |
|---|---|---|
| 4-7 Jan (29), 25-28 Jan (50), **31 Jan-3 Feb (56)** | P04 1657 | **0.900** |
| 24-27 Jan (49) | P05 | **0.900** |
| 6-9 / 19-22 Jan | P12 | **0.900** |
| 7-10 Jan | P20 | **0.900** |
| 6-9 / 12-15 / 26-29 Jan | EW13 / EW19 | **0.900** (then Special offer 20%) |
| **1-5 Feb (57)** | P05 | **1.000** (Early booking -£43.08 on the 60+ day night) |
| 2-5 Feb (58) | P12 / EW19 | 1.000 (P12 Early booking; EW19 Special offer 20%) |
| 3-6 Feb (59) | EW13 / EW19 | 1.000 (Special offer 20%) |
| 3-31 Jan, 28 n | P13 both | 1.000 (no 0.9 on 28-night stays) |

- **Still live.**
- Yesterday P04 31 Jan-3 Feb at a 57-day lead was 0.9, and P05 1-5 Feb at 58 was 1.0. Today P04 31 Jan at 56 is 0.9, and **P05 1 Feb at 57 is 1.0.**
  - On both days the switch falls between check-in 31 Jan and 1 Feb, not at a fixed lead. That fits a date window ending 31 Jan better than a lead rule.
  - Caveat: P04 and P05 sit on different Airbnb hosts, so this is not proven.
- **No new Airbnb booking since 5 Dec**, so **£4,773.33 confirmed / £5,488.00 including estimates, unchanged.**
- **t-p05-0611feb-0412:** P05 6-11 Feb is still in Smoobu at £1,487.14 (made 4 Dec; no modification).
  - Expected is £2,160 x Long stay 0.9 = £1,944, so **£456.86 is still unexplained**.
  - Today's P05 1-5 Feb card (no 0.9 at check-in 1 Feb) makes a 0.9 on a 6 Feb check-in less likely, not more. Airbnb's breakdown has still not been seen.
- Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3593000 / 3593001) > Default pricing rules; remove the rule behind the 0.9 (check for a date-bounded rule to 31 Jan). Keep visible discounts.

### 4. t-p04-doublebook, day 37: 1455 still sells booked December and January nights, and January

| Stay (search guests 2) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **10-13 Dec** | **booked** | **£600.94** | not offered |
| **11-14 Dec** | **booked** | **£596.35** | not offered |
| **16-19 Dec** | **booked** | **£594.06** | not offered |
| **16-20 Dec** | **booked** | **£763.12** | not offered |
| **2-5 Jan** | **booked** | **£625.47** (£652.47 yesterday) | not offered |
| **2-4 Jan (2 n)** | **booked** | **£451.77: offered again** (not offered 5 Dec) | not offered |
| 7-10 / 13-16 Dec | open £442 / £449 | £584.11 / £574.17 | £338.13 / £343.47 |
| 20-23 Dec | open £525 | not offered | £401.62 |
| 4-7 / 4-11 / 25-28 Jan; 31 Jan-3 Feb | open | £639.20 / £1,184.15 / £617.60 / £619.40 | offered |
| 1-4 / 2-5 / 3-6 Feb | open | £620.30 / £660.20 / £652.40 | **not offered** (cause NOT CHECKED; possibly 1657's availability window) |

- **Yes:** 1455 still sells 10-14 and 16-20 Dec, and 2-5 Jan. It is selling 2-4 Jan again. It sells every January / early-February stay tested.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec, 16-19 Dec and 2-4 Jan now; then block everything, or unlist and map it to 3562176.
- Also new in Smoobu: a P04 block 6-7 Dec (tonight), created 5 Dec 12:08:31. Who and why: NOT CHECKED.

### 5. Eagle Wharf 13 / 19: December no longer identical; January / February still identical

| Stay (search guests 2) | 13 Smoobu / card room | 19 Smoobu / card room | 19 vs 13 |
|---|---|---|---|
| 13-16 Dec | booked / not offered | £586 / £421.92 | - |
| 15-18 Dec | £635 / £457.20 | £597 / £429.84 | **-6.0%** |
| 16-19 Dec | £670 / £482.40 | £630 / £453.60 | **-6.0%** |
| 18-22 Dec | £928 / £668.16 | £874 / £629.28 | **-5.8%** |
| 20-23 Dec | £661 / £475.92 | £611 / £439.92 | **-7.6%** |
| **6-9 Jan** | £550 / £396.00 | £550 / £396.00 | **identical** |
| **12-15 Jan** | £542 / £390.24 | £542 / £390.24 | **identical** |
| **26-29 Jan** | £578 / £416.16 | £578 / £416.16 | **identical** |
| **3-6 Feb** (lead 59) | £605 / £484.00 | £605 / £484.00 | **identical** (0.80, Special offer only) |
| 2-5 Feb | not offered | £553 / £442.40 | - |
| **29 Dec-3 Jan** | booked / not offered | £1,340 / **not offered** (offered at £962.64 yesterday) | - |

- **19's overnight drop is real on Airbnb:** 13-20 Dec Smoobu 201 / 191 / 194 / 201 / 202 / 227 / 236 / 209, against 13's 214 / 203 / 206 / 214 / 215 / 241 / 251 / 222.
  - There is no PriceLabs log on 19, so it is the engine (for the PriceLabs agent).
  - So the December twins now differ by 6-8%.
- **January and February are still identical** on every stay tested (6-9 Jan Smoobu 183 / 182 / 185 on both). The duplicate risk is now only from 3 Jan.
- **New: EW19 29 Dec-3 Jan is not offered** although Smoobu shows it open (288 / 279 / 281 / 253 / 239, min 4). A pending request or an Airbnb-side block is possible; NOT CHECKED. Watch for a new booking.
- Both flats are still 0.9 x Special offer 20% = **0.72**. Bases are 295, so a-eaglewharf-0212 is not applied.
- Settings:
  - Airbnb host 551951609 > listings 1830618525454456201 / 1831296715867275872 > Discounts > New listing promotion.
  - PriceLabs 3593001 base 295 -> 289 to keep a January gap (a-eaglewharf-0212).

### 6. +15% markup, Scott Ellis offer, P13 Monthly, P04 discounts, P20 capacity

- **t-bcom-markup-2511: still 0 of 5** (WAF 07:06:29Z). For a screenshot, Corentin can compare:
  - P11 9 Dec Standard against Smoobu £204: expect **£235**;
  - or P12 15 Dec against £263: expect **£303**.
- **Scott Ellis Special offer 20%: still on (day 15).** Every card is 0.9 x 0.8 = **0.7200** (search guests 4):

| Stay | Smoobu | Card room | Gap |
|---|---|---|---|
| 10-13 Dec | £1,139 | £820.08 | -£318.92 |
| **29 Dec-2 Jan** | £2,519 | **£1,813.68** | **-£705.32** (of which the offer is -£453.42) |
| 7-10 Jan | £859 | £618.48 | -£240.52 |

  - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin to keep or end).
- **P13 3064856 Monthly 25% (t-p13-monthly25-0512): unchanged.**
  - 3-31 Jan, 28 n, search guests 4: Monthly **-£1,312.50 = 25.0%** of £5,250. The policy 20% would be £1,050.00, so the extra is **-£262.50**.
  - 3090701: -£1,048.80 = 20.0% of £5,244.
  - Both also show "Airbnb monthly stay savings" (-£126.71 / -£134.70). Who funds that: NOT CHECKED.
  - Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20% (or Smoobu > Channel Manager > Airbnb > 3064856 > Default pricing rules 28+ nights).
- **P04 1657:**
  - Weekly **18%**: 4-11 Jan -£163.62 = 18.0% of £909; the policy 15% leaves **-£27.27** extra.
  - Last-minute 15%: 13-16 Dec -£60.63; folded into 0.765 on 7-10 and 20-23 Dec.
  - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts. Set Weekly to 15% and Last-minute to 0%.
- **P20 capacity: day 18, not changed.**
  - 26-27 Dec at 6 search guests is still offered: £507.41 = 0.765 x £611 + £40 extra-guest charge.
  - Policy says max 4. Setting: Airbnb listing 1791529331262420081 > Guests 4 (Corentin to confirm or revert).

### 7. Discount stacking seen (6 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead under about 28 days | hidden 0.9 + Last-minute 15% (shown as a line or folded in) | **0.765** (P04, P12, P13, P20) |
| Airbnb, check-in to 31 Jan, lead over about 28 days | hidden 0.9 | **0.900** (P04, P05, P12, P20) |
| Airbnb, check-in 1 Feb or later | no hidden 0.9; Early booking 12% on 60+ day nights | 0.969 (P05 1-5 Feb) / 0.949 (P12 2-5 Feb) |
| Airbnb P12 / P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 |
| Airbnb P04, 7 n | hidden 0.9 + Weekly 18% | 0.738 |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings line | 0.726 / 0.774 guest-facing |
| Airbnb Scott Ellis, Eagle Wharf 13/19 | hidden 0.9 + Special offer 20% | **0.720**; 0.800 from 2-3 Feb check-ins |
| Airbnb P20, 6 search guests | 0.765 + £40 extra-guest charge | 0.831 on 26 Dec |
| Booking.com, all flats | Mobile / Genius / Early Booker / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 8. Parity table

Columns:
- **Expected** = Smoobu x policy (Airbnb 0%; Booking.com +15% ceil per night; weekly 15% at 7+, monthly 20% at 28+).
- **Displayed** = room after visible discounts, before taxes, cleaning excluded.
- **Search guests** is a search parameter.

Each Airbnb row's source is `ch06/air/<tag>.json` and the matching 6 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P11** | Booking.com live | **nights 9-13 Dec (out 14), 5 n** | 2 | £1,091 | £1,257 Standard | NOT CHECKED: AWS WAF 07:06:29Z | - | - | ch06/bk/search.html |
| P11 | Booking.com live | nights 14-18 Dec darts (out 19) | 2 | £901 | £1,039 | NOT CHECKED: WAF | - | - | - |
| P11 | Airbnb | stays 9-13 / 9-12 / 10-13 / 9-14 Dec (check-in-check-out) | 2 | £907 / £657 / £703 / £1,091 | not listed (policy) | not offered | n/a | OK | p11t_*, p11w_0913dec 07:06:01-07:06:12Z |
| P11 | Vrbo | stay 9-13 Dec, 4 n | - | £907 | £980 (model +8%, unconfirmed) | NOT CHECKED: proxy 403 07:06:32Z | - | - | - |
| P12 | Airbnb | 15-18 Dec (9) | 2 | £797 | £797.00 | £609.69 | -23.5% (-£187.31) | FLAG (+ post-handback in that view) | p12t_1518dec 07:06:15Z |
| P12 | Airbnb | 17-20 / 20-23 / 23-26 Dec | 2 | £867 / £880 / £922 | same | £663.25 / £673.19 / £705.32 | -23.5% each | FLAG | p12t_1720dec, p12t_2023dec, p12t_2326dec |
| P12 | Airbnb | 15-22 Dec, 7 n | 2 | £1,970 | £1,674.50 (weekly) | £1,507.03 | -10.0% (-£167.47) | FLAG | p12t_1522dec 07:06:22Z |
| P12 | Airbnb | 6-9 / 19-22 Jan | 2 | £633 / £622 | same | £569.70 / £559.80 | -10.0% each | FLAG | p12t_0609jan, p12t_1922jan |
| P12 | Airbnb | 2-5 Feb (58) | 2 | £657 | £657.00 | £623.55 | -5.1% (Early booking, visible) | FLAG | p12t_0205feb 07:06:31Z |
| P04 1657 | Airbnb | 7-10 / 13-16 / 20-23 Dec | 2 | £442 / £449 / £525 | same | £338.13 / £343.47 / £401.62 | -23.5% each | FLAG | p04_0710dec, p04_1316dec, p04_2023dec |
| P04 1657 | Airbnb | 4-7 / 25-28 Jan; 31 Jan-3 Feb (56) | 2 | £480 / £415 / £421 | same | £432.00 / £373.50 / £378.90 | -10.0% each | FLAG | p04_0407jan, p04_2528jan, p04_3103feb |
| P04 1657 | Airbnb | 4-11 Jan, 7 n | 2 | £1,010 | £858.50 (weekly) | £745.38 | -13.2% (-£113.12) | FLAG | p04_0411jan 07:07:27Z |
| **P04 unsynced 1455** | Airbnb | **10-13 / 11-14 / 16-19 / 16-20 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£600.94 / £596.35 / £594.06 / £763.12 / £625.47 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec ... p04_0204jan |
| P05 | Airbnb | 24-27 Jan (49) | 6 | £1,015 | £1,015.00 | £913.50 | -10.0% | FLAG | p05t_2427jan 07:07:50Z |
| P05 | Airbnb | 1-5 Feb (57) | 6 | £1,392 | £1,392.00 | £1,348.92 | -3.1% (Early booking) | FLAG (visible) | p05t_0105feb 07:07:52Z |
| P13 3064856 / 3090701 | Airbnb | 13-16 Dec (7) | 4 | £506 / £617 | same | £387.09 / £472.00 | -23.5% each | FLAG | p13t_1316dec 07:07:42Z |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n | 4 | £1,365 / £1,411 | £1,160.25 / £1,199.35 | £1,044.20 / £1,079.40 | -10.0% each | FLAG | p13t_0310jan 07:07:44Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £5,250 | £4,200.00 (monthly 20%) | £3,937.50 host side (£3,810.79 after the Airbnb line) | **-6.3% (-£262.50)** | **FLAG** | p13t_0331jan 07:07:47Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £5,244 | £4,195.20 | £4,195.20 host side (£4,060.50 after the Airbnb line) | 0.0% | OK | p13t_0331jan |
| P20 | Airbnb | 14-18 Dec (8) | 2 | £1,157 | £1,157.00 | £885.09 (Last-minute -£156.21) | -23.5% (-£271.91) | FLAG | p20t_1418dec 07:07:29Z |
| P20 | Airbnb | 26-27 Dec | **6** | £611 | not for sale (max 4) | £507.41 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:07:34Z |
| P20 | Airbnb | 7-10 Jan (32) | 2 | £613 | £613.00 | £551.70 | -10.0% | FLAG | p20t_0710jan 07:07:35Z |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec / **29 Dec-2 Jan** / 7-10 Jan | 4 | £1,139 / £2,519 / £859 | same | £820.08 / **£1,813.68** / £618.48 | -28.0% each | FLAG | se_t1013dec, se_t2902jan, se_t0710jan |
| EW13 / EW19 | Airbnb | 15-18 / 16-19 / 18-22 / 20-23 Dec | 2 | §5 | same | §5 | -28.0% each | FLAG | ews_1518dec ... ews_2023dec |
| EW19 | Airbnb | 13-16 Dec | 2 | £586 | same | £421.92 | -28.0% | FLAG | ews_1316dec 07:06:34Z |
| EW13 / EW19 | Airbnb | 6-9 / 12-15 / 26-29 Jan | 2 | identical §5 | same | identical §5 | -28.0% each | FLAG (+ identical) | ews_0609jan, ews_1215jan, ews_2629jan |
| EW13 / EW19 | Airbnb | 3-6 Feb (59) | 2 | £605 / £605 | same | £484.00 / £484.00 | -20.0% | FLAG (+ identical) | ews_0306feb 07:07:18Z |
| EW19 | Airbnb | 29 Dec-3 Jan | 2 | £1,340 (open) | £1,340.00 | **not offered** | - | FLAG (unexplained) | ews_2903jan 07:06:52Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:06:29Z | - | - | ch06/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 / not retried / no URL | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29 Dec-2 Jan **£705.32**;
- Scott Ellis 10-13 Dec £318.92;
- P20 14-18 Dec £271.91;
- P13 3064856 28 n monthly excess £262.50;
- P12 23-26 Dec £216.68 (post-handback in that view).

### 9. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30` (VAT-corrected)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.765 / 0.720 | £90.00 / £76.50 / £72.00 | £76.05 / £64.64 / £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| **P11 Booking.com 9-14 Dec (cancelled)** | £0 kept (no payout visible) | **£0** |

- The pack's `channel_economics.warnings` is empty, and the model ordering holds.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo and Agoda unreachable; no direct URL).

**`rate_leak_next_30` (kpi_pack 6 Dec, per property), VAT note applied**
- Booking.com nights are multiplied by 1.2, because PriceLabs `booked_adr` is ex-VAT for Booking.com.
- Blank-ref nights (Scott Ellis, Eagle Wharf; 29 n) are dropped.
- `ch06s/vat06.py` reproduces the pack unadjusted.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -35.5% (14 n) | -35.5% | all Airbnb |
| P05 | -7.1% (18 n) | -7.1% | all Airbnb |
| P06 | -32.8% (3 n) | -32.8% | all Airbnb |
| **P11** | -26.8% (11 n) | **-12.2%** | all Booking.com. Yesterday -35.0% / -22.0% on 16 n; the 5 cancelled 9-13 Dec nights have left the window |
| **P12 (handback-aware, the pack)** | -49.6% (6 n: 8-13 Dec) | **-39.5%** | `booked_price` on booked nights was repriced upward (290-349 vs 238-281 live at booking), so this is overstated. Against values at booking the stay paid 0.764 incl. VAT |
| P12 (continuing) | -46.9% (14 n) | -36.3% | adds 14 Dec and 29 Dec-4 Jan |
| P13 | -46.3% (4 n) | **-35.6%** | all Booking.com |
| P20 | -38.5% (19 n) | -38.5% | all Airbnb |

### 10. Fees and min stay

**Fees**
- P11 Booking.com cleaning £149.00 on the cancelled stay, the same as every P11 Booking.com record. Cards reconcile with cleaning P04 £142, P05 £195, P12/P13/P20/Scott Ellis/Eagle Wharf £150. P20: +£40 at 6 search guests.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay**
- P11: 8-16 Dec is now min 3 (Reyhan DSO 6 Dec), 17-18 Dec min 2; 8 Dec was min 1. Booking.com plan minimums: NOT CHECKED.
- P12: Airbnb offers 3-night stays from 15 Dec, consistent with Smoobu min 3.
- Eagle Wharf: 13 not offered 2-5 Feb (3 n). 19 not offered 29 Dec-3 Jan (5 n, min 4 met). Causes NOT CHECKED.
- P04 1657: not offered for 1-4, 2-5 or 3-6 Feb (min 3 met). 1455 offers 2-4 Jan (2 n) again, below the P04 3-night rule (policy `min_stay_rule`) and on booked nights.

### Issues ordered by £ impact

1. **Critical (Corentin, today): P12 still sold past the handback on Airbnb, with no re-block.**
   - Every stay tested from 15 Dec is offered at 0.765 (15-27 Dec Smoobu £3,843, about £2,940 to the guest); January at 0.9.
   - Smoobu block still removed (3 Dec 18:55:26); no P12 log 5-6 Dec.
   - Decide: **handed back** (Smoobu > Calendar > 2699998: re-block 15-27 Dec and from 6 Jan; close Airbnb 1414703602412646285 > Calendar) or **continuing** (update `policy.handbacks.P12`; fix the 0.9).
2. **Critical: P11 Booking.com 9-14 Dec cancelled: -£863.61 room incl. VAT** (£719.67 ex-VAT; commission £182.27 = 18.0% on record).
   - **No cancellation charge or payout is visible in Smoobu** (`price-paid` No); the Booking.com policy outcome is NOT CHECKED.
   - These nights have been cancelled 3 times; P11 has 6 of 11 Booking.com bookings cancelled since 24 Oct (61.8% of £).
   - 9-13 Dec is open at £1,091 (expected Standard £1,257; displayed NOT CHECKED). The darts are £901 after **Reyhan's DSO 8-16 Dec (6 Dec 00:01:40Z)**, against policy `darts_override_24oct` +5%.
   - Ask Corentin to **confirm or revert** (PriceLabs 3064196 + Vrbo > DSO 8-16 Dec). Also ask them to check the extranet (Finance > reservation statement) for any cancellation payout, and to check the Standard-rate cancellation policy on Camden (Booking.com extranet > Property > Policies). Stacking itself is settled.
   - Booking.com since 24 Oct: **32 / 16 / 16 continuing; 31 / 15 / 16 handback-aware.** Base-rise P11 recompute: -8 n / -£2,030.35 (from -3 / -£1,166.74).
3. **Critical: unsynced 1455 still sells booked nights, day 37:** 10-14 and 16-20 Dec, 2-5 Jan (£625.47) and 2-4 Jan again (£451.77), plus every January / February stay tested.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block now; then unlist or map to 3562176.
4. **Critical: hidden Airbnb 0.9 (a-airbnb-rules), day 38: £4,773.33 confirmed / £5,488.00 including estimates (unchanged; no new Airbnb booking).**
   - Still live on every check-in to 31 Jan tested; gone from 1 Feb. A date window is more likely than a lead rule.
   - t-p05-0611feb-0412 is still £456.86 unexplained.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules.
5. **High: Scott Ellis Special offer 20%, day 15.** 29 Dec-2 Jan sells at £1,813.68 (-£705.32 vs Smoobu; the offer is -£453.42).
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
6. **High: P13 3064856 Monthly 25% vs policy 20%: -£262.50** on 3-31 Jan.
   - Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
7. **High: Eagle Wharf.**
   - 19 dropped about 5-6% overnight (engine; no log). December cards now differ by 6-8%, but **January / February are still identical** (6-9, 12-15 and 26-29 Jan; 3-6 Feb).
   - Both flats are at 0.72. New: EW19 29 Dec-3 Jan is not offered though Smoobu shows it open.
   - Settings: Airbnb host 551951609 > listings 1830618525454456201 / 1831296715867275872 > Discounts; PriceLabs 3593001 base 295 -> 289 (a-eaglewharf-0212).
8. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Screenshot P11 9 Dec Standard (expect £235) or P12 15 Dec (expect £303).
9. **High: P04 1657 Weekly 18% vs 15%** (-£27.27 extra on 4-11 Jan) and Last-minute 15% (-£60.63 on 13-16 Dec).
   - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts.
10. **Medium: P20 capacity 6, day 18** (+£40 at 6 search guests). Setting: Airbnb listing 1791529331262420081 > Guests 4 (confirm or revert).

Data gaps:
1. Booking.com live (Standard vs Smoobu, derived plans, plan minimums, P11 9-13 Dec resale price, P11 cancellation policy and payout, same-date ordering): NOT CHECKED (AWS WAF 07:06:29Z, not circumvented).
2. Vrbo (proxy 403, incl. P11 Vrbo 12037367), Agoda (not retried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are unconfirmed defaults.
3. Who cancelled P11 9-14 Dec (guest or host), and Smoobu's time zone for `modifiedAt` (whether it was 5 s after Reyhan's DSO): NOT CHECKED.
4. Why EW19 29 Dec-3 Jan, EW13 2-5 Feb and P04 1657 1-6 Feb are not offered; who set the P04 6-7 Dec Smoobu block (5 Dec 12:08:31): NOT CHECKED.
5. Whether the hidden 0.9 is a date window (to 31 Jan) or a per-host lead rule: needs the Smoobu Airbnb Default pricing rules screen. P05 6-11 Feb Airbnb breakdown not seen. Who funds the "Airbnb monthly stay savings" line: NOT CHECKED.
6. `prices.csv` still has `booked_price` repriced on booked P12 nights (pack gap overstated); for the PriceLabs agent.
