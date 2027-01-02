# Competitor positioning: CENTRAL/NORTH (D = 2027-01-02, Saturday)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: P06 intentional block (numbers only), P14 special setup (numbers only), P08 handback (not searched), Booking.com Visibility Booster, 15% / 20% stay discounts, stacked Booking.com promotions.
- **Comp set: no replacement; ids unchanged since 27 Dec.** All 80 kept / peer / own listing pages returned HTTP 200 (2 Jan 06:59–07:01Z). Review counts moved on 10 comps (+1 each, e.g. 52560423 384 → 385, 654396087724294901 75 → 76). Ratings moved on 4 comps by 0.01–0.05 (1435253477626754812 4.73 → 4.68). Kept median ratings are unchanged: P05 4.50, P06 4.675, P11 4.66, SEG 4.84, EW 4.815, P14 4.825. The Guest-favourite flag now reads true on 3 comps (P14 / P17 sets). **Ours are unchanged:** SEG 5.0 (1), P05 4.74 (43), P06 4.36 (14), EW13 / EW19 0 reviews.
- **Searches:** 184 public Airbnb map searches (airbnb.co.uk; 1,847 result pages), **0 errors, no bot challenge**, checked **2027-01-02 06:58:55–07:13:43Z**. Centres, radii, filters and adults are unchanged since 16 Dec.
- **Stays (same dates for comps and for us):**
  - Defaults: **Fri 8–Sun 10 Jan** (next Fri–Sun), **Tue 5–Thu 7 Jan** (midweek), **Mon 1–Wed 3 Feb (D+30, new)**, plus Sat 2–Mon 4 Jan (today).
  - Trend: 30 Jan–1 Feb and 31 Jan–2 Feb.
  - Masters: 10–13 / 14–17 / 15–17 Jan. January weekends: 22–24 / 29–31 Jan.
  - **Chinese New Year: 5–8 Feb (new).** Valentine: 12–14 (new) / 12–16 / 13–16 Feb. Half term: 15–18 / 15–19 Feb.
  - Each listing's open-night stays.
  - **New today:** SEG 6–14 / 6–11 / 6–8 Feb (the new stay; comps only), SEG 14–17 / 19–22 / 21–24 / 26–28 Feb, P11 13–15 Jan (newly sellable at min 2), P05 11–14 / 19–22 / 22–26 Feb, P06 29–31 Jan (min 2).
  - **On the default dates we are mostly not purchasable:** 5–7 and 8–10 Jan hit min 3 on SEG / P05 / P06; P11 is blocked; EW is booked. 1–3 Feb is booked on P05 / P11 and min 3 on SEG. Comps are priced on those dates anyway (tables), and our position is read on the nearest open stays.
- **Price basis:**
  - Comps = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**.
  - Ours: "obs" = our own Airbnb card in the same search.
  - P11 is on Booking.com only: "list" = Smoobu × 1.15 + £149, ÷ n (**Booking.com live NOT CHECKED**; no bot-check bypass).
  - P14 = Smoobu room price.
  - "Room" = Smoobu GET `/api/rates` 2 Jan about 06:57Z.
- **Occupancy for `recommend`** (`pl_kpis.csv` 2 Jan; ours / market for next 7, next 30, next 60):

  | Listing | Next 7 | Next 30 | Next 60 |
  |---|---|---|---|
  | P05 | 43 / 43 | 47 / 30 | 35 / 25 |
  | SEG | 14 / 43 | **23 / 26** | **25 / 21** (was 13 / 21) |
  | EW13 | 100 / 42 | 100 / 32 | 63 / 25 |
  | EW19 | 100 / 42 | 100 / 32 | 85 / 25 |
  | P06 | 43 / 43 | 37 / 31 | 68 / 25 |
  | P14 | 0 / 33 | 0 / 22 | 0 / 19 |
  | P11 (PriceLabs) | 100 / 41 | 43 / 30 | 32 / 25 |

  - **P11:** PriceLabs counts the 3–10 Jan block as occupied. Booked-only (block taken out of both sides) is about **23% next 30 and 21% next 60** (my estimate, 5 of 22 and 11 of 52 nights). I use these figures.
  - Horizon: stays starting within 5 days use next 7, stays up to D+30 use next 30, later stays use next 60. SEG and P11 early-January stays use next 30.
  - **P05 next 60 is 35% vs 25%.** That lead is exactly +10 points. `recommend` reads it as just under 0.10 (floating point), so it returns +5% rather than +19.6%. I report the +5%.
- **PriceLabs calls (read-only, one per message, 10 calls):**
  - `get_user_logs`: listing, group and account from 1 Jan.
  - `get_listing_prices` with `reason=true`: SEG 15 Feb, P06 25 Jan, SEG 16 Jan.
  - `get_listing_neighborhood_market`: SEG, P05, P11, P06, EW13 (1-bed).
  - No write, sync or nudge call.
- **Smoobu GET (read-only):** `/api/rates` 2 Jan–30 Apr and `/api/reservations` 20 Dec–30 Apr for SEG, EW13, EW19, P05, P06, P11 and P14. I read only dates, channel, type, created / modified, amount, price-detail lines and commission. No guest fields.
- **Rows written:** **5,960 rows** appended to `data/snapshots/2027-01-02/comps.csv` under `flock .comps.csv.lock` (4,164 → 10,124 data rows, 11 fields each, 0 bad widths), tagged `comp-central 2027-01-02`. Each `source` holds the stay, adults, set, distance, cleaning flag and check time. Two rows hold the SEG paid values (`SEG:ours:paid`, 6–14 Feb and 17–23 Jan).

## Overnight
- **62 new listing-level log entries, 1 Jan 20:09:05–20:17:25Z, all "Added Date Specific Override", all by Reyhan, one IP address on one login.** Group and account logs have 0 entries. Nothing else since 1 Jan 06:00Z. On my listings:
  - **P11:**
    - 11–14 Jan **−15% → −10%** min 3 (20:09:48Z).
    - **13–14 Jan −5%, min 3 → 2** (20:10:04Z).
    - 18–21 Jan −10% → **−8%**.
    - 24–28 Jan −10% → **−8%** (20:10:13Z).
    - Each is copied to the P11 Vrbo child.
    - The 22 Jan–28 Feb −5% row is untouched.
  - **P05:**
    - 4–7 Jan **−12%** (about −20% before; estimate from the price move).
    - 21–28 Jan **−12%** (about −20% before).
    - 2–3 Feb **−8%** (about −12% before).
    - **11–25 Feb −5%** (−8% before).
    - All min 3 (20:11:27–20:11:44Z).
    - Min-stay-only rows: 1–17 Apr min 4, 25 Apr min 4, 26 Apr min 3, 8–29 May min 5 (20:11:59–20:12:37Z).
  - **P06 (numbers only):**
    - 4–7 Jan **−15% → −10%**.
    - 24–28 Jan **−15% → −10%**.
    - 29–30 Jan min 2 (no price) (20:13:02–20:13:24Z).
  - **SEG:**
    - 3–7 Jan, 10–14 Jan, 24–28 Jan and 31 Jan–4 Feb: **−15% → −10%** min 3.
    - **New: 15–16 Jan −5% min 2; 4–5 Feb −5% min 2** (20:16:10–20:16:46Z).
  - **EW13: new 1–31 Mar −5%** (20:17:25Z). This is outside the 60-day comp window.
  - **No save on EW19 or P14.**
  - The other entries are on P12, P13 (both twins plus the Vrbo copy), P20 and P04, for comp-east / comp-west.
- **So the 1 Jan 20:09–20:18Z push wave came from these saves,** except EW19. P05 pushed 20:12:55Z (last save 20:12:37Z), P06 20:14:03Z (20:13:24Z), SEG 20:18:11Z (20:16:46Z), EW13 20:18:12Z (20:17:25Z), P11 20:10:31Z (Vrbo 20:15:13Z).
  - **EW19 pushed 20:18:20Z with no save.** It rode the same wave; the trigger is NOT CHECKED (t-pl-push-1811).
- **The saves are partial reverts.** On my listings they undo about a third of the 31 Dec / 29 Dec cuts: SEG −15% → −10%, not −8% / −6%; P06 −15% → −10%; P05 about −20% → −12%. P11 follows the 1 Jan call on 11–14 Jan, but 18–28 Jan stopped at −8% instead of 0%. Approval by Corentin: NOT CHECKED (nothing recorded). **They are not covered by a-reyhan-0101 (31 Dec) or a-reyhan-3012 (29 Dec) and need a new id.**
- **Smoobu reservations 1 Jan → 2 Jan (my 7 listings): 1 new record, 0 cancelled or gone, 3 modified-at stamps with no value change.**
  1. **SEG Airbnb 6–14 Feb (8 nights)**, created 1 Jan 10:06 Smoobu time (09:06Z if UTC+1), before the 20:16Z saves. Total **£1,744.00** = host fee £270.32 + payout £1,473.68 (commission field £270.32). There is no linen line on this record. PriceLabs shows 6–13 Feb Booked, booked ADR £197.38. The ctx note's "about 6–11 Feb" is **6–14 Feb**.
  2. Modified-at only, values unchanged:
     - EW13 4 Jan–8 Feb (1 Jan 18:36:43; total £4,401.36 unchanged).
     - SEG Booking.com 29 Dec–2 Jan (1 Jan 13:17:12; checks out today).
     - EW19 22–30 Dec (2 Jan 04:37:09; past stay).
- **"Cancellation Host Fee / Payout" is a generic Smoobu label for Airbnb records.** It appears on **21 of 21** Airbnb records in the window, including stays already completed (P05 15–21 Dec, SEG 21–26 Dec) and the two real cancellations. So the label on SEG 17–23 Jan is not evidence of a cancellation. Smoobu and PriceLabs both hold 17–22 Jan as Booked. (This resolves yesterday's concern; live status inside Airbnb itself is still NOT CHECKED.)
- **Engine moves (read with reason):**
  - **SEG 15 Feb:** OBA is now **−6%** (February nights without a new DSO rose £32–46 each: 14–28 Feb +£562 on 15 nights), plus the old February DSO −6% → £297.
  - **SEG 16 Jan:** OBA −20%, new DSO −5% → £257 (was £320).
  - **P06 25 Jan:** OBA deepened **−10% → −15%** while the DSO eased −15% → −10%. 240 × 0.85 × 0.90 = £184 → **min £185 applied again.**

## Summary

Reading the position figures: "kept" = our kept comp set, "wider" = all same-bed listings with ≥10 reviews in the radius, "NL" = PriceLabs neighbourhood percentiles. "P0 / −16%" means percentile 0 in that set, 16% under its median.

**P05 4BR**
- **Comps kept:** 6 (n 1–5 per stay).
- **Where we sit (same dates, today's prices):**
  - The 1 Jan saves lifted open nights by +£583.
  - January:
    - 4–7 Jan £306: kept P0 / −16% (n 2), wider P17 / −22%.
    - 4–11 Jan: P0 / −21%.
    - 8–11 Jan: P0 / −14%.
    - 10–12 Jan: P0 / −15%.
    - **21–24 Jan £362: P33 / −6%** (was P0 / −13%).
    - 22–25 Jan: P33 / −7%.
    - 24–27 Jan: P0 / −12%.
    - 25–29 Jan: P0 / −11% (wider P40).
  - February:
    - 2–5 Feb £392: P33 / −10%.
    - **Valentine 12–16 Feb £404: kept P0 / −22% (n 1), wider P20 / −6%.**
    - 13–16 Feb: wider P40 / −3%.
    - 11–14 Feb: wider P0 / −8% (n 4).
    - **Half term 15–18 Feb £413: kept P20 / −21% (n 5), wider P33 / −10%.**
    - 19–22 Feb: P20 / −22%.
  - **NL 4-bed:**
    - Under P25 on 4–7, 10 and 11 Jan.
    - P25–P50 on every other open night to 3 Mar.
    - Market 24–31% on 11–14 Feb vs STLY 8–16%.
- **Rating / reviews:** **4.74 (43)** vs kept median 4.50 (17); +26 reviews.
- **Booked vs market:** next 7 43% vs 43% (0); **next 30 47% vs 30% (+17)**; next 60 35% vs 25% (+10).
- **Supported positioning:** `quality_premium` **+0.096**. `recommend` says:
  - Raise +5% on 4–7 Jan (next 7).
  - **Raise +19.6% on 8–28 Jan.**
  - Raise +5% in February.
  - The partial reverts are right, but not enough.

**SEG 3BR** (not mapped)
- **Comps kept:** 11 (n 1–6 per stay).
- **New stay 6–14 Feb:** **£218.00 / n** host-side, cleaning included. That is **kept P0 / −24%** (£285, n 4) and **wider P20 / −24%** (£287.50, n 15). Room about £197 / n = **under NL P25 on all 8 nights**, including CNY 7 Feb and Valentine Saturday 13 Feb.
- **17–23 Jan stay:** £178 / n = wider P23 / −35%.
- **Where we sit, open nights (23 January nights, £6,052):**
  - 3–7 Jan £218: kept P0 / −11%, wider P43 / −6%.
  - 4–7 Jan: P0 / −16%.
  - 8–11 Jan: P0 / −42%.
  - Masters 10–13 Jan £207: P0 / −50% (n 1), **wider P50 / −22%**.
  - 11–14 Jan: P0 / −17%, wider P47.
  - 13–17 Jan: P0 / −36%.
  - 14–17 Jan: P0 / −31%.
  - **15–17 Jan (min 2, new) £268: kept P0 / −24% (n 2), wider P60 / +20% (n 5).**
  - **23–26 Jan £265: kept P60 / +3%, wider P50 / −6%.**
  - 24–27 Jan: P40 / −30%, **wider P53 / +1%**.
  - 24–29 Jan: P20 / −29%, wider P44.
  - 29 Jan–2 Feb: P33 / −24%.
  - **31 Jan–3 Feb £253 (+18% overnight): P0 / −26%, wider P17.**
  - 31 Jan–5 Feb: P0 / −26%.
  - 2–5 Feb: P0 / −21%, wider P33.
  - Half term 15–18 Feb £269: P0 / −20%, wider P46.
  - 15–19 Feb: P0 / −13%, wider P40.
  - **NL 3-bed:**
    - 3–10 Jan P25–P50; 11, 12, 14 Jan under P25.
    - **23 and 26–31 Jan P50–P75.**
    - **February open nights mostly P50–P75** (1–4, 25–26 and 28 Feb P25–P50; OBA −6%).
- **Rating / reviews:** 5.0 (1) vs kept median 4.84 (36); −35 reviews.
- **Booked vs market:** next 7 14% vs 43%; **next 30 23% vs 26% (−3)**; **next 60 25% vs 21% (+4; was −8)**.
- **Supported positioning:** `quality_premium` would return +0.064; **I apply 0** (one review).
  - **`recommend(0.23, 0.26)`:** raise +5% on January stays at kept P0–P40 / wider P14–P47. **Hold on 23–27 Jan** (wider P50–P53, NL P50–P75) and on 15–17 Jan (wider P60).
  - **February (next 60 +4): raise +5%** (wider P33–P46).

**P11 2BR** (Booking.com only)
- **Comps kept:** 12 (n 4–10 per stay).
- **Where we sit:**
  - **Masters gap after the saves:**
    - **11–14 Jan £221 list = kept P75 / +5%** (£211, n 8), wider P54 / +5%.
    - 11–15 Jan: P67 / +4%.
    - 12–15 Jan: P75 / +8%.
    - **13–15 Jan (newly sellable, min 2) £256 = kept P80 / +8% (n 5), wider P63 / +10%.**
  - Rest of January:
    - 18–21 Jan £215: P17 / −19%.
    - 18–22 Jan: P0 / −25%.
    - 22–25 Jan: P29 / −17%.
    - 24–27 Jan: P25 / −14%.
    - 24–29 Jan: P0 / −34%.
    - 29 Jan–1 Feb: P43 / −10%.
  - February:
    - 7–10 Feb: P0 / −29% (wider P47).
    - 12–15 Feb: P14 / −18%.
    - 13–16 Feb: P14 / −20%.
    - Half term 15–18 Feb: P12 / −25%.
    - 15–19 Feb: P0 / −28%.
    - 19–22 Feb: P0 / −29% (wider P45).
  - **NL 2-bed:**
    - 11–12 Jan under P25, **13–14 Jan now P25–P50**.
    - 18–21, 24–27 and 31 Jan under P25.
    - February P25–P50 except 14 and 28 Feb.
- **Rating / reviews:** Booking.com only; kept median 4.66 (39.5).
- **Booked vs market:** **booked-only about 23% vs 30% (−7)** next 30; about 21% vs 25% (−4) next 60. PriceLabs' own figures (block counted) are 43% / 32%.
- **Supported positioning:** q 0.
  - **11–15 Jan: hold.** We are now above the comp median. The kept set reads "lower −7%" on 13–15 Jan (n 5); wider reads fix-listing.
  - **18–31 Jan: fix-listing.** No cut is supported.
  - **February: raise +5%.**

**EW13 / EW19** (not mapped)
- **Comps kept:** 12, plus 3 peers (n 7–10 per stay).
- **EW13 3 Jan:** Smoobu "Blocked channel" record, unchanged (created 27 Dec 10:15). The long stay arrives 4 Jan; its record was re-stamped 1 Jan 18:36 with no value change.
- **EW13 February** (no February save; own card):
  - 8–11 Feb £187: kept P22 / −31%, wider P48 / −10%, **1-bed P71 / +17%**.
  - 12–16 Feb: P0 / −30%, P35 / −19%, 1-bed +2%.
  - Half term 15–18 Feb: P30 / −28%, P46 / −9%, 1-bed +12%.
  - 22–25 Feb: P20 / −28%, P47 / −4%, 1-bed +23%.
  - 24–28 Feb: P10 / −27%, P34 / −17%, 1-bed +6%.
- **EW19 21–28 Feb (−5%):** £207–£213 = kept P20–P29 / −17% to −20%, wider P39–P55 / −7% to +8%, **1-bed P62–P73 / +20% to +38%**.
- **NL 1-bed:** EW13 P50–P90 on every February night (P75–P90 on 15 of 21); EW19 21–28 Feb P75–P90, at or above P90 on 23 and 26 Feb. Market 16–28% vs STLY 32–42%.
- **Rating / reviews:** 0 reviews (both) vs kept median 4.815 (36).
- **Booked vs market:** next 30 100% / 100% vs 32%; next 60 **63% / 85% vs 25%**.
- **Supported positioning:** q 0. `recommend` reads raise +10% on the mixed set, but the 1-bed set (+2% to +38%) and NL (P75–P90, market below STLY) do not carry +10%. **Undoing −5% on EW13 8–28 Feb (+£213) and EW19 21–28 Feb (+£96) still stands**, backed by our own pace rather than by the market. The new EW13 March −5% has no comp evidence inside the window, and the pace is 63%.

**P06 2BR** (numbers only)
- **Comps kept:** 12 (n 4–9 per stay).
- **Where we sit:**
  - **19 open nights (4–12 and 21–30 Jan): £3,875** (1 Jan £3,879).
  - 4–7 Jan £216: kept P20 / −37%, wider P27 / −28%.
  - 8–12 Jan: P14 / −31%.
  - 21–24 Jan: P11 / −21%.
  - 24–27 Jan £209: P17 / −29%.
  - 25–28 Jan: P12 / −28%.
  - 25–29 Jan: P11 / −33%.
  - 29–31 Jan (min 2) £267: P0 / −17%.
  - **NL 2-bed: every open night under P25** (22 and 29 Jan were above it yesterday).
- **Rating / reviews:** 4.36 (14) vs kept median 4.675 (37); −23 reviews (`quality_premium` −0.126).
- **Booked vs market:** next 7 43% vs 43%; next 30 37% vs 31%; next 60 68% vs 25%.
- **Supported positioning:** **numbers only** (policy intentional block; no proposal). `recommend` reads raise +5% on every open stay.
  - **Min £185 now binds on 25, 26 and 27 Jan. It no longer binds on 6–7 Jan** (£196 / £194 after the DSO eased).
  - A £200 floor would lift 9 nights by **+£86**.

**P14 1BR** (numbers only)
- **Comps kept:** 12 (n 5–8 per stay).
- **Where we sit:**
  - **60 of 60 nights 3 Jan–3 Mar open at £536.** No save; pushed 2 Jan 06:27:42Z.
  - **11–15 Jan: kept P100 / +254%** (£151; was £164).
  - **Masters 14–17 Jan: P100 / +192%** (£183; was £213).
  - Primrose Hill comps cut again on Masters (−8% to −14%).
- **Rating / reviews:** not on Airbnb; kept median 4.825 (25).
- **Booked vs market:** 0% vs 33% / 22% / 19%.
- **Supported positioning:** numbers only (policy special setup).

**P17 1BR:** 7 comps kept; kept median 4.68 (58). Second account: reference set only.

**P08 2BR:** not searched; handed back (policy). Moot.

## The calls asked for today

**1. Saves since 1 Jan 06:00Z (get_user_logs).**
- 62 listing-level entries, 1 Jan 20:09:05–20:17:25Z (Reyhan, one IP address on one login); 0 at group and account level.
- On my listings: P11 4 (+4 Vrbo copies), P05 8 (4 price, 4 min-stay only), P06 3, SEG 6, EW13 1; none on EW19 or P14.
- **They explain the 20:10–20:18Z pushes on P05, P06, P11, SEG and EW13.** EW19's 20:18:20Z push had no save (trigger NOT CHECKED).
- **Every price row on my listings moves toward the comps (less cut),** apart from the two new −5% windows on SEG (15–16 Jan, 4–5 Feb) and EW13 March −5%.
- Approval: NOT CHECKED. Send them to Corentin as **confirm or revert, as a set** (new id). They supersede the matching a-reyhan-0101 rows for P11, P06 and SEG.

**2. P05: January / Valentine.**
- **What the saves did (partial reverts; prior levels are estimates from the price moves):**
  - 4–7 Jan about −20% → −12% (+£110).
  - 21–28 Jan about −20% → −12% (+£275).
  - 2–3 Feb −12% → −8% (+£31).
  - 11–25 Feb −8% → −5% (+£167).
  - **+£583 on 29 open nights.**
  - The min-stay rows (April / May) are outside the 60-day window: no comp evidence.
- **January:**
  - 21–24 / 22–25 Jan moved to kept P33 / −6% to −7%. Every other January stay is still kept P0 / −11% to −21%.
  - Next 30 is 47% vs 30% and q is +0.096, so `recommend` says raise +19.6%.
  - **Supported:** 21–28 Jan −12% → 0% (**+£406**). 4–7 Jan +5% only (next 7 is level with the market: **+£63**; not 0%).
- **Valentine / February:**
  - 12–16 Feb kept P0 / −22% (n 1; thin), wider P20 / −6%. 13–16 Feb wider P40 / −3%.
  - NL P25–P50 on every February night; market 24–31% on 11–14 Feb vs STLY 8–16%.
  - **Supported (changed from 1 Jan because of the −5% save):**
    - 11–25 Feb −5% → 0% (+£307).
    - 13–14 Feb to +10% (a further +£83).
    - 2–3 Feb −8% → 0% (+£61).
  - About **+£451** (estimate).
- **Total P05 supported today: about +£920 list** (was +£1,098 / +£537 before the saves).

**3. P06: min 185 (numbers only; a-p06-reopen-0912).**
- The save eased 4–7 Jan and 24–28 Jan from −15% to −10%. 4–7 Jan rose £46 (6 and 7 Jan now £196 / £194, so the floor no longer binds there).
- **On 24–28 Jan it changed nothing (−£4):** OBA deepened −10% → −15% over the same nights. On 25 Jan, 240 × 0.85 × 0.90 = £184, so **min £185 applies on 25, 26 and 27 Jan.**
- Airbnb kept P11–P20; NL under P25 on all 19 open nights. `recommend` reads raise.
- **No proposal (policy).** For Corentin: confirm (state the floor) or revert. Numbers: £200 floor +£86 on 9 nights; 24–28 Jan at 0% DSO about +£100 (estimate).

**4. P11: 3–10 Jan blocked; 11–14 Jan Masters gap.**
- 3–10 Jan is still a Smoobu "Blocked channel" (created 31 Dec 17:39 Smoobu time; author and reason NOT CHECKED, t-p11-block-0101). **Open to 28 Feb: 40 nights, £7,091 room** (1 Jan £7,028).
- **Masters gap 11–14 Jan:**
  - The 1 Jan saves did what the 1 Jan call asked: 11–12 Jan −10%, **13–14 Jan −5% with min 2** (+£49 on the 4 nights).
  - **The gap now sells as 11–14, 11–15, 12–15 or 13–15.** 11–13 and 12–14 stay closed, because min 3 on arrival 11 and 12 Jan.
  - Comps did not add a Masters premium (kept 11–14 Jan £215 → £211).
  - **So P11 11–14 Jan sits at kept P67–P80 / +4% to +8%, and the evidence supports no further move. Hold.** The kept set's "lower −7%" on 13–15 Jan rests on n 5 against wider P63: not enough to cut.
  - 11–12 Jan min 3 → 2 would let 11–13 and 12–14 sell (t-gapfill-2012). It is a min-stay call, not a price call.
- **18–31 Jan:** kept P0–P43, NL under P25 on 9 of 14 nights, `recommend` fix-listing. **The −8% / −5% rows are not supported: → 0%**, +£163 (18–21 +£51, 24–28 +£65, 22–23 +£19, 29–31 +£28).
- **February:** raise +5% at kept P0–P14. **22 Jan–28 Feb −5% → 0%** on 7–28 Feb: **+£224**.
- **Total about +£387 list** (estimate; was +£449).

**5. SEG: 17–22 Jan sold; the new 6–14 Feb stay; the rest of January.**
- **New record: Airbnb 6–14 Feb, 8 nights**, created 1 Jan 10:06 Smoobu time, 36 days' lead, covering Chinese New Year (7 Feb) and Valentine Saturday (13 Feb).
  - **What it paid:** host-side total £1,744.00 = **£218.00 / night incl. cleaning** (guest service fee not in Smoobu). Room = total − £165 = **£1,579 (PriceLabs' booked ADR £197.38 × 8)**, or £1,594 if only £150 cleaning is inside (no linen line on this record).
  - **Against the list:** the Smoobu / PriceLabs list at the 1 Jan 06:54Z snapshot was **£2,193 (£274 / n)**, so the room is **0.720–0.727 of list**. 0.720 equals 0.9 × 0.8 to within 4p; 0.85 × 0.85 = 0.7225 is within £5. **Which Smoobu Airbnb rules stacked: NOT CHECKED** (a-airbnb-rules).
  - **Against policy:** policy for 7–27 nights is 0.85, i.e. £1,864, so about **−£285 vs policy** (estimate).
  - **Against comps, same 6–14 Feb dates:** kept P0 / −24% (kept £244 / £249 / £321 / £404, median £285), **wider P20 / −24%** (£287.50, n 15), 3-bed band with unrated listings £366 (n 40).
  - **Against NL:** room £197 / n is under P25 (£229–£252) on all 8 nights; NL P50 is £290–£297.
  - **Against our own 1 Jan position:** our 31 Jan–5 Feb / 12–16 Feb cards were kept P0 / −30% to −43% on 1 Jan. The stay sold at the bottom of the set.
- **17–22 Jan stay:** unchanged. £178.16 / n = wider P23 / −35% (same dates, today). The "Cancellation" labels are generic (see Overnight).
- **Rest of January, still open: 23 nights, £6,052** (3–16 Jan 14 n, 23–31 Jan 9 n).
  - The saves (−15% → −10%) and OBA lifted 3–7 Jan +£64, 10–14 Jan +£53, 24–28 Jan +£83, 31 Jan–3 Feb +£207.
  - **New −5% min 2 on 15–16 Jan cut 16 Jan by £63** (OBA −20% there).
  - 3–14 Jan is still kept P0 / −11% to −50%; wider P14–P50; NL P25–P50 and under P25 on 11, 12 and 14 Jan.
- **Calls (confirm or revert):**
  - 3–7 Jan, 10–14 Jan and 31 Jan–3 Feb −10% → −5% (+£187). That is the `recommend` +5%, and replaces the old −8% / −6% target.
  - **24–28 Jan: hold −10%** (wider P44–P53, NL P50–P75).
  - **15–16 Jan: hold** (wider P60).
  - February −6% → 0% on 14–28 Feb (+£299; estimate, DSO level read on 15 Feb only).
  - **Total about +£486.** Do not accept base 433 (base still 450).

**6. EW13: 3 Jan; February.**
- 3 Jan: **confirm the block, no price ask.** Nothing changed.
- February: no save; open nights +£17 (21 nights £4,056).
  - Airbnb wider P34–P48; 1-bed P53–P71 / +2% to +23%; NL P75–P90 on 15 of 21 nights.
  - **Call unchanged: 8–28 Feb −5% → 0% (+£213)**, on our own pace (63% vs 25%), not the market.
- **New: 1–31 Mar −5% (1 Jan 20:17:25Z)** sits outside the comp window and against a 63% next-60 pace. Confirm or revert; no comp evidence either way.

**7. EW19: in residence (31 Dec–21 Feb); 21 Feb onwards.**
- The stay is unchanged. 21–28 Feb: 8 open nights, £1,820 (+£26, engine).
- Wider P39–P55; 1-bed P62–P73 / +20% to +38%; NL P75–P90, at or above P90 on 23 and 26 Feb. Next 60: 85% vs 25%.
- **Revert −5% → 0% on 21–28 Feb (+£96).** No save on EW19.

**8. P14 (numbers only).**
- 60 of 60 nights open at £536; 0% booked vs 19–33%. Pushed 2 Jan 06:27:42Z.
- Primrose Hill 1-beds cut Masters again (14–17 Jan kept £213 → £183; 11–15 Jan £164 → £151). So P14 is kept P100 / +254% (11–15 Jan) and +192% (14–17 Jan).

## What changed since 1 Jan (comp-central)
- **Calendar:** 1 new Smoobu record, **SEG Airbnb 6–14 Feb** (8 n, £1,744 host-side, £218 / n = wider P20 / −24%). No cancellation. P11 3–10 Jan still blocked; EW13 3 Jan still blocked.
- **Edits:** **22 price / min-stay saves on my listings (1 Jan 20:09–20:17Z). Almost all are partial reverts of the 29–31 Dec cuts:** P05 about +£583, SEG 3–7 / 10–14 / 24–28 Jan / 31 Jan–3 Feb +£407, P11 +£78, P06 +£46. New cuts: SEG 15–16 Jan and 4–5 Feb −5%, EW13 March −5%. They also explain the 20:10–20:18Z push wave (EW19 excepted).
- **Engine:**
  - SEG OBA eased after the booking (15 Feb −6%; February non-DSO nights +£32–46).
  - P06 OBA deepened on 24–28 Jan (−10% → −15%), cancelling the DSO ease.
  - P06 21–23 Jan −£40; EW13 +£17; EW19 +£26.
- **Comps:**
  - 0 replaced; 80 of 80 pages live; +1 review on 10 comps; no kept median rating moved.
  - Kept medians: P05 Valentine fell (12–16 Feb £590 → £516; kept n 2 → 1).
  - SEG comps rose over Masters (13–17 Jan kept £295 → £337; wider 11–14 Jan £164 → £241) and on 17–23 Jan (kept £289 → £333).
  - P11 Masters flat to down (11–14 Jan £215 → £211); P14 Masters down again.
- **Changed calls:**
  - **P11 11–14 Jan:** from "−15% → −10%, min 3 → 2" (done) to **hold**; total call +£449 → +£387.
  - **SEG:** target −8% / −6% → **−5% where kept P0**, hold 24–28 Jan and 15–16 Jan; +£401 → about +£486, now including February −6% → 0%.
  - **P05:** +£1,098 / +£537 → about +£920 after the saves.
  - **P06:** the floor binds on 25–27 Jan, not 6 / 7 / 25 Jan (+£121 → +£86 at £200).
- **Unchanged:** EW13 +£213, EW19 +£96, EW13 3 Jan confirm, P14 numbers only.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2027-01-02 06:58:55–07:13:43Z. Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded. Rating (reviews) and sleeps come from each listing page (2 Jan 06:59–07:01Z). "n/a" = not returned in the search (booked or filtered). Every priced row is in `data/snapshots/2027-01-02/comps.csv` (tag `comp-central 2027-01-02`). EW4 = the EW kept set at adults 4. Room totals: Smoobu GET `/api/rates` 2 Jan. Kept-set differentiators are unchanged since 30 Dec (same ids).

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 2 Jan | Sat 2 Jan–Mon 4 Jan (2n) | Sun 3 Jan–Thu 7 Jan (4n) | Sun 3 Jan–Fri 8 Jan (5n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Wed 13 Jan (3n) | Sun 10 Jan–Fri 15 Jan (5n) | Mon 11 Jan–Thu 14 Jan (3n) | Wed 13 Jan–Sun 17 Jan (4n) | Thu 14 Jan–Sun 17 Jan (3n) | Fri 15 Jan–Sun 17 Jan (2n) | Sun 17 Jan–Sat 23 Jan (6n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Sat 23 Jan–Tue 26 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Sun 24 Jan–Fri 29 Jan (5n) | Tue 26 Jan–Thu 28 Jan (2n) | Fri 29 Jan–Sun 31 Jan (2n) | Fri 29 Jan–Tue 2 Feb (4n) | Sat 30 Jan–Mon 1 Feb (2n) | Sun 31 Jan–Tue 2 Feb (2n) | Sun 31 Jan–Wed 3 Feb (3n) | Sun 31 Jan–Fri 5 Feb (5n) | Mon 1 Feb–Wed 3 Feb (2n) | Tue 2 Feb–Fri 5 Feb (3n) | Fri 5 Feb–Mon 8 Feb (3n) | Sat 6 Feb–Mon 8 Feb (2n) | Sat 6 Feb–Thu 11 Feb (5n) | Sat 6 Feb–Sun 14 Feb (8n) | Fri 12 Feb–Sun 14 Feb (2n) | Fri 12 Feb–Tue 16 Feb (4n) | Sat 13 Feb–Tue 16 Feb (3n) | Sun 14 Feb–Wed 17 Feb (3n) | Mon 15 Feb–Thu 18 Feb (3n) | Mon 15 Feb–Fri 19 Feb (4n) | Fri 19 Feb–Mon 22 Feb (3n) | Sun 21 Feb–Wed 24 Feb (3n) | Fri 26 Feb–Sun 28 Feb (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (51) | n/a | n/a | n/a | £297 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £317 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | £230 | £223 | £243 | £277 | n/a | n/a | n/a | £216 | £241 | £242 | £262 | £302 | £216 | £266 | £320 | £257 | £240 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £298 | £315 | £346 | £285 | £249 | £349 | £299 | £312 | £306 | £304 | £292 | £317 | £298 | £364 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (318) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | n/a | £337 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £321 | n/a | n/a | £378 | n/a | n/a | n/a | £341 | n/a | n/a | n/a | n/a | £393 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.92 (36) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £360 | £341 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (385) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £236 | n/a | n/a | n/a | n/a | £227 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.83 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £404 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | £368 | n/a | £301 | £328 | £362 | £397 | £355 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £363 | £336 | £397 | n/a | n/a | n/a | £476 | £416 | n/a | £397 | £363 | £363 | n/a | £336 | £321 | n/a | £346 | £363 | n/a | n/a | n/a | n/a | n/a | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.71 (62) | £412 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £400 | £333 | £400 | £400 | £367 | £367 | £340 | £400 | £400 | £350 | £400 | £400 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £400 | £350 | £367 | £367 | £367 | £350 | £367 | £367 | n/a | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | £444 | £413 | £413 | £389 | £413 | £398 | £413 | n/a | £416 | £484 | £484 | £453 | £453 | £429 | £484 | £484 | n/a | n/a | n/a | n/a | n/a | £484 | £453 | n/a | n/a | n/a | n/a | £484 | £438 | £453 | £453 | £453 | £438 | £453 | n/a | £484 | by Paddington station (title) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | £266 | £263 | £270 | £279 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £287 | n/a | £272 | £244 | n/a | £276 | £277 | £270 | n/a | £270 | n/a | n/a | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| [1154509025835388096](https://www.airbnb.co.uk/rooms/1154509025835388096) | 0.94 | 3/7 | 4.77 (158) | n/a | £244 | £239 | £252 | £262 | n/a | n/a | n/a | £239 | £252 | n/a | n/a | n/a | n/a | £262 | £262 | £252 | £252 | £239 | £262 | n/a | n/a | n/a | £288 | £286 | £281 | £314 | £304 | n/a | n/a | n/a | n/a | £314 | £296 | £304 | £304 | £304 | £296 | n/a | n/a | £334 | 157 reviews, Marylebone (title); ADDED 27 Dec replacing 40810873 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £390 (2) | £244 (3) | £251 (4) | £270 (5) | £278 (4) | £420 (2) | £384 (2) | £413 (1) | £265 (4) | £252 (3) | £337 (3) | £338 (2) | £351 (2) | £333 (3) | £333 (4) | £360 (4) | £257 (5) | £363 (5) | £336 (5) | £398 (4) | £442 (2) | £350 (3) | £400 (1) | £380 (4) | £341 (3) | £311 (2) | £397 (3) | £317 (5) | £315 (3) | £346 (1) | £311 (4) | £285 (4) | £374 (4) | £322 (6) | £338 (6) | £306 (5) | £335 (4) | £296 (5) | £367 (3) | £332 (2) | £364 (3) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | £382 (3) | £230 (7) | £223 (7) | £261 (10) | £270 (8) | £390 (4) | £413 (7) | £267 (12) | £216 (13) | £241 (15) | £339 (10) | £355 (9) | £224 (5) | £275 (13) | £211 (14) | £302 (8) | £282 (14) | £252 (17) | £256 (16) | £262 (9) | £381 (4) | £346 (12) | £325 (3) | £360 (5) | £348 (12) | £333 (11) | £314 (5) | £301 (18) | £320 (14) | £325 (3) | £283 (14) | £288 (15) | £356 (6) | £297 (16) | £302 (16) | £270 (13) | £275 (13) | £270 (15) | £320 (14) | £245 (14) | £363 (4) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £397 (6) | £300 (17) | £301 (19) | £298 (20) | £277 (15) | £378 (12) | £448 (21) | £355 (25) | £384 (30) | £355 (31) | £367 (27) | £400 (26) | £302 (15) | £415 (37) | £284 (23) | £362 (15) | £436 (26) | £365 (30) | £382 (36) | £303 (18) | £387 (14) | £397 (32) | £372 (13) | £360 (15) | £392 (28) | £400 (33) | £314 (13) | £359 (38) | £357 (30) | £359 (12) | £362 (37) | £366 (40) | £386 (14) | £350 (33) | £365 (34) | £351 (29) | £351 (29) | £322 (36) | £359 (32) | £299 (31) | £418 (12) | |
| **SEG: room total (status)** | | | | £626 (not bookable (min 3 on arrival)) | £978 (open) | £1,213 (open) | £719 (open) | £472 (not bookable (min 3 on arrival)) | £485 (not bookable (min 3 on arrival)) | £695 (open) | £633 (open) | £1,083 (open) | £642 (open) | £964 (open) | £745 (open) | £514 (open) | £1,771 (not open (Booked/Booked (Check-In))) | £567 (not open (Booked)) | £666 (not open (Booked)) | £873 (open) | £831 (open) | £1,432 (open) | £584 (not bookable (min 3 on arrival)) | £694 (not bookable (min 3 on arrival)) | £1,256 (open) | £648 (not bookable (min 3 on arrival)) | £562 (not bookable (min 3 on arrival)) | £826 (open) | £1,378 (open) | £528 (not bookable (min 3 on arrival)) | £816 (open) | £969 (not open (Booked/Booked (Check-In))) | £637 (not open (Booked/Booked (Check-In))) | £1,518 (not open (Booked/Booked (Check-In))) | £2,489 (not open (Booked/Booked (Check-In))) | £671 (not open (Booked)) | £1,270 (not open (Booked)) | £937 (not open (Booked)) | £898 (not bookable (min 4 on arrival)) | £891 (open) | £1,204 (open) | £997 (not bookable (min 4 on arrival)) | £908 (not bookable (min 4 on arrival)) | £676 (not bookable (min 4 on arrival)) | Smoobu GET /api/rates 2 Jan (live stored rate) |
| **SEG: comparable /n** | | | | – | £218 obs | £208 obs | £228 obs | – | – | £222 obs | £207 obs | £189 obs | £209 obs | £215 obs | £234 obs | £268 obs | – | – | – | £265 obs | £255 obs | £239 obs | – | – | £268 obs | – | – | £253 obs | £232 obs | – | £251 obs | – | – | – | – | – | – | – | – | £269 obs | £258 obs | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | P0 / -11% | P0 / -17% | P0 / -16% | – | – | P0 / -42% | P0 / -50% | P0 / -29% | P0 / -17% | P0 / -36% | P0 / -31% | P0 / -24% | – | – | – | P60 / +3% | P40 / -30% | P20 / -29% | – | – | P33 / -24% | – | – | P0 / -26% | P0 / -26% | – | P0 / -21% | – | – | – | – | – | – | – | – | P0 / -20% | P0 / -13% | – | – | – | |
| SEG: pct / vs wider | | | | – | P43 / -6% | P43 / -7% | P30 / -13% | – | – | P14 / -46% | P50 / -22% | P46 / -13% | P47 / -13% | P30 / -37% | P33 / -34% | P60 / +20% | – | – | – | P50 / -6% | P53 / +1% | P44 / -7% | – | – | P33 / -23% | – | – | P17 / -27% | P18 / -30% | – | P33 / -17% | – | – | – | – | – | – | – | – | P46 / -2% | P40 / -4% | – | – | – | |
| SEG: pct / vs 3-bed band | | | | – | P24 / -28% | P21 / -31% | P25 / -24% | – | – | P14 / -50% | P28 / -42% | P20 / -51% | P29 / -41% | P19 / -41% | P19 / -42% | P33 / -11% | – | – | – | P27 / -39% | P30 / -30% | P22 / -37% | – | – | P12 / -33% | – | – | P7 / -35% | P6 / -42% | – | P21 / -30% | – | – | – | – | – | – | – | – | P28 / -23% | P25 / -20% | – | – | – | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 2 Jan | Sat 2 Jan–Mon 4 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Tue 5 Jan–Thu 7 Jan (2n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Sun 10 Jan–Wed 13 Jan (3n) | Thu 14 Jan–Sun 17 Jan (3n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Tue 26 Jan–Thu 28 Jan (2n) | Fri 29 Jan–Sun 31 Jan (2n) | Sat 30 Jan–Mon 1 Feb (2n) | Sun 31 Jan–Tue 2 Feb (2n) | Mon 1 Feb–Wed 3 Feb (2n) | Tue 2 Feb–Fri 5 Feb (3n) | Fri 5 Feb–Mon 8 Feb (3n) | Thu 11 Feb–Sun 14 Feb (3n) | Fri 12 Feb–Sun 14 Feb (2n) | Fri 12 Feb–Tue 16 Feb (4n) | Sat 13 Feb–Tue 16 Feb (3n) | Sat 13 Feb–Wed 17 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Mon 15 Feb–Fri 19 Feb (4n) | Fri 19 Feb–Mon 22 Feb (3n) | Mon 22 Feb–Fri 26 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | n/a | £349 | £303 | £390 | £329 | £390 | £349 | £390 | £349 | £349 | £390 | n/a | n/a | n/a | n/a | n/a | £359 | £419 | £482 | £496 | £478 | £478 | £438 | £461 | n/a | n/a | n/a | n/a | n/a | £438 | £418 | £461 | £418 | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | £391 | £331 | £391 | £351 | £391 | £351 | £351 | £391 | £391 | £351 | £391 | £351 | £351 | £331 | £391 | £450 | £450 | £450 | £450 | n/a | n/a | £542 | £592 | £516 | £531 | £509 | £521 | £501 | £542 | £501 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (32) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (15) | n/a | £383 | £364 | £400 | £375 | £400 | £383 | £400 | £383 | £383 | £400 | £400 | £383 | £400 | £383 | £383 | £375 | £400 | n/a | n/a | £400 | £400 | £383 | £383 | n/a | n/a | n/a | n/a | n/a | £383 | £375 | £383 | £375 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.85 (40) | n/a | n/a | n/a | n/a | £425 | n/a | £425 | n/a | £404 | £404 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £698 | £705 | £718 | £641 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £540 | £514 | n/a | n/a | £530 | £534 | £573 | £520 | £473 | £472 | £518 | £578 | £550 | n/a | £545 | £538 | n/a | n/a | n/a | n/a | n/a | n/a | £570 | £560 | £602 | £555 | added 18 Nov |
| **Kept median (n)** | | | | – (0) | £366 (2) | £334 (2) | £391 (3) | £353 (4) | £391 (3) | £367 (4) | £395 (4) | £383 (5) | £367 (4) | £391 (3) | £400 (3) | £383 (3) | £400 (3) | £383 (3) | £383 (3) | £367 (4) | £409 (4) | £482 (3) | £496 (3) | £450 (3) | £464 (4) | £438 (3) | £422 (2) | £542 (1) | £592 (1) | £516 (1) | £531 (1) | £509 (1) | £521 (5) | £501 (5) | £542 (5) | £501 (5) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | £440 (3) | £394 (6) | £364 (6) | £391 (7) | £385 (8) | £400 (7) | £394 (8) | £395 (8) | £392 (10) | £392 (8) | £400 (7) | £395 (8) | £396 (8) | £405 (8) | £396 (8) | £383 (9) | £345 (10) | £400 (9) | £440 (6) | £450 (5) | £429 (6) | £435 (8) | £434 (6) | £437 (5) | £460 (4) | £460 (5) | £430 (5) | £430 (5) | £430 (5) | £460 (9) | £430 (9) | £449 (9) | £418 (11) | |
| **P05: room total (status)** | | | | £795 (not open (Booked/Open)) | £944 (open) | £2,233 (open) | £624 (not bookable (min 3 on arrival)) | £1,289 (open) | £660 (not bookable (min 3 on arrival)) | £977 (open) | £626 (open) | £941 (not open (Booked (Check-In))) | £993 (not open (Booked)) | £667 (not open (Booked)) | £739 (not open (Booked)) | £1,164 (open) | £786 (not bookable (min 3 on arrival)) | £1,144 (open) | £1,067 (open) | £1,459 (open) | £731 (not bookable (min 3 on arrival)) | £806 (not open (Booked/Booked (Check-In))) | £784 (not open (Booked)) | £748 (not open (Booked)) | £719 (not open (Booked)) | £1,089 (open) | £1,234 (not open (Booked/Booked (Check-In))) | £1,194 (open) | £815 (not bookable (min 3 on arrival)) | £1,578 (open) | £1,171 (open) | £1,559 (open) | £1,159 (open) | £1,552 (open) | £1,192 (open) | £1,517 (open) | Smoobu GET /api/rates 2 Jan (live stored rate) |
| **P05: comparable /n** | | | | – | £306 obs | £263 obs | – | £296 obs | – | £314 obs | £337 obs | – | – | – | – | £362 obs | – | £357 obs | £337 obs | £328 obs | – | – | – | – | – | £392 obs | – | £423 obs | – | £404 obs | £416 obs | £400 obs | £413 obs | £398 obs | £423 obs | £390 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | P0 / -16% | P0 / -21% | – | P0 / -16% | – | P0 / -14% | P0 / -15% | – | – | – | – | P33 / -6% | – | P33 / -7% | P0 / -12% | P0 / -11% | – | – | – | – | – | P33 / -10% | – | P0 / -22% | – | P0 / -22% | P0 / -22% | P0 / -21% | P20 / -21% | P20 / -21% | P20 / -22% | P20 / -22% | |
| P05: pct / vs wider | | | | – | P17 / -22% | P17 / -28% | – | P12 / -23% | – | P12 / -20% | P25 / -15% | – | – | – | – | P38 / -9% | – | P38 / -10% | P33 / -12% | P40 / -5% | – | – | – | – | – | P33 / -10% | – | P0 / -8% | – | P20 / -6% | P40 / -3% | P40 / -7% | P33 / -10% | P33 / -7% | P22 / -6% | P45 / -7% | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 2 Jan | Sat 2 Jan–Mon 4 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Wed 13 Jan (3n) | Sun 10 Jan–Fri 15 Jan (5n) | Mon 11 Jan–Thu 14 Jan (3n) | Mon 11 Jan–Fri 15 Jan (4n) | Tue 12 Jan–Fri 15 Jan (3n) | Wed 13 Jan–Fri 15 Jan (2n) | Thu 14 Jan–Sun 17 Jan (3n) | Fri 15 Jan–Sun 17 Jan (2n) | Mon 18 Jan–Thu 21 Jan (3n) | Mon 18 Jan–Fri 22 Jan (4n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Sun 24 Jan–Fri 29 Jan (5n) | Tue 26 Jan–Thu 28 Jan (2n) | Fri 29 Jan–Sun 31 Jan (2n) | Fri 29 Jan–Mon 1 Feb (3n) | Sat 30 Jan–Mon 1 Feb (2n) | Sun 31 Jan–Tue 2 Feb (2n) | Mon 1 Feb–Wed 3 Feb (2n) | Fri 5 Feb–Mon 8 Feb (3n) | Sun 7 Feb–Wed 10 Feb (3n) | Fri 12 Feb–Sun 14 Feb (2n) | Fri 12 Feb–Mon 15 Feb (3n) | Fri 12 Feb–Tue 16 Feb (4n) | Sat 13 Feb–Tue 16 Feb (3n) | Mon 15 Feb–Thu 18 Feb (3n) | Mon 15 Feb–Fri 19 Feb (4n) | Fri 19 Feb–Mon 22 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | n/a | £260 | £278 | £272 | £252 | £272 | £260 | £272 | n/a | n/a | £296 | £286 | £275 | £316 | £316 | £292 | £292 | n/a | £316 | n/a | n/a | n/a | n/a | £316 | £418 | £445 | £488 | £441 | £419 | £421 | £397 | £390 | £432 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (188) | £312 | £278 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £267 | £259 | £282 | £282 | £267 | £267 | n/a | n/a | £306 | £282 | n/a | £282 | £282 | n/a | £267 | £338 | £322 | £300 | £303 | £267 | £259 | n/a | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | £239 | n/a | n/a | £215 | £196 | £215 | £203 | £215 | £239 | n/a | n/a | n/a | £217 | n/a | £258 | n/a | £233 | £214 | £258 | n/a | £281 | £306 | £306 | £306 | n/a | £410 | £454 | £406 | £384 | n/a | £362 | £354 | £397 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | £338 | £288 | £338 | £267 | n/a | n/a | £256 | £267 | n/a | £317 | n/a | £417 | £406 | £438 | £438 | £417 | n/a | £400 | £438 | £438 | £417 | £438 | £412 | £388 | £367 | £367 | £388 | £367 | n/a | £367 | £400 | £394 | £417 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | £248 | n/a | £232 | £208 | n/a | £208 | £196 | £208 | £232 | £221 | £252 | £261 | £274 | £292 | £423 | £381 | £336 | £322 | n/a | £426 | n/a | £399 | n/a | n/a | £447 | £410 | £454 | n/a | £384 | £386 | £362 | £354 | £397 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.75 (16) | n/a | £261 | n/a | £240 | £252 | £270 | £270 | n/a | n/a | n/a | n/a | n/a | £315 | £360 | n/a | £330 | £330 | £306 | £360 | £360 | £330 | £360 | £360 | £360 | £330 | £330 | £360 | £330 | £315 | £330 | £330 | £315 | £330 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | £300 | £238 | £238 | £217 | £200 | £217 | £206 | £217 | £238 | £225 | £250 | £242 | £231 | £262 | £262 | £242 | £242 | £225 | £262 | £262 | £242 | £262 | n/a | n/a | £342 | £342 | £362 | £342 | £331 | £342 | £342 | n/a | £342 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.4 (68) | n/a | n/a | n/a | n/a | n/a | £127 | £128 | £137 | £141 | n/a | n/a | n/a | n/a | £141 | n/a | n/a | n/a | n/a | £141 | n/a | n/a | n/a | £112 | £136 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | £135 | £128 | £135 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | n/a | n/a | n/a | n/a | £160 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.7 (76) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £184 | n/a | n/a | n/a | n/a | £174 | £123 | n/a | £135 | n/a | £184 | n/a | £158 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.6 (45) | £250 | n/a | £195 | n/a | n/a | £152 | £147 | £152 | n/a | £181 | n/a | £152 | n/a | £162 | n/a | n/a | £174 | n/a | £181 | n/a | £238 | n/a | £232 | £239 | £231 | n/a | n/a | £237 | £232 | £233 | £239 | n/a | n/a | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | £270 | n/a | n/a | n/a | n/a | n/a | £270 | n/a | £270 | n/a | n/a | £270 | £270 | n/a | n/a | n/a | £270 | £270 | n/a | £270 | £270 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £275 (6) | £261 (5) | £254 (6) | £228 (6) | £226 (4) | £211 (8) | £203 (9) | £211 (8) | £238 (5) | £223 (4) | £252 (5) | £264 (6) | £274 (7) | £282 (9) | £282 (7) | £292 (7) | £254 (8) | £306 (5) | £260 (10) | £333 (6) | £281 (7) | £333 (6) | £276 (8) | £294 (8) | £354 (6) | £367 (7) | £388 (7) | £342 (7) | £331 (7) | £342 (7) | £352 (8) | £354 (6) | £397 (6) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £282 (18) | £261 (25) | £270 (26) | £220 (43) | £245 (35) | £212 (50) | £204 (46) | £216 (46) | £234 (30) | £267 (31) | £274 (29) | £242 (42) | £231 (47) | £254 (38) | £282 (33) | £266 (46) | £254 (40) | £242 (42) | £258 (37) | £290 (25) | £255 (35) | £273 (28) | £234 (36) | £260 (39) | £297 (39) | £267 (47) | £344 (25) | £326 (32) | £315 (37) | £301 (34) | £300 (41) | £324 (37) | £306 (38) | |
| **P11: room total (status)** | | | | £420 (not open (Blocked/Open)) | £303 (not open (Blocked)) | £322 (not open (Blocked)) | £436 (not open (Blocked)) | £752 (not open (Blocked)) | £448 (open) | £607 (open) | £465 (open) | £316 (open) | £519 (not open (Booked/Booked (Check-In))) | £360 (not open (Booked/Booked (Check-In))) | £430 (open) | £585 (open) | £295 (not bookable (min 3 on arrival)) | £353 (not bookable (min 3 on arrival)) | £503 (open) | £441 (open) | £753 (open) | £300 (not bookable (min 3 on arrival)) | £375 (not bookable (min 3 on arrival)) | £530 (open) | £346 (not bookable (min 3 on arrival)) | £318 (not open (Booked (Check-In))) | £324 (not open (Booked/Booked (Check-In))) | £581 (not open (Booked)) | £548 (open) | £426 (not bookable (min 3 on arrival)) | £606 (open) | £790 (open) | £582 (open) | £559 (open) | £756 (open) | £606 (open) | Smoobu GET /api/rates 2 Jan (live stored rate) |
| **P11: comparable /n** | | | | – | – | – | – | – | £221 list | £212 list | £228 list | £256 list | – | – | £214 list | £205 list | – | – | £242 list | £219 list | £203 list | – | – | £253 list | – | – | – | – | £260 list | – | £282 list | £264 list | £273 list | £264 list | £255 list | £282 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | – | – | – | – | P75 / +5% | P67 / +4% | P75 / +8% | P80 / +8% | – | – | P17 / -19% | P0 / -25% | – | – | P29 / -17% | P25 / -14% | P0 / -34% | – | – | P43 / -10% | – | – | – | – | P0 / -29% | – | P14 / -18% | P14 / -20% | P14 / -20% | P12 / -25% | P0 / -28% | P0 / -29% | |
| P11: pct / vs wider | | | | – | – | – | – | – | P54 / +5% | P52 / +4% | P52 / +6% | P63 / +10% | – | – | P40 / -11% | P36 / -11% | – | – | P39 / -9% | P35 / -14% | P31 / -16% | – | – | P43 / -1% | – | – | – | – | P47 / -3% | – | P44 / -13% | P35 / -16% | P44 / -9% | P37 / -12% | P24 / -22% | P45 / -8% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 2 Jan | Sat 2 Jan–Mon 4 Jan (2n) | Sun 3 Jan–Mon 4 Jan (1n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Wed 13 Jan (3n) | Thu 14 Jan–Sun 17 Jan (3n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Fri 29 Jan–Sun 31 Jan (2n) | Sat 30 Jan–Mon 1 Feb (2n) | Sun 31 Jan–Tue 2 Feb (2n) | Mon 1 Feb–Wed 3 Feb (2n) | Fri 5 Feb–Mon 8 Feb (3n) | Mon 8 Feb–Thu 11 Feb (3n) | Fri 12 Feb–Sun 14 Feb (2n) | Fri 12 Feb–Tue 16 Feb (4n) | Sat 13 Feb–Tue 16 Feb (3n) | Mon 15 Feb–Thu 18 Feb (3n) | Mon 15 Feb–Fri 19 Feb (4n) | Fri 19 Feb–Mon 22 Feb (3n) | Sun 21 Feb–Wed 24 Feb (3n) | Mon 22 Feb–Thu 25 Feb (3n) | Wed 24 Feb–Sun 28 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (50) | n/a | n/a | £226 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £265 | £282 | £259 | n/a | n/a | £246 | n/a | £260 | £244 | £258 | £256 | £261 | £248 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | £195 | n/a | £204 | £204 | £204 | n/a | £204 | £233 | £262 | £252 | £252 | £262 | £247 | £252 | £252 | £247 | £252 | n/a | £252 | £247 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.8 (30) | n/a | n/a | n/a | £120 | £101 | £108 | £122 | £124 | £138 | £127 | £231 | £202 | £155 | £136 | £143 | £130 | £162 | n/a | £136 | £130 | £128 | £145 | n/a | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £175 | £171 | £212 | £179 | £175 | £194 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (71) | n/a | £293 | £207 | £208 | £189 | £171 | n/a | £232 | £235 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.57 (75) | £280 | n/a | £280 | £280 | £270 | £270 | n/a | n/a | n/a | n/a | n/a | £280 | £280 | £280 | £270 | £270 | £280 | £265 | £270 | £270 | £265 | £270 | n/a | £270 | £265 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (39) | n/a | n/a | £158 | n/a | £149 | n/a | n/a | n/a | n/a | £162 | n/a | n/a | n/a | £150 | £153 | £133 | n/a | n/a | n/a | £135 | n/a | n/a | £139 | £136 | £146 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | n/a | n/a | £253 | £253 | £233 | £233 | n/a | £253 | £253 | £253 | £253 | n/a | £253 | £253 | £233 | £233 | £253 | £223 | £233 | £233 | £223 | £233 | £233 | £233 | £223 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.81 (42) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £324 | £286 | n/a | n/a | £264 | £264 | £267 | £270 | n/a | £285 | £296 | £290 | £282 | £314 | £283 | £291 | £302 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £354 | £330 | £330 | £354 | £317 | £330 | n/a | £317 | £330 | £343 | £350 | £337 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | n/a | n/a | £275 | £275 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £275 | £275 | n/a | £252 | £275 | £275 | £252 | £275 | £275 | £275 | £253 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | £260 | £260 | £252 | n/a | n/a | £260 | £260 | £260 | £260 | £260 | £292 | £324 | £315 | £315 | £324 | n/a | £315 | £315 | n/a | n/a | n/a | £315 | £307 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (10) | n/a | n/a | £199 | £199 | £218 | n/a | n/a | £237 | £237 | £237 | n/a | n/a | n/a | £237 | £231 | £231 | n/a | n/a | n/a | £231 | £228 | £231 | £231 | £231 | £228 | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £176 | n/a | n/a | n/a | n/a | £176 | £176 | n/a | £176 | n/a | £206 | £207 | £176 | £176 | n/a | £176 | n/a | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (5) | n/a | n/a | £200 | £200 | £193 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £193 | £193 | n/a | n/a | n/a | n/a | £189 | n/a | n/a | n/a | £189 | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £280 (1) | £293 (1) | £239 (6) | £253 (5) | £233 (7) | £214 (6) | £122 (1) | £232 (5) | £244 (6) | £229 (6) | £253 (3) | £232 (4) | £264 (7) | £264 (9) | £263 (10) | £270 (9) | £271 (6) | £252 (7) | £272 (8) | £256 (10) | £247 (9) | £258 (9) | £256 (7) | £265 (10) | £250 (10) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £218 (23) | £194 (23) | £195 (69) | £199 (60) | £188 (81) | £207 (74) | £216 (40) | £201 (66) | £216 (49) | £204 (74) | £224 (47) | £204 (51) | £195 (74) | £200 (74) | £225 (97) | £207 (92) | £216 (55) | £217 (88) | £223 (89) | £204 (92) | £208 (110) | £216 (102) | £202 (100) | £197 (100) | £222 (100) | |
| Wider 1-bed only (n) | | | | £145 (13) | £152 (14) | £139 (35) | £139 (30) | £140 (37) | £162 (39) | £140 (20) | £145 (34) | £152 (22) | £156 (41) | £148 (22) | £156 (25) | £145 (38) | £145 (40) | £169 (52) | £159 (52) | £156 (33) | £172 (51) | £166 (44) | £166 (47) | £163 (64) | £175 (55) | £169 (51) | £155 (54) | £173 (53) | |
| **EW13: room total (status)** | | | | £565 (not open (Blocked/Open)) | £266 (not open (Blocked)) | £391 (not open (Booked)) | £421 (not open (Booked)) | £606 (not open (Booked)) | £652 (not open (Booked)) | £444 (not open (Booked)) | £482 (not open (Booked)) | £494 (not open (Booked)) | £480 (not open (Booked)) | £504 (not open (Booked)) | £486 (not open (Booked)) | £416 (not open (Booked)) | £376 (not open (Booked)) | £624 (not open (Booked)) | £569 (open) | £403 (not bookable (min 3 on arrival)) | £772 (open) | £573 (open) | £562 (open) | £752 (open) | £586 (open) | £572 (open) | £583 (open) | £809 (open) | Smoobu GET /api/rates 2 Jan (live stored rate) |
| **EW13: comparable /n** | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | £187 obs | – | £176 obs | £188 obs | £185 obs | £173 obs | £191 obs | £187 obs | £190 obs | £183 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P22 / -31% | – | P0 / -30% | P12 / -31% | P30 / -28% | P22 / -30% | P11 / -26% | P29 / -27% | P20 / -28% | P10 / -27% | |
| EW13: pct / vs wider | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P48 / -10%; 1-bed +17% | – | P35 / -19%; 1-bed +2% | P38 / -16%; 1-bed +13% | P46 / -9%; 1-bed +12% | P39 / -17%; 1-bed +6% | P38 / -12%; 1-bed +9% | P43 / -7%; 1-bed +11% | P47 / -4%; 1-bed +22% | P34 / -17%; 1-bed +6% | |
| **EW19: room total (status)** | | | | £512 (not open (Booked/Open)) | £213 (not open (Booked)) | £391 (not open (Booked)) | £412 (not open (Booked)) | £606 (not open (Booked)) | £643 (not open (Booked)) | £435 (not open (Booked)) | £472 (not open (Booked)) | £484 (not open (Booked)) | £470 (not open (Booked)) | £494 (not open (Booked)) | £477 (not open (Booked)) | £443 (not open (Booked)) | £438 (not open (Booked)) | £728 (not open (Booked)) | £699 (not open (Booked)) | £495 (not open (Booked)) | £948 (not open (Booked)) | £703 (not open (Booked)) | £691 (not open (Booked)) | £924 (not open (Booked)) | £710 (not open (Booked)) | £667 (open) | £680 (open) | £943 (open) | Smoobu GET /api/rates 2 Jan (live stored rate) |
| **EW19: comparable /n** | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | £210 obs | £213 obs | £207 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P29 / -18% | P20 / -20% | P20 / -17% | |
| EW19: pct / vs wider | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P51 / +4%; 1-bed +24% | P55 / +8%; 1-bed +38% | P39 / -7%; 1-bed +20% | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 2 Jan | Sat 2 Jan–Mon 4 Jan (2n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (50) | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.8 (30) | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (71) | n/a | £333 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.57 (75) | £280 | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (39) | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | £253 | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.81 (42) | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | £264 | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (10) | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (5) | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £264 (3) | £333 (1) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £253 (15) | £264 (12) | |
| **EW13@4: room total (status)** | | | | £565 (not open (Blocked/Open)) | £266 (not open (Blocked)) | Smoobu GET /api/rates 2 Jan (live stored rate) |
| **EW13@4: comparable /n** | | | | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | – | – | |
| EW13@4: pct / vs wider | | | | – | – | |
| **EW19@4: room total (status)** | | | | £512 (not open (Booked/Open)) | £213 (not open (Booked)) | Smoobu GET /api/rates 2 Jan (live stored rate) |
| **EW19@4: comparable /n** | | | | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | – | – | |
| EW19@4: pct / vs wider | | | | – | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 2 Jan | Sat 2 Jan–Mon 4 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Fri 8 Jan (4n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 8 Jan–Tue 12 Jan (4n) | Sat 9 Jan–Wed 13 Jan (4n) | Thu 21 Jan–Sun 24 Jan (3n) | Thu 21 Jan–Sun 31 Jan (10n) | Fri 22 Jan–Tue 26 Jan (4n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Thu 28 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Wed 27 Jan–Fri 29 Jan (2n) | Thu 28 Jan–Sun 31 Jan (3n) | Fri 29 Jan–Sun 31 Jan (2n) | Mon 1 Feb–Wed 3 Feb (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.75 (28) | n/a | n/a | £296 | £296 | £296 | £296 | £296 | £296 | £266 | £296 | £296 | £296 | £296 | £296 | £296 | £296 | £310 | Superhost |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.62 (42) | n/a | n/a | n/a | n/a | £306 | £259 | £254 | n/a | n/a | n/a | n/a | £268 | £257 | £295 | £290 | £324 | £308 | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | £248 | £240 | £270 | n/a | n/a | n/a | £265 | £216 | £256 | £263 | £266 | £256 | £288 | n/a | £292 | £315 | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | £398 | £386 | n/a | £458 | n/a | £403 | £583 | £532 | £565 | £583 | n/a | £565 | £620 | n/a | £620 | £620 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | £343 | £338 | £388 | £494 | £393 | n/a | £514 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | £439 | £426 | £464 | £464 | £418 | £414 | £482 | £396 | £472 | n/a | £456 | £443 | £481 | £461 | n/a | £464 | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.69 (32) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £252 | n/a | £232 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.86 (56) | n/a | n/a | n/a | n/a | £357 | £306 | £281 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £304 | £315 | £310 | £331 | £350 | £368 | £288 | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (61) | n/a | £188 | £180 | n/a | £205 | £180 | £180 | £188 | £164 | £180 | £188 | £188 | £180 | £205 | £188 | n/a | £205 | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| [1334694419968887033](https://www.airbnb.co.uk/rooms/1334694419968887033) | 0.49 | 2/5 | 4.68 (56) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £294 | n/a | n/a | £294 | £294 | £290 | £302 | £294 | £302 | £352 | Luxury 2-bed (title); ADDED 22 Dec replacing 854346637654279747 (page HTTP 410 = inactive) |
| [1445115792508046593](https://www.airbnb.co.uk/rooms/1445115792508046593) | 0.88 | 2/6 | 4.55 (20) | n/a | n/a | n/a | n/a | £265 | £250 | £246 | £329 | £294 | £298 | n/a | £271 | £280 | £307 | £317 | £323 | £307 | Superhost, 2 bath, Marylebone (title); ADDED 27 Dec replacing 1700204078606711134 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £343 (5) | £317 (6) | £342 (4) | £331 (8) | £296 (7) | £281 (7) | £296 (9) | £280 (6) | £296 (7) | £295 (6) | £282 (8) | £290 (9) | £302 (9) | £296 (7) | £323 (7) | £310 (9) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £322 (23) | £300 (55) | £296 (47) | £270 (49) | £326 (47) | £271 (63) | £270 (71) | £309 (66) | £303 (60) | £295 (66) | £270 (77) | £265 (90) | £280 (89) | £306 (72) | £356 (64) | £382 (37) | £304 (77) | |
| **P06: room total (status)** | | | | £645 (not open (Booked/Open)) | £601 (open) | £795 (open) | £400 (not bookable (min 3 on arrival)) | £412 (not bookable (min 3 on arrival)) | £793 (open) | £783 (open) | £668 (open) | £2,090 (open) | £841 (open) | £570 (open) | £555 (open) | £746 (open) | £376 (not bookable (min 3 on arrival)) | £667 (open) | £476 (open) | £585 (not open (Blocked)) | Smoobu GET /api/rates 2 Jan (live stored rate) |
| **P06: comparable /n** | | | | – | £216 obs | £204 obs | – | – | £204 obs | £202 obs | £234 obs | £187 obs | £213 obs | £209 obs | £205 obs | £195 obs | – | £233 obs | £267 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | P20 / -37% | P17 / -36% | – | – | P14 / -31% | P14 / -28% | P11 / -21% | P17 / -33% | P14 / -28% | P17 / -29% | P12 / -28% | P11 / -33% | – | P14 / -21% | P0 / -17% | – | |
| P06: pct / vs wider | | | | – | P27 / -28% | P26 / -31% | – | – | P22 / -25% | P25 / -25% | P32 / -24% | P17 / -38% | P27 / -28% | P32 / -23% | P28 / -23% | P19 / -30% | – | P17 / -34% | P14 / -30% | – | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 2 Jan | Sat 2 Jan–Mon 4 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Wed 13 Jan (3n) | Mon 11 Jan–Wed 13 Jan (2n) | Mon 11 Jan–Fri 15 Jan (4n) | Thu 14 Jan–Sat 16 Jan (2n) | Thu 14 Jan–Sun 17 Jan (3n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Fri 29 Jan–Sun 31 Jan (2n) | Sat 30 Jan–Mon 1 Feb (2n) | Sun 31 Jan–Tue 2 Feb (2n) | Mon 1 Feb–Wed 3 Feb (2n) | Fri 5 Feb–Mon 8 Feb (3n) | Fri 12 Feb–Sun 14 Feb (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | £278 | £152 | £152 | £135 | £152 | £126 | £152 | £168 | £202 | £252 | £252 | £252 | £252 | £252 | £240 | £228 | £210 | £228 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (49) | n/a | £202 | £202 | £185 | £202 | £176 | £202 | £210 | n/a | £278 | £278 | £278 | £278 | £278 | £315 | £352 | £335 | £352 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | £178 | £178 | £160 | £178 | £151 | n/a | £183 | £212 | £248 | £248 | £248 | n/a | £248 | £275 | £302 | £285 | £302 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | £178 | £178 | £160 | £178 | £151 | £178 | £183 | £212 | £248 | £248 | £248 | £248 | £248 | £275 | £302 | £285 | £302 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | £304 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.68 (31) | £264 | £264 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £264 | £264 | £264 | £264 | £264 | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | £308 | £308 | £308 | £308 | £308 | £308 | n/a | £308 | £308 | £308 | n/a | £308 | n/a | £308 | £308 | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (25) | n/a | n/a | £203 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £247 | £274 | £273 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | n/a | £170 | n/a | £170 | £170 | n/a | £212 | n/a | n/a | £200 | £225 | n/a | £225 | £212 | n/a | n/a | n/a | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | n/a | n/a | £284 | £246 | £259 | n/a | £259 | £246 | £259 | £259 | £259 | £259 | £259 | £259 | n/a | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.61 (18) | £182 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £271 (4) | £178 (7) | £202 (7) | £170 (7) | £178 (7) | £151 (5) | £208 (6) | £183 (5) | £212 (5) | £256 (8) | £256 (8) | £256 (6) | £259 (7) | £252 (7) | £275 (5) | £302 (6) | £285 (6) | £302 (6) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £245 (12) | £178 (20) | £203 (17) | £169 (24) | £187 (22) | £153 (27) | £208 (16) | £183 (23) | £215 (13) | £226 (25) | £248 (20) | £182 (26) | £245 (18) | £235 (18) | £222 (19) | £223 (27) | £230 (23) | £282 (18) | |
| **P14: room total (status)** | | | | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,608 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £2,144 (open) | £1,072 (not bookable (min 3 on arrival)) | £1,608 (open) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,608 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | Smoobu GET /api/rates 2 Jan (live stored rate) |
| **P14: comparable /n** | | | | – | – | – | – | – | £536 room | – | £536 room | – | – | – | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | P100 / +254% | – | P100 / +192% | – | – | – | – | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | P96 / +251% | – | P100 / +192% | – | – | – | – | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 2 Jan | Sat 2 Jan–Mon 4 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Wed 13 Jan (3n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Thu 14 Jan–Sun 17 Jan (3n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Fri 29 Jan–Sun 31 Jan (2n) | Sat 30 Jan–Mon 1 Feb (2n) | Sun 31 Jan–Tue 2 Feb (2n) | Mon 1 Feb–Wed 3 Feb (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.43 (23) | £197 | £154 | £142 | £142 | £142 | £142 | £142 | £142 | £176 | £176 | £176 | £176 | n/a | £184 | n/a | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.9 (58) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a | n/a | £210 | £179 | £194 | £194 | £179 | n/a | £194 | £194 | £194 | £194 | £194 | n/a | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.86 (96) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £222 | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.68 (72) | n/a | n/a | n/a | £121 | £130 | n/a | n/a | n/a | £142 | £160 | £170 | £193 | £188 | £176 | £178 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.43 (176) | n/a | n/a | n/a | n/a | £64 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.74 (35) | £162 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £165 | n/a | n/a | n/a | n/a | n/a | none listed |
| **Kept median (n)** | | | | £179 (2) | £154 (1) | £176 (2) | £142 (3) | £142 (5) | £168 (2) | £160 (2) | £142 (1) | £176 (3) | £170 (4) | £176 (3) | £193 (3) | £191 (2) | £184 (3) | £186 (2) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £177 (8) | £154 (7) | £133 (6) | £118 (10) | £138 (10) | £170 (8) | £177 (7) | £172 (6) | £146 (11) | £162 (12) | £170 (11) | £168 (10) | £154 (11) | £179 (11) | £176 (7) | |

```json
{"findings":[
{"ref":"SEG","severity":"critical","finding":"New Airbnb stay 6-14 Feb (8 n, created 1 Jan 10:06 Smoobu time, 36 days' lead; covers CNY 7 Feb and Valentine Sat 13 Feb): £1,744.00 host-side = £218.00/n incl. cleaning = kept P0 / -24% (£285, n 4) and wider P20 / -24% (£287.50, n 15) for the same dates. Room £1,579 (PriceLabs booked ADR £197.38) = 0.720 of the £2,193 list (0.9 x 0.8 to 4p; breakdown NOT CHECKED) vs policy 0.85 (about -£285, estimate); room under NL P25 on all 8 nights. The record is 6-14 Feb, not 6-11 Feb.","source":"Smoobu GET /api/reservations 2 Jan (non-guest fields); prices.csv 1-2 Jan; Airbnb search 2 Jan 06:59-07:14Z; get_listing_neighborhood_market SEG 2 Jan"},
{"ref":"P05 P06 P11 SEG EW13","severity":"high","finding":"1 Jan 20:09:05-20:17:25Z: 62 listing-level DSO entries (Reyhan, one IP address on one login; 0 group/account). On my listings 22 saves, mostly partial reverts: P05 about -20% -> -12% (4-7, 21-28 Jan), -12% -> -8% (2-3 Feb), -8% -> -5% (11-25 Feb) +£583; SEG -15% -> -10% (3-7, 10-14, 24-28 Jan, 31 Jan-4 Feb) plus new -5% min 2 on 15-16 Jan and 4-5 Feb; P11 11-12 Jan -10%, 13-14 Jan -5% min 2, 18-21 / 24-28 Jan -8%; P06 -15% -> -10% (4-7, 24-28 Jan), 29-30 Jan min 2; EW13 new 1-31 Mar -5%. They explain the 20:10-20:18Z pushes except EW19 (20:18:20Z, no save). Not covered by a-reyhan-0101: new id, confirm or revert as a set.","source":"get_user_logs listing/group/account 1-2 Jan; ctx02 last_date_pushed; prices.csv 1 vs 2 Jan"},
{"ref":"P05","severity":"high","finding":"After the saves P05 is still kept P0 / -11% to -21% on most January stays (21-25 Jan now P33 / -6%), Valentine 12-16 Feb kept P0 / -22% (n 1), wider P20 / -6%, half term kept P20 / -21%; NL P25-P50 with market 24-31% vs STLY 8-16% on 11-14 Feb; next 30 47% vs 30%, q +0.096. Supported (estimates): 21-28 Jan -12% -> 0% +£406; 4-7 Jan +5% +£63; 11-25 Feb -5% -> 0% +£307; 13-14 Feb +10% +£83; 2-3 Feb -8% -> 0% +£61; about +£920.","source":"Airbnb search 2 Jan; NL P05 2 Jan; pl_kpis 2 Jan; rm/positioning recommend"},
{"ref":"P11","severity":"high","finding":"Masters gap after the 1 Jan saves: 11-14 Jan list £221 = kept P75 / +5%, 13-15 Jan (newly sellable at min 2) kept P80 / +8%; comps added no Masters premium (kept £215 -> £211). Hold 11-14 Jan (no further revert supported); 11-12 Jan min 3 -> 2 is the only open gap-fill lever. 18-31 Jan kept P0-P43, NL under P25 on 9 of 14 nights, fix-listing (booked-only 23% vs 30%): -8% / -5% -> 0% +£163; February -5% -> 0% +£224 (raise +5%). About +£387 list.","source":"get_user_logs; Smoobu GET rates/reservations 2 Jan; Airbnb search 2 Jan; NL P11 2 Jan"},
{"ref":"SEG","severity":"high","finding":"Rest of January still open: 23 nights £6,052; kept P0 on 3-14 Jan (-11% to -50%), wider P14-P50; 23-27 Jan wider P50-P53 / NL P50-P75; next 30 23% vs 26%, next 60 25% vs 21% (was 13%). OBA eased after the booking (15 Feb -6%; February non-DSO nights +£32-46). New -5% on 15-16 Jan cut 16 Jan by £63. Calls: 3-7, 10-14 Jan and 31 Jan-3 Feb -10% -> -5% (+£187); hold 24-28 Jan and 15-16 Jan; February -6% -> 0% (+£299, estimate); about +£486.","source":"get_listing_prices SEG 15 Feb / 16 Jan reason; Airbnb search; NL SEG; prices.csv"},
{"ref":"P06","severity":"high","finding":"Numbers only (policy). 1 Jan save eased 4-7 / 24-28 Jan -15% -> -10%; 4-7 Jan +£46 (min no longer binds on 6-7 Jan), but on 24-28 Jan OBA deepened -10% -> -15% so nothing changed: 25 Jan 240 x 0.85 x 0.90 = £184 -> min £185 applied; floor binds 25-27 Jan. 19 open nights £3,875; NL under P25 on all 19; kept P0-P20. £200 floor +£86 on 9 nights. a-p06-reopen-0912: confirm or revert.","source":"get_listing_prices P06 25 Jan reason; get_user_logs; NL P06; Airbnb search"},
{"ref":"SEG","severity":"medium","finding":"'Cancellation Host Fee / Payout' price-detail labels appear on 21 of 21 Airbnb records in Smoobu (incl. completed stays), so they are a generic label and not evidence that SEG 17-23 Jan was cancelled; Smoobu and PriceLabs hold 17-22 Jan Booked.","source":"Smoobu GET /api/reservations 2 Jan (price-details field)"},
{"ref":"EW13 EW19","severity":"medium","finding":"EW13 3 Jan block unchanged (confirm). EW13 February no save (21 open nights £4,056): wider P34-P48, 1-bed P53-P71 / +2% to +23%, NL P75-P90 on 15 of 21, market 16-28% vs STLY 32-42%; 8-28 Feb -5% -> 0% (+£213) rests on pace 63% vs 25%. EW19 21-28 Feb 1-bed +20% to +38%, NL P75-P90+, pace 85% vs 25%: -5% -> 0% (+£96). New EW13 1-31 Mar -5% has no comp evidence (outside window): confirm or revert.","source":"Airbnb search; NL EW13 1-bed 2 Jan; get_user_logs; Smoobu GET"},
{"ref":"P14","severity":"medium","finding":"Numbers only. 60 of 60 nights open at £536; pushed 2 Jan 06:27:42Z; Primrose Hill comps cut Masters again, so 11-15 Jan is kept P100 / +254% (£151) and 14-17 Jan P100 / +192% (£183).","source":"prices.csv 2 Jan; Airbnb search 2 Jan"}
],
"gaps":["Booking.com live prices NOT CHECKED (no bot-check bypass); P11 priced as Smoobu x1.15 + £149 cleaning","SEG 6-14 Feb: Airbnb breakdown / which Smoobu rules stacked NOT CHECKED; room is an estimate (total minus £150-£165); guest-side price NOT CHECKED","Prior DSO levels on P05 (about -20% / -12%) are estimates from price moves, not read from the override list","SEG February DSO level read on 15 Feb only; the +£299 assumes it spans 14-28 Feb","EW19 20:18:20Z push trigger NOT CHECKED (no save)","Approval of the 1 Jan saves by Corentin NOT CHECKED","P11 3-10 Jan block author/reason NOT CHECKED; P11 booked-only occupancy is my estimate","Thin kept n: P05 Valentine n 1, SEG 10-13 Jan n 1, SEG 15-17 Jan n 2, P11 13-15 Jan n 5","Default dates 5-7 / 8-10 Jan and 1-3 Feb not purchasable for us (min stay / booked / blocked); position read on nearest open stays","March DSOs (EW13, SEG, EW19) outside the 60-day comp window","All revert values are factor arithmetic on today's prices (estimates); engine moves not modelled"]}
```

Data gaps:
- Booking.com live pages NOT CHECKED (no bot-check bypass); P11 uses the list estimate Smoobu × 1.15 + £149.
- SEG 6–14 Feb: Airbnb breakdown and which Smoobu Airbnb rules produced 0.720 NOT CHECKED. Room £1,579–£1,594 is an estimate (cleaning assumed inside the £1,744). Guest-side total NOT CHECKED.
- P05 prior DSO levels (about −20% on 4–7 / 21–28 Jan, −12% on 2–3 Feb) are inferred from price moves; not read from the override list.
- SEG February DSO read on 15 Feb only; its span (14–28 Feb) is assumed for the +£299.
- EW19 20:18:20Z push with no save: trigger NOT CHECKED.
- Whether Corentin approved the 1 Jan saves: NOT CHECKED.
- P11 3–10 Jan block: author and reason NOT CHECKED. Booked-only occupancy (about 23% / 21%) is my estimate.
- Small kept n on some stays (P05 Valentine n 1; SEG 10–13 Jan n 1, 15–17 Jan n 2; P11 13–15 Jan n 5).
- Our default-date stays (5–7, 8–10 Jan, 1–3 Feb) are not purchasable (min stay, booked, blocked); comps are priced on them, our position is read on the nearest open stays.
- March DSOs are outside the comp window; no evidence.
- Revert values are factor arithmetic on today's prices (estimates).
- P17 is on the second account (reference set only); P08 is handed back (not searched).
