## Channel parity

Run date D = 2026-12-22 (Tuesday, GMT). I read `data/policy.json` first. I do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block), P14 (special setup) and P12 (handback) are numbers only.

**Sources (all read-only)**
- **Smoobu GET** (amounts, dates, types and field names only; no guest fields, no reservation ids or guest counts):
  - `/api/rates`, 18 apartments, 22 Dec-23 Mar, **2026-12-22T06:56:35Z**;
  - `/api/reservations` `modifiedFrom` 21 Dec, **06:56:35Z**: 3 records;
  - all reservations Sep 2026-Jun 2027 (339), **06:56:35Z**, diffed against the 21 Dec pull.
- **PriceLabs** (two calls, one at a time): `get_user_logs` listing 3064196, 21-22 Dec (2 entries); `get_user_logs` 3588993 / 3593000 / 3593001, 21-22 Dec (7 entries). All entries are Reyhan's.
- **Live Airbnb**: public airbnb.co.uk map searches (curl), **06:57:54Z-06:59:10Z**, 28 searches. One JSON per search with URL, dates, search guests and timestamp. "Room" = first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-22/channel_checks.csv` with **26 Airbnb rows** (under `flock .channel_checks.csv.lock`). Date = check-in; nightly = room after visible discounts / nights; source = URL + timestamp + stay + search guests + card lines + Smoobu stay total. The 1455 row includes cleaning (fee NOT CHECKED); all other rows exclude it.
- **Booking.com live: NOT CHECKED.** One plain search at **06:59:38Z** returned an **AWS WAF challenge** (HTTP 202). No retry, no other route.
- **Vrbo: NOT CHECKED** (session proxy refused www.vrbo.com, 403, 06:59:38Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel22/` (`air/*.json`, `smoobu_*.json`, `calc_rows.json`, `run1.txt`). Scripts: `/tmp/claude-0/s/091863761857/scratchpad/channel22s/`.)

**What changed since 21 Dec**
- **New P11 Booking.com booking 1-7 Feb (6 n), created 21 Dec 13:03 (Smoobu): room £834.47 (£139.08/n) = 0.844 x the Smoobu rate (£989) and 0.733 x Standard (£1,139).** Promotions take 26.7% off Standard (policy: size only). It was made **56 minutes after Reyhan saved P11 15 Jan-28 Feb -2% min 3 (21 Dec 12:06:38Z)**, which explains the 21 Dec 12:07Z P11 push (§1).
- **P13 3090701 Airbnb Monthly discount moved from 20% to 25%** (3-31 Jan: -£1,183.00 = 25.0% of £4,732; yesterday -£948.40 = 20.0% of £4,742). Both P13 listings now give 25% against the 20% in policy. Who changed it: not in the data (§6).
- **EW13 21-23 Dec: Reyhan re-saved 21 Dec 11:12:53Z (-5% min 3) then 11:15:40Z (-10% min 3)**, so the 0% / min 2 advice was not applied. Tonight is £179 at min 3, and a 22-24 Dec stay is still not offered. **New cut EW13 8-28 Feb -3% (11:15:55Z).**
- **Scott Ellis NYE fell £165 overnight with no save logged** (29 Dec-3 Jan £3,205 -> £3,040; 31 Dec 714 -> 675, 1 Jan 613 -> 525). Card room £2,188.80 (0.720) (§4).
- **1455 still sells 2-5 Jan at £599.41: 2-3 Jan is NOT closed (day 53).** The total is unchanged, but the card is now 3 x £199.80 with no "Last-minute" line (§5).
- **No new Airbnb booking.** The last one is P04 21-24 Dec (created 20 Dec). The a-airbnb-rules ledger is unchanged.
- Two records were touched with no field change: P13 3064856 Booking.com 22-27 Dec (21 Dec 16:08, second day running) and P05 Airbnb 12-21 Jan (22 Dec 02:04).
- `booked_price` moved overnight on **179 of 210 booked nights** (10 listings): it is still a moving reference.

### 1. New P11 Booking.com booking 1-7 Feb (6 n)

| Item | Value |
|---|---|
| Created (Smoobu) | 21 Dec 13:03 (modified 13:06:36); lead 41 days |
| Smoobu price | £983.47 = room £834.47 + cleaning £149 (price details: VAT £139.08 = 1/6 of the room, i.e. 20% VAT included) |
| Commission | £147.52 = **15.0% of £983.47** (room + cleaning; not above 15%, so not a booster question) |
| **Room per night** | **£139.08** (PriceLabs `booked_adr` 115.90 = £834.47 / 1.2 / 6, ex VAT) |
| Smoobu rate before the save (21 Dec 06:56Z) | 152 / 152 / 153 / 165 / 176 / 191 = **£989** (PriceLabs `booked_price` 2-6 Feb matches) |
| Reyhan's save before the booking | 15 Jan-28 Feb **-2% min 3** at 12:06:38Z, pushed 12:07Z. Rate at 13:03 about £969 (**estimate**: x0.98, not read live). If the Smoobu clock is UTC+1 (a-tidy, one record), the booking came at 12:03Z, before the save. Which applies: NOT KNOWN |
| Expected Booking.com Standard = ceil(Smoobu x 1.15) | 175 / 175 / 176 / 190 / 203 / 220 = **£1,139** (about £1,118 after the -2%, estimate) |
| Policy stay discount | none (6 nights) |
| **Paid / Standard** | **0.733** (0.746 on the post-save estimate): **promotions about 25-27% off Standard**. Policy says stacking is expected, so I report the size only. Which promotions stacked (Genius / Mobile / Early booker / Country / plan): NOT CHECKED (extranet, WAF) |
| Paid / Smoobu rate | **0.844** (-£154.53 vs £989) |
| Net to owner (room) | £834.47 x 0.85 = **£709.30 = 0.717 x Smoobu** |
| Same stay on Airbnb at lead 41 (card 0.900, observed today at lead 31-34) | net 0.9 x 0.845 = **0.761 x Smoobu**: **this Booking.com stay nets about 4.4 points less than Airbnb would** (estimate; Airbnb commission 15.5% as on P04 21-24 Dec) |

- On these dates the promotions cancel out the +15% markup and more. The stack (0.733) is below the 1/1.15 = 0.870 break-even, so the guest paid **less than the Direct model (0.90)**.
- No change proposed to Booking.com promotions (policy: keep them). The open question stays with a-p11-bcom-stack: the extranet breakdown of this stay. P11 Booking.com cleaning £149 matches all 38 P11 Booking.com records in Smoobu.
- Reyhan's 15 Jan-28 Feb -2% min 3 is a new P11 cut: it goes to a-reyhan-2012 / a-discount-cut as confirm or revert (comp-central owns the price call). It overlaps a-discount-cut's "21 Jan-15 Feb fix-listing 0%".

### 2. Hidden Airbnb layers (a-airbnb-rules), day 54

- **Ledger unchanged: £5,992.86 confirmed / £8,591.72 incl. estimates** (strict £5,859.32 / £8,591.72). No Airbnb booking was created on 21 Dec. **11 of 12 Airbnb bookings made after 21 Oct are below PriceLabs minus the policy stay discounts.**
- Today's cards (ratio = room after visible discounts / Smoobu):
  - **Lead 1-28: 0.765** on P04 1657, P05 (x2), P06, P12 (x2), P13 (both), P20 (x2). The "Last-minute discount" line shows on some cards and not on others; the ratio is identical.
  - **Lead 29+: 0.900 (re-tested today)**: P05 22-25 Jan (lead 31), P13 3064856 and 3090701 25-28 Jan (lead 34), no line shown. That is the hidden 0.9.
  - **28+ nights: no hidden 0.9** (P13 3-31 Jan at lead 12: before = 1.000).
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules: remove the hidden -10% and the 15% last-minute within 28 days, and keep visible discounts. Read these first: 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. Change nothing until they are read.

### 3. Eagle Wharf 0.68 long stays (t-ew-longstay-1812) and the floor

- No new long stay. EW13 4 Jan-8 Feb (35 n, £4,251.36 room) and EW19 31 Dec-21 Feb (52 n, £6,704.80 room) are unchanged. **Leak vs policy unchanged: -£750.24 exact (18 Dec reference) / -£1,183.20 estimate.** There is still no open EW 28-night run inside 28 days, so the "last-minute 15% on 28+ nights" explanation stays an estimate.
- Short EW cards today: **0.720** at lead 2-12 (hidden 0.9 x Special offer 20%) and **0.800** at lead 0 (EW13 22-25 Dec £464.00 room).
  - **EW13 3-4 Jan (min 1): Smoobu £183, card room £131.76: £18.24 under the £150 floor** (yesterday £132.48).
  - EW13 24-27 Dec £159.84/n; EW13 27-29 Dec (min 2, open) £182.52/n; EW19 30-31 Dec (min 1) £234.00.
  - **EW13 22-24 Dec not offered (min 3, Reyhan 21 Dec 11:15:40Z)**: tonight's 2-night stays are still excluded.
- Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ night stays. Open both Airbnb breakdowns first. Raising the PriceLabs floor does not help, because the layers apply after it.

### 4. Scott Ellis Special offer (t-scott-ellis-2011), day 31

Search guests 4, 06:57:54Z-06:58:05Z. Every card is hidden 0.9 x Special offer 20% = **0.720**. Cleaning £165 (t-seg-fee-1312, day 10).

| Stay (lead) | Smoobu 22 Dec (21 Dec) | Room after | Gap vs Smoobu |
|---|---|---|---|
| **29 Dec-3 Jan (7)** | £3,040 (£3,205) | **£2,188.80** | **-£851.20** |
| 29 Dec-2 Jan (7) | £2,526 (£2,697) | £1,818.72 | -£707.28 |
| 30 Dec-3 Jan (8) | £2,371 (£2,512) | £1,707.12 | -£663.88 |
| 31 Dec-3 Jan (9) | £1,714 (£1,835) | £1,234.08 | -£479.92 |
| 1-3 Jan (10) | £1,039 (£1,121) | £748.08 | -£290.92 |

- Engine overnight: 29 / 30 / 31 Dec / 1 / 2 Jan 693/677/714/613/508 -> **669/657/675/525/514** (-£165 on the run). **No Scott Ellis save since 21 Dec 00:17:21Z**, so this is the engine and is not logged. The NYE revert target in t-scott-ellis-2011 (£3,205 -> £3,329) is now £289 above the live price. The pricing agents re-size it; I do not re-price here.
- No Scott Ellis Airbnb booking for **23 days** (last created 29 Nov). The open run 29 Dec-2 Jan has min 4 on 29-30 Dec.
- Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer: Corentin confirms or reverts (the offer is their separate call; do not stack it with the NYE DSO). Booking.com NYE test (Standard = ceil x 1.15: 29 / 30 / 31 Dec / 1 Jan £770 / £756 / £777 / £604 = £2,907): NOT CHECKED (WAF 06:59:38Z).

### 5. Unsynced P04 copy 1455 (t-p04-doublebook), day 53: 2-3 Jan is NOT closed

- **06:58:58Z: 1455 offers 2-5 Jan, 3 x £199.80, £599.41 incl. cleaning**: the same total as on 18-21 Dec. Today there is no "Last-minute" line, so the discount is now built into the nightly rate. Smoobu has P04 booked 27 Dec-4 Jan (2 and 3 Jan booked). **A guest can still book 2-4 Jan on top of a confirmed stay.**
- 2-4 Jan and 3-5 Jan searches did not return 1455 (06:59:01Z / 06:59:04Z), as yesterday: either a search miss or a min stay; cause NOT CHECKED.
- Setting: Airbnb listing 1455876748739910219 > Calendar: block 2-4 Jan now, then 24 Dec-4 Jan, then unlist it or map it to 3562176.

### 6. P13 Monthly discount now 25% on both listings (t-p13-monthly25-0512)

| Listing | 3-31 Jan Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|
| 3064856 (1571600691689064213) | £4,773 | -£1,193.25 (25.0%) | 0.750 | **-£238.65** |
| 3090701 (1587576514709814818) | £4,732 | **-£1,183.00 (25.0%; was 20.0% on 21 Dec)** | 0.750 | **-£236.60** |

- Airbnb-funded "monthly stay savings" (-£115.62 / -£114.67) come on top, guest side only.
- P13 is one flat, so this is one exposure of about £239 per 28-night stay (not £475).
- Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%. Ask who changed 3090701 between 21 Dec 06:59Z and 22 Dec 06:58Z (not visible in Smoobu or PriceLabs).

### 7. Other open cards

- **P05** (6 search guests): 29-30 Dec (min 1, +300% blocker) Smoobu £2,198 -> room £1,681.47 (0.765); 4-7 Jan £1,166 -> £891.98 (0.765); 22-25 Jan £1,082 -> £973.80 (0.900).
- **P20**: 26-27 Dec **still not offered** (Smoobu block of 20 Dec 12:17, still in place; who made it and why: NOT CHECKED); 3-6 Jan £692 -> £529.37; 3-7 Jan £916 -> £700.73 (0.765). 25-28 Jan not returned (open at min 3 in Smoobu; search miss, cause NOT CHECKED).
- **P04 1657**: 4-7 Jan £412 (was £376) -> £315.17 (£105.06/n, 0.765).
- **P12** (post-handback, numbers only): 23-26 Dec £784 -> £599.76; 10-13 Jan £553 -> £423.03 (0.765).
- **P06** (policy block, numbers only): 24-27 Dec Smoobu £1,096 -> £838.43 (0.765).

### 8. Discount stacking seen (22 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, lead 1-28 | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P04 1657, P05, P06, P12, P13 x2, P20) |
| Airbnb synced, lead 29+ | hidden 0.9 (no line) | **0.900** (P05 lead 31, P13 x2 lead 34) |
| Airbnb P13 28 n (lead 12) | **Monthly 25% on both** + Airbnb-funded savings | 0.750 host side |
| Airbnb SEG / EW, lead 2-12 | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb EW, lead 0 | Special offer 20% | 0.800 |
| Airbnb paid, EW long stays (lead 14 / 18) | 20% + extra 15% (estimate) | **0.680** |
| Booking.com paid, P11 1-7 Feb (lead 41) | +15% markup, then stacked promotions (which ones: NOT CHECKED) | **0.844** (0.733 of Standard) |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF) |

### 9. Parity table

Expected = Smoobu x (1 + channel markup) x (1 - channel discount) x policy stay discount (Airbnb 0%; Booking.com Standard = ceil x 1.15). Displayed = room after visible discounts, before taxes, excluding cleaning, host side. Source = matching row in `data/snapshots/2026-12-22/channel_checks.csv` (URL + timestamp), unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P11 paid** | Booking.com | 1-7 Feb (booked lead 41) | - | £989 (21 Dec 06:56Z; about £969 after -2%, est.) | Standard £1,139 | £834.47 | **-26.7%** vs Standard (promotions, policy: size only); -15.6% vs Smoobu | FLAG (size) | Smoobu reservations 06:56:35Z; Smoobu rates 2026-12-21T06:56:46Z |
| **Scott Ellis** | Airbnb | 29 Dec-3 Jan / 29 Dec-2 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan / 1-3 Jan (7-10) | 4 | £3,040 / £2,526 / £2,371 / £1,714 / £1,039 | same | £2,188.80 / £1,818.72 / £1,707.12 / £1,234.08 / £748.08 | -28.0% x5 | FLAG | se4_* 06:57:54Z-06:58:05Z |
| Scott Ellis | Booking.com | 29 Dec-2 Jan | 2 | £2,526 | Standard £2,907 | NOT CHECKED: AWS WAF challenge 06:59:38Z | - | - | Smoobu rates 06:56:35Z |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 (18 Dec ref.) | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu price elements 2026-12-21T06:56:47Z |
| **EW13** | Airbnb | 3-4 Jan (12), 1 n | 2 | £183 | £183 | **£131.76** (< £150 floor) | -28.0% | FLAG | ew2_01-03_01-04 06:58:22Z |
| EW13 | Airbnb | 22-25 Dec (0) | 2 | £580 | same | £464.00 | -20.0% | FLAG | ew2_12-22_12-25 06:58:08Z |
| EW13 | Airbnb | 22-24 Dec (0), 2 n | 2 | £362 (min 3) | not for sale | not offered | - | OK (min 3; see §3) | ew2_12-22_12-24 06:58:11Z |
| EW13 | Airbnb | 24-27 Dec (2) / 27-29 Dec (5) | 2 | £666 / £507 | same | £479.52 / £365.04 | -28.0% x2 | FLAG | ew2_12-24_12-27 06:58:13Z, ew2_12-27_12-29 06:58:16Z |
| EW19 | Airbnb | 30-31 Dec (8) | 2 | £325 | same | £234.00 | -28.0% | FLAG | ew2_12-30_12-31 06:58:19Z |
| **P05** | Airbnb | 29-30 Dec (7) / 4-7 Jan (13) / 22-25 Jan (31) | 6 | £2,198 / £1,166 / £1,082 | same | £1,681.47 / £891.98 / £973.80 | -23.5% / -23.5% / -10.0% | FLAG | p05_* 06:58:50Z-06:58:55Z |
| **P20** | Airbnb | 3-6 Jan / 3-7 Jan (12) | 2 | £692 / £916 | same | £529.37 / £700.73 | -23.5% x2 | FLAG | p20_01-03_* 06:58:33Z / 06:58:36Z |
| P20 | Airbnb | 26-27 Dec | 2 | £600 (blocked 20 Dec 12:17) | not for sale | not offered | - | OK (blocked) | p20_12-26_12-27 06:58:30Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (12) | 4 | £4,773 | £3,818.40 | £3,579.75 host side | **-6.25% (-£238.65)** | FLAG | p13n_01-03_01-31 06:58:42Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (12) | 4 | £4,732 | £3,785.60 | £3,549.00 host side | **-6.25% (-£236.60), new** | FLAG | p13n_01-03_01-31 06:58:42Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan (12) | 4 | £544 / £584 | same | £416.15 / £446.76 | -23.5% x2 | FLAG | p13n_01-03_01-06 06:58:45Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (34) | 4 | £530 / £498 | same | £477.00 / £448.20 | -10.0% x2 | FLAG | p13n_01-25_01-28 06:58:47Z |
| P04 1657 | Airbnb | 4-7 Jan (13) | 2 | £412 | same | £315.17 | -23.5% | FLAG | p04w_01-04_01-07 06:59:07Z |
| **P04 unsynced 1455** | Airbnb | **2-5 Jan** | 2 | **2-3 Jan booked** (£506 stored) | not for sale | **£599.41 incl. cleaning** | n/a | **FLAG (double-booking)** | p04w_01-02_01-05 06:58:58Z |
| P12 | Airbnb | 23-26 Dec (1) / 10-13 Jan (19) | 2 | £784 / £553 | post-handback; policy same | £599.76 / £423.03 | -23.5% x2 | FLAG (+ post-handback) | p12_* 06:58:25Z / 06:58:28Z |
| P06 | Airbnb | 24-27 Dec (2) | 2 | £1,096 | (policy block) | £838.43 | -23.5% | numbers only | p06w_12-24_12-27 06:59:10Z |
| P11 | Booking.com | 23-25 Dec | 2 | £230 / £230 / £238 | Standard £265 / £265 / £274 | NOT CHECKED: AWS WAF challenge 06:59:38Z | - | - | Smoobu rates 06:56:35Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 06:59:38Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403) / not tried / no URL | - | - | - |

Open-card gaps overlap, so do not add them up. Largest open gaps: Scott Ellis 29 Dec-3 Jan £851.20; P05 29-30 Dec £516.53; P13 monthly £238.65 vs policy (one flat); P06 £257.57 (numbers only); P20 3-7 Jan £215.27; P12 23-26 Dec £184.24 (post-handback). **Realised today: P11 Booking.com -£154.53 vs the Smoobu rate (promotions; policy allows them, size only).**

### 10. Net to owner per £100 Smoobu base (`channel_economics`) and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| **Booking.com paid, P11 1-7 Feb** | **£84.38** | **£71.72** |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.850 / 0.800 / 0.765 / 0.720 | £90.00 / £85.00 / £80.00 / £76.50 / £72.00 | £76.05 / £71.83 / £67.60 / £64.64 / £60.84 |
| Airbnb EW long stays paid (0.680) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` is identical to 21 Dec; `warnings` is empty. In the model Booking.com nets more than Airbnb. **The P11 booking nets £71.72 per £100: below the Airbnb card at the same lead (0.900 -> £76.05, estimate), but above an Airbnb booking inside 28 days (£64.64).**
- **"Direct is the cheapest guest price" fails**: every Airbnb card today (0.72-0.90) and the P11 Booking.com stay (0.844) are at or below the Direct model (0.90). Same-date ordering vs Booking.com / Vrbo / Direct displayed: NOT CHECKED.

`rate_leak_next_30` (pack; expected = today's `booked_price`, a moving reference: 179 of 210 booked nights changed overnight; top level still null; P13 still omits 3090701):

| Flat | 21 Dec | 22 Dec | After 15/20% (21 -> 22 Dec) | Why it moved |
|---|---|---|---|---|
| P04 | -28.0% (11 n) | -28.4% (10 n) | -19.9% -> -20% | window roll (21 Dec night left) |
| P05 | -13.7% (17 n) | -9.5% (18 n) | -3% -> **+2%** | reference fell (PL avg £540.12 -> £499.39); no new booking |
| P06 | -42.8% (9 n) | -41.9% (8 n) | -33% -> -32% | policy block, numbers only |
| P11 | -26.1% (8 n) | -27.9% (7 n) | -14% -> -15% | Booking.com (promotions, policy); window roll. The 1-7 Feb booking is outside the 30 days |
| P13 | -44.0% (4 n) | -43.8% (4 n) | -44% | reference moved |
| P20 | -37.2% (17 n) | -36.5% (16 n) | -26% -> -25% | window roll |

No line reflects a new booking today.

### 11. Fees and min stay

- Cleaning on today's cards reconciles: P04 1657 £142 (3 n); P05 £195; P06 £129; P12 £150 (3 n); P13 / P20 / EW £150; **Scott Ellis £165 (+£15 vs Smoobu / Booking.com £150, day 10)**. P11 Booking.com £149 on the new booking (= all 38 P11 Booking.com records). 1455 and all displayed Booking.com fees: NOT CHECKED.
- Min stay as displayed matches Smoobu on every tested date: EW13 22 Dec min 3 (2-night stay not offered); EW13 27 Dec min 2 (offered); EW13 3 Jan and EW19 30 Dec min 1; P05 29 Dec min 1; Scott Ellis 1 Jan min 2 (1-3 Jan offered); P13 3 Jan min 2. Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED.

### 12. Airbnb bookings made 8-21 Dec vs 24 Nov-7 Dec

Basis: Smoobu, channel Airbnb, by created date, room (base price before cleaning), confirmed only (no Airbnb cancellation was created in either window). Mapped flats come from `reservations.csv`; Scott Ellis / EW come from Smoobu price elements. 1455 is excluded (NOT CHECKED).

| Ref | Last 14 (8-21 Dec): bookings / nights / £ / £ per night | Prior 14 (24 Nov-7 Dec) |
|---|---|---|
| P04 | 1 / 3 / £343.48 / £114.49 | 3 / 10 / £1,161.26 / £116.13 |
| P05 | 1 / 9 / £1,917.74 / £213.08 | 1 / 5 / £1,487.14 / £297.43 |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.63 | 1 / 4 / £948.60 / £237.15 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| P20 | 2 / 15 / £2,115.20 / £141.01 | 1 / 1 / £426.00 / £426.00 |
| **Portfolio (mapped)** | **6 / 42 / £7,234.48 / £172.25** | **6 / 20 / £4,023.00 / £201.15** |
| Scott Ellis | **0** | 1 / 3 / £1,180.80 / £393.60 |
| EW13 + EW19 | 3 / 90 / £11,434.24 / £127.05 | 4 / 26 / £4,102.20 / £157.78 |
| All incl. Scott Ellis + EW | 9 / 132 / £18,668.72 / £141.43 | 11 / 49 / £9,306.00 / £189.92 |

- These are identical to yesterday's 7-20 Dec vs 23 Nov-6 Dec figures: no Airbnb booking was created on 21 Dec, and none on the days that dropped out (7 Dec and 23 Nov had none). Mapped count is level (6 v 6), nights are up, and paid per night is **-14.4%**. EW per night is -19.5%.
- **Paid vs PriceLabs after stay discounts (Airbnb bookings made after 21 Oct):** nothing new. Carried: P04 21-24 Dec 0.765 (-£105.52), EW13 0.850 of expected (-£750.24), EW19 0.850 (-£1,183.20, estimate), P20 8-16 Jan 0.854 (-£195.51). **11 of 12 below policy.**

### 13. Booking.com

- One new booking (P11, §1). It is the first Booking.com booking since 15 Dec and the first on a mapped in-management flat since 8 Dec (13 days).
- t-bcom-markup-2511 is still 0 of 5 (WAF). For a screenshot, Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £770 / £756 / £777 / £604; P11 23 / 24 / 25 Dec £265 / £265 / £274; P11 1-6 Feb £175 / £175 / £176 / £190 / £203 / £220 (before Reyhan's -2%).

### Issues ordered by £ impact

1. **High: Scott Ellis Special offer 20% over NYE, day 31 (t-scott-ellis-2011).** 29 Dec-3 Jan £2,188.80 vs Smoobu £3,040 (-£851.20). The engine cut the run by £165 overnight with no save logged. 23 days without an Airbnb booking. Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer: Corentin confirms or reverts.
2. **Critical: hidden Airbnb layers, day 54 (a-airbnb-rules).** Ledger unchanged at £5,992.86 confirmed / £8,591.72 incl. estimates; 11 of 12 post-21 Oct bookings below policy. Re-tested today: 0.765 at lead 1-28 and 0.900 at lead 31-34. Open: P05 29-30 Dec -£516.53, P20 3-7 Jan -£215.27 and every synced card. Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules (remove the hidden -10% and the 15% within 28 days; keep visible discounts).
3. **High: EW long stays at 0.68 (t-ew-longstay-1812).** -£750.24 exact / -£1,183.20 estimate, carried. EW13 3-4 Jan £131.76 is £18.24 under the floor. Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ nights.
4. **High: P13 Monthly 25% now on both listings (t-p13-monthly25-0512).** 3090701 changed 20% -> 25% overnight (author not in data). -£238.65 / -£236.60 per 3-31 Jan stay vs policy 20% (one flat). Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.
5. **High: P11 Booking.com 1-7 Feb: paid 0.844 x Smoobu, 0.733 x Standard; nets £71.72 per £100, below the Airbnb card at the same lead (£76.05, estimate).** Promotions are policy (size only; no change proposed). Booked 56 minutes after Reyhan's new P11 15 Jan-28 Feb -2% min 3 (21 Dec 12:06:38Z): confirm or revert under a-reyhan-2012. Ask for the extranet breakdown (a-p11-bcom-stack).
6. **Critical: unsynced 1455 still sells booked P04 2-5 Jan at £599.41, day 53 (t-p04-doublebook).** 2-3 Jan is not closed. Setting: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan now, then 24 Dec-4 Jan; then unlist it or map it to 3562176.
7. **Medium: EW13 21-23 Dec: Reyhan re-saved -10% min 3 (21 Dec 11:15:40Z) instead of 0% / min 2.** Tonight £179 is unsold and 22-24 Dec stays are not offered. New EW13 8-28 Feb -3% (11:15:55Z). Confirm or revert (a-eaglewharf-0212 / a-reyhan-2012).
8. **Medium: P20 26-27 Dec still blocked in Smoobu (20 Dec 12:17), actor unknown.** Confirm it is intended or reopen it.

```json
{"findings":[
{"ref":"3588993","severity":"high","finding":"Scott Ellis Airbnb Special offer 20% still on every card (day 31): 29 Dec-3 Jan room £2,188.80 vs Smoobu £3,040 (-£851.20, 0.720); engine cut the run £3,205 -> £3,040 overnight with no Scott Ellis save since 21 Dec 00:17:21Z; no Scott Ellis Airbnb booking for 23 days","source":"live airbnb.co.uk se4_* 2026-12-22T06:57:54Z-06:58:05Z; Smoobu rates 06:56:35Z; PriceLabs get_user_logs 3588993 21-22 Dec; data/snapshots/2026-12-22/channel_checks.csv"},
{"ref":"P11","severity":"high","finding":"New P11 Booking.com 1-7 Feb (6 n, created 21 Dec 13:03, lead 41): room £834.47 (£139.08/n) = 0.844 x Smoobu £989 and 0.733 x Standard £1,139 (promotions about 25-27%, policy: size only); commission £147.52 = 15.0% of room+cleaning; nets £71.72 per £100 vs £76.05 for the Airbnb card at the same lead (estimate); booked 56 min after Reyhan's new P11 15 Jan-28 Feb -2% min 3 (21 Dec 12:06:38Z): confirm or revert","source":"Smoobu reservations 2026-12-22T06:56:35Z; Smoobu rates 2026-12-21T06:56:46Z; PriceLabs get_user_logs 3064196 21-22 Dec; data/snapshots/2026-12-22/prices.csv booked_price"},
{"ref":"P04 P05 P06 P12 P13 P20","severity":"critical","finding":"Hidden Airbnb layers day 54: every synced card 0.765 at lead 1-28 and 0.900 at lead 31-34 (re-tested P05, P13 x2); ledger unchanged £5,992.86 confirmed / £8,591.72 incl. estimates; 11 of 12 post-21 Oct Airbnb bookings below policy; largest open card P05 29-30 Dec -£516.53","source":"live airbnb.co.uk p05_*, p13n_*, p20_*, p12_*, p04w_01-04_01-07, p06w_* 2026-12-22T06:58:25Z-06:59:10Z; channel_checks.csv"},
{"ref":"P13","severity":"high","finding":"3090701 Airbnb Monthly discount changed 20% -> 25% between 21 Dec 06:59Z and 22 Dec 06:58Z (author not in data); both P13 listings now 25%: 3-31 Jan -£238.65 (3064856) / -£236.60 (3090701) vs policy 20% (one flat)","source":"live airbnb.co.uk p13n_01-03_01-31 2026-12-22T06:58:42Z vs 2026-12-21T06:59:31Z"},
{"ref":"P04","severity":"critical","finding":"Unsynced 1455 still offers 2-5 Jan at £599.41 incl. cleaning (now 3 x £199.80, no last-minute line) over the booked 27 Dec-4 Jan stay: 2-3 Jan is NOT closed (day 53)","source":"live airbnb.co.uk p04w_01-02_01-05 2026-12-22T06:58:58Z; Smoobu rates 06:56:35Z"},
{"ref":"EW13 EW19","severity":"high","finding":"EW long stays 0.68 unchanged (-£750.24 exact / -£1,183.20 estimate); EW13 3-4 Jan card £131.76, £18.24 under the £150 floor; short EW cards 0.720 (lead 2-12), 0.800 at lead 0","source":"live airbnb.co.uk ew2_* 2026-12-22T06:58:08Z-06:58:22Z; Smoobu rates 06:56:35Z"},
{"ref":"EW13","severity":"medium","finding":"Reyhan re-saved EW13 21-23 Dec at -5% then -10% min 3 (21 Dec 11:12:53Z / 11:15:40Z) instead of 0% / min 2: tonight £179 unsold, 22-24 Dec not offered on Airbnb; new EW13 8-28 Feb -3% (11:15:55Z): confirm or revert","source":"PriceLabs get_user_logs 3593000 21-22 Dec; live airbnb ew2_12-22_12-24 06:58:11Z"},
{"ref":"Portfolio","severity":"medium","finding":"Airbnb bookings made 8-21 Dec vs 24 Nov-7 Dec: mapped 6/42 n/£7,234.48 (£172.25/n) vs 6/20/£4,023.00 (£201.15/n); Scott Ellis 0 vs 1; EW 3/90/£127.05 vs 4/26/£157.78; no Airbnb booking created 21 Dec","source":"Smoobu all reservations 2026-12-22T06:56:35Z; data/snapshots/2026-12-22/reservations.csv"}
],
"gaps":["Booking.com live NOT CHECKED (AWS WAF 06:59:38Z): promotions behind the P11 0.733, Scott Ellis NYE, Standard vs ceil x1.15, plan minimums","Vrbo NOT CHECKED (proxy 403), Agoda not tried, Direct no URL; Vrbo +8% / Direct -10% unconfirmed defaults","P11 Smoobu rate at 13:03 not read live (between £989 pre-save and about £969 after Reyhan's -2%); Smoobu clock offset unconfirmed","PriceLabs booked_price moves daily (179 of 210 booked nights)","No open EW 28-night run inside 28 days to test the 0.68 live","Who changed 3090701 Monthly to 25%; who created the P20 26 Dec block","1455 fees, min stay and why 2-4 / 3-5 Jan were not returned","Smoobu Airbnb pricing rules cannot be read through the API"]}
```

Data gaps:
1. Booking.com live: NOT CHECKED (AWS WAF challenge 06:59:38Z; no retry, no other route). This covers which promotions produced the P11 1-7 Feb 0.733 of Standard, Scott Ellis NYE bookability, Standard vs Smoobu x1.15, plan minimums and fees.
2. Vrbo (proxy refused, 403), Agoda (not tried) and Direct (no URL): NOT CHECKED, so same-date ordering cannot be tested. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
3. P11 Smoobu rate at the moment of booking: not read live. It lies between £989 (21 Dec 06:56Z, matches PriceLabs `booked_price`) and about £969 (estimate, after Reyhan's -2% at 12:06:38Z). The Smoobu clock offset (UTC vs UTC+1) decides which applies.
4. PriceLabs `booked_price` is not a booking-time price (179 of 210 booked nights changed overnight).
5. No open EW 28-night run inside 28 days, so the 0.68 layer cannot be reproduced live. The Airbnb breakdowns and the Smoobu channel pricing rules are not readable through the API.
6. Who changed the 3090701 Monthly discount to 25%, and who created the P20 26-27 Dec block: not in the data.
7. 1455: fees, min stay and why the 2-4 and 3-5 Jan searches did not return it: NOT CHECKED. P20 25-28 Jan was not returned either (search miss).
8. The pack's P13 rate-leak line omits 3090701, and the top-level `rate_leak_next_30` is null.
