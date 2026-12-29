# Competitor positioning: CENTRAL/NORTH (D = 2026-12-25, Friday, Christmas Day)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: P06 intentional block (numbers only), P14 special setup (numbers only), P08 handback (not searched), Booking.com Visibility Booster, 15% / 20% stay discounts, stacked Booking.com promotions.
- **Comp ids unchanged from 24 Dec; nothing replaced.** All 80 kept comps, peers and own pages returned **HTTP 200** (25 Dec 07:0x–07:1xZ). Ratings that moved: 1399094207699964827 4.61 (41) → 4.62 (42); 1548502477554034012 4.91 (35) → 4.92 (36). **Ours unchanged:** P05 4.74 (43), P06 4.36 (14); SEG, EW13, EW19 "New" (0 reviews).
- **Searches:** 121 public Airbnb map searches (airbnb.co.uk, 957+ result pages), same centres, radii, filters and adults as 16–24 Dec; **0 errors, no bot challenge**; checked **2026-12-25 06:59:53–07:07:35Z** (EW 25–29 / 26–29 / 27–29 Dec added at about 07:20Z).
- **Stays (same dates for comps and us):** defaults Fri 1–Sun 3 Jan (next Fri–Sun), Tue 29–Thu 31 Dec and Tue 5–Thu 7 Jan (midweek), D+30 Fri 22–Sun 24 Jan, plus 18–20 / 19–21 Jan. Key dates: NYE sub-stays 29 Dec–3 Jan, January weekend 8–10 Jan, late January, Valentine 12–16 Feb, **half-term 15–18 Feb**. **New today:** P06 4–30 Jan sub-stays (4–7, 8–12, 11–14, 15–19, 18–21, 22–26, 25–28, 26–29 Jan); EW 25–26 / 25–28 / 25–29 / 26–27 / 26–28 / 26–29 / 27–28 / 27–29 Dec. **Dropped:** stays starting 24 Dec.
- **Price basis:** comps = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours: "obs" = our own Airbnb card in the same search; "est." = card model (EW 0.80 × room + £150 at lead 0, 0.72 × room + £150 from lead 2, both re-confirmed today: 25–28 Dec £680 = 0.80 × £662 + £150; 27–29 Dec £538 = 0.72 × £538 + £150; SEG 0.72 × room + £165; P05 0.765 / 0.9 × room + £195). P11 is Booking.com only → "list" = Smoobu × 1.15 + £149 ÷ n; **Booking.com live NOT CHECKED** (no bot-check bypass). P14 = Smoobu room.
- **Occupancy for `recommend`:** `pl_kpis.csv` 25 Dec (ours / market, next 7 / 30 / 60): SEG 71/65, 83/35, 43/25 · P05 86/64, 63/39, 47/29 · P11 71/57, **27/34**, 23/27 · EW13 **29/60**, 80/38, 67/28 · EW19 86/60, 97/38, 97/28 · P06 57/61, **27/38**, 50/29.
- **PriceLabs calls (read-only, one per message, 6 calls):** (1) `get_user_logs` listing 24–25 Dec, my 7 listings; (2) `get_listing_prices` SEG 29 Dec–2 Jan `reason=true`; (3) `get_listing_prices` EW13 26–28 Dec `reason=true`; (4) `get_listing_neighborhood_market` P06; (5) `get_listing_neighborhood_market` SEG; (6) `get_listing_prices` P05 29 Apr–7 May. No write, sync or nudge call.
- **Smoobu GET (read-only, `rm/smoobu.py`):** `/api/reservations` 20 Dec–28 Feb and `/api/rates` 24 Dec–31 Jan for SEG, EW13, EW19, P06, P05, P11, P14 (dates, channel, created / modified only; no guest fields read out).
- **Rows written:** **3,135 rows** appended to `data/snapshots/2026-12-25/comps.csv` under `flock .comps.csv.lock` (1,970 → 5,105 data rows; 11 fields each, 0 bad widths), tagged `comp-central 2026-12-25`; stay, adults, set, distance, cleaning flag and check time are in `source`. No guest data.

## Overnight: 6 saves on my listings (all deeper cuts), 24 Dec 14:58–15:02Z
`get_user_logs`: **6 `add_custom_pricing` entries, one login (Reyhan), one IP address this time.** No entry on P05, P14 or EW19 since 21 Dec.

| Time (Z) | Listing | Save | Effect in today's prices |
|---|---|---|---|
| 14:58:04 | P11 | 24–25 Dec −2% min 2 | 25 Dec Smoobu £169 (prices.csv 24 Dec £215); one night before booked 26 Dec at min 2 → unsellable |
| 14:58:16 | **P11** | **3–7 Jan −5% → −8% min 2** | 3–7 Jan £768 → **£747 (−£21)** |
| 14:58:54 | P06 | 24–25 Dec −10% → **−18%** min 2 | 25 Dec Smoobu £233 (numbers only) |
| 15:00:19 / :26 | **SEG** | **29 Dec −5% → −8% min 4; 30 Dec −5% → −8% min 3** | NYE 5 n **£2,821 → £2,738 (−£83)**: 608/599/579/525/510 → **580/527/592/526/513** |
| 15:01:59 | **EW13** | **24–26 Dec −8% → −12%, min 3 (fourth save of min 3)** | 26 Dec 211 → 215 (engine rose under it); 27 Dec 227 → 242, 28 Dec 279 → 296 (−2% DSO unchanged) |

- **Wave (b) had a save behind each of my listings:** P11 14:58:16 → push 14:58:33; P06 14:58:54 → 14:59:18; SEG 15:00:26 → 15:00:53; EW13 15:01:59 → 15:02:17 (17–27 s). **Wave (a) on my listings (EW19 07:16:27, P05 07:24:09, P14 07:25:09Z) had no save in my log pull** (24 Dec 00:00Z onwards). Timing against our own reads is for the PriceLabs auditor.
- **SEG reason (refresh 24 Dec 15:00:52Z):** 29 Dec seas −0% / demand +28% / OBA +9% / DSO −8% → 580; 30 Dec −14% / +34% / +9% / −8% → 527; 31 Dec −24% / +57% / +9% / none → 592; 1 Jan −24% / +53% / +9% / −8% → 526; 2 Jan −25% / +51% / +9% / −8% → 513. **Engine without DSOs = 630 / 572 / 592 / 572 / 557 = £2,923** (24 Dec read: £2,974). **Still no Booking Recency line** on any NYE night. `user_price` 594 / 543 / 591 / 526 / 512 again differs from `price` (cause NOT CHECKED).
- **EW13 reason (refresh 24 Dec 15:02:17Z):** 26 Dec seas −15% / demand +3% / OBA −5% / DSO −12% → 215 (min 3); 27 Dec −17% / +7% / −5% / −2% → 242 (min 2); 28 Dec −18% / +31% / −5% / −2% → 296 (min 2). Market occupancy 55 / 56 / 66%.

## Tonight (25 Dec) and the last two nights
- **EW13 24 Dec and 25 Dec: not sold.** Smoobu GET: no reservation touching 24–28 Dec; `/api/rates` 25 Dec available at £205 min 3. **next_7 14% → 29% is the window roll** (PriceLabs window runs D−1 to D+5: 24–30 Dec holds the booked 29–30 Dec = 2/7; a sale on 24 or 25 Dec would read 43%). Own card 25–28 Dec on Airbnb at 07:0xZ (£680 = £226.67/n).
- **P06 25 Dec: not sold** (Smoobu available, £233 after the −18% save; 26 Dec is a one-night hole before the booked 27 Dec at min 2). Own card 25–27 Dec £626 = £313/n = wider P36 / −9% (n 14). Numbers only.
- **P11 25 Dec: not sold** (Smoobu available, £169, min 2, 26 Dec booked → cannot sell).
- **P14 25 Dec: not sold** (£565, min 4). SEG, P05, EW19 25 Dec booked.
- **Other occupancy moves on my listings, all window rolls:** SEG next_7 86 → 71% (booked 23 Dec leaves, open 30 Dec enters); EW19 100 → 86% (open 30 Dec enters); P11 57 → 71% (booked 30 Dec enters); P05 next_30 67 → 63% (booked 23 Dec leaves, open 23 Jan enters). **P06 next_30 90 → 27% / next_60 95 → 50% is a calendar change** (4–30 Jan now `available=True` in prices.csv; Smoobu block from 31 Jan). Smoobu also shows the P06 27 Dec–4 Jan Airbnb reservation **modified 24 Dec 17:50:20 (Smoobu)**; what changed NOT CHECKED.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (key stays) | Rating ours vs kept median; review gap | Booked vs market (pl_kpis 25 Dec) | Supported positioning (`quality_premium`, `recommend`) |
|---|---|---|---|---|---|
| **SEG 3BR** (not mapped) | 11 (0–7) | **NYE (own card, after the 24 Dec −8%):** 29 Dec–3 Jan £427.40 = **P17 / −33% vs 3-bed band** (£636, n 6); 29 Dec–2 Jan P25 / −48% (n 4); 30 Dec–2 Jan P25 / −47%; 30 Dec–3 Jan P25 / −49%; 31 Dec–3 Jan P17 / −48% band, P0 / −30% rated wider (n 1); 1–3 Jan P33 / −54% (n 3). **Kept n 0 on every NYE stay.**<br>**PriceLabs Nearby Listings, 3-bed, date level (room basis, 146 listings):** 580 / 527 / 592 / 526 / 513 sit **between P50 and P75 on 5 of 5 nights** (P50 526 / 510 / 508 / 469 / 396; P75 631 / 632 / 607 / 559 / 516). Market occupancy 76 / 73 / 73 / 66 / 52% vs STLY 76 / 76 / 68 / 61 / 48%.<br>**Jan / Feb:** 24–28 Jan £208.50 = **P0 / −30% kept** (n 6), P29 / −16% wider (n 17); 29 Jan–2 Feb P0 / −31%, P12 / −31%; 12–16 Feb P0 / −29%, P27 / −22%; **half-term 15–18 Feb P0 / −41% (n 2), P40 / −11% (n 15)**. NL date level: **19 of 24 open nights 24 Jan–16 Feb under the 3-bed P50, 0 under P25.** | 0 reviews vs 4.88 (36); −36 | next 7 71% vs 65% (+6); next 30 **83% vs 35%**; next 60 43% vs 25% | q 0 (no rating).<br>**NYE: `recommend(0.71, 0.65)` → hold on the NL date level (P50–P75), raise +5% on the unrated Airbnb band (P17–P33).** The lead fell from +24 to +6 points (window roll), so yesterday's "raise +10%" no longer applies. **Supported: hold; no further cut.** Reyhan's 24 Dec −5% → −8% on 29–30 Dec is not supported by either reading (neither says lower). Smallest correction inside P75 on every night: **29–30 Dec back to −5%** (580 / 527 → 598 / 543) **and 1 Jan −8% → −3%** (526 → 555): **£2,738 → £2,801 (+£63 list, estimate)**. **31 Dec +5% is withdrawn** (592 × 1.05 = 622 > P75 607). Confirm or revert (Corentin), t-scott-ellis-2011 / a-reyhan-2312.<br>**24 Jan–16 Feb: `recommend(0.43–0.83, 0.25–0.35, P0 kept / P12–P40 wider)` → raise +10%.** DSO −4% → +5%: 24 n **£6,409 → about £7,010 (+£601)** (a-reyhan-2011). The engine took another −£187 overnight. |
| **P05 4BR** | 6 (1–5) | **At Reyhan's −8% (own card):** 4–7 Jan £361 = **P0 / −4%** (n 3); 4–11 P33 / −2%; 7–11 P25 / −5%; 8–11 P25 / −3%; 10–12 P25 / −6%; **21–24 / 22–25 P67 / +2%**; 24–27 P33 / −4%; 25–28 P25 / −7%; 25–29 P25 / −6%; 2–6 Feb P50 / +1% (n 2).<br>**12–16 Feb £415.25 = P0 / −31% kept (n 2), P20 / −3% wider (n 5).** Half-term 15–18 Feb not bookable (min 4); kept median £521 (n 5).<br>29–30 Dec gap-blocker card £1,843 (room £2,154; engine +£38). | **4.74 (43)** vs 4.50 (17); +26 | next 7 86% vs 64%; next 30 **63% vs 39%**; next 60 47% vs 29% | `quality_premium` **+0.096**; `recommend` → raise +19.6%, capped at the **+9.6% quality line**.<br>**At 0% DSO (card model):** 4–7 Jan +2.6%, 4–11 +6.1%, 4–12 +6.6%, 7–11 +2.2%, 8–11 +4.0%, 24–27 +2.4%, 25–28 +0.0%, 25–29 +0.8%: **all inside the line.** 21–24 / 22–25 Jan at 0% = +9.8% / +9.7%: **just outside**, so 21–23 Jan hold at −8%.<br>**Supported: 4–9 Jan and 24–28 Jan → 0%: 11 n £4,034 → about £4,385 (+£351 list, estimate; a-reyhan-2012).** Unchanged from 24 Dec.<br>**13–16 Feb: +10% still supported** (t-p05-valentine-2211: −2% → +10%, £1,598 → about £1,794, +£196).<br>**New 29 Apr–8 May booking does not change the call** (see below). |
| **P11 2BR** (Booking.com only) | 12 (4–10) | **List:** 3–5 Jan P25 / −8%; 3–6 P12 / −15%; 4–7 P17 / −9%; 4–11 P25 / −2%; 5–7 P25 / −6%; 6–8 P25 / −5%; 8–11 P25 / −10%; 10–12 P25 / −10%; 11–13 P20 / −7%; 12–14 P33 / −8%; 13–16 P43 / −3%; 14–16 P43 / −3%; 15–18 P43 / −6%; 18–21 P33 / −11%; 22–25 P43 / −7%; 24–27 P50 / −5%; **29 Jan–1 Feb P56 / +6%**; **7–10 Feb P29 / −27%** (wider P53 / +5%); **12–15 Feb P14 / −20%** (wider P36); **half-term 15–18 Feb P20 / −20%** (wider P47). | Booking.com only; kept median 4.66 (39) | next 7 71% vs 57%; **next 30 27% vs 34%**; next 60 23% vs 27% | q 0.<br>**3–24 Jan (next 30, lead −7): `recommend` → fix-listing on every stay, both sets.** No price move supported, **so Reyhan's 3–7 Jan −5% → −8% is not supported: back to −5%, £747 → about £771 (+£24 list)** (a-reyhan-2312 extension; Corentin confirm or revert). The other −5% / −2% DSOs hold.<br>**29 Jan–1 Feb (next 60): hold** (P56–P57).<br>**Feb: `recommend` → raise +5%** on 12–15 and 15–18 Feb (both sets) and 7–10 Feb kept (wider P53 / +5% = hold). Keep the ask **DSO −2% → +3% on 7–16 Feb: 10 n £1,959 → about £2,059 (+£100 list)**; the 11–16 Feb core alone is +£62 if 7–10 Feb is held (a-discount-cut). |
| **EW13 / EW19** (not mapped) | 12 (1–10) | **EW13 open run 25–28 Dec (4 n, room £958; 29 Dec is a check-in day):**<br>25–29 (4 n, tonight) £229.25 obs = P0 / −8% kept (n 1), **P25 / −6% wider** (n 8); adults 4 £259.25 = P0 / −14% wider (n 3).<br>25–28 (3 n) £226.67 obs = P50 / +8% kept (n 2), P62 / +23% wider (n 13); adults 4 £256.67 = P50 / +4%, P33 / −14%.<br>**26–29 (3 n) £230.72 est. = P0 / −29% kept (n 1), P50 / +2% wider (n 12); adults 4 obs £261 = P17 / −18% (n 6).**<br>**27–29 (2 n) £269 obs = P0 / −27% kept (n 1), P50 / +5% wider (n 10); adults 4 £299 = P14 / −15% (n 7).**<br>Blocked by min stay (est.): 26–28 (2 n) £240–258 = kept P50 / −7% to −13% (n 4), wider P60 / +14% to +22% (n 20); 27–28 (1 n) £324–344 = wider P60–P80 / +32–40% (n 10); 28–29 (1 n) not searched.<br>**EW13 3–4 Jan** £297 obs = P90 / +52% wider (n 21); adults 4 £327 = P73 / +8%.<br>**EW13 Feb:** 8–11 £204.33 = P33 / −22% kept, P51 / +4% wider; 12–16 P30 / −24%, P47 / −3%; **half-term 15–18 P22 / −25%, P52 / +1%** (n 93).<br>**EW19 30 Dec £386 = P100 / +24% wider (n 4).** | 0 reviews (both) vs 4.81 (35.5) | next 7 EW13 **29%** / EW19 86% vs 60%; next 30 80% / 97% vs 38%; next 60 67% / 97% vs 28% | q 0.<br>**EW13 26–28 Dec call: `recommend(0.29, 0.60, P0–P62)` → fix-listing on all 12 readings. No further cut is supported, and Reyhan's −8% → −12% on 26 Dec is not asked for by the comps; hold, because 26 Dec now only sells with a 25 or 26 Dec arrival.** All three valid open stays (25–29, 26–29, 27–29) sit at or under the wider P50 with the cut, so price is not what blocks them (0 reviews, "New"). **Min stay is the lever:** 26 Dec min 3 → 2 *together with* 28 Dec min 2 → 1 opens 26–28 (wider P60, kept P50) and the 28–29 night (not searched) without leaving a 28 Dec orphan. Reyhan has saved min 3 four times (latest 24 Dec 15:01:59Z), so **record it as intended or change it** (a-reyhan-2112 / a-eaglewharf-0212). Open run 26–28 Dec room £753. Not quantified.<br>**EW13 3 Jan:** hold (1-night, cleaning-led).<br>**EW13 Feb: `recommend(0.67, 0.28)` → raise +10%; Reyhan's −3% not supported.** Minimum 8–22 Feb −3% → 0%: 15 n **£3,254 → about £3,355 (+£101)**; upper +10% (a-reyhan-2112).<br>**EW19 30 Dec:** `recommend` +5% (P100, n 4). **Hold** (one-night orphan, cleaning-led). |
| **P06 2BR** (numbers only) | 12 (1–9) | 25–27 Dec £313 obs = P36 / −9% wider (n 14). **4–30 Jan, now open:** 4–7 £224 obs = **P14 / −16% kept** (n 7), P26 / −23% wider (n 66); 11–14 £216 = P14 / −27%, P38 / −13%; 15–19 £206.50 = P20 / −30%, P16 / −31%; 18–21 £216 = P25 / −22%, P38 / −16%; 25–28 £251.33 = P12 / −14%, P38 / −12%; 26–29 £253.67 = P11 / −14%, P36 / −15%. 8–12 and 22–26 Jan: own card not returned. | 4.36 (14) vs 4.675 (36.5); −22 (`quality_premium` −0.126) | next 7 57% vs 61%; **next 30 27% vs 38%**; next 60 50% vs 29% | **Numbers only (policy intentional block; no proposal).** See "P06 4–30 Jan" below. |
| **P14 1BR** (numbers only) | 12 (3–8) | Every stay below min stay (3 / 4); room £565/n | Not on Airbnb; kept median 4.825 (24) | 0% vs 51% / 28% / 23% | **£565 = +87% to +128% vs the kept median (£248–£303), +81% to +201% vs wider (£188–£312).** Unsold tonight. Numbers only (policy special setup). |
| P17 1BR | 7 (0–6) | n/a | kept median 4.69 (56) | n/a (second account) | Reference set only (kept medians £158–£194). |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

## The four calls asked for today

**1. EW13 26–28 Dec (see table).** Hold the price; no further cut. Reyhan's −12% on 26 Dec is not supported (fix-listing on every reading), but undoing it 1 day out is not worth the risk. The useful change is min stay: 26 Dec 3 → 2 with 28 Dec 2 → 1. Without it, 26 Dec sells only as 25–29 / 26–29 and 28 Dec only as part of 26–29 / 27–29. Last 1-night reading (27–28) is cleaning-led (wider P60–P80), so a 28–29 release is optional.

**2. SEG NYE (arrival 29 Dec, 4 days).** Hold; do not cut again. Smallest correction: 29–30 Dec −8% → −5% and 1 Jan −8% → −3% = **£2,738 → £2,801 (+£63, estimate)**. That stays inside the 3-bed P75 on 5 of 5 nights (598 / 543 / 592 / 555 / 513 vs P75 631 / 632 / 607 / 559 / 516). Yesterday's 31 Dec +5% and the £2,879 target are **withdrawn**: 31 Dec moved up by itself to £592 and +5% would cross P75. Sample is thin (kept n 0, rated n 0–1, band n 3–6, survivors), so this is the cap. Recency: still no line in the reason, so nothing to switch off on these nights by evidence; the general "recency off" in t-pl-1819dec-0412 is unchanged. Offer stays separate (not stacked). Min stays (29 Dec 4, 30–31 Dec 3, 1–2 Jan 2) leave 29 Dec as a likely orphan if a 30 Dec arrival books; that sits in t-gapfill-2012.

**3. P06 4–30 Jan, now open (numbers only).** PriceLabs now prices these 27 nights as available (prices.csv `available=True`; 24 Dec it was `False`). **They dropped £7,738 → £5,642 (−£2,096, −27.1%) overnight. 12 of 27 nights now sit on the listing minimum price (£200).** Only the 24–25 Dec save is logged, so the drop is the engine (occupancy next_30 90% → 27%), not an edit. Where they sit:
- **NL 2-bed date level (218 listings): 27 of 27 nights under the 2-bed P25** (P25 £236–£251, P50 £296–£312). Market occupancy 18–37% (STLY 13–31%).
- **Airbnb own cards: kept P11–P25, −14% to −30%; wider P16–P38, −12% to −31%** (n 4–9 kept, 66–96 wider). On 24 Dec the 4–7 Jan card was £261 (kept P50 / +4%); today it is £224 (P14 / −16%).
- 29–30 Jan are unsellable arrivals (min 4 into the 31 Jan block), as on 24 Dec. a-p06-reopen-0912 (A) / (B) unchanged; no price proposal (policy).

**4. P05 after the 29 Apr–8 May booking.** It does **not** change the P05 call:
- The stay is 125 days out, outside the 60-day window. next_60 47% (from 48%) and next_30 63% (from 67%) moved by window roll, not by this booking.
- Realised room = (£3,819.12 − £195 cleaning) ÷ 9 = **£402.68/n**. PriceLabs prices for those nights = £5,286 (£587/n, refresh 24 Dec 07:24:08Z, still shown unbooked). Ratio **0.686**. That is consistent with 0.900 (Airbnb lead 29+ layer) × 0.85 (weekly 15%, policy) × 0.90 (long stay 10% from 5 nights, t-p05-los) = 0.689 (within £15). With the 12% early-booking discount instead (a-p05-earlybird) it would be 0.673. Which layers applied: **NOT CHECKED** (Airbnb breakdown not read). This evidence goes to a-airbnb-rules / t-p05-los / a-p05-earlybird; not re-opened here.
- STLY ADR for those dates was £321.90–£396.90, so the booking sits above last year. No comps were searched for April / May.

**PriceLabs Nearby Listings cross-check:** SEG (3-bed, 146 listings) and P06 (2-bed, 218) were read live today. Summary base-price bands: **SEG 3-BR P25 / P50 / P75 / P90 = £310 / £389 / £479 / £683; P06 2-BR £328 / £421 / £529 / £669.** P11, P05 and EW are **carried from 24 Dec** (`market.csv` 24 Dec, not re-read: one call per message, six calls made): P11 2-BR £235 / £289 / £330; P05 4-BR £450 / £569 / £703; EW 1-BR £141 / £173 / £209.

## What changed since 24 Dec (comp-central)
- **Moved by edits** (6 saves, Reyhan, 24 Dec 14:58–15:02Z): SEG NYE −£83 (29–30 Dec −8%); EW13 26 Dec −12% with min 3 re-saved; P11 3–7 Jan −8% (−£21); P06 24–25 Dec −18%.
- **Moved by the engine:**
  - P06 4–30 Jan −27% (calendar now open);
  - SEG 31 Dec 579 → 592 and 24 Jan–16 Feb −£187;
  - EW13 27–28 Dec +7% / +6%;
  - P05 23 Jan +11.5%, 22 Feb −10%;
  - P11 23 Jan −11%, 22 Feb −9%.
- **Moved by our own KPI:** the SEG next_7 lead fell from +24 to +6 points (window roll). The NYE `recommend` turns from raise +10% to hold / +5%.
- **Changed calls:**
  - **SEG NYE:** "revert to 0% DSO, £2,974" becomes **hold, with a smallest correction to £2,801 (+£63)**. 31 Dec +5% is withdrawn.
  - **EW13 Christmas:** 24–26 Dec min 3 → 2 becomes **26 Dec min 3 → 2 with 28 Dec min 1**. The 3-night 26–29 and 2-night 27–29 stays are already sellable.
  - **P11:** new ask to put 3–7 Jan back from −8% to −5% (+£24). Feb unchanged (+£100).
  - **SEG** 24 Jan–16 Feb +£601 (was +£619; engine cuts). **EW13 Feb** +£101 (was +£102).
- **Unchanged:**
  - P05 Jan 0% (+£351);
  - P05 Valentine +10% (+£196);
  - EW13 3 Jan hold;
  - EW19 30 Dec hold;
  - P06 and P14 numbers only.
- **Comp set:** no replacement (80 of 80 pages HTTP 200). Two comps gained one review each.
- **Yesterday's comp-central asks** (source `get_user_logs`, 6 entries, none matching an ask):
  - EW13 min 3 → 2: **not applied, min 3 re-saved again**.
  - EW13 28 Dec min 1: **not applied**.
  - EW13 Feb 0%: **not applied**.
  - SEG NYE revert: **not applied, cut further**.
  - SEG 24 Jan–16 Feb: **not applied**.
  - P11 Feb: **not applied**.
  - P05 Jan / Valentine: **not applied**.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-25 06:59:53–07:07:35Z (EW 25–29 / 26–29 / 27–29 Dec about 07:20Z).
- Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps come from each listing page (25 Dec). "n/a" = not returned in the search (booked or filtered).
- Every priced row is in `data/snapshots/2026-12-25/comps.csv` (tag `comp-central 2026-12-25`), with URL, stay, adults and check time in `source`.
- EW4 = the EW kept set at adults 4.
- Room totals come from prices.csv 25 Dec. Rooms for 25 Dec come from Smoobu GET `/api/rates` (EW13 £205, P06 £233, P11 £169, P14 £565), because prices.csv starts on 26 Dec.

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 25 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sat 2 Jan (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Sun 24 Jan–Wed 27 Jan (3n) | Sun 24 Jan–Thu 28 Jan (4n) | Fri 29 Jan–Tue 2 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (49) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £223 | £244 | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £277 | n/a | £292 | £296 | £355 | £269 | £257 | £306 | £338 | n/a | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £326 | £378 | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.92 (36) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £303 | £303 | £344 | £281 | £270 | £300 | £336 | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (384) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.83 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £362 | n/a | £374 | £374 | £476 | n/a | £346 | £346 | £352 | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.71 (62) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | £350 | £350 | £350 | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £444 | £484 | £484 | n/a | £453 | n/a | £438 | £438 | £453 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (92) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £282 | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £319 (2) | £444 (1) | £338 (4) | £338 (4) | £355 (3) | £324 (4) | £298 (6) | £346 (7) | £344 (6) | £410 (2) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | – (0) | – (0) | – (0) | – (0) | – (0) | £633 (1) | – (0) | £165 (9) | £224 (5) | £262 (13) | £211 (15) | £341 (8) | £275 (19) | £250 (17) | £344 (16) | £311 (15) | £275 (15) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £1,002 (3) | £842 (4) | £636 (6) | £853 (4) | £842 (4) | £853 (6) | £1,002 (3) | £284 (20) | £300 (16) | £292 (24) | £292 (26) | £362 (18) | £303 (35) | £313 (36) | £368 (35) | £338 (37) | £302 (36) | |
| **SEG: room total (status)** | | | | £1,107 (not bookable (min 4 on arrival)) | £2,225 (open) | £2,738 (open) | £1,645 (open) | £2,158 (open) | £1,631 (open) | £1,039 (open) | £728 (not open (Booked)) | £693 (not open (Booked)) | £628 (not open (Booked)) | £634 (not open (Booked)) | £758 (not open (Booked)) | £690 (not bookable (min 4 on arrival)) | £928 (open) | £1,092 (open) | £1,122 (open) | £785 (open) | PriceLabs/Smoobu prices.csv 25 Dec |
| **SEG: comparable /n** | | | | – | £442 obs | £427 obs | £450 obs | £430 obs | £447 obs | £457 obs | – | – | – | – | – | – | £208 obs | £238 obs | £243 obs | £244 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 / -30% | P0 / -31% | P0 / -29% | P0 / -41% | |
| SEG: pct / vs wider | | | | – | – | – | – | – | P0 / -30% | – | – | – | – | – | – | – | P29 / -16% | P12 / -31% | P27 / -22% | P40 / -11% | |
| SEG: pct / vs 3-bed band | | | | – | P25 / -48% | P17 / -33% | P25 / -47% | P25 / -49% | P17 / -48% | P33 / -54% | – | – | – | – | – | – | P14 / -33% | P6 / -35% | P14 / -28% | P22 / -19% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 25 Dec | Tue 29 Dec–Wed 30 Dec (1n) | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Mon 4 Jan–Tue 12 Jan (8n) | Tue 5 Jan–Thu 7 Jan (2n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Thu 28 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Tue 2 Feb–Sat 6 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | n/a | n/a | n/a | £377 | £331 | £327 | £417 | £357 | £377 | £434 | £450 | £450 | n/a | n/a | n/a | n/a | £410 | £390 | £427 | n/a | £438 | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | £466 | £367 | £321 | £317 | £408 | £347 | £367 | £424 | £391 | £391 | £351 | £391 | £351 | £351 | £351 | £331 | n/a | £516 | £521 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | n/a | n/a | n/a | £383 | £364 | £362 | £400 | £375 | £383 | £400 | £400 | £400 | £383 | £400 | £383 | £383 | £383 | £375 | £375 | n/a | £383 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.89 (37) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £455 | £455 | n/a | £529 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £680 | £714 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £540 | £567 | £568 | £582 | £622 | £564 | £501 | £507 | £502 | n/a | n/a | £555 | added 18 Nov |
| **Kept median (n)** | | | | – (0) | – (0) | £466 (1) | £377 (3) | £331 (3) | £327 (3) | £408 (3) | £366 (4) | £380 (4) | £428 (4) | £450 (5) | £425 (4) | £383 (3) | £400 (3) | £383 (3) | £383 (3) | £396 (4) | £382 (4) | £401 (2) | £598 (2) | £521 (5) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | – (0) | – (0) | £454 (2) | £380 (6) | £348 (6) | £344 (6) | £402 (6) | £375 (7) | £380 (8) | £402 (7) | £405 (8) | £395 (8) | £383 (7) | £400 (7) | £383 (7) | £367 (8) | £367 (10) | £353 (10) | £427 (3) | £430 (5) | £440 (9) | |
| **P05: room total (status)** | | | | £2,154 (open) | £2,744 (not open (Booked (Check-In))) | £1,035 (not open (Booked)) | £1,160 (open) | £2,724 (open) | £3,117 (open) | £759 (not bookable (min 3 on arrival)) | £1,564 (open) | £1,190 (open) | £795 (open) | £756 (not open (Booked)) | £764 (not open (Booked)) | £1,210 (open) | £813 (not bookable (min 3 on arrival)) | £1,149 (open) | £1,003 (open) | £1,016 (open) | £1,376 (open) | £1,577 (open) | £1,628 (open) | £1,177 (not bookable (min 4 on arrival)) | PriceLabs/Smoobu prices.csv 25 Dec |
| **P05: comparable /n** | | | | £1,843 obs | – | – | £361 obs | £326 obs | £322 obs | – | £348 obs | £369 obs | £402 obs | – | – | £392 obs | – | £392 obs | £366 obs | £370 obs | £358 obs | £404 obs | £415 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | – | P0 / -4% | P33 / -2% | P33 / -1% | – | P25 / -5% | P25 / -3% | P25 / -6% | – | – | P67 / +2% | – | P67 / +2% | P33 / -4% | P25 / -7% | P25 / -6% | P50 / +1% | P0 / -31% | – | |
| P05: pct / vs wider | | | | – | – | – | P17 / -5% | P33 / -6% | P33 / -6% | – | P29 / -7% | P38 / -3% | P43 / -0% | – | – | P57 / +2% | – | P57 / +2% | P50 / -0% | P50 / +1% | P50 / +2% | P33 / -5% | P20 / -3% | – | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 25 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Tue 5 Jan–Thu 7 Jan (2n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Thu 14 Jan–Sat 16 Jan (2n) | Fri 15 Jan–Mon 18 Jan (3n) | Mon 18 Jan–Wed 20 Jan (2n) | Mon 18 Jan–Thu 21 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Fri 29 Jan–Mon 1 Feb (3n) | Sun 7 Feb–Wed 10 Feb (3n) | Fri 12 Feb–Mon 15 Feb (3n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | n/a | n/a | n/a | £272 | £272 | n/a | £296 | £296 | £272 | £306 | n/a | £316 | n/a | £316 | £292 | £316 | n/a | £316 | £316 | £292 | £292 | n/a | £445 | £441 | £397 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (187) | n/a | £412 | £325 | £288 | £247 | n/a | £262 | £262 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £262 | n/a | £262 | £262 | £247 | £247 | £260 | £250 | £294 | n/a | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | n/a | n/a | £262 | £237 | £237 | £210 | £262 | £262 | n/a | £272 | £282 | £282 | £258 | £282 | n/a | £294 | n/a | £306 | £306 | £281 | £281 | £281 | £410 | £406 | n/a | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | n/a | £512 | £362 | £317 | n/a | n/a | £288 | n/a | £300 | £288 | n/a | £288 | £267 | n/a | £367 | £438 | £417 | £438 | £438 | n/a | n/a | £417 | £367 | £367 | n/a | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | n/a | £257 | £252 | £221 | £208 | £180 | £232 | £232 | n/a | £241 | £250 | £250 | £225 | £250 | £254 | £292 | £268 | £292 | n/a | £381 | £336 | £382 | £410 | £406 | £362 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.73 (15) | n/a | £546 | £408 | £332 | £240 | £206 | £270 | £270 | n/a | £270 | n/a | £315 | £330 | £360 | £330 | £360 | £330 | £360 | n/a | £330 | £330 | £330 | n/a | n/a | £330 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | n/a | n/a | £262 | £242 | £242 | £198 | £262 | £262 | £242 | £262 | £262 | n/a | £242 | £262 | n/a | £262 | £242 | £262 | £262 | £242 | £242 | £242 | £342 | £342 | £342 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.4 (68) | n/a | n/a | £112 | £118 | n/a | n/a | £141 | n/a | n/a | n/a | n/a | £141 | £144 | £151 | £141 | £126 | £127 | £141 | n/a | n/a | n/a | £141 | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £163 | £160 | £160 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £151 | n/a | n/a | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £102 | n/a | n/a | n/a | n/a | n/a | n/a | £163 | n/a | n/a | n/a | n/a | £176 | £135 | £198 | n/a | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.59 (44) | n/a | £382 | £190 | n/a | n/a | n/a | n/a | n/a | £192 | £195 | n/a | £173 | £178 | n/a | £207 | £173 | £163 | £173 | n/a | n/a | £185 | n/a | £229 | £232 | £239 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | n/a | n/a | £270 | £270 | n/a | £270 | n/a | £270 | n/a | £270 | £270 | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | – (0) | £412 (5) | £262 (8) | £257 (8) | £241 (6) | £202 (4) | £262 (8) | £262 (8) | £257 (4) | £266 (8) | £262 (5) | £270 (9) | £242 (7) | £270 (7) | £254 (7) | £281 (10) | £255 (6) | £281 (10) | £288 (6) | £281 (7) | £264 (8) | £260 (9) | £367 (7) | £367 (7) | £342 (5) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £386 (6) | £412 (11) | £252 (33) | £240 (36) | £240 (35) | £218 (24) | £260 (36) | £262 (29) | £266 (38) | £260 (41) | £251 (34) | £239 (37) | £248 (42) | £265 (31) | £270 (39) | £253 (39) | £235 (40) | £262 (38) | £288 (29) | £268 (44) | £236 (51) | £263 (44) | £254 (40) | £340 (36) | £293 (40) | |
| **P11: room total (status)** | | | | £591 (not open (Booked)) | £559 (not open (Booked)) | £292 (open) | £442 (open) | £441 (open) | £1,069 (open) | £298 (open) | £305 (open) | £471 (open) | £286 (open) | £293 (open) | £304 (open) | £480 (open) | £327 (open) | £495 (open) | £297 (not bookable (min 3 on arrival)) | £460 (open) | £315 (not bookable (min 3 on arrival)) | £367 (not bookable (min 3 on arrival)) | £550 (open) | £526 (open) | £589 (open) | £568 (open) | £631 (open) | £587 (open) | PriceLabs/Smoobu prices.csv 25 Dec |
| **P11: comparable /n** | | | | – | – | £242 list | £219 list | £219 list | £197 list | £246 list | £250 list | £230 list | £239 list | £243 list | £249 list | £234 list | £263 list | £239 list | – | £226 list | – | – | £260 list | £251 list | £275 list | £267 list | £292 list | £275 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | – | P25 / -8% | P12 / -15% | P17 / -9% | P25 / -2% | P25 / -6% | P25 / -5% | P25 / -10% | P25 / -10% | P20 / -7% | P33 / -8% | P43 / -3% | P43 / -3% | P43 / -6% | – | P33 / -11% | – | – | P43 / -7% | P50 / -5% | P56 / +6% | P29 / -27% | P14 / -20% | P20 / -20% | |
| P11: pct / vs wider | | | | – | – | P48 / -4% | P39 / -8% | P31 / -9% | P29 / -10% | P42 / -6% | P31 / -5% | P24 / -13% | P41 / -8% | P47 / -3% | P54 / +4% | P40 / -6% | P48 / -1% | P28 / -11% | – | P42 / -4% | – | – | P39 / -3% | P59 / +7% | P57 / +5% | P53 / +5% | P36 / -14% | P47 / -6% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 25 Dec | Fri 25 Dec–Sat 26 Dec (1n) | Fri 25 Dec–Mon 28 Dec (3n) | Fri 25 Dec–Tue 29 Dec (4n) | Sat 26 Dec–Sun 27 Dec (1n) | Sat 26 Dec–Mon 28 Dec (2n) | Sat 26 Dec–Tue 29 Dec (3n) | Sun 27 Dec–Mon 28 Dec (1n) | Sun 27 Dec–Tue 29 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Mon 4 Jan (1n) | Tue 5 Jan–Thu 7 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Mon 8 Feb–Thu 11 Feb (3n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | £238 | £240 | £250 | £449 | £347 | £325 | n/a | £368 | £400 | n/a | n/a | n/a | £296 | n/a | n/a | n/a | n/a | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | n/a | £262 | £262 | £262 | £252 | £247 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | £225 | £179 | n/a | £220 | £188 | n/a | £222 | n/a | n/a | n/a | n/a | n/a | £110 | £122 | £124 | £138 | n/a | £135 | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £171 | £171 | £188 | £152 | £192 | £175 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £265 | n/a | n/a | £265 | £205 | n/a | £270 | n/a | n/a | n/a | n/a | £293 | n/a | £185 | £187 | £189 | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £280 | £280 | £280 | n/a | £270 | £265 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £192 | £178 | n/a | £194 | £188 | £191 | £189 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | n/a | n/a | n/a | n/a | £350 | n/a | n/a | n/a | n/a | n/a | £292 | n/a | £292 | £292 | £292 | £292 | £283 | £273 | £283 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £430 | n/a | £266 | n/a | n/a | £298 | n/a | £293 | £298 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £324 | £324 | £324 | n/a | £337 | £350 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £252 | £275 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £260 | £260 | £260 | £260 | £315 | £307 | £315 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £199 | £237 | £237 | £237 | £231 | n/a | £231 | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £176 | £176 | n/a | £176 | £206 | £176 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (4) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £238 (3) | £210 (2) | £250 (1) | £265 (3) | £276 (4) | £325 (1) | £246 (2) | £368 (1) | £400 (1) | – (0) | £361 (2) | £292 (2) | £266 (7) | £260 (9) | £261 (8) | £260 (9) | £261 (6) | £259 (10) | £275 (9) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £225 (21) | £184 (13) | £245 (8) | £195 (16) | £210 (20) | £227 (12) | £246 (10) | £256 (10) | £328 (9) | £312 (4) | £256 (15) | £195 (21) | £213 (72) | £192 (72) | £192 (71) | £194 (61) | £196 (90) | £202 (99) | £203 (93) | |
| Wider 1-bed only (n) | | | | £150 (12) | £172 (10) | £233 (5) | £185 (12) | £190 (14) | £194 (8) | £195 (5) | £216 (7) | £308 (4) | – (0) | £205 (7) | £143 (13) | £142 (38) | £145 (35) | £145 (35) | £159 (33) | £159 (48) | £170 (55) | £166 (39) | |
| **EW13: room total (status)** | | | | £205 (not bookable (min 3 on arrival)) | £662 (open) | £958 (open) | £215 (not bookable (min 3 on arrival)) | £457 (not bookable (min 3 on arrival)) | £753 (open) | £242 (not bookable (min 2 on arrival)) | £538 (open) | £612 (not open (Booked/Booked (Check-In))) | £305 (not open (Booked)) | £577 (not open (Booked)) | £204 (open) | £385 (not open (Booked)) | £472 (not open (Booked)) | £477 (not open (Booked)) | £485 (not open (Booked)) | £642 (open) | £880 (open) | £648 (open) | PriceLabs/Smoobu prices.csv 25 Dec |
| **EW13: comparable /n** | | | | – | £227 obs | £229 obs | – | – | £231 est. | – | £269 obs | – | – | – | £297 obs | – | – | – | – | £204 obs | £196 obs | £206 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | P50 / +8% | P0 / -8% | – | – | P0 / -29% | – | P0 / -27% | – | – | – | P100 / +2% | – | – | – | – | P33 / -22% | P30 / -24% | P22 / -25% | |
| EW13: pct / vs wider | | | | – | P62 / +23%; 1-bed +32% | P25 / -6%; 1-bed -2% | – | – | P50 / +2%; 1-bed +19% | – | P50 / +5%; 1-bed +24% | – | – | – | P90 / +52%; 1-bed +108% | – | – | – | – | P51 / +4%; 1-bed +28% | P47 / -3%; 1-bed +16% | P52 / +1%; 1-bed +24% | |
| **EW19: room total (status)** | | | | no price data | no price data | no price data | £270 (not open (Booked)) | £531 (not open (Booked)) | £851 (not open (Booked)) | £261 (not open (Booked)) | £581 (not open (Booked)) | £685 (not open (Booked)) | £327 (open) | £615 (not open (Booked)) | £215 (not open (Booked)) | £403 (not open (Booked)) | £464 (not open (Booked)) | £469 (not open (Booked)) | £479 (not open (Booked)) | £795 (not open (Booked)) | £1,089 (not open (Booked)) | £800 (not open (Booked)) | PriceLabs/Smoobu prices.csv 25 Dec |
| **EW19: comparable /n** | | | | – | – | – | – | – | – | – | – | – | £386 obs | – | – | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| EW19: pct / vs wider | | | | – | – | – | – | – | – | – | – | – | P100 / +24% | – | – | – | – | – | – | – | – | – | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 25 Dec | Fri 25 Dec–Mon 28 Dec (3n) | Fri 25 Dec–Tue 29 Dec (4n) | Sat 26 Dec–Sun 27 Dec (1n) | Sat 26 Dec–Mon 28 Dec (2n) | Sat 26 Dec–Tue 29 Dec (3n) | Sun 27 Dec–Mon 28 Dec (1n) | Sun 27 Dec–Tue 29 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | £270 | £280 | £479 | £377 | £355 | £487 | £398 | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £341 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | £179 | n/a | £220 | £188 | n/a | £222 | n/a | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £224 | n/a | £305 | £245 | n/a | £310 | n/a | n/a | £333 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | £330 | n/a | n/a | £350 | n/a | n/a | n/a | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (4) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £247 (4) | £280 (1) | £305 (3) | £298 (4) | £355 (1) | £310 (3) | £398 (1) | – (0) | £337 (2) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £297 (9) | £301 (3) | £329 (8) | £324 (12) | £320 (6) | £350 (8) | £354 (7) | £312 (4) | £302 (11) | |
| **EW13@4: room total (status)** | | | | £662 (open) | £958 (open) | £215 (not bookable (min 3 on arrival)) | £457 (not bookable (min 3 on arrival)) | £753 (open) | £242 (not bookable (min 2 on arrival)) | £538 (open) | £305 (not open (Booked)) | £204 (open) | PriceLabs/Smoobu prices.csv 25 Dec |
| **EW13@4: comparable /n** | | | | £257 obs | £259 obs | – | – | £261 obs | – | £299 obs | – | £327 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | P50 / +4% | P0 / -7% | – | – | P0 / -26% | – | P0 / -25% | – | P0 / -3% | |
| EW13@4: pct / vs wider | | | | P33 / -14%; 1-bed +15% | P0 / -14%; 1-bed -7% | – | – | P17 / -18%; 1-bed +5% | – | P14 / -15%; 1-bed -25% | – | P73 / +8%; 1-bed -3% | |
| **EW19@4: room total (status)** | | | | no price data | no price data | £270 (not open (Booked)) | £531 (not open (Booked)) | £851 (not open (Booked)) | £261 (not open (Booked)) | £581 (not open (Booked)) | £327 (open) | £215 (not open (Booked)) | PriceLabs/Smoobu prices.csv 25 Dec |
| **EW19@4: comparable /n** | | | | – | – | – | – | – | – | – | £416 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | |
| EW19@4: pct / vs wider | | | | – | – | – | – | – | – | – | P100 / +33% | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 25 Dec | Fri 25 Dec–Sun 27 Dec (2n) | Sat 26 Dec–Sun 27 Dec (1n) | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Fri 8 Jan–Tue 12 Jan (4n) | Mon 11 Jan–Thu 14 Jan (3n) | Fri 15 Jan–Tue 19 Jan (4n) | Mon 18 Jan–Thu 21 Jan (3n) | Fri 22 Jan–Tue 26 Jan (4n) | Mon 25 Jan–Thu 28 Jan (3n) | Tue 26 Jan–Fri 29 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | n/a | £409 | n/a | n/a | £238 | n/a | £260 | £284 | £260 | n/a | £260 | £260 | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | n/a | n/a | n/a | n/a | £296 | £296 | £296 | £296 | £296 | £296 | n/a | £296 | Superhost |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.62 (42) | n/a | n/a | n/a | n/a | n/a | £291 | £295 | n/a | n/a | n/a | £302 | £304 | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | n/a | n/a | £266 | n/a | n/a | n/a | n/a | £264 | £266 | £268 | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | n/a | £421 | £403 | £475 | £565 | n/a | £565 | £583 | £583 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | £402 | n/a | n/a | £373 | £420 | £311 | £324 | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | n/a | £456 | £444 | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.68 (31) | n/a | n/a | n/a | £376 | £234 | £255 | n/a | n/a | n/a | £281 | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | £666 | n/a | n/a | £319 | £307 | £325 | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £294 | £301 | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | n/a | n/a | n/a | n/a | £214 | £205 | £214 | £205 | £214 | £205 | £214 | £214 | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| [1334694419968887033](https://www.airbnb.co.uk/rooms/1334694419968887033) | 0.49 | 2/5 | 4.68 (56) | n/a | n/a | n/a | n/a | n/a | n/a | £294 | n/a | n/a | £290 | £294 | £294 | Luxury 2-bed (title); ADDED 22 Dec replacing 854346637654279747 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £409 (1) | £666 (1) | £376 (1) | £266 (7) | £308 (8) | £295 (7) | £296 (5) | £278 (4) | £290 (7) | £294 (8) | £296 (9) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £345 (14) | £455 (10) | £535 (6) | £467 (18) | £289 (66) | £271 (79) | £248 (96) | £300 (75) | £256 (82) | £298 (80) | £285 (94) | £300 (94) | |
| **P06: room total (status)** | | | | £537 (open) | £304 (not bookable (min 2 on arrival)) | £782 (not open (Booked)) | £770 (not open (Booked)) | £631 (open) | £814 (open) | £600 (open) | £806 (open) | £600 (open) | £866 (open) | £627 (open) | £635 (open) | PriceLabs/Smoobu prices.csv 25 Dec |
| **P06: comparable /n** | | | | £313 obs | – | – | – | £224 obs | – | £216 obs | £206 obs | £216 obs | – | £251 obs | £254 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | – | – | – | P14 / -16% | – | P14 / -27% | P20 / -30% | P25 / -22% | – | P12 / -14% | P11 / -14% | |
| P06: pct / vs wider | | | | P36 / -9% | – | – | – | P26 / -23% | – | P38 / -13% | P16 / -31% | P38 / -16% | – | P38 / -12% | P36 / -15% | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 25 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | n/a | n/a | £178 | n/a | £178 | £178 | £252 | £252 | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | £278 | £302 | £278 | n/a | n/a | £278 | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (21) | n/a | £334 | £284 | n/a | n/a | £284 | £284 | £284 | £284 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | n/a | £248 | £248 | £248 | n/a | n/a | £248 | £248 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | £302 | £248 | £248 | £248 | £248 | £248 | £248 | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.72 (29) | n/a | n/a | n/a | n/a | n/a | n/a | £264 | £264 | £264 | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | n/a | £308 | £308 | £308 | n/a | n/a | n/a | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (23) | n/a | £206 | n/a | £203 | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | n/a | n/a | £200 | £225 | £200 | £212 | £200 | £200 | £225 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | n/a | n/a | £264 | £259 | £259 | £259 | n/a | £259 | £259 | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | – (0) | £302 (3) | £248 (7) | £248 (7) | £248 (7) | £253 (6) | £252 (5) | £256 (8) | £256 (8) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £312 (1) | £292 (6) | £236 (18) | £248 (17) | £188 (23) | £240 (18) | £222 (21) | £223 (25) | £248 (21) | |
| **P14: room total (status)** | | | | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | PriceLabs/Smoobu prices.csv 25 Dec |
| **P14: comparable /n** | | | | – | – | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 25 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.5 (22) | n/a | £186 | £142 | £148 | £156 | £156 | £176 | £176 | £176 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (56) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a | £242 | £194 | £194 | £194 | £194 | £194 | n/a | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.86 (95) | n/a | n/a | £162 | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (70) | n/a | n/a | n/a | n/a | £150 | £168 | £170 | £177 | £187 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.43 (175) | n/a | n/a | £80 | n/a | £82 | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.74 (34) | n/a | £194 | £162 | £176 | £162 | n/a | £162 | n/a | £176 | none listed |
| **Kept median (n)** | | | | – (0) | £194 (3) | £162 (5) | £176 (3) | £158 (6) | £168 (3) | £173 (4) | £176 (2) | £182 (4) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £286 (1) | £235 (8) | £133 (10) | £124 (9) | £127 (14) | £153 (8) | £154 (11) | £150 (11) | £176 (9) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (no bot-check bypass). P11 is compared at list (Smoobu × 1.15 + £149 ÷ n), before derived plans and stacked promotions. SEG Booking.com NOT CHECKED.
- **P06 27 Dec–4 Jan Airbnb reservation modified 24 Dec 17:50:20 (Smoobu):** what changed NOT CHECKED.
- **P05 29 Apr–8 May:** which Airbnb layers make up the 0.686 ratio NOT CHECKED (breakdown not read). The PriceLabs prices used are from a refresh (24 Dec 07:24:08Z) that still shows the nights unbooked. No April / May comps were searched.
- **Market:** SEG and P06 were read live. P11, P05 and EW market figures are carried from the 24 Dec market.csv.
- **No `reason` call on:** P06 4–30 Jan (the −27% is attributed to the engine because no save is logged; factor split NOT CHECKED), P11 3–7 Jan, or SEG 24 Jan–16 Feb. SEG `user_price` vs `price` difference: NOT CHECKED.
- **EW13 28–29 Dec 1-night:** not searched.
- **Own card not returned:** EW13 26–29 Dec at adults 2 (est. used); P06 8–12 and 22–26 Jan.
- **Thin samples:**
  - SEG NYE: kept n 0, rated n 0–1, band n 3–6 (unrated survivors).
  - EW13 25–29 Dec: kept n 1–2.
  - P05: kept n 1–5 (Valentine n 2).
  - EW19 30 Dec: wider n 4.
  - SEG half-term: kept n 2.
- **Survivor bias:** comps are whatever is still bookable on 25 Dec. This matters most for SEG NYE and EW13 Christmas.
- **Estimates:** all £ impacts (list room, before channel layers and stay discounts). Also the EW13 26–28 / 27–28 Dec cards at 0.72–0.80 × room + £150, and the extra guest fee of about £30/night at 4 adults (from card differences).
- **Not covered:**
  - P17: no PriceLabs/Smoobu listing in this account.
  - P11, P14 and P17 have no own Airbnb pin.
  - Whether Airbnb comp prices include VAT: NOT CHECKED.
  - PriceLabs Competitor Listings are not enabled, so RGI cannot be measured.
