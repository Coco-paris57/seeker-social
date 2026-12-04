# Competitor positioning: CENTRAL/NORTH (D = 2026-12-04)

**Method**
- **Policy read first** (`data/policy.json`). Not raised again: P06 intentional blocks (numbers only), P14 special setup (numbers only), Booking.com Visibility Booster, promotion stacking, 15%/20% stay discounts, Booking.com +15% markup and derived rate plans, P08 handback (moot, not searched).
- **Comp ids unchanged for every unit; none replaced** (P05 6, P06 12, P11 12, P14 12, P17 7, SEG 11, EW 12 + 3 same-pin peers). All 89 kept/peer/own listing pages **HTTP 200** (checked 2026-12-04 07:24–07:39Z), so none is inactive.
  - Airbnb changed its listing-page markup overnight (no `reviewCount`/`starRating`); the rating parser now reads the page's `AggregateRating` (ratingValue / ratingCount). Re-checked the same 89 pages; values match 3 Dec except these new reviews: 1064528274936916938 4.81 (26) → 4.74 (27); 1242000869201075198 (91 → 92); 1633989864851131941 4.89 (44) → 4.87 (45).
  - Ours unchanged: **P05 4.78 (40)**, **P06 4.38 (13)**, **SEG 0 reviews**, **EW 13 0**, **EW 19 0**. P05's Airbnb title now reads "Abbey Rd 4Bed 2.5Bath| Sleeps 8 | Beatles Crossing" (date of change NOT CHECKED).
  - Kept ids not returned on any stay today (pages live, calendars NOT CHECKED, kept): P06 917140285217729256, 1452940332365117153, 1018722159796386217; P14 1435253477626754812, 1595613237427991150; P17 1242000869201075198, 975294297333089697 (**22nd day**); SEG 6620546, 1548502477554034012, 1165719843393058533, 40810873.
- **Searches:** 66 public Airbnb map searches on airbnb.co.uk, **checked 2026-12-04 07:22:48–07:39:25Z**, plus 7 tight-box own-card checks at the Eagle Wharf pin (07:40:10–07:40:36Z); 0 parse failures, no bot challenges. Same boxes, filters and search parameters as 3 Dec (P05 adults 7, P06/P11 5, SEG 6, P14/P17 3; EW box 51.5246–51.5446 N, −0.1066 to −0.0746 E, min 1 bedroom, adults 2 and adults 4). The EW January searches hit the 15-page cap (wider samples truncated there).
- **Stays (same dates for comps and us):** defaults **Fri 11–Sun 13 Dec** (next Friday–Sunday), **Tue 8–Thu 10 Dec** (midweek), **Fri 1–Sun 3 Jan** (D+30 = 3 Jan; kept for the trend). Specific stays: P05 **6–11 Feb (sold)**, 7–9, 13–15, **18–20 Dec**, 4–7 Jan, **13–17 Feb**; P11 **8–9 Dec**, **darts 14–19 Dec**, 23–26 Dec, **January** 3–6 / 5–7 / 8–10 / 15–17 / 19–21 / 26–28; P06 6–8, 12–13, **18–20 Dec**; SEG 10–13, 11–14, 16–20, 17–20 Dec, **NYE 29 Dec–2 Jan / 29 Dec–3 Jan / 30 Dec–3 Jan**, **January 4–7, 5–10, 15–18**; P14/P17 7–9, 14–16, 17–19 Dec; **EW 18–21 Dec, January Fri–Mon 8–11 / 15–18 / 22–25 Jan**, plus 7–10, 11–14 Dec and 29 Dec–3 Jan.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours = our own Airbnb card in the same search where returned (P05, P06, SEG, EW); sold stays = Smoobu room + cleaning ÷ nights (Airbnb host-only fee, so this equals the guest total ex taxes: P05 commission £260.73 = 15.5% × £1,682.14); P11 = list all-in Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED, WAF; not attempted); P14 = Smoobu room. Our prices from `data/snapshots/2026-12-04/prices.csv`; P05 5–17 Feb from PriceLabs `get_listing_prices` (refreshed 4 Dec 06:54:29Z).
- **PriceLabs (read-only, 7 calls, strictly one per message, all 200):** `get_user_logs` (listing, 3–4 Dec), `get_listing_prices` (P05 5–17 Feb), `get_listing_date_overrides` (P11; SEG; 3593000; 3593001), `get_customizations` (3593000; 3593001). No write tool, no sync. **No Smoobu call today.**
- **Rows written:** `data/snapshots/2026-12-04/comps.csv` already existed (copied forward by another agent). Under `flock .comps.csv.lock` I appended **1,686 rows** (54,599 → 56,285 data rows, all 11 fields): existing units 982 (165 kept, 771 wider, 46 `:ours`), **EW 704** (72 kept, 14 peer, 576 wider, 42 `EW:ours` incl. the sold NYE stay, 19's NYE cards and 10 tight-box own cards). Tag `comp-central 2026-12-04`. No guest data, no booking references; `adults=` is the search parameter only.

## Overnight: edits, bookings and price moves (get_user_logs listing 3–4 Dec; prices.csv 3 Dec vs 4 Dec)
- **Edits in my batch: only EW 19 (3593001), Reyhan 3 Dec 20:51Z:** **23–26 Dec +5%** and **29–31 Dec +5% (min 4)**. PriceLabs 19: 23–26 Dec 203/207/206/210 → 214/218/217/221; 29–31 Dec 273/263/266 → 287/276/279. **No log on P05, P06, P11, P14, SEG or 13 Eagle Wharf.** Overrides re-read today: P11 8 Dec **+50%** (min 1), 9–16 Dec −7%, 17–18 Dec −5%, **2 Jan–28 Feb −8%** — all still live; SEG 29–31 Dec +5% (min 4), **4 Jan–28 Feb −2%** still live. (Other lane: P12 base 284 → 299 and DSOs, 3 Dec 17:56–18:14Z.)
- **New booking: P05 Airbnb 6–11 Feb (5 n), room £1,487.14, cleaning £195, commission £260.73, made 4 Dec** (reservations.csv; PriceLabs shows 6–10 Feb Booked, booked_date 4 Dec, ADR £297.43). Priced against comps below.
- **Common 18–19 Dec drop (engine, not an edit):** PriceLabs 18/19 Dec fell on every central unit with no log: **P05 656/680 → 564/584 (−14%; nights already BOOKED, 15–21 Dec stay made 8 Nov, ADR £493.70: no revenue effect)**, **P06 414/431 → 359/374 (−13%; nights BLOCKED, policy: no effect)**, **P11 280/316 → 249/280 (−11%; 18 Dec open, 19 Dec booked)**, **SEG 472/525 → 368/406 (−22%; open)**, **EW 13 19 Dec 255 → 201 (−21%; open)**. EW 19 (not repriced since 3 Dec 20:51Z) still shows 237/226, so the drop came from a PriceLabs recalculation after 20:51Z on 3 Dec. **Comps did not move:** kept medians on the overlapping stays held (P11 darts 14–19 Dec £346 → £346; P14 17–19 Dec £290 → £290; P05 kept 18–20 Dec £514, n 3). Cause (market data / event change) NOT CHECKED.
- Other engine moves: P05 January −6% (e.g. 4 Jan 401 → 376; card 4–7 Jan £415 → £394); P11 +5–8% on 5–17 Dec (8 Dec 259 → 277); SEG 2–3 Jan 430/303 → 524/374 (3 Jan now min 4); P05/P06/P11/SEG 1 Feb −13% to −17% (end of window).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider, open and sold stays | Rating ours vs kept median; review gap | Booked vs market, next 30 / 60 | Supported positioning |
|---|---|---|---|---|---|
| **P05 4BR — 6–11 Feb SOLD** | 6 (4 on these dates) + wider 7 | **Sold £336.43/n all-in (room £297.43 + £39 cleaning): P0 / −11% vs kept (£380, n 4); P0 / −12% vs wider (£381, n 7); below the cheapest rated 4-bed within 1.25 km (£367, rated 4.24)** | **4.78 (40)** vs 4.50 (17); **+23** | **80% (24/30) vs 52%**; 47% (28/60) vs 36% (PriceLabs 80% / 47%) | `quality_premium` **+0.112**; `recommend` → **raise +21.2%** (booked +28 pts vs market, priced P0–P50). Supported level for this stay ≈ **£423/n all-in (+11% vs median)**; it sold 20% under that. Room paid = **0.6885 × PriceLabs booked_price £2,160**; at today's Valentine's card factor (0.877 × PriceLabs + cleaning) the same stay would show ≈ **£418/n**, so ≈ 19.5% of extra Airbnb discount went on this booking (stack NOT CHECKED; for the channel lane). |
| **P05 open** | 6 (0–4) | **7–9 Dec £423 card: P0 / −15%** (wider P20 / −15%)<br>13–15 Dec £439.50: P50 / −2% (wider P44 / −6%)<br>**Valentine's 13–17 Feb £435.25: P25 / −13%** (wider P33 / −7%)<br>4–7 Jan £394: P75 / +3% (wider P64 / +3%)<br>18–20 Dec: booked (drop immaterial) | as above | as above | **+11% vs median**. Supported Smoobu room: **7–8 Dec ≈ £597** (now £425; median level £524), **13–14 Dec £520–£554** (now £446.50), **13–16 Feb £539–£576** (now £440.50), **4–6 Jan ≈ £398** (now £365.33 after the engine's −6%: +9%). |
| **P11 2BR** | 12 (1–9) | **8 Dec list £467.55: P100 / +51% vs wider** (n 19; kept n 1 £173)<br>**Darts 14–19 Dec £264.40: P12 / −24%** (wider P33 / −16%)<br>23–26 Dec £370: P43 / −11% (wider P62 / +8%)<br>**January: P14–P50 / −14% to +1%** (wider P24–P42 / −5% to −12%) | Booking.com only: no comparable rating (kept median 4.66 (38.5)) | **70% (21/30) vs 50%**; 35% (21/60) vs 34% (PriceLabs 67% / 35%) | `quality_premium` 0; `recommend` → **raise +10% below P75**. **8 Dec: remove the +50%** (room £277 → ≈ £185, list ≈ £362, still +17% vs wider). **Darts: +10% (room ≈ £224; median level £249–£275)** — 10th day below P30 kept; the −7% / −5% are Reyhan's: confirm or revert. **January: remove the −8%** (median-level rooms £177–£201 vs ours £156–£178). 23–26 Dec: hold. |
| **SEG 3BR** (reference, not mapped) | 11 (0–6) | **NYE 29 Dec–3 Jan card £479.60: P0 / −34% vs wider** (£732, n 5); 29 Dec–2 Jan £505.25 P25 / −26%; 30 Dec–3 Jan £475.25 P0 / −29%<br>**January 4–7 £251: P0 / −22%** (wider P22 / −20%); 5–10 £234: P0 / −21% (wider P6 / −30%); 15–18 Jan no card (min 4), estimate £250: P0 / −21%<br>December 10–13 / 11–14 / 16–20 / 17–20 Dec: P0–P20 / −13% to −48% | **0 reviews** vs 4.87 (33); −33 | 32% (8/25 sellable) vs 48%; PriceLabs 50% / 25% vs 48% / 30% | `quality_premium` 0; `recommend` → fix-listing (sellable count) / raise +5% (PriceLabs). **NYE run still open at min 4, card below the cheapest NYE comp (£483–£485)**: card = exactly 0.72 × PriceLabs + £150. Supported: **at least the cheapest comp, i.e. ≈ +10% on the NYE card (≈ £530 without the hidden 0.9 layer), then the median less a 0-review allowance**; January: **remove the −2%** and the layer, not a PriceLabs cut. |
| **EW 13 / 19** (reference, not mapped) | 12 (1–11) | **Fri–Mon stays (18–21 Dec, 8–11 / 15–18 / 22–25 Jan): no card — weekend min 4 blocks a Fri arrival.** Estimated cards: 18–21 Dec £202 (13) / £211 (19) 2-adult search → **P0 / −43% to −45% kept, P6–P9 / −27% to −30% wider**; January £181–£188 → P0–P20 / −26% to −29% kept, P26–P31 / −11% to −19% wider (4-adult search: +£30/n; P22–P38)<br>**19 NYE card £222 / £252: P0 / −49% / −47% kept (n 1), P6 / −44% / −37% wider**<br>**13 not bookable on Airbnb 7–17 Dec although PriceLabs shows it Open** | 0 reviews (both) vs 4.82 (35) | 13: 27%, 19: 33% vs 53% (PriceLabs, next 30) | `quality_premium` 0; `recommend` → fix-listing 0% (behind market at P0–P38). **13 and 19 are set up identically** (base 295 / min 165 / max 850, same customizations; only 19's +5% DSOs and an extra far-out min-stay tier differ) and **price identically from 3 Jan** (Airbnb cards within £3). Supported: **weekend min 4 → 3, cards to the median less ≈10% new-listing allowance: about +20% to +40% on December Fri–Mon, +5% to +17% on January**, via the layers (hidden 0.9, Aggressive profile), not base 295. |
| **P06 2BR** (numbers only) | 12 (0–6) | 6–8 Dec card £301: kept P50 / −2% (n 2), wider P19 / −30% (n 26)<br>12–13 Dec card £562: wider P0 / −57% (n 8)<br>18–20 Dec: **blocked** (policy; −13% drop immaterial) — kept n 1 £1,188, wider £691 (n 22) | 4.38 (13) vs 4.655 (28); −15 | 67% (6/9 sellable) vs 52%; PriceLabs 90% / 95% | `quality_premium` **−0.11 → −11% vs median**. Policy: numbers only. |
| P08 2BR | not searched | – | – | handback | Moot (policy). |
| P14 1BR | 12 (0–7) | P100 on every kept stay | not on Airbnb; kept median 4.855 (20.5) | 0% vs 47% / 30% | Numbers only: **£565 = +76% to +122% vs kept median, +70% to +118% vs wider**. |
| P17 1BR | 7 (1–3) | n/a | kept median 4.70 (54) | n/a | Not in PriceLabs/Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P05 7–9 Dec:** card £426.50 → **£423.00**; kept £518.50 → £499 (n 1; 1481043902711346984 −4%): −18% → **−15%**. 3 days out, still open.
- **P05 13–15 Dec:** £440.00 → £439.50; kept £446 (4) unchanged: −1% → −2%.
- **P05 Valentine's:** £434.50 → £435.25 (card now shows a strikethrough £1,951 → £1,741 total); kept £491 → £498: −12% → **−13%** (12th day at or below P40). **4–7 Jan:** £415 → **£394** (engine −6%) vs £381: +9% → +3%.
- **P11 8 Dec:** list £446.85 → **£467.55** (room £259 → £277, engine); wider £311 → £310: +44% → **+51%**. **Darts:** £261.41 → £264.40; kept £346 → £346: −24% → −24%. **23–26 Dec:** kept £379 → £417 (n 6 → 7): −4% → −11%. January: 1568808216094734994 cut 5–10% (3–7 Jan £195).
- **SEG:** NYE cards £508.50 / £483.00 / £478.50 → **£505.25 / £479.60 / £475.25**; 16–20 Dec £319.50 → **£296.25** and 17–20 Dec £348.33 → **£318.67** (the 18–19 Dec engine drop); 4–7 Jan £253.33 → £251.00; 5–10 Jan £236.60 → £234.00.
- **P06 6–8 Dec:** card £299.50 → £301.00; kept £315 (3) → £306 (2).
- **P14:** £565 flat; kept 7–9 Dec £264 → £255, 8–10 Dec £264 → £302 (n 3 → 5), 1–3 Jan £321 → £321.
- **P17:** 14–16 Dec £176 → £163; 17–19 Dec £222 → £184 (n 3 → 2).
- **EW:** 19's NYE card £217 → **£222** (2-adult search), £247 → £252 (4-adult search) — Reyhan's +5%; **13's 7–10 Dec card (£186 yesterday) is gone**; 4-adult kept January medians £270 / £270 → £264 / £270.


## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

**The 6–11 Feb sale vs comps on the same dates (Airbnb search adults=7, min 4 bedrooms, checked 4 Dec 07:27:18Z):**

| Listing | Rating (reviews) | Dist km | All-in/night 6–11 Feb |
|---|---|---|---|
| **P05 SOLD (Airbnb, made 4 Dec)** | **4.78 (40)** | 0 | **£336.43** (room £1,487.14 + cleaning £195 = £1,682.14 ÷ 5) |
| 1606112160333193293 (kept) | 4.24 (17) | 0.55 | £367 |
| wider (not kept) | 4.0 | 0.57 | £378 |
| 1610095240357069208 (kept) | 4.15 (13) | 0.56 | £378 |
| 1363636555926649515 (kept) | 3.93 (14) | 1.23 | £381 |
| wider (not kept) | 4.61 | 0.93 | £429 |
| 1481043902711346984 (kept) | 4.76 (17) | 1.16 | £490 |
| wider (not kept) | 4.67 | 1.20 | £700 |
| **Kept median (n 4) / wider median (n 7)** | 4.50 (17) kept set | | **£380 / £381** |

- **Sold at P0, 11–12% under the median and 8% under the cheapest comp — and every comp below £429 is rated 3.93–4.24 against our 4.78.** The quality-supported level is £380 × 1.112 = **£423/n all-in**. Estimate of the gap on this stay: **£218 at the median, £431 at the quality level** (5 nights; comps seen the same morning as the sale, so these are the survivors: an upper bound).
- **Why it sold low (arithmetic only):** room £1,487.14 = **0.6885 × PriceLabs booked_price £2,160** (450/430/430/425/425; get_listing_prices 4 Dec; whether these equal the prices live at booking: NOT CHECKED). Today's Valentine's card is 0.877 × PriceLabs room + cleaning (visible strikethrough ≈ 12% early-bird). The 6–11 Feb sale is 0.785 × that card level. 0.6885 = 0.9 × 0.9 × 0.85 exactly, but the actual Airbnb discount breakdown was not seen: **NOT CHECKED** (channel lane: compare with the Airbnb reservation breakdown).
- PriceLabs today for the Valentine's week (user_price): 13–16 Feb **465/434/429/434 = £440.50** (uncustomized 515/451/436/454), min 4. 11–12 Feb 436/461 open — a 2-night gap between this sale (out 11 Feb) and the Valentine's run (min 4); 11–15 Feb would fill it.

| Stay | Smoobu room 4 Dec (3 Dec); min | Our Airbnb card all-in/night (3 Dec) | Kept median (n) | Pct / vs | Wider (n) | +11.2% supported Smoobu room; median-level |
|---|---|---|---|---|---|---|
| **7–9 Dec** (+5% DSO) | 425/425 = **£425.00** (£425.00); min 2 | **£423.00** (£426.50) | £499 (1) | **P0 / −15%** | £499 (5): P20 / −15% | **£597**; £524 |
| 13–15 Dec (+5% DSO) | 450/443 = **£446.50** (£447.00); min 2 | **£439.50** (£440.00) | £446 (4) | P50 / −2% | £469 (9): P44 / −6% | **£520–£554**; £455–£485 |
| 18–20 Dec | 564/584 (656/680) | booked | £514 (3) | booked (15–21 Dec, ADR £493.70) | £591 (4) | – |
| 4–7 Jan (−2% DSO) | 376/362/358 = **£365.33** (£388.00); min 3 | **£394.00** (£415.00) | £381 (4) | P75 / +3% | £383 (11): P64 / +3% | **£398**; £351 |
| **13–17 Feb, Valentine's** (−2% DSO) | user_price 465/434/429/434 = **£440.50** (£438.25); min 4 | **£435.25** (£434.50); strike £1,951 total | £498 (4) | **P25 / −13%** | £469 (9): P33 / −7% | **£539–£576**; £479–£512 |

- Card factor (card room ÷ Smoobu): 0.766 (7–9 / 13–15 Dec), 0.901 (Jan), 0.877 (Feb).
- `quality_premium(4.78, 4.50)` = +0.112; `recommend(0.80, 0.52, P0–P50, 0.112)` → **raise +21.2%**; 4–7 Jan (P75 kept) → raise +5% (quality level £398 = +9% on today's lower room).
- Differentiators: 912053248917940403 (4.97, Superhost, lift, park view) and 1639043256346803626 (4.91, Superhost, terrace, parking: £805 at Valentine's) are the quality peers; the cheap end (£367–£381) is rated 3.93–4.24. Our parking/terrace NOT CHECKED.

## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 4 Dec (3 Dec) | List all-in ×1.15 | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room kept / wider |
|---|---|---|---|---|---|---|
| **8 Dec** (1n, min 1; +50% DSO live) | **£277** (£259) | £467.55 | £173 (1) | P100 / +170% | £310 (19); **P100 / +51%** | £21 / £140 |
| **14–19 Dec, darts** (9–16 Dec −7%, 17–18 Dec −5%) | **£204.00** (£201.40) | £264.40 | **£346 (8)** | **P12 / −24%** | £316 (43); P33 / −16% | **£275 / £249** |
| 23–26 Dec (−2% DSOs) | £278.67 (£273.33) | £370.13 | £417 (7) | P43 / −11% | £342 (40); P62 / +8% | £319 / £255 |
| 3–6 Jan | £166.67 (£154.33) | £241.33 | £281 (6) | P17 / −14% | £265 (62); P35 / −9% | £201 / £188 |
| 5–7 Jan | £157.50 | £255.62 | £280 (8) | P25 / −8% | £290 (46); P26 / −12% | £178 / £188 |
| 8–10 Jan | £169.50 | £269.42 | £290 (7) | P14 / −7% | £294 (42); P24 / −8% | £187 / £190 |
| 15–17 Jan | £178.00 | £279.20 | £278 (6) | P50 / +1% | £294 (45); P36 / −5% | £177 / £190 |
| 19–21 Jan | £156.00 | £253.90 | £284 (9) | P22 / −10% | £273 (56); P41 / −7% | £182 / £173 |
| 26–28 Jan | £157.50 | £255.62 | £284 (9) | P33 / −10% | £276 (52); P42 / −8% | £182 / £175 |

- **8 Dec (4 days out):** the +50% override is still live and the engine lifted the room £259 → £277 overnight: list **+51% over the wider median (P100, n 19)**; the only kept comp that night is £173. **Supported: remove the +50%** (room ≈ £185 → list ≈ £362: P79 / +17% vs wider).
- **Darts (14–19 Dec):** 10th day below P30 kept. Corentin asked on 24 Oct to leave the darts override as it was (+5%), so the −7% (9–16 Dec) and −5% (17–18 Dec) go to Corentin as **confirm or revert**. Supported: +10% (≈ £224 room); median level £249–£275.
- **January:** list P14–P50 kept / P24–P42 wider. **Supported: remove the −8%** (+8.7%).
- **23–26 Dec:** P43 kept / P62 wider: hold.
- `recommend`: Smoobu 21/30 = 70% vs 50% → raise +10% below P75 (PriceLabs 67% → same). `quality_premium` 0.

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)
- 6–8 Dec: Smoobu 295/270 (£282.50), card **£301**; kept £306 (n 2) P50 / −2%; wider £428 (n 26) P19 / −30%.
- 12–13 Dec: Smoobu £539 (+75% DSO, min 1), card **£562**; kept n 0; wider £1,300 (n 8) P0 / −57%.
- **18–20 Dec: blocked** (policy): PriceLabs 414/431 → 359/374 overnight — on blocked nights, no effect. Comps for reference: kept £1,188 (n 1), wider £691 (n 22).
- 8–11 Dec booked; 13–20 Dec and 1–3 Jan blocked (policy, excluded).
- `quality_premium(4.38, 4.655)` = −0.11 → −11% vs median.

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)
- **NYE run (still open):** PriceLabs 29 Dec–2 Jan 691/674/674/559/524 (min 4 on 29–31 Dec and 3 Jan, min 3 on 1–2 Jan); 21–26 and 26–29 Dec booked (PriceLabs). Cards: **29 Dec–2 Jan £505.25** vs wider £685 (n 4) P25 / −26%; **29 Dec–3 Jan £479.60** vs £732 (n 5) **P0 / −34%**; **30 Dec–3 Jan £475.25** vs £666 (n 4) P0 / −29%. Kept n 0 on all three. Cheapest rated 3-bed within 1 km: £483–£485. **Card = exactly 0.72 × PriceLabs + £150** (29 Dec–3 Jan: 0.72 × £3,122 + £150 = £2,397.84 = £479.57/n). Without the hidden 0.9 layer the card would be ≈ £529.50 (estimate): still P0–P25, at least above the floor.
- **January:** 4–7 Jan card **£251** vs kept £322 (4) P0 / −22%, wider £313 (18) P22 / −20%; 5–10 Jan **£234** vs kept £298 (2) P0 / −21%, wider £333 (17) P6 / −30%; 15–18 Jan (Fri–Mon, min 4 on Fri) **no card**: estimate 0.72 × £833 + £150 ÷ 3 = £250 vs kept £317 (6) P0 / −21%, wider £322 (20) P20 / −22%. The **4 Jan–28 Feb −2%** override is still live.
- December: 10–13 card £322 (wider £376, P0 / −14%); 11–14 £322.67 (kept £370 n 1, −13%); 16–20 £296.25 (wider £571, P0 / −48%); 17–20 £318.67 (wider £587, P0 / −46%).
- `quality_premium` 0 (0 reviews); `recommend` → fix-listing (8/25 = 32% vs 48%) / raise +5% (PriceLabs 50% vs 48%). **Supported: up to the median, a little below with 0 reviews; lever = the Airbnb layer and the January −2%, not a PriceLabs cut.**

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)

**Are 13 and 19 identical?**
- **Settings: yes, apart from two details.** Base 295, min 165, max 850 on both (listings.csv 4 Dec). `get_customizations` (4 Dec, both): occupancy profile **Aggressive** (−30% to 0 within 15 days, −20% to +10% 16–30 days), booking recency on (default), far-out +30% after 150 days, last-minute 0, no weekly/monthly discount, min stay weekday 3 / weekend 4 within 90 days. Differences: **19 has an extra min-stay tier (151–240 days: 5/6 nights)** where 13 jumps to 6/7; **DSOs**: 19 has **+5% on 23–26 Dec and 29–31 Dec (min 4)** (Reyhan 3 Dec 20:51Z); 13 has min-stay-only overrides 27–31 Dec (7/6/4/4/4).
- **Prices: identical from 3 Jan, different in December.** From 3 Jan PriceLabs differs by ≤ £3/night except 2 Feb; Airbnb cards (tight box, adults=2) **13 / 19: 4–7 Jan £547 / £549, 8–12 Jan £670 / £673, 11–14 Jan £533 / £532, 18–22 Dec £772 / £774 total**. In December they diverge with their own bookings: 19 above 13 on 13–19 Dec (e.g. 18 Dec 237 vs 196; 19 sold 7–13 Dec), 13 above 19 on 20–28 Dec (236 vs 208) and 13 is booked 29 Dec–3 Jan.
- **Both listings use the same card model:** card = 0.72 × PriceLabs + £150 cleaning (e.g. 13, 4–7 Jan: 0.72 × £551 + £150 = £546.72 → £547; strike £646 = 0.9 × £551 + £150).

**NEW: 13 is not bookable on Airbnb 7–17 Dec.** 1830618525454456201 is absent from the wide searches (7–10 Dec, both party sizes) and from tight-box searches for 7–10, 13–16 and 14–17 Dec (checked 07:40Z), while PriceLabs shows 13 **Open, min 3, every night 7–17 Dec** (prices.csv 4 Dec: 181/191/194/210/224/222/175/167/169/174/176). Yesterday its 7–10 Dec card was returned (£186). It is returned for 18–22 Dec and every January stay. Cause **NOT CHECKED** (Airbnb-side block, a booking made after the 4 Dec snapshot, or a calendar sync gap) — for the Smoobu/channel lane. Until resolved, 13's 11 open December nights are not selling on Airbnb.

**Open stays vs comps (Airbnb, 4 Dec):**
- **18–21 Dec (Fri–Mon; both open, min 4 on Fri/Sat):** no card (3-night Fri arrival blocked). Estimated cards: 13 £202 / 19 £211 (2-adult search; +£30/n in the 4-adult search) vs kept £370 (n 5), wider £288 (n 32) / £320 (n 31), 1-bed only £249 / £266 — **estimates P0 / −43% to −45% kept, P6–P16 / −25% to −30% wider.** A 4-night Fri–Tue (18–22 Dec) is bookable at £193/n on both.
- **January Fri–Mon (8–11, 15–18, 22–25 Jan; both open, min 4 Fri/Sat):** no card. Estimates 2-adult search £181–£188 vs kept £252–£259, wider £211–£228: **P0–P20 / −26% to −29% kept, P26–P31 / −11% to −19% wider**; 4-adult search £211–£218 vs kept £264–£276, wider £238–£243: **P22–P30 / −20% to −21% kept, P33–P38 / −10% to −11% wider**.
- **29 Dec–3 Jan (19 open, min 4):** 19 card **£222 (2-adult search; strike £1,353) P0 / −49% kept (n 1), P6 / −44% wider (n 18); £252 (4-adult search) P0 / −47%, P6 / −37%**; 1-bed only median £397. 13 sold the same nights at £236.83 all-in (P0 / −46% to −50% kept; P6–P11 / −41% wider).
- **7–10 Dec:** 13 open in PriceLabs but no card (above); estimate £186 vs kept £296 (n 3) / wider £301 (n 18): P6 / −38%.

**Positioning (EW):** `quality_premium` 0 (0 reviews on both). `recommend(0.27 / 0.33, 0.53, P0–P38, 0)` → **fix-listing, 0%**. The level evidence is unchanged from 3 Dec: both bookings so far went at 0.72 × PriceLabs and P0 vs comps. **Supported: weekend min 4 → 3 so Fri–Mon stays are bookable at all, and cards at the kept/wider median less ≈10% new-listing allowance — about +20% to +40% on December Fri–Mon cards, +5% to +17% on January** — through the layers under the base (hidden 0.9 Airbnb layer; Aggressive occupancy profile), not base 295. The a-eaglewharf-0212 setup is still not applied (the only change is 19's +5% DSOs). Kept median rating 4.82 (35 reviews) vs 0.

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- £565 on every open night to 31 Jan; no edit, no price change overnight. Booked 0% next 30/60 vs market 47% / 30% (PriceLabs).
- Vs kept: 7–9 Dec +122% (4), 8–10 Dec +87% (5), 11–13 Dec +91% (4), 14–16 Dec +95% (7), 17–19 Dec +95% (5), 1–3 Jan +76% (4). Vs wider: +70% to +118%.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)
- Kept medians: 7–9 Dec £228 (1), 8–10 Dec £228 (1), 11–13 Dec £315 (1), 14–16 Dec £163 (3), 17–19 Dec £184 (2), 1–3 Jan £228 (3). 975294297333089697 not returned for 22 days (page HTTP 200, kept).

## P08 Islington: handback — moot (policy). Not searched.


## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-04 07:22:48–07:39:25Z; nightly = total ÷ nights, after offers, cleaning included, taxes excluded; rating (reviews), sleeps and bedrooms from each listing page (4 Dec 07:24–07:39Z, all HTTP 200); (±%) = change vs 3 Dec for the same stay; "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-04/comps.csv`.

**EW comps, search parameter adults=2**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 4 Dec | Mon 7 Dec–Thu 10 Dec (3n) | Fri 11 Dec–Mon 14 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £296 | £418 | £412 | £435 | n/a | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | £252 | £252 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | £182 | n/a | n/a | £189 | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | £201 | £202 | £204 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | £249 | n/a | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.57 (70) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | £180 | n/a | n/a | n/a | n/a | £183 | £191 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | n/a | £417 | n/a | n/a | n/a | £290 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | £345 | n/a | £370 | n/a | £300 | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | £259 | £259 | n/a | £259 | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | £315 | n/a | £315 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | n/a | £231 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | £250 | n/a | n/a | n/a | £216 | £216 | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (1) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £296 (3) | £259 (3) | £370 (5) | £435 (1) | £255 (6) | £252 (5) | £259 (7) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £301 (18) | £312 (25) | £288 (32) | £398 (18) | £215 (77) | £228 (58) | £211 (67) | |
| Wider 1-bed only (n) | | | | | £338 (7) | £400 (7) | £249 (12) | £397 (7) | £195 (28) | £221 (20) | £214 (24) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £189 / £229 (Open / Booked, min 3) | £207 / £250 (Open / Booked/Open, min 3/4) | £211 / £224 (Open / Open, min 3/4) | £291 / £267 (Booked / Open, min 4) | £182 / £184 (Open / Open, min 3/4) | £189 / £189 (Open / Open, min 3/4) | £192 / £191 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | not returned (Airbnb closed 7–17 Dec; PriceLabs Open) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | **£222** (strike £1,353 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (Smoobu total ÷ n, all-in)** | | | | | – | – | – | **£237** (13; room £176.83) | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | n/a (no card) | n/a (no card) | 19 card P0 / -49% · P6 / -44%<br>sold P0 / -46% · P11 / -41% | n/a (no card) | n/a (no card) | n/a (no card) | |

**EW comps, search parameter adults=4**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 4 Dec | Mon 7 Dec–Thu 10 Dec (3n) | Fri 11 Dec–Mon 14 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £336 | £458 | £452 | £475 | n/a | £323 | £321 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | £302 | £302 | n/a | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | £182 | n/a | n/a | £189 | £189 | £190 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | £201 | £202 | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | £285 | n/a | £237 | £243 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.57 (70) | n/a | n/a | n/a | n/a | £270 | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | £180 | n/a | n/a | n/a | £179 | £183 | £191 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | £276 | £276 | £276 | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | n/a | £437 | n/a | n/a | n/a | £310 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | £345 | n/a | £370 | n/a | £300 | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | £259 | £259 | n/a | £259 | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | £375 | £375 | £375 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | n/a | £231 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | £250 | n/a | n/a | n/a | £216 | n/a | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (1) | n/a | n/a | n/a | n/a | £193 | n/a | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £336 (3) | £259 (3) | £370 (5) | £475 (1) | £264 (10) | £270 (11) | £276 (9) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £321 (18) | £363 (23) | £320 (31) | £399 (18) | £238 (100) | £242 (80) | £243 (96) | |
| Wider 1-bed only (n) | | | | | £388 (7) | £400 (7) | £266 (11) | £397 (7) | £216 (29) | £235 (20) | £221 (24) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £189 / £229 (Open / Booked, min 3) | £207 / £250 (Open / Booked/Open, min 3/4) | £211 / £224 (Open / Open, min 3/4) | £291 / £267 (Booked / Open, min 4) | £182 / £184 (Open / Open, min 3/4) | £189 / £189 (Open / Open, min 3/4) | £192 / £191 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | not returned (Airbnb closed 7–17 Dec; PriceLabs Open) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | **£252** (strike £1,503 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (Smoobu total ÷ n, all-in)** | | | | | – | – | – | **£237** (13; room £176.83) | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | n/a (no card) | n/a (no card) | 19 card P0 / -47% · P6 / -37%<br>sold P0 / -50% · P6 / -41% | n/a (no card) | n/a (no card) | n/a (no card) | |

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 4 Dec | Tue 8 Dec–Wed 9 Dec (1n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Sat 19 Dec (5n) | Wed 23 Dec–Sat 26 Dec (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | n/a | £440 | £589 | £442 | £555 | £498 | £273 | n/a | £296 | n/a (was £296) | £296 | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (182) | n/a | n/a | n/a | £289 | n/a | £412 | £288 | £262 | n/a (was £263) | £265 | £262 | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | n/a | £360 | £467 | £407 | £520 | £518 | n/a | £306 | £284 | £284 | £284 | £284 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (70) | n/a | £438 | £438 | £400 | £417 | £512 | £317 | £288 | £338 | n/a (was £362) | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a | £372 | n/a | £336 | n/a | £658 | £247 | £272 | £272 | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a | £298 (-6%) | £412 | £357 | £501 | £597 (+1%) | £403 (-2%) | £358 | £358 | £358 | £358 | £358 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | n/a | £362 | n/a | £325 | £342 | n/a | n/a | £362 | n/a (was £362) | £362 | £362 | n/a (was £362) | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (67) | £173 | £161 | n/a | £185 | £307 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.72 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £234 | £234 | £190 | £190 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (74) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £135 | n/a | n/a | n/a | £160 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.58 (43) | n/a | £217 (-5%) | n/a | n/a | £328 (-3%) | n/a | £195 (-7%) | £195 (-10%) | n/a | n/a | £195 | £195 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £173 (1) | £362 (8) | £452 (4) | £346 (8) | £417 (7) | £515 (6) | £281 (6) | £280 (8) | £290 (7) | £278 (6) | £284 (9) | £284 (9) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £310 (19) | £347 (29) | £449 (13) | £316 (43) | £342 (40) | £505 (24) | £265 (62) | £290 (46) | £294 (42) | £294 (45) | £273 (56) | £276 (52) | |
| **Ours, room/night (status, min)** | | | | £277 Open, min 1 | £250 Booked/Open, min 1/3 | £276 Booked, min 3 | £204 Open, min 2/3 | £279 Open, min 2/3 | £355 Booked, min 3/4 | £167 Open, min 3 | £158 Open, min 3 | £170 Open, min 3 | £178 Open, min 3 | £156 Open, min 3 | £158 Open, min 3 | |
| **Ours, comparable basis** | | | | £468 | £361 | £392 | £264 | £370 | £483 | £241 | £256 | £269 | £279 | £254 | £256 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | P100 / +170% | excluded (not open) | excluded (not open) | P12 / -24% | P43 / -11% | excluded (not open) | P17 / -14% | P25 / -8% | P14 / -7% | P50 / +1% | P22 / -10% | P33 / -10% | |
| Our pct / vs wider median | | | | P100 / +51% | excluded (not open) | excluded (not open) | P33 / -16% | P62 / +8% | excluded (not open) | P35 / -9% | P26 / -12% | P24 / -8% | P36 / -5% | P41 / -7% | P42 / -8% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 4 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Sat 6 Feb–Thu 11 Feb (5n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | n/a | n/a | n/a | £469 | n/a | n/a | £379 | £378 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | n/a | n/a | n/a | n/a | £509 | n/a | £369 (+14%) | £367 | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.97 (30) | n/a | n/a | n/a | n/a | n/a | n/a | £755 | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | n/a | n/a | n/a | £423 | £514 | n/a | £383 | £381 | £398 (-2%) | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (33) | n/a | n/a | n/a | £384 | n/a | n/a | n/a | n/a | £805 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | £499 (-4%) | n/a | n/a | £548 (-5%) | £668 | n/a | n/a | £490 | £530 (+3%) | added 18 Nov |
| **Kept median (n)** | | | | £499 (1) | – (0) | – (0) | £446 (4) | £514 (3) | – (0) | £381 (4) | £380 (4) | £498 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £499 (5) | £519 (3) | £954 (1) | £469 (9) | £591 (4) | £582 (4) | £383 (11) | £381 (7) | £469 (9) | |
| **Ours, room/night (status, min)** | | | | £425 Open, min 2 | £464 Booked/Open, min 2/3 | £558 Booked, min 3 | £446 Open, min 2 | £574 Booked, min 3 | £708 Booked, min 4 | £365 Open, min 3 | £432 Booked, min 4 | £440 Open, min 4 | |
| **Ours, comparable basis** | | | | £423 obs | £452 | £524 | £440 obs | £537 | £640 | £394 obs | £336 sold | £435 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | P0 / -15% | excluded (not open) | excluded (not open) | P50 / -2% | excluded (not open) | excluded (not open) | P75 / +3% | P0 / -11% | P25 / -13% | |
| Our pct / vs wider median | | | | P20 / -15% | excluded (not open) | excluded (not open) | P44 / -6% | excluded (not open) | excluded (not open) | P64 / +3% | P0 / -12% | P33 / -7% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 4 Dec | Sun 6 Dec–Tue 8 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Sat 12 Dec–Sun 13 Dec (1n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.67 (15) | n/a (was £374) | £348 | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | £296 | n/a | n/a | n/a | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | £315 | £315 | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | n/a | £350 | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | £484 | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | n/a | £1,188 | £1,212 (+4%) | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | n/a | £533 (+9%) | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.64 (28) | n/a | n/a | n/a | n/a | n/a | £563 | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a | £382 (-9%) | n/a | n/a | n/a | n/a | Guest favourite |
| [1452940332365117153](https://www.airbnb.co.uk/rooms/1452940332365117153) | 0.43 | 5 | 4.04 (28) | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| **Kept median (n)** | | | | £306 (2) | £366 (6) | – (0) | – (0) | £1,188 (1) | £888 (2) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £428 (26) | £376 (49) | £738 (19) | £1,300 (8) | £691 (22) | £599 (37) | |
| **Ours, room/night (status, min)** | | | | £282 Open, min 2 | £324 Booked, min 3 | £464 Booked/Open, min 1/3 | £539 Open, min 1 | £366 Blocked, min 4 | £472 Blocked, min 4 | |
| **Ours, comparable basis** | | | | £301 obs | £334 | £450 | £562 obs | £369 | £456 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | P50 / -2% | excluded (not open) | excluded (not open) | n = 0 | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | P19 / -30% | excluded (not open) | excluded (not open) | P0 / -57% | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 4 Dec | Tue 8 Dec–Thu 10 Dec (2n) | Thu 10 Dec–Sun 13 Dec (3n) | Fri 11 Dec–Sun 13 Dec (2n) | Fri 11 Dec–Mon 14 Dec (3n) | Wed 16 Dec–Sun 20 Dec (4n) | Thu 17 Dec–Sun 20 Dec (3n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Sun 10 Jan (5n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.87 (45) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £435 | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | n/a | n/a | £413 | £370 | n/a | n/a | n/a | n/a | n/a | n/a | £264 | £250 | £270 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (380) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £256 | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.81 (26) | n/a | n/a (was £569) | n/a | n/a (was £551) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | £339 (-2%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £364 | £346 (+2%) | £364 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.74 (27) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £453 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (20) | n/a (was £315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £280 | n/a | £262 | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £339 (1) | – (0) | £413 (1) | £370 (1) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £322 (4) | £298 (2) | £317 (6) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £454 (4) | £376 (4) | £372 (2) | £370 (5) | £571 (6) | £587 (4) | £685 (4) | £732 (5) | £666 (4) | £680 (4) | £313 (18) | £333 (17) | £322 (20) | |
| **Ours, room/night (status, min)** | | | | £319 Blocked, min 3 | £377 Open, min 3 | £400 Open, min 3 | £379 Open, min 3 | £359 Open, min 2/3 | £373 Open, min 2/3 | £650 Open, min 3/4 | £624 Open, min 3/4 | £608 Open, min 3/4 | £542 Open, min 3 | £279 Open, min 3 | £283 Open, min 3/4 | £278 Open, min 4 | |
| **Ours, comparable basis** | | | | £319 | £322 obs | £400 | £323 obs | £296 obs | £319 obs | £505 obs | £480 obs | £475 obs | £542 | £251 obs | £234 obs | £278 | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else PriceLabs room, cleaning not added |
| **Our pct / vs kept median** | | | | excluded (not open) | n = 0 | P0 / -3% | P0 / -13% | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | P0 / -22% | P0 / -21% | P50 / -12% | |
| Our pct / vs wider median | | | | excluded (not open) | P0 / -14% | P50 / +7% | P20 / -13% | P0 / -48% | P0 / -46% | P25 / -26% | P0 / -34% | P0 / -29% | P25 / -20% | P22 / -20% | P6 / -30% | P40 / -14% | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 4 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a | n/a | n/a | £252 | n/a | n/a | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | £352 | £352 | £352 | £352 | £352 | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (19) | £246 | £246 | £260 | £246 | £253 | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.77 (47) | n/a | £302 | £302 | £302 | £302 | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | n/a | £302 | n/a | £302 | n/a | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | n/a | n/a | £290 | £290 | £290 | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | n/a | n/a | n/a | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | £218 | n/a | n/a | n/a | n/a | £256 (+6%) | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (20) | n/a | n/a | n/a | n/a | n/a | £350 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (16) | £264 | £264 | n/a | £241 | £241 | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.79 (14) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £255 (4) | £302 (5) | £296 (4) | £290 (7) | £290 (5) | £321 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £294 (16) | £301 (16) | £332 (13) | £260 (30) | £287 (22) | £328 (17) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 3/4 | £565 Open, min 4 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | £565 | £565 | Smoobu room |
| **Our pct / vs kept median** | | | | P100 / +122% | P100 / +87% | P100 / +91% | P100 / +95% | P100 / +95% | P100 / +76% | |
| Our pct / vs wider median | | | | P100 / +92% | P100 / +88% | P100 / +70% | P100 / +118% | P100 / +97% | P100 / +72% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 4 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a | n/a | n/a | £150 | £160 (-5%) | £206 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | n/a | n/a | £315 | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | n/a | n/a | £194 | £207 (-7%) | £278 (+2%) | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (92) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.7 (66) | n/a | n/a | n/a | £163 (-8%) | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (171) | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.76 (29) | £228 | £228 | n/a | n/a | n/a (was £230) | £228 (-4%) | none listed |
| **Kept median (n)** | | | | £228 (1) | £228 (1) | £315 (1) | £163 (3) | £184 (2) | £228 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £228 (5) | £214 (4) | £247 (3) | £179 (7) | £190 (7) | £250 (11) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list price (Smoobu × 1.15 per policy) + £149 ÷ n.
- **P05 6–11 Feb discount stack: NOT CHECKED.** Room = 0.6885 × PriceLabs booked_price; whether booked_price equals the price live at booking and which Airbnb discounts applied were not seen. The comp gap uses comps still bookable on the morning of the sale (upper bound).
- **EW 13 closed on Airbnb 7–17 Dec: cause NOT CHECKED** (no Smoobu call today). EW Fri–Mon cards (18–21 Dec, 8–11 / 15–18 / 22–25 Jan) and 13's 7–10 Dec card are **estimates** (0.72 × PriceLabs + £150 ÷ n, +£30/n in the 4-adult search). EW Airbnb identity (13 = 1830618525454456201, 19 = 1831296715867275872) is by elimination, not from the host dashboard. Booking.com listings for EW: NOT CHECKED.
- **SEG 15–18 Jan card is an estimate** (min 4 on Fri: no card). SEG NYE: kept n 0, wider n 4–5 only. SEG reservations not re-read from Smoobu today (booked status from PriceLabs prices.csv).
- **18–19 Dec engine drop: cause NOT CHECKED** (no edit logged; market data/event change suspected).
- **Comp calendars NOT CHECKED** for 11 kept ids not returned today (P06 3, P14 2, P17 2, SEG 4); all pages HTTP 200, none replaced.
- **Thin samples:** P11 8 Dec kept n 1; P05 7–9 Dec kept n 1; SEG kept n 0–6; P06 kept n 0–6; P17 n 1–3; EW December kept n 1–5.
- **Card factors** for P05/P06 stays where our card was not returned are inferred (0.765/0.900; 0.83/0.900).
- PriceLabs Nearby Listings / Market Dashboard percentiles not re-called today (limit PriceLabs calls). Whether Airbnb comp prices include VAT: NOT CHECKED. P05 Airbnb title change date: NOT CHECKED.
- `market.csv` belongs to the market agent; nothing written to it. P17 not in systems; P08 handback not searched.
