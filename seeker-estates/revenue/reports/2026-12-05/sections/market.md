# Market & demand calendar: run D = 2026-12-05 (window 5 Dec 2026 – 5 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: the intentional blocks on P02/P03/P06/P07 (they appear below as numbers only), the P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), the 15% / 20% stay discounts, Visibility Booster, the +15% Booking.com markup and the derived rate plans. **P12:** policy still says the last managed night is 13 Dec. The new 7–15 Dec stay runs past it, so P12 is shown both ways (handback-aware and continuing).
- **PriceLabs calls today.** All were read-only and made one per message, between 07:02 and about 07:25Z. No write, sync or refresh tool was used.
  - `get_neighbourhood_data` (detail, future prices and occupancy) for 2699998 (P12), 3166592 (P05), 3562176 (P04), 3547481 (P20), 3064196 (P11), 3288517 (P06), 3064856 (P13), 3593000 (N1), 3588993 and 3320302 (P01). Each one was checked: listing_id matches, `all_operations_ok=true`, source NL, and 540 stay dates from 8 Jun 2026. They are saved as `scratchpad/m05/neigh_<id>.json`.
  - `get_user_logs` (listing, 4–5 Dec): **6 entries**, all by Reyhan between 5 Dec 00:08 and 00:10Z.
  - `get_listing_prices` with `reason=true`: 3547481 for 18–20 Dec; 3593000 for 15 Dec; 3064856 for 15 Dec.
  - `get_customizations` (3064856: booking_factor and occupancy_based_adjustment).
  - `get_pms_reservations` (smoobu, booked 3–5 Dec) for 2699998 and 3593000. Only dates, channel and amounts were used.
  - `get_listing_prices` for 3166592, 30 Jan – 28 Feb.
- **`market.csv`:** `data/snapshots/2026-12-05/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 4 Dec; the md5 of the first 157 lines matches the 4 Dec file (`596ad93e…`). I then appended **11 rows** (the same 9 compsets plus N1 1 BR and 2 BR), giving **168 lines** (`scratchpad/m05/wmarket05.py`).
- **Prices:** `prices.csv` for 5 Dec, column `pricelabs_price`, covers **6 Dec – 3 Feb**. "yday" means the 4 Dec `prices.csv`. On every unit, Smoobu matches PriceLabs within £2 on open nights (pull notes). **P12 Smoobu now equals PriceLabs** (yesterday it was 0.95×).
- **Occ Δ** = daily `market_occupancy` minus `market_occupancy_stly`, in points. **[pull]** = occupancy change against the 4 Dec pull. Effect thresholds: compression ≥ +5, soft ≤ −2.
- **est. matched** = mixed daily P50 × (bedroom summary P50 ÷ mean mixed daily P50 over 5 Dec – 3 Jan). Today's factors (`fac05.txt`): P04 1.05, P13 0.86, P11 1.05, P05 1.16, P20 1.11, P12 0.91, 3588993 0.97, P06 0.98, P01 1.12, N1 1 BR 0.88 / 2 BR 1.34. **All est. matched values are estimates.**
- **Fortnight method unchanged.** `analyse05.py` and `cmp05.py` are the 4 Dec scripts with the cut-off moved to 6 Dec, the first date in `prices.csv`. Outputs are in `scratchpad/m05/`: `out05.txt`, `cmp05.txt`, `extra05.txt`, `ew05.txt` and `f1820.txt`.

## 1. Submarket table
- Price columns are P25 / **P50 / P75** / P90 (n), from the 5 Dec `market.csv` rows (columns `p25`–`p90`: PriceLabs Nearby Listings `summary_table`, matched on bedroom count).
- Mkt occ 30/60 is `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 5 Dec).
- Our occ is `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (4 Dec) | P25 / **P50 / P75** / P90 £ (n) | P50 4 Dec | Our occ 30/60 |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 7EH | 13 / 19 Eagle Wharf (unmapped) | 1 | 53 / 36% (53 / 36) | 139 / **173 / 213** / 252 (186) | 173 | **47** / 23% (yday 27 / 13); 27 / 13% |
| same, 2-bed band (reference) | | 2 | 53 / 36% | 225 / **262 / 302** / 330 (43) | 264 | – |
| Camden | P11 | 2 | 49 / 32% (50 / 34) | 234 / **294 / 328** / 374 (176) | 295 | 67 / 33% |
| Shepherd's Bush | P13 | 2 | 49 / 31% (49 / 32) | 183 / **214 / 267** / 354 (113) | 214 | 63 / 32% |
| St John's Wood (4 BR) | P05 | 4 | 52 / 35% (52 / 36) | 450 / **567 / 696** / 1,216 (96) | 567 | 80 / 45% |
| St John's Wood NW8 (3 BR) | 3588993 Scott Ellis (unmapped) | 3 | 48 / 30% | 313 / **380 / 481** / 646 (142) | 380 | 43 / 22% |
| Barking | P04 | 2 | **29** / 18% (27 / 17) | 140 / **172 / 212** / 248 (91) | 172 | 63 / 32% |
| Canary Wharf | P20 | 2 | 42 / 27% (41 / 27) | 217 / **253 / 316** / 420 (149) | 254 | 77 / 38% |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 43 / 28% (41 / 27) | 219 / **263 / 329** / 429 (144) | 263 | 100 / 100%* |
| **Mile End (see 3a)** | P12 | 2 | 46 / 30% (47 / 31) | 162 / **203 / 233** / 291 (121) | 203 | **57** / 32% (yday 27 / 20) |
| Marylebone (numbers only) | P06 | 2 | 51 / 35% | 322 / **415 / 533** / 698 (212) | 417 | 90 / 95%* |
| Primrose Hill (numbers only) | P14 | 1 | 46 / 29% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Bayswater / Woolwich / Islington / Greenwich / Hanger Lane | P02 / P03 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 53/34, 57/39, 29/19, 53/36, 44/28, 35/22 | no row | – | * |

\* Inflated by a handback or a block. P15–P19 are not in PriceLabs.

**Markets were flat overnight.** Bedroom P50s moved −£2 to £0. Market occ 30 moved −1 to +2 points. Our own occupancy jumped on **P12 (27 → 57%, the new 7–15 Dec stay)** and **13 Eagle Wharf (27 → 47%, a new Airbnb stay 8–15 Dec, see 3g)**.

### Demand by submarket and period (neighbourhood daily data, 5 Dec pull)
Each cell gives mean market occ, mean Δ vs STLY, and mean mixed P50. [pk] is the occupancy change vs the 4 Dec pull.

| Submarket (ref) | 6–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb |
|---|---|---|---|---|
| N1 Hoxton/Islington 0–2 BR (Eagle Wharf) | 57.9% (+2.9), £190 [+0.9] | 54.0% (−2.6), £212 [+0.8] | 22.2% (−1.1), £171 | 12.6% (**−6.4**), £175 |
| Camden (P11) | 45.1% (−1.6), £262 [+1.0] | 52.9% (−3.8), £330 [+0.9] | 19.5% (+4.4), £202 | 14.5% (+6.7), £225 |
| Shepherd's Bush (P13) | 49.2% (+5.7), £232 [+0.9] | **63.3% (+9.1)**, £292 [+0.6] | 15.6% (+3.1), £200 | 9.9% (+4.1), £208 |
| St John's Wood 3–5 BR (P05) | 50.0% (−0.1), £455 [+0.5] | 59.0% (−2.1), £586 | 20.9% (+4.7), £349 | 15.0% (+5.4), £368 |
| NW8 2–4 BR (3588993) | 47.5% (+6.3), £368 | 54.9% (−2.7), £464 | 15.9% (+4.2), £287 | 11.1% (+3.4), £300 |
| Barking (P04) | 29.0% (+4.4), £160 [+0.6] | 40.5% (**+10.7**), £174 [+1.2] | 6.0% (+0.2), £150 | 3.9% (−0.1), £157 |
| Canary Wharf (P20) | 43.9% (−1.4), £221 | 45.6% (+3.1), £248 [−2.1] | 14.9% (**+6.5**), £196 [−1.4] | 7.1% (+3.3), £213 |
| Canary Wharf (P01) | 43.4% (−3.4), £227 | 48.1% (+3.5), £261 | 14.6% (+5.7), £208 | 7.4% (+2.6), £224 |
| **Mile End (P12)** | 41.1% (**−4.4**), £216 [+0.7] | 40.5% (**−18.5**), £248 | 15.0% (**−6.8**), £192 | 11.6% (+0.4), £200 |
| Marylebone (P06) | 51.7% (+4.8), £409 | 52.7% (−4.3), £483 | 17.3% (+0.9), £308 | 12.1% (+3.1), £336 |

- The shape is unchanged from 4 Dec.
- Mile End is still the weakest submarket for Christmas/NYE (−18.5) and for January (−6.8).
- Shepherd's Bush (+9.1) and Barking (+10.7) lead Christmas. Canary Wharf leads January (+6.5).
- Canary Wharf over Christmas slipped 2.1 points against the 4 Dec pull.

## 2. The new common 20 Dec drop, and 18–19 Dec: engine-side, market demand did not change
**What moved on 20 Dec** (PriceLabs yday → today):

| Ref | 20 Dec | Status | Occ [pull] | Δ STLY | Mixed P50 (yday) |
|---|---|---|---|---|---|
| P06 | 408 → **348** | Blocked (numbers only) | −1.1 | −0.9 | 428 (431) |
| 3588993 Scott Ellis | 459 → **353** (−23%) | **open** | −0.6 | +4.9 | 391 (394) |
| P13 3064856 / twin 3090701 | 287 → **200** (−30%) / 298 → 227 | **open** | +1.3 | **+13.4** | 247 (247) |
| P02 | 182 → 162 | Blocked | – | – | – |
| P11 | 276 → 243 | Booked | −0.7 | −2.7 | 281 (283) |
| P20 | 336 → 285 | Booked | −0.2 | −5.8 | 220 (221) |
| P05 | 678 → 585 | Booked | +0.1 | +0.4 | 499 (501) |
| P04 | 204 → **162** | **open** | +0.2 | **+10.3** | 162 (159) |
| P12 | 266 → 277 | open | −0.3 | −1.4 | 218 (218) |
| 13 / 19 Eagle Wharf | 236 → 222 / 208 → 222 | open | +0.8 | **+11.1** | 189 (189) |

- **Market demand on 20 Dec did not change.** Occupancy moved −1.1 to +1.3 points against the 4 Dec pull, and mixed P50s moved −£3 to +£3. Shepherd's Bush, N1 and Barking are 10–13 points **ahead** of STLY on that night.
- **Cause: the PriceLabs engine.** P20, `reason=true`, refresh 5 Dec 06:33:29Z:
  - 20 Dec: **Demand Factor −10% (STR demand −10%)**, seasonality +0%, occupancy-based −5%, giving 285. `last_price` was 336.
  - The STLY date carries `holiday_events_STLY: "Pre Christmas Season"`.
  - 18 Dec today: demand +3%, seasonality −1%, occupancy −5%, DSO +5%, giving 338 (yday 335).
- **No user edit explains it.** `get_user_logs` for 4–5 Dec has no entry on P06, P13, P11, P20, P05, P02 or 3588993. The only edits are on P04 and 13 Eagle Wharf (below).
- **P04 20 Dec (204 → 162)** combines the engine move with Reyhan's new **−3% DSO on 6–26 Dec, min 3** (5 Dec 00:08:45Z). Reyhan also added **−4% on 2–31 Jan, min 3** (00:08:55Z).
  - Both are PriceLabs discounts. That conflicts with Corentin's direction to cut PriceLabs discounts, so they go to Corentin as **"confirm or revert"**, not as new proposals.
- **Revenue effect is on open nights only.** P11, P20 and P05 are Booked, and P06 and P02 are Blocked.
  - Open nights against the 18–20 Dec block fortnight (11–17 + 21–25 Dec; `f1820.txt`):
    - **3588993: 353 vs 402.4 (−£49.4)**, under the NW8 mixed P50 (391)
    - **P13: 200 vs 222.1 (−£22.1)**, under the Shepherd's Bush mixed P25 (201) with Δ +13.4
    - **P04: 162 vs 174.7 (−£12.7)**, Δ +10.3
    - P12: 277 vs 300.7 (−£23.7), but Mile End is at −1.4 (not compression)
    - 13 EW: 222 vs 225.8 (−£3.8, Arsenal method)
  - The twin 3090701 (227) and 19 EW (222) are at or above their fortnights.

**18–19 Dec: the drop is still in place and was not reversed.** Today vs yday:
- P13: 196 / 209 (224 / 239)
- 3588993: 363 / 403 (368 / 406)
- P11 18 Dec: 246 (249)
- P06: 348 / 365 (359 / 374)
- P05: 562 / 582 (564 / 584)
- P04 (booked): 160 / 165 (173 / 178)
- P20 18 Dec: 338 (335)

The market on 18–19 Dec changed −1.9 to +1.6 points against the 4 Dec pull. Δ STLY is Shepherd's Bush +6.6 / +11.0, NW8 +7.1 / +12.5, N1 +6.2 / +10.3 and Barking +5.5 / +7.4.

Open-night gaps (18–19 method, `f1820.txt`):

| Open night | Ours | Fortnight | Gap |
|---|---|---|---|
| P13 18 Dec | 196 | 220.1 | **−£24.1** |
| P13 19 Dec | 209 | 220.1 | **−£11.1** |
| 3588993 18 Dec | 363 | 398.6 | **−£35.6** |
| 3588993 19 Dec | 403 | 398.6 | priced |
| P11 18 Dec | 246 | 234.6 | priced (Camden Δ −3.5) |
| P20 18 Dec | 338 | 311.2 | priced |
| 13 / 19 EW 18–19 Dec | 239 / 249 | 228.8 / 219.8 | **now priced** (yday −£10.7 / −£5.7) |
| P12 18–19 Dec | 297 / 301 | 298.8 | about level |

**Events on these nights (re-checked 5 Dec):**
- **Horse Show, ExCeL, Thu 17 – Mon 21 Dec.**
  - Catchment: P01 and P07 Blocked; P04 Booked 16–19 Dec and open 20–21 Dec (162 / 201); P20 by proximity, open 17–18 Dec (322 / 338).
  - Market Δ is mixed: Canary Wharf −6.9 / −0.2 / +0.6 / −5.8 / −5.1 (normal to soft); Barking +6.3 / +5.5 / +7.4 / +10.3 / +3.8 (compression).
- **Darts:** no play-related market lift in Camden. Δ is −3.5 to −2.7 on 18–20 Dec.
- **Football:** Arsenal v Man Utd is now **Sun 20 Dec 16:30** (moved from Sat 19 Dec). N1 Δ +11.1 on 20 Dec.

**Read: both the 18–19 and 20 Dec moves are engine recalibrations of the pre-Christmas weekend** (demand factor; Christmas / "Pre Christmas Season" holiday tags on the comparison dates). They are not a market signal. They cost on open nights in submarkets that are ahead of STLY: P13, 3588993 and P04 20 Dec.

## 3. Existing units

### 3a. P12 Mile End: new Booking.com stay 7–15 Dec (8 n)
**The stay** (`get_pms_reservations`, booked **4 Dec 13:27Z**, channel bcom):
- Room **£1,512.23 = £189.03/n** incl. VAT. Ex-VAT £1,260.19 = £157.52/n, which is PriceLabs' `ADR` 157.52.
- Total £1,662; commission £249.33.
- **Handback-aware view:** 7–13 Dec (7 n, £1,323.20, ex-VAT £1,102.67) fall inside the managed period. 14 Dec (1 n, £189.03, ex-VAT £157.52) is the first post-handback night.
- **What it sold against:** in the 4 Dec snapshot (07:xx) 7–14 Dec were **open** at Smoobu 238 / 235 / 244 / 246 / 273 / 281 / 240 / 222 = **£1,979** (still 0.95× PriceLabs £2,085).
  - `listing_data` shows no push between 3 Dec 18:14:59Z and 5 Dec 00:10:05Z, so the sale was made on the old base-284-era Smoobu prices (estimate: no live check at 13:27Z).

| Reference (7–14 Dec, 8 nights) | 8-night value | Paid £1,512.23 vs it |
|---|---|---|
| Mile End mixed 2–3 BR P25 (4 Dec pull, before the sale) | £1,364 | +£148 |
| 2 BR summary P25 162–163 × 8 | £1,304 | +£208 |
| **est. 2 BR P50 (mixed P50 × 0.90)** | **£1,526** | **−£13** |
| 2 BR summary P50 203 × 8 | £1,624 | −£112 |
| **Mile End mixed P50** (203 / 205 / 206 / 219 / 228 / 222 / 209 / 203) | **£1,695** | **−£183** |
| 2 BR summary P75 234 × 8 | £1,872 | −£360 |
| Mile End mixed P75 | £2,115 | −£603 |
| Smoobu at the time (4 Dec snapshot) | £1,979 | −£467 (0.764×) |
| PriceLabs 4 Dec | £2,085 | −£573 (0.725×) |
| Booking.com Standard ≈ Smoobu × 1.15 (estimate) | ≈ £2,276 | ≈ −£764 (0.664×) |
| Standard less the derived Weekly −15% (8 n ≥ 7) | ≈ £1,934 | ≈ −£422 (0.782×; the rest is stacked Booking.com promotions, for the channel agent to size) |

- Market on those nights: occ 31.6–58.8%. Δ is −3.9 / +0.2 / **+8.0** / +0.6 / **+12.6** / **+5.8** / +1.3 / +1.6, so **Fri 11 and Sat 12 Dec are compression nights.** The West Ham v Bristol City home match on Sat 12 Dec (section 4) is not in VENUES.
- **On market terms the stay sold at about the Mile End 2 BR median: −£13 vs est. 2 BR P50, −£112 vs 2 BR P50, −£183 vs the mixed median.** It is above the P25.
- As on the NYE stay, **the bigger gap (£422–£764) is to our own Booking.com list price (weekly discount plus promotions).** It is not a market gap.
- **Since 4 Dec 07:30Z in PriceLabs:** no P12 entries in `get_user_logs` (4–5 Dec). There was a refresh and push at 5 Dec 00:10:05Z. Smoobu now = PriceLabs, so the base-299 prices have finally reached Smoobu.
  - 15–27 Dec are still open in Smoobu (`available=True`), so no re-block. Booked nights 6–14 Dec show +15% in PriceLabs (booked nights; no revenue effect).
  - Smoobu blocks and Airbnb availability are NOT CHECKED here (channel / Smoobu agents).

**Continuing view, 15–27 Dec (13 open nights; min 3, 26–27 Dec min 2):**

| Nights | PriceLabs = Smoobu £ (yday PL) | Mixed P25 / **P50** / P75 | est. 2 BR (×0.91) | Occ / Δ |
|---|---|---|---|---|
| 15–17 Dec | 265 / 263 / 273 = **£801** (691) | 515 / **627** / 781 | 571 | 26.3%; −6.5 / −11.3 / −10.1 |
| 18–20 Dec | 297 / 301 / 277 = **£875** (811) | 551 / **670** / 822 | 610 | 37.8%; −1.0 / +1.4 / −1.4 |
| 21–25 Dec | 308 / 304 / 312 / 312 / 311 = **£1,547** (1,492) | 941 / **1,142** / 1,421 | 1,039 | 31.4%; **−10.3 / −14.7 / −21.4 / −21.5 / −26.1** |
| 26–27 Dec | 326 / 330 = **£656** (623) | 411 / **477** / 582 | 434 | 35.5%; **−26.5 / −29.1** |
| **All 13** | **£3,879 (£298/n)** (yday PL £3,617; yday Smoobu ≈ £3,436) | 2,418 / **2,916** / 3,606 | **2,654** | **32.3%; Δ avg −13.7** |

- **P12 is now above the Mile End mixed P75 on all 13 nights (+£273 in total).** It is +£963 over the mixed P50 and +£850 over 2 BR P75 × 13 (£3,029), in the softest Christmas submarket we track.
- Overnight the listed price rose **+£262 in PriceLabs**, and **≈ +£443 in Smoobu** because the base-299 push landed.
- The rise matches the occupancy-based adjustment easing after the sale (own occ next 30: 27% → 57%). This is inferred: no `reason` was pulled for P12.
- Base 299 vs recommended 281.
- **If P12 continues, these nights are unlikely to sell at these levels. If the handback stands, they should not be on sale.**
- January after the NYE stay (6–31 Jan, 26 open): £5,430 (yday £5,448) vs mixed P50 £4,965 / P75 £6,136. Δ avg −6.5.

### 3b. P13 Shepherd's Bush (3064856): the ~12% overnight drop is the engine
- **Pattern:** 3064856 fell **−11 to −13% on every night 6–19 Dec**, **−30% on 20 Dec**, and **−6% to −7% on 21–31 Dec**. The twin 3090701 moved 0 to −2%, except 20 Dec (298 → 227).
- **No edit is logged** on either ID.
- **15 Dec breakdown** (`reason=true`, refresh 06:35:46Z):
  - seasonality −1%, demand −8%
  - **Occupancy-Based Adjustment −25%**
  - **Booking Recency Factor (custom) −6%**
  - DSO +3%
  - result 178 (last price 202; "Low Demand")
- `get_customizations` shows the Booking Recency Factor **on, at default**: "Gradual discount from 5% (no bookings in the last 15 days) up to 15% (no bookings in the last 45 days), affecting prices for the next 30 days". The occupancy profile is "Aggressive"; the 0–15 day band is −25% at 20% occupancy and −20% at 30–40%.
- **Read:** the split matches both factors stepping in: −12% inside 15 days (recency plus an occupancy-band step) and −6% on days 16–30 (recency only).
  - The most recent P13 booking in `reservations.csv` was made **16 Nov (19 days ago)**.
  - Yesterday's breakdown was not pulled, so the before/after factor values are NOT CHECKED. Why only 3064856 triggered (the twins count bookings separately) is NOT CHECKED.
- **Effect on the market (one flat, two listings):**
  - **13–21 Dec (9 open): 3064856 £1,790** (yday £2,078, **−£288**) vs Shepherd's Bush mixed P50 £2,080 (**−£290**). That is about the est. matched £1,789 and only +£51 over the mixed P25 £1,739.
  - It is **under the mixed P25 on 6 of 9 nights** (14–18 and 20 Dec). The twin is at £2,029.
  - Δ +6.1 / −0.2 / −12.8 / −5.6 / −2.5 / **+6.6 / +11.0 / +13.4 / +9.3**.
- **18–20 Dec at 196 / 209 / 200 vs mixed P50 245 / 252 / 247 is the clearest under-market pricing in the account, on Shepherd's Bush's strongest pre-Christmas nights.**
- 9 Dec: open orphan at 143 (yday 162), min 2 between the 7–8 and 10–12 blocks.
- 3–29 Jan: £5,046 (yday £5,029). That is −£333 vs mixed P50 and +£420 vs est. matched; January is unaffected.
- **14 Feb England v France: 230 vs fortnight 227.9 (priced, +£2.1)**. Mixed P50 211; Δ +0.4.

### 3c. Eagle Wharf N1 (unmapped): 13's ~20% rise follows a NEW Airbnb stay
- **New stay on 13 Eagle Wharf (3593000): Airbnb 8–15 Dec (7 n), booked 4 Dec 11:10Z.** Rental £995.04 (£142.15/n = PriceLabs `ADR`), total £1,145 incl. £150 cleaning, commission £177.48.
  - The Dispatcher's note "Smoobu unmapped counts unchanged" should be re-checked against this.
  - Since a 13 EW Airbnb booking now exists for 8–15 Dec, the "13 missing from Airbnb 7–17 Dec" item needs a re-check by the channel agent.
- **The +19 to +24% is the engine, not a setup change.**
  - 13 EW 6–19 Dec now prices **identically to 19 EW** (for example 15–19 Dec 205 / 212 / 213 / 239 / 249 on both).
  - 15 Dec breakdown (refresh 00:10:47Z): seasonality −12%, demand −7%, **occupancy-based −15%**, no DSO, giving 205 (last price 169). Own occ next 30 went 27 → 47% after the 7-night sale.
  - The logged edits (Reyhan, 5 Dec 00:09–00:10Z) only touch **24–26 Dec +5%, 26 Dec min 3, 27 Dec +5% min 2**. They mirror 19 EW's 3 Dec edits.

| Stay 8–14 Dec nights | 7-night value | Paid £995.04 vs it |
|---|---|---|
| N1 1 BR summary P25 139 × 7 | £973 | +£22 |
| N1 mixed 0–2 BR P25 (4 Dec pull) | £1,065 | −£70 |
| est. 1 BR P50 (mixed P50 × 0.88) | £1,158 | −£163 |
| 1 BR summary P50 173 × 7 | £1,211 | −£216 |
| N1 mixed P50 | £1,316 | −£321 |
| PriceLabs at booking (4 Dec: 191 / 194 / 210 / 224 / 222 / 175 / 167) | £1,383 | −£388 (0.719×) |
| PL less Airbnb weekly −15% | £1,176 | −£181 (0.846×; a hidden 0.9 would explain 0.94×; channel agent) |

- Market occupancy on those nights is 47–71%, with Δ −3.0 to +5.4 (normal). **It sold at about the 1 BR P25: £163–£216 under the 1 BR median (estimate).**
- 13 EW 23–27 Dec (+5% DSO): £1,204 (yday £1,170) vs mixed P50 £1,013 / P75 £1,251. Δ +0.8 / +4.3 / −2.2 / −6.9 / −8.5.
- **20 Dec Arsenal v Man Utd (Sun 16:30, Δ +11.1):**
  - 13 EW 222 vs fortnight 225.8 (**−£3.8**; yday priced)
  - 19 EW 222 vs 215.1 (**now priced**; yday −£3.9)
- **London Art Fair 19–24 Jan** (soft: Δ −6.4 to −0.2): both units 184–199 vs fortnight 187.4 / 187.5. Priced except 24 Jan (−£3.4 / −£3.5). Both are above the mixed P50 (£1,029 for 6 n).
- 19 EW NYE 28 Dec – 2 Jan: £1,604 vs mixed P50 £1,272 / P75 £1,639. Δ −0.7 to +2.2.
- Open 6 Dec – 31 Jan:
  - 13 EW: 44 n, £8,901 (P50 £7,870)
  - 19 EW: 50 n, £10,232 (P50 £9,103)

### 3d. P11 Camden: darts and January (Smoobu = PriceLabs; base 286 = recommended)
| Nights | Ours (yday) | Mixed P25 / **P50** / P75; est. matched (×1.05) | Occ Δ | Read |
|---|---|---|---|---|
| Darts R1 14–17 Dec | 184 / 185 / 189 / 207 = **£765** (£771) | 750 / **961** / 1,185; ≈ 1,009 | −6.8 / −6.6 / −6.6 / −4.5 | **−£196 vs P50**; about at P25 |
| 18 Dec | 246 (249) | 222 / 272 / 336 | −3.5 | the 18–19 Dec drop; −£26 vs P50 |
| 23–25 Dec (23 = R2) | 274 / 252 / 259 = **£785** (£836) | 670 / **876** / 1,154 | +0.8 / −2.9 / −12.5 | −£91 vs P50 (engine −£51 overnight; P11 20–27 Dec −6 to −13%) |
| 3 Jan darts final | 178 (181) | 172 / **217** / 273 | +0.6 | priced vs fortnight (164.1, +£13.9) |
| 4–31 Jan (28 open) | **£4,596** (£4,548) | 4,564 / **5,582** / 7,243; ≈ 5,861 | +4.4 avg (late Jan +5 to +11) | **28 of 28 under P50 (−£986)**; +£32 over P25 |

- All 9 open darts nights: **£1,974** (yday £2,037) vs mixed P50 £2,326 (**−£352**). All 9 are under the P50. Camden is still 4.5–6.8 points under STLY on R1, so darts is not lifting Camden in the data.

### 3e. P05 St John's Wood (4 BR; base 550 vs recommended 537)
- **Valentine's 13–16 Feb (open, min 4)**, live (`get_listing_prices`, refresh 06:33:26Z): 464 / 429 / 422 / 429 = **£1,744** (yday £1,756).
  - Against the market: 4 BR P25 × 4 = £1,800 (−£56); mixed P50 £1,466; est. 4 BR ≈ £1,701 (+£43). Δ **+8.0** / +2.3 / −3.0 / −1.9.
  - **14 Feb (Sun) 429:**
    - **£438.6** by the method (14 nights 7–21 Feb, neighbourhood `final_price`): **−£9.6** (yday −£8.8)
    - **£443.5** live, excluding the booked 7–10 Feb: **−£14.5** (yday −£14.2)
  - 13 Feb (464) is priced. The market's strongest night in the week is Sat 13 Feb (+8.0), and Fri 12 Feb (461) is +6.6.
- 6–11 Feb stay (paid £1,487.14): market Δ is now +12.1 / +11.5 / +11.5 / +7.3 / +6.0 (yday +11.3 / +11.3 / +11.2 / +7.1 / +6.7). The left-on-table estimates stand at ≈ £335–£608.
- December open: 7–8 Dec 425 / 425 and 13–14 Dec 448 / 437, against the 4 BR P50 × 2 of £1,134 (−£284 / −£249). Orphans: 21 Dec £2,105 and 29 Dec £2,461.
- January (25 open) £8,811 (yday £8,764): +£195 vs mixed P50 and −£1,184 vs est. matched. 9 of 25 nights are under P50.

### 3f. 3588993 Scott Ellis Gardens (NW8): NYE still open
- **29 Dec – 3 Jan: 703 / 683 / 683 / 559 / 526 / 372 = £3,526** (yday £3,496, +£30, no edit logged).
  - vs NW8 mixed P50 £2,533: **+£993**
  - vs mixed P75 £3,219: **+£307**
  - vs est. 3 BR P50 ≈ £2,457: +£1,069
  - Δ −6.6 / −4.5 / +2.0 / **+11.1 / +9.5 / +5.6**. Min 4 on 29–31 Dec.
- Read: unchanged. 29–31 Dec are priced over P75 in a market behind STLY (the risk nights). 1–3 Jan are where NW8 is ahead.
- **20 Dec 459 → 353** (section 2): −£49.4 vs fortnight, under P50 391, Δ +4.9.
- December open (14 n): £5,930 (yday £6,024). All open 6 Dec – 31 Jan (45 n): £15,138 vs P50 £14,492. 28 of 45 nights are under P50, mostly in January.

### 3g. P20 Waterford Court (Smoobu = PriceLabs; base 330 vs recommended 334)
| Block | Ours (yday) | Mixed P50 / P75; est. matched | Occ Δ | Read |
|---|---|---|---|---|
| 14–17 Dec | 280 / 278 / 279 / 322 = **£1,159** (£1,171) | 862 / 1,073; ≈ 957 | −7.4 / −7.5 / −6.1 / −6.9 | +£86 over mixed P75 in a soft market |
| 18 Dec (Horse Show; Kasabian O2) | **338** (335) | 228 / 289 | −0.2 | priced vs fortnight 311.2 (+£26.8) |
| 26 Dec orphan | 602 (633) | 250 / 318 | −0.2 | 1.9× mixed P75 |
| 3–31 Jan (29 open) | **£6,249** (£6,289) | 5,657 / 7,359; ≈ 6,279 | **+6.6 avg** | level with est. matched (−£30) |
| **EAG 12–14 Jan** | 207 / 213 / 202 = £622 | 574 / 757 | **+8.1 / +7.3 / +9.5** | vs fortnight 207.2: 12 Jan −£0.2, 13 Jan +£5.8, **14 Jan −£5.2** |

- 20 Dec dropped 336 → 285 (booked; Demand Factor −10%). The other nights 20–29 Dec are down ~6–15%, all booked.

### 3h. P04 Barking (Smoobu = PriceLabs; base 200 vs recommended 201)
- **New Reyhan DSOs (5 Dec 00:08Z): −3% on 6–26 Dec (min 3), −4% on 2–31 Jan (min 3).** These are "confirm or revert" items for Corentin (see section 2).
- December open (11 n): £1,813 (yday £1,951, −£138) vs mixed P50 £1,743 (+£70). 7 of 11 nights are under P50.
  - 20 Dec 162 (yday 204), Δ +10.3.
  - 21–23 Dec 201 / 200 / 202, still priced vs fortnight 150.4.
- January (28 open): £3,920 (yday £4,008, −£88), at 6.9% market occupancy. 27 of 28 nights are under P50 (−£278).
- EAG 12–14 Jan: 138 / 139 / 140 vs fortnight 137.2 (priced, +£0.8 to +£2.8). Δ −3.4 / −1.2 / +3.5.

### 3i. P06 Marylebone (numbers only)
Three open nights: 6–7 Dec 296 / 268 and 12 Dec 538 = **£1,102** (yday £1,104), against mixed P50 £1,182 / P75 £1,513. Δ +0.8 / +4.0 / +8.1.

### 3j. P14 Primrose Hill (numbers only)
- `prices.csv` 5 Dec: **60 of 60 nights (6 Dec – 3 Feb) open, none booked.** Price is **565 on every night**; min stay 3 (35 n) / 4 (25 n). Sum **£33,900**.
- `listing_data`: base 565, min 565, recommended 503; refresh 5 Dec 06:17:45Z.
- `pl_kpis`: our occ 7/30/60 0 / 0 / 0%; market occ 59 / 46 / 29%.

## 4. Demand calendar, next 90 days (5 Dec – 5 Mar)
**Re-checked 5 Dec 2026, about 07:25Z, by WebSearch restricted to the venue / organiser / official domain.**
- WebFetch of londonhorseshow.com, www.alexandrapalace.com and help.arsenal.com failed with ENOTFOUND, so no page was read.
- No source states attendance figures.

Sources:

| Event | Dates and details | Sources |
|---|---|---|
| London International Horse Show, ExCeL | **Thu 17 – Mon 21 Dec** (FEI schedule 16–21 incl. setup) | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [FEI schedule PDF](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) |
| World Darts Championship, Alexandra Palace | **11 Dec – 3 Jan**; early rounds to 23 Dec; R3 from 27 Dec; QF 1 Jan; SF Sat 2 Jan 19:30; final Sun 3 Jan 20:00. Conflict: a PDC ballot page says 4 Jan | [schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC FAQ](https://identity.pdc.tv/wcfaq) |
| **Arsenal v Man Utd, Emirates** | **Sun 20 Dec 16:30 (moved from Sat 19 Dec)**. Arsenal: "subject to change". Ticket page shows "08:30", a time-zone display conflict | [rearranged](https://www.arsenal.com/news/four-premier-league-games-in-december-rearranged-aEZa13B0GnMw), [ticket info](https://www.arsenal.com/ticket-information/ticket-information-arsenal-v-manchester-united-a2BJe2M3BAle) |
| Other Arsenal home games | Bournemouth: 4 Dec residents' page said 13 Dec 14:00, today's fixture list says "set to move" (**UNVERIFIED today**); Ipswich Sat 2 Jan 15:00; Brentford Tue 5 Jan 19:30 (one list says Wed 6); Newcastle Sat 23 Jan (fixture list) | [fixture list](https://www.arsenal.com/news/arsenals-202627-premier-league-fixture-list-aONqx5R7tK9m) |
| West Ham, London Stadium (not in VENUES; nearest is P12 Mile End) | Middlesbrough Tue 8 Dec 20:00; **Bristol City Sat 12 Dec 15:00**; Norwich Sat 26 Dec 15:00 (fixtures page shows 19 Dec: conflict); Millwall Sun 21 Feb 12:00 | [home matches](https://www.whufc.com/en/tickets/home-matches), [fixtures](https://www.whufc.com/en/matches/mens-team/fixtures) |
| NYE fireworks | **Thu 31 Dec 20:00 – Fri 1 Jan 00:30**; Ticketmaster only, £20–55; final batch on sale; resale from 7 Dec | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| The O2 arena | Jingle Bell Ball 5–6 Dec; Bryson Tiller 7 Dec; Ocean Colour Scene 9 Dec; Pete Tong 11–12 Dec; RnB Winter Ball 13 Dec; McLaren LIVE 14 Dec (one listing 8 Dec) and Five Finger Death Punch 14 Dec; Darkness 16 Dec; Greg Davies 17 Dec; Kasabian 18 Dec; Disney On Ice 24 Dec – 3 Jan; Hot Wheels 9–10 Jan; Anirudh 16 Jan (yday 15–16); A Boogie 27 Jan; Two Door Cinema Club 28 Jan; Jack Whitehall 31 Jan. Kehlani 8 Dec: still absent (UNVERIFIED) | [O2](https://www.theo2.co.uk/events/venue/the-o2-arena) |
| EAG Expo / EAG360, ExCeL | **Tue 12 – Thu 14 Jan**, 10:00–18:00 | [ExCeL](https://www.excel.london/whats-on/eag-expo-2026), [eagexpo.com](https://www.eagexpo.com/) |
| London Art Fair, BDC N1 | **19–24 Jan** (preview Tue 19, public 20–24) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [fair](https://www.londonartfair.co.uk/) |
| England v France, Allianz Stadium (Twickenham) | **Sun 14 Feb 15:10** (the ticketing page key-timings table says KO "TBC") | [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027), [Six Nations](https://www.sixnationsrugby.com/fr/news/1203762/calendrier-2027-guide-complet-match-par-match) |
| Valentine's Day | Sun 14 Feb (calendar) | – |
| Not re-checked today (carried) | BDC FOCUS/GIANT 7–8 Dec, droidcon 10–11 Dec, Adventure Travel Show 9–10 Jan, Garden Press 16 Feb, Workspace Design Show 24–25 Feb; MegaCon ExCeL 23–24 Jan (date conflict); Cisco Live ExCeL 8–12 Feb | – |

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
| 6 Dec | Jingle Bell Ball | O2 | P04 | −3.0 soft | **146 vs 149.7** | **no (−£3.7)** (−3% DSO + engine) |
| 7–14 Dec | (no verified event in catchment); West Ham 8 & 12 Dec | London Stadium | **P12 sold 7–15 Dec at £189.03/n** | −3.9 to **+12.6** (11–12 Dec compression) | paid £1,512 vs mixed P50 £1,695 / est. 2 BR £1,526 | sold at about the 2 BR median |
| 8–14 Dec | FOCUS/GIANT, droidcon (not re-checked); Arsenal 9 Dec | BDC / Emirates | **13 EW sold 8–15 Dec at £142.15/n** | −4.5 to +5.4 | paid £995 vs 1 BR P50 × 7 £1,211 | sold at about the 1 BR P25 |
| 13 Dec | RnB Winter Ball / Arsenal (UNVERIFIED today) | O2 / Emirates | P04; 19 EW | +6.9; −0.2 | P04 154 vs 149.6; 19 EW 213 vs 227.1 | P04 yes; 19 EW no (−£14.1, normal demand) |
| 14–17 Dec | Darts R1; McLaren / FFDP 14, Darkness 16, Greg Davies 17 | Ally Pally / O2 | P11; P20 | P11 −6.8 / −6.6 / −6.6 / −4.5; P20 −7.4 / −7.5 / −6.1 / −6.9 (soft) | P11 **184 / 185 / 189 / 207 vs 248.6**; P20 16 Dec **279 vs 311.9**, 17 Dec 322 | **P11 no; P20 16 Dec no**, 17 Dec now yes |
| 17–21 Dec | Horse Show (+ Kasabian O2 18 Dec) | ExCeL / O2 | P20 17–18; P04 20–21 | P20 −6.9 / −0.2; P04 +10.3 / +3.8 | P20 18 Dec 338 vs 311.2; P04 21 Dec 201 vs 150.4; P04 20 Dec 162 vs 150.4 | yes (P04 20 Dec is under its local 18–20 fortnight, −£12.7) |
| 18–20 Dec | pre-Christmas weekend; **engine drop** (section 2) | – | P13, 3588993, P12, EW | SB +6.6 / +11.0 / +13.4; NW8 +7.1 / +12.5 / +4.9 | see section 2 | **no on P13 (3 nights), 3588993 18 & 20 Dec** |
| **20 Dec** | **Arsenal v Man Utd 16:30** | Emirates | EW ×2 (P08 Blocked) | **+11.1** | 13 EW 222 vs 225.8; 19 EW 222 vs 215.1 | 13 **no (−£3.8)**; 19 yes |
| 15–27 Dec | (P12 open if continuing; West Ham v Norwich 26 Dec, date conflict) | London Stadium | P12 | 26.3–37.8% occ; Δ to −29.1 | £3,879 vs mixed P50 £2,916 / P75 £3,606 | over-priced vs a soft market |
| 23 Dec | Darts R2 | Ally Pally | P11 | +0.8 | 274 vs 253.8 | yes (+£20.2) |
| 24–25 Dec | no darts (inferred); Disney On Ice from 24 | – / O2 | P11 | −2.9 / −12.5 | 252 / 259 vs 253.8 | 24 Dec −£1.8 (no play) |
| 26 Dec | Disney On Ice | O2 | P20 | −0.2 | 602 vs 320.6 | yes (orphan) |
| 27 Dec – 3 Jan | NYE; darts R3 – final | Embankment / Ally Pally | 19 EW 28 Dec – 2 Jan; 3588993 29 Dec – 3 Jan; P12 sold 28 Dec – 5 Jan | N1 −2.8 to +2.2; NW8 −6.6 to +11.1; Mile End −20 to −1 | 19 EW £1,604 vs P50 £1,272; 3588993 £3,526 vs P50 £2,533 | yes (both above P50) |
| 3 Jan | Darts final | Ally Pally | P11 | +0.6 | 178 vs 164.1 | yes (+£13.9) |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 **+8.1 / +7.3 / +9.5**; P04 −3.4 / −1.2 / +3.5 | P20 207 / 213 / 202 vs 207.2; P04 138 / 139 / 140 vs 137.2 | P20 **12 Jan no (−£0.2), 14 Jan no (−£5.2)**; P04 yes |
| **19–24 Jan** | **London Art Fair** | BDC N1 | EW ×2 | −6.4 to −0.2 (soft) | 184–199 vs 187.4 / 187.5 | yes except 24 Jan (−£3.4 / −£3.5) |
| 23–24 Jan | MegaCon (date conflict, not re-checked) | ExCeL | P20 | – | 235 / 205 vs 213.9 | 24 Jan no (−£8.9) |
| 8–12 Feb | Cisco Live (not re-checked) | ExCeL | P20, P04 | – | P20 253–296 vs 251.7; P04 169–182 vs 166.4 | yes |
| **13–16 Feb** | **Valentine's (Sun 14)** | – | P05; EW | P05 +8.0 / +2.3 / −3.0 / −1.9; N1 −6.0 | P05 14 Feb **429 vs 438.6 method / 443.5 live** | **P05 no (−£9.6 / −£14.5)** |
| 14 Feb | England v France 15:10 | Twickenham | P13 | +0.4 | 230 vs 227.9 | yes (+£2.1) |

## 5. Missed compression: open nights on events priced at or below the fortnight
Same method and 17 Nov event set, nights 6 Dec – 17 Jan (`analyse05.py`; `cmp05.py` on `m04/out04.txt` vs `m05/out05.txt`). 4 Dec values are in brackets. All nights are bookable (`available=True`), and PriceLabs = Smoobu on all of them.

| Ref | Night | Event | Ours 5 Dec (4 Dec) | Fortnight £ (4 Dec) | Gap £ (4 Dec) |
|---|---|---|---|---|---|
| P04 | 6 Dec | Jingle Bell Ball | 146 (159) | 149.7 (160.8) | 3.7 (1.8) |
| **P11** | **14 Dec** | Darts R1 | 184 (186) | 248.6 (258.3) | **64.6** (72.3) |
| **P11** | **15 Dec** | Darts R1 | 185 (187) | 248.6 (258.3) | **63.6** (71.3) |
| **P11** | **16 Dec** | Darts R1 | 189 (191) | 248.6 (258.3) | **59.6** (67.3) |
| **P11** | **17 Dec** | Darts R1 | 207 (207) | 248.6 (258.3) | **41.6** (51.3) |
| P11 | 24 Dec | Darts block (no play) | 252 (272) | 253.8 (276.2) | 1.8 (4.2) |
| **P20** | **16 Dec** | Darkness / Horse Show block | 279 (280) | 311.9 (327.5) | **32.9** (47.5) |
| ~~P04~~ | ~~8 Dec~~ | Kehlani (UNVERIFIED) | 151 (161) | 149.6 (161.7) | now priced (−1.4) (0.7) |
| ~~P11~~ | ~~25 Dec~~ | Darts block (no play) | 259 (273) | 253.8 (276.2) | now priced (−5.2) (3.2) |
| ~~P20~~ | ~~17 Dec~~ | Greg Davies / Horse Show | 322 (323) | 311.9 (327.5) | now priced (−10.1) (4.5) |
| | | **Total, same event set** | | | **7 nights / £267.8** (4 Dec **10 / £324.1**) |
| | | Verified events only | | | 7 / £267.8 |
| | | Event nights with play / show (excl. P11 24 Dec) | | | 6 / £266.0 |

**Change vs yesterday: −3 nights, −£56.3.**
- **Three nights dropped out: −£8.4.** P04 8 Dec £0.7, P11 25 Dec £3.2 and P20 17 Dec £4.5.
- On the 7 remaining nights, **our event-night prices FELL £40 in total, which widens the gap.**
  - P04 6 Dec −13 (Reyhan's −3% DSO plus engine)
  - P11 24 Dec −20
  - P11 R1 −2 / −2 / −2 / 0
  - P20 16 Dec −1
- **Fortnight drift: −£87.9, which narrows the gap.**
  - P11 R1 fortnight 258.3 → 248.6 (−£9.7 × 4), because P11 20–27 Dec fell 6–13%
  - P20 16 Dec 327.5 → 311.9 (−£15.6), because P20 20–29 Dec fell
  - P11 24 Dec −£22.4
  - P04 6 Dec −£11.1 (the −3% DSO on the surrounding nights)
- **Read: the headline improved only because the surrounding nights got cheaper (the 20 Dec / Christmas-week engine drop and the P04 DSO). No event night was raised.**
  - The darts R1 gap is still the main item: P11 14–17 Dec are £229 under their fortnight and £196 under the Camden mixed P50, with Camden 4.5–6.8 points under STLY.
  - P20 16 Dec (−£32.9) is the only other material night, and P20's market is 7.5 points under STLY.

**Not counted** (outside the 17 Nov set, after 17 Jan, or no verified event):
- **18–20 Dec engine drop on compression nights:**
  - **P13 18 / 19 / 20 Dec: £24.1 + £11.1 + £22.1** (Δ +6.6 / +11.0 / +13.4)
  - **3588993 18 / 20 Dec: £35.6 + £49.4** (Δ +7.1 / +4.9)
  - P04 20 Dec £12.7 vs its local 18–20 fortnight (Δ +10.3; priced under the headline Christmas-block method)
  - P12 20 Dec £23.7 (Mile End −1.4; not compression)
- **13 EW 20 Dec Arsenal v Man Utd (verified, moved to 20 Dec): £3.8** (Δ +11.1)
- P20 EAG 12 Jan **£0.2** and 14 Jan **£5.2** (Δ +8.1 / +9.5, verified trade show)
- **P05 14 Feb Valentine's: £9.6 by the method, £14.5 live**
- P20 MegaCon 24 Jan £8.9 (date conflict)
- Eagle Wharf, normal or soft:
  - 19 EW 13 Dec £14.1 (Arsenal v Bournemouth, UNVERIFIED today)
  - Adventure Travel Show 9–10 Jan £4.6 / £5.6 (13) and £1.1 / £2.1 (19), not re-checked
  - Art Fair 24 Jan £3.4 / £3.5
  - EW 14 Feb £5.0 (N1 −6.0)

**Larger under-market items outside the headline:**
- **P13 3064856 13–21 Dec: £1,790, −£290 vs mixed P50 and under the mixed P25 on 6 of 9 nights. The Booking Recency and occupancy factors took −£288 overnight; Shepherd's Bush is +6.6 to +13.4 on 18–21 Dec.**
- P11 January −£986 vs mixed P50; P11 darts (all open) −£352
- P12 7–15 Dec stay £1,512.23: −£13 vs est. 2 BR P50, −£183 vs mixed P50. Market-neutral; the gap is to our own list price.
- 13 EW 8–15 Dec Airbnb stay £995.04: −£163 vs est. 1 BR P50, −£216 vs 1 BR P50 × 7; 0.846× PriceLabs after the weekly discount
- P05 6–11 Feb stay (−£335 to −£608, unchanged); P05 7–8 / 13–14 Dec −£284 / −£249 vs the 4 BR median
- P04 January −£278 vs mixed P50 (6.9% occupancy), now with a −4% DSO

**Priced above a soft market:**
- **P12 15–27 Dec, 13 n £3,879, above the Mile End mixed P75 on 13 of 13 nights, Δ avg −13.7** (+£262 overnight in PriceLabs, ≈ +£443 in Smoobu)
- P20 14–17 Dec (+£86 over mixed P75, Δ −6 to −7.5)
- Orphans P05 21 / 29 Dec (2,105 / 2,461) and P20 26 Dec (602)
- 3588993 NYE (+£307 over P75; 29–30 Dec under STLY)

Data gaps:
1. **Market source.** PriceLabs Nearby Listings only (Airbnb-derived; the summary horizon is not stated). Daily percentiles mix bedroom counts (Mile End 2–3 BR, P05 3–5 BR, N1 0–2 BR, NW8 2–4 BR), so every "est. matched", 2 BR, 1 BR, 4 BR and "left on the table" figure is an ESTIMATE. No Market Dashboard or Competitor Listings were pulled. Not pulled: 3593001 (same coordinates as 3593000), P14, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Causes.**
   - **20 Dec:** Demand Factor −10% is confirmed on P20 only. The other listings are inferred from the same date and the absence of edits.
   - **P13 −12%:** consistent with Booking Recency (default) plus an occupancy band. Yesterday's breakdown was not pulled, so the before/after is NOT CHECKED, and so is why the twin did not trigger.
   - **13 EW:** occupancy-based −15% today; yesterday's factor is NOT CHECKED.
   - **P12 15–27 Dec rise:** inferred from occupancy (no `reason` pulled).
3. **P12.** Handback status is still unconfirmed (Corentin; policy says 13 Dec).
   - The Smoobu price at 13:27Z on 4 Dec is taken from the 07:xx snapshot plus the absence of any push. It was not observed live.
   - Booking.com Standard and promotion prices are NOT CHECKED, so the ×1.15 and −15% lines are estimates.
   - Smoobu blocks and Airbnb closure from 13 Dec are NOT CHECKED here.
4. **13 Eagle Wharf.** The new Airbnb 8–15 Dec stay (booked 4 Dec 11:10Z) conflicts with the Dispatcher's "unmapped counts unchanged" note; reconcile against Smoobu. Airbnb rules for EW and the 0.846× gap are for the channel agent.
5. **`user_price` lag.** In the 5 Dec raw price files `user_price` equals the previous run's `price`, while Smoobu equals `price` (for example P13 13 Dec: price 188, user_price 212, Smoobu 188). All figures here use `price`. The pricelabs agent should confirm which field is the pushed one.
6. **Events** are domain-restricted search summaries, not page reads. These hosts must be allowed in the session's network settings: londonhorseshow.com, www.alexandrapalace.com and help.arsenal.com (all ENOTFOUND today), plus www.theo2.co.uk, www.london.gov.uk, www.excel.london, www.whufc.com, www.sixnationsrugby.com and help.englandrugby.com (untested).
   - Open conflicts: darts end 3 vs 4 Jan; no play 24–26 Dec is inferred; Arsenal v Bournemouth date ("set to move"); Brentford 5 vs 6 Jan; West Ham v Norwich 19 vs 26 Dec; McLaren 8 vs 14 Dec; Kehlani absent; MegaCon dates; England v France KO "TBC" on one page.
   - BDC events, MegaCon and Cisco were not re-checked. No source states attendance.
