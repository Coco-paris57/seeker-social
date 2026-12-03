# Competitor positioning: CENTRAL/NORTH (D = 2026-12-03)

**Method**
- **Policy read first** (`data/policy.json`). Not raised again: P06 intentional blocks (numbers only), P14 special setup (numbers only), Booking.com Visibility Booster, promotion stacking, 15%/20% stay discounts, Booking.com +15% markup and derived rate plans, P08 handback (moot, not searched).
- **Comp ids unchanged for every unit; none replaced** (P05 6, P06 12, P11 12, P14 12, P17 7, SEG 11, **EW 12 + 3 same-pin peers = the set built 2 Dec, same ids**). All 88 kept/peer/own listing pages **HTTP 200** (07:22:59–07:25:33Z), so none is inactive.
  - New reviews overnight: 1315177393080154583 4.63 (27) → 4.64 (28); 1018722159796386217 (89 → 90); 1263490105174331990 (66 → 67); 1568808216094734994 4.56 (41) → 4.58 (43); 1537937424523813717 4.69 (65) → 4.70 (66); 1257933263893456479 4.65 (31) → 4.63 (32); peer 1608898511666015849 (5 → 6).
  - Ours unchanged: **P05 4.78 (40)**, **P06 4.38 (13)**, **SEG 0 reviews**, **EW 13 0 reviews**, **EW 19 0 reviews (new id found today)**.
  - Not returned on any stay today (pages live, calendars NOT CHECKED, kept): P06 1399094207699964827, 1420126228540342938, 917140285217729256, 1452940332365117153, 1018722159796386217; P14 1435253477626754812, 1595613237427991150; P17 1182369331195783741, 1242000869201075198, 975294297333089697 (**21st day**); SEG 6620546, 1548502477554034012, 52560423, 1269544547244432855, 1064528274936916938, 40810873.
- **Searches:** 66 public Airbnb map searches on airbnb.co.uk, **checked 2026-12-03 07:21:56–07:38:25Z**; 0 parse failures, no bot challenges. Same boxes/filters/search parameters as 2 Dec (P05 adults 7, P06/P11 5, SEG 6, P14/P17 3; EW box 51.5246–51.5446 N, −0.1066 to −0.0746 E, min 1 bedroom, **adults 2 and adults 4**). Six searches hit the 15-page cap (EW 8–11 / 15–18 Jan at both party sizes, P06 15–17 Dec, P14 14–16 Dec): wider samples truncated there.
- **Stays:** defaults Fri 4–Sun 6 Dec, Tue 8–Thu 10 Dec, D+30 Fri 1–Sun 3 Jan; P05 7–9, 13–15 Dec, 4–7 Jan, 13–17 Feb; P11 8–9 Dec, darts 14–19 Dec, 23–26 Dec, Jan 3–6/5–7/8–10/15–17/19–21/26–28; P06 6–8, 9–10, 12–13, 15–17 Dec; SEG 10–13, 11–14, 13–15, 16–20, 17–20, 29–30 Dec, **NEW 29 Dec–2 Jan, 29 Dec–3 Jan, 30 Dec–3 Jan** (NYE run reopened), 4–7 and 5–10 Jan; P14/P17 7–9, 14–16, 17–19 Dec; **EW NEW 7–13 Dec (19's sold stay)**, 7–10, 11–14, 18–21 Dec, 29 Dec–3 Jan, 8–11, 15–18 Jan.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, cleaning included, taxes excluded. Ours = own Airbnb card where returned (P05, P06, SEG, EW 13, EW 19); sold stays = Smoobu total ÷ nights; P11 = list all-in Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED, WAF; not attempted); P14 = Smoobu room. Prices from `data/snapshots/2026-12-03/prices.csv`; P05 13–17 Feb from PriceLabs `get_listing_prices` (refreshed 3 Dec 07:17:44Z).
- **PriceLabs (read-only, 5 calls, strictly one per message, all 200):** `get_user_logs` (listing, 2–3 Dec), `get_listing_prices` (P05 12–17 Feb), `get_customizations` (3593001), `get_listing_date_overrides` (P11; SEG). No write tool, no sync. PriceLabs Nearby Listings percentiles are from the 2 Dec calls (not re-called). **Smoobu: one GET of reservations** (amounts/channel/dates only for 3593000/3593001/3588993; no guest fields read into any file).
- **Rows written:** `data/snapshots/2026-12-03/comps.csv` already existed (copied forward by another agent). Under `flock .comps.csv.lock` I appended **1,606 rows** (49,532 → 51,138 data rows, all 11 fields): existing units 1,003 (145 kept, 812 wider, 46 `:ours`), **EW 603** (63 kept, 10 peer, 492 wider, 38 `EW:ours` incl. both sold stays and both Airbnb cards). No guest data, no booking references; `adults=` is the search parameter only.

## Overnight: edits, bookings and price moves (get_user_logs listing 2–3 Dec; Smoobu GET; prices.csv 2 Dec vs 3 Dec)
- **P05 (3166592), Reyhan 2 Dec 19:06–19:07Z:** 7–8 Dec **−8% → +5%** (min 2); 13–14 Dec **−5% → +5%** (min 2); **4–31 Jan −2%** (min 3; was −10% on 4–7 Jan); **1–28 Feb −2%** (min 4; Valentine's was −8%). Effect in Smoobu: 7–8 Dec 375/373 → **427/423** (+14%), 13–14 Dec 405/392 → **453/441** (+12%), January +9% (e.g. 4 Jan 366 → 399), 13–16 Feb user_price £409.25 → **£438.25** avg (get_listing_prices 3 Dec, refreshed 07:17:44Z). **This reverses Reyhan's 1 Dec cuts and is in the direction the comp evidence supported yesterday** (+21% supported) — the "up ~13% overnight" in the pull notes is this edit, not the engine.
- **P11 (3064196, copied to the Vrbo child):** 12:52Z 2–3 Dec −10% (min 2) and **17–18 Dec −3% → −5%** (min 2); 20:42Z **3 Dec +20%** (min 1). Darts 9–16 Dec −7%, 8 Dec +50% and Jan–Feb −8% not touched (no log). Smoobu 17–18 Dec 202/289 → 195/280.
- **P06 (3288517):** 6–7 Dec **+5%** (min 2) — numbers only (policy): Smoobu 278/257 → 293/268.
- **SEG (3588993):** 18:19Z **29–31 Dec +5% (min 4)**, replacing the 29 Dec +150% (PriceLabs 29 Dec £1,379 → **£690**); 18:27Z 10–13 Dec, 14–16 Dec and 17–18 Dec overrides re-saved with no price (min 3/2/3: the −2% removed, inference from the log having no price field), 19 Dec +2% (min 2). January PriceLabs fell 5–8% with no edit (e.g. 5 Jan 298 → 280; engine).
- **SEG Booking.com NYE stay CANCELLED:** Smoobu record 30 Dec–4 Jan, Booking.com, £2,388.40 (cleaning £150, VAT £373.07, commission £358.26), **type "cancellation", modified 2 Dec 19:19**. PriceLabs now shows 30 Dec–3 Jan **open** (670/670/556/430/303, min 4/3); 29 Dec–3 Jan is a 5-night open run. Also the 15–16 Dec "Blocked channel" record is cancelled (15 Dec now open). The pull note "Scott Ellis 3 reservations, unchanged" is therefore out of date.
- **Eagle Wharf: no edit** (no log on 3593000/3593001; `get_customizations` 3593001: occupancy profile still **Aggressive**, booking recency on, far-out +30% after 150 days, min weekday 3 / weekend 4). **None of yesterday's a-eaglewharf-0212 set-up was applied**; both bases still 295.
- Other lanes (reported only): P13 base 250 → 270 at 19:05Z plus DSOs; P12, P04, P20 DSOs.


## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept, open/sold stays | Rating ours vs kept median; review gap | Booked vs market, next 30 / 60 | Supported positioning |
|---|---|---|---|---|---|
| **EW 19 sold 7–13 Dec** | 12 (2 on these dates) + wider 15 | **Sold £173.32/n all-in: P0 / −51% (2-adult search), P0 / −53% (4-adult search) vs kept; P0 / −53% / −54% vs wider; below the cheapest comp (£213 / £230)** | 0 reviews vs 4.82 (34.5); −34.5 | 19: 37% vs 53% (PriceLabs) | Room was **exactly 0.720 × PriceLabs at booking** (not 0.573). `quality_premium` 0; `recommend` → fix-listing 0% (behind market at P0–P50). Evidence supports **cards at the median less ≈10% new-listing allowance (≈ +20% to +45% on December cards, +8% to +20% January)**, via the layers (hidden 0.9 Airbnb layer, Aggressive profile) and **weekend min 4 → 3**, not base 295. |
| **EW 13 / 19 open** | 12 (1–11) | 13 card 7–10 Dec £186 P0 / −32% (2-adult search), £216 P50 / −20% (4-adult search); 19 card NYE £217 P0 / −51% (2-adult search), £247 P0 / −48% (4-adult search; wider P6 / −38% to −45%); 18–21 Dec and January Fri–Mon **no card (min 4)**, estimates P10–P34 / −8% to −24% vs wider | 0 reviews (both) | 13: 27%, 19: 37% vs 53% | As above. **NEW: 19 is live on Airbnb as 1831296715867275872.** |
| **P05 4BR** | 6 (0–4) | **7–9 Dec P0 / −18%** (wider P20 / −18%)<br>13–15 Dec **P50 / −1%** (wider P44 / −6%)<br>**Valentine's 13–17 Feb P25 / −12%** (wider P33 / −8%)<br>4–7 Jan P75 / +9% (wider P64 / +9%) | **4.78 (40)** vs 4.50 (17); **+23** | **80% (24/30) vs 52%**; 48% (29/60) vs 36% (PriceLabs 77% / 47%) | `quality_premium` **+0.112 → +11% vs median**; `recommend` → **raise +21.2%** below P75. Reyhan's overnight +5% (7–8, 13–14 Dec) and −10% → −2% (Jan) / −8% → −2% (Feb) **are in the supported direction**. Supported Smoobu room: **7–8 Dec ≈ £619** (now £425), **13–14 Dec £520–£553** (now £447), **13–16 Feb £542–£565** (now £438.25), 4–6 Jan ≈ £398 (now £388: hold/+3%). |
| **P11 2BR** | 12 (1–10) | **Darts 14–19 Dec P12 / −24%** (wider P28 / −20%)<br>**8 Dec P100 / +44% vs wider** (n 20; kept n 1 at £173)<br>23–26 Dec P50 / −4% (wider P61 / +3%)<br>**January P14–P43 / −6% to −21%** (wider P26–P42 / −4% to −12%) | Booking.com only: no comparable rating | **67% (20/30) vs 50%**; 35% (21/60) vs 34% (PriceLabs 63% / 35%) | `quality_premium` 0 → **0% vs median on list all-in**; `recommend` → **raise +10% below P75**. **8 Dec: drop the +50%** (still live). **January: remove the −8%** (still live 2 Jan–28 Feb). **Darts: 9th day below P30**; 17–18 Dec deepened −3% → −5% overnight — confirm or revert. 23–26 Dec hold. |
| **SEG 3BR** (reference) | 11 (0–4) | Own card: 10–13 Dec P0 / −44%; 11–14 Dec P0 / −29%; 16–20 / 17–20 Dec wider P0 / −49% / −41%; **NYE run (reopened): 29 Dec–2 Jan wider P33 / −12%, 29 Dec–3 Jan P0 / −39%, 30 Dec–3 Jan P0 / −37% (n 3–4)**; **4–7 Jan P0 / −21%; 5–10 Jan P0 / −20%** (wider P30 / −16%, P11 / −28%) | **0 reviews** vs 4.89 (33); −33 | 33% (8/24 sellable) vs 48%; PriceLabs 53% / 27% vs 48% / 30% | `quality_premium` 0; `recommend` → fix-listing (sellable count) / raise +5% (PriceLabs). **Booking.com NYE stay £2,388.40 CANCELLED (Smoobu, modified 2 Dec 19:19)**: 29 Dec–3 Jan open at cards £478–£509 = the cheapest comp level. The gap is the ≈0.72 Airbnb layer; the 29 Dec +150% is gone (now +5%, min 4); the 4–31 Jan −2% is still live (revert, as yesterday). |
| **P06 2BR** (numbers only) | 12 (0–3) | 6–8 Dec card £299.50: kept P33 / −5% (n 3); trimmed wider (<£1,000) P23 / −24% (n 26)<br>12–13 Dec card £559: trimmed wider P0 / −20% (n 3) | 4.38 (13) vs 4.655 (28); −15 | 70% (7/10 sellable) vs 51%; PriceLabs 87% / 93% | `quality_premium` **−0.11 → −11% vs median**. Policy: numbers only. |
| P08 2BR | not searched | – | – | handback | Moot (policy). |
| P14 1BR | 12 (0–7) | P100 on every kept stay | not on Airbnb; kept median 4.855 (20.5) | 0% vs 47% / 30% | Numbers only: **£565 = +76% to +114% vs kept median, +65% to +124% vs wider**; PriceLabs 1BR P90 £273 (2 Dec): £565 = 2.07 × P90. |
| P17 1BR | 7 (0–3) | n/a | kept median 4.70 (54) | n/a | Not in PriceLabs/Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P05 7–9 Dec:** card £386.50 → **£426.50** (Reyhan +5%; Smoobu 375/373 → 427/423); kept median £519 (n 3) → £518.50 (n 1: 1610095240357069208 and 1606112160333193293 not returned): −26% → **−18%**.
- **P05 13–15 Dec:** card £402.50 → **£440.00**; kept £469 (5) → £446 (4): −14% → **−1%** (now at the median, still below the +11% quality level).
- **P05 Valentine's:** card £409.00 → £434.50; kept £503 → £491: −19% → **−12%** (11th day at or below P40). **4–7 Jan:** £387.67 → £415.00 vs £381: +2% → +9%.
- **P11 darts:** list £267.16 → **£261.41** (17–18 Dec −5%); kept £357 → £346 (1263490105174331990 −29%): −25% → −24%. **8 Dec:** list £448.00 → £446.85; wider £310 → £311: +44% unchanged; the one kept comp on 8 Dec cut £253 → £173 (−32%).
- **P11 January:** kept medians fell on 3–6 / 5–7 Jan (1159915905276842600 −24% to −34%): 3–6 Jan −25% → −21%; 19–21 Jan −6% → −10%.
- **SEG:** 10–13 Dec card £305.33 → £316.00; 16–20 Dec £359.75 → **£319.50** and 17–20 Dec £403.33 → **£348.33** (PriceLabs 17 Dec 456 → 350; cause NOT CHECKED: no price DSO on 17 Dec now); **5–10 Jan £251.00 → £236.60** (engine −5% to −8% on January); 29 Dec PriceLabs £1,379 → £690.
- **P06 6–8 Dec:** card £289.50 → £299.50 (Reyhan +5%); kept £306 → £315: −5% → −5%.
- **P14:** £565 flat; kept 7–9 Dec £302 (7) → £264 (3), 14–16 Dec £278 → £290, 17–19 Dec £271 → £290.
- **P17:** 14–16 Dec £185 → £176, 17–19 Dec £224 → £222.
- **EW:** 13's 7–10 Dec card £185 → £186 (2-adult search), £215 → £216 (4-adult search); kept 7–10 Dec £291 → £272 (n 4); 4-adult search January kept £273 / £276 → £270 / £270.


## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference positioning only, NOT in id_map)

**EW 19's first booking (Smoobu GET, amounts/channel only):** **Airbnb**, Mon 7 – Sun 13 Dec (6 n), created **2 Dec 15:56** (lead 5 days), record type "modification of booking" modified 16:07:08; **total £1,039.92**, Airbnb host fee £161.19 (15.5%), payout £878.73. PriceLabs ADR £148.32 × 6 = £889.92, so **room £889.92 + cleaning £150 = £1,039.92** (exact).
- **The pull note's 0.573× is a measuring artefact.** It divides by PriceLabs `booked_price` (233/247/249/267/284/274), which PriceLabs recorded **after** the booking lifted 19's own occupancy under the Aggressive profile. Against the prices live on the morning of 2 Dec (prices.csv 2 Dec: 183/197/207/214/226/209 = £1,236), **£889.92 = 0.720 × £1,236 exactly**, the same stack as 13's NYE booking (0.72 × the base-280 level, daily report 2 Dec): hidden 0.9 layer × the visible 20% new-listing offer. **No weekly discount applies (6 nights < 7)** and nothing beyond 0.72 is needed to explain it.
- **19 now prices above 13 on 4–17 Dec** (e.g. 13–17 Dec 19 £217/202/203/212/214 vs 13 £179/166/167/175/176, +21%) and identically from 3 Jan: the booking moved 19 up an occupancy band (PriceLabs occupancy next 30: 19 37%, 13 27%; market 53%).
- **Airbnb listings identified (inference by elimination, strong):** **1830618525454456201 "Warehouse loft for 6 with exposed brick by Angel" = 13** (returned for 7–13 Dec, when 19 is booked; its 7–13 Dec card £1,027 = 0.72 × 13's £1,218 + £150). **NEW: 1831296715867275872 "Bright Warehouse loft for 6 with bath by Angel" = 19** (returned only for 29 Dec–3 Jan, when 13 is booked; card £1,084 = 0.72 × 19's £1,296 + £150; listing page HTTP 200, 1 bed, sleeps 6, 0 reviews, checked 07:24:55Z). Yesterday's "19 not found on Airbnb" is superseded.
- **Card model confirmed on both listings (2-adult search):** card total = 0.72 × PriceLabs room + £150 cleaning; the 4-adult search card adds £15 × 2 × nights (7–13 Dec: £1,207 vs £1,027). Strikethrough = 0.9 × PriceLabs + £150 (13, 7–13 Dec: £1,246.20 vs £1,247 shown).

**19's sold stay vs what comps asked for the same 7–13 Dec (Airbnb, checked 3 Dec 07:21:56Z (2-adult search) and 07:24:23Z (4-adult search); all-in per night, cleaning included, taxes excluded):**

| Search | Sold 19 (£1,039.92 ÷ 6) | 13's live card, same dates | Kept median (n) | Wider 1–2 bed ≤1.0 km: min / P25 / median (n) | 1-bed only median (n) | Sold pct / vs kept · vs wider |
|---|---|---|---|---|---|---|
| adults=2 | **£173.32** | £171.17 (£1,027) | £354 (2) | £213 / £293 / £365 (15) | £400 (5) | **P0 / −51% · P0 / −53%** |
| adults=4 | **£173.32** | £201.17 (£1,207) | £370 (2) | £230 / £311 / £376 (15) | £416 (5) | **P0 / −53% · P0 / −54%** |

- **Sold below every rated 1–2 bed comp within 1 km** that was still bookable for those dates, 19–25% under the cheapest (£213 / £230). Comps seen on 3 Dec are the unsold survivors a day after the booking (cheap ones may have sold), so the gap is an upper bound on the miss; **estimate left on the table: £238–£340 at the cheapest comp, £718–£826 at the wider P25** (6 nights; estimate, assumes the stay would still have sold).
- 13 is still open for the same dates at the same level (card £171 / £201): P0 / −46% to −52%.

**Open stays (13 and 19), card on Airbnb vs comps:**
- **7–10 Dec (13 open, min 3):** 13 card £186 (2-adult search) P0 / −32% kept, P0 / −38% wider; £216 (4-adult search) P50 / −20% kept (n 4), P19 / −28% wider (n 21).
- **18–21 Dec (Fri–Mon; both open, min 4 on Fri/Sat):** **neither card returned** (min 4 blocks a 3-night Fri arrival). Estimated cards (0.72 × PriceLabs + £150 ÷ n): 13 £214 / 19 £211 (2-adult search), +£30 in the 4-adult search (£244 / £241) vs kept £370 (n 3) / £370 (n 5), wider £278 (n 30) / £315 (n 35), 1-bed only £235 / £261 — **estimates: P10–P17 / −22% to −24% vs wider, P0 / −34% to −43% vs kept**, and unbookable as searched.
- **29 Dec–3 Jan (19 open, min 4):** 19 card **£217 (2-adult search) P0 / −51% kept (n 1), P6 / −45% wider (n 17); £247 (4-adult search) P0 / −48%, P6 / −38% (n 18)**; 1-bed only median £355 / £397. 13 sold the same nights at £236.83 (P0–P18 / −40% to −50%).
- **January Fri–Mon (8–11, 15–18 Jan; both open, min 4 Fri/Sat):** no card returned. Estimated cards 8–11 Jan £182 (2-adult search) / £212 (4-adult search); 15–18 Jan £186 / £216 vs 4-adult search kept £270 (n 7) / £270 (n 11), wider £236 (n 99) / £235 (n 91), 1-bed only £209 / £225; 2-adult search wider £210 / £210, 1-bed only £188 / £202. **Estimates: 2-adult search P23–P31 / −13% to −11% vs wider (P0 / −26% to −29% kept); 4-adult search P33–P34 / −10% to −8% vs wider, P27–P29 / −20% to −21% vs kept.**

**Positioning (EW):** `quality_premium` 0 (0 reviews on both cards). `recommend(0.27 / 0.37, 0.53, P0–P50, 0)` → **fix-listing, 0%** (behind the market while already at P0–P50). But the one priced sale is decisive on level: **19 sold at P0, 51–54% under the same-date median, below every comp**, and both bookings were taken at exactly 0.72 × PriceLabs. **Supported: cards at the kept/wider median less a new-listing allowance (judgement ≈ −10%), i.e. about +20% to +45% on December cards and +8% to +20% on January cards**, done through the layers under the base (hidden 0.9 Airbnb layer; Aggressive occupancy profile −15% to −30% within 30 days) and **weekend min 4 → 3** so Fri–Mon stays can be booked at all — not by raising base 295 (above the 1BR P90 £245; 0 reviews). Yesterday's setup (a-eaglewharf-0212) is still the right one and none of it was applied.
- Estimate for 8–11 Jan, 4-adult search: card at kept median −10% = £243 → room on the card £163 (£243 − £50 cleaning/n − £30 extra guests) → PriceLabs needed **£226 with the 0.72 stack, £204 with only the visible 20%** (now £184).


## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 3 Dec (2 Dec) | List all-in ×1.15 | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room kept / wider |
|---|---|---|---|---|---|---|
| **8 Dec** (1n, min 1; +50% DSO live) | **£259** (£260) | £446.85 | £173 (1) | P100 / +158% | £311 (20); **P100 / +44%** | £21 / £141 |
| **14–19 Dec, darts** (9–16 Dec −7%, 17–18 Dec −5%) | **£201.40** (£206.40) | £261.41 | **£346 (8)** | **P12 / −24%** | £325 (43); P28 / −20% | **£275 / £257** |
| 23–26 Dec (23 Dec −2%, 24–25 Dec −2%) | £273.33 (£270.00) | £364.00 | £379 (6) | P50 / −4% | £353 (41); P61 / +3% | £286 / £264 |
| 3–6 Jan | £154.33 | £227.15 | £288 (5) | P20 / −21% | £258 (57); P33 / −12% | £207 / £181 |
| 5–7 Jan | £157.50 | £255.62 | £288 (7) | P14 / −11% | £286 (45); P29 / −10% | £185 / £184 |
| 8–10 Jan | £170.00 | £270.00 | £290 (9) | P22 / −7% | £294 (47); P26 / −8% | £187 / £191 |
| 15–17 Jan | £177.50 | £278.62 | £296 (7) | P43 / −6% | £295 (42); P33 / −6% | £193 / £192 |
| 19–21 Jan | £158.00 | £256.20 | £284 (9) | P22 / −10% | £278 (52); P40 / −8% | £182 / £177 |
| 26–28 Jan | £155.50 | £253.32 | £290 (10) | P30 / −13% | £262 (59); P42 / −4% | £187 / £163 |

- **Overrides live (get_listing_date_overrides, 3 Dec):** 8 Dec **+50%** (min 1); 9–16 Dec −7% (min 3); 17–18 Dec **−5%** (min 2; was −3%, Reyhan 2 Dec 12:52Z); 23 Dec −2%, 24–25 Dec −2%; **2 Jan–28 Feb −8%** (min 3); 3 Dec +20% (min 1, set 20:42Z).
- **Darts (14–19 Dec):** 9th day below P30. Corentin asked on 24 Oct to leave the darts override as it was (+5%), so the −7% on 14–16 Dec and the deeper −5% on 17–18 Dec go to Corentin as **confirm or revert**. Supported: +10% (≈ £222 room); median level £257–£275.
- **8 Dec (5 days out):** list still +44% over the wider median (P100, n 20); the only kept comp on that night cut to £173. **Supported: remove the +50%** (room ≈ £173 → list £348, still +12% vs wider).
- **January:** list P14–P43 kept / P26–P42 wider. **Supported: remove the −8%** (+8.7%: median-level rooms £177–£207 vs ours £154–£178).
- **23–26 Dec** at the median: hold.
- `recommend`: Smoobu 20/30 = 67% vs 50% → raise +10% below P75; PriceLabs 63% vs 50% → raise +10%. `quality_premium` 0. PriceLabs 2BR (2 Dec): P25 £234, P50 £295, P75 £328, P90 £375 (n 172).

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Smoobu room 3 Dec (2 Dec); min | Our Airbnb card all-in/night (2 Dec) | Kept median (n) | Pct / vs | Wider (n) | +11.2% supported Smoobu room; median-level |
|---|---|---|---|---|---|---|
| **7–9 Dec** (+5% DSO, was −8%) | 427/423 = **£425.00** (£374.00); min 2 | **£426.50** (£386.50) | £518.50 (1) | **P0 / −18%** | £518.50 (5): P20 / −18% | **£619**; £544 |
| 13–15 Dec (+5% DSO, was −5%) | 453/441 = **£447.00** (£398.50); min 2 | **£440.00** (£402.50) | £446 (4) | **P50 / −1%** | £469 (9): P44 / −6% | **£520–£553**; £455–£485 |
| 4–7 Jan (−2% DSO, was −10%) | 399/385/380 = £388.00 (£355.67); min 3 | £415.00 (£387.67) | £381 (4) | P75 / +9% | £381 (11): P64 / +9% | **£398**; £350 |
| **13–17 Feb, Valentine's** (−2% DSO, was −8%) | user_price 465/431/427/430 = **£438.25** (£409.25); uncustomized 516/452/442/452 = £465.50; min 4 | **£434.50** (£409.00) | £491 (4) | **P25 / −12%** | £473 (9): P33 / −8% | **£542–£565**; £482–£502 |

- Card factor (card room ÷ Smoobu): 0.774 (7–9 Dec), 0.766 (13–15 Dec), 0.902 (Jan), 0.880 (Feb) — unchanged pattern (Airbnb rules layer, policy).
- **Reyhan's 2 Dec 19:06Z edits reverse the 1 Dec cuts** and moved every P05 stay toward the supported level (+£37–£51/n on the cards). Still short of the quality-supported level by ≈ £194/n room on 7–8 Dec, £73–£106 on 13–14 Dec, £104–£127 on 13–16 Feb.
- `quality_premium(4.78, 4.50)` = +0.112; `recommend(0.80, 0.52, P0–P50, 0.112)` → **raise +21.2%**; 4–7 Jan (P75 kept) → raise +5% (quality level £398 ≈ +3%).
- Differentiators: 912053248917940403 (4.97, Superhost, lift, park view) and 1639043256346803626 (4.91, Superhost, terrace, parking) are the quality peers; the cheap end is rated 3.93–4.24. Our parking/terrace NOT CHECKED. PriceLabs 4BR (2 Dec): P25 £452, P50 £564, P75 £692, P90 £1,207 (n 96).

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)
- 6–8 Dec: Smoobu 293/268 (£280.50; Reyhan +5%), card **£299.50**; kept £315 (n 3) P33 / −5%; wider £448 (n 30) P20 / −33%; trimmed < £1,000 £392 (n 26) P23 / −24%.
- 12–13 Dec: Smoobu £535 (+75% DSO, min 1), card **£559**; kept n 0; wider £1,291 (n 8; five ≥ £1,196); trimmed £700 (n 3) P0 / −20%.
- 8–10, 9–10 Dec booked; 15–17 Dec and 1–3 Jan blocked (policy, excluded).
- `quality_premium(4.38, 4.655)` = −0.11 → −11% vs median. PriceLabs 2BR (2 Dec): P25 £322, P50 £417, P75 £533, P90 £667 (n 214).

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)
- **Booking.com NYE stay cancelled:** Smoobu 30 Dec–4 Jan, £2,388.40 (cleaning £150, VAT £373.07, commission £358.26), type "cancellation", modified **2 Dec 19:19**. PriceLabs 30 Dec–3 Jan now open (670/670/556/430/303); the 29 Dec orphan is gone and 29 Dec–3 Jan is a 5-night open run. The pull-note line "Scott Ellis 3 reservations, unchanged" is out of date (2 live Airbnb stays remain: 21–26 Dec, 26–29 Dec).
- **Reyhan 2 Dec:** 29–31 Dec **+5% (min 4)** replacing the +150% on 29 Dec (PriceLabs £1,379 → £690); 10–18 Dec overrides re-saved as min-stay only (the −2% removed: in line with yesterday's advice); 19 Dec +2%. **4–31 Jan −2% still live** (overrides 3 Dec).
- **NYE run (new searches, 3–4 rated 3-beds within 1.0 km; kept n 0):** 29 Dec–2 Jan card **£508.50** vs wider £578 (n 3) P33 / −12%; 29 Dec–3 Jan **£483.00** vs £793 (n 4) P0 / −39%; 30 Dec–3 Jan **£478.50** vs £756 (n 3) P0 / −37%. The cheapest comp in all three is £483–£485: **our card is at the floor of a thin market.**
- **January:** 4–7 Jan card **£253.33** vs kept £322 (4) P0 / −21%, wider £304 (20) P30 / −16%; 5–10 Jan **£236.60** vs kept £295 (2) P0 / −20%, wider £331 (18) P11 / −28%. PriceLabs fell 5–8% overnight with no new edit (5 Jan 298 → 280).
- December: 10–13 card £316 (P0 / −44%), 11–14 £326.33 (P0 / −29%), 16–20 £319.50 (wider £624, P0 / −49%), 17–20 £348.33 (wider £587, P0 / −41%); 13–15 Dec and 1–3 Jan no card (min 3 on the first night).
- Card total ÷ (PriceLabs + £150) = **0.72 on 10–13 Dec and 4–10 Jan** (0.66–0.76 across stays; push timing). Without the layer the 5–10 Jan card would be ≈ £316 (−4% vs wider; estimate PriceLabs + £150 ÷ n).
- `quality_premium` 0 (0 reviews); `recommend` → fix-listing (8/24 = 33% vs 48%) / raise +5% (PriceLabs 53% vs 48%). **Supported: up to the median, a little below with 0 reviews; lever = the Airbnb layer and the January −2%, not a PriceLabs cut.** PriceLabs 3BR (2 Dec): P25 £307, P50 £378, P75 £477, P90 £633 (n 145).

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- £565 on every open night to 31 Jan; no edit overnight. Booked 0% next 30/60 vs market 47% / 30% (PriceLabs).
- Vs kept: 7–9 Dec +114% (3), 8–10 Dec +114% (3), 14–16 Dec +95% (7), 17–19 Dec +95% (5), 1–3 Jan +76% (4). Vs wider: +65% to +124%.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)
- Kept medians: 7–9 Dec £228 (1), 8–10 Dec £228 (1), 14–16 Dec £176 (3), 17–19 Dec £222 (3), 1–3 Jan £238 (3). 975294297333089697 not returned for 21 days (page HTTP 200, kept).

## P08 Islington: handback — moot (policy). Not searched.


## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-03 07:21:56–07:38:25Z; nightly = total ÷ nights, after offers, cleaning included, taxes excluded; rating (reviews), sleeps and bedrooms from each listing page (3 Dec 07:22:59–07:25:33Z, all HTTP 200); (±%) = change vs 2 Dec for the same stay; "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-03/comps.csv`.

**EW comps, search parameter adults=2**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 3 Dec | Mon 7 Dec–Thu 10 Dec (3n) | Mon 7 Dec–Sun 13 Dec (6n) | Fri 11 Dec–Mon 14 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £419 | £384 | £425 | £413 | £442 | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | £252 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | n/a | n/a | n/a | n/a | £189 | £189 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | £201 | £202 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | £237 | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.57 (70) | £190 | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | £194 | n/a | n/a | n/a | n/a | £188 | £193 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | n/a | n/a | n/a | n/a | £268 | £283 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | £350 | £325 | £350 | £370 | n/a | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | n/a | £259 | n/a | n/a | £259 | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | £375 | n/a | n/a | £315 | £315 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | n/a | n/a | n/a | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | £250 | n/a | n/a | n/a | n/a | £216 | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (1) | n/a | n/a | n/a | n/a | n/a | £193 | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £272 (4) | £354 (2) | £362 (4) | £370 (3) | £442 (1) | £255 (8) | £252 (7) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £303 (21) | £365 (15) | £332 (31) | £278 (30) | £397 (17) | £210 (77) | £210 (64) | |
| Wider 1-bed only (n) | | | | | £400 (7) | £400 (5) | £413 (6) | £235 (13) | £355 (6) | £188 (25) | £202 (21) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £189 / £229 (Open / Booked, min 3) | £203 / £246 (Open / Booked, min 3/4) | £206 / £250 (Open / Booked/Open, min 3/4) | £228 / £224 (Open / Open, min 3/4) | £292 / £259 (Booked / Open, min 4) | £184 / £184 (Open / Open, min 3/4) | £189 / £189 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | **£186** (strike £661 total) | **£171** (strike £1,247 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | **£217** (strike £1,317 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (Smoobu total ÷ n, all-in)** | | | | | – | **£173** (19; room £148.32) | – | – | **£237** (13; room £176.83) | – | – | |
| **Our pct / vs kept · vs wider** | | | | | 13 card P0 / -32% · P0 / -38% | 13 card P0 / -52% · P0 / -53%<br>sold P0 / -51% · P0 / -52% | n/a (no card) | n/a (no card) | 19 card P0 / -51% · P6 / -45%<br>sold P0 / -46% · P18 / -40% | n/a (no card) | n/a (no card) | |

**EW comps, search parameter adults=4**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 3 Dec | Mon 7 Dec–Thu 10 Dec (3n) | Mon 7 Dec–Sun 13 Dec (6n) | Fri 11 Dec–Mon 14 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £451 | £416 | £457 | £445 | £474 | n/a | £323 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | £302 | £302 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | n/a | n/a | n/a | n/a | n/a | £189 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | £201 | £202 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | £273 | n/a | £236 | £242 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.57 (70) | £190 | n/a | n/a | n/a | n/a | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | £194 | n/a | n/a | n/a | n/a | £188 | £193 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | £276 | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | n/a | n/a | £459 | n/a | n/a | £303 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | £350 | £325 | £350 | £370 | n/a | £300 | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | n/a | £259 | £266 | n/a | n/a | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | £435 | n/a | n/a | £375 | £375 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | n/a | n/a | n/a | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | £250 | n/a | n/a | n/a | n/a | £216 | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (1) | n/a | n/a | n/a | n/a | n/a | £193 | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £272 (4) | £370 (2) | £392 (4) | £370 (5) | £474 (1) | £270 (7) | £270 (11) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £303 (21) | £376 (15) | £350 (29) | £315 (35) | £399 (18) | £236 (99) | £235 (91) | |
| Wider 1-bed only (n) | | | | | £400 (7) | £416 (5) | £429 (6) | £261 (15) | £397 (7) | £209 (27) | £225 (27) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £189 / £229 (Open / Booked, min 3) | £203 / £246 (Open / Booked, min 3/4) | £206 / £250 (Open / Booked/Open, min 3/4) | £228 / £224 (Open / Open, min 3/4) | £292 / £259 (Booked / Open, min 4) | £184 / £184 (Open / Open, min 3/4) | £189 / £189 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | **£216** (strike £751 total) | **£201** (strike £1,427 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | **£247** (strike £1,467 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (Smoobu total ÷ n, all-in)** | | | | | – | **£173** (19; room £148.32) | – | – | **£237** (13; room £176.83) | – | – | |
| **Our pct / vs kept · vs wider** | | | | | 13 card P50 / -20% · P19 / -28% | 13 card P0 / -46% · P0 / -46%<br>sold P0 / -53% · P0 / -54% | n/a (no card) | n/a (no card) | 19 card P0 / -48% · P6 / -38%<br>sold P0 / -50% · P6 / -41% | n/a (no card) | n/a (no card) | |

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 3 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Tue 8 Dec–Wed 9 Dec (1n) | Tue 8 Dec–Thu 10 Dec (2n) | Mon 14 Dec–Sat 19 Dec (5n) | Wed 23 Dec–Sat 26 Dec (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | n/a | n/a | £440 | £442 | £555 | £498 | n/a (was £273) | n/a (was £298) | £296 | £296 | £296 | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (182) | n/a | n/a | n/a | £289 | n/a | £412 | £288 | £262 | £263 | £265 | £262 | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | n/a | n/a | £360 | £407 | £520 | £518 | n/a (was £304) | £306 | £284 | n/a (was £284) | £284 | £284 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (70) | n/a | n/a | £438 | £400 | £417 | £512 | £317 (-24%) | £288 (-34%) | £338 (-23%) | £362 (-17%) | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a | n/a | £372 | £336 | n/a | £658 | £247 | £272 | £272 | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a | n/a | £316 | £356 | n/a | £592 (-4%) | £414 | £358 | £358 | £358 | £358 | £358 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | n/a | n/a | £362 | £325 | £342 | n/a | n/a (was £342) | £362 | £362 | £362 | £362 | £362 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (67) | n/a | £173 (-32%) | £161 (-33%) | £185 (-29%) | £307 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.72 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £234 | £234 | £190 | £190 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (74) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £135) | n/a | n/a | n/a | £160 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.58 (43) | n/a | n/a | £228 | n/a | £339 | n/a | £210 (-1%) | £217 | n/a | n/a | £195 | £195 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | – (0) | £173 (1) | £362 (8) | £346 (8) | £379 (6) | £515 (6) | £288 (5) | £288 (7) | £290 (9) | £296 (7) | £284 (9) | £290 (10) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £236 (1) | £311 (20) | £340 (34) | £325 (43) | £353 (41) | £505 (24) | £258 (57) | £286 (45) | £294 (47) | £295 (42) | £278 (52) | £262 (59) | |
| **Ours, room/night (status, min)** | | | | £291 Booked, min 2 | £259 Open, min 1 | £237 Booked/Open, min 1/3 | £201 Open, min 2/3 | £273 Open, min 2/3 | £322 Booked, min 3/4 | £154 Open, min 3 | £158 Open, min 3 | £170 Open, min 3 | £178 Open, min 3 | £158 Open, min 3 | £156 Open, min 3 | |
| **Ours, comparable basis** | | | | £409 | £447 | £347 | £261 | £364 | £445 | £227 | £256 | £270 | £279 | £256 | £253 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P100 / +158% | excluded (not open) | P12 / -24% | P50 / -4% | excluded (not open) | P20 / -21% | P14 / -11% | P22 / -7% | P43 / -6% | P22 / -10% | P30 / -13% | |
| Our pct / vs wider median | | | | excluded (not open) | P100 / +44% | excluded (not open) | P28 / -20% | P61 / +3% | excluded (not open) | P33 / -12% | P29 / -10% | P26 / -8% | P33 / -6% | P40 / -8% | P42 / -4% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 3 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | n/a | n/a (was £453) | n/a (was £453) | £469 | n/a | £379 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | n/a | n/a (was £564) | n/a (was £509) | n/a (was £509) | n/a | £325 | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.97 (30) | n/a | n/a | n/a | n/a | n/a | £755 | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | n/a | n/a | n/a | £424 | n/a | £383 | £404 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (33) | n/a | n/a | n/a | £384 | n/a | n/a | £805 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | n/a | £518 | n/a | £574 (-1%) | n/a | n/a | £514 (-5%) | added 18 Nov |
| **Kept median (n)** | | | | – (0) | £518 (1) | – (0) | £446 (4) | – (0) | £381 (4) | £491 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £1,048 (1) | £518 (5) | £570 (3) | £469 (9) | £582 (4) | £381 (11) | £473 (9) | |
| **Ours, room/night (status, min)** | | | | £532 Booked, min 4 | £425 Open, min 2 | £464 Booked/Open, min 2/3 | £447 Open, min 2 | £713 Booked, min 4 | £388 Open, min 3 | £438 Open, min 4 | |
| **Ours, comparable basis** | | | | £505 | £426 obs | £452 | £440 obs | £739 | £415 obs | £434 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P0 / -18% | excluded (not open) | P50 / -1% | excluded (not open) | P75 / +9% | P25 / -12% | |
| Our pct / vs wider median | | | | excluded (not open) | P20 / -18% | excluded (not open) | P44 / -6% | excluded (not open) | P64 / +9% | P33 / -8% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 3 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Sun 6 Dec–Tue 8 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Wed 9 Dec–Thu 10 Dec (1n) | Sat 12 Dec–Sun 13 Dec (1n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.67 (15) | n/a | £374 | n/a (was £374) | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | n/a | £296 | n/a | n/a | n/a | £340 | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | n/a | £315 | £315 | n/a | n/a | £315 | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | n/a | n/a | n/a | £1,162 (+3%) | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | n/a | n/a | £489 (+2%) | £560 (+1%) | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.64 (28) | n/a | n/a | n/a | n/a | n/a | n/a | £565 (+33%) | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a | n/a | £417 (-18%) | n/a | n/a | n/a | n/a | Guest favourite |
| [1452940332365117153](https://www.airbnb.co.uk/rooms/1452940332365117153) | 0.43 | 5 | 4.04 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| **Kept median (n)** | | | | – (0) | £315 (3) | £417 (3) | £560 (1) | – (0) | £328 (2) | £863 (2) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £2,600 (5) | £448 (30) | £378 (53) | £565 (28) | £1,291 (8) | £366 (73) | £611 (32) | |
| **Ours, room/night (status, min)** | | | | £392 Booked, min 3 | £280 Open, min 2 | £320 Booked, min 3 | £324 Booked, min 3 | £535 Open, min 1 | £310 Blocked, min 3 | £474 Blocked, min 4 | |
| **Ours, comparable basis** | | | | £389 | £300 obs | £330 | £398 | £559 obs | £321 | £492 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P33 / -5% | excluded (not open) | excluded (not open) | n = 0 | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | P20 / -33% | excluded (not open) | excluded (not open) | P0 / -57% | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 3 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Thu 10 Dec–Sun 13 Dec (3n) | Fri 11 Dec–Mon 14 Dec (3n) | Sun 13 Dec–Tue 15 Dec (2n) | Wed 16 Dec–Sun 20 Dec (4n) | Thu 17 Dec–Sun 20 Dec (3n) | Tue 29 Dec–Wed 30 Dec (1n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Sun 10 Jan (5n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.89 (44) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £435 | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | n/a | n/a (was £342) | n/a (was £362) | £370 | £362 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £264 | £250 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (380) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.81 (26) | n/a | n/a | £569 (-1%) | £551 (-1%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a | £344 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £364 | £339 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.81 (26) | n/a | n/a (was £584) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (20) | n/a | £315 (-9%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £280 | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £330 (2) | £569 (1) | £460 (2) | £362 (1) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £322 (4) | £295 (2) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | – (0) | £389 (5) | £569 (3) | £474 (4) | £331 (4) | £624 (5) | £587 (4) | – (0) | £578 (3) | £793 (4) | £756 (3) | £680 (4) | £304 (20) | £331 (18) | |
| **Ours, room/night (status, min)** | | | | £406 Blocked, min 3 | £320 Blocked, min 3 | £369 Open, min 3 | £371 Open, min 3 | £324 Open, min 2/3 | £417 Open, min 2/3 | £449 Open, min 2/3 | £690 Open, min 4 | £646 Open, min 3/4 | £603 Open, min 3/4 | £582 Open, min 3/4 | £493 Open, min 3 | £283 Open, min 3 | £286 Open, min 3/4 | |
| **Ours, comparable basis** | | | | £406 | £320 | £316 obs | £326 obs | £324 | £320 obs | £348 obs | £690 | £508 obs | £483 obs | £478 obs | £493 | £253 obs | £237 obs | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else PriceLabs room, cleaning not added |
| **Our pct / vs kept median** | | | | excluded (not open) | excluded (not open) | P0 / -44% | P0 / -29% | P0 / -10% | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | P0 / -21% | P0 / -20% | |
| Our pct / vs wider median | | | | excluded (not open) | excluded (not open) | P0 / -44% | P0 / -31% | P50 / -2% | P0 / -49% | P0 / -41% | n = 0 | P33 / -12% | P0 / -39% | P0 / -37% | P25 / -28% | P30 / -16% | P11 / -28% | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 3 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a | n/a | n/a | £252 | n/a (was £252) | n/a | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | n/a | £352 | n/a | £352 | £352 | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (19) | n/a | n/a (was £246) | £246 | £246 | £253 | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.77 (47) | n/a | n/a (was £302) | £302 | £302 | £302 | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | n/a | n/a (was £302) | n/a (was £302) | £302 | n/a | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | n/a | n/a | n/a | £290 | £290 | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | n/a (was £368) | n/a (was £368) | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | n/a | n/a | n/a | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | n/a | £216 | n/a | n/a | n/a | £241 (+2%) | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (20) | n/a | n/a | n/a | n/a | n/a | £350 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (16) | n/a | £264 | £264 | £241 | £241 | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.79 (14) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | – (0) | £264 (3) | £264 (3) | £290 (7) | £290 (5) | £321 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £342 (3) | £308 (16) | £295 (18) | £252 (29) | £273 (24) | £328 (17) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 3/4 | £565 Open, min 4 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | £565 | £565 | Smoobu room |
| **Our pct / vs kept median** | | | | n = 0 | P100 / +114% | P100 / +114% | P100 / +95% | P100 / +95% | P100 / +76% | |
| Our pct / vs wider median | | | | P100 / +65% | P100 / +83% | P100 / +92% | P100 / +124% | P100 / +107% | P100 / +72% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 3 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a | n/a | n/a (was £174) | £150 | £168 (-5%) | £206 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | n/a | n/a | £194 (-1%) | £222 (-1%) | £274 (-1%) | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (91) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.7 (66) | n/a | n/a | n/a | £176 (-5%) | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (171) | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.76 (29) | n/a | £228 | £228 | n/a | £230 | £238 | none listed |
| **Kept median (n)** | | | | – (0) | £228 (1) | £228 (1) | £176 (3) | £222 (3) | £238 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | – (0) | £228 (5) | £214 (4) | £164 (6) | £185 (9) | £244 (10) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list price (Smoobu × 1.15 per policy) + £149 ÷ n.
- **EW 19 sold-stay comparison** uses comps still bookable on 3 Dec (one day after the booking): comps that sold in between are missing, so "below every comp" and the £238–£826 left on the table are upper-bound **estimates**. Kept n is 2 on 7–13 Dec; the wider set (n 15) carries the result.
- **EW Airbnb identity** (13 = 1830618525454456201, 19 = 1831296715867275872) is by elimination from availability and the exact 0.72 × PriceLabs + £150 match, not from the host dashboard. EW Smoobu rates were not in the snapshot (prices.csv has no Smoobu price for 3593000/3593001); PriceLabs prices used. Booking.com listings for EW: NOT CHECKED.
- **EW cards on Fri–Mon stays (18–21 Dec, 8–11 / 15–18 Jan) and 11–14 Dec are estimates** (0.72 × PriceLabs + £150 ÷ n, +£30/n in the 4-adult search): no card is returned while min 4 applies on Fri/Sat arrivals.
- **SEG NYE comps:** no kept comp returned for 29 Dec–3 Jan; wider n 3–4 only. 13–15 Dec and 1–3 Jan: our card not returned (min 3), PriceLabs room shown instead (not like-for-like).
- **SEG 17 Dec PriceLabs 456 → 350:** cause NOT CHECKED (no price override on 17 Dec today; engine or an earlier override removed).
- **Comp calendars NOT CHECKED** for 16 kept ids not returned today (P06 5, P14 2, P17 3, SEG 6); all pages HTTP 200, none replaced.
- **Thin samples:** P11 8 Dec kept n 1; P05 7–9 Dec kept n 1; SEG kept n 0–4; P06 kept n 0–3; P17 n 0–3; EW December kept n 1–5.
- **P05/P06 card factors** for stays where our card was not returned are inferred (0.765/0.900; 0.83/0.900).
- PriceLabs Nearby Listings percentiles are from the 2 Dec calls (summary-table room prices for an unspecified window, not same dates); not re-called today to limit PriceLabs calls. Whether Airbnb comp prices include VAT: NOT CHECKED.
- `market.csv` belongs to the market agent; nothing written to it. P17 not in systems; P08 handback not searched.
