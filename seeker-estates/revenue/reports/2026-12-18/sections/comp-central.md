# Competitor positioning: CENTRAL/NORTH (D = 2026-12-18)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: the P06 intentional block (P06 is numbers only, including the 4 Jan–12 Feb block), the P14 special setup (numbers only), the P08 handback (not searched), the Booking.com Visibility Booster, stacked Booking.com promotions, the 15%/20% stay discounts, the Booking.com +15% markup, the derived rate plans and the P11 darts override.
- **New container: stored comp history before today is not available** (`data/snapshots/2026-12-17` and older are absent). Day-over-day comparisons below use yesterday's committed section `reports/2026-12-17/sections/comp-central.md`. `data/snapshots/2026-12-18/comps.csv` already existed (created by comp-west); I appended to it.
- **Comp ids are the same as on 16–17 Dec; none were replaced.** All 80 kept comps and peers plus our 5 own Airbnb pages returned HTTP 200 (18 Dec 07:00–07:03Z). Rating/review changes since 17 Dec: P11 2557770 4.73 (185 → 186); P05 1639043256346803626 4.89 (35 → 36); SEG 52560423 4.9 (382 → 383); P17 1182369331195783741 4.93 (55 → 56). **Ours unchanged:** P05 4.74 (42), P06 4.36 (14); SEG, EW13 and EW19 still have 0 reviews.
- **Search centres:** I fitted each centre to yesterday's published comp distances (RMSE 4–16 m), so distances and the wider radius are the same as yesterday (SEG and EW ≤1.0 km; others ≤1.25 km). Own pins confirm SEG, P05, P06 and EW within 20–100 m.
- **Searches:** 74 public Airbnb map searches on airbnb.co.uk (entire home, same adults and min-bedroom filters as before: P05 adults=7 min 4 BR; P11 and P06 adults=5; SEG adults=6; P14 and P17 adults=3; EW adults=2). All pages were returned, with no errors and no bot challenges. **Checked 2026-12-18 06:59–07:12Z.** EW adults=4 was not re-run today (see Data gaps).
- **Stays (same dates for comps and for us):** defaults **Fri 18–Sun 20 Dec** (tonight), midweek **Tue 22–Thu 24 Dec**, and **D+30 Sun 17–Tue 19 Jan** (new; replaces Sat 16–Mon 18 Jan). Brief windows: SEG 18–21 Dec gap (18–20, 18–21, 19–21) and NYE; P11 January; EW open December nights, the 3 Jan and 30 Dec single nights, and the January month (4 Jan–8 Feb).
- **Price basis:** for comps, nightly = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**. For us: our own Airbnb card in the same search (**obs**). Where our card is not returned, the card model is used (**est.**). P11 (Booking.com only) = Smoobu × 1.15 + £149 ÷ n (**list**; Booking.com live NOT CHECKED). P14 = Smoobu room. "Wider" = same bedrooms, ≥10 reviews, inside the radius. For SEG, whose kept set is sold out on every December and NYE stay, I add a labelled **band of every 3-bed ≤1.0 km including new/unrated listings** (SEG itself has 0 reviews). Our prices come from `data/snapshots/2026-12-18/prices.csv` (19 Dec–16 Feb) plus `get_listing_prices` for SEG 18 Dec.
- **PriceLabs calls (read-only, 3, one per message):** `get_user_logs` (listing, 17–18 Dec, my 7 listings); `get_listing_prices` SEG 18–21 Dec; `get_listing_prices` SEG 29 Dec–2 Jan (`reason`). I used no write tool, no sync and no Smoobu call.
- **Rows written:** **1,556 rows** appended to `data/snapshots/2026-12-18/comps.csv` under `flock .comps.csv.lock` (1,106 → 2,662 data rows; 11 fields each, 0 bad widths). These are kept, wider, peer, SEG band and `<ref>:ours` rows, tagged `comp-central 2026-12-18`. The `date` column is the check-in; the stay, adults, cleaning flag and check time are in `source`. There are no guest fields and no booking references.

## Overnight: what moved, and why (`get_user_logs` 17–18 Dec; PriceLabs `reason`)
**Reyhan made 7 saves on my listings, 17 Dec 16:37:10–16:41:22Z** (web; two different IP addresses on one login again). There was no edit on P05, P06 or P14. Nothing was logged after 16:41:22Z.

| Listing | Edit (UTC) | Effect / evidence today |
|---|---|---|
| **P11** | 16:37:10 **17–18 Dec −7% min 2** | 17 Dec has passed unsold. **18 Dec (tonight) cannot sell:** it is a 1-night gap before the 19 Dec booking, and the minimum stay is 2, so price does not matter. It is a min-stay matter. |
| **SEG** | 16:38:45 **18–20 Dec −2% min 2** (was min 3 on 18 Dec) | 18/19/20 Dec room 388/422/380. **Airbnb now shows SEG for 18–20, 18–21 and 19–21 Dec** (07:0xZ): £813 / £1,117 / £743 totals, identical to Corentin's 22:03 check. |
| **SEG** | 16:39:10 **31 Dec +20% min 3** (was +25%) | 31 Dec 773 → **768**. From `reason`: demand +64% (was +60%) → £686 → OBA −7% → £640 → DSO **+20%** → £768. **The DSO was cut from +25% to +20%; a higher demand factor hid it.** |
| **EW13** | 16:39:53 **3 Jan +10% min 1** | 3 Jan is now a 1-night gap between two bookings (room 208, card £300). |
| **EW19** | 16:40:26 **17–21 Dec −5% min 2**; 16:40:36 / 16:41:22 **30 Dec +15% then +25%, min 1** | 19/20/21 Dec room 253/217/213. 30 Dec is now a 1-night gap: room 326, card £385. |

**Other overnight moves (engine, no edit):** SEG 29 Dec 687 → 699 (demand +69%), 30 Dec 649 → 675 (demand +64%), **1 Jan 594 → 520** (demand factor fell to +36%; OBA −7%; Reyhan's −2% DSO unchanged), 2 Jan 584 → 608 (OBA flipped to **+10%** because 3 Jan is now booked).

**New sales visible in PriceLabs (booked 17 Dec; not in the Smoobu export, which has no EW or SEG rows):** **EW13 4 Jan–7 Feb (35 nights, ADR £121.47)** and **EW19 31 Dec–16 Feb+ (48+ nights, ADR £128.94)**. Both flats are now sold through January. Next-30 occupancy is EW13 67%, EW19 80%, against a market of 42%.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider | Rating ours vs kept median; review gap | Booked vs market (PriceLabs) | Supported positioning |
|---|---|---|---|---|---|
| **SEG 3BR** (priority; reference, not mapped) | 11 (0–2) | **18–21 Dec gap (Airbnb, bookable in search):** 18–20 **£406.50/n** = P33 / **−32%** of the 3-bed band (£594, n 6); 18–21 £372.33 = P0 / −46% band (£688, n 8), P0 / −24% wider (£493, n 1); 19–21 £371.50 = P17 / −40% band (£623, n 6). Kept n 0 and rated wider n 0–1 on all three.<br>**NYE: still P0 vs rated wider on every bookable stay; P9–P33 vs the band.** 29 Dec–2 Jan **£520.50** (was £528.00) = P0 / −16% wider (£623, n 1), P12 / −29% band; 29 Dec–3 Jan £504.00 = P0 / −18%, P9 / −23%; 30 Dec–3 Jan £504.25 (was £509.25) = P0 / −19%, P12 / −28%; **31 Dec–3 Jan £510.33** (was £523.33) = P0 / −19% (£633, n 3), P10 / −24%; 1–3 Jan £489.00 (was £507.00) = P0 / −4% (n 1), P33 / −30% | 0 reviews vs 4.88 (35); −35 | next 7 57% vs 51%; next 30 **73% vs 40%** | `quality_premium` 0. **NYE: `recommend(0.73, 0.40, P0–P12)` → raise +10%.** The 31 Dec DSO cut (+25% → +20%) and the 1–2 Jan −2% are not supported. **Supported: +10% over today on 29 Dec–2 Jan (31 Dec ≈ £845, 29 Dec ≈ £769, 30 Dec ≈ £743, 1 Jan ≈ £572, 2 Jan ≈ £669 room; estimate), up to +20%.** At +10% the cards are £529–£568 (−9% to −12% vs rated wider); at +20% they are £601–£616 (−1% to −5%) (estimate). **18–21 Dec: `recommend(0.57, 0.51, P17–P33)` → +5%.** I do not act on it for a same-day arrival on an unrated n 6–8 band. **No cut is supported:** on Airbnb SEG is already the cheapest or second-cheapest 3-bed within 1 km for these dates. |
| **P05 4BR** | 6 (0–4) | **4–7 Jan £382.00 = P0 / −4%** kept (£399, n 3), P33 / −2% wider; 4–11 £353.00 = P67 / +7%; 4–12 £349.12 = P67 / +7%; 7–11 £380.00 = P50 / −1%; 8–11 £402.00 = P50 / −1%; 10–12 £423.50 = P25 / −5%; 21–24 Jan £440.00 = P50 / +5% (n 2); 24–27 Jan £405.67 = P67 / +6%. 29–30 Dec 1n £2,181 = P100 / +124% (n 1); 21–22 Dec 1n £1,765 (kept n 0) | **4.74 (42)** vs 4.50 (17); +25 | next 30 **67% vs 43%**; next 7 86% vs 52% | `quality_premium` **+0.096**. `recommend(0.67, 0.43, P0–P67, 0.096)` → raise +19.6%. **Supported: up to +9.6% vs kept median.** Every 4–12 Jan stay is at −5% to +7%, which leaves about +5% on 4–8 and 10–12 Jan. **Reyhan's 4–7 Jan −5% (no edit since 14 Dec) is still not supported.** Without it the card is ≈ £398.92 = P33 / 0% kept (estimate). Confirm or revert. |
| **P11 2BR** (Booking.com only) | 12 (1–8) | **18 Dec (tonight) cannot sell** (1-night gap, min 2). **23–25 Dec list £340.72/n = P0 / −13% kept (n 1), P90 / +33% wider (£257, n 10); 24–26 £342.45 = P67 / +8% kept (n 3), P88 / +23% wider.**<br>**January: 3–5 £236.65 P29 / −16%; 3–6 £213.73 P12 / −22%; 4–7 £214.88 P25 / −18%; 4–11 (7n) £194.11 P20 / −7%; 6–8 £245.27 P38 / −7%; 10–12 £239.52 P38 / −16%; 11–13 £241.82 P43 / −10%; 12–14 £247.57 P50 / +14%; 13–16 £232.90 P40 / −4%; 14–16 £261.95 P25 / −5%** (kept). Wider P28–P56, −18% to +9%. 17–19 Jan is not bookable (min 3) | Booking.com only, so there is no comparable rating (kept median 4.66 (38.5)) | next 7 57% vs 51%; next 30 40% vs 38%; next 60 20% vs 28% | `quality_premium` 0. **Christmas: `recommend` → hold 0%** (P67–P90). **January: `recommend(0.40, 0.38, P12–P43)` → raise +5%** on 9 of 10 stays (12–14 Jan P50 → hold). Reyhan's 3–7 Jan and 10–14 Jan −5% (16 Dec) are still not supported: confirm or revert to 0%. |
| **EW 13 / 19** (reference, not mapped) | 12 (0–8) | **January is sold:** EW13 4 Jan–7 Feb and EW19 31 Dec–16 Feb+ (booked 17 Dec). Against comps for the same 4 Jan–8 Feb stay: PriceLabs ADR **£121.47 (EW13) = P0 / −31% kept (£175, n 5), P34 / −20% wider (£152, n 47)**; £128.94 (EW19) = P0 / −26%, P38 / −15% (basis differs, see Data gaps).<br>**Open December (EW13):** 20–22 £218.00 = P0 / −31% kept (n 2), P41 / −11% wider; 22–24 £219.00 = P33 / −8%, P57 / +6%; 23–26 £206.00 = P20 / −7%, P53 / +4%; 24–27 £214.33 = P29 / −10%, P48 / −1%; 25–28 £226.00 = P50 / −5%, P50 / −1%; 27–29 £279.50 = P0 / −27% (n 1), P55 / +2%. **EW19:** 18–20 £275.00 = P50 / −14% (n 2), P60 / +4%; 19–21 £244.50 = P0 / −22%, P31 / −13%; 20–22 £230.00 = P0 / −27%, P41 / −6%.<br>**Gap nights:** EW19 30–31 Dec 1n £385 = P67 / +38% wider (£279, n 3), kept n 0; EW13 3–4 Jan 1n £300 = P100 / +3% kept (n 1), **P95 / +54% wider (£195, n 21)** | 0 reviews (both) vs 4.82 (35.5) | next 30 EW13 **67%** / EW19 **80%** vs 42%; next 7 43% / 29% vs 55% | `quality_premium` 0. **Floor: the £150 floor never bound.** No booked night was priced under £158. Only £24 (EW13) and £25 (EW19) of room revenue on the two long stays sits under the old £165. No open night up to 16 Feb is near the floor (lowest 196). **Restoring 165 costs nothing in the window and fits the demand lead** (`recommend(0.67–0.80, 0.42)` → raise). **20–24 Dec arrivals: `recommend(0.43 / 0.29, 0.55, P31–P41)` → fix-listing 0%:** price is not what blocks these nights, so no cut is supported. **23–29 Dec arrivals: `recommend(0.67, 0.42, P48–P55)` → +10%.** The next-30 lead comes from the January monthly stays, not Christmas demand, so I treat +10% as a ceiling. **30 Dec (+25%) and 3 Jan (+10%) single nights:** `recommend` → +10% / +5%. The evidence does not support going higher: 3 Jan is already P95 / +54%, driven by £150 cleaning on 1 night, and 30 Dec has n 3. |
| **P06 2BR** (numbers only) | 12 (0–9) | **24–27 Dec card £371.00/n = P33 / −18% wider (£452, n 24)**, kept n 1 (£766); **25–27 Dec £404.00 = P33 / −12% wider (£461, n 18)**, kept n 0.<br>**4 Jan–12 Feb block (PriceLabs room/n, no card; comps all-in):** 4–7 Jan £284.67 vs kept £266 (9) / wider £290 (64); 13–15 Jan £267.00 vs £301 (8) / £280 (75); 15–17 Jan £298.50 vs £339 (8) / £346 (54); 17–19 Jan £307.00 vs £308.50 (7) / £280 (70); 21–24 Jan £333.33 vs £306 (7) / £308 (82) | 4.36 (14) vs 4.67 (35); −21 | next 30 90% vs 41% | Numbers only; no proposal (policy intentional block). |
| **P14 1BR** (numbers only) | 12 (2–8) | P100 on every stay | Not on Airbnb; kept median 4.825 (23.5) | 0% vs 34% (next 7 0% vs 45%; next 60 0% vs 25%) | **£565 = +83% to +135% vs kept median (£240.50–£308), +83% to +190% vs wider (£194.50–£308).** Every 2-night default stay is below P14's min stay (3/4). |
| P17 1BR | 7 (1–5) | n/a | kept median 4.69 (56) | n/a | Reference set only (kept medians £163.50–£240). |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

## Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)

**18–21 Dec gap (18, 19 and 20 Dec are open; 21 Dec is a check-in).** Room 388/422/380, min 2 (Reyhan's −2% min 2 from 17 Dec 16:38:45Z).
- **Airbnb:** SEG is returned in search for all three stays today (07:0xZ, adults=6) at **£813 (18–20), £1,117 (18–21) and £743 (19–21)**. These are the same totals Corentin saw at 22:03 last night, so nothing changed overnight on Airbnb. The 18 Dec arrivals use a 0.80 card factor (£813 = 0.80 × £810 + £165); later arrivals use 0.72 (£743 = 0.72 × £802 + £165).
- **Position:** the kept set has 0 cards on all three stays (all sold or filtered), and rated wider has 0–1. Against **every 3-bed ≤1.0 km including new/unrated:** 18–20 P33 / −32% (£594, n 6); 18–21 **P0 / −46%** (£688, n 8); 19–21 P17 / −40% (£623, n 6). On Airbnb SEG is at or near the bottom of what is left. **Price is not what is stopping these nights.**
- `recommend(0.57, 0.51, P17–P33)` → +5%. For a same-day arrival, with an unrated band and SEG at 0 reviews, I do not act on it. **The supported position is to hold, and no cut is supported.**
- **Booking.com (Corentin's report: the room drops on the property page for 18–20 Dec): cause NOT CHECKED.** It is outside the comp evidence (the bot check was not attempted). The comp data says the fix is not a price cut.

**NYE.** PriceLabs 29 Dec–2 Jan **699/675/768/520/608** (17 Dec: 687/649/773/594/584). The card model 0.72 × room + £165 matches to the pound on every NYE stay.

| Stay | Card/n today | 17 Dec | Rated wider (n) | Pct / vs wider | 3-bed band (n) | Pct / vs band | +10% on today's rooms (est.) | +20% (est.) |
|---|---|---|---|---|---|---|---|---|
| 29 Dec–2 Jan | **£520.50** (strike £2,561 total) | £528.00 (−1.4%) | £623 (1) | **P0 / −16%** | £734 (8) | P12 / −29% | £568 = −9% | £616 = −1% |
| 29 Dec–3 Jan | £504.00 (strike £3,108) | £506.40 (−0.5%) | £615 (1) | P0 / −18% | £652 (11) | P9 / −23% | £551 = −10% | £598 = −3% |
| 30 Dec–3 Jan | £504.25 (strike £2,479) | £509.25 (−1.0%) | £623 (1) | P0 / −19% | £696 (8) | P12 / −28% | £550 = −12% | £596 = −4% |
| **31 Dec–3 Jan** | **£510.33** (strike £1,872) | £523.33 (−2.5%) | £633 (3) | **P0 / −19%** | £670 (10) | P10 / −24% | £556 = −12% | £601 = −5% |
| 1–3 Jan | £489.00 (strike £1,181) | £507.00 (−3.6%) | £510 (1) | P0 / −4% | £701 (6) | P33 / −30% | £529 = +4% | £570 = +12% |
| 29 Dec–1 Jan, 30 Dec–2 Jan, 31 Dec–2 Jan | not bookable (min 4 / 4 / 3) | – | – | – | – | – | – | – |

- **NYE cards fell another 0.5–3.6%.** That comes from the 1 Jan engine drop (594 → 520: demand factor +36%) and the 31 Dec DSO cut (+25% → +20%), which outweighed the higher demand factors on 29/30 Dec.
- `recommend(0.73, 0.40, P0–P12)` → **raise +10%**. Reyhan's 31 Dec +20% (a cut from +25%) and 1–2 Jan −2% are **not supported: confirm or revert.** **The evidence supports +10% over today's rooms on 29 Dec–2 Jan, and up to +20% before reaching the rated-wider medians.** Rated n is 1–3 and SEG has 0 reviews, which keeps this at +10%.
- 3–24 Jan Booking.com stay: sold. PriceLabs shows booked nights 3–23 Jan, check-out 24 Jan (ADR £151.93); yesterday's comparison stands.

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)
- Base 580 unchanged; no logged edit 17–18 Dec; last push 17 Dec 07:16:57Z. Open: 21 Dec (2,056, gap night), 29 Dec (2,628, +300% DSO gap-blocker), 4–11 Jan (411–448), 21–25 Jan and later. Cards for stays within 28 days follow 0.765 × room + £195.
- **4–12 Jan: P0–P67 vs kept (−5% to +7%)**, all below the +9.6% quality line (4.74 (42) vs 4.50 (17)). Kept medians are unchanged since 17 Dec.
- **Reyhan's 4–7 Jan −5%** (from 14 Dec; not re-read today): 4–7 Jan card £382.00 = P0 / −4% kept (£383, £399, £410). Without it ≈ £398.92 = P33 / 0% (estimate). **Not supported: confirm or revert.**
- **21–24 and 24–27 Jan cards fell 4–5% with the room unchanged:** £458 → £440 and £425 → £405.67. The implied card factor for these 34–37-day-out stays moved from about 0.90 to 0.86 of room (after £195 cleaning). Cause NOT CHECKED (Airbnb or Smoobu discount rule). They are now P50–P67 / +5–6% kept (n 2–3), inside the quality line.
- 29–30 Dec 1n £2,181 (kept n 1 £972) and 21–22 Dec 1n £1,765 (kept n 0, wider £315 n 1) are gap-blocker prices. Numbers only.

## P11 Camden (3064196; Booking.com only)
- **18 Dec (tonight):** unsold, between the passed 17 Dec and the 19 Dec booking. It is a 1-night gap at min 2, so it cannot sell at any price. Reyhan's 17–18 Dec −7% (17 Dec 16:37Z) has no effect. This is a min-stay observation, not a price one.
- **23–25 Dec (233/230):** list £340.72/n. The kept set has 1 card (£390). Against the wider set it is **P90 / +33%** (£257, n 10). **24–26 Dec (230/236):** £342.45 = P67 / +8% kept (n 3), P88 / +23% wider. `recommend` → **hold**: the price is supported; no cut and no raise.
- **January:** 9 of 10 bookable stays are **P12–P43 vs kept, −4% to −22%**; 12–14 Jan is P50 / +14%. Cards moved ≤2% vs 17 Dec. `recommend(0.40, 0.38)` → **+5%**. Reyhan's 3–7 and 10–14 Jan −5% are still in place and still not supported: confirm or revert to 0%. 4–11 Jan (7n) Standard list is £194.11 (P20 / −7%) before the derived Weekly plan. (List basis; Booking.com live NOT CHECKED.)

## Eagle Wharf, N1 7EH (3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)
- **Both flats sold January as long stays on 17 Dec** (PriceLabs: EW13 4 Jan–7 Feb, 35 nights, ADR £121.47; EW19 31 Dec–16 Feb+ (end beyond the price window), ADR £128.94). Channel NOT CHECKED: these are not in the Smoobu export, which has no EW rows at all.
- **Floors (165 → 150 on 16 Dec):** the booked nightly prices on both stays run £158–£198 (EW13) and £158–£349 (EW19). **No night touched £150.** 8 (EW13) and 9 (EW19) nights sit between £158 and £164, worth **£24 and £25** below the old floor (0.3–0.4% of room). **Is the lower floor supported?** It made almost no difference to these sales. Price was not the lever: the long-stay discount was. Every open EW night from now to 16 Feb is priced at £196 or more, so the floor is irrelevant until after 7 Feb (EW13) and 16 Feb (EW19). **Restore 165** as housekeeping; with next-30 occupancy at 67–80% against 42%, `recommend` gives "raise", not "lower".
- **Monthly stay vs comps (same 4 Jan–8 Feb dates, adults=2):** kept £151–£182 (median £175, n 5), wider median £152 (n 47). EW13 at PriceLabs ADR £121.47 = **P0 / −31% kept, P34 / −20% wider**. The guest-facing equivalent, estimated at 0.80 × booked room + £150 ÷ 35, is £147.19 = P0 / −16% kept, P47 / −3% wider. Survivor bias applies: these comps are still unsold.
- **Open December nights (EW13 20–28 Dec; EW19 18–21 Dec):** EW13 sits at P0–P50 vs kept (−5% to −31%, n 1–7) and P39–P57 vs wider (−11% to +6%). EW19 sits at P0–P50 vs kept and P31–P60 vs wider. Against 1-bed-only comps both are +2% to +26%. Arrivals inside 7 days: `recommend` → **fix-listing 0%** (next 7 43% / 29% vs 55%). The gap is 0 reviews against 35.5, not price. 23–29 Dec arrivals: `recommend` → +10% on next-30, which I treat as a ceiling (see Summary).
- **Single gap nights:** EW19 30–31 Dec card £385 (room 326 = Reyhan's +25%) against 3 wider 1-night cards (median £279): P67 / +38%. EW13 3–4 Jan card £300 (room 208, +10%) = P95 / +54% wider (£195, n 21), +3% vs the one kept card (£291). On a 1-night stay the £150 cleaning is half the card. Neither night supports going higher. Neither has evidence for a cut either (n 3 / kept n 1).
- Same-pin peers (1737611669891687343, 1749995046222715731, 1794531780314498444) are priced where returned; they are peers only (<10 reviews).

## P06 Marylebone (3288517; Airbnb 1671691529957957272): numbers only
- 24/25/26 Dec 373/404/430 (engine; no edit since 15 Dec). 24–27 card £371.00/n (was £357.00) = P33 / −18% wider (£452, n 24); kept n 1 (£766). 25–27 card £404.00 (was £388.00) = P33 / −12% wider (£461, n 18); kept n 0.
- **4 Jan–12 Feb blocked** (PriceLabs room, no card): see the Summary row. No proposal (policy intentional block).

## P14 Primrose Hill (3267077): numbers only
- PriceLabs/Smoobu £565 every night (min stay 3/4). 0% booked next 7/30/60 against a market of 45/34/25%.
- Kept medians £240.50–£308 (n 2–8), wider £194.50–£308 (n 6–22). **P100 on every stay: +83% to +135% vs kept, +83% to +190% vs wider.**

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-18 06:59–07:12Z. Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded. Rating (reviews) and sleeps come from each listing page (18 Dec 07:00–07:03Z, all HTTP 200). "n/a" = not returned in the search (booked or filtered). Every priced row is in `data/snapshots/2026-12-18/comps.csv` (tag `comp-central 2026-12-18`), with its URL, stay, adults and check time in `source`.

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 18 Dec | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Sat 19 Dec–Mon 21 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 17 Jan–Tue 19 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (49) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (35) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (383) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.81 (26) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.7 (61) | n/a | n/a | n/a | £580 | n/a | n/a | n/a | n/a | n/a | n/a | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (92) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | – (0) | – (0) | £580 (1) | – (0) | – (0) | – (0) | – (0) | – (0) | £388 (2) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | – (0) | £493 (1) | – (0) | £258 (4) | £623 (1) | £615 (1) | £623 (1) | £633 (3) | £510 (1) | £275 (6) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £594 (6) | £688 (8) | £623 (6) | £430 (14) | £734 (8) | £652 (11) | £696 (8) | £670 (10) | £701 (6) | £300 (17) | |
| **SEG: room total (status)** | | | | £810 (open) | £1,190 (open) | £802 (open) | £817 (not open (Booked)) | £2,662 (open) | £3,270 (open) | £2,571 (open) | £1,896 (open) | £1,128 (open) | £561 (not open (Booked)) | PriceLabs/Smoobu prices.csv 18 Dec |
| **SEG: comparable /n** | | | | £406 obs | £372 obs | £372 obs | – | £520 obs | £504 obs | £504 obs | £510 obs | £489 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | |
| SEG: pct / vs wider | | | | – | P0 / -24% | – | – | P0 / -16% | P0 / -18% | P0 / -19% | P0 / -19% | P0 / -4% | – | |
| SEG: pct / vs 3-bed band | | | | P33 / -32% | P0 / -46% | P17 / -40% | – | P12 / -29% | P9 / -23% | P12 / -28% | P10 / -24% | P33 / -30% | – | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 18 Dec | Fri 18 Dec–Sun 20 Dec (2n) | Mon 21 Dec–Tue 22 Dec (1n) | Tue 22 Dec–Thu 24 Dec (2n) | Tue 29 Dec–Wed 30 Dec (1n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Mon 4 Jan–Tue 12 Jan (8n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Sun 17 Jan–Tue 19 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | n/a | n/a | £420 | n/a | £410 | £331 | £327 | £390 | £410 | £450 | £450 | n/a | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | n/a | £399 | £321 | £317 | £379 | £399 | £439 | n/a | n/a | £351 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | £972 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | £400 | n/a | £400 | n/a | £383 | £364 | £362 | £375 | £383 | £400 | £400 | £383 | £383 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.89 (36) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £541 | £538 | n/a | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | £626 | n/a | n/a | n/a | n/a | n/a | n/a | £494 | n/a | £458 | £406 | added 18 Nov |
| **Kept median (n)** | | | | £400 (1) | – (0) | £420 (3) | £972 (1) | £399 (3) | £331 (3) | £327 (3) | £384 (4) | £404 (4) | £444 (4) | £425 (2) | £420 (2) | £383 (3) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | £400 (1) | £315 (1) | £410 (4) | £972 (1) | £391 (6) | £326 (6) | £322 (6) | £379 (7) | £399 (7) | £402 (7) | £400 (5) | £383 (5) | £370 (7) | |
| **P05: room total (status)** | | | | not open (19 Dec Booked) | £2,056 (open) | £1,201 (not open (Booked/Booked (Check-In))) | £2,628 (open) | £1,244 (open) | £2,976 (open) | £3,397 (open) | £1,732 (open) | £1,320 (open) | £851 (open) | £803 (not open (Booked)) | £1,310 (open) | £1,194 (open) | PriceLabs/Smoobu prices.csv 18 Dec |
| **P05: comparable /n** | | | | – | £1,765 obs | – | £2,181 obs | £382 obs | £353 obs | £349 obs | £380 obs | £402 obs | £424 obs | – | £440 obs | £406 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | – | P100 / +124% | P0 / -4% | P67 / +7% | P67 / +7% | P50 / -1% | P50 / -1% | P25 / -5% | – | P50 / +5% | P67 / +6% | |
| P05: pct / vs wider | | | | – | P100 / +460% | – | P100 / +124% | P33 / -2% | P67 / +8% | P67 / +8% | P57 / +0% | P57 / +1% | P57 / +5% | – | P80 / +15% | P71 / +10% | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 18 Dec | Fri 18 Dec–Sun 20 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Fri 25 Dec (2n) | Thu 24 Dec–Sat 26 Dec (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Wed 6 Jan–Fri 8 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Thu 14 Jan–Sat 16 Jan (2n) | Sun 17 Jan–Tue 19 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | £332 | £378 | n/a | n/a | £307 | £286 | £293 | £244 | £318 | £316 | n/a | n/a | £292 | £316 | n/a | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (186) | n/a | £288 | n/a | n/a | £325 | £288 | £247 | n/a | £262 | n/a | n/a | n/a | n/a | n/a | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | £382 | n/a | n/a | n/a | £272 | £251 | £258 | £210 | n/a | £282 | £282 | n/a | n/a | £282 | n/a | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | n/a | n/a | n/a | n/a | n/a | £317 | £267 | n/a | £288 | £288 | n/a | £288 | n/a | n/a | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | n/a | £352 | n/a | n/a | £282 | £261 | £268 | n/a | £292 | £292 | £292 | n/a | £268 | £292 | n/a | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.73 (15) | n/a | £336 | £390 | n/a | £466 | £400 | £330 | £296 | n/a | £360 | £360 | £360 | n/a | £360 | £360 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | n/a | n/a | n/a | £342 | n/a | £242 | n/a | £198 | £262 | n/a | n/a | £262 | £242 | £262 | £262 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.39 (67) | n/a | n/a | n/a | £211 | £112 | £124 | £141 | n/a | £161 | n/a | £136 | £161 | £157 | £161 | £112 | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | £163 | n/a | £160 | n/a | n/a | £163 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | £108 | £126 | £122 | £112 | £112 | £112 | £129 | £148 | £122 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.58 (43) | n/a | n/a | n/a | £316 | £198 | n/a | n/a | n/a | n/a | £195 | £173 | £173 | n/a | n/a | n/a | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | £270 | n/a | £270 | £270 | lift, parking listed |
| **Kept median (n)** | | | | £357 (2) | £344 (4) | £390 (1) | £316 (3) | £282 (7) | £274 (8) | £262 (8) | £210 (5) | £262 (8) | £285 (8) | £270 (7) | £218 (8) | £242 (5) | £276 (8) | £262 (8) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £372 (6) | £279 (18) | £257 (10) | £279 (16) | £260 (29) | £246 (39) | £245 (38) | £238 (32) | £263 (31) | £226 (29) | £231 (33) | £226 (39) | £248 (38) | £262 (35) | £262 (34) | |
| **P11: room total (status)** | | | | not open (19 Dec Booked) | £456 (not open (Booked)) | £463 (open) | £466 (open) | £282 (open) | £428 (open) | £431 (open) | £1,052 (open) | £297 (open) | £287 (open) | £291 (open) | £301 (open) | £478 (open) | £326 (open) | £311 (not bookable (min 3 on arrival)) | PriceLabs/Smoobu prices.csv 18 Dec |
| **P11: comparable /n** | | | | – | – | £341 list | £342 list | £237 list | £214 list | £215 list | £194 list | £245 list | £240 list | £242 list | £248 list | £233 list | £262 list | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | – | P0 / -13% | P67 / +8% | P29 / -16% | P12 / -22% | P25 / -18% | P20 / -7% | P38 / -7% | P38 / -16% | P43 / -10% | P50 / +14% | P40 / -4% | P25 / -5% | – | |
| P11: pct / vs wider | | | | – | – | P90 / +33% | P88 / +23% | P34 / -9% | P31 / -13% | P29 / -12% | P28 / -18% | P39 / -7% | P52 / +6% | P52 / +5% | P56 / +9% | P42 / -6% | P49 / -0% | – | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 18 Dec | Fri 18 Dec–Sun 20 Dec (2n) | Sat 19 Dec–Mon 21 Dec (2n) | Sun 20 Dec–Tue 22 Dec (2n) | Sun 20 Dec–Wed 23 Dec (3n) | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Mon 28 Dec (3n) | Sun 27 Dec–Tue 29 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Mon 4 Jan–Mon 8 Feb (35n) | Sun 17 Jan–Tue 19 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | n/a | n/a | n/a | n/a | n/a | n/a | £297 | n/a | n/a | n/a | n/a | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | £182 | £262 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | n/a | n/a | n/a | n/a | n/a | n/a | £175 | £179 | n/a | n/a | n/a | n/a | £136 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | n/a | n/a | £188 | £159 | £164 | n/a | n/a | n/a | n/a | n/a | £175 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £266 | £255 | £242 | £220 | £239 | £217 | £217 | n/a | n/a | n/a | n/a | n/a | £216 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £175 | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | n/a | n/a | £222 | £239 | n/a | £381 | n/a | n/a | n/a | £174 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | £318 | £318 | £298 | n/a | n/a | n/a | £151 | £287 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | £274 | £272 | £300 | n/a | n/a | n/a | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | £369 | £369 | £388 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £152 | £324 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £177 | £260 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | n/a | £176 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £318 (2) | £312 (2) | £315 (2) | £220 (1) | £239 (3) | £222 (5) | £239 (7) | £239 (2) | £381 (1) | – (0) | £291 (1) | £175 (5) | £238 (8) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £265 (10) | £280 (13) | £244 (22) | £211 (23) | £206 (35) | £199 (47) | £217 (31) | £228 (26) | £274 (11) | £279 (3) | £195 (21) | £152 (47) | £198 (64) | |
| Wider 1-bed only (n) | | | | £175 (6) | £216 (5) | £198 (13) | £188 (14) | £176 (23) | £170 (30) | £170 (20) | £184 (18) | £202 (6) | – (0) | £154 (13) | £126 (27) | £145 (36) | |
| **EW13: room total (status)** | | | | not open (19 Dec Booked) | £433 (not open (Booked)) | £396 (open) | £593 (open) | £400 (open) | £650 (open) | £684 (open) | £733 (open) | £568 (open) | £295 (not open (Booked)) | £208 (open) | £8,248 (not open (Booked/Booked (Check-In))) | £464 (not open (Booked)) | PriceLabs/Smoobu prices.csv 18 Dec |
| **EW13: comparable /n** | | | | – | – | £218 obs | £192 obs | £219 obs | £206 obs | £214 obs | £226 obs | £280 obs | – | £300 obs | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | – | P0 / -31% | P0 / -13% | P33 / -8% | P20 / -7% | P29 / -10% | P50 / -5% | P0 / -27% | – | P100 / +3% | – | – | |
| EW13: pct / vs wider | | | | – | – | P41 / -11%; 1-bed +10% | P39 / -9%; 1-bed +2% | P57 / +6%; 1-bed +24% | P53 / +4%; 1-bed +21% | P48 / -1%; 1-bed +26% | P50 / -1%; 1-bed +23% | P55 / +2%; 1-bed +38% | – | P95 / +54%; 1-bed +95% | – | – | |
| **EW19: room total (status)** | | | | open 19–20 Dec (18 Dec not fetched; own card returned) | £470 (open) | £430 (open) | £655 (not open (Booked (Check-In))) | £469 (not open (Booked/Booked (Check-In))) | £744 (not open (Booked)) | £763 (not open (Booked)) | £800 (not open (Booked)) | £615 (not open (Booked)) | £326 (open) | £227 (not open (Booked)) | £8,625 (not open (Booked)) | £495 (not open (Booked)) | PriceLabs/Smoobu prices.csv 18 Dec |
| **EW19: comparable /n** | | | | £275 obs | £244 obs | £230 obs | – | – | – | – | – | – | £385 obs | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | P50 / -14% | P0 / -22% | P0 / -27% | – | – | – | – | – | – | – | – | – | – | |
| EW19: pct / vs wider | | | | P60 / +4%; 1-bed +57% | P31 / -13%; 1-bed +13% | P41 / -6%; 1-bed +16% | – | – | – | – | – | – | P67 / +38% | – | – | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 18 Dec | Fri 18 Dec–Sun 20 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Wed 13 Jan–Fri 15 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Sun 17 Jan–Tue 19 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | £294 | n/a | n/a | n/a | £260 | £280 | £350 | £280 | £306 | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | n/a | £390 | n/a | n/a | £296 | n/a | £296 | £296 | £296 | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 2/6 | 4.79 (62) | n/a | n/a | n/a | n/a | £222 | £235 | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.63 (40) | n/a | n/a | n/a | n/a | n/a | £322 | £338 | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | n/a | n/a | £266 | n/a | n/a | n/a | £279 | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | n/a | £583 | £620 | £620 | £620 | £583 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | £766 | n/a | £378 | n/a | n/a | n/a | £420 | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | n/a | £473 | £498 | n/a | £505 | £544 | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.67 (30) | n/a | n/a | n/a | n/a | £242 | £254 | £274 | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | n/a | £332 | £385 | £392 | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | £341 | £308 | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | n/a | n/a | n/a | n/a | £225 | £242 | £242 | £242 | £225 | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £294 (1) | £390 (1) | £766 (1) | – (0) | £266 (9) | £301 (8) | £339 (8) | £308 (7) | £306 (7) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £300 (5) | £427 (19) | £452 (24) | £461 (18) | £290 (64) | £280 (75) | £346 (54) | £280 (70) | £308 (82) | |
| **P06: room total (status)** | | | | not open (19 Dec Booked) | £775 (not open (Booked)) | £1,207 (open) | £834 (open) | £854 (not open (Blocked)) | £534 (not open (Blocked)) | £597 (not open (Blocked)) | £614 (not open (Blocked)) | £1,000 (not open (Blocked)) | PriceLabs/Smoobu prices.csv 18 Dec |
| **P06: comparable /n** | | | | – | – | £371 obs | £404 obs | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | – | P0 / -52% | – | – | – | – | – | – | |
| P06: pct / vs wider | | | | – | – | P33 / -18% | P33 / -12% | – | – | – | – | – | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 18 Dec | Fri 18 Dec–Sun 20 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Sun 17 Jan–Tue 19 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | n/a | £202 | n/a | £178 | £178 | n/a | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | n/a | n/a | n/a | £278 | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (21) | n/a | £304 | £334 | £284 | n/a | £284 | £284 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | £202 | n/a | n/a | n/a | n/a | £248 | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | n/a | £302 | £248 | £248 | n/a | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | £278 | n/a | n/a | n/a | £334 | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.72 (29) | n/a | £322 | n/a | n/a | n/a | n/a | £264 | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | £308 | £308 | £308 | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (23) | n/a | n/a | £227 | £236 | £236 | £236 | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 5 (24) | n/a | £298 | £350 | £225 | £200 | £212 | £200 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (17) | n/a | £324 | n/a | £259 | n/a | £259 | £259 | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £240 (2) | £304 (5) | £308 (5) | £248 (7) | £242 (6) | £259 (7) | £262 (8) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £253 (6) | £224 (14) | £308 (9) | £236 (21) | £194 (22) | £232 (21) | £250 (18) | |
| **P14: room total (status)** | | | | not bookable (min 4 on 19–20 Dec; 18 Dec not fetched) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | PriceLabs/Smoobu prices.csv 18 Dec |
| **P14: comparable /n** | | | | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 18 Dec | Fri 18 Dec–Sun 20 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Sun 17 Jan–Tue 19 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.42 (19) | n/a | n/a | n/a | n/a | £156 | n/a | £166 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (56) | n/a | n/a | n/a | n/a | £206 | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | £210 | n/a | £240 | £194 | n/a | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.88 (94) | n/a | n/a | n/a | £232 | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (68) | n/a | £145 | n/a | n/a | £164 | £184 | £172 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.44 (174) | n/a | n/a | £262 | n/a | £82 | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.72 (32) | n/a | £186 | £228 | n/a | £228 | £230 | £232 | none listed |
| **Kept median (n)** | | | | £210 (1) | £166 (2) | £240 (3) | £214 (2) | £164 (5) | £194 (3) | £183 (4) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £279 (1) | £186 (5) | £243 (5) | £150 (7) | £156 (11) | £164 (8) | £150 (7) | |

Data gaps:
- **Stored comp history before today is not available** (new container; `data/snapshots/2026-12-17` and older are absent). The trend vs 17 Dec uses yesterday's committed section only.
- **Booking.com live prices: NOT CHECKED** (bot check; not attempted). P11 is compared at list (Smoobu × 1.15 + £149 ÷ n), before derived plans and stacked promotions. **The SEG 18–20 Dec Booking.com room drop: cause NOT CHECKED.**
- **EW long stays:** channel, guest-facing total and ADR basis are NOT CHECKED. PriceLabs ADR (£121.47 / £128.94) is 0.68–0.69 × the average booked nightly price, so it probably excludes cleaning and includes the monthly discount; the £147.19 guest-facing figure is an **estimate**. EW19's stay runs past 16 Feb (end of the price window); the end date is NOT CHECKED. Smoobu's reservations export has no EW or SEG rows, so these sales are visible only in PriceLabs.
- **18 Dec prices** were fetched for SEG only. For P05, P06, P11 and EW13, 18–20 Dec is not open because 19 Dec is booked. P14 18 Dec and EW19 18 Dec room prices were not fetched (EW19's own card was returned and is used).
- **EW adults=4 searches were not run today.** EW is compared at adults=2 only.
- **Thin samples:** SEG kept n 0 on every December and NYE stay, rated wider n 0–3. The SEG 3-bed band includes unrated and very new listings and some luxury outliers (£1,000–£1,900/n). P05 kept n 0–4 (21–22 Dec n 0; 29–30 Dec n 1; 21–24 Jan n 2). P11 23–25 Dec kept n 1. EW kept n 0–8 (30–31 Dec n 0; 3–4 Jan n 1; 27–29 Dec n 1). P06 Christmas kept n 0–1. P17 18–20 Dec n 1.
- **Survivor bias:** the comps are whatever is still bookable on 18 Dec; for SEG NYE, P11 Christmas and EW's January month, the sample is what is left unsold.
- **Estimates:** SEG +10%/+20% cards (0.72 × room + £165); P05 4–7 Jan without the −5% (room ÷ 0.95); EW13 monthly guest-facing equivalent. P05's 21–27 Jan card-factor change (≈0.90 → 0.86): cause NOT CHECKED. P05's 4–7 Jan −5% DSO was not re-read today (there is no log entry since 14 Dec).
- **Centres** were fitted to yesterday's published distances rather than read from a property file. P11, P14 and P17 have no own Airbnb pin; the fit error is 4–14 m.
- **Other NOT CHECKED:** EW identity (13 = 1830618525454456201, 19 = 1831296715867275872) rests on card-model matches, not the host dashboard; whether Airbnb comp prices include VAT; SEG's +£15 per stay (card fee £165 vs £150 cleaning); the source of the 0.80 same-day card factor on SEG 18 Dec arrivals. `market.csv` was not used today.
