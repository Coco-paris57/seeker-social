# Competitor positioning: CENTRAL/NORTH (D = 2026-12-02)

**Method**
- **Policy read first** (`data/policy.json`). Not raised again: P06 intentional blocks (numbers only), P14 special setup (numbers only), Booking.com Visibility Booster, promotion stacking, 15%/20% stay discounts, Booking.com +15% markup and derived rate plans, P08 handback (moot, not searched).
- **Comp ids unchanged for existing units; none replaced.** Sets: P05 6, P06 12, P11 12, P14 12, P17 7, SEG 11. All 60 kept pages and our 3 Airbnb pages HTTP 200 (07:28–07:39Z); dropped 11056472 still HTTP 410.
  - New reviews overnight: 1700204078606711134 4.64 (14) → 4.67 (15); 1315177393080154583 4.62 (26) → 4.63 (27).
  - Ours: **P05 4.78 (40)**, **P06 4.38 (13)**, **SEG 0 reviews** — unchanged.
  - Not returned on any stay today (pages live, calendars NOT CHECKED, kept): P06 1399094207699964827, 1420126228540342938, 917140285217729256, 1452940332365117153, 1018722159796386217; P14 1595613237427991150; P17 1182369331195783741, 1242000869201075198, 975294297333089697 (**20th day**); SEG 6620546, 1548502477554034012, 52560423, 1269544547244432855, 40810873.
- **NEW: Eagle Wharf (EW) comp set BUILT today** (12 ids, below). Rule from the brief: 1–2 bed, sleeps 4–6, ≥10 reviews, ≤1.0 km of 51.5346, −0.0906 (PDP-verified bedrooms/capacity/reviews, 07:27–07:28Z). Three same-pin peers with <10 reviews are shown as reference only (not in medians).
- **Searches:** 61 public Airbnb map searches on airbnb.co.uk, **checked 2026-12-02 07:23:27–07:39:10Z**; no parse failures, no bot challenges. Existing units: same boxes/filters/search parameters as yesterday (P05 adults 7, P06/P11 5, SEG 6, P14/P17 3). EW: box 51.5246–51.5446 N, −0.1066 to −0.0746 E, min_bedrooms 1, **adults 2 and adults 4** (search parameters). Two EW searches hit the 15-page cap (8–11 Jan, 15–18 Jan; 206–228 cards), so the wider EW sample is truncated there.
- **Stays:** defaults Fri 4–Sun 6 Dec, Tue 8–Thu 10 Dec, D+30 Fri 1–Sun 3 Jan; P05 7–9, 13–15 Dec, 4–7 Jan, 13–17 Feb; P11 8–9 Dec, darts 14–19 Dec, 23–26 Dec, Jan 3–6/5–7/8–10/15–17/19–21/26–28; P06 6–8, 9–10, 12–13, 15–17 Dec; SEG 10–13, 11–14, 13–15, 16–20, 17–20, 29–30 Dec, 4–7 and 5–10 Jan; P14/P17 7–9, 14–16, 17–19 Dec; **EW 7–10, 11–14, 18–21 Dec, 29 Dec–3 Jan, 8–11, 15–18 Jan**.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, cleaning included, taxes excluded. Ours = own Airbnb card where returned (P05, P06, SEG, EW); P11 = list all-in Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED, WAF; not attempted); P14 = Smoobu room. Prices from `data/snapshots/2026-12-02/prices.csv`; P05 13–17 Feb from PriceLabs `get_listing_prices` (refreshed 2 Dec 07:16:22Z).
- **PriceLabs (read-only, 9 calls, strictly one per message, all 200):** `get_user_logs` (listing, 1–2 Dec), `get_customizations` (3593000), `get_neighbourhood_data` (3593000, P11, P05, SEG, P06, P14), `get_listing_date_overrides` (P11), `get_listing_prices` (P05 12–17 Feb). No write tool, no sync. **Smoobu GET only** (reservations + rates for 3593000/3593001; amounts/channel only, no guest fields saved).
- **Rows written:** `data/snapshots/2026-12-02/comps.csv` existed (copied forward by another agent). Under `flock .comps.csv.lock` I appended **1,486 rows** (44,685 → 46,171 data rows, all 11 fields): existing units 957 (153 kept, 761 wider, 43 `:ours`, incl. 70 `SEG*`), **EW 529** (63 kept, 11 peer, 427 wider, 28 `EW:ours`). No guest data, no booking references; `adults=` is the search parameter.

## Overnight: edits and price moves (get_user_logs, 1 Dec 21:27–21:35Z, all by Reyhan)
- **P05 (3166592):** 7–8 Dec **−5% → −8%** (min 2); 13–14 Dec **−2% → −5%** (min 2). Smoobu nevertheless rose 360/352 → **375/373** and 387/380 → **405/392** (engine; PriceLabs 377/378 and 402/395). Our card 7–9 Dec £370.00 → **£386.50**.
- **P11 (3064196, copied to Vrbo child):** 1–3 Dec −4% → **−7%**; **9–16 Dec −7%** (min 3; darts 14–16 Dec was −5%); **17–18 Dec −3% (new, min 2)**; **24–25 Dec −2% (new, min 2)**. 8 Dec +50% (min 1) and Jan–Feb −8% still live (overrides re-read).
- **SEG (3588993):** −2% on 11–12 Dec (min 3), 13–15 Dec (min 2), 16–18 Dec (min 3) and **4 Jan–28 Feb**.
- **Eagle Wharf:** base 280 → **295** on both (21:27:39Z / 21:28:02Z, source "reviewPrices"); earlier 17:41–17:47Z: base 280, min 165, max 850, push ON, min-stay DSOs 27 Dec (7), 28 Dec (6), 29–31 Dec (4).
- Other lane (reported only): P04 (3562176) −5% 6–26 Dec (min 3).
- **Stale Smoobu (rule b):** P11 Smoobu ≠ PriceLabs on 8 Dec (260 vs 270), 17 Dec (202 vs 225), 18 Dec (289 vs 275), 23–25 Dec (281/260/269 vs 267/248/254); P05 7–8 Dec 375/373 vs 377/378. Guests see Smoobu: the P11 darts −7% on 14–16 Dec reached Smoobu (177/180/184), the 17–18 Dec −3% did not fully (18 Dec 289 > PriceLabs 275).
- **P05 2 Dec lapsed unsold** (no reservation covering 2 Dec in `reservations.csv`; min 2 into the booked 3 Dec). Confirmed.
- **P14 31 Dec 618 → 565**: the £565 minimum now binds on every open night to 31 Jan.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept, open stays | Rating ours vs kept median; review gap | Booked vs market, next 30 / 60 | Supported positioning |
|---|---|---|---|---|---|
| **P05 4BR** | 6 (0–5) | **7–9 Dec P0 / −26%** (wider P12 / −20%)<br>**13–15 Dec P20 / −14%** (wider P20 / −14%)<br>**Valentine's 13–17 Feb P25 / −19%** (wider P29 / −16%)<br>4–7 Jan P75 / +2% (wider P64 / +1%)<br>2 Dec lapsed unsold | **4.78 (40)** vs 4.50 (17); **+23** | **76.7% (23/30) vs 51%**; 46.7% (28/60) vs 36% (PriceLabs 73% / 45%) | `quality_premium` **+0.112 → +11% vs median**; `recommend` → **raise +21.2%** on the three stays below P75. Supported Smoobu room: **7–8 Dec £573–£621** (now £374), **13–14 Dec £554** (now £398.50), **13–16 Feb £557–£580** (now £409.25), 4–6 Jan ≈ £395–£398 (now £355.67 ≈ removing the −10%). **Reyhan deepened 7–8 Dec to −8% and 13–14 Dec to −5% overnight: against the evidence — confirm or revert.** |
| **P11 2BR** | 12 (0–8) | **Darts 14–19 Dec P14 / −25%** (wider P28 / −21%)<br>**8 Dec P100 / +77%** (n 1; **wider P89 / +44%**, n 19)<br>23–26 Dec P50 / −5% (wider P55 / +3%)<br>**January P14–P43 / −25% to −4%** (wider P27–P42 / −20% to −4%) | Booking.com only: no comparable rating | **63.3% (19/30) vs 50%**; 35.0% (21/60) vs 34% (PriceLabs 60% / 35%) | `quality_premium` 0 → **0% vs median on list all-in**; `recommend` → **raise +5–10% below P50**, hold 23–26 Dec. **8 Dec: drop the +50%. January: remove the −8%. Darts: the overnight −7% (was −5%) widens the gap — confirm or revert.** |
| **SEG 3BR** (reference) | 11 (0–3) | Own card all-in: 10–13 Dec P0 / −35%; 11–14 Dec P0 / −34%; 16–20 Dec wider P0 / −37%; 17–20 Dec wider P0 / −22%; 13–15 Dec wider P75 / +1%; **4–7 Jan P0 / −27%**; **5–10 Jan P0 / −26%** (wider P14 / −25%); **29–30 Dec card £1,143, comps n 0** | **0 reviews** vs 4.89 (33); −33 | 45.5% (10/22 sellable) vs 47%; 25.0% (13/52) vs 31%; PriceLabs 63% / 38% | `quality_premium` 0 → **up to the median, a little below with 0 reviews**. The gap is the **0.72 Airbnb layer** (5–10 Jan (£251 − £30) ÷ £306.80 = 0.720), now plus Reyhan's −2% on 11–18 Dec and 4 Jan–28 Feb. **29 Dec +150% not supported.** |
| **EW 1BR sleeps 6** (NEW, reference) | **12 built today** (1–12) | Own card 7–10 Dec: **2 guests £185 P0 / −36%** (wider P4 / −37%); **4 guests £215 P25 / −26%** (wider P23 / −12%). **NYE sold £236.83 all-in: P0 / −51% kept, P5 / −40% wider (4 guests).** Other 4 stays: card **not returned** (min 4 on Fri arrivals) | **0 reviews** vs 4.82 (34.5); −34.5 | 13: 19% (5/26 sellable) vs market 53% (PriceLabs 27% / 18% vs 53% / 37%) | `quality_premium` 0; `recommend` → **fix-listing (0%)**: behind market while already at P0–P25 = new listing / 0 reviews, not price. **Base 295 is supported** (between PriceLabs 2BR P50 £262 and P75 £302; consistent with kept 4-guest January medians £273–£276). The low prices come from the stack under the base: Aggressive occupancy profile (−15% to −30%), an Airbnb layer ≈ 0.69× PriceLabs (20% new-listing promotion visible + ~14% unexplained), and min 4 on weekends. |
| **P06 2BR** (numbers only) | 12 (0–4) | 6–8 Dec card £289.50: kept P0 / −5% (n 2); trimmed wider (<£1,000) P28 / −14% (n 25)<br>12–13 Dec card £532: trimmed wider P0 / −24% (n 3) | 4.38 (13) vs 4.65 (27.5); −14.5 | 63.6% (7/11 sellable) vs 50%; PriceLabs 87% / 93% | `quality_premium` **−0.108 → −11% vs median**. Policy: numbers only. |
| P08 2BR | not searched | – | – | handback | Moot (policy). |
| P14 1BR | 12 (0–7) | P100 on every kept stay | not on Airbnb; kept median 4.855 (20.5) | 0% vs 46% / 30% | Numbers only: **£565 = +76% to +108% vs kept median, +65% to +126% vs wider**; PriceLabs 1BR P50 £195, P90 £273 (n 171): £565 = 2.07 × P90. |
| P17 1BR | 7 (0–3) | n/a | kept median 4.69 (54) | n/a | Not in PriceLabs/Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P05 7–9 Dec:** card £370.00 → **£386.50** (engine up despite −8%); kept median £537 → £519 (1606112160333193293 −9%, 1481043902711346984 −3%): −31% → **−26%**.
- **P05 13–15 Dec:** card £391.00 → £402.50; kept median £469 unchanged (1606112160333193293 −18%, 1481043902711346984 −5%, 1363636555926649515 −2%; the median comp did not move): −17% → −14%.
- **P05 Valentine's:** card £408.25 → £409.00; kept median £467 → £503 (1610095240357069208 not returned): −13% → **−19%** (10th day at or below P40).
- **P11 darts:** list £279.81 → **£267.16** (Reyhan −7%); kept median £404 → £357 (1542960049319560709 −18%, 1675590787835266115 back at £357, 1263490105174331990 back at £262): −31% → −25%. **8th day below P30.**
- **P11 8 Dec:** list £465.25 → £448.00; wider £309 → £310: +51% → +44%.
- **P11 23–26 Dec:** list £349.82 → £360.17 (Smoobu stale above PriceLabs); kept £382 → £379: −8% → −5%.
- **SEG 5–10 Jan:** card £255.60 → **£251.00** (−2% DSO + engine); kept £317 → £339 (n 1): −19% → −26%. **10–13 Dec card returned again** (£305.33).
- **P06 6–8 Dec:** card £286.50 → £289.50; kept £315 (3) → £306 (2): −9% → −5%.
- **P14:** £565 flat (31 Dec 618 → 565); kept 7–9 Dec £302, 14–16 Dec £271 → £278, 17–19 Dec £253 → £271.
- **P17:** 14–16 Dec £175 → £185, 17–19 Dec £228 → £224.

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13 Eagle Wharf", 3593001 "19 Eagle Wharf"; 1 bed, sleeps up to 6; reference positioning only, NOT in id_map)

**What the systems show (2 Dec):**
- PriceLabs `listings.csv`: base **295**, min **165**, max **850** on both, sync ON, last push 1 Dec 21:28:06Z / 21:28:19Z, recommended base "Unavailable". Base history (get_user_logs): 280 set 17:41Z / 17:44Z, then **280 → 295 at 21:27–21:28Z** by Reyhan.
- **Customizations (3593000, `get_customizations`):** occupancy-based adjustment **"Aggressive"** (0–15 days: 10% occupancy = **−30%**; 16–30 days: 10–20% = **−20%**; 31–60 days: 10% = **−15%**); booking recency factor on (default: −5% to −15% after 15–45 days without bookings, next 30 days); last-minute on at 0% (no discount); far-out +30% after 150 days; **min stay weekday 3 / weekend 4** (≤ 90 days), 4/5 (≤ 150), 6/7 (≤ 365).
- **The two listings are NOT identical on every date** (correction to the pull notes): 15 nights 18 Dec–1 Jan differ, 19 being ~6% lower (e.g. 18 Dec £242 vs £227, 28 Dec £276 vs £260); identical on the other 45 nights. 13's NYE booking lifts its 16–30-day occupancy band (inference). Smoobu = PriceLabs on all 120 nights (0 mismatches > £2; Smoobu `rates` GET 2 Dec).
- **Smoobu reservation (amounts/channel only):** 13 Eagle Wharf, **Airbnb**, 29 Dec–3 Jan (5n), created 1 Dec 22:15, last modified 22:34:39, type "modification of booking", **total £1,184.16**, commission £183.54 (15.5%). Price details read "Cancellation Host Fee £183.54 / **Cancellation Payout £1,000.62** / Additional Guest Fee £150". **Whether this stay is live or cancelled is NOT CHECKED** (PriceLabs still shows Booked). Room = PriceLabs ADR **£176.83/n = 0.65 × the PriceLabs price on those nights** (281/280/277/265/252 = £271.00); booked after the base went to 295.
- 1–7 Dec blocked on both (Smoobu "Blocked channel", created 1 Dec 18:25).
- **PriceLabs Nearby Listings (3593000):** 1BR P25 £138 / P50 £172 / P75 £211 / P90 £245 (n 186); 2BR £224 / £262 / £302 / £329 (n 44). Surge 28–31 Dec +26.9%; occupancy 28 Dec–1 Jan +22.6% (55.1% on 28 Dec). Market occupancy next 30 / 60: 53% / 37%.

**Our Airbnb card:** [1830618525454456201](https://www.airbnb.co.uk/rooms/1830618525454456201) "Warehouse loft for 6 with exposed brick by Angel": 1 bed, sleeps 6, 0 reviews, at the Eagle Wharf pin (0.00 km). Probably 13 (only one card was ever returned, and none for NYE when 19 is open with min 4); **which listing it is, and whether 19 is live on Airbnb, is NOT CHECKED.**
- 7–10 Dec: **2 guests £556 (£185.33/n), strikethrough £657**; **4 guests £646 (£215.33/n), strikethrough £747**. The £90 difference = £15 × 2 × 3 nights, consistent with £15/guest above 2.
- £556/£657 fits a **20% promotion on the room with ~£150 cleaning** (inference: (657 − 152) × 0.8 + 152 = 556). Room on the card ≈ (£556 − £150) ÷ 3 = **£135.33 = 0.69 × PriceLabs £195.67** (estimate). The pre-promotion room (£169) is itself 0.86 × PriceLabs: **~14% unexplained cut** under the visible promotion (cause NOT CHECKED: Smoobu Airbnb pricing rules?).
- **Not returned on 11–14 Dec, 18–21 Dec, 8–11 Jan, 15–18 Jan at either party size**: all are Fri–Mon 3-night stays and both flats have **min 4 on Friday/Saturday arrivals** (prices.csv). These weekend stays cannot be booked; comps sell them.

**Is base 295 right? What the evidence supports:**
- The kept like-for-like set (1–2 bed, sleeps 4–6) prices mid-January at **£273 (n 12) and £276 (n 11) a night all-in for 4 guests**, £229–£252 for 2 guests; the wider 1–2 bed median is £235 (n 90–92) for 4 guests, 1-bed only £212–£220. December runs £291–£370 (kept, 4 guests).
- For our card to sit at the kept 4-guest median on 8–11 Jan, the room on Airbnb would be ≈ **£193** (£273 − £150 ÷ 3 − £30); at the wider median ≈ **£155**. With 0 reviews (`quality_premium` 0), aim at or a little below the median: **room £155–£193**.
- Today: PriceLabs 8–11 Jan £186 (after the Aggressive −15%), card room ≈ **£129** (0.69 layer; estimate). With only the visible 20% promotion it would be ≈ £149; with the −15% occupancy cut also removed (PriceLabs ≈ £186 ÷ 0.85 = £219, estimate) ≈ £175 — inside the supported band.
- **So base 295 is supported, not too high:** it sits between PriceLabs 2BR P50 £262 and P75 £302, which fits a 1-bed that sells to 4–6 guests against 2-beds. It is above the 1BR P90 (£245), so it should not go higher while the flat has 0 reviews. **The evidence points at the layers under the base, not the base:** (1) the Aggressive occupancy profile cuts −15% to −30% on a listing with no history; (2) the Airbnb card is 0.69 × PriceLabs, of which only the 20% promotion is visible; (3) min 4 on weekends blocks Fri–Mon stays.
- **NYE (29 Dec–3 Jan, sold on 13):** £236.83 a night all-in vs 4-guest kept £488 (n 1) and wider £397 (n 19, P25 £336): **P5 / −40%**. Estimate left on the table: **£496 (at wider P25) to £801 (at the median)** over 5 nights. 19 is still open for the same nights at PriceLabs £258 (min 4); comps today: wider 4-guest £397, 1-bed-only £397 (n 7).
- Estimated cards on the unreturned stays (19 PriceLabs × 0.692 + £150 ÷ n, + £30/n for 4 guests; **estimates**): 8–11 Jan £179 (2 guests, P16 / −21% wider) and £209 (4 guests, P33 / −11%); 15–18 Jan £180 / £210 (P24 / −18%; P32 / −11%); 11–14 Dec £222 (4 guests, P7 / −35%); 18–21 Dec £232 (P11 / −28%).
- **Positioning:** `quality_premium` 0 (no rating); `recommend(0.19, 0.53, 0.04–0.25, 0)` → **fix-listing, 0%**: behind the market while already at P0–P25 is a new-listing/visibility problem (1 day live, 0 reviews), not price. Supported: **at the kept median less a new-listing allowance (judgement ≈ −10%)**, vs −26% to −51% today.
- **Same-pin peers** (under 10 reviews, reference only): 1737611669891687343 (1 bed, sleeps 5, 5.0 (7)) £231 on 8–11 / 15–18 Jan; 1749995046222715731 (1 bed, sleeps 6, 5.0 (6)) £250 on 7–10 Dec, £216 in January; 1794531780314498444 (1 bed, sleeps 5, 1 review) £193 on 8–11 Jan. Our 7–10 Dec card (£185 / £215) is under the one same-date peer (£250).
- **Differentiators:** ours = canal-side Wharf Road, sleeps 6 on 2 sofa beds, 0 reviews; floor, lift, view and parking NOT CHECKED. Comps: 1250512672064107419 lift + view (46 reviews, Superhost); 27434288 penthouse (185 reviews); 1173817458872246465 on the canal; 1460307647966165190 parking, sleeps 6; 1315190565407426549 loft with views; 1257933263893456479 balcony and view.

## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 2 Dec (1 Dec) | List all-in ×1.15 (×1.10) | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room kept / wider |
|---|---|---|---|---|---|---|
| **8 Dec** (1n, min 1; +50% DSO) | **£260** (£275); PriceLabs £270 | £448.00 (£435.00) | £253 (1) | P100 / +77% | £310 (19); **P89 / +44%** | £90 / £140 |
| **14–19 Dec, darts** (5n; 14–16 Dec −7%, 17–18 Dec −3%) | **£206.40** (£217.40) | £267.16 (£256.84) | **£357 (7)** | **P14 / −25%** | £340 (43); P28 / −21% | **£284 / £270** |
| 23–26 Dec (3n; 24–25 Dec −2%) | £270.00 (£261.00) | £360.17 (£346.67) | £379 (6) | P50 / −5% | £349 (38); P55 / +3% | £287 / £260 |
| 3–6 Jan | £154.33 | £227.15 | £304 (7) | **P14 / −25%** | £285 (51); P27 / −20% | £221 / £205 |
| 5–7 Jan | £158.00 | £256.20 | £302 (8) | P25 / −15% | £285 (43); P33 / −10% | £198 / £183 |
| 8–10 Jan | £174.50 | £275.17 | £293 (8) | P25 / −6% | £294 (44); P30 / −6% | £190 / £190 |
| 15–17 Jan | £182.50 | £284.38 | £296 (7) | P43 / −4% | £295 (40); P38 / −4% | £193 / £192 |
| 19–21 Jan | £157.50 | £255.62 | £272 (7) | P29 / −6% | £275 (47); P38 / −7% | £171 / £174 |
| 26–28 Jan | £154.50 | £252.17 | £290 (8) | P25 / −13% | £269 (53); P42 / −6% | £187 / £169 |

- **Darts (14–19 Dec):** 8th day below P30. Reyhan took 14–16 Dec from −5% to **−7%** and added −3% on 17–18 Dec overnight; Corentin asked on 24 Oct to leave the darts override as it was, so **confirm or revert**. Supported: +5–10% (≈ £217–£227 room); median level £270–£284.
- **8 Dec:** still +44% over the wider median (P89). **Supported: remove the +50%** (night is 6 days out).
- **January:** list P14–P43 kept / P27–P42 wider. **Supported: remove the −8%** (median-level £171–£221 vs ours £154–£183).
- **23–26 Dec** at the median: hold (Smoobu is stale above PriceLabs here: 281/260/269 vs 267/248/254).
- `recommend`: Smoobu 19/30 = 63% vs 50% → raise +10% below P75; PriceLabs 60% vs 50% → raise +5% below P50. `quality_premium` 0.
- PriceLabs 2BR: P25 £234, P50 £295, P75 £328, P90 £375 (n 172). Surge 26–31 Dec +42.9%.

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Smoobu room 2 Dec (1 Dec); min | Our Airbnb card all-in/night (1 Dec) | Kept median (n) | Pct / vs | Wider (n) | +11.2% supported Smoobu room; median-level |
|---|---|---|---|---|---|---|
| **7–9 Dec** (−8% DSO, was −5%) | 375/373 = **£374.00** (£356.00); min 2 | **£386.50** (£370.00) | £519 (3) | **P0 / −26%** | £486 (8): P12 / −20% | **£573–£621**; £503–£545 |
| **13–15 Dec** (−5% DSO, was −2%) | 405/392 = **£398.50** (£383.50); min 2 | **£402.50** (£391.00) | £469 (5) | **P20 / −14%** | £469 (10): P20 / −14% | **£554**; £485 |
| 4–7 Jan (−10% DSO) | 366/353/348 = £355.67 (£356.33); min 3 | £387.67 (£386.00) | £381 (4) | P75 / +2% | £383 (11): P64 / +1% | **£395–£398** (≈ removing the −10%); £348–£351 |
| **13–17 Feb, Valentine's** (−8% DSO) | user_price 430/401/402/404 = **£409.25** (£404.00); uncustomized 504/440/437/445 = £456.50; min 4 | **£409.00** (£408.25) | £503 (4) | **P25 / −19%** | £485 (7): P29 / −16% | **£557–£580**; £496–£516 |

- Card factor (card room ÷ Smoobu): 0.773 (7–9 Dec), 0.765 (13–15 Dec), 0.907 (Jan), 0.880 (Feb).
- **Reyhan's 1 Dec evening cuts (7–8 Dec −8%, 13–14 Dec −5%) deepen the two stays furthest below the market**, against "cut PriceLabs discounts": **confirm or revert**. Jan −10% and Feb −8%: supported removal (Jan) / confirm or revert (Feb).
- `quality_premium(4.78, 4.50)` = +0.112; `recommend(0.767, 0.51, 0.00–0.25, 0.112)` → **raise +21.2%**; 4–7 Jan (P75) → raise +5%.
- Differentiators: 912053248917940403 (4.97, Superhost, lift, park view; £755 on 4–7 Jan) and 1639043256346803626 (4.91, Superhost, terrace, parking) are the quality peers; the cheap end is rated 3.93–4.24. Our parking/terrace NOT CHECKED.
- PriceLabs 4BR: P25 £452, P50 £564, P75 £692, P90 £1,207 (n 96). Surge 26–31 Dec +31.3%.

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)
- 6–8 Dec: Smoobu 278/257 (£267.50), card **£289.50**; kept £306 (n 2) P0 / −5%; wider £438 (n 29) P24 / −34%; trimmed < £1,000 £337 (n 25) P28 / −14%.
- 12–13 Dec: Smoobu £500 (+75% DSO, min 1), card **£532**; kept n 0; wider £1,290 (n 8; five ≥ £1,194); trimmed £700 (n 3) P0 / −24%.
- 8–10, 9–10 Dec booked; 15–17 Dec and 1–3 Jan blocked (policy, excluded).
- `quality_premium(4.38, 4.65)` = −0.108 → −11% vs median. PriceLabs 2BR: P25 £322, P50 £417, P75 £533, P90 £667 (n 214).

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)
- Reyhan −2% overnight on 11–12, 13–15, 16–18 Dec and 4 Jan–28 Feb (min stays 2–3 kept).
- **29–30 Dec (1n orphan):** PriceLabs **£1,379** (+150% DSO), card **£1,143**; no 3BR within 1.0 km bookable (n 0, **3rd day**). Nearest-date: 1–3 Jan wider £600 (n 3). PriceLabs 3BR P90 £633 (not same-date). **+150% not supported**; a card at £600 needs PriceLabs ≈ £625 (estimate: (£600 − £150) ÷ 0.72).
- **5–10 Jan:** PriceLabs 298/297/300/320/319 = £306.80; card **£251.00**; kept £339 (n 1) P0 / −26%; wider £333 (n 14) P14 / −25%. **4–7 Jan:** card £265.33; kept £364 (3) P0 / −27%; wider £333 (17) P29 / −20%.
- Dec: 10–13 card £305.33 (P0 / −35% kept), 11–14 £306.00 (P0 / −34%), 13–15 £303.00 (wider £299, P75 / +1%), 16–20 £359.75 (wider £568, P0 / −37%), 17–20 £403.33 (wider £518, P0 / −22%).
- Card room = **0.720 × PriceLabs** (5–10 Jan). Without the layer the cards would be ≈ £337 (5–10 Jan, +1% vs wider) and ≈ £485 (16–20 Dec, −15%) (estimate: PriceLabs + £150 ÷ n).
- `quality_premium` 0 (0 reviews); `recommend` → raise +5% (sellable count 45% vs 47%) to +10% (PriceLabs 63% vs 47%). Lever is the Airbnb layer, not a PriceLabs rise; **Reyhan's −2% cuts move away from the median.**
- PriceLabs 3BR: P25 £307, P50 £378, P75 £477, P90 £633 (n 145). Surge 26–31 Dec +28.3%.

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- £565 on every open night to 31 Jan (31 Dec 618 → 565). No edit overnight. Booked 0% next 7/30/60 vs market 63% / 46% / 30%.
- Vs kept: 7–9 Dec +87% (7), 8–10 Dec +87% (5), 14–16 Dec +104% (6), 17–19 Dec +108% (6), 1–3 Jan +76% (4). Vs wider: +65% to +126%.
- PriceLabs 1BR: P25 £151, P50 £195, P75 £236, P90 £273 (n 171).

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)
- Kept medians: 7–9 Dec £228 (1), 8–10 Dec £202 (2), 14–16 Dec £185 (3), 17–19 Dec £224 (3), 1–3 Jan £238 (3). 975294297333089697 not returned for 20 days (page HTTP 200, kept).

## P08 Islington: handback — moot (policy). Not searched.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-02 07:23:27–07:39:10Z; nightly = total ÷ nights, after offers, cleaning included, taxes excluded; rating (reviews), sleeps and bedrooms from each listing page (2 Dec 07:27–07:39Z); (±%) = change vs 1 Dec for the same stay; "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-02/comps.csv`.

**EW comps, search parameter adults=2**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 2 Dec | Mon 7 Dec–Thu 10 Dec (3n) | Fri 11 Dec–Mon 14 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £430 | £437 | £421 | £454 | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | £252 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | n/a | n/a | n/a | n/a | £189 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | £202 | £203 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | n/a | £200 | £207 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.57 (70) | £232 | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | £207 | n/a | n/a | n/a | £190 | £197 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | £337 | n/a | n/a | £268 | £283 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.65 (31) | £350 | n/a | n/a | n/a | n/a | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | £259 | £266 | n/a | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | £375 | n/a | n/a | £315 | n/a | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | n/a | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | £250 | n/a | n/a | n/a | £216 | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (1) | n/a | n/a | n/a | n/a | £193 | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £291 (4) | £356 (4) | £344 (2) | £454 (1) | £252 (7) | £229 (8) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £294 (24) | £344 (28) | £285 (26) | £398 (18) | £226 (67) | £219 (58) | |
| Wider 1-bed only (n) | | | | | £400 (7) | £336 (4) | £235 (9) | £397 (7) | £211 (27) | £207 (23) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £196 / £196 (Open / Open, min 3) | £205 / £205 (Open / Open, min 3/4) | £233 / £219 (Open / Open, min 3/4) | £271 / £258 (Booked / Open, min 4) | £186 / £186 (Open / Open, min 3/4) | £188 / £188 (Open / Open, min 3/4) | |
| **Our Airbnb card 1830618525454456201, all-in/night** | | | | | **£185** (was £657) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | sold £236.83 (13) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Our pct / vs kept · vs wider** | | | | | P0 / -36% · P4 / -37% | n/a (card not returned) | n/a (card not returned) | sold: P0 / -48% · P17 / -41% | n/a (card not returned) | n/a (card not returned) | |

**EW comps, search parameter adults=4**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 2 Dec | Mon 7 Dec–Thu 10 Dec (3n) | Fri 11 Dec–Mon 14 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £464 | n/a | £455 | £488 | £363 | £334 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | £302 | £302 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | n/a | n/a | n/a | £189 | £189 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | £202 | £203 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | £251 | n/a | £236 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.57 (70) | £232 | n/a | n/a | n/a | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | £207 | n/a | n/a | n/a | £190 | £197 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | £276 | £276 | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | £357 | £459 | n/a | £288 | £303 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.65 (31) | £350 | £350 | £370 | n/a | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | £259 | £266 | n/a | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | £435 | n/a | n/a | £375 | £375 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | n/a | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | £250 | n/a | n/a | n/a | n/a | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (1) | n/a | n/a | n/a | n/a | £193 | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £291 (4) | £353 (4) | £370 (5) | £488 (1) | £273 (12) | £276 (11) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £245 (22) | £342 (27) | £320 (28) | £397 (19) | £235 (90) | £235 (92) | |
| Wider 1-bed only (n) | | | | | £290 (9) | £333 (4) | £266 (9) | £397 (7) | £220 (26) | £212 (24) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £196 / £196 (Open / Open, min 3) | £205 / £205 (Open / Open, min 3/4) | £233 / £219 (Open / Open, min 3/4) | £271 / £258 (Booked / Open, min 4) | £186 / £186 (Open / Open, min 3/4) | £188 / £188 (Open / Open, min 3/4) | |
| **Our Airbnb card 1830618525454456201, all-in/night** | | | | | **£215** (was £747) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | sold £236.83 (13) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Our pct / vs kept · vs wider** | | | | | P25 / -26% · P23 / -12% | n/a (card not returned) | n/a (card not returned) | sold: P0 / -51% · P5 / -40% | n/a (card not returned) | n/a (card not returned) | |

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 2 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Tue 8 Dec–Wed 9 Dec (1n) | Tue 8 Dec–Thu 10 Dec (2n) | Mon 14 Dec–Sat 19 Dec (5n) | Wed 23 Dec–Sat 26 Dec (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | n/a | n/a | £440 | £442 | £555 | £498 | £273 | £298 | £296 | £296 | n/a (was £296) | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (182) | n/a | n/a | n/a | £289 | n/a (was £348) | £412 | £288 | £262 | £263 | n/a (was £272) | £262 (-2%) | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | n/a | n/a | £360 | £407 | £520 | £518 | £304 | £306 | £284 | £284 | n/a | £284 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (70) | n/a | n/a | £438 | £400 | £417 | £512 | £417 | £438 | £438 | £438 | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a | n/a | £372 (-18%) | £336 (-18%) | n/a | £658 | n/a (was £247) | n/a (was £272) | £272 | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a | n/a | £316 (-7%) | £357 | n/a (was £505) | £616 | £415 (-1%) | £358 | £358 | £358 | £358 | £358 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | n/a | n/a | £362 | n/a (was £325) | £342 | n/a | £342 | £362 | £362 | £362 | £362 | n/a (was £362) | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (66) | n/a | £253 | £241 | £262 | £307 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.72 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £234 | £190 | £190 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (74) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £135 | n/a | n/a | n/a | n/a (was £160) | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.56 (41) | n/a | n/a | £228 | n/a | £339 | n/a | £212 | £217 | n/a | n/a | £195 | £195 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | – (0) | £253 (1) | £362 (8) | £357 (7) | £379 (6) | £515 (6) | £304 (7) | £302 (8) | £293 (8) | £296 (7) | £272 (7) | £290 (8) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £253 (1) | £310 (19) | £334 (37) | £340 (43) | £349 (38) | £498 (25) | £285 (51) | £285 (43) | £294 (44) | £295 (40) | £275 (47) | £269 (53) | |
| **Ours, room/night (status, min)** | | | | £280 Booked, min 2 | £260 Open, min 1 | £236 Booked/Open, min 1/3 | £206 Open, min 2/3 | £270 Open, min 2/3 | £316 Booked, min 3/4 | £154 Open, min 3 | £158 Open, min 3 | £174 Open, min 3 | £182 Open, min 3 | £158 Open, min 3 | £154 Open, min 3 | |
| **Ours, comparable basis** | | | | £397 | £448 | £346 | £267 | £360 | £438 | £227 | £256 | £275 | £284 | £256 | £252 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P100 / +77% | excluded (not open) | P14 / -25% | P50 / -5% | excluded (not open) | P14 / -25% | P25 / -15% | P25 / -6% | P43 / -4% | P29 / -6% | P25 / -13% | |
| Our pct / vs wider median | | | | excluded (not open) | P89 / +44% | excluded (not open) | P28 / -21% | P55 / +3% | excluded (not open) | P27 / -20% | P33 / -10% | P30 / -6% | P38 / -4% | P38 / -7% | P42 / -6% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 2 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | n/a | £453 | £453 | £469 | n/a | £379 | n/a (was £392) | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | n/a | £564 (-9%) | £509 (-18%) | £509 (-18%) | n/a | £325 | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.97 (30) | n/a | n/a | n/a | n/a | n/a | £755 (+6%) | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | n/a | n/a | n/a | £424 (-2%) | n/a | £383 | £402 (-1%) | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (33) | n/a | n/a | n/a | £384 | n/a | n/a | £805 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | n/a | £519 (-3%) | n/a | £577 (-5%) | n/a | n/a (was £481) | £540 | added 18 Nov |
| **Kept median (n)** | | | | – (0) | £519 (3) | £481 (2) | £469 (5) | – (0) | £381 (4) | £503 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £1,048 (1) | £486 (8) | £481 (6) | £469 (10) | £582 (4) | £383 (11) | £485 (7) | |
| **Ours, room/night (status, min)** | | | | £532 Booked, min 4 | £374 Open, min 2 | £438 Booked/Open, min 2/3 | £398 Open, min 2 | £638 Booked, min 4 | £356 Open, min 3 | £409 Open, min 4 | |
| **Ours, comparable basis** | | | | £504 | £386 obs | £433 | £402 obs | £672 | £388 obs | £409 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P0 / -26% | excluded (not open) | P20 / -14% | excluded (not open) | P75 / +2% | P25 / -19% | |
| Our pct / vs wider median | | | | excluded (not open) | P12 / -20% | excluded (not open) | P20 / -14% | excluded (not open) | P64 / +1% | P29 / -16% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 2 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Sun 6 Dec–Tue 8 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Wed 9 Dec–Thu 10 Dec (1n) | Sat 12 Dec–Sun 13 Dec (1n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.67 (15) | n/a | n/a (was £374) | £374 (-1%) | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | n/a | £296 | n/a | n/a | n/a | n/a (was £340) | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | n/a | £315 | £315 | n/a | n/a | £315 | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | n/a | n/a | n/a | £1,133 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | n/a | n/a | £481 (-2%) | £557 | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.63 (27) | n/a | n/a (was £268) | n/a (was £276) | n/a | n/a | n/a | £424 | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a | n/a | £510 | n/a | n/a | n/a | n/a | Guest favourite |
| [1452940332365117153](https://www.airbnb.co.uk/rooms/1452940332365117153) | 0.43 | 5 | 4.04 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| **Kept median (n)** | | | | – (0) | £306 (2) | £427 (4) | £557 (1) | – (0) | £315 (1) | £778 (2) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £1,540 (7) | £438 (29) | £375 (55) | £470 (25) | £1,290 (8) | £353 (68) | £599 (31) | |
| **Ours, room/night (status, min)** | | | | £379 Booked, min 3 | £268 Open, min 2 | £327 Booked, min 3 | £331 Booked, min 3 | £500 Open, min 1 | £308 Blocked, min 3 | £472 Blocked, min 4 | |
| **Ours, comparable basis** | | | | £379 | £290 obs | £336 | £404 | £532 obs | £321 | £489 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P0 / -5% | excluded (not open) | excluded (not open) | n = 0 | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | P24 / -34% | excluded (not open) | excluded (not open) | P0 / -59% | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 2 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Thu 10 Dec–Sun 13 Dec (3n) | Fri 11 Dec–Mon 14 Dec (3n) | Sun 13 Dec–Tue 15 Dec (2n) | Wed 16 Dec–Sun 20 Dec (4n) | Thu 17 Dec–Sun 20 Dec (3n) | Tue 29 Dec–Wed 30 Dec (1n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Sun 10 Jan (5n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.89 (44) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £435 | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | n/a | £342 | £362 | £370 | n/a (was £362) | n/a | n/a | n/a | n/a | n/a (was £320) | n/a (was £296) | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (380) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.81 (26) | n/a | n/a | £572 (+1%) | £555 (+1%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a | £344 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £364 | £339 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.81 (26) | n/a | £584 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (20) | n/a | £347 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £279 | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £346 (4) | £467 (2) | £462 (2) | – (0) | – (0) | – (0) | – (0) | – (0) | £364 (3) | £339 (1) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | – (0) | £370 (6) | £480 (4) | £473 (4) | £299 (4) | £568 (4) | £518 (3) | – (0) | £600 (3) | £333 (17) | £333 (14) | |
| **Ours, room/night (status, min)** | | | | £410 Blocked, min 3 | £322 Blocked, min 3 | £354 Open, min 3 | £355 Open, min 2/3 | £316 Open, min 2 | £448 Open, min 2/3 | £490 Open, min 2/3 | £1,379 Open, min 1 | £468 Booked, min 3 | £299 Open, min 3 | £307 Open, min 3/4 | |
| **Ours, comparable basis** | | | | £410 | £322 | £305 obs | £306 obs | £303 obs | £360 obs | £403 obs | £1,143 obs | £468 | £265 obs | £251 obs | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else PriceLabs room, cleaning not added |
| **Our pct / vs kept median** | | | | excluded (not open) | excluded (not open) | P0 / -35% | P0 / -34% | n = 0 | n = 0 | n = 0 | n = 0 | excluded (not open) | P0 / -27% | P0 / -26% | |
| Our pct / vs wider median | | | | excluded (not open) | excluded (not open) | P0 / -36% | P0 / -35% | P75 / +1% | P0 / -37% | P0 / -22% | n = 0 | excluded (not open) | P29 / -20% | P14 / -25% | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 2 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a | n/a | n/a | £252 | £252 | n/a | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | n/a | £352 | n/a (was £352) | £352 | £352 | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (19) | n/a | £246 | £246 | £246 | £253 | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.77 (47) | n/a | £302 | £302 | £302 | £302 | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | n/a | £302 | £302 | £302 | n/a | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | n/a | n/a | n/a | n/a (was £290) | £290 | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | £368 | £368 | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | n/a | n/a | n/a | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | n/a | £218 | n/a | n/a | n/a | £237 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (20) | n/a | n/a | n/a | n/a | n/a | £350 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (16) | n/a | £264 | £264 (+9%) | £241 | £241 | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.79 (14) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | – (0) | £302 (7) | £302 (5) | £278 (6) | £271 (6) | £321 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £342 (3) | £302 (19) | £300 (18) | £250 (30) | £285 (25) | £308 (13) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 3/4 | £565 Open, min 4 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | £565 | £565 | Smoobu room |
| **Our pct / vs kept median** | | | | n = 0 | P100 / +87% | P100 / +87% | P100 / +104% | P100 / +108% | P100 / +76% | |
| Our pct / vs wider median | | | | P100 / +65% | P100 / +87% | P100 / +89% | P100 / +126% | P100 / +98% | P100 / +83% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 2 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a | n/a | £174 | £150 | £176 | £206 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | n/a | n/a | £196 | £224 (-4%) | £275 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (91) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.69 (65) | n/a | n/a | n/a | £185 (+6%) | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (171) | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.76 (29) | n/a | £228 | £228 | n/a | £230 (+1%) | £238 | none listed |
| **Kept median (n)** | | | | – (0) | £228 (1) | £202 (2) | £185 (3) | £224 (3) | £238 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | – (0) | £228 (5) | £200 (5) | £164 (6) | £191 (7) | £246 (10) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list price (Smoobu × 1.15 per policy, × 1.10 shown) + £149 ÷ n.
- **EW NYE booking status:** Smoobu price details say "Cancellation Host Fee / Cancellation Payout" on a "modification of booking" record; whether the 29 Dec–3 Jan stay is live or cancelled is NOT CHECKED (PriceLabs shows Booked).
- **EW Airbnb mapping:** card 1830618525454456201 is assumed to be ours (pin, sleeps 6, 1 bed, 0 reviews); which of 13/19 it is, and whether 19 is live on Airbnb, is NOT CHECKED. Booking.com listings for EW: NOT CHECKED.
- **EW cleaning fee (~£150) and the 20% promotion are inferred** from the strikethrough; the extra ~14% Airbnb cut is unexplained (Smoobu Airbnb pricing rules for the new listings NOT CHECKED). The estimated cards on unreturned stays and the NYE "left on the table" (£496–£801) are estimates.
- **EW comp set is new today** (no trend yet); kept n is 1–5 on December stays and NYE (n 1). Two EW searches hit the 15-page cap (8–11, 15–18 Jan). Wider EW sets are not filtered to ≥10 reviews or to sleeps 4–6 (the adults=4 search filters capacity ≥4).
- **Comp calendars NOT CHECKED** for 14 kept ids not returned today (P06 5, P14 1, P17 3, SEG 5); all pages HTTP 200, none replaced.
- **Thin samples:** P11 8 Dec kept n 1; P05 7–9 Dec n 3; SEG kept n 0–3; P06 kept n 0–2; P17 n 0–3.
- **SEG 29 Dec:** no same-night comp for the 3rd day; judged against 1–3 Jan (n 3) and the PriceLabs band.
- **P05/P06 card factors** for non-observed stays are inferred; P05 4–7 Jan uncustomized (≈ ÷ 0.9) is an estimate.
- **Stale Smoobu** on P11/P05 (no overnight push): our comparison uses Smoobu (what OTAs receive); the Airbnb cards for P05 confirm the Smoobu level.
- Whether Airbnb comp prices include VAT: NOT CHECKED. PriceLabs percentiles are Nearby Listings summary-table room prices for an unspecified window (not same dates), called 2 Dec.
- `market.csv` belongs to the market agent; nothing written to it. P17 not in systems; P08 handback not searched.
