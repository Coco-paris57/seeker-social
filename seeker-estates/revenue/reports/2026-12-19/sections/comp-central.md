# Competitor positioning: CENTRAL/NORTH (D = 2026-12-19, Saturday)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: the P06 intentional block (P06 numbers only, including the 4 Jan–12 Feb block), the P14 special setup (numbers only), the P08 handback (last night 13 Nov; not searched), the Booking.com Visibility Booster, stacked Booking.com promotions, the 15%/20% stay discounts, the Booking.com +15% markup, the derived rate plans and the P11 darts override.
- **Day-over-day is now from stored data:** yesterday's rows (`data/snapshots/2026-12-18/comps.csv`, tag `comp-central 2026-12-18`, 1,556 rows) and `prices.csv` 18 vs 19 Dec.
- **Comp ids are the same as on 16–18 Dec. None were replaced:** all 80 kept comps and peers plus our 5 own Airbnb pages returned HTTP 200 (19 Dec 06:59–07:00Z). Rating/review changes since 18 Dec: P05 1639043256346803626 4.89 (36 → 37); EW 27434288 4.93 (185 → 186); P14 1460955085260023644 4.94 (17 → 18) and 1659680062193836633 **5.0 → 4.96** (24 → 25); P17 1537937424523813717 4.69 → 4.70 (68 → 69) and 1582737718080351704 4.72 → 4.73 (32 → 33). **Ours are unchanged:** P05 4.74 (42), P06 4.36 (14); SEG, EW13 and EW19 still show "New" (0 reviews).
- **Searches:** 85 public Airbnb map searches on airbnb.co.uk, with the same centres, radii and filters as 16–18 Dec (entire home; P05 adults=7 min 4 BR; P11/P06 adults=5; SEG adults=6; P14/P17 adults=3; EW adults=2). **New today: EW at adults=4 on 7 stays,** which closes yesterday's gap. All pages returned with no errors and no bot challenge. **Checked 2026-12-19 06:57:42–07:03:01Z.**
- **Stays (same dates for comps and for us):** next Fri–Sun **25–27 Dec**, midweek **Tue 22–Thu 24 Dec**, and D+30 **Mon 18–Wed 20 Jan**. Brief windows:
  - SEG: tonight **19–21 Dec** and NYE (same 5 stays as yesterday).
  - P11: Christmas (23–25, 23–26, 24–26) and 12 January stays (adds 18–21 and 24–27).
  - P05: gap nights and January (adds 25–29 Jan).
  - EW: open December nights, 30 Dec, 3 Jan and 8–11 Feb (first open stay after EW13's monthly stay).
- **Price basis:**
  - Comps: nightly = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**.
  - Ours (obs): our own Airbnb card in the same search. Where our card is not returned, I use the card model (est.).
  - P11 (Booking.com only): Smoobu × 1.15 + £149 ÷ n (list). Booking.com live is NOT CHECKED.
  - P14: Smoobu room price.
  - "Wider" = same bedrooms, ≥10 reviews, inside the radius. For SEG I also show a labelled band of every 3-bed ≤1.0 km, including unrated listings.
- **PriceLabs `price` vs `user_price`:** on SEG, `get_listing_prices` returns two values per date. `price` matches today's `prices.csv` and **the live Airbnb cards** (SEG 19–21 Dec £781 = 0.80 × (403+367) + £165; NYE cards = 0.72 × room + £165 to the pound). `user_price` still shows the 18 Dec pre-08:19Z values. I use `price`.
- **PriceLabs calls (read-only, 5, one per message):**
  - `get_user_logs` (listing, 18–19 Dec, my 8 listings).
  - `get_listing_prices`: SEG 19 Dec–3 Jan; EW19 19–31 Dec; SEG 29 Dec–2 Jan (`reason`).
  - `get_listing_date_overrides`: P05 and P11, 19 Dec–31 Jan.
  - No write tool, no sync, no Smoobu call.
- **Rows written:** **1,922 rows** appended to `data/snapshots/2026-12-19/comps.csv` under `flock .comps.csv.lock` (1,240 → 3,162 data rows; 11 fields each, 0 bad widths). They are tagged `comp-central 2026-12-19`; the stay, adults, set, distance, cleaning flag and check time are in `source`. The file contains no guest data and no booking references.

## Overnight: what moved, and why
**Logged edits (`get_user_logs` 18 Dec 00:00Z → 19 Dec): 2, both by Reyhan on P11 at 18 Dec 12:27Z (web).** Nothing was logged on SEG, EW13, EW19, P05, P06, P14 or P08.

| Listing | Edit (UTC) | Effect / evidence today |
|---|---|---|
| **P11** | 12:27:28 **23–25 Dec −4%, min 2** (the previous value of this DSO was NOT CHECKED; the neighbouring 19–22 and 26–27 Dec are +1%) | Rooms 233/230/236 → **226/224/229** (−3%). The 23–25 list fell £340.72 → **£333.25** (−2.2%). |
| **P11** | 12:27:38 **18 Dec +10%, min 1** | 18 Dec has passed. Smoobu shows no new P11 booking (brief: no reservation change on any mapped unit), so the night went unsold. |

**Engine moves (no edit logged):**
- **SEG: every open night fell; NYE cards fell 3.4–6.5%.** `reason` for 29 Dec–2 Jan:
  - **Occupancy Based Adjustment went from −7% to −11%** on 29 Dec–1 Jan.
  - On 2 Jan it flipped from **+10% to −11%** (608 → 519). Yesterday's +10% came from 3 Jan being booked.
  - Demand factors were flat or up: +68% / +63% / +63% / +42% / +42% (18 Dec: +69 / +64 / +64 / +36 / n/a).
  - DSOs are unchanged: 29–30 Dec +5%, **31 Dec +20%**, 1–2 Jan −2%.
  - Rooms 29 Dec–2 Jan went **699/675/768/520/608 → 668/644/732/521/519**, pushed 18 Dec 08:19Z. Tonight and 20 Dec are 403/367 (18 Dec: 422/380).
- **P05: 21–31 Jan rooms fell 6–8%** (e.g. 21 Jan 427 → 393). The cards for those stays fell only 1.4–2.7%, so the card factor moved back to about 0.90.
- **EW19 30 Dec room 326 → 356** (+9%); the card is £385 → £407.
- **EW13 open December nights moved ±2%.** Its booked January nights fell by about 4%, which is cosmetic.
- **EW floors are still £150** (base 295, max 850). SEG base is 450 and min 170, both unchanged.

**No new sales on my listings:** the SEG, EW13 and EW19 booking statuses and booked dates are unchanged vs 18 Dec in PriceLabs. The P05, P11 and P06 open nights are unchanged.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (key stays) | Rating ours vs kept median; review gap | Booked vs market (PriceLabs) | Supported positioning |
|---|---|---|---|---|---|
| **SEG 3BR** (priority; not mapped) | 11 (0–4) | **Tonight 19–21 Dec (open on Airbnb, £781 total):** **£390.50/n = P20 / −44% vs the 3-bed band** (£698, n 5). Kept n 0, rated wider n 0.<br>**NYE, P0 vs rated wider on every stay:**<br>29 Dec–2 Jan **£503.00** (18 Dec £520.50) = P0 / −9% (£551, n 1), P12 / −31% band<br>29 Dec–3 Jan £477.20 = P0 / −12%, P9 / −27%<br>30 Dec–3 Jan £476.25 = P0 / −14%, P12 / −32%<br>**31 Dec–3 Jan £480.33** (18 Dec £510.33) = P0 / −15% (£565, n 3), P9 / −32%<br>1–3 Jan £457.00 = P0 / −7% (n 1), P33 / −34% | 0 reviews vs 4.88 (35); −35 | next 7 57% vs 53%; next 30 **73% vs 40%** | `quality_premium` 0. **NYE: `recommend(0.73, 0.40, P0–P12)` → raise +10%. Supported: +10% on 29 Dec–2 Jan rooms.** That is ≈ 735/708/805/573/571 (estimate) and puts the cards at £494–£549 (−7% to +1% vs rated wider, −20% to −28% vs the band). It cancels the overnight OBA cut and then some. I cap it at +10% because rated n is 1–3 and SEG has 0 reviews. **Tonight: `recommend(0.57, 0.53, P20 band)` → +5%;** I do not act on it for a same-day arrival. **Hold; no cut is supported.** |
| **P05 4BR** | 6 (0–4) | **4–7 Jan £380.33 = P0 / −2%** kept (£389, n 3); 4–11 £350.71 P67 / +6%; 4–12 £346.88 P67 / +6%; 7–11 £377.50 P25 / −2%; 8–11 £399.33 P50 / −1%; 10–12 £421.50 P25 / −5%; **21–24 £428.00 P50 / +1%** (n 2); 24–27 £400.00 P67 / +4%; **25–29 £392.75 P75 / +3%** (new). Gap nights 21–22 Dec £1,760 and 29–30 Dec £2,165: kept n 0 | **4.74 (42)** vs 4.50 (17); +25 | next 30 **67% vs 44%**; next 7 86% vs 55% | `quality_premium` **+0.096**. `recommend(0.67, 0.44, P0–P67, 0.096)` → raise +19.6% (25–29 Jan P75 → +5%). **Supported: up to +9.6% vs kept median.** Every January stay is at −5% to +6%. **The −5% DSOs on 4–7 Jan and 12–31 Jan (set 14 Dec; confirmed today via overrides) are not supported:** without them 4–7 Jan ≈ £396.93 = P67 / +2%; 21–24 ≈ £447.11 = +5%; 24–27 ≈ £417.63 = +9%; 25–29 ≈ £410.86 = +7% (estimates). All of these stay inside the quality line. **Confirm or revert to 0%.** |
| **P11 2BR** (Booking.com only) | 12 (1–11) | **Christmas (list):** 23–25 **£333.25 = P67 / +2% kept** (n 3), P92 / +31% wider (£254, n 12); 23–26 £309.95 = P33 / −1% kept, P60 / +10% wider; 24–26 £334.97 = P50 / +17% (n 2), P80 / +20%.<br>**January: 11 of 12 stays P17–P43 vs kept (−20% to 0%); 13–16 Jan P50 / −1%.** 3–6 Jan £213.73 P17 / −20%; 18–21 £234.43 P25 / −14%; 24–27 £235.97 P25 / −11% | Booking.com only; kept median 4.66 (38.5) | next 7 57% vs 51%; next 30 40% vs 38%; next 60 20% vs 28% | `quality_premium` 0. **Christmas: `recommend` → hold** (P50–P67 kept, P60–P92 wider). Reyhan's 23–25 Dec −4% was not needed by the comp evidence: the stay was P67 before and is P67 after. It is a small, low-stakes cut; confirm or revert. **January: `recommend(0.40, 0.38)` → raise +5% on 11 of 12 stays.** That equals removing the **−5% DSO now on every night 2–31 Jan** (7 Dec and 16 Dec). Without it the stays sit at P17–P57 / −17% to +3% (estimate). **Revert the January −5%.** |
| **EW 13 / 19** (not mapped) | 12 (0–8) | **EW13 open 20–28 Dec (adults=2):** 20–22 £219.50 P50 / −27% kept (n 2), P53 / +2% wider; 22–24 £220.00 P50 / −9%, P59 / +7%; 23–26 £206.72 est. P17 / −13%, P53 / +5%; 24–27 £213.68 est. P33 / −8%, P58 / +4%; 25–28 £222.33 P20 / −21%, P43 / −13%. **adults=4:** 20–22 £249.50 P30 / −18% wider; 22–24 £250 P55 / +3%; 24–27 £244 P35 / −9%.<br>**EW19 tonight 19–21 £264.00** = P50 / −13% kept and wider (n 2 / 4); adults=4 £294 P29 / −20% (n 7). 20–22 £231.60 est. P53 / +7% wider.<br>**Single nights:** EW19 30–31 Dec £407 = **P40 / 0%** wider (£408, n 5; adults=4 £437 P60 / +7%); EW13 3–4 Jan £300 = P92 / +40% wider (£215, n 24), P100 / +3% kept (n 1).<br>EW13 8–11 Feb £219.67 = P25 / −19% kept, P57 / +10% wider | 0 reviews (both) vs 4.82 (35.5) | next 7 EW13 **29%** / EW19 43% vs 56%; next 30 67% / 83% vs 42% | `quality_premium` 0. **Floors: £150 does not bind.** The lowest open night to 16 Feb is £198 (EW13 21 Dec), so restoring £165 costs nothing in the window (housekeeping). **Christmas and tonight: `recommend(next 7 behind market, P17–P59)` → fix-listing 0%.** We are already at or below the median at adults=2 and adults=4, with 0 reviews, so **no cut is supported**. **30 Dec `recommend` → +10%** against a 5-card wider set (the n changed from 3 to 5 overnight). I treat that as hold-to-+5%. **3 Jan → hold** (P92 / +40%; £150 cleaning on 1 night). 8–11 Feb: +10% per `recommend`; it is 51 days out, so I note it only. |
| **P06 2BR** (numbers only) | 12 (0–8) | 24–27 Dec £370.67 = P32 / −14% wider (£430, n 19), kept n 0; 25–27 £403.00 = P27 / −13% (£464, n 15). 4 Jan–12 Feb blocked: kept £263–£338 | 4.36 (14) vs 4.67 (35); −21 | next 30 90% vs 40% | Numbers only; no proposal (policy intentional block). |
| **P14 1BR** (numbers only) | 12 (3–8) | P100 on every stay | Not on Airbnb; kept median 4.825 (24) | 0% vs 33% (next 7 0% vs 45%) | **£565 = +75% to +128% vs kept median (£247.50–£322), +83% to +161% vs wider (£216.50–£308).** Every default 2-night stay is below min stay (3/4). |
| P17 1BR | 7 (1–6) | n/a | kept median 4.70 (56) | n/a | Reference set only (kept medians £143–£238). |
| P08 2BR | not searched | – | – | handback (13 Nov) | Moot (policy). |

## Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)

**This week: 19 and 20 Dec are open; 21 Dec is a check-in.** Rooms are 403/367, min 2 (Reyhan's 17 Dec −2% min 2 on 18–20 Dec).
- **Airbnb: SEG is bookable for 19–21 Dec at £781 total** (strike-through £935), adults=6, 06:57Z. That is up from £743 for the same stay yesterday, because a same-day arrival gets the 0.80 card factor rather than 0.72.
- **Position:** kept n 0 and rated wider n 0 (all 11 kept comps are sold or filtered). Against every 3-bed ≤1.0 km including unrated: **P20 / −44%** (£698, n 5). **On Airbnb SEG is the cheapest or second-cheapest 3-bed left.** Price is not what stops tonight.
- `recommend(0.57, 0.53, P20)` → +5%. I do not act on it for a same-day arrival with 0 reviews. **The supported position is to hold, and no cut is supported.**
- **Min-stay note:** if tonight does not sell, **20 Dec becomes a 1-night orphan before the 21 Dec check-in, and min 2 makes it unsellable at any price.** Price does not matter there; it is a min-stay setting.
- **Booking.com (t-seg-bcom-1812): is 19–21 Dec still open there? NOT CHECKED** (bot check not attempted). PriceLabs shows 19 and 20 Dec available, with no new booking.

**NYE (29 Dec–2 Jan open; 3 Jan is a check-in).** Rooms **668/644/732/521/519** (18 Dec: 699/675/768/520/608).

| Stay | Card/n today | 18 Dec | Rated wider (n) | Pct / vs wider | 3-bed band (n) | Pct / vs band | +10% on today's rooms (est.) | +20% (est.) |
|---|---|---|---|---|---|---|---|---|
| 29 Dec–2 Jan | **£503.00** | £520.50 (−3.4%) | £551 (1) | **P0 / −9%** | £734 (8) | P12 / −31% | £549 = 0% | £595 = +8% |
| 29 Dec–3 Jan | £477.20 | £504.00 (−5.3%) | £543 (1) | P0 / −12% | £652 (11) | P9 / −27% | £522 = −4% | £566 = +4% |
| 30 Dec–3 Jan | £476.25 | £504.25 (−5.6%) | £551 (1) | P0 / −14% | £696 (8) | P12 / −32% | £520 = −6% | £563 = +2% |
| **31 Dec–3 Jan** | **£480.33** | £510.33 (−5.9%) | £565 (3) | **P0 / −15%** | £702 (11) | P9 / −32% | £523 = −7% | £565 = 0% |
| 1–3 Jan | £457.00 | £489.00 (−6.5%) | £490 (1) | P0 / −7% | £691 (6) | P33 / −34% | £494 = +1% | £532 = +9% |

- **The NYE drop is the engine's OBA (−7% → −11%; 2 Jan +10% → −11%), not a person.** It runs against the demand evidence: SEG is 73% booked next 30 against a market of 40%, and PriceLabs neighbourhood occupancy on these dates is 47–72%.
- The rated-wider medians also fell (e.g. 29 Dec–2 Jan £623 → £551), but n is 1–3, so they are thin. SEG is still the cheapest rated option on every NYE stay, and P9–P33 of the full band.
- **Supported: +10% on 29 Dec–2 Jan** (estimate ≈ 735/708/805/573/571 room). Reyhan's 31 Dec +20% (cut from +25% on 17 Dec) and the 1–2 Jan −2% are still **not supported: confirm or revert.** Restoring +25% on 31 Dec alone gives ≈ 762, which is less than the +10% overall step.
- 29 Dec–1 Jan, 30 Dec–2 Jan and 31 Dec–2 Jan are still not bookable (min 4 / 4 / 3).

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)
- Base 580; last push 19 Dec 06:44Z; no logged edit. Open nights:
  - 21 Dec: 2,045 (+300% DSO, min 1).
  - 29 Dec: 2,575 (+300%, min 1).
  - 4–11 Jan: 407–444.
  - 21–28 Jan: 364–409.
  The cards for stays inside 28 days follow 0.765 × room + £195; 21–29 Jan stays follow about 0.90.
- **Overrides read today (`get_listing_date_overrides`):**
  - **−5% on 4–7 Jan and on every night 12–31 Jan** (updated 14 Dec 18:40Z).
  - −2% on 8–9 Jan.
  - The +300% gap-blockers on 21 and 29 Dec.
  - Christmas −3%, NYE −2% and 2–3 Jan −5% (all booked).
- **January: P0–P75 vs kept (−5% to +6%).** Every stay is below the +9.6% quality line (4.74 (42) vs 4.50 (17)). The kept medians are unchanged since 18 Dec except 4–7 Jan (£399 → £389: one kept card dropped).
- **Without the −5%:** 4–7 Jan ≈ £396.93 (P67 / +2%), 21–24 ≈ £447.11 (+5%), 24–27 ≈ £417.63 (+9%), 25–29 ≈ £410.86 (+7%) (estimates). **These −5% DSOs are not supported: confirm or revert.**
- 21–22 Dec (£1,760) and 29–30 Dec (£2,165) are gap-blocker prices with kept n 0. Numbers only.

## P11 Camden (3064196; Booking.com only)
- **Christmas (open 23, 24 and 25 Dec, min 2):**
  - 23–25 list £333.25 = P67 / +2% kept (n 3), P92 / +31% wider (n 12).
  - 23–26 £309.95 = P33 / −1% kept, P60 / +10% wider.
  - 24–26 £334.97 = P50 / +17% kept (n 2), P80 / +20% wider.
  - `recommend` → **hold** on every Christmas stay. Reyhan's −4% (18 Dec 12:27Z) moved 23–25 by 2% and left it at P67, so the evidence neither required it nor rules it out. Confirm or revert. (List basis; Booking.com live NOT CHECKED.)
- **January:** 11 of 12 stays are **P17–P43 vs kept, −20% to 0%.** `recommend(0.40, 0.38)` → **+5%**, which matches the −5% DSO now on every night 2–31 Jan (3–7 and 10–14 Jan set 16 Dec 21:41Z; the rest 7 Dec 09:48Z). **Revert to 0%.** Without it: P17–P57, −17% to +3% (estimate). 17–19 and 18–20 Jan are not bookable (min 3 on arrival); 18–21 Jan is P25 / −14%.
- 18 Dec (+10% min 1, Reyhan 12:27:38Z) has passed unsold.

## Eagle Wharf, N1 7EH (3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)
- **Open nights:**
  - EW13: 20–28 Dec (28 Dec min 6, so it cannot be an arrival), 3 Jan, and from 8 Feb.
  - EW19: 19–21 Dec and 30 Dec. EW19 22 Dec is a check-in, and from 31 Dec it is in the long stay.
  - Both January long stays are unchanged.
- **Floors (min £150 since 16 Dec): not binding.** The lowest open night to 16 Feb is £198 (EW13 21 Dec). No booked night changed price. **Restoring £165 has no cost in the window** (housekeeping). With next-30 at 67% / 83% against 42%, `recommend` gives "raise", not "lower".
- **Christmas and tonight (adults=2 and adults=4):** EW13 and EW19 sit at P17–P59 vs kept/wider, and at P30–P55 at adults=4. Next-7 occupancy is 29% / 43% against 56%, so `recommend` → **fix-listing 0%**. **The gap is 0 reviews against 35.5, not price; no cut is supported.** One exception: on 20–23 Dec (£194) EW13 is P100 vs a single kept card (+1%), so `recommend` → lower −7% (n 1); I discount that. Against wider it is P56 / +2%.
- **Against 1-bed-only comps** we are +4% to +33% at adults=2. At adults=4, the 1-bed pool is thin (n 1–11).
- **EW19 30–31 Dec (room 356, engine +9%): £407 = P40 / 0% wider (n 5).** At adults=4 it is £437 (P60 / +7%); I read the £30 difference as an extra-guest charge (NOT CHECKED). `recommend` → +10%. With n 5 and 11 days to go, **hold or at most +5%.**
- **EW13 3–4 Jan £300 = P92 / +40% wider (n 24)**, and P75 / +12% at adults=4 (n 12). Hold. Half the card is the £150 cleaning.
- Same-pin peers (1737611669891687343, 1749995046222715731, 1794531780314498444) are priced where returned; they are peers only (<10 reviews).

## P06 Marylebone (3288517; Airbnb 1671691529957957272): numbers only
- Open 24–26 Dec (374/403/429). 24–27 card £370.67 = P32 / −14% wider (£430, n 19); 25–27 £403.00 = P27 / −13% (£464, n 15). Kept n 0 on both. 4 Jan–12 Feb is blocked (kept medians £263–£338). No proposal (policy).

## P14 Primrose Hill (3267077): numbers only
- £565 every night (min 3/4). 0% booked next 7/30/60 against a market of 45/33/25%. Kept medians £247.50–£322 (n 3–8), wider £216.50–£308 (n 6–23): **P100, +75% to +128% vs kept, +83% to +161% vs wider.**

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-19 06:57:42–07:03:01Z. Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded. Rating (reviews) and sleeps come from each listing page (19 Dec 06:59–07:00Z, all HTTP 200). "n/a" = not returned in the search (booked or filtered). Every priced row is in `data/snapshots/2026-12-19/comps.csv` (tag `comp-central 2026-12-19`), with its URL, stay, adults and check time in `source`. EW4 = the same EW kept set searched at adults=4.

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 19 Dec | Sat 19 Dec–Mon 21 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Sun 24 Jan–Wed 27 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (49) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £292 | £269 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (35) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (383) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.81 (26) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £363 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.7 (61) | n/a | £532 | £670 | n/a | n/a | n/a | n/a | n/a | n/a | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | £453 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (92) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £532 (1) | £670 (1) | – (0) | – (0) | – (0) | – (0) | – (0) | £388 (2) | £365 (4) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | – (0) | £248 (5) | £574 (3) | £551 (1) | £543 (1) | £551 (1) | £565 (3) | £490 (1) | £266 (8) | £269 (17) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £698 (5) | £410 (15) | £532 (12) | £734 (8) | £652 (11) | £696 (8) | £702 (11) | £691 (6) | £290 (18) | £303 (35) | |
| **SEG: room total (status)** | | | | £770 (open) | £777 (not open (Booked)) | £885 (not open (Booked/Booked (Check-In))) | £2,565 (open) | £3,084 (open) | £2,416 (open) | £1,772 (open) | £1,040 (open) | £547 (not open (Booked)) | £831 (not bookable (min 4 on arrival)) | PriceLabs/Smoobu prices.csv 19 Dec |
| **SEG: comparable /n** | | | | £390 obs | – | – | £503 obs | £477 obs | £476 obs | £480 obs | £457 obs | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | |
| SEG: pct / vs wider | | | | – | – | – | P0 / -9% | P0 / -12% | P0 / -14% | P0 / -15% | P0 / -7% | – | – | |
| SEG: pct / vs 3-bed band | | | | P20 / -44% | – | – | P12 / -31% | P9 / -27% | P12 / -32% | P9 / -32% | P33 / -34% | – | – | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 19 Dec | Mon 21 Dec–Tue 22 Dec (1n) | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Wed 30 Dec (1n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Mon 4 Jan–Tue 12 Jan (8n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | n/a | £420 | n/a | n/a | £399 | £331 | £327 | £390 | £410 | £450 | £450 | n/a | n/a | £390 | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | n/a | £389 | £321 | £317 | £379 | £399 | £439 | n/a | n/a | £351 | £331 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | n/a | £400 | £466 | n/a | £383 | £364 | £362 | £375 | £383 | £400 | £400 | £383 | £383 | £375 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.89 (37) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £444 | £444 | n/a | £517 | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £506 | n/a | £466 | £414 | £406 | added 18 Nov |
| **Kept median (n)** | | | | – (0) | £410 (2) | £466 (1) | – (0) | £389 (3) | £331 (3) | £327 (3) | £384 (4) | £404 (4) | £444 (4) | £450 (3) | £424 (2) | £383 (3) | £382 (4) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | – (0) | £410 (2) | £466 (1) | – (0) | £386 (6) | £326 (6) | £322 (6) | £379 (7) | £399 (7) | £402 (7) | £405 (6) | £383 (5) | £361 (7) | £331 (9) | |
| **P05: room total (status)** | | | | £2,045 (open) | £1,205 (not open (Booked/Booked (Check-In))) | £1,248 (not open (Booked)) | £2,575 (open) | £1,236 (open) | £2,954 (open) | £3,372 (open) | £1,718 (open) | £1,310 (open) | £846 (open) | £768 (not open (Booked)) | £1,210 (open) | £1,116 (open) | £1,528 (open) | PriceLabs/Smoobu prices.csv 19 Dec |
| **P05: comparable /n** | | | | £1,760 obs | – | – | £2,165 obs | £380 obs | £351 obs | £347 obs | £378 obs | £399 obs | £422 obs | – | £428 obs | £400 obs | £393 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | – | – | P0 / -2% | P67 / +6% | P67 / +6% | P25 / -2% | P50 / -1% | P25 / -5% | – | P50 / +1% | P67 / +4% | P75 / +3% | |
| P05: pct / vs wider | | | | – | – | – | – | P33 / -1% | P67 / +8% | P67 / +8% | P43 / -0% | P57 / +0% | P57 / +5% | – | P80 / +12% | P71 / +11% | P78 / +19% | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 19 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Fri 25 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Wed 6 Jan–Fri 8 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Mon 18 Jan–Thu 21 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | £287 | n/a | n/a | n/a | n/a | £296 | n/a | n/a | £244 | £318 | £316 | £316 | n/a | £292 | £316 | £316 | £292 | n/a | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (186) | £288 | n/a | n/a | n/a | n/a | £325 | £288 | £247 | n/a | £262 | n/a | n/a | n/a | n/a | n/a | £262 | £247 | £247 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | n/a | n/a | n/a | n/a | n/a | £262 | £244 | £251 | £210 | £282 | £282 | n/a | n/a | n/a | n/a | £294 | £274 | £281 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | n/a | n/a | n/a | n/a | n/a | £362 | £317 | n/a | £246 | £288 | n/a | n/a | £288 | £267 | £288 | £438 | £417 | £417 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | £257 | n/a | n/a | n/a | n/a | £252 | £227 | £220 | £180 | £250 | £250 | £250 | £250 | £225 | £250 | £292 | £268 | £336 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.73 (15) | £312 | £360 | £330 | £360 | £360 | £463 | £399 | £330 | £296 | £360 | £360 | £360 | £360 | £330 | n/a | £360 | £330 | £330 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | n/a | £328 | £312 | n/a | n/a | £262 | n/a | £242 | £198 | n/a | £262 | £262 | £262 | £242 | £262 | £262 | n/a | £242 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.39 (67) | n/a | £211 | £207 | £211 | n/a | £112 | £124 | £141 | n/a | £161 | n/a | £136 | n/a | £157 | £161 | £136 | £141 | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | £163 | n/a | £160 | n/a | n/a | £160 | n/a | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £108 | £126 | £122 | £112 | £112 | £112 | £130 | £150 | n/a | n/a | £147 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.58 (43) | n/a | n/a | n/a | n/a | n/a | £190 | n/a | n/a | n/a | n/a | £195 | £173 | £173 | £178 | n/a | £173 | £163 | £185 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | n/a | £270 | n/a | n/a | £270 | £270 | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £287 (4) | £328 (3) | £312 (3) | £286 (2) | £360 (1) | £262 (9) | £266 (6) | £242 (7) | £210 (7) | £266 (10) | £256 (8) | £256 (8) | £250 (7) | £234 (8) | £262 (7) | £270 (11) | £271 (8) | £264 (8) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £266 (17) | £254 (12) | £282 (10) | £278 (15) | £332 (7) | £261 (31) | £252 (36) | £246 (41) | £242 (34) | £276 (28) | £262 (32) | £231 (38) | £234 (40) | £246 (45) | £264 (34) | £259 (44) | £261 (48) | £238 (45) | |
| **P11: room total (status)** | | | | £450 (not open (Booked)) | £450 (open) | £679 (open) | £453 (open) | £500 (not open (Booked (Check-In))) | £281 (open) | £428 (open) | £432 (open) | £1,051 (open) | £298 (open) | £288 (open) | £292 (open) | £302 (open) | £475 (open) | £322 (open) | £312 (not bookable (min 3 on arrival)) | £482 (open) | £486 (open) | PriceLabs/Smoobu prices.csv 19 Dec |
| **P11: comparable /n** | | | | – | £333 list | £310 list | £335 list | – | £236 list | £214 list | £215 list | £194 list | £246 list | £240 list | £242 list | £248 list | £232 list | £260 list | – | £234 list | £236 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | P67 / +2% | P33 / -1% | P50 / +17% | – | P22 / -10% | P17 / -20% | P29 / -11% | P29 / -8% | P30 / -8% | P38 / -6% | P38 / -5% | P43 / -0% | P50 / -1% | P43 / -1% | – | P25 / -14% | P25 / -11% | |
| P11: pct / vs wider | | | | – | P92 / +31% | P60 / +10% | P80 / +20% | – | P35 / -10% | P31 / -15% | P27 / -13% | P26 / -20% | P36 / -11% | P41 / -8% | P53 / +5% | P55 / +6% | P40 / -6% | P47 / -2% | – | P40 / -10% | P49 / -1% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 19 Dec | Sat 19 Dec–Mon 21 Dec (2n) | Sun 20 Dec–Tue 22 Dec (2n) | Sun 20 Dec–Wed 23 Dec (3n) | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 25 Dec–Mon 28 Dec (3n) | Sat 26 Dec–Mon 28 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Mon 4 Jan–Mon 8 Feb (35n) | Mon 18 Jan–Wed 20 Jan (2n) | Mon 8 Feb–Thu 11 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | n/a | n/a | n/a | n/a | £246 | n/a | n/a | £341 | n/a | n/a | n/a | n/a | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | £182 | n/a | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | n/a | n/a | n/a | n/a | n/a | £175 | n/a | £179 | £188 | n/a | n/a | n/a | £140 | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | n/a | £169 | £165 | £162 | £184 | n/a | n/a | n/a | n/a | n/a | £171 | £167 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £240 | £213 | £191 | £212 | £208 | £217 | n/a | £223 | n/a | n/a | n/a | n/a | £218 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £175 | £280 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | n/a | £230 | £248 | £272 | £282 | £318 | n/a | n/a | n/a | £177 | £197 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | n/a | £308 | £318 | £318 | £338 | £298 | £308 | n/a | n/a | £151 | £287 | £283 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | £271 | £259 | £284 | £328 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | £369 | £388 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £152 | £324 | £350 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £271 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £177 | £260 | £315 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £196 | £231 | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | n/a | £176 | £176 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £304 (2) | £300 (2) | £191 (1) | £241 (4) | £238 (6) | £233 (6) | £300 (4) | £282 (5) | £308 (3) | – (0) | £291 (1) | £175 (5) | £239 (8) | £270 (8) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £303 (4) | £216 (17) | £191 (18) | £205 (32) | £196 (51) | £205 (31) | £207 (26) | £255 (23) | £256 (19) | £408 (5) | £215 (24) | £152 (49) | £204 (66) | £200 (79) | |
| Wider 1-bed only (n) | | | | £276 (2) | £198 (11) | £187 (12) | £171 (21) | £165 (33) | £184 (21) | £184 (17) | £184 (15) | £196 (11) | – (0) | £143 (13) | £118 (25) | £146 (35) | £165 (40) | |
| **EW13: room total (status)** | | | | £436 (not open (Booked)) | £401 (open) | £600 (open) | £402 (open) | £653 (open) | £682 (open) | £457 (not bookable (min 3 on arrival)) | £717 (open) | £492 (not bookable (min 3 on arrival)) | £322 (not open (Booked)) | £208 (open) | £8,014 (not open (Booked/Booked (Check-In))) | £450 (not open (Booked)) | £706 (open) | PriceLabs/Smoobu prices.csv 19 Dec |
| **EW13: comparable /n** | | | | – | £220 obs | £194 obs | £220 obs | £207 est. | £214 est. | – | £222 obs | – | – | £300 obs | – | – | £220 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | P50 / -27% | P100 / +1% | P50 / -9% | P17 / -13% | P33 / -8% | – | P20 / -21% | – | – | P100 / +3% | – | – | P25 / -19% | |
| EW13: pct / vs wider | | | | – | P53 / +2%; 1-bed +11% | P56 / +2%; 1-bed +4% | P59 / +7%; 1-bed +29% | P53 / +5%; 1-bed +26% | P58 / +4%; 1-bed +16% | – | P43 / -13%; 1-bed +21% | – | – | P92 / +40%; 1-bed +110% | – | – | P57 / +10%; 1-bed +33% | |
| **EW19: room total (status)** | | | | £472 (open) | £435 (open) | £662 (not open (Booked (Check-In))) | £471 (not open (Booked/Booked (Check-In))) | £746 (not open (Booked)) | £760 (not open (Booked)) | £509 (not open (Booked)) | £784 (not open (Booked)) | £533 (not open (Booked)) | £356 (open) | £227 (not open (Booked)) | £8,604 (not open (Booked)) | £503 (not open (Booked)) | £808 (not open (Booked)) | PriceLabs/Smoobu prices.csv 19 Dec |
| **EW19: comparable /n** | | | | £264 obs | £232 est. | – | – | – | – | – | – | – | £407 obs | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | P50 / -13% | P50 / -23% | – | – | – | – | – | – | – | – | – | – | – | – | |
| EW19: pct / vs wider | | | | P50 / -13%; 1-bed -4% | P53 / +7%; 1-bed +17% | – | – | – | – | – | – | – | P40 / -0% | – | – | – | – | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 19 Dec | Sat 19 Dec–Mon 21 Dec (2n) | Sun 20 Dec–Tue 22 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | n/a | n/a | n/a | £175 | £190 | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | £169 | n/a | £184 | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £280 | £253 | £252 | £257 | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | £248 | £272 | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | £308 | n/a | £338 | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | £291 | £304 | £348 | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | £369 | £388 | n/a | n/a | n/a | n/a | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £324 (2) | £320 (2) | £271 (4) | £253 (4) | £272 (5) | – (0) | – (0) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £369 (7) | £304 (10) | £243 (22) | £269 (20) | £274 (19) | £408 (5) | £266 (12) | |
| **EW13@4: room total (status)** | | | | £436 (not open (Booked)) | £401 (open) | £402 (open) | £682 (open) | £457 (not bookable (min 3 on arrival)) | £322 (not open (Booked)) | £208 (open) | PriceLabs/Smoobu prices.csv 19 Dec |
| **EW13@4: comparable /n** | | | | – | £250 obs | £250 obs | £244 obs | – | – | £300 est. | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | – | P0 / -22% | P25 / -8% | P25 / -3% | – | – | – | |
| EW13@4: pct / vs wider | | | | – | P30 / -18%; 1-bed -1% | P55 / +3%; 1-bed +31% | P35 / -9%; 1-bed +31% | – | – | P75 / +12%; 1-bed +33% | |
| **EW19@4: room total (status)** | | | | £472 (open) | £435 (open) | £471 (not open (Booked/Booked (Check-In))) | £760 (not open (Booked)) | £509 (not open (Booked)) | £356 (open) | £227 (not open (Booked)) | PriceLabs/Smoobu prices.csv 19 Dec |
| **EW19@4: comparable /n** | | | | £294 obs | £262 obs | – | – | – | £437 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | P50 / -9% | P50 / -18% | – | – | – | – | – | |
| EW19@4: pct / vs wider | | | | P29 / -20%; 1-bed -14% | P40 / -14%; 1-bed +4% | – | – | – | P60 / +7% | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 19 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Wed 13 Jan–Fri 15 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | n/a | n/a | n/a | £260 | £280 | £350 | £280 | £306 | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | £390 | n/a | n/a | £296 | £296 | £296 | £296 | £296 | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 2/6 | 4.79 (62) | n/a | n/a | n/a | £222 | £235 | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.63 (40) | n/a | n/a | n/a | n/a | n/a | £338 | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | n/a | £266 | n/a | n/a | n/a | £279 | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | £583 | £620 | £620 | £620 | £583 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £422 | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | £456 | £481 | n/a | £518 | £524 | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.67 (30) | n/a | n/a | n/a | £236 | £249 | £270 | n/a | £256 | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | n/a | £406 | £349 | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | £295 | £338 | £306 | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | n/a | n/a | n/a | £225 | £242 | £242 | £242 | £225 | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £390 (1) | – (0) | – (0) | £263 (8) | £288 (8) | £338 (8) | £306 (7) | £301 (8) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £420 (17) | £430 (19) | £464 (15) | £296 (71) | £280 (70) | £344 (54) | £280 (71) | £290 (76) | |
| **P06: room total (status)** | | | | £769 (not open (Booked)) | £1,206 (open) | £832 (open) | £852 (not open (Blocked)) | £529 (not open (Blocked)) | £595 (not open (Blocked)) | £611 (not open (Blocked)) | £1,005 (not open (Blocked)) | PriceLabs/Smoobu prices.csv 19 Dec |
| **P06: comparable /n** | | | | – | £371 obs | £403 obs | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | – | – | – | – | – | – | – | |
| P06: pct / vs wider | | | | – | P32 / -14% | P27 / -13% | – | – | – | – | – | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 19 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | £202 | n/a | n/a | £178 | n/a | £178 | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | n/a | n/a | £278 | n/a | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (21) | n/a | £304 | £334 | n/a | £284 | £284 | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | n/a | n/a | £248 | £248 | n/a | £248 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | n/a | £302 | £248 | £248 | n/a | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | n/a | n/a | n/a | £334 | £334 | £334 | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.72 (29) | £322 | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | £308 | £308 | n/a | n/a | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (23) | n/a | n/a | £216 | £235 | £235 | £235 | £235 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | n/a | £298 | £350 | £225 | n/a | n/a | £200 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | £324 | n/a | n/a | £259 | £259 | £259 | £259 | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | n/a | £210 | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £322 (3) | £298 (3) | £308 (5) | £248 (8) | £259 (7) | £259 (5) | £250 (8) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £219 (12) | £300 (6) | £308 (9) | £240 (20) | £226 (23) | £216 (20) | £226 (23) | |
| **P14: room total (status)** | | | | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | PriceLabs/Smoobu prices.csv 19 Dec |
| **P14: comparable /n** | | | | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 19 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.42 (19) | n/a | £186 | £186 | £156 | £156 | £156 | £176 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (56) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a | £210 | £246 | £194 | £194 | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.88 (94) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.7 (69) | £143 | n/a | n/a | n/a | £158 | £179 | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.44 (174) | n/a | n/a | £262 | n/a | £82 | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.73 (33) | n/a | £210 | £228 | £228 | £228 | £228 | £228 | none listed |
| **Kept median (n)** | | | | £143 (1) | £210 (3) | £238 (4) | £194 (3) | £170 (6) | £187 (4) | £194 (3) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £150 (5) | £166 (5) | £235 (7) | £156 (7) | £158 (9) | £153 (10) | £150 (9) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (bot check not attempted). P11 is compared at list (Smoobu × 1.15 + £149 ÷ n), before derived plans and stacked promotions. **SEG 19–21 Dec on Booking.com (t-seg-bcom-1812): NOT CHECKED**; Airbnb shows it open.
- **P11 23–25 Dec: the DSO value before Reyhan's −4% edit is NOT CHECKED.** The "without" estimate assumes 0%.
- **PriceLabs `user_price` vs `price`:** I used `price`, because it matches `prices.csv` and the live Airbnb cards. Why `user_price` still shows the pre-08:19Z values is NOT CHECKED.
- **Thin samples:**
  - SEG: kept n 0 on tonight and on every NYE stay; rated wider n 0–3. The band includes unrated listings and outliers.
  - P05: kept n 0–4 (21–24 Jan n 2; Dec gap nights n 0).
  - P11: Christmas kept n 2–3.
  - EW: 30 Dec n 5 (was 3); 3 Jan kept n 1; 20–23 Dec kept n 1.
  - P06: Christmas kept n 0.
  - P17: 22–24 Dec n 1.
- **Survivor bias:** comps are whatever is still bookable on 19 Dec. This matters most for SEG NYE and P11 Christmas.
- **Estimates:** SEG +10%/+20% cards (0.72 × room + £165); P05 and P11 "without −5%" figures; EW13 23–26 and 24–27 and EW19 20–22 (card model, own card not returned). EW19 £30 adults=4 difference: cause NOT CHECKED.
- **EW long stays:** channel and guest-facing totals are NOT CHECKED (no EW/SEG rows in the Smoobu export). EW identity (13 = 1830618525454456201, 19 = 1831296715867275872) rests on card-model matches.
- **Centres** come from yesterday's fitted values; P11, P14 and P17 have no own Airbnb pin.
- **Not used:** `market.csv` (there is no 19 Dec market file in the snapshot) and PriceLabs neighbourhood percentiles. Whether Airbnb comp prices include VAT is NOT CHECKED.
