## PriceLabs audit (D = 2026-12-02)

**Sources**
- Snapshot `data/snapshots/2026-12-02/`: `listings.csv`, `prices.csv`, `market.csv` (2 Dec rows), and `raw/` (`listing_data.json` plus 19 `prices_*.json` files covering 3 Dec 2026-31 Jan 2027). Baseline: `reports/2026-12-01/sections/pricelabs.md` and `data/snapshots/2026-12-01/`. Also `reports/2026-12-02/kpi_pack.json`.
- **Live PriceLabs reads on 2 Dec, 07:2x-07:4xZ.** All were read-only and all returned 200:
  - `get_listing_data` (all listings)
  - `get_user_logs` for listing, account and group (1-2 Dec). The account and group calls went out together in one message, which breaks the one-call-per-message rule once. Both were read-only and both returned 0 entries.
  - `get_listing_prices` for 3064196 (P11) and 3588993 (Scott Ellis)
  - `get_customizations` and `get_listing_date_overrides` for 3593000 and 3593001
  - `get_neighbourhood_data` for 3593000
- **Live Smoobu reads (GET only):**
  - `/api/rates` for 10 apartments, 2 Dec-31 Jan, read at **07:23:04Z**
  - `/api/reservations` and price elements for 3593000 / 3593001 (amounts and channel only)
- No write, sync or refresh tool was called. Scripts and the rates dump are in `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/pl02/`.
- **Policy respected:**
  - P02/P03/P06/P07 blocks are intentional. P14 is a special setup: numbers only.
  - P13 is one flat. The 15%/20% stay discounts and the Visibility Booster are policy.
  - P04 is never sold under 3 nights; P04 2 Dec is deprioritised.
  - Handbacks are excluded (P12 after 13 Dec).
  - Reyhan's edits that conflict with standing decisions go to Corentin as **confirm or revert**.

### First questions answered

**(a) The 55 PriceLabs-vs-Smoobu "mismatches" on P05 (22), P11 (12), P04 (12) and P13 (9) are a snapshot timing artefact, not a sync failure. Smoobu is NOT stale.**
- **What the snapshot mixed:** the PriceLabs price files for these listings were refreshed on 1 Dec at 21:32:40-21:35:09Z. Those listings then refreshed and **pushed again on 2 Dec at 07:16:20-07:16:28Z** (live `get_listing_data`). The snapshot's Smoobu column was read after that push.
  - Proof: snapshot `smoobu_price` equals live Smoobu at 07:23:04Z on every date.
  - `listings.csv` still shows `last_push` 21:3xZ because the listing data was pulled before 07:16Z.
- **Live check:** the PriceLabs `price` at the 07:16Z refresh equals the live Smoobu rate on **every open night checked**:
  - P11 3064196: 39 open nights. For example 3 Dec **£187** (the 21:32Z file said £239), 17 Dec £202, 31 Jan £164.
  - Scott Ellis 3588993: 39 open nights. For example 17 Dec £347 (the file said £456), 29 Dec £1,409.
- **P05, P04 and the P13 twins** follow the same pattern: same 07:16Z push, and snapshot Smoobu equals live Smoobu. Live PriceLabs prices for them were not re-read: NOT CHECKED.
- **The snapshot also left out unmapped listings.** It has no Smoobu rate for 3090701, 3588993 and the two new flats. Live, 3090701 shows 17 and 3588993 shows 35 of the same timing differences. 3593000 / 3593001 show 0.
- **`kpi_pack` `sync_issues` for P04/P05/P11/P13 should be treated as false positives.**
  - Fix for the pipeline: pull PriceLabs prices and Smoobu rates in the same minute, or re-read the price files after reading Smoobu.
- **Live on the OTAs:** Smoobu holds the current PriceLabs price (Booking.com Standard should be Smoobu x1.15 per `policy.json` `channel_pricing.booking_markup`). Airbnb and Booking.com pages: NOT CHECKED here (channel section).

**(b) t-pl-push-1811 day 15. Rule (b) FAILED again on 2 Dec for P12, P20, P13-Vrbo, P02 and P01.** (Sources: `listings.csv` 1 and 2 Dec; live `get_listing_data` 07:2xZ.)

| Listing | Previous push (Z) | Next push(es) (Z) | Gap | <24 h | Latest by 07:00Z |
|---|---|---|---|---|---|
| **P12 2699998** | 30 Nov 23:44:25 | 2 Dec 06:33:18 | **30 h 48 m 53 s** | **FAIL** (deadline 1 Dec 23:44:25 missed by 6 h 49 m) | yes |
| **P20 3547481** | 30 Nov 23:44:57 | 2 Dec 06:33:21 | **30 h 48 m 24 s** | **FAIL** (missed by 6 h 48 m) | yes |
| **P13 Vrbo `_3d48…`** | 30 Nov 12:24:20 | 1 Dec 21:36:18 | **33 h 11 m 58 s** | **FAIL** (deadline 1 Dec 12:24:20 missed by 9 h 12 m) | yes |
| P02 2999946 | 1 Dec 00:22:59 | 2 Dec 00:23:30 | 24 h 00 m 31 s | fail by 31 s | yes |
| P01 3320302 | 1 Dec 02:51:02 | 2 Dec 02:53:34 | 24 h 02 m 32 s | fail by 2 m 32 s | yes |
| P11 3064196 | 30 Nov 23:44:35 | 1 Dec 21:32:41, then **2 Dec 07:16:20** | 21 h 48 m / 9 h 44 m | ok | yes (21:32Z); the morning push came **16 min after 07:00Z** |
| P05 3166592 | 30 Nov 23:44:47 | 1 Dec 21:33:37, then 2 Dec 07:16:23 | 21 h 49 m / 9 h 43 m | ok | as P11 |
| P04 3562176 | 30 Nov 23:45:14 | 1 Dec 21:34:14, then 2 Dec 07:16:27 | 21 h 49 m / 9 h 42 m | ok | as P11 |
| P13 3064856 / 3090701 | 1 Dec 06:42:07/08 | 1 Dec 21:33:10/14, then 2 Dec 07:16:22/28 | 14 h 51 m / 9 h 43 m | ok | as P11 |
| 3588993 Scott Ellis | 1 Dec 06:42:08 | 1 Dec 21:35:10, then 2 Dec 07:16:28 | 14 h 53 m / 9 h 41 m | ok | as P11 |
| 3593000 / 3593001 Eagle Wharf | (new) | 1 Dec 21:28:06/19, then 2 Dec 07:15:56 | 9 h 48 m | ok | as P11 |
| P14 / P06 | 1 Dec 06:41:26 / 06:42:11 | 2 Dec 06:15:05 / 06:15:33 | 23 h 34 m | ok | yes |
| P07 / P08 / P09 / P10 / P03 | 1 Dec 02:36-04:30 | 2 Dec 02:33-04:25 | 23 h 46 m-23 h 58 m | ok | yes |
| P11 Vrbo / P12 Vrbo | 30 Nov 23:53:02 / 23:43:37 | 1 Dec 21:33:50 / 11:36:33 | 21 h 41 m / 11 h 53 m | ok | n/a |

- **Yesterday's checks:**
  - P13 Vrbo did **not** push by 12:24Z on 1 Dec; it pushed at 21:36:18Z.
  - P11, P05 and P04 pushed by their 23:44-23:45Z deadlines, at 21:32-21:34Z, because Reyhan edited them.
  - **P12 and P20 did not.** No one edited them on 1 Dec, and they had no push for 30 h 48 m.
  - The pattern from 29-30 Nov holds: an edit-triggered push is followed by no nightly push.
- **Was the 1 Dec 21:28-21:35Z batch edit-triggered? Yes for 6 of 8.** Each push came 17-27 s after Reyhan's last edit on that listing (`get_user_logs`):

  | Listing | Last edit (Z) | Push (Z) | Delay |
  |---|---|---|---|
  | 13 Eagle Wharf | 21:27:39 (base 280 -> 295) | 21:28:06 | +27 s |
  | 19 Eagle Wharf | 21:28:02 (base 280 -> 295) | 21:28:19 | +17 s |
  | P11 | 21:32:22.97 | 21:32:41 | +18 s |
  | P05 | 21:33:16.73 | 21:33:37 | +20 s |
  | P04 | 21:33:54.36 | 21:34:14 | +20 s |
  | Scott Ellis | 21:34:48.25 | 21:35:10 | +22 s |
  | P11 Vrbo | DSOs copied 21:32:04-21:32:22 | 21:33:50 | about +88 s |
  | **P13 3064856 / 3090701** | **No log entry** | 21:33:10 / 21:33:14 | **Trigger NOT EXPLAINED** |
  | P13 Vrbo | No log entry | 21:36:18 (refresh 21:34:08) | Trigger NOT EXPLAINED |

- **The 07:15:56-07:16:28Z pushes on 2 Dec have no log entry** (listing, account and group logs are empty for 2 Dec). Their trigger is NOT KNOWN.
- **Deadlines today:** P12 Vrbo **11:36:33Z**, P11 21:32:41Z (the earlier push counts if no intermediate push is seen), P11 Vrbo 21:33:50Z, P13 Vrbo 21:36:18Z.
- **Current state is not critical.** At 07:2xZ every Smoobu and Channex listing had pushed within the last 24 h; the oldest was P02 at 00:23:30Z. Push is on for every listing. P02 Vrbo has been stale since 24 Feb (known).

**(c) Changes since 1 Dec 06:00Z.** `get_user_logs` shows **33 listing entries, all by Reyhan (web), 1 Dec 17:41:17-21:34:48Z**. Account and group logs: 0. Nothing on 2 Dec.

| Time (Z) 1 Dec | Listing | Change | Previous (27-30 Nov) |
|---|---|---|---|
| 17:41:17 / 17:44:39 | 13 / 19 Eagle Wharf | Min **165**, base **280**, max **850** (new listings) | none |
| 17:43:49 / 17:47:09 | 13 / 19 Eagle Wharf | **Push ON** | none |
| 17:43:59-17:44:19 / 17:46:53-17:47:03 | 13 / 19 Eagle Wharf | DSO min stay: 27 Dec **7**, 28 Dec **6**, 29-31 Dec **4** (no price change) | none |
| 21:27:39 / 21:28:02 | 13 / 19 Eagle Wharf | **Base 280 -> 295** (source "reviewPrices") | 280 |
| 21:32:04 | P11 3064196 (+Vrbo) | 1-3 Dec **-7%**, min 2 | -4% (30 Nov) |
| 21:32:10 | P11 (+Vrbo) | **9-16 Dec -7%**, min 3 (darts 14-16 Dec; 9-13 booked) | 14-16 Dec -5% (30 Nov) |
| 21:32:17 | P11 (+Vrbo) | 17-18 Dec **-3%**, min 2 | new |
| 21:32:22 | P11 (+Vrbo) | 24-25 Dec **-2%**, min 2 | new |
| 21:33:12 | P05 3166592 | 7-8 Dec **-8%**, min 2 | -5% |
| 21:33:16 | P05 | 13-14 Dec **-5%**, min 2 | -2% |
| 21:33:54 | P04 3562176 | **6-26 Dec -5%**, min 3 | -2% (softened 30 Nov) |
| 21:34:21-21:34:33 | 3588993 Scott Ellis | 11-12 Dec -2% min 3; 13-15 Dec -2% min 2; 16-18 Dec -2% min 3 | new |
| 21:34:48 | 3588993 | **4 Jan-28 Feb -2%** | new |

- **a-reyhan-2011 / a-discount-cut: none of the 27-30 Nov edits has been reverted. On 1 Dec, four of them were deepened again.**
  - Unchanged, with no log entry since 1 Dec: P20 Jan -7% and min 180; P05 Jan -10% / Feb -8%; Scott Ellis 29 Dec +150%; P14 565/565; P06 12 Dec +75%; P12 -8% / -4%.
  - Deepened on 1 Dec: P11 1-3 Dec (-4% -> -7%); **P11 darts (-5% -> -7%)**; P05 7-8 Dec (-5% -> -8%) and 13-14 Dec (-2% -> -5%); **P04 6-26 Dec back to -5%**, reversing its own 30 Nov softening.
  - New on 1 Dec: P11 17-18 Dec -3% and 24-25 Dec -2%; Scott Ellis -2% on 11-18 Dec and on 4 Jan-28 Feb.
- **Estimated cost of the 1 Dec cuts at current prices (estimate):**

  | Listing | Nights | Cost |
  |---|---|---|
  | P11 | 2-3 Dec | about -£11 |
  | P11 | Darts 14-16 Dec | -£11 |
  | P11 | 17-18 Dec | -£15 |
  | P11 | 24-25 Dec | -£11 |
  | P05 | 7-8 and 13-14 Dec | -£48 |
  | P04 | 6-26 Dec | -£57 |
  | Scott Ellis | 7 Dec nights £2,565 + 28 Jan nights £8,168 | -£219 |
  | **Total** | | **about -£372** |

- All of these run against Corentin's direction to cut PriceLabs discounts, so **Corentin: confirm or revert**.
- **The P11 darts cut also conflicts with a standing decision:** `policy.json` `listing_facts.P11.darts_override_24oct` says leave the darts override at +5% (Reyhan, 23 Oct). It is now -7%. Reasons: NOT RECORDED (DSO `reason` fields are blank).

**(d) NEW: Eagle Wharf 13 (3593000) and 19 (3593001), N1 7EH, 1 bedroom, coordinates 51.534603, -0.0905508.** These are P21/P22 candidates and are not in id_map. (Sources: live `get_listing_data`, customizations, DSOs, `get_neighbourhood_data`; `raw/prices_3593000/1.json` refreshed 07:15:55Z; Smoobu.)
- **Settings (both listings):**
  - Base **295** (set 280 at 17:41/17:44Z, raised 21:27/21:28Z), min **165**, max **850**. Push on since 17:43:49Z / 17:47:09Z on 1 Dec.
  - `recommended_base_price` "Unavailable". Not hidden, no group.
- **Customizations (identical on both, apart from one min-stay tier):**
  - **Occupancy profile "Aggressive"**: 0-15 days -30% at 10% occupancy up to 0% at 100%; 16-30 days -20%..+10%; 31-60 days -15%..+20%.
  - Last-minute "No Discount (Gradual)".
  - **Booking Recency Factor on (default)**: -5% if no booking in 15 days, up to -15% at 45 days, applied to the next 30 days.
  - **Far-out premium +30% after 150 days.**
  - Seasonality, day-of-week, demand factor and custom seasonal profile: off. Weekly/monthly discounts: off.
  - **Extra-person fee: off in PriceLabs.** Corentin's £15/guest above 2 must therefore sit on the OTA or in Smoobu; the Airbnb booking below does carry an "Additional Guest Fee".
  - Min stay: weekday 3 / weekend 4 within 90 days, then 4/5 to 150 days. After that **13 has 6/7 to 365 days, while 19 has 5/6 to 240 days, then 6/7.**
  - **There is no "new-listing discount" setting in PriceLabs.** A new-listing promotion is an Airbnb-side feature.
- **Why prices average about £205 against a base of £295:**
  - 3 Dec-31 Jan on 13: mean **£204.70** over 60 nights; open nights £197.65 (51 nights, £168-276).
  - **The uncustomized price itself averages £206.47 (0.70x base).** So the gap comes from PriceLabs' own seasonal and demand curve for December-January, not from the customizations.
  - Customization ratio (price / uncustomized):
    - **0.879-0.968 on 7-17 Dec** (-3% to -12%; fits the 0-15-day Aggressive band and/or booking recency; inference).
    - 1.013-1.018 on 18 Dec-1 Jan on 13 (1.000 on 19).
    - 0.994-1.000 in January.
  - The N1 1-BR market is P25 £138 / **P50 £172** / P75 £211 / P90 £245 (n 186, compset 232). **Base 295 is +71.5% over P50 and +39.8% over P75.** Against 2-BR (P50 £262 / P75 £302) it is +12.6% / -2.3%; these flats sleep up to 6. Today's open prices sit at about P50-P75 of 1-BR.
  - PriceLabs flags a market price surge of **+26.9% on 28-31 Dec** and occupancy +22.6% on 28 Dec-1 Jan.
- **Twin / duplicate risk:**
  - **Identical prices on 45 of 60 nights**: 3-17 Dec and 2-31 Jan (for example 7 Dec 183/183, 14 Dec 168/168, Jan 3-31 equal on every night).
  - They differ only on 18 Dec-1 Jan (13 higher by £12-16; for example 28 Dec 276 vs 260), because 13's booking raised its occupancy.
  - Min stays are also identical, and the coordinates are identical.
  - These are two real flats, not one linked flat. But the P13 logic applies (`policy.json` `listing_facts.P13.twin_listings`: Airbnb may block near-identical listings).
  - **Proposal: a small permanent offset**, for example 19 Eagle Wharf base **£285-289** (about -2% to -3%) or a +3% listing-level adjustment on 13. Never make them identical. Also confirm whether both are live as separate Airbnb / Booking.com listings: NOT CHECKED.
- **First booking: 13 Eagle Wharf, Airbnb, 29 Dec-3 Jan (5 nights over NYE)** (Smoobu: created 1 Dec 22:15, modified 22:34:39; the Smoobu timestamp time zone is UNKNOWN).

  | Price element | Amount |
  |---|---|
  | Base Price (room) | **£884.16 = £176.83/night** (matches PriceLabs ADR 176.83) |
  | Cleaning fee | £150 |
  | Additional Guest Fee | £150 |
  | Total | £1,184.16 |
  | Commission | £183.54 (15.5% of total) |

  - Airbnb also lists "Cancellation Host Fee" £183.54 and "Cancellation Payout" £1,000.62. The reservation type is "modification of booking", not a cancellation. What these labels mean: NOT CHECKED.
  - **The room price was 0.684x PriceLabs at booking** (`booked_price` 262 / 256 / 258 / 262 / 255 = £1,293), and 0.652x today's PriceLabs and Smoobu (281 / 280 / 277 / 265 / 252 = £1,355).
  - **Possible causes, not verified:**
    1. Airbnb's new-listing promotion of 20% (seen on P20, `policy.json` `listing_facts.P20`).
    2. Smoobu Airbnb "default pricing rules" (LOS 5+ nights -8%/-10%, seen on Shepherd's Bush on 21 Oct, `policy.json` `channel_pricing.airbnb_smoobu_settings_21oct`) inherited by the new apartment.
    3. If the booking landed before the 21:27Z base rise, Smoobu still held base-280 prices. 0.8 x 0.9 = 0.72 of about £1,227 is about £884 (inference only).
  - **Estimated money left on the table vs PriceLabs at booking: about £409.** The paid £176.83/night is close to the ordinary 1-BR P50 (£172), on dates the market marks +26.9%.
  - **Check:** Smoobu > 13 Eagle Wharf > Channels > Airbnb pricing rules, and Airbnb > Listing > Promotions (new-listing).
- **Min-stay side effect on 13:** after the 29 Dec arrival, **27 Dec (min 7) and 28 Dec (min 6) can no longer be arrival nights, and 26 Dec (min 4) cannot reach 29 Dec either.** 26-28 Dec (£223 / £220 / £276 = £719) sell only inside a stay that starts on or before 25 Dec.
  - A gap-fill rule (or min 2-3 on 26-28 Dec) would open a 26-29 or 27-29 Dec stay.
  - **Check:** 3593000 > DSO 27-28 Dec min stay.
- **Other facts:**
  - 3-6 Dec are blocked on both (Smoobu "Blocked channel" 1-7 Dec, created 1 Dec 18:25).
  - PriceLabs `occupancy_next_30` is 27% (13) / 17% (19) vs market 53%.
  - 0 nights at min or max.

---

### CRITICAL

**C1. t-pl-push-1811 day 15: rule (b) failed on 2 Dec.** P12 (**30 h 48 m 53 s**) and P20 (**30 h 48 m 24 s**) went without a push from 30 Nov 23:44Z to 2 Dec 06:33Z. P13 Vrbo went 33 h 11 m 58 s. P02 (+31 s) and P01 (+2 m 32 s) also missed the 24 h mark. In addition, 8 listings got their morning push at 07:15:56-07:16:28Z, 16 min after 07:00Z.
- Details: section (b). Sources: `listings.csv` 1 and 2 Dec; live `get_listing_data`.
- **Check in PriceLabs:** Listings > Last Sync for 2699998 and 3547481. Add 1-2 Dec to the support ticket; whether it was sent is NOT CHECKED.

### HIGH

**H1. Eagle Wharf 13 (3593000): first booking sold at 0.684x PriceLabs over NYE.** 29 Dec-3 Jan, Airbnb: room £884.16 vs PriceLabs £1,293 at booking, about **-£409 (estimate)**. The min-stay DSOs now strand 26-28 Dec (£719) on 13. Details: section (d).
- **Check:** Smoobu Airbnb pricing rules and the Airbnb new-listing promotion on 3593000 / 3593001; PriceLabs DSO 27-28 Dec on 3593000.

**H2. Eagle Wharf 13 and 19 are identical on 45 of 60 nights** (3-17 Dec, 2-31 Jan), at the same coordinates. Duplicate-listing risk (the P13 logic).
- Base 295 is +71.5% vs N1 1-BR P50 £172, but the engine's uncustomized price averages £206. Recommended base: "Unavailable".
- **Propose a 2-3% permanent offset** (for example 19 base £285-289).
- **Check:** 3593001 > Base price / listing adjustment.

**H3. Reyhan's 1 Dec 21:32-21:34Z batch deepened discounts on P11, P05, P04 and Scott Ellis (about -£372, estimate). Corentin: confirm or revert.**
- **P11 darts 14-16 Dec are now -7% (177 / 180 / 184 = £541).** That conflicts with `policy.json` `listing_facts.P11.darts_override_24oct` (+5%, "leave as is") and with Corentin's 21 Oct raise for 13-17 Dec.
- P04 6-26 Dec went back from -2% to -5%.
- None of the 27-30 Nov edits has been reverted (section c).
- **Check:** DSOs on 3064196 (1-3, 9-16, 17-18, 24-25 Dec), 3166592 (7-8, 13-14 Dec), 3562176 (6-26 Dec), 3588993 (11-18 Dec, 4 Jan-28 Feb).

**H4. P12 Mile End (t-p12-0713-2811): 13 Dec is still min 2 with 14 Dec blocked (handback), so a 13 Dec arrival cannot sell.**
- Open nights before the handback: **9 nights, £2,124**:
  - 2-3 Dec 204 / 212 = £416 (min 2; tonight is 2 Dec)
  - **7-13 Dec 225 / 221 / 229 / 229 / 259 / 291 / 254 = £1,708** (min 3 / 3 / 3 / 3 / 3 / 2 / 2)
- Yesterday that was £2,224. Nothing was logged on P12 since 30 Nov, so the move is the engine.
- `kpi_pack` `avg_open_price_next30` is £240.
- **Check:** 2699998 > DSO 13 Dec min stay -> 1.

**H5. P05 Abbey Rd.**
- **2 Dec (tonight) £390, min 2, with 3 Dec booked: confirmed lapsing.** It is a 1-night orphan that cannot sell at min 2.
- **7-8 Dec 375 / 373 = £748** (DSO now -8%) and **13-14 Dec 405 / 392 = £797** (-5%), both min 2.
  - These are 28-34% under the 4 BR P50 of £564 (`market.csv` 2 Dec; P75 £692).
  - Yesterday's report recommended raising them. They were cut again on 1 Dec: confirm or revert.
- 21 Dec **£2,164** and 29 Dec **£2,554** (+300%, min 1) are unchanged: confirm intent.
- January -10% (min 3) is live.
- Sources: live Smoobu; `prices.csv`; logs.

**H6. P20 Waterford Court.**
- Min **180** is unchanged (Reyhan, 30 Nov). **6 January nights now price under £200**: 7 Jan £194, 10 Jan £184, 11 Jan £197, 13 Jan £197, 14 Jan £191 and 18 Jan £199. That is **-£38 vs a £200 floor** (estimate).
- 3-29 Jan (27 nights) is **£5,584** vs uncustomized £6,222 (-7% DSO plus engine).
- **14-18 Dec 263 / 277 / 271 / 289 / 354 = £1,454** (yesterday £1,531, -£77). This is the engine: no P20 log entry.
- 26 Dec **£599**, min 1.
- Min stay is 3 on every open night, held by DSOs. The policy after 30 Nov is UNKNOWN; question for Corentin: keep 3 or move to 2?
- **Check:** 3547481 > Min price; DSO 1-31 Jan.

**H7. P11 Camden.**
- **2-3 Dec 165 / 187 = £352** (min 2, -7%). Tonight is unsold.
- **8 Dec £260, min 1** (+50%, uncustomized £214; was £275): a single open night between two stays.
- 23-25 Dec 281 / 260 / 269 = £810 (min 3 / 2 / 2). A 24-26 Dec sale would leave 23 Dec unsellable.
- **January 3-29 £4,383** vs uncustomized £4,972 (-8% DSO since 20 Nov, plus engine). It is flat on yesterday (£4,382).
- Darts: H3.

**H8. P04 Barking. The -5% is back on 6-26 Dec. Every gap is min 3 (policy).**
- **6-9 Dec 149 / 150 / 152 / 148 = £599**
- **13-15 Dec 158 / 154 / 156 = £468**
- **20-23 Dec 194 / 195 / 195 / 198 = £782**
- Uncustomized: 176-230 per night.
- A 3-night sale inside the 4-night gaps leaves 1 night that cannot sell.
- **January 4-29 (26 nights): £3,410, down from £3,667 overnight (-£257, -7.0%).** No January DSO change is logged, so this is the engine (ratio about 0.79 to uncustomized £4,306; inference).

### MEDIUM

**M1. P13 twins (t-p13-twins): no longer identical.** On live Smoobu at 07:23Z:
- **3064856 is +2.0% to +3.4% above 3090701 on every December night** (for example 9 Dec 158 / 154; 13-17 Dec 198 / 192 / 190 / 194 / 203 vs 194 / 188 / 185 / 189 / 198).
- **In January 3090701 is +1.1% to +1.3% above.**
- They are never equal on 39 open nights, so the policy is met (different, narrow gap). 13-21 Dec: £1,976 vs £1,922.
- There is no P13 log entry, so the change is the engine. Cause of the reversal of which twin is dearer: NOT EXPLAINED (price order deprioritised by policy).

**M2. Sync: 0 real differences over £2** on live Smoobu vs live PriceLabs (P11 and Scott Ellis verified; others inferred; section a). P12, P20, 3593000 and 3593001: 0 differences over £2 against the snapshot files.

**M3. Floor and ceiling, 3 Dec-31 Jan.**
- **P14: 60 of 60 at £565** (`kpi_pack` `bounds` 1.0; special setup, numbers only).
- Every other listing: 0 at min and 0 at max. Eagle Wharf's lowest night is £168 against a £165 floor.
- 180-night shares: NOT CHECKED (60-day files).

**M4. Base vs market** (`market.csv` 2 Dec rows)

| Listing | Base | P50 / P75 | vs P50 / vs P75 |
|---|---|---|---|
| 3593000/1 Eagle Wharf (1 BR) | 295 | 172 / 211 | **+71.5% / +39.8%** |
| P12 | 284 | 204 / 235 | +39.2% / +20.9% |
| P20 | 330 | 253 / 317 | +30.4% / +4.1% |
| 3588993 (3 BR) | 450 | 378 / 477 | +19.0% / -5.7% |
| P04 | 200 | 171 / 210 | +17.0% / -4.8% |
| P13 | 250 | 216 / 266 | +15.7% / -6.0% |
| P05 (4 BR) | 550 | 564 / 692 | -2.5% / -20.5% |
| P11 | 286 | 295 / 328 | -3.1% / -12.8% |
| P01 | 253 | 262 / 327 | -3.4% / -22.6% |
| P06 | 357 | 417 / 533 | -14.4% / -33.0% |

- `kpi_pack` `market_percentiles` is null for every ref.

**M5. Min stay and orphans** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Cannot sell:**
  - P05 2 Dec.
  - P12 13 Dec as an arrival.
  - Eagle Wharf 13: 26-28 Dec as arrivals.
  - P11 23 Dec after a 24-26 Dec sale.
  - P04: the leftover night in 6-9 or 20-23 Dec.
- **Eagle Wharf min stays:**
  - Weekend 4 within 90 days is above the 2-3 policy.
  - The 13 vs 19 tiers differ beyond 150 days.
  - The 27 Dec min 7 and 28 Dec min 6 apply to both.
- **Min-1 DSOs:** P11 8 Dec £260; P05 21 / 29 Dec; P20 26 Dec £599; Scott Ellis 29 Dec £1,409.
- `kpi_pack` `gaps` is empty for every ref. The Gap-fill / Orphan setting is UNKNOWN (not returned by `get_customizations`).

**M6. Listing hygiene** (live `get_listing_data`; `data/id_map.json` and `build/properties.py`, both last committed 22 Oct, likely out of date)
- **23 PriceLabs listings, all push on, none hidden.**
- **New: 3593000 "13 Eagle Wharf" and 3593001 "19 Eagle Wharf"** (Smoobu). They are not in id_map, policy or the pack. Question: are they P21 and P22?
- **Unchanged from yesterday:**
  - 3588993 Scott Ellis is unmapped.
  - The P11, P12 and P13 Vrbo copies push separately.
  - The P02 Vrbo `_ca1c…` has been stale since 24 Feb 07:31:33Z.
  - P03 is priced via Channex.
  - P15-P19 have no PriceLabs listing.
  - Pack vs PriceLabs: P14 400 / 475 / 800 vs 565 / 565 / 2000. Maxima P05 780 vs 3500, P04 450 vs 2000, P12 400 vs 2000, P13 380 vs 2000. The pack is likely stale.
- **The snapshot pipeline has no Smoobu rate for unmapped listings** (3090701, 3588993, 3593000, 3593001). Add them to the Smoobu pull.

**M7. DSOs that pin prices or floors** (logs plus yesterday's live reads)
- P05 21 / 29 Dec +300%.
- Scott Ellis 29 Dec +150%.
- P20 26 Dec +100%.
- P06 12 Dec +75%.
- P11 8 Dec +50%.
- P04 2 Dec +200% (deprioritised).
- P14 min = base £565.
- Eagle Wharf: min-stay-only DSOs on 27-31 Dec.

Data gaps:
1. Live PriceLabs prices for P05, P04, 3064856 and 3090701 after 07:16Z were not re-read. That Smoobu matches them is inferred from the same push and from the P11 / Scott Ellis checks.
2. The trigger of the 2 Dec 07:15:56-07:16:28Z pushes and of the P13 twins' 21:33Z pushes: no log entry, NOT KNOWN.
3. The time zone of Smoobu `created-at`, so whether the Eagle Wharf booking landed before or after the 21:27Z base rise: UNKNOWN. The meaning of Airbnb's "Cancellation Host Fee / Cancellation Payout" price elements: NOT CHECKED.
4. Smoobu Airbnb pricing rules and the Airbnb new-listing promotion on the new flats: NOT CHECKED. OTA pages: NOT CHECKED.
5. Reasons for Reyhan's 1 Dec edits: NOT RECORDED. Corentin's approval: NOT CHECKED.
6. 180-night floor/ceiling shares and February (P05 Valentine's): NOT CHECKED (files end 31 Jan).
7. Gap-fill setting and listing-default min stays for P04 / P05 / P11 / P12 / P13 / P20: UNKNOWN.
8. One rule breach: the account and group `get_user_logs` calls were sent in one message (both read-only, both empty).
