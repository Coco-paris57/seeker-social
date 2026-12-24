## Channel parity

Run date D = 2026-12-24 (Thursday, Christmas Eve, GMT). I read `data/policy.json` first. I do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block), P14 (special setup) and P12 (handback) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET**: `/api/rates` for 18 apartments, 24 Dec-24 Mar, **2026-12-24T06:57:07Z**. `/api/reservations` `modifiedFrom` 23 Dec, **06:57:07Z**: 1 record. All reservations Sep 2026-Jun 2027 (339), **06:57:07Z**, diffed against the 23 Dec pull. I used amounts, dates, types and field names only: no guest fields, no reservation ids, no guest counts.
- **PriceLabs**: one call, `get_user_logs` (listing) for 3588993, 3593000, 3593001, 3562176, 3288517 and 2699998, 23-24 Dec. It returned **20 entries**, all "Added Date Specific Override" by one login (Reyhan) on 23 Dec, in three sessions (10:38-10:40Z, 15:28-15:29Z and 21:01-21:04Z). They came from **three different IP addresses on one login** (two of them share one IPv6 network). The pricelabs agent owns the full attribution; below I use only the entries that touch channel prices.
- **Live Airbnb**: public airbnb.co.uk map searches (curl), **06:58:29Z-07:00:30Z**, 44 searches. I also loaded two public room pages for 1455 (2-5 and 2-4 Jan, 2 adults) at **07:00:46Z / 07:00:49Z**. Each search is saved as one JSON with URL, dates, search guests and timestamp. "Room" means the first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-24/channel_checks.csv` with **45 Airbnb rows** (under `flock .channel_checks.csv.lock`). Date = check-in. Nightly = room after visible discounts / nights. Cleaning is excluded on every row except 1455, whose fee is NOT CHECKED, so its rows include cleaning. Each source holds the URL, timestamp, stay, search guests, card lines and the Smoobu stay total.
- **Booking.com live: NOT CHECKED.** One plain search at **07:02:06Z** returned an **AWS WAF challenge** (HTTP 202). I did not retry and used no other route.
- **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com, 403, 07:02:06Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel24/` (`air/*.json`, `room/*.html`, `smoobu_*.json`, `calc_rows.json`, `run1.txt`). Scripts: `/tmp/claude-0/s/091863761857/scratchpad/channel24s/`.)

**What changed since 23 Dec**
- **No new booking on any channel** (339 Smoobu records, same set as 23 Dec). The last booking was created 21 Dec 13:03 (P11 Booking.com) and the last Airbnb booking 20 Dec 13:49 (P04 1657, 21-24 Dec), both Smoobu clock. The a-airbnb-rules ledger is unchanged.
- **1455 (unsynced P04 copy) is bookable in search over the booked 2-3 Jan (t-p04-doublebook, day 55).** Searches centred on the listing (Entire home, 2+ bedrooms, 2 and 4 guests) returned it with dated prices for **2-5 Jan £599.41, 2-4 Jan £451.77 and 3-5 Jan £419.64** (06:59:48Z-07:00:10Z). Smoobu has P04 booked through 3 Jan. 2-3 Jan is **not closed on 1455**. Yesterday's "not returned" came from my wider boxes, not from a block. The room page still renders its booking widget on the client, so the checkout step was not run (§5).
- **Reyhan cut Scott Ellis NYE further instead of reverting (t-scott-ellis-2011, day 33).** 23 Dec 21:03Z: 29 Dec -5% min 4, 30 Dec -5% min 3, 31 Dec override with no % (was +10%, then +5% at 15:28Z), 1-2 Jan -8% min 2. Smoobu 29 Dec-2 Jan went 669/656/674/525/519 -> **608/599/579/525/510**, so the stay is **£3,043 -> £2,821 (-£222)**. The Airbnb Special offer 20% is still on top: the card is **£2,031.12, -£789.88 vs Smoobu**. The two cuts are now stacked, which is what the action said not to do.
- **EW13: price cut, min stay not fixed (a-reyhan-2112 / a-eaglewharf-0212).** 23 Dec 15:29Z: 23 Dec -15% min 3, 24-26 Dec -5% min 3. Then 21:04Z: 24-26 Dec **-8% min 3** and 27-28 Dec -2% min 2. Smoobu 24-26 Dec went 220/222/229 -> **200/204/211, still min 3**. 23 Dec **lapsed unsold** (no reservation covers it). Tonight (24 Dec) is open at £200. The 24-26 Dec two-night stay is still not offered on Airbnb.
- **P06 Smoobu block moved from 4 Jan to 31 Jan** (Blocked-channel record modified 23 Dec 16:33:57, Smoobu clock). **4-30 Jan is now open and live on Airbnb**: the 4-7 Jan card is £593.64. 24 Dec went min 3 -> 2 and 24-25 Dec got -10% (PriceLabs log 21:02Z). P06 is a policy block, so these are numbers only; the confirmation sits in a-p06-reopen-0912.
- **P12 (post-handback) Christmas cut**: 23-25 Dec -5% (10:38Z), then **-12%** (21:01Z), and 26-27 Dec -3% min 2. Smoobu 24-25 Dec went 268/266 -> 233/232. The 24-27 Dec card shows the visible strikethrough again ("originally £891", Last-minute line).
- **New: at lead 0 the hidden 0.9 is not applied.** Today's check-ins show 0.850 with a visible Last-minute 15% line (P06 24-26 Dec, P12 24-27 Dec) and 0.800 on EW13 (Special offer only). EW13 at lead 0 also showed 0.800 yesterday.
- **Per-night 15% confirmed again (§1).** P04 1657 19-22 Jan (all nights now inside 28 days) moved 0.811 -> **0.765**. P04 1657 20-23 Jan is **0.811**. P05 21-24 Jan (lead 28-30) is **0.854**: 15% on 21 Jan only, and with no line on the card.
- P13 Monthly is still **25% on both listings** (fourth day on 3090701).
- `rate_leak_next_30` moved only by window roll and reference drift: 159 of 204 booked nights changed `booked_price` overnight (§9). Nothing improved because of a booking.

### 1. Hidden Airbnb layers (a-airbnb-rules), day 56

- **Ledger unchanged: £5,992.86 confirmed / £8,591.72 incl. estimates.** No Airbnb booking was created on 23 Dec. **11 of 12 Airbnb bookings made after 21 Oct are below PriceLabs minus the policy stay discounts** (nothing new).
- Today's cards (ratio = room after visible discounts / Smoobu):
  - **Lead 1-28, all nights inside 28 days: 0.765.** Seen on P04 1657 (4-7, 12-15 and 19-22 Jan), P05 (29-30 Dec, 4-7 Jan), P06 (4-7 Jan), P12 (10-13 Jan), P13 both (3-6 Jan) and P20 (3-6 and 3-7 Jan). The "Last-minute discount" line shows on some cards (P04 4-7, P05 4-7, P06 4-7, P20 x2) and not on others (P04 12-15 and 19-22, P05 29-30 Dec, P12 10-13, P13 x2). The ratio is the same either way.
  - **Straddling 28 days, per night:** P04 1657 20-23 Jan (lead 27/28/29) = **0.811**, line -£33.75 = 15% x 0.9 x (£124 + £126); P05 21-24 Jan (lead 28/29/30) = **0.854** = 0.9 x (1 - 0.15 x £395 / £1,166), no line. So the rule is: 15% on every night up to and including lead 28.
  - **Lead 29+: 0.900** on P05 23-26 Jan (lead 30), P06 25-28 Jan (32), P13 both 25-28 Jan (32) and P20 25-28 Jan (32), with no line. That is the hidden 0.9.
  - **Lead 0: 0.850** (P06 24-26 Dec, P12 24-27 Dec; visible Last-minute line, no hidden 0.9).
  - **28+ nights: no hidden 0.9 and no last-minute** (P13 3-31 Jan at lead 10: before = 1.000; see §4).
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10% and the 15% last-minute within 28 days, and keep the visible discounts. Read these flats first: 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. Change nothing until they are read.

### 2. Eagle Wharf 0.68 long stays (t-ew-longstay-1812)

- No new long stay. EW13 4 Jan-8 Feb (35 n, £4,251.36 room) and EW19 31 Dec-21 Feb (52 n, £6,704.80 room) are unchanged. **The leak vs policy is unchanged: -£750.24 exact (18 Dec reference) / -£1,183.20 estimate.** EW19 arrives in 7 days and EW13 in 11 days, so both payouts are fixed.
- Short EW cards still show **no last-minute line and no 15%**: EW13 27-29 Dec (lead 3) and 3-4 Jan (lead 10) and EW19 30-31 Dec (lead 6) are all **0.720** (hidden 0.9 x Special offer 20%); EW13 24-27 / 24-28 Dec (lead 0) are **0.800**. The extra 0.85 on the long stays is still unexplained, and there is still no open EW 28-night run to test it live. **"Last-minute 15% on 28+ nights" stays an estimate.**
- **EW13 3-4 Jan (min 1): Smoobu £193 (was £183), card £138.96: £11.04 under the £150 floor** (yesterday £18.24 under).
- Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ night stays. Open both Airbnb breakdowns first. Raising the PriceLabs floor does not help, because the layers apply after it.

### 3. Scott Ellis Special offer (t-scott-ellis-2011), day 33

Search guests 4, 06:58:29Z-06:58:40Z. Every card is hidden 0.9 x Special offer 20% = **0.720**. Cleaning is £165 (t-seg-fee-1312, day 12).

| Stay (lead) | Smoobu 24 Dec (23 Dec) | Room after | Gap vs Smoobu (23 Dec) |
|---|---|---|---|
| **29 Dec-3 Jan (5)** | **£2,821 (£3,043)** | **£2,031.12** | **-£789.88** (-£852.04) |
| 29 Dec-2 Jan (5) | £2,311 (£2,524) | £1,663.92 | -£647.08 |
| 30 Dec-3 Jan (6) | £2,213 (£2,374) | £1,593.36 | -£619.64 |
| 31 Dec-3 Jan (7) | £1,614 (£1,718) | £1,162.08 | -£451.92 |
| 1-3 Jan (8) | £1,035 (£1,044) | £745.20 | -£289.80 |

- **Versus yesterday the guest now pays £159.84 less for 29 Dec-3 Jan (£2,190.96 -> £2,031.12)** because of Reyhan's 21:03Z DSOs, with the offer still on. 30 Dec min 4 -> 3. Still **no Scott Ellis Airbnb booking for 25 days** (last created 29 Nov). The open run starts in 5 days.
- These DSOs go the opposite way from the open recommendation (revert NYE to +20% and 1-2 Jan to 0%). **To Corentin: confirm or revert.** Revert = 29-30 Dec back to +2% / +5%, 31 Dec back to +10% (or +20% per t-scott-ellis-2011), and 1-2 Jan back to -5% (or 0%). Separately, decide the offer: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer. Do not run a price cut and the offer together.
- Booking.com NYE test: NOT CHECKED (WAF 07:02:06Z). For a screenshot, Standard = ceil(Smoobu x 1.15) = 29 / 30 / 31 Dec / 1 Jan **£700 / £689 / £666 / £604** (yesterday £770 / £755 / £776 / £604).

### 4. P13 Monthly discount 25% on both listings (t-p13-monthly25-0512)

| Listing | 3-31 Jan Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|
| 3064856 (1571600691689064213) | £4,787 | -£1,196.75 (25.0%) | £3,590.25 (0.750) | **-£239.35** |
| 3090701 (1587576514709814818) | £4,842 | -£1,210.50 (25.0%) | £3,631.50 (0.750) | **-£242.10** |

- The Airbnb-funded "monthly stay savings" (-£115.95 / -£117.23) come on top, on the guest side only.
- P13 is one flat, so this is one exposure of about £240 per 28-night stay, and no such stay is on the books. There is no P13 entry in today's log pull (P13 was not in its filter).
- Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%. Who changed 3090701 is still not in the data.

### 5. Unsynced P04 copy 1455 (t-p04-doublebook), day 55: 2-3 Jan is NOT closed

- Smoobu (06:57:07Z) has P04 3562176 booked 24 Dec-3 Jan. 4 Jan onwards is open, min 3.
- **Stay-specific searches centred on 1455 (51.5334, 0.0723; Entire home; 2+ bedrooms) returned it for the booked nights, with the same result for 4 guests and for 2:**
  - **2-5 Jan: £599.41** incl. cleaning (identical to 22 Dec, so the price is not following Smoobu);
  - **2-4 Jan: £451.77** ("originally £510.50", Last-minute -£58.73);
  - **3-5 Jan: £419.64.**
  - It also showed on open dates: 4-7 Jan £561.16 and 12-15 Jan £545.10, against synced 1657 at £464.05 / £421.99 for the same stays. So Barking is listed twice on Airbnb at two prices.
  - 1-4 Jan was not returned (why: NOT CHECKED).
  - 1455 accepts 2-night stays, against the P04 policy minimum of 3.
- A search returns a listing only when the dates are free, so 2-3 Jan is open for sale on 1455. **Bookability up to the checkout step was not run.** The room pages (HTTP 200, 07:00:46Z / 07:00:49Z) still carry "Save £84 with a last-minute discount" for 2-5 Jan, but their booking widget renders on the client.
- Setting: Airbnb listing 1455876748739910219 > Calendar: block 2-4 Jan now (24 Dec-3 Jan is booked on 3562176). Then unlist 1455 or map it to 3562176 in Smoobu, so Barking has one calendar.

### 6. Other open cards

- **P05** (6 search guests): 29-30 Dec (min 1, gap-blocker) Smoobu £2,116 (was £2,181) -> room £1,618.74 (0.765, -£497.26); 4-7 Jan £1,156 -> £884.33 (-£271.67); 21-24 Jan £1,166 -> £996.07 (0.854); 23-26 Jan £1,032 -> £928.80 (0.900).
- **P20**: 3-6 Jan £657 -> £502.60; 3-7 Jan £857 -> £655.60 (0.765, -£201.40); 25-28 Jan £602 -> £541.80 (0.900). The 25-28 Jan card shows "originally £821" with no discount line again (source NOT CHECKED). 26-27 Dec is **still not offered** (Smoobu blocked, £595 min 1; a-reyhan-0912).
- **P04 1657**: 4-7 Jan £421 (was £443) -> £322.05 (0.765); 12-15 Jan £366 -> £279.99; 19-22 Jan £372 -> £284.58 (0.765); 20-23 Jan £377 -> £305.55 (0.811).
- **P12** (post-handback, numbers only): 24-27 Dec £741 (was £815) -> £629.85 (0.850 at lead 0); 10-13 Jan £555 -> £424.57 (0.765).
- **P06** (policy block, numbers only): 24-26 Dec £630 -> £535.50 (0.850; now offered at min 2); **4-7 Jan £776 -> £593.64 (0.765; newly open)**; 25-28 Jan £882 -> £793.80 (0.900).

### 7. Discount stacking seen (24 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, all nights within 28 days (lead 1-28) | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P04 1657, P05, P06, P12, P13 x2, P20) |
| Airbnb synced, stay straddling 28 days | hidden 0.9 + 15% on nights at lead 28 or less | **0.811** (P04 20-23 Jan), **0.854** (P05 21-24 Jan) |
| Airbnb synced, lead 29+ | hidden 0.9 (no line) | **0.900** (P05, P06, P13 x2, P20) |
| Airbnb synced, lead 0 | Last-minute 15% (visible line) | **0.850** (P06, P12) |
| Airbnb P13 28 n (lead 10) | **Monthly 25% on both** + Airbnb-funded savings | 0.750 host side |
| Airbnb Scott Ellis / EW, lead 3-10 | hidden 0.9 + Special offer 20% (+ Scott Ellis DSOs -5% / -8% inside Smoobu) | **0.720** |
| Airbnb EW, lead 0 | Special offer 20% | 0.800 |
| Airbnb paid, EW long stays | 20% + extra 15% (estimate) | **0.680** (carried) |
| Airbnb 1455 (unsynced) | own prices; Last-minute line on some stays | 0.98-1.10 x Smoobu incl. cleaning (not comparable) |
| Booking.com paid, P11 1-7 Feb (lead 39) | +15% markup, then stacked promotions (which ones: NOT CHECKED) | **0.844** (0.733 of Standard), carried |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 07:02:06Z) |

### 8. Parity table

Expected = Smoobu x (1 + channel markup) x (1 - channel discount) x the policy stay discount. Airbnb markup is 0%; Booking.com Standard = ceil(Smoobu x 1.15). Displayed = room after visible discounts, before taxes, excluding cleaning, host side. Source = the matching row in `data/snapshots/2026-12-24/channel_checks.csv` (URL + timestamp), unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Scott Ellis** | Airbnb | 29 Dec-3 Jan / 29 Dec-2 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan / 1-3 Jan (5-8) | 4 | £2,821 / £2,311 / £2,213 / £1,614 / £1,035 | same | £2,031.12 / £1,663.92 / £1,593.36 / £1,162.08 / £745.20 | -28.0% x5 | FLAG | se4_* 06:58:29Z-06:58:40Z |
| Scott Ellis | Booking.com | 29 Dec-2 Jan | 2 | £2,311 | Standard £2,659 | NOT CHECKED: AWS WAF challenge 07:02:06Z | - | - | Smoobu rates 06:57:07Z |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 (18 Dec ref.) | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations 06:57:07Z |
| **EW13** | Airbnb | 3-4 Jan (10), 1 n | 2 | £193 | £193 | **£138.96** (< £150 floor) | -28.0% | FLAG | ew2_01-03_01-04 06:58:57Z |
| EW13 | Airbnb | 24-27 Dec / 24-28 Dec (0) | 2 | £615 / £842 | same | £492.00 / £673.60 | -20.0% x2 | FLAG | ew2_12-24_12-27 06:58:43Z, ew2_12-24_12-28 06:58:49Z |
| EW13 | Airbnb | 24-26 Dec (0) / 28-29 Dec (4) | 2 | £404 (min 3) / £279 (min 2) | not for sale | not offered | - | OK (min stay) | ew2_12-24_12-26 06:58:46Z, ew2_12-28_12-29 06:58:54Z |
| EW13 | Airbnb | 27-29 Dec (3) | 2 | £506 | same | £364.32 | -28.0% | FLAG | ew2_12-27_12-29 06:58:52Z |
| EW19 | Airbnb | 30-31 Dec (6) | 2 | £316 | same | £227.52 | -28.0% | FLAG | ew2_12-30_12-31 06:59:00Z |
| **P05** | Airbnb | 29-30 Dec (5) / 4-7 Jan (11) / 21-24 Jan (28) / 23-26 Jan (30) | 6 | £2,116 / £1,156 / £1,166 / £1,032 | same | £1,618.74 / £884.33 / £996.07 / £928.80 | -23.5% / -23.5% / -14.6% / -10.0% | FLAG | p05_* 06:59:28Z-06:59:36Z |
| **P20** | Airbnb | 3-6 Jan / 3-7 Jan (10) / 25-28 Jan (32) | 2 | £657 / £857 / £602 | same | £502.60 / £655.60 / £541.80 | -23.5% x2 / -10.0% | FLAG | p20_* 06:59:12Z-06:59:17Z |
| P20 | Airbnb | 26-27 Dec | 2 | £595 (blocked) | not for sale | not offered | - | OK (blocked) | p20_12-26_12-27 06:59:09Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (10) | 4 | £4,787 | £3,829.60 | £3,590.25 host side | **-6.25% (-£239.35)** | FLAG | p13n_01-03_01-31 06:59:20Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (10) | 4 | £4,842 | £3,873.60 | £3,631.50 host side | **-6.25% (-£242.10)** | FLAG | p13n_01-03_01-31 06:59:20Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan (10) | 4 | £516 / £583 | same | £394.73 / £445.98 | -23.5% x2 | FLAG | p13n_01-03_01-06 06:59:23Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (32) | 4 | £539 / £518 | same | £485.10 / £466.20 | -10.0% x2 | FLAG | p13n_01-25_01-28 06:59:26Z |
| P04 1657 | Airbnb | 4-7 Jan (11) / 12-15 Jan (19) / 19-22 Jan (26) / 20-23 Jan (27) | 2 and 4 | £421 / £366 / £372 / £377 | same | £322.05 / £279.99 / £284.58 / £305.55 | -23.5% x3 / -19.0% | FLAG | p04x_*, p04t2_*, p04t4_* 06:59:39Z-07:00:18Z |
| **P04 unsynced 1455** | Airbnb | **2-5 / 2-4 / 3-5 Jan (9-10)** | 2 and 4 | **2-3 Jan booked** (£467 / £326 / £297) | not for sale | **£599.41 / £451.77 / £419.64 incl. cleaning: returned in date search** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 06:59:48Z-07:00:10Z; room pages 07:00:46Z / 07:00:49Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 12-15 Jan | 2 and 4 | £421 / £366 | not synced | £561.16 / £545.10 incl. cleaning | n/a (fee NOT CHECKED) | FLAG (duplicate listing) | p04t*_01-04_01-07, p04t*_01-12_01-15 |
| P12 | Airbnb | 24-27 Dec (0) / 10-13 Jan (17) | 2 | £741 / £555 | post-handback; policy same | £629.85 / £424.57 | -15.0% / -23.5% | FLAG (+ post-handback) | p12_* 06:59:03Z / 06:59:06Z |
| P06 | Airbnb | 24-26 Dec (0) / 4-7 Jan (11) / 25-28 Jan (32) | 2 | £630 / £776 / £882 | (policy block) | £535.50 / £593.64 / £793.80 | -15.0% / -23.5% / -10.0% | numbers only | p06w_* 07:00:24Z-07:00:30Z |
| P11 | Booking.com | 24-26 Dec | 2 | £205 / £215 | Standard £236 / £248 | NOT CHECKED: AWS WAF challenge 07:02:06Z | - | - | Smoobu rates 06:57:07Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:02:06Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403) / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. The largest are:
- Scott Ellis 29 Dec-3 Jan £789.88 (plus £222 from the 23 Dec DSOs);
- P05 29-30 Dec £497.26 and 4-7 Jan £271.67;
- P13 monthly about £240 vs policy (one flat);
- P20 3-7 Jan £201.40;
- P06 4-7 Jan £182.36 (numbers only);
- P12 24-27 Dec £111.15 (post-handback).

**Realised today: £0 (no booking).**

### 9. Net to owner per £100 Smoobu base (`channel_economics`) and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Booking.com paid, P11 1-7 Feb (carried) | £84.38 | £71.72 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.854 / 0.850 / 0.811 / 0.800 / 0.765 / 0.720 | £90.00 / £85.40 / £85.00 / £81.10 / £80.00 / £76.50 / £72.00 | £76.05 / £72.16 / £71.83 / £68.53 / £67.60 / £64.64 / £60.84 |
| Airbnb EW long stays paid (0.680) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` is identical to 23 Dec and `warnings` is empty. In the model, Booking.com nets more than Airbnb (£97.75 vs £84.50). The only observed Booking.com paid stay (P11, £71.72) nets more than an Airbnb booking inside 28 days (£64.64) but less than one at 29+ days (£76.05).
- **"Direct is the cheapest guest price" fails.** Every Airbnb card today (0.72-0.90 of Smoobu) is at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct prices: NOT CHECKED.

`rate_leak_next_30` comes from the pack. Expected = today's `booked_price`, which moves daily: **159 of 204 booked nights changed overnight**, e.g. P20 25 Dec 269 -> 259 and 29-30 Dec 381/379 -> 368/366, P05 28 Dec 647 -> 639, P06 1 Jan 443 -> 471. The top-level field is null, and the P13 line still leaves out 3090701.

| Flat | 23 Dec | 24 Dec | After 15/20% (23 -> 24 Dec) | Why it moved |
|---|---|---|---|---|
| P04 | -30.0% (9 n) | -29.9% (9 n) | -20.6% -> -20.5% | reference £186.00 -> £185.89 (28 Dec 186 -> 185) |
| P05 | -9.3% (17 n) | -10.4% (16 n) | +2.1% -> +0.5% | 23 Dec night left the window (booked ADR £440.58 -> £427.69); reference £485.71 -> £477.38 |
| P06 | -41.5% (7 n) | -41.5% (7 n) | -31.2% -> -31.2% | policy block, numbers only |
| P11 | -22.5% (7 n) | -22.5% (7 n) | -8.8% -> -8.8% | reference £301.71 -> £301.57; Booking.com promotions (policy) |
| P13 | -41.3% (3 n) | -41.9% (2 n) | -41.3% -> -41.9% | window roll |
| P20 | -30.8% (15 n) | -30.4% (14 n) | -18.6% -> -18.1% | window roll; reference £284.53 -> £282.00 (PriceLabs lowered booked nights) |

No line reflects a new booking. **P20's "improvement" (-30.8% -> -30.4%) is a window roll plus PriceLabs lowering already-booked nights, not a gain.** P05's after-discount line flipping toward zero is a window roll.

### 10. Fees and min stay

- **Cleaning** on today's cards reconciles with Smoobu: every ratio lands exactly on 0.720 / 0.765 / 0.800 / 0.811 / 0.850 / 0.854 / 0.900. P04 1657 £142 (3 n); P05 £195; P06 £129; P12 £150 (3 n); P13 / P20 / EW £150. **Scott Ellis is £165 (+£15 vs Smoobu / Booking.com £150, t-seg-fee-1312 day 12).** Fees for 1455 and all displayed Booking.com fees: NOT CHECKED.
- **Min stay as displayed matches Smoobu on every tested date:**
  - EW13 24 Dec min 3: 24-26 Dec not offered, 24-27 Dec offered.
  - EW13 28 Dec min 2: 28-29 not offered.
  - P06 24 Dec now min 2: 24-26 offered.
  - Scott Ellis 29 Dec min 4 (29 Dec-2 Jan offered), 30 Dec now min 3 (30 Dec-3 Jan offered), 31 Dec min 3 and 1 Jan min 2 (both offered).
  - P05 29 Dec min 1 offered.
  - P04 1657 min 3 offered.
- **The exception is 1455**: it sells 2-night stays (2-4 and 3-5 Jan) against the P04 policy minimum of 3.
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED.

### 11. Airbnb bookings made 10-23 Dec vs 26 Nov-9 Dec

Basis: Smoobu, channel Airbnb, by created date. Room = base price before cleaning and extra-guest fees. Confirmed only: no Airbnb cancellation was created in either window. Mapped flats come from `reservations.csv`; Scott Ellis and EW come from Smoobu reservations, with room = price - £150 cleaning - additional-guest fee. 1455 is excluded (its bookings are not in Smoobu: NOT CHECKED).

| Ref | Last 14 (10-23 Dec): bookings / nights / £ / £ per night | Prior 14 (26 Nov-9 Dec) |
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

- The windows moved one day. No Airbnb booking was created on 23 Dec, 25 Nov or 9 Dec, so every figure equals yesterday's. **Mapped count 3 vs 9, nights 18 vs 44, paid per night -38.7%.** EW per night is -19.5%. There has been **no Airbnb booking on any flat for 3 days and 17 hours** (last created 20 Dec 13:49 Smoobu clock).
- **Paid vs PriceLabs after stay discounts (Airbnb bookings made after 21 Oct):** nothing new. Carried: P04 21-24 Dec 0.765 (-£105.52), EW13 0.850 of expected (-£750.24), EW19 0.850 (-£1,183.20, estimate) and P20 8-16 Jan 0.854 (-£195.51). **11 of 12 are below policy.**

### 12. Booking.com

- No new booking. P11 1-7 Feb (0.844 x Smoobu, 0.733 x Standard, £71.72 net per £100) is carried under a-p11-bcom-stack. Promotions are policy, so I report their size only.
- t-bcom-markup-2511 is still 0 of 5 (WAF). For a screenshot, Standard = ceil(Smoobu x 1.15) on today's rates:
  - Scott Ellis 29 / 30 / 31 Dec / 1 Jan: **£700 / £689 / £666 / £604**;
  - P11 24 / 25 Dec: **£236 / £248** (yesterday £251 / £262).

### Issues ordered by £ impact

1. **High: Scott Ellis NYE, offer still on and DSOs cut further (t-scott-ellis-2011, day 33).**
   - 29 Dec-3 Jan card is £2,031.12 vs Smoobu £2,821 (-£789.88), and Smoobu itself fell £222 overnight after Reyhan's 23 Dec 21:03Z DSOs (29-30 Dec -5%, 31 Dec +10% -> no %, 1-2 Jan -8%).
   - There has been no Scott Ellis Airbnb booking for 25 days, with arrival 5 days away.
   - Setting: PriceLabs 3588993 DSOs 29 Dec-2 Jan go to Corentin as **confirm or revert**. Airbnb 1823298025501355473 > Pricing > Discounts > Special offer: keep or end it, but do not stack it with price cuts.
2. **Critical: hidden Airbnb layers, day 56 (a-airbnb-rules).**
   - The ledger is unchanged at £5,992.86 confirmed / £8,591.72 incl. estimates, with 11 of 12 post-21 Oct bookings below policy.
   - Re-tested today: 0.765 within 28 days, 0.900 at 29+ days, the per-night 15% confirmed (P04 20-23 Jan 0.811, P05 21-24 Jan 0.854), and new: 0.850 at lead 0.
   - Open cards: P05 29-30 Dec -£497.26, P05 4-7 Jan -£271.67, P20 3-7 Jan -£201.40.
   - Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules (remove the hidden -10% and the 15% within 28 days; keep the visible discounts).
3. **High: EW long stays at 0.68 (t-ew-longstay-1812).** -£750.24 exact / -£1,183.20 estimate, carried, and both arrivals are now fixed. EW13 3-4 Jan £138.96 is £11.04 under the floor. Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ nights. Open both Airbnb breakdowns.
4. **Critical: unsynced 1455 sells booked 2-3 Jan, day 55 (t-p04-doublebook).**
   - Returned in stay-specific searches at £599.41 (2-5 Jan), £451.77 (2-4 Jan) and £419.64 (3-5 Jan), while Smoobu has P04 booked through 3 Jan. That is a double-booking risk on a stay that is already paid.
   - It also duplicates Barking on open dates at about 20-30% above 1657.
   - Setting: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan today; then unlist it or map it to 3562176.
5. **High: P13 Monthly 25% on both listings (t-p13-monthly25-0512).** -£239.35 / -£242.10 per 3-31 Jan stay vs policy 20% (one flat). Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.
6. **Medium: EW13 Christmas: cut, not opened (a-reyhan-2112 / a-eaglewharf-0212).**
   - 23 Dec lapsed unsold.
   - 24-26 Dec was cut to -8% (21:04Z) but kept at min 3, so 2-night Christmas stays are still not offered.
   - The ask was min 3 -> 2 and no cut. The 24-27 Dec card is £492.00 (0.800).
   - Corentin: confirm or revert the -8%. Set 24-26 Dec min 2 and 28 Dec min 1 in PriceLabs 3593000.
7. **Medium (numbers only): P06 4-30 Jan reopened in Smoobu (block moved to 31 Jan, 23 Dec 16:33:57 Smoobu clock).** It is live on Airbnb (4-7 Jan £593.64). Corentin confirms the reopening under a-p06-reopen-0912 (policy intentional_blocks P06) or reverts it.
8. **Medium: `rate_leak_next_30` moves are not gains.** 159 of 204 booked nights changed `booked_price` overnight. P20 -30.8% -> -30.4% and P05 -9.3% -> -10.4% come from window roll and reference drift, with no booking.

```json
{"findings":[
{"ref":"3588993","severity":"high","finding":"Scott Ellis Airbnb Special offer 20% still on (day 33) and Reyhan's 23 Dec 21:03Z DSOs (29-30 Dec -5%, 31 Dec +10% -> no %, 1-2 Jan -8%) cut Smoobu 29 Dec-3 Jan £3,043 -> £2,821; Airbnb card £2,031.12 (0.720), -£789.88 vs Smoobu and £159.84 below yesterday's card; offer and DSO cuts now stacked; no Scott Ellis Airbnb booking for 25 days; Corentin to confirm or revert","source":"live airbnb.co.uk se4_* 2026-12-24T06:58:29Z-06:58:40Z; Smoobu rates 06:57:07Z; PriceLabs get_user_logs 23 Dec 10:40Z-21:03Z; data/snapshots/2026-12-24/channel_checks.csv"},
{"ref":"P04 P05 P06 P12 P13 P20","severity":"critical","finding":"Hidden Airbnb layers day 56: 0.765 on all-inside-28-day stays, 0.900 at lead 29+ (P05, P06, P13 x2, P20), per-night 15% confirmed (P04 1657 20-23 Jan 0.811; P05 21-24 Jan 0.854 with no line; P04 19-22 Jan now 0.765); NEW: lead 0 cards 0.850 with no hidden 0.9 (P06 24-26 Dec, P12 24-27 Dec); ledger unchanged £5,992.86 / £8,591.72; 11 of 12 post-21 Oct Airbnb bookings below policy","source":"live airbnb.co.uk p04x_*, p04t*_*, p05_*, p06w_*, p12_*, p13n_*, p20_* 2026-12-24T06:59:03Z-07:00:30Z; Smoobu rates 06:57:07Z; channel_checks.csv"},
{"ref":"P04","severity":"critical","finding":"Unsynced 1455 is on sale over booked 2-3 Jan: returned in stay-specific searches (2 and 4 guests) at 2-5 Jan £599.41, 2-4 Jan £451.77, 3-5 Jan £419.64 while Smoobu 3562176 is booked 24 Dec-3 Jan; also duplicates Barking on open dates (4-7 Jan £561.16 vs 1657 £464.05) and accepts 2-night stays; checkout step not run (widget client-side); day 55","source":"live airbnb.co.uk p04t4_*/p04t2_* 2026-12-24T06:59:48Z-07:00:18Z; airbnb.co.uk/rooms/1455876748739910219 07:00:46Z/07:00:49Z; Smoobu rates 06:57:07Z"},
{"ref":"EW13 EW19","severity":"high","finding":"EW long stays 0.68 unchanged (-£750.24 exact / -£1,183.20 estimate), both arrivals now within 11 days; short EW cards still 0.720 (lead 3-10) / 0.800 (lead 0) with no last-minute line; EW13 3-4 Jan card £138.96, £11.04 under the £150 floor","source":"live airbnb.co.uk ew2_* 2026-12-24T06:58:43Z-06:59:00Z; Smoobu reservations and rates 06:57:07Z"},
{"ref":"P13","severity":"high","finding":"Airbnb Monthly discount still 25% on both P13 listings: 3-31 Jan -£1,196.75 (3064856) / -£1,210.50 (3090701) = -£239.35 / -£242.10 vs policy 20% (one flat, about £240 per 28-night stay)","source":"live airbnb.co.uk p13n_01-03_01-31 2026-12-24T06:59:20Z; Smoobu rates 06:57:07Z"},
{"ref":"EW13","severity":"medium","finding":"EW13 23 Dec lapsed unsold; 24-26 Dec cut -5% (15:29Z) then -8% (21:04Z) with min 3 kept, so 2-night Christmas stays still not offered (24-26 Dec not returned; 24-27 Dec card £492.00, 0.800); ask was min 3 -> 2 with no cut; Corentin to confirm or revert","source":"PriceLabs get_user_logs 3593000 23 Dec; Smoobu rates and reservations 2026-12-24T06:57:07Z; live airbnb ew2_12-24_* 06:58:43Z-06:58:49Z"},
{"ref":"P06","severity":"medium","finding":"P06 Smoobu Blocked-channel record start moved 4 Jan -> 31 Jan (modified 23 Dec 16:33:57 Smoobu clock): 4-30 Jan open and live on Airbnb (4-7 Jan card £593.64, 0.765); 24 Dec min 3 -> 2 and 24-25 Dec -10% DSO; policy block, numbers only, confirm under a-p06-reopen-0912","source":"Smoobu reservations modifiedFrom 23 Dec 2026-12-24T06:57:07Z; Smoobu rates; live airbnb p06w_* 07:00:24Z-07:00:30Z; PriceLabs get_user_logs 3288517"},
{"ref":"Portfolio","severity":"medium","finding":"Airbnb bookings made 10-23 Dec vs 26 Nov-9 Dec: mapped 3 / 18 n / £2,256.38 (£125.35/n) vs 9 / 44 / £9,001.10 (£204.57/n), -38.7% per night; Scott Ellis 0 vs 1; EW 3 / 90 / £127.05 vs 4 / 26 / £157.78; no booking on any channel since 21 Dec 13:03","source":"Smoobu all reservations 2026-12-24T06:57:07Z; data/snapshots/2026-12-24/reservations.csv"},
{"ref":"P20 P05","severity":"medium","finding":"rate_leak_next_30 moves are not gains: P20 -30.8% -> -30.4% and P05 -9.3% -> -10.4% from window roll and PriceLabs lowering booked nights (159 of 204 booked nights changed booked_price overnight); no booking behind any line","source":"reports/2026-12-24/kpi_pack.json vs reports/2026-12-23/kpi_pack.json; data/snapshots/2026-12-23 and 2026-12-24 prices.csv"}
],
"gaps":["Booking.com live NOT CHECKED (AWS WAF 07:02:06Z): promotions behind P11 0.733, Scott Ellis NYE, Standard vs ceil x1.15, plan minimums, fees","Vrbo NOT CHECKED (proxy 403), Agoda not tried, Direct no URL; Vrbo +8% / Direct -10% unconfirmed defaults","1455: checkout step for 2-5 Jan not run (widget client-side); its fees, its own bookings and why 1-4 Jan is not returned NOT CHECKED","No open EW 28-night run to reproduce the 0.68; Airbnb breakdowns and Smoobu Airbnb pricing rules not readable through the API","Cause of the hidden 0.9 being absent at lead 0 NOT CHECKED","Who changed 3090701 Monthly to 25%; who created the P20 26 Dec block; who moved the P06 block to 31 Jan","PriceLabs booked_price moves daily (159 of 204 booked nights)","P20 25-28 Jan strikethrough 'originally £821' without a discount line: source NOT CHECKED"]}
```

Data gaps:
1. Booking.com live: NOT CHECKED (AWS WAF challenge 07:02:06Z; no retry, no other route). This covers which promotions produced the P11 1-7 Feb 0.733 of Standard, Scott Ellis NYE bookability (t-seg-bcom-1812), Standard vs Smoobu x1.15, plan minimums and fees.
2. Vrbo (proxy refused, 403), Agoda (not tried) and Direct (no URL): NOT CHECKED, so same-date ordering cannot be tested. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
3. 1455: it is returned as available for booked 2-3 Jan, but the checkout step was not run (the booking widget loads on the client). Its cleaning fee, its own bookings (not in Smoobu) and why 1-4 Jan is not returned: NOT CHECKED.
4. No open EW 28-night run, so the 0.68 layer cannot be reproduced live. The Airbnb breakdowns and the Smoobu channel pricing rules cannot be read through the API.
5. Why lead-0 cards carry no hidden 0.9: NOT CHECKED (needs the Smoobu Airbnb rules screen).
6. Who changed the 3090701 Monthly discount to 25%, who created the P20 26-27 Dec block, and who moved the P06 block to 31 Jan (the Smoobu change log is not in the API): not in the data.
7. PriceLabs `booked_price` is not a booking-time price (159 of 204 booked nights changed overnight). The pack's P13 rate-leak line leaves out 3090701, and the top-level `rate_leak_next_30` is null.
8. P20 25-28 Jan card shows "originally £821" with no discount line: the source of the strikethrough is NOT CHECKED.
