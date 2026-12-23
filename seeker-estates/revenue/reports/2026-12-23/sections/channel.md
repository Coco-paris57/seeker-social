## Channel parity

Run date D = 2026-12-23 (Wednesday, GMT). I read `data/policy.json` first. I do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block), P14 (special setup) and P12 (handback) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET** (amounts, dates, types and field names only; no guest fields, no reservation ids, no guest counts):
  - `/api/rates`, 18 apartments, 23 Dec-24 Mar, **2026-12-23T06:58:47Z**;
  - `/api/reservations` `modifiedFrom` 22 Dec, **06:58:48Z**: 2 records;
  - all reservations Sep 2026-Jun 2027 (339), **06:58:48Z**, diffed against the 22 Dec pull.
- **PriceLabs** (one call): `get_user_logs` for 3588993, 3593000, 3593001, 3562176, 3064856 and 3090701, 22-23 Dec: **0 entries**.
- **Live Airbnb**: public airbnb.co.uk map searches (curl), **06:59:28Z-07:01:33Z**, 36 searches, plus one public room page for 1455 (2-5 Jan, 2 adults) at **07:01:47Z**. Each search is saved as one JSON with URL, dates, search guests and timestamp. "Room" means the first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-23/channel_checks.csv` with **28 Airbnb rows** (under `flock .channel_checks.csv.lock`). Date = check-in; nightly = room after visible discounts / nights; cleaning is excluded on every row. Each source holds the URL, timestamp, stay, search guests, card lines and the Smoobu stay total.
- **Booking.com live: NOT CHECKED.** One plain search at **07:03:55Z** returned an **AWS WAF challenge** (HTTP 202). I did not retry and used no other route.
- **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com with a 403 at 07:03:55Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel23/` (`air/*.json`, `room/1455.html`, `smoobu_*.json`, `calc_rows.json`, `run1.txt`, `run2.txt`). Scripts: `/tmp/claude-0/s/091863761857/scratchpad/channel23s/`.)

**What changed since 22 Dec**
- **No new booking on any channel** (339 Smoobu records, same set as 22 Dec). Two records were touched with no price change: P11 Booking.com 26 Dec-3 Jan (22 Dec 20:52, pre-arrival details only) and P05 Airbnb 12-21 Jan (22 Dec 02:04, same touch as yesterday). The a-airbnb-rules ledger is unchanged.
- **1455 (unsynced P04 copy) was not returned on any of 10 Barking searches today.** Yesterday it was returned for 2-5 Jan at £599.41. Today it is absent for 2-5 Jan (two box sizes), 2-4, 3-5, 4-7 (x2), 6-9, 19-21, 19-22 Jan and 24-27 Dec, while synced 1657 shows on 4-7, 6-9 and 19-22 Jan. **But its public page for 2-5 Jan still loads (HTTP 200) and shows "Save £84 with a last-minute discount, when you book within 28 days".** So I cannot say that 2-3 Jan is closed: **NOT VERIFIED (day 54)** (§5).
- **New: the 15% last-minute layer is applied per night, not per stay.** On P04 1657 19-22 Jan (lead 27) the line is **-£33.35 = 15.0% x 0.9 x (£122 + £125)**: only 19 and 20 Jan (lead 27-28) get it, and 21 Jan (lead 29) does not. The card works out to 0.811 of Smoobu, not 0.765 (§2).
- **No PriceLabs save was logged on Scott Ellis, EW13, EW19, P04, 3064856 or 3090701 on 22-23 Dec.** Their overnight Smoobu moves came from the engine or the 22 Dec 18:38-18:52Z wave (the pricelabs agent owns the attribution). Scott Ellis 29 Dec-3 Jan moved £3,040 -> £3,043, and the Special offer is still on (-£852.04 vs Smoobu).
- **EW13 22 Dec lapsed unsold** (£179, min 3; no reservation covers the night). EW19 22 Dec was already booked (stay 22-30 Dec, made 6 Dec). **EW13 tonight (23 Dec) is open at £184 min 3 as of 06:58:47Z.** A 23-25 Dec stay is not offered, and 23-26 Dec shows £500.80 room (0.800).
- P13 Monthly discount is still **25% on both listings** (third day on 3090701).
- `rate_leak_next_30`: P11 -27.9% -> -22.5% and P20 -36.5% -> -30.8%. **Both moved because the reference fell, not because of a booking** (`booked_price` changed on 177 of 209 booked nights).
- P20 25-28 Jan was returned today (missed yesterday): 0.900 at lead 33.

### 1. Hidden Airbnb layers (a-airbnb-rules), day 55

- **Ledger unchanged: £5,992.86 confirmed / £8,591.72 incl. estimates.** No Airbnb booking was created on 22 Dec. **11 of 12 Airbnb bookings made after 21 Oct are below PriceLabs minus the policy stay discounts** (nothing new to add).
- Today's cards (ratio = room after visible discounts / Smoobu):
  - **Lead 1-28: 0.765** on P04 1657 (4-7 and 6-9 Jan), P05 (29-30 Dec, 4-7 Jan), P06 (24-27 Dec), P12 (24-27 Dec, 10-13 Jan), P13 both (3-6 Jan) and P20 (3-6 and 3-7 Jan). A "Last-minute discount" line shows on P04, P05 and P12 cards but not on P06, P13 or P20 cards; the ratio is the same either way.
  - **Lead 29+: 0.900** on P05 22-25 Jan (lead 30), P13 both 25-28 Jan (lead 33) and P20 25-28 Jan (lead 33), with no line shown. That is the hidden 0.9.
  - **Stays that straddle the 28-day line**: P04 1657 19-22 Jan gets 0.9 on all three nights and 15% on the two nights inside 28 days only, which gives 0.811. This fits the "Last-minute -15% within 28 days" Smoobu rule in policy (`airbnb_smoobu_settings_21oct`), applied per night.
  - **28+ nights: no hidden 0.9** (P13 3-31 Jan at lead 11: before = 1.000).
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10% and the 15% last-minute within 28 days, and keep the visible discounts. Read these flats first: 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. Change nothing until they are read.

### 2. Eagle Wharf 0.68 long stays (t-ew-longstay-1812)

- No new long stay. EW13 4 Jan-8 Feb (35 n, £4,251.36 room) and EW19 31 Dec-21 Feb (52 n, £6,704.80 room) are unchanged. **The leak vs policy is unchanged: -£750.24 exact (18 Dec reference) / -£1,183.20 estimate.**
- Short EW cards today show **no last-minute line**. They come to **0.720** at lead 1-11 (hidden 0.9 x Special offer 20%) and **0.800** at lead 0 (EW13 23-26 Dec, room £500.80 vs Smoobu £626). So the extra 0.85 on the long stays is still unexplained. The per-night 15% found today (§1) would only touch the nights inside 28 days of booking. **"Last-minute 15% on 28+ nights" stays an estimate**, and there is still no open EW 28-night run inside 28 days to test it.
- **EW13 3-4 Jan (min 1): Smoobu £183, card room £131.76: £18.24 under the £150 floor** (unchanged).
- EW13 24-27 Dec £161.04/n (Smoobu £671); EW13 27-29 Dec £183.60/n (£510); EW19 30-31 Dec £234.72 (£326).
- Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ night stays. Open both Airbnb breakdowns first. Raising the PriceLabs floor does not help, because the layers apply after it.

### 3. Scott Ellis Special offer (t-scott-ellis-2011), day 32

Search guests 4, 06:59:28Z-06:59:39Z. Every card is hidden 0.9 x Special offer 20% = **0.720**. Cleaning is £165 (t-seg-fee-1312, day 11).

| Stay (lead) | Smoobu 23 Dec (22 Dec) | Room after | Gap vs Smoobu |
|---|---|---|---|
| **29 Dec-3 Jan (6)** | £3,043 (£3,040) | **£2,190.96** | **-£852.04** |
| 29 Dec-2 Jan (6) | £2,524 (£2,526) | £1,817.28 | -£706.72 |
| 30 Dec-3 Jan (7) | £2,374 (£2,371) | £1,709.28 | -£664.72 |
| 31 Dec-3 Jan (8) | £1,718 (£1,714) | £1,236.96 | -£481.04 |
| 1-3 Jan (9) | £1,044 (£1,039) | £751.68 | -£292.32 |

- Nightly 669 / 656 / 674 / 525 / 519 (22 Dec: 669 / 657 / 675 / 525 / 514). No Scott Ellis save was logged on 22-23 Dec. The NYE revert stays with the pricing agents.
- There has been **no Scott Ellis Airbnb booking for 24 days** (last created 29 Nov). The open run has min 4 on 29-30 Dec.
- Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer. Corentin confirms or reverts it. The offer is their separate call; do not stack it with the NYE DSO. The Booking.com NYE test is NOT CHECKED (WAF 07:03:55Z). For a screenshot, Standard = ceil(Smoobu x 1.15) = 29 / 30 / 31 Dec / 1 Jan **£770 / £755 / £776 / £604**.

### 4. P13 Monthly discount 25% on both listings (t-p13-monthly25-0512)

| Listing | 3-31 Jan Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|
| 3064856 (1571600691689064213) | £4,794 | -£1,198.50 (25.0%) | £3,595.50 (0.750) | **-£239.70** |
| 3090701 (1587576514709814818) | £4,766 | -£1,191.50 (25.0%) | £3,574.50 (0.750) | **-£238.30** |

- The Airbnb-funded "monthly stay savings" (-£116.11 / -£115.46) come on top, on the guest side only.
- P13 is one flat, so this is one exposure of about £239 per 28-night stay, and no such stay is on the books.
- Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%. Who changed 3090701 is still not in the data.

### 5. Unsynced P04 copy 1455 (t-p04-doublebook), day 54: is 2-5 Jan closed? NOT VERIFIED

- Smoobu (06:58:47Z) has P04 3562176 booked through 3 Jan (2 and 3 Jan unavailable). Yesterday (06:58:58Z) 1455 sold 2-5 Jan at £599.41 incl. cleaning.
- **Today 1455 was not returned on any of 10 Barking searches** (07:00:34Z-07:01:33Z). The searches were 2-5 Jan (two box sizes), 2-4, 3-5, 4-7 (x2), 6-9, 19-21, 19-22 Jan and 24-27 Dec. Synced 1657 shows in the same boxes. Each search returns at most 18 results, so being left out is not proof of a block.
- **The public room page for 2-5 Jan, 2 adults (07:01:47Z) loads (HTTP 200)**, with title "Fantastic 2 bed Flat with amazing view in Barking". It carries a host offer "Save £84 with a last-minute discount, When you book within 28 days". The booking widget loads on the client, so I could not read whether the dates can be booked. **Closed: NOT VERIFIED.** The listing is still live.
- Setting: Airbnb listing 1455876748739910219 > Calendar: confirm 2-4 Jan is blocked (or block it now), then block 24 Dec-4 Jan, then unlist it or map it to 3562176. A one-line screenshot of the 1455 calendar for 2-5 Jan settles it.

### 6. Other open cards

- **P05** (6 search guests): 29-30 Dec (min 1, blocker) Smoobu £2,181 -> room £1,668.46 (0.765, -£512.54); 4-7 Jan £1,161 -> £888.16 (-£272.84); 22-25 Jan £1,076 -> £968.40 (0.900).
- **P20**: 3-6 Jan £714 -> £546.20; 3-7 Jan £927 -> £709.14 (0.765, -£217.86); 25-28 Jan £634 -> £570.60 (0.900). The 25-28 Jan card shows a strikethrough "originally £826" with no discount line: source NOT CHECKED. 26-27 Dec is **still not offered** (Smoobu blocked; a-reyhan-0912).
- **P04 1657**: 4-7 Jan £443 (was £412; 6 Jan 116 -> 146) -> £338.89 (0.765); 6-9 Jan £379 -> £289.93 (0.765); 19-22 Jan £373 -> £302.35 (0.811, per-night 15%, §1).
- **P12** (post-handback, numbers only): 24-27 Dec £815 -> £623.47; 10-13 Jan £553 -> £423.03 (0.765).
- **P06** (policy block, numbers only): 24-27 Dec £1,095 -> £837.66 (0.765). 24-26 Dec is not offered (24 Dec min 3 in Smoobu).

### 7. Discount stacking seen (23 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, all nights within 28 days | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P04 1657, P05, P06, P12, P13 x2, P20) |
| Airbnb synced, stay straddling 28 days | hidden 0.9 + 15% on the nights within 28 days only | **0.811** (P04 1657 19-22 Jan) |
| Airbnb synced, lead 29+ | hidden 0.9 (no line) | **0.900** (P05 lead 30, P13 x2 and P20 lead 33) |
| Airbnb P13 28 n (lead 11) | **Monthly 25% on both** + Airbnb-funded savings | 0.750 host side |
| Airbnb Scott Ellis / EW, lead 1-11 | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb EW, lead 0 | Special offer 20% | 0.800 |
| Airbnb paid, EW long stays (lead 14 / 18) | 20% + extra 15% (estimate) | **0.680** (carried) |
| Booking.com paid, P11 1-7 Feb (lead 41) | +15% markup, then stacked promotions (which ones: NOT CHECKED) | **0.844** (0.733 of Standard), carried |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF) |

### 8. Parity table

Expected = Smoobu x (1 + channel markup) x (1 - channel discount) x the policy stay discount. Airbnb markup is 0%; Booking.com Standard = ceil(Smoobu x 1.15). Displayed = room after visible discounts, before taxes, excluding cleaning, host side. Source = the matching row in `data/snapshots/2026-12-23/channel_checks.csv` (URL + timestamp), unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Scott Ellis** | Airbnb | 29 Dec-3 Jan / 29 Dec-2 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan / 1-3 Jan (6-9) | 4 | £3,043 / £2,524 / £2,374 / £1,718 / £1,044 | same | £2,190.96 / £1,817.28 / £1,709.28 / £1,236.96 / £751.68 | -28.0% x5 | FLAG | se4_* 06:59:28Z-06:59:39Z |
| Scott Ellis | Booking.com | 29 Dec-2 Jan | 2 | £2,524 | Standard £2,905 | NOT CHECKED: AWS WAF challenge 07:03:55Z | - | - | Smoobu rates 06:58:47Z |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 (18 Dec ref.) | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations 06:58:48Z |
| **EW13** | Airbnb | 3-4 Jan (11), 1 n | 2 | £183 | £183 | **£131.76** (< £150 floor) | -28.0% | FLAG | ew2_01-03_01-04 06:59:57Z |
| EW13 | Airbnb | 23-26 Dec (0) | 2 | £626 | same | £500.80 | -20.0% | FLAG | ew2_12-23_12-26 06:59:42Z |
| EW13 | Airbnb | 23-25 Dec / 23-24 Dec (0) | 2 | £404 / £184 (min 3) | not for sale | not offered | - | OK (min 3) | ew2_12-23_12-25 06:59:45Z, ew2_12-23_12-24 07:00:48Z |
| EW13 | Airbnb | 24-27 Dec (1) / 27-29 Dec (4) | 2 | £671 / £510 | same | £483.12 / £367.20 | -28.0% x2 | FLAG | ew2_12-24_12-27 06:59:48Z, ew2_12-27_12-29 06:59:51Z |
| EW19 | Airbnb | 30-31 Dec (7) | 2 | £326 | same | £234.72 | -28.0% | FLAG | ew2_12-30_12-31 06:59:54Z |
| **P05** | Airbnb | 29-30 Dec (6) / 4-7 Jan (12) / 22-25 Jan (30) | 6 | £2,181 / £1,161 / £1,076 | same | £1,668.46 / £888.16 / £968.40 | -23.5% / -23.5% / -10.0% | FLAG | p05_* 07:00:25Z-07:00:31Z |
| **P20** | Airbnb | 3-6 Jan / 3-7 Jan (11) / 25-28 Jan (33) | 2 | £714 / £927 / £634 | same | £546.20 / £709.14 / £570.60 | -23.5% x2 / -10.0% | FLAG | p20_* 07:00:08Z-07:00:14Z |
| P20 | Airbnb | 26-27 Dec | 2 | £598 (blocked) | not for sale | not offered | - | OK (blocked) | p20_12-26_12-27 07:00:05Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (11) | 4 | £4,794 | £3,835.20 | £3,595.50 host side | **-6.25% (-£239.70)** | FLAG | p13n_01-03_01-31 07:00:17Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (11) | 4 | £4,766 | £3,812.80 | £3,574.50 host side | **-6.25% (-£238.30)** | FLAG | p13n_01-03_01-31 07:00:17Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan (11) | 4 | £548 / £591 | same | £419.21 / £452.11 | -23.5% x2 | FLAG | p13n_01-03_01-06 07:00:20Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (33) | 4 | £531 / £503 | same | £477.90 / £452.70 | -10.0% x2 | FLAG | p13n_01-25_01-28 07:00:22Z |
| P04 1657 | Airbnb | 4-7 Jan (12) / 6-9 Jan (14) / 19-22 Jan (27) | 2 | £443 / £379 / £373 | same | £338.89 / £289.93 / £302.35 | -23.5% / -23.5% / -18.9% | FLAG | p04w_01-04_01-07 07:00:42Z, p04x_01-06_01-09 07:01:22Z, p04x_01-19_01-22 07:01:28Z |
| **P04 unsynced 1455** | Airbnb | **2-5 Jan** | 2 | **2-3 Jan booked** | not for sale | not returned in search; room page live with a last-minute offer (£84) | n/a | **FLAG (closure NOT VERIFIED)** | p04w_01-02_01-05 07:00:34Z, p04x_01-02_01-05 07:01:19Z, room page 07:01:47Z |
| P12 | Airbnb | 24-27 Dec (1) / 10-13 Jan (18) | 2 | £815 / £553 | post-handback; policy same | £623.47 / £423.03 | -23.5% x2 | FLAG (+ post-handback) | p12_* 07:00:00Z / 07:00:02Z |
| P06 | Airbnb | 24-27 Dec (1) | 2 | £1,095 | (policy block) | £837.66 | -23.5% | numbers only | p06w_12-24_12-27 07:00:45Z |
| P11 | Booking.com | 23-25 Dec | 2 | £219 / £218 / £227 | Standard £252 / £251 / £262 | NOT CHECKED: AWS WAF challenge 07:03:55Z | - | - | Smoobu rates 06:58:47Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:03:55Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403) / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. The largest are: Scott Ellis 29 Dec-3 Jan £852.04; P05 29-30 Dec £512.54; P05 4-7 Jan £272.84; P06 £257.34 (numbers only); P13 monthly £239.70 vs policy (one flat); P20 3-7 Jan £217.86; P12 24-27 Dec £191.53 (post-handback). **Realised today: £0 (no booking).**

### 9. Net to owner per £100 Smoobu base (`channel_economics`) and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Booking.com paid, P11 1-7 Feb (carried) | £84.38 | £71.72 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.811 / 0.800 / 0.765 / 0.720 | £90.00 / £81.10 / £80.00 / £76.50 / £72.00 | £76.05 / £68.53 / £67.60 / £64.64 / £60.84 |
| Airbnb EW long stays paid (0.680) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` is identical to 22 Dec and `warnings` is empty. In the model, Booking.com nets more than Airbnb (£97.75 vs £84.50). The only observed Booking.com paid stay (P11, £71.72) nets more than an Airbnb booking inside 28 days (£64.64) but less than one at 29+ days (£76.05).
- **"Direct is the cheapest guest price" fails**: every Airbnb card today (0.72-0.90 of Smoobu) is at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct prices: NOT CHECKED.

`rate_leak_next_30` (from the pack; expected = today's `booked_price`, which moves daily: 177 of 209 booked nights changed overnight; the top-level field is still null; the P13 line still leaves out 3090701):

| Flat | 22 Dec | 23 Dec | After 15/20% (22 -> 23 Dec) | Why it moved |
|---|---|---|---|---|
| P04 | -28.4% (10 n) | -30.0% (9 n) | -19.6% -> -20.6% | 22 Dec night left the window; reference rose (£179.70 -> £186.00) |
| P05 | -9.5% (18 n) | -9.3% (17 n) | +2.0% -> +2.1% | window roll |
| P06 | -41.9% (8 n) | -41.5% (7 n) | -31.6% -> -31.2% | policy block, numbers only |
| P11 | -27.9% (7 n) | **-22.5%** (7 n) | -15.2% -> **-8.8%** | reference fell (£324.29 -> £301.71: P11 Smoobu 23 Dec-2 Jan cut 5-12% in the 22 Dec evening wave); Booking.com promotions (policy) |
| P13 | -43.8% (4 n) | -41.3% (3 n) | -43.8% -> -41.3% | window roll; reference moved |
| P20 | -36.5% (16 n) | **-30.8%** (15 n) | -25.3% -> **-18.6%** | reference fell (£310.44 -> £284.53; booked 30-31 Dec 410 -> 380, 443 -> 397) |

No line reflects a new booking. The two improvements come from PriceLabs lowering the prices of nights that are already booked, so they are not real gains.

### 10. Fees and min stay

- Cleaning on today's cards reconciles with Smoobu (every ratio lands exactly on 0.720 / 0.765 / 0.800 / 0.900): P04 1657 £142 (3 n); P05 £195; P06 £129; P12 £150 (3 n); P13 / P20 / EW £150. **Scott Ellis is £165 (+£15 vs Smoobu / Booking.com £150, day 11).** Fees for 1455 and all displayed Booking.com fees: NOT CHECKED.
- Displayed min stay matches Smoobu on every tested date. EW13 23 Dec min 3: 23-24 and 23-25 not offered, 23-26 offered. P06 24 Dec min 3: 24-26 not offered. P04 1657 min 3: 19-21 Jan not returned, 19-22 offered. EW13 3 Jan, EW19 30 Dec and P05 29 Dec are min 1 and offered. Scott Ellis 1 Jan min 2: 1-3 Jan offered. Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED.

### 11. Airbnb bookings made 9-22 Dec vs 25 Nov-8 Dec

Basis: Smoobu, channel Airbnb, by created date, room (base price before cleaning and extra-guest fees), confirmed only (no Airbnb cancellation was created in either window). Mapped flats come from `reservations.csv`; Scott Ellis and EW come from Smoobu reservations. 1455 is excluded (NOT CHECKED).

| Ref | Last 14 (9-22 Dec): bookings / nights / £ / £ per night | Prior 14 (25 Nov-8 Dec) |
|---|---|---|
| P04 | 1 / 3 / £343.48 / £114.49 | 3 / 10 / £1,161.26 / £116.13 |
| P05 | 0 | 2 / 14 / £3,404.88 / £243.21 |
| P06 (policy block) | 0 | 2 / 12 / £3,033.60 / £252.80 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| P20 | 1 / 8 / £1,139.84 / £142.48 | 2 / 8 / £1,401.36 / £175.17 |
| **Portfolio (mapped)** | **3 / 18 / £2,256.38 / £125.35** | **9 / 44 / £9,001.10 / £204.57** |
| Scott Ellis | 0 | 1 / 3 / £1,180.80 / £393.60 |
| EW13 + EW19 | 3 / 90 / £11,434.24 / £127.05 | 4 / 26 / £4,102.20 / £157.78 |
| All incl. Scott Ellis + EW | 6 / 108 / £13,690.62 / £126.77 | 14 / 73 / £14,284.10 / £195.67 |

- The windows moved one day. Three bookings created on 8 Dec (P05 12-21 Jan, P06 27 Dec-4 Jan, P20 31 Jan-7 Feb) moved from "last 14" to "prior 14", and no Airbnb booking was created on 22 Dec. **Mapped count 3 vs 9, nights 18 vs 44, paid per night -38.7%.** EW per night is -19.5%.
- **Paid vs PriceLabs after stay discounts (Airbnb bookings made after 21 Oct):** nothing new. Carried: P04 21-24 Dec 0.765 (-£105.52), EW13 0.850 of expected (-£750.24), EW19 0.850 (-£1,183.20, estimate), P20 8-16 Jan 0.854 (-£195.51). **11 of 12 are below policy.**

### 12. Booking.com

- No new booking. P11 1-7 Feb (0.844 x Smoobu, 0.733 x Standard, £71.72 net per £100) is carried under a-p11-bcom-stack. Promotions are policy, so I report their size only.
- t-bcom-markup-2511 is still 0 of 5 (WAF). For a screenshot, Standard = ceil(Smoobu x 1.15) on today's rates: Scott Ellis 29 / 30 / 31 Dec / 1 Jan **£770 / £755 / £776 / £604**; P11 23 / 24 / 25 Dec **£252 / £251 / £262** (yesterday £265 / £265 / £274, after the evening-wave cut).

### Issues ordered by £ impact

1. **High: Scott Ellis Special offer 20% over NYE, day 32 (t-scott-ellis-2011).** 29 Dec-3 Jan £2,190.96 vs Smoobu £3,043 (-£852.04). No Scott Ellis Airbnb booking for 24 days, with arrival 6 days away. Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer: Corentin confirms or reverts (do not stack with the NYE DSO revert).
2. **Critical: hidden Airbnb layers, day 55 (a-airbnb-rules).** The ledger is unchanged at £5,992.86 confirmed / £8,591.72 incl. estimates, with 11 of 12 post-21 Oct bookings below policy. Re-tested today: 0.765 within 28 days, 0.900 at 29+ days. New today: the 15% applies per night within 28 days. Open cards: P05 29-30 Dec -£512.54, P05 4-7 Jan -£272.84, P20 3-7 Jan -£217.86. Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules (remove the hidden -10% and the 15% within 28 days; keep the visible discounts).
3. **High: EW long stays at 0.68 (t-ew-longstay-1812).** -£750.24 exact / -£1,183.20 estimate, carried. EW13 3-4 Jan £131.76 is £18.24 under the floor. Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ nights. Open both Airbnb breakdowns.
4. **High: P13 Monthly 25% on both listings (t-p13-monthly25-0512).** -£239.70 / -£238.30 per 3-31 Jan stay vs policy 20% (one flat). Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.
5. **Critical: unsynced 1455, day 54 (t-p04-doublebook).** It no longer appears in search for 2-5 Jan or any other tested date, but its room page is live with a last-minute offer. **Whether 2-3 Jan is closed is NOT VERIFIED.** At stake is a resale of booked nights (yesterday £599.41 for 2-5 Jan). Setting: Airbnb 1455876748739910219 > Calendar: confirm or set the block on 2-4 Jan, then 24 Dec-4 Jan; then unlist it or map it to 3562176.
6. **Medium: EW13 tonight.** 22 Dec lapsed unsold (£179). 23 Dec is open at £184 min 3, so a 1- or 2-night arrival tonight is not offered on Airbnb; 23-26 Dec shows £500.80. Min-stay and price calls stay in a-eaglewharf-0212 / a-reyhan-2112.
7. **Medium: P11 / P20 rate-leak "improvements" are reference moves, not gains.** PriceLabs cut prices on booked nights (P11 23 Dec-2 Jan, P20 30-31 Dec) in the 22 Dec evening wave. Do not read -22.5% / -30.8% as recovery.

```json
{"findings":[
{"ref":"3588993","severity":"high","finding":"Scott Ellis Airbnb Special offer 20% still on every card (day 32): 29 Dec-3 Jan room £2,190.96 vs Smoobu £3,043 (-£852.04, 0.720); no Scott Ellis PriceLabs save logged 22-23 Dec; no Scott Ellis Airbnb booking for 24 days","source":"live airbnb.co.uk se4_* 2026-12-23T06:59:28Z-06:59:39Z; Smoobu rates 06:58:47Z; PriceLabs get_user_logs 22-23 Dec (0 entries); data/snapshots/2026-12-23/channel_checks.csv"},
{"ref":"P04 P05 P06 P12 P13 P20","severity":"critical","finding":"Hidden Airbnb layers day 55: synced cards 0.765 within 28 days, 0.900 at lead 30-33 (P05, P13 x2, P20); NEW: the 15% last-minute applies per night within 28 days (P04 1657 19-22 Jan line -£33.35 = 15% x 0.9 x (£122 + £125) on 19-20 Jan only; card 0.811); ledger unchanged £5,992.86 confirmed / £8,591.72 incl. estimates; 11 of 12 post-21 Oct Airbnb bookings below policy","source":"live airbnb.co.uk p04w_*, p04x_01-19_01-22, p05_*, p13n_*, p20_*, p12_*, p06w_* 2026-12-23T07:00:00Z-07:01:28Z; Smoobu rates 06:58:47Z; channel_checks.csv"},
{"ref":"EW13 EW19","severity":"high","finding":"EW long stays 0.68 unchanged (-£750.24 exact / -£1,183.20 estimate); short EW cards show no last-minute line (0.720 at lead 1-11, 0.800 at lead 0), so the extra 0.85 is still unexplained; EW13 3-4 Jan card £131.76, £18.24 under the £150 floor","source":"live airbnb.co.uk ew2_* 2026-12-23T06:59:42Z-07:00:48Z; Smoobu reservations and rates 06:58:47Z-06:58:48Z"},
{"ref":"P13","severity":"high","finding":"Airbnb Monthly discount still 25% on both P13 listings: 3-31 Jan -£1,198.50 (3064856) / -£1,191.50 (3090701) = -£239.70 / -£238.30 vs policy 20% (one flat, about £239 per 28-night stay)","source":"live airbnb.co.uk p13n_01-03_01-31 2026-12-23T07:00:17Z; Smoobu rates 06:58:47Z"},
{"ref":"P04","severity":"critical","finding":"Unsynced 1455 not returned on any of 10 Barking searches today (2-5 Jan returned it at £599.41 on 22 Dec) but its room page for 2-5 Jan is live with 'Save £84 with a last-minute discount'; whether 2-3 Jan is closed over the booked stay is NOT VERIFIED (day 54)","source":"live airbnb.co.uk p04w_*/p04x_* 2026-12-23T07:00:34Z-07:01:33Z; airbnb.co.uk/rooms/1455876748739910219 2026-12-23T07:01:47Z; Smoobu rates 06:58:47Z"},
{"ref":"EW13","severity":"medium","finding":"EW13 22 Dec lapsed unsold (£179 min 3); 23 Dec open at £184 min 3 at 06:58:47Z: 23-24 and 23-25 Dec not offered on Airbnb, 23-26 Dec room £500.80 (0.800); EW19 22 Dec was already booked (stay made 6 Dec)","source":"Smoobu rates and reservations 2026-12-23T06:58:47Z-06:58:48Z; live airbnb ew2_12-23_* 06:59:42Z-07:00:48Z"},
{"ref":"Portfolio","severity":"medium","finding":"Airbnb bookings made 9-22 Dec vs 25 Nov-8 Dec: mapped 3 / 18 n / £2,256.38 (£125.35/n) vs 9 / 44 / £9,001.10 (£204.57/n), -38.7% per night; Scott Ellis 0 vs 1; EW 3 / 90 / £127.05 vs 4 / 26 / £157.78; no booking on any channel since 21 Dec","source":"Smoobu all reservations 2026-12-23T06:58:48Z; data/snapshots/2026-12-23/reservations.csv"},
{"ref":"P11 P20","severity":"medium","finding":"rate_leak_next_30 P11 -27.9% -> -22.5% and P20 -36.5% -> -30.8% come from PriceLabs lowering booked_price on already-booked nights (P11 reference £324.29 -> £301.71, P20 £310.44 -> £284.53), not from any booking; 177 of 209 booked nights changed booked_price overnight","source":"reports/2026-12-23/kpi_pack.json vs reports/2026-12-22/kpi_pack.json; data/snapshots/2026-12-22 and 2026-12-23 prices.csv"}
],
"gaps":["Booking.com live NOT CHECKED (AWS WAF 07:03:55Z): promotions behind P11 0.733, Scott Ellis NYE, Standard vs ceil x1.15, plan minimums, fees","Vrbo NOT CHECKED (proxy 403), Agoda not tried, Direct no URL; Vrbo +8% / Direct -10% unconfirmed defaults","1455 2-5 Jan bookability NOT VERIFIED (absent from search, room page live; booking widget client-side)","No open EW 28-night run inside 28 days to test the 0.68 live; Airbnb breakdowns and Smoobu Airbnb pricing rules not readable through the API","Who changed 3090701 Monthly to 25%; who created the P20 26 Dec block","PriceLabs booked_price moves daily (177 of 209 booked nights)","P20 25-28 Jan strikethrough 'originally £826' without a discount line: source NOT CHECKED"]}
```

Data gaps:
1. Booking.com live: NOT CHECKED (AWS WAF challenge 07:03:55Z; no retry, no other route). This covers which promotions produced the P11 1-7 Feb 0.733 of Standard, Scott Ellis NYE bookability, Standard vs Smoobu x1.15, plan minimums and fees.
2. Vrbo (proxy refused, 403), Agoda (not tried) and Direct (no URL): NOT CHECKED, so same-date ordering cannot be tested. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
3. 1455: whether 2-5 Jan can be booked is NOT VERIFIED. It is missing from 10 searches (capped at 18 results each), but its room page is live. The booking widget loads on the client. Its fees and min stay were not checked either.
4. No open EW 28-night run inside 28 days, so the 0.68 layer cannot be reproduced live. The Airbnb breakdowns and the Smoobu channel pricing rules cannot be read through the API.
5. Who changed the 3090701 Monthly discount to 25%, and who created the P20 26-27 Dec block: not in the data.
6. PriceLabs `booked_price` is not a booking-time price (177 of 209 booked nights changed overnight). The pack's P13 rate-leak line leaves out 3090701, and the top-level `rate_leak_next_30` is null.
7. P20 25-28 Jan card shows "originally £826" with no discount line: the source of the strikethrough is NOT CHECKED.
