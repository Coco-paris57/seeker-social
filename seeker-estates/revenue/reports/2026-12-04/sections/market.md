# Market & demand calendar: run D = 2026-12-04 (window 4 Dec 2026 – 4 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: the intentional blocks on P02/P03/P06/P07 (P06 numbers only), the P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), the 15% / 20% stay discounts, Visibility Booster, the +15% Booking.com markup and the derived rate plans. **P12: policy still says "last managed night 13 Dec … unless anything changes". Today's data say something changed (section 3), so I report P12 two ways: handback-aware and continuing.**
- **PriceLabs calls today.** All read-only, made one per message, with no write tool used, between 07:19 and 07:35Z:
  - `get_neighbourhood_data` (detail, future prices and occupancy) for 2699998 (P12), 3166592 (P05), 3562176 (P04), 3547481 (P20), 3064196 (P11), 3288517 (P06), 3064856 (P13), 3593000 (N1), 3588993 and 3320302 (P01). Each one was checked: listing_id matches, `all_operations_ok=true`, source NL, and 540 stay dates from 7 Jun 2026. Each was saved to `scratchpad/m04/neigh_<id>.json`.
  - `get_user_logs` (listing, 3–4 Dec): 16 entries.
  - `get_pms_reservations` (smoobu, 2699998, booked 2–4 Dec): dates, channel and amounts only.
  - `get_listing_prices`: 3547481 for 17–19 Dec with `reason=true`, and 3166592 for 30 Jan – 28 Feb.
- **`market.csv`:** `data/snapshots/2026-12-04/market.csv` did not exist. Under `.market.csv.lock` I copied it forward from 3 Dec; the md5 of the first 146 lines matches the 3 Dec file (`080e9598…`). I then appended **11 rows** (the same 9 compsets plus N1 1 BR and 2 BR), giving **157 lines** (`scratchpad/m04/wmarket04.py`).
- **Prices:** `prices.csv` for 4 Dec, column `pricelabs_price`, covers **5 Dec – 2 Feb**. "yday" means the 3 Dec `prices.csv`. February values are the neighbourhood `final_price`; for P05 they were checked against live `get_listing_prices`, which gives the same numbers. Smoobu = PriceLabs on every non-P12 night quoted below. **P12 Smoobu is 0.95× PriceLabs** (see 3a).
- **Occ Δ** = daily `market_occupancy` minus `market_occupancy_stly`, in points. Effect thresholds: compression ≥ +5, soft ≤ −2.
- **"est. matched"** = mixed daily P50 × (summary bedroom P50 ÷ mean mixed daily P50 over 4 Dec – 2 Jan). Today's factors (`fac04.txt`): P04 1.05, P13 0.86, P11 1.04, P05 1.15, P20 1.11, P12 0.90, 3588993 0.96, P06 0.96, N1 1 BR 0.88 / 2 BR 1.34. **All est. matched values are estimates.**
- **Fortnight method unchanged.** `analyse04.py` is `analyse03.py` with only the cut-off moved to 5 Dec, the first date in `prices.csv`. `cmp04.py` is `cmp03.py` with its cut-offs moved one day. Outputs are in `scratchpad/m04/`: `out04.txt`, `cmp04.txt`, `extra04.txt`, `ew04.txt`, `win04.txt`, `summ04.txt` and `f1819.txt`.

## 1. Submarket table
- Price columns are P25 / P50 / P75 / P90 (n), from the 4 Dec `market.csv` rows (columns `p25`–`p90`: PriceLabs Nearby Listings `summary_table`, matched on bedroom count).
- Mkt occ 30/60 is `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 4 Dec).
- Our occ is `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (3 Dec) | P25 / **P50 / P75** / P90 £ (n) | P50 3 Dec | Our occ 30/60 |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 7EH | 13 / 19 Eagle Wharf (unmapped) | **1** | 53 / 36% (53 / 36) | 139 / **173 / 213** / 249 (187) | 172 | 27 / 13%; 33 / 17% |
| same, 2-bed band (reference) | | 2 | 53 / 36% | 225 / **264 / 303** / 330 (43) | 263 | – |
| Camden | P11 | 2 | 50 / 34% | 234 / **295 / 329** / 375 (175) | 295 | 67 / 35% |
| Shepherd's Bush | P13 | 2 | 49 / 32% | 184 / **214 / 267** / 354 (113) | 214 | 67 / 35% |
| St John's Wood (4 BR) | P05 | 4 | 52 / 36% | 450 / **567 / 696** / 1,214 (96) | 564 | 80 / 47% |
| St John's Wood NW8 (3 BR) | 3588993 Scott Ellis (unmapped) | 3 | 48 / 30% | 312 / **380 / 483** / 648 (142) | 376 | 50 / 25% |
| Barking | P04 | 2 | 27 / 17% | 141 / **172 / 211** / 248 (91) | 171 | 63 / 35% |
| Canary Wharf | P20 | 2 | 41 / 27% | 216 / **254 / 317** / 420 (148) | 253 | 80 / 40% |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 41 / 27% | 220 / **263 / 332** / 433 (144) | 261 | 100 / 100%* |
| **Mile End (handback status disputed, see 3a)** | P12 | 2 | **47** / 31% (46 / 31) | 163 / **203 / 234** / 293 (121) | 204 | **27 / 20%** (yday 70 / 85%*) |
| Marylebone (numbers only) | P06 | 2 | 52 / 35% (51 / 35) | 322 / **417 / 534** / 699 (211) | 415 | 90 / 95%* |
| Primrose Hill (numbers only) | P14 | 1 | 47 / 30% (`pl_kpis` only) | no row | – | 0 / 0% |
| Greenwich / Islington, Hanger Lane / Woolwich, Ladbroke Grove, Bayswater | P09 / P08, P10 / P07, P02, P03 | – | `pl_kpis` only | no row | – | * |

\* Inflated by a handback or a block. **P12's own occupancy fell from 70 / 85% to 27 / 20%** because 14 Dec – 27 Jan changed from Blocked to open.

**Markets were flat overnight.** Bedroom P50s moved −£1 to +£4 (3588993 +£4, P05 +£3). Market occ 30 moved 0 to +1 point.

### Demand by submarket and period (neighbourhood daily data, 4 Dec pull)
Each cell gives mean market occ, mean Δ vs STLY, and mean mixed P50. [pk] is the occupancy change vs the 3 Dec pull.

| Submarket (ref) | 5–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb |
|---|---|---|---|---|
| N1 Hoxton/Islington 0–2 BR (Eagle Wharf) | 58.5% (+2.9), £191 [+1.5] | 53.3% (−3.2), £212 [−0.6] | 22.0% (−0.5), £171 | 12.2% (**−6.6**), £174 |
| Camden (P11) | 46.2% (−1.5), £264 [−0.2] | 52.0% (−4.2), £331 [+1.2] | 18.7% (+3.8), £203 | 14.3% (+6.8), £225 |
| Shepherd's Bush (P13) | 50.0% (+6.8), £234 [+0.3] | **62.6% (+11.4)**, £292 [−0.8] | 15.4% (+3.1), £200 | 9.5% (+3.8), £207 |
| St John's Wood 3–5 BR (P05) | 50.8% (+0.1), £460 [+0.6] | 59.4% (+0.1), £587 | 21.0% (+4.8), £352 | 14.9% (+5.9), £369 |
| NW8 2–4 BR (3588993) | 48.7% (+7.1), £373 | 54.7% (−1.6), £465 | 15.6% (+4.4), £290 | 10.8% (+3.7), £301 |
| Barking (P04) | 30.0% (+3.7), £160 [+2.2] | 39.3% (+9.6), £174 [+2.3] | 5.9% (0.0), £150 | 3.8% (−0.2), £158 |
| Canary Wharf (P20) | 45.1% (−0.3), £222 [+2.0] | 47.7% (+4.6), £250 [+1.6] | 16.3% (**+7.5**), £197 [+0.8] | 7.6% (+3.5), £216 [+1.3] |
| Canary Wharf (P01) | 44.8% (−2.8), £230 [+2.3] | 48.9% (+4.2), £262 | 15.2% (+6.4), £213 | 7.5% (+2.9), £228 |
| **Mile End (P12)** | 42.6% (**−4.1**), £217 [+0.7] | 40.4% (**−18.6**), £247 [−0.5] | 14.8% (**−6.9**), £193 [−0.4] | 11.5% (+0.4), £202 |
| Marylebone (P06) | 53.7% (+5.2), £414 [+2.2] | 52.3% (−5.0), £486 | 17.6% (+1.2), £313 [+1.2] | 12.2% (+3.2), £339 |

- The shape is unchanged.
- **Mile End is the weakest submarket for Christmas/NYE (−18.6) and for January (−6.9).** This matters now that P12 may be selling those dates.
- Shepherd's Bush (+11.4) and Barking (+9.6) are ahead over Christmas. Canary Wharf leads January (+7.5).

## 2. The common 18–19 Dec price drop: demand did NOT fall
- **The drop affects almost the whole account and is specific to Fri 18 and Sat 19 Dec.** PriceLabs today vs yday, in %:

| Ref | 18 Dec | 19 Dec |
|---|---|---|
| P04 | −14 | −14 |
| P05 | −14 | −14 |
| P06 | −13 | −13 |
| P11 | −11 | −11 |
| P13 | −20 | −20 |
| P20 | −11 | −11 |
| P12 | −13 | −3 |
| 3588993 | −22 | −23 |
| 13 Eagle Wharf | – | −21 |

  - The neighbouring nights moved only −3 to +9% (17, 20, 25–26 Dec).
  - P01, P09 and P14 (blocked or fixed) are at 0%.
  - Today's levels are also below 30 Nov – 2 Dec. For example, P13 18 Dec was 256 on 30 Nov, 281 yday and **224** today; P05 was 649 → 656 → **564**.
- **Market demand on those nights rose.** Occ change vs the 3 Dec pull, then Δ vs STLY today:

| Market | Occ change vs 3 Dec pull | Δ vs STLY today |
|---|---|---|
| P04 | +1.7 / +2.4 | +4.3 / +6.2 |
| P05 | +0.3 / +0.8 | – |
| P06 | +2.1 / +2.1 | – |
| P20 | +2.4 / +2.0 | −0.4 / +1.7 |
| P12 | +0.7 / +0.9 | – |
| P13 (Shepherd's Bush) | – | **+7.9 / +11.5** |
| 3588993 (NW8) | – | **+9.3 / +13.9** |
| N1 | – | **+5.7 / +8.7** |

  - Mixed P50s are flat (±£4).
- **No event changed.**
  - London International Horse Show: still **Thu 17 – Mon 21 Dec 2026** at ExCeL ([organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show); checked 4 Dec 2026 by domain-restricted search; the page fetch failed ENOTFOUND).
  - Kasabian (O2) is now listed on 18 Dec ([O2](https://www.theo2.co.uk/events/venue/the-o2-arena), 4 Dec).
- **No user edit explains it.** `get_user_logs` for 3–4 Dec shows only P12 and 19 Eagle Wharf edits; none touch P04/P05/P06/P11/P13/P20/3588993 on 18–19 Dec.
- **The engine today** (P20, `reason=true`, refresh 4 Dec 06:54:31Z):
  - 18 Dec: seasonality +1%, demand factor +1% (STR +1%), occupancy-based −5%, DSO +5%, final 335. "Normal Demand", nhood_occ 38%.
  - The 2-years-ago comparison date carries `holiday_events_2STLY: "Christmas"`.
  - Yesterday's reason breakdown was not pulled, so **the factor that was removed is NOT CHECKED**.
  - Read: an engine-side change on the pre-Christmas weekend (Christmas holiday window / seasonality recalibration?). It is not a market signal.
- **Revenue effect is on open nights only.** P04/P05/P11-19/P20-19 are Booked and P06 is Blocked, so nothing is lost there. Open nights against their own fortnight (`f1819.txt`; fortnight = 11–17 and 20–25 Dec):

| Open night | Ours (yday) | Fortnight | Gap | Market occ / Δ | Mixed P50 / P75 |
|---|---|---|---|---|---|
| **P13 18 Dec** | **224** (281) | 247.3 | **−£23.3** | 47.2% / **+7.9** | 244 / 308 |
| **P13 19 Dec** | **239** (297) | 247.3 | **−£8.3** | 56.3% / **+11.5** | 252 / 320 |
| **3588993 18 Dec** | **368** (472) | 406.2 | **−£38.2** | 45.0% / **+9.3** | 393 / 503 |
| 3588993 19 Dec | 406 (525) | 406.2 | −£0.2 | 55.4% / **+13.9** | 406 / 520 |
| 13 Eagle Wharf 18 / 19 Dec | 196 / **201** (196 / 255) | 206.7 | −£10.7 / −£5.7 | 55.2 / 62.0% (+5.7 / +8.7) | 198 / 195 |
| P12 18 Dec | 255 (294) [Smoobu 242] | 270.7 | −£15.7 | 37.2% / −0.7 | 223 / 278 |
| P11 18 Dec | 249 (280) | 247.3 | +£1.7 (priced) | 39.1% / −3.5 | 272 / 337 |
| P20 18 Dec | 335 (375; Smoobu yday 328) | 327.5 | +£7.5 (priced) | 39.1% / −0.4 | 228 / 292 |

  **P13 and 3588993 are now under their fortnight and at or under the mixed P50, in their two strongest pre-Christmas compression nights** (Δ +8 to +14). The combined PriceLabs drop on open nights is about −£512. There is no verified event on these nights, so they are **not counted** in section 5.

## 3. Existing units

### 3a. P12 Mile End: reopened by edits on 3 Dec evening, then sold 28 Dec – 6 Jan
**Sequence** (`get_user_logs`, `get_pms_reservations`; all PriceLabs edits are by Reyhan, copied to the Vrbo child):

| Time (3 Dec, Z) | Event |
|---|---|
| 17:56:05 | DSO **7–26 Dec min 3** (no price change) |
| 17:56:28 | DSO 27 Dec min 7 |
| 17:56:32 | DSO **28 Dec – 1 Jan min 5** |
| 17:56:37 | DSO **2 Jan – 28 Feb −2%** |
| 18:14:29 | DSO 21–25 Dec **+5% min 3** |
| 18:14:37 | DSO 26–27 Dec **+5% min 2** |
| 18:14:56 | **Base 284 → 299** (source "reviewPrices") |
| 18:14:59 | Last refresh / push |
| **19:12** | **Booking.com reservation 28 Dec – 6 Jan (9 n) made** |

- The booking: rental_revenue £1,544.22 (= room £1,853.07 ÷ 1.2), commission £300.46, total £2,003. PriceLabs `ADR` 171.58 = £1,544.22 ÷ 9.
- **Read: the dates were reopened deliberately ~75 minutes before the sale. This is not a sync failure or an overbooking.** These are planning edits for nights after the 13 Dec handback date in policy. Who removed the Smoobu block, and whether the handback is cancelled, is NOT CHECKED → **Corentin to confirm and update policy.json**.
- **PriceLabs vs Smoobu:** Smoobu = 0.95× PriceLabs on every P12 night (for example 14 Dec 233 vs 222; 28 Dec – 5 Jan £2,626 vs £2,493). 0.95 ≈ 284/299. **The 18:14Z push went out at the old base; the base rise has not reached Smoobu** (no push since 18:14:59Z per `listing_data`).

**Continuing view, 14–27 Dec (14 open nights; min 3, 26–27 Dec min 2):**

| Nights | PriceLabs £ (yday) [Smoobu] | Mixed P25 / **P50** / P75 | est. 2 BR P50 (×0.90) | 2 BR P50 / P75 × n | Occ / Δ |
|---|---|---|---|---|---|
| 14–17 Dec | 233 / 226 / 228 / 237 = **£924** [879] | 681 / **834** / 1,038 | 751 | 812 / 936 | 27.4%; +1.6 / −5.6 / −11.3 / −8.3 |
| 18–20 Dec | 255 / 290 / 266 = **£811** (868) [770] | 550 / **670** / 822 | 603 | 609 / 702 | 38.1%; −0.7 / +1.8 / −1.1 |
| 21–25 Dec (+5%) | 297 / 296 / 302 / 299 / 298 = **£1,492** [1,417] | 940 / **1,149** / 1,422 | 1,034 | 1,015 / 1,170 | 31.5%; **−9.9 / −14.4 / −22.0 / −21.2 / −25.8** |
| 26–27 Dec (+5%) | 310 / 313 = **£623** [592] | 411 / **478** / 579 | 430 | 406 / 468 | 35.3%; **−26.2 / −29.7** |
| **All 14** | **£3,850 (£275/n)** [Smoobu £3,658] | 2,582 / **3,131** / 3,861 | **2,818** | 2,842 / 3,276 | **32.3%; Δ avg −12.3** |

- **P12 is priced at the Mile End mixed P75 (−£11) and +£574 over the 2 BR P75 × 14, in the softest Christmas submarket we track.** It is above the mixed P75 on 8 of 14 nights, and 21–27 Dec runs 10–30 points under STLY.
- Base 299 vs PriceLabs `recommended_base_price` 281 (+£18).
- If P12 continues, expect these nights to sell slowly or not at all at these levels. If the handback stands, they should not be on sale at all.
- January after the stay (6–31 Jan, 26 open): £5,448 (yday £6,036; 2 Jan – 28 Feb −2% DSO plus engine; the cause of the rest is NOT CHECKED) vs mixed P50 £4,991 / P75 £6,129. Δ avg −6.7.

**28 Dec – 6 Jan Booking.com stay (9 n, room £1,853.07 = £205.90/n): estimates left on the table vs the NYE market**

| Reference (same 9 nights 28 Dec – 5 Jan) | 9-night value | Paid £1,853.07 vs it |
|---|---|---|
| Mile End mixed 2–3 BR P25 | £1,694 | +£159 |
| **est. 2 BR P50 (mixed P50 × 0.90)** | **£1,857** | **−£4** |
| 2 BR summary P50 203 × 9 | £1,827 | +£26 |
| 2 BR summary P75 234 × 9 | £2,106 | **−£253** |
| **Mile End mixed P50** (241/255/261/265/239/218/201/191/192) | **£2,063** | **−£210** |
| Mile End mixed P75 | £2,485 | −£632 |
| Smoobu now (pushed 18:14Z, before the 19:12Z booking) 312/327/336/335/302/282/202/195/202 | £2,493 | −£640 (paid 0.743×) |
| Booking.com Standard ≈ Smoobu × 1.15 (estimate) | ≈ £2,867 | ≈ −£1,014 (0.646×) |
| Standard less the derived Weekly −15% (9 n ≥ 7) | ≈ £2,437 | ≈ −£584 (0.760×; the remaining gap is stacked promotions, size for the channel agent) |
| PriceLabs now 329/345/353/353/318/297/213/205/213 | £2,626 | −£773 |

- Market on these nights: occ 34.3% avg; Δ **−20.0 / −17.9 / −17.0 / −11.3** on 28–31 Dec, then −1.1 / −5.3 / −7.7 / −14.5 / −6.6.
- **On market terms the stay sold at about the Mile End 2 BR median: £0–£253 left on the table (2 BR P50 to 2 BR P75), or £210 vs the mixed median.** On NYE itself (30–31 Dec) the mixed P50 is £261 / £265 and the est. 2 BR P50 is £235 / £239, vs £205.90 paid (≈ −£30/n vs 2 BR).
- **The bigger gap (£584–£1,014) is against our own Booking.com list price (stay discount plus promotions), not against the market.** This is a channel item.
- VAT note: £205.90 is room incl. VAT; PriceLabs `ADR` 171.58 is ex-VAT. Market percentiles are Airbnb nightly prices, so I compare at £205.90.
- **The KPI pack (handback-aware) leaves out this £1,853.07 / 9 nights and the 14 open December nights. If P12 continues, next-30/60 revenue and inventory are understated by that amount.**

### 3b. P05 St John's Wood (4 BR)
**New Airbnb stay 6–11 Feb (5 n), room £1,487.14 = £297.43/n, cleaning £195, made 4 Dec.** PriceLabs `booked_price` at booking: 450 / 430 / 430 / 425 / 425 = **£2,160**.

| Reference (6–10 Feb nights) | 5-night value | Paid vs it |
|---|---|---|
| 4 BR summary P25 450 × 5 | £2,250 | **−£763** |
| **4 BR summary P50 567 × 5** | **£2,835** | **−£1,348** |
| mixed 3–5 BR daily P25 / **P50** / P75 | £1,401 / **£1,822** / £2,506 | +£86 / **−£335** / −£1,019 |
| est. 4 BR P50 (×1.15) | ≈ £2,095 | **≈ −£608** |
| PriceLabs `booked_price` | £2,160 | −£673 (**paid 0.688×**) |

- The market on those nights is **ahead of STLY: Δ +11.3 / +11.3 / +11.2 / +7.1 / +6.7** (occ 13–21%).
- **The fair estimate left on the table is ≈ £335 (mixed median) to ≈ £608 (est. 4 BR median).** The stay sold under the 4 BR P25.
- The 0.688× ratio: at 5 nights the 15% weekly discount does not apply (policy). A hidden 0.9 would explain only 0.90×. **Unexplained here (NOT CHECKED: channel agent; Airbnb LOS/last-minute rules for P05 are not in policy).**

**Valentine's week 13–17 Feb is OPEN again:**
- The Airbnb stay 13–17 Feb (total £1,219.98 incl. £195 cleaning, booked 15 Nov) shows **cancelled** in `reservations.csv`. The cancellation date is NOT CHECKED.
- Live PriceLabs (`get_listing_prices`, refresh 4 Dec 06:54:29Z): 13–16 Feb 464 / 432 / 425 / 435 = **£1,756**, min 4.
- Against the market: 4 BR P25 × 4 = £1,800 (−£44); mixed P50 £1,469; est. matched ≈ £1,689. Δ **+8.0 / +3.6 / −1.0 / +0.1**.
- **14 Feb (Sun) is £432 vs its fortnight:**
  - **£446.2** live, excluding the booked 7–10 Feb nights (**−£14.2**)
  - **£440.8** same method as yesterday (**−£8.8**; yday −£7.4)
  - 13 Feb £464 is priced.
- Base 550 vs recommended 537.

Other P05 nights:
- 7–8 Dec 425 / 425 = £850 (yday £860) vs 4 BR P50 × 2 = £1,134 (−£284).
- 13–14 Dec 450 / 443 = £893 vs £1,134 (−£241).
- January (25 open) **£8,764** (yday £9,330, −£566). It moved −6% on most nights with no logged edit, so the cause is NOT CHECKED. That is +£76 vs mixed P50 and −£1,227 vs est. matched.

### 3c. P11 Camden: darts and January (Smoobu = PriceLabs)
| Nights | Ours (yday) | Mixed P25 / **P50** / P75; est. matched (×1.04) | Occ Δ | Read |
|---|---|---|---|---|
| Darts R1 14–17 Dec | 186 / 187 / 191 / 207 = **£771** (£727) | 751 / **967** / 1,190; ≈ 1,006 | −5.6 / −5.7 / −6.5 / −4.6 | **−£196 vs P50** (engine +£44; no edit logged) |
| 18 Dec | **249** (280) | 224 / 272 / 337 | −3.5 | the 18–19 Dec drop; −£23 vs P50 |
| 23–25 Dec (23 = R2) | 291 / 272 / 273 = £836 (£820) | 676 / **873** / 1,171 | +1.7 / −2.7 / −12.8 | −£37 vs P50 |
| 3 Jan darts final | **181** (145) | 172 / **220** / 275 | −2.1 | +£36 overnight; now priced vs fortnight (160.0) |
| 4–31 Jan (28 open) | **£4,548** (£4,565) | 4,565 / **5,609** / 7,246; ≈ 5,833 | +3.8 avg (18.0%) | **28 of 28 under P50 (−£1,061)**; at the P25 (−£17) |

- All 9 open darts nights: **£2,037** (yday £1,972) vs mixed P50 £2,332 (**−£295**); 8 of 9 are under. Camden is still 3–7 points under STLY on R1.
- Base 286 = recommended 286.

### 3d. P20 Waterford Court (Smoobu = PriceLabs; base 330 vs recommended 334)
| Block | Ours (yday) | Mixed P50 / P75; est. matched | Occ Δ | Read |
|---|---|---|---|---|
| 14–17 Dec | 284 / 284 / 280 / 323 = **£1,171** (£1,122) | 867 / 1,083; ≈ 962 | −7.7 / −7.2 / −6.1 / −6.1 | +£88 over mixed P75 in a soft market |
| 18 Dec (Horse Show; Kasabian O2) | **335** (375; Smoobu yday 328) | 228 / 292 | −0.4 | priced vs fortnight (+£7.5) |
| 26 Dec orphan | 633 (624) | 252 / 319 | +0.5 | 1.49× mixed P90 |
| 3–31 Jan (29 open) | **£6,289** (£6,237) | 5,689 / 7,470; ≈ 6,315 | **+7.3 avg** | level with est. matched (−£26) |
| **EAG 12–14 Jan** | 210 / 212 / 202 = £624 (£614) | 579 / 764 | **+9.0 / +7.9 / +10.1** | vs fortnight 209.4: 12 Jan +£0.6, 13 Jan +£2.6, **14 Jan −£7.4** |

### 3e. P13 Shepherd's Bush (base 270 vs recommended 245)
- **13–21 Dec (9 open): £2,078** (yday £2,254, **−£176**). Of that, −£115 is 18–19 Dec (section 2) and −£12 to −£15 a night is 15–17 Dec. No edit is logged, so this is the engine.
- 13–21 Dec is now **−£16 vs mixed P50** (yday +£179). Est. matched ≈ £1,801 (+£277). Δ +6.8 / +1.0 / −11.1 / −3.5 / −0.2 / **+7.9 / +11.5 / +13.7 / +12.3**. The twin is at £2,119.
- **18–19 Dec at 224 / 239 is under the mixed P50 (244 / 252) on the two strongest Shepherd's Bush nights before Christmas.**
- 3–29 Jan £5,029 (yday £4,991): −£345 vs mixed P50, +£407 vs est. matched.
- **14 Feb England v France: 227 vs fortnight 226.9 (priced, +£0.1)**. Mixed P50 206; Δ −2.1 (soft).

### 3f. P04 Barking (Smoobu = PriceLabs; base 200 vs recommended 201)
- December open (11 n): £1,951 (yday £1,927), +£218 vs mixed P50.
- 20–23 Dec 204 / 205 / 204 / 206 vs fortnight 152.0 (priced). Δ **+9.9** / +3.4 / +1.8 / +4.0.
- EAG 12–14 Jan 142 / 144 / 145 vs fortnight 141.5 (priced, +£0.5 to +£3.5).
- January (28 open) £4,008: 28 of 28 nights under P50 (−£187), at 4.9% market occupancy.

### 3g. Eagle Wharf, N1 (unmapped; base 295 / min 165 / max 850 on both; recommended "Unavailable")
- **Yesterday's recommended setup (19 → 289 etc.) is still not applied.**
- New edits on **19 Eagle Wharf only** (Reyhan, 3 Dec 20:51Z):
  - **23–26 Dec +5%**: 214 / 218 / 217 / 221 = £870 (yday £826), vs mixed P50 £802 / P75 £1,002, Δ +0.5 / +4.0 / −2.5 / −7.2.
  - **29–31 Dec +5% min 4.** 19 EW 28 Dec – 2 Jan is now 269 / 287 / 276 / 279 / 254 / 240 = **£1,605** (yday £1,565) vs mixed P50 £1,269 / P75 £1,639 (−£34). Δ −0.6 / −3.9 / −4.5 / +1.4 / +0.1 / +0.9.
- Open 5 Dec – 31 Jan:
  - 13 EW: 51 n, £10,058 (P50 £9,169)
  - 19 EW: 50 n, £10,204 (P50 £9,082)
- **20 Dec Arsenal v Man Utd (Δ +12.3, N1's strongest night):**
  - 13 EW 236 vs fortnight 202.5 (priced)
  - **19 EW 208 vs 211.9 (−£3.9; yday −£0.9)**
- **London Art Fair 19–24 Jan** (soft: Δ −5.1 / −3.5 / −1.6 / −4.7 / −2.4 / −0.1):
  - 13 EW 187–203 vs 187.0. Priced except 19 Jan (£0.0) and 24 Jan (−£3.0).
  - 19 EW 182–200 vs 186.7. Priced except 24 Jan (−£4.7).
  - Both are above the mixed P50 (£1,025 / 6 n).
- 13 EW NYE stay unchanged (£884.16 vs mixed P50 £1,059 for 29 Dec – 2 Jan, −£175).

### 3h. 3588993 Scott Ellis Gardens (NW8): NYE still open
- 29 Dec – 3 Jan: 691 / 674 / 674 / 559 / 524 / 374 = **£3,496** (yday £3,319, +£177 with no edit logged). That is +£961 vs NW8 mixed P50 £2,535 and +£265 vs P75 £3,231.
- Δ −5.3 / −3.2 / +4.1 / **+12.1 / +10.3 / +6.9**. Min 4 on 29–31 Dec (Reyhan, 2 Dec).
- Read: priced at or above P75 across NYE. The weak points are 29–30 Dec (under STLY). 1–3 Jan are where the market is ahead.
- December open (14 n) £6,024 (yday £6,233, the 18–19 Dec drop −£223). All open 5 Dec – 31 Jan (45 n) £15,161 vs P50 £14,600.

### 3i. P06 Marylebone (numbers only)
3 open nights: 6–7 Dec 295 / 270 and 12 Dec 539 = **£1,104** (yday £1,071), vs mixed P50 £1,191 / P75 £1,525. Δ +1.5 / +5.0 / +9.0.

### 3j. P14 Primrose Hill (numbers only)
- `prices.csv` 4 Dec: **60 of 60 nights (5 Dec – 2 Feb) open, none booked.** Price is **565 on every night**; min stay 3 (34 n) / 4 (26 n). Sum **£33,900**; 5 Dec – 31 Jan (58 n) £32,770.
- `listing_data`: base 565, min 565, recommended 503; refresh 4 Dec 06:37:35Z.
- `pl_kpis`: our occ 7/30/60 0 / 0 / 0%; market occ 61 / 47 / 30%.

## 4. Demand calendar, next 90 days (4 Dec – 4 Mar)
**Re-checked 4 Dec 2026, about 07:30Z, by WebSearch restricted to the venue / organiser / official domain.** `WebFetch` of londonhorseshow.com failed with ENOTFOUND, so no page was read. None of the sources state attendance figures. Sources:

| Event | Dates and details | Sources |
|---|---|---|
| World Darts Championship, Alexandra Palace (Great Hall) | **11 Dec – 3 Jan**; SF Sat 2 Jan 19:30; final Sun 3 Jan 20:00. Conflict: one PDC ballot page says 4 Jan | [schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC FAQ](https://identity.pdc.tv/wcfaq) |
| London International Horse Show, ExCeL | **Thu 17 – Mon 21 Dec** | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show) |
| NYE fireworks | **Thu 31 Dec 20:00 – Fri 1 Jan 00:30**; Ticketmaster only, £20–55. Conflict: the main page says the final batch is on sale, an FAQ says sold out | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| EAG Expo / EAG360, ExCeL | **12–14 Jan**, 10:00–18:00 | [ExCeL](https://www.excel.london/whats-on/eag-expo-2026), [eagexpo.com](https://www.eagexpo.com/) |
| London Art Fair, BDC N1 | **19–24 Jan** (preview Tue 19, public 20–24) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [fair](https://www.londonartfair.co.uk/) |
| England v France, Allianz Stadium (Twickenham) | **Sun 14 Feb 15:10** | [Six Nations](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510), [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027) |
| Valentine's Day | Sun 14 Feb (calendar) | – |
| The O2 arena | Jingle Bell Ball 5–6 Dec; Bryson Tiller 7 Dec; Ocean Colour Scene 9 Dec; **Pete Tong 11–12 Dec (new today)**; RnB Winter Ball 13 Dec; McLaren LIVE 14 Dec; Darkness 16 Dec; Greg Davies 17 Dec (one listing 18); **Kasabian 18 Dec**; Disney On Ice 24 Dec – 3 Jan; Hot Wheels 9–10 Jan; Anirudh 15–16 Jan; A Boogie 27 Jan; Jack Whitehall 31 Jan. **Kehlani no longer appears (8 Dec UNVERIFIED).** Five Finger Death Punch now shows 14 Dec (yesterday 27 Jan): conflict | [O2](https://www.theo2.co.uk/events/venue/the-o2-arena) |
| Arsenal (Emirates; times "subject to change") | 9 Dec Real Madrid 20:00; 13 Dec Bournemouth 14:00; **20 Dec Man Utd 16:30**; 2 Jan Ipswich 15:00; 5 Jan Brentford 19:30. **23 Jan and 27 Jan were not in today's result (UNVERIFIED today)**; 6 Feb Liverpool TBC | [residents' timings](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents) |
| Not re-checked today (carried from 2–3 Dec) | BDC FOCUS/GIANT 7–8 Dec, droidcon 10–11 Dec, Adventure Travel Show 9–10 Jan, Garden Press 16 Feb, Workspace Design Show 24–25 Feb; MegaCon ExCeL 23–24 Jan (date conflict); Cisco Live ExCeL 8–12 Feb | – |

**VENUES** (`seeker-estates/build/properties.py`, md5 `f739399a…`, unchanged):

| Venue | Properties |
|---|---|
| O2 | P01, P09, P07, P04 |
| ExCeL | P01, P04, P07, P15 |
| Alexandra Palace | P08, P11 |
| Twickenham | P18, P10, P13, P16 |
| Regent's Park | P05, P06, P14, P17 |
| Emirates | P08 |

P20, P12, 3588993 and Eagle Wharf are not in VENUES; I mapped them by proximity.

| Nights | Event | Venue | Open properties | Effect (Occ Δ) | Ours £ vs fortnight £ | Priced by PriceLabs? |
|---|---|---|---|---|---|---|
| 6 Dec | Jingle Bell Ball | O2 | P04 | −2.8 soft | **159 vs 160.8** | **no (−£1.8)** |
| 8 Dec | Kehlani (UNVERIFIED) | O2 | P04 | +6.6 | 161 vs 161.7 | no (−£0.7), event unverified |
| 7–11 Dec | FOCUS/GIANT, droidcon (not re-checked) | BDC | 13 EW | +1.4 to −3.0 | 181–224 vs 184–186 | yes except 7 Dec (−£5.0) |
| 11–12 Dec | Pete Tong (new) | O2 | P04 | – | P04 11–12 Dec Booked (170 / 173) | n/a (booked) |
| 13 Dec | RnB Winter Ball / Arsenal | O2 / Emirates | P04; EW ×2 | +6.9; +1.5 | P04 166 vs 161.7; 13 EW 175 vs 186.4; 19 EW 217 vs 223.0 | P04 yes; EW no (normal demand) |
| 14–17 Dec | Darts R1; McLaren 14, Darkness 16, Greg Davies 17 | Ally Pally / O2 | P11; P20 | P11 −5.6 / −5.7 / −6.5 / −4.6; P20 −7.7 / −7.2 / −6.1 / −6.1 (soft) | P11 **186 / 187 / 191 / 207 vs 258.3**; P20 16–17 Dec **280 / 323 vs 327.5** | **P11 no; P20 no** |
| 17–21 Dec | Horse Show (+ Kasabian O2 18 Dec) | ExCeL / O2 | P20 17–18; P04 20–21 (16–19 Booked) | P20 −6.1 / −0.4; P04 +9.9 / +3.4 | P20 18 Dec 335 vs 327.5; P04 204 / 205 vs 152.0 | yes (P20 17 Dec in R1 row) |
| 18–19 Dec | pre-Christmas weekend (no verified event) | – | P13, 3588993, EW, P12 | P13 +7.9 / +11.5; NW8 +9.3 / +13.9; N1 +5.7 / +8.7 | see section 2 | **no on P13, 3588993, 13 EW** |
| **20 Dec** | **Arsenal v Man Utd** | Emirates | EW ×2 | **+12.3** | 13 EW 236 vs 202.5; **19 EW 208 vs 211.9** | 13 yes; **19 no (−£3.9)** |
| 14–27 Dec | (P12 reopened; no event in catchment) | – | P12 | 27.4–38.1% occ; Δ to −29.7 | £3,850 vs mixed P50 £3,131 | over-priced vs a soft market |
| 23 Dec | Darts R2 | Ally Pally | P11 | +1.7 | 291 vs 276.2 | **yes (+£14.8)** (yday no) |
| 24–25 Dec | no darts (inferred); Disney On Ice from 24 | – / O2 | P11 | −2.7 / −12.8 | 272 / 273 vs 276.2 | n/a (no play) |
| 26 Dec | Disney On Ice | O2 | P20 | +0.5 | 633 vs 346.0 | yes (orphan) |
| 27 Dec – 3 Jan | NYE; darts R3–final | Embankment / Ally Pally | 19 EW 28 Dec – 2 Jan; 3588993 29 Dec – 3 Jan; **P12 sold 28 Dec – 5 Jan at £205.90/n** | N1 −3.9 to +1.4; NW8 −5.3 to +12.1; **Mile End −20.0 to −1.1** | 19 EW £1,605 vs P50 £1,269; 3588993 £3,496 vs P50 £2,535; P12 paid £1,853 vs mixed P50 £2,063 | 19 EW & 3588993 yes; P12 sold at about the 2 BR median |
| 3 Jan | Darts final | Ally Pally | P11 | −2.1 | **181 vs 160.0** | **yes (+£21.0)** (yday no) |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 **+9.0 / +7.9 / +10.1**; P04 −3.5 / −1.4 / +3.5 | P20 210 / 212 / 202 vs 209.4; P04 142 / 144 / 145 vs 141.5 | P20 **14 Jan no (−£7.4)**; P04 yes |
| **19–24 Jan** | **London Art Fair** | BDC N1 | EW ×2 | −5.1 to −0.1 (soft) | 182–203 vs 186.7 / 187.0 | yes except 24 Jan (−£3.0 / −£4.7) and 13 EW 19 Jan (£0.0) |
| 23–24 Jan | MegaCon (date conflict, not re-checked) | ExCeL | P20 | – | 236 / 211 vs 217.0 | 24 Jan no (−£6.0) |
| 6–10 Feb | (no verified event) | – | **P05 sold £297.43/n** | **+11.3 / +11.3 / +11.2 / +7.1 / +6.7** | paid £1,487 vs PL £2,160 / mixed P50 £1,822 | sold under market |
| 8–12 Feb | Cisco Live (not re-checked) | ExCeL | P20, P04 | – | P20 258–299 vs 255.7; P04 169–184 vs 168.4 | yes |
| **13–16 Feb** | **Valentine's (Sun 14) – P05 reopened by cancellation** | – | P05; EW | P05 +8.0 / +3.6 / −1.0 / +0.1; N1 −5.6 | P05 14 Feb **432 vs 446.2 live / 440.8 method**; EW 224 vs 228.8 | **P05 no (−£8.8 to −£14.2)**; EW soft |
| 14 Feb | England v France 15:10 | Twickenham | P13 | −2.1 | 227 vs 226.9 | yes (+£0.1) |

## 5. Missed compression: open nights on events priced at or below the fortnight
Same method and 17 Nov event set, nights 5 Dec – 17 Jan (`analyse04.py`; `cmp04.py` on `m03/out03.txt` vs `m04/out04.txt`). 3 Dec values are in brackets. All nights are bookable, and PriceLabs = Smoobu on all of them.

| Ref | Night(s) | Event | Ours 4 Dec (3 Dec) | Fortnight £ (3 Dec) | Gap £ (3 Dec) |
|---|---|---|---|---|---|
| P04 | 6 Dec | Jingle Bell Ball | 159 (155) | 160.8 (156.6) | 1.8 (1.6) |
| P04 | 8 Dec | Kehlani (UNVERIFIED) | 161 (158) | 161.7 (158.0) | 0.7 (0.0) |
| **P20** | **16 Dec** | Darkness / Horse Show block | **280 (268)** | 327.5 (324.6) | **47.5 (56.6)** |
| P20 | 17 Dec | Greg Davies / Horse Show | 323 (308) | 327.5 (324.6) | 4.5 (16.6) |
| **P11** | **14 Dec** | Darts R1 | 186 (176) | 258.3 (255.4) | **72.3 (79.4)** |
| **P11** | **15 Dec** | Darts R1 | 187 (176) | 258.3 (255.4) | **71.3 (79.4)** |
| **P11** | **16 Dec** | Darts R1 | 191 (180) | 258.3 (255.4) | **67.3 (75.4)** |
| **P11** | **17 Dec** | Darts R1 | 207 (195) | 258.3 (255.4) | **51.3 (60.4)** |
| P11 | 24, 25 Dec | Darts block (no play) | 272, 273 (262, 270) | 276.2 (290.8) | 4.2, 3.2 (28.8, 20.8) |
| ~~P11~~ | ~~23 Dec~~ | Darts R2 | 291 (288) | 276.2 (290.8) | now priced (−14.8) (2.8) |
| ~~P11~~ | ~~3 Jan~~ | Darts final | 181 (145) | 160.0 (160.3) | now priced (−21.0) (15.3) |
| | | **Total, same event set** | | | **10 nights / £324.1** (3 Dec **12 / £437.1**) |
| | | Verified events only (excl. 8 Dec) | | | 9 / £323.4 |
| | | Event nights with play / show (excl. P11 24–25 Dec, 8 Dec) | | | 7 / £316.0 |

**Change vs yesterday: −2 nights, −£113.0.**
- **Two nights dropped out: −£18.1.** P11 3 Jan went 145 → 181 and P11 23 Dec 288 → 291, against a lower fortnight.
- **Price effect −£91.** Our prices rose on the 10 remaining nights, with no edit logged on P11, P20 or P04, so this is the engine:
  - P11 R1 +10 to +12 a night (−£44)
  - P11 24–25 Dec −£13
  - P20 16 / 17 Dec +12 / +15 (−£27)
  - P04 −£7
- **Fortnight drift −£3.9.** P11 23–25 Dec fortnight 290.8 → 276.2 (−£29.2), partly offset by +£2.9 a night on P11 R1 (×4) and P20 (×2) and +£4.2 / +£3.7 on P04.
- **Read: the darts R1 gap narrowed but is still the main item: P11 14–17 Dec £262 under its fortnight and £196 under the Camden mixed P50, with Camden 4.6–6.5 points under STLY.** P20 16 Dec (−£47.5) is the other material night, but P20's market is 6–8 points under STLY.

**Not counted** (outside the 17 Nov set, after 17 Jan, or no verified event):
- **18–19 Dec engine drop on compression nights (no verified event):** P13 £23.3 + £8.3; 3588993 £38.2 + £0.2; 13 EW £10.7 + £5.7; P12 18 Dec £15.7 (section 2)
- P20 EAG 14 Jan **£7.4** (Δ +10.1, verified trade show); 12 Jan now priced (yday −£5.9)
- **P05 14 Feb Valentine's £8.8 by method / £14.2 live** (the week is open again after the cancellation)
- P20 MegaCon 24 Jan £6.0 (date conflict)
- **19 Eagle Wharf 20 Dec Arsenal v Man Utd £3.9 (Δ +12.3)**
- Eagle Wharf, normal or soft:
  - 13 Dec £11.4 / £6.0
  - 13 EW 7 Dec £5.0
  - Art Fair 24 Jan £3.0 / £4.7
  - 9–10 Jan £2.8–3.8
  - February soft

**Larger under-market items outside the headline:**
- **P05 6–11 Feb sold at £1,487.14 vs mixed P50 £1,822 (−£335) / est. 4 BR P50 ≈ £2,095 (−£608) / PL £2,160 (0.688×), in a market +7 to +11 over STLY**
- P12 NYE stay £1,853.07: about −£4 vs est. 2 BR P50, −£210 vs mixed P50, −£253 vs 2 BR P75. Market-neutral; the gap is to our own list price.
- P11 January −£1,061 vs mixed P50
- P11 darts all open −£295
- P05 7–8 / 13–14 Dec −£284 / −£241 vs 4 BR median
- P04 January −£187 vs mixed P50 (4.9% occupancy)
- 13 EW NYE £884 vs P50 £1,059

**Priced above a soft market:**
- **P12 14–27 Dec, 14 n £3,850 at the mixed P75 with Mile End Δ −12.3 (−22 to −30 on 23–27 Dec)**
- P20 14–17 Dec (+£88 over mixed P75, Δ −6 to −8)
- Orphans P05 21 / 29 Dec (2,218 / 2,622) and P20 26 Dec
- 3588993 NYE (+£265 over P75)

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived; the summary horizon is not stated). Daily percentiles mix bedroom counts: Mile End 2–3 BR, P05 3–5 BR, N1 0–2 BR, NW8 2–4 BR. So every "est. matched", 2 BR, 4 BR and "left on the table" figure is an ESTIMATE. No Market Dashboard or Competitor Listings were pulled. Not pulled: 3593001 (same coordinates as 3593000), P14, P09, P02/P03/P07/P08/P10, P15–P19.
2. **P12:** who removed the Smoobu handback block, and whether the handback is cancelled, are NOT CHECKED (Corentin; policy still says 13 Dec). Booking.com Standard / promotion prices at 19:12Z were NOT CHECKED, so the ×1.15 and −15% weekly lines are estimates. Smoobu is still at 0.95× PriceLabs (base 284-era push); whether a push has happened since 18:14:59Z was not checked live.
3. **18–19 Dec drop:** yesterday's `reason` breakdown was not pulled, so the factor that changed is NOT CHECKED. Only P20 was pulled with `reason` today.
4. **P05:** the 0.688× on the 6–11 Feb Airbnb stay is unexplained here (5 n, under the weekly threshold). The cancellation date of the 13–17 Feb stay is NOT CHECKED. The P05 January −6% has no logged edit, so its cause is NOT CHECKED.
5. **Engine moves with no edit logged:** P11 R1 +£44, P11 3 Jan +£36, P13 15–17 Dec −£12 to −£15, 3588993 1–3 Jan +£165, P12 January −£588.
6. **Events** are domain-restricted search summaries, not page reads. These hosts must be allowed in the session's network settings: londonhorseshow.com (ENOTFOUND today), www.alexandrapalace.com and www.excel.london (ENOTFOUND 3 Dec), plus www.theo2.co.uk, www.london.gov.uk, www.sixnationsrugby.com, www.pdc.tv, www.businessdesigncentre.co.uk, www.arsenal.com and help.englandrugby.com (untested).
   - Open conflicts: darts end 3 vs 4 Jan; no play 24–26 Dec is inferred; Kehlani (now absent); Greg Davies 17 vs 18 Dec; Five Finger Death Punch 14 Dec vs 27 Jan; NYE tickets on sale vs sold out; MegaCon dates; Arsenal 23 / 27 Jan not confirmed today.
   - BDC events, MegaCon and Cisco were not re-checked. Mile End has no verified event in its catchment.
   - No attendance figures are stated by any source.
