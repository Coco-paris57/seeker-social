## Channel parity

Run date D = 2026-12-12 (Saturday, GMT). I read `data/policy.json` first; it has not changed since 18 Nov. I do not re-raise what it settles:
- the 15% weekly / 20% monthly stay discounts;
- Booking.com promotion stacking (reported by size only) and the Visibility Booster (Camden / Shepherd's Bush);
- the +15% Booking.com markup and the derived rate plans;
- P13 = one flat; the P02/P03/P06/P07 blocks; the P14 setup.

P12's handback is still **not settled** (day 9). Policy says the last night is 13 Dec, and the Smoobu block still starts 14 Dec, but 15-27 Dec is open. P06 is a policy block, but its Smoobu block still starts 4 Jan, so 13-16 Dec and 24-26 Dec are on sale. For both flats I report numbers only.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 12 Dec-28 Feb, fetched **2026-12-12T07:05:51Z** (`ch12/smoobu_rates12.json`). Compared with 11 Dec 07:05:05Z.
- **Smoobu GET `/api/reservations`** (I kept amounts, dates and types only; no guest fields):
  - `modifiedFrom` 11 Dec with cancellations, plus `/price-elements` (`ch12/smoobu_mod12.json`): **3 blocks + 2 stays**.
  - `created_from` 14 Nov for 3588993 / 3593000 / 3593001 (`ch12/smoobu_cr12.json`).
- `reservations.csv` 12 Dec vs 11 Dec: the only difference is the P12 record that aged out. The latest mapped `booked_on` is still 8 Dec.
- **PriceLabs** (one call at a time): `get_user_logs` (listing, 11-12 Dec) returned **5 entries, all Reyhan's, 11 Dec 22:43:28Z-22:45:13Z** (§9). There is **no entry for the 11 Dec 07:50Z refresh**. I also used the raw price files for 11 and 12 Dec.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl). Pages read **07:07:12Z-07:12:44Z**: 53 searches (40 tight, 13 wide), one record per search in `ch12/air/*.json` (URL, dates, search guests, timestamp).
  - "Room" = the first price line minus cleaning, before taxes. Cleaning: P04 £142, P05 £195, P06 £129, P12 2-night £125, all others £150.
- **`channel_checks.csv`**: the 12 Dec file did not exist. I copied it forward from 11 Dec and **appended 49 rows** under `flock .channel_checks.csv.lock`.
- **Booking.com live: NOT CHECKED.** One plain search (Marylebone, 14-16 Dec, search guests 2) at **07:07:24Z** returned HTTP 202 with an AWS WAF challenge (`ch12/bk/search.html`, 8,864 bytes). I did not try to get around it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403 on vrbo.com/12037367 at 07:07:24Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are in policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts in `ch12s/`; card summary in `ch12s/summ.txt`.)

### 1. Hidden Airbnb layers (a-airbnb-rules), day 44: there is a new Airbnb booking

**New: Eagle Wharf 13 (3593000, not in id_map), Airbnb, 17-20 Dec, 3 nights.**
- Created **12 Dec 02:44** and last modified 04:22:37 (Smoobu clock = GMT).
- Base **£478.08** (£159.36/n) + cleaning £150 = £628.08. Commission £97.35 (15.5%).
- The Smoobu price at booking time was 204 + 228 + 232 = **£664**. EW13's last push was 11 Dec 07:50Z, so no push happened between then and the booking.
- **Paid = 0.72 x £664 = £478.08 to the penny.** That is the hidden 0.9 x the 20% Special offer, with no other layer.
- Hidden 0.9's share (same method as before: Smoobu x 0.8 - paid): £531.20 - £478.08 = **£53.12, confirmed**. The Special offer's share is £132.80.
- This is the first Airbnb booking anywhere since 8 Dec (mapped flats) / 6 Dec (Eagle Wharf). No other Airbnb booking was made, changed in amount or cancelled. The Scott Ellis 26-29 Dec record was re-saved 11 Dec 21:21:48 with no amount change.

**Total: £5,003.56 confirmed / £6,271.35 including estimates** (was £4,950.44 / £6,218.23; +£53.12 EW13 17-20 Dec).

**Cut-off: still lead 57 yes / 58 no** (P12, search guests 2, 07:08:36Z-07:08:47Z):

| Check-in (lead) | Room / Smoobu, before visible lines | Visible line |
|---|---|---|
| 6 Feb (56) | 0.900 (£577.80 / £642) | none |
| **7 Feb (57)** | **0.900** (£572.40 / £636) | none |
| **8 Feb (58)** | **1.000** (£648.00 / £648) | Early booking -£33.75 (5.2%), giving 0.948 |
| 9 Feb (59) | 1.000 (£662.00 / £662) | Early booking -£67.65 (10.2%), giving 0.898 |

**Other layer observations**
- **Lead 28 confirmed again:** P12 9-12 Jan 0.853 and P20 9-12 Jan 0.854, each with a visible Last-minute 5% line (-£28.89 / -£27.00).
- **New: no hidden 0.9 at lead 0.**
  - P06 12-16 Dec (check-in today) shows room £1,207.00 = **1.000 x Smoobu**, then Last-minute -£181.05 (15%), giving **0.850**.
  - Yesterday the same stay at lead 1 was 0.9 before Last-minute.
  - So the hidden rule skips same-day check-ins. The mechanism is NOT CHECKED.

### 2. Scott Ellis (3588993)

**a) Special offer 20% (day 21): the NYE rise reaches the cards, and the 0.72 stack takes it back**

Every card is 0.9 x 0.8 = **0.7200** (listing 1823298025501355473; search guests 4; 07:09:06Z-07:09:21Z).

| Stay | Smoobu 12 Dec (11 Dec) | Card room | Special offer | Room after | Gap vs Smoobu |
|---|---|---|---|---|---|
| 13-16 Dec / 14-17 Dec | blocked | not offered (tight + wide 07:12:17Z, 242 cards) | - | - | OK (block reaches Airbnb) |
| 17-20 Dec | £1,366 (£1,168) | £1,229.40 | -£245.88 | **£983.52** | -£382.48 |
| **29 Dec-2 Jan** | **£3,352** (£2,983) | £3,016.80 | -£603.36 | **£2,413.44** (was £2,147.76) | **-£938.56** |
| **29 Dec-3 Jan** (5 n) | **£3,892** (£3,523) | £3,502.80 | -£700.56 | **£2,802.24** (was £2,536.56) | **-£1,089.76** |
| **30 Dec-3 Jan** | **£2,998** (£2,743) | £2,698.20 | -£539.64 | **£2,158.56** (was £1,974.96) | **-£839.44** |
| **1-3 Jan (new: min 2)** | £1,201 | £1,080.90 | -£216.18 | **£864.72** | -£336.28 |
| 31 Dec-3 Jan | £2,135 | - | - | not offered (31 Dec min 4: correct) | OK |
| 24-27 Jan | £966 | - | - | not offered (24 Jan min 4: correct) | OK |

**Who moved NYE:** Reyhan, 11 Dec 22:43Z, set DSOs of **+20% on 29-30 Dec and +30% on 31 Dec (min 4), and min 2 on 1-2 Jan** (§9).
- The card follows Smoobu in full (29 Dec-2 Jan guest room +12.4% on yesterday).
- **But the 0.72 stack hands most of the premium back.**
  - 29-30 Dec: 1.20 x 0.72 = 0.864 of the pre-DSO price.
  - 31 Dec: 1.30 x 0.72 = 0.936 of the pre-DSO price.
  - So even after Reyhan's premiums, the NYE guest pays **6-14% below PriceLabs's own pre-DSO price** (estimate; it assumes the DSO multiplies the engine price).
  - 29 Dec-2 Jan's room after both discounts (£2,413.44) is still **19.1% below yesterday's undiscounted Smoobu** (£2,983).
- **Setting:** Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion. Corentin: end it, or keep it (day 21).

**b) The new 13-16 Dec block**
- Smoobu: the block **23 Nov-17 Dec** (checkout 17 Dec, so it covers the nights to 16 Dec) was re-saved **11 Dec 20:24:06** (Smoobu clock). Before that it ended 13 Dec.
- **Airbnb no longer shows 13-16 Dec** (tight, and wide with 242 cards) or 14-17 Dec. The block has reached Airbnb.
- Who set it and why: NOT CHECKED. The Smoobu API does not name a user, and PriceLabs logs have no entry for it.
- It was saved in the same minute as the **EW19 13 Dec block (20:23:29)** and a **new EW13 15 Dec block (20:23:40; not in the brief)**. EW13 16 Dec is now a 1-night orphan between that block and the new 17-20 Dec booking (min 3); this belongs to the occupancy section.

**c) t-seg-bcom-1112 (Booking.com, 3-24 Jan, 21 n): promotions still NOT CHECKED**
- Booking.com: WAF at 07:07:24Z. The extranet needs a login. The Smoobu record (`/price-elements`) holds only Base £3,828.68, Commission £596.80, Cleaning £150 and VAT £638.11, with no promotion names. **Nothing more is readable without bypassing the WAF.**
- Unchanged: £3,978.68 total (room £3,828.68 incl. VAT, £150 cleaning), **£182.32/n**.
  - That is 0.674 of the £5,679 in force at booking.
  - It is -£1,730.32 (-31.1%) vs the expected Weekly plan (£5,559.00).
  - Commission is 15.0%.
- **Roll-forward:** PriceLabs `booked_price` for 3-23 Jan is now **£7,084** (the 11 Dec snapshot had £5,383). Measured against today's booked_price, the stay would look like 0.540 instead of 0.674. That is why I measure it against the price in force at booking.
- Ask Corentin: Booking.com extranet (Scott Ellis) > Promotions. Which deals stacked on the Weekly plan?

### 3. P06 Marylebone open nights (policy block, numbers only)

**Smoobu 3288517 today**
- 12 Dec £354 (min 4); 13 Dec **£299** (min 4); 14-16 Dec **£277 / £277 / £294** (min 2).
- 24 Dec £357 (min 3); 25 Dec £381; 26 Dec **£386** (was 508; min 2).

**Which price does the Airbnb card follow? Smoobu.**
- PriceLabs `price` (refreshed 11 Dec 07:50:28Z) is 311 / 289 / 296 on 13-15 Dec. Its `user_price` / `booked_price` field still shows yesterday's 335 / 310 / 322.
- **Smoobu has 299 / 277 / 277, and the card prices from those to the penny:**
  - 13-17 Dec: room £1,032.30 = **0.9 x £1,147 Smoobu** (PriceLabs sum £1,190 would give 0.8675);
  - 14-16 Dec: £423.80 = **0.765 x £554 Smoobu**, the same in tight and wide (07:07:37Z / 07:11:06Z);
  - 14-17 Dec: £763.20 = 0.9 x £848.
- So the guest sees the lower Smoobu price: **£12 / £12 / £19 a night (£43 on 13-15 Dec) below PriceLabs**, before Airbnb's layers. Why Smoobu differs from the PriceLabs file (a later push, or a Smoobu-side value) is for the PriceLabs section.

**Airbnb (listing 1671691529957957272; search guests 2):**

| Stay | Smoobu | Card line (incl. £129) | Visible discount | Room after | x Smoobu | Gap £ |
|---|---|---|---|---|---|---|
| 12-16 Dec (lead 0) | £1,207 | £1,336.00 | Last-minute -£181.05 | £1,025.95 | **0.850** (no hidden 0.9) | -£181.05 |
| 13-17 Dec (4 n, new) | £1,147 | £1,161.30 | Last-minute -£154.86 | £877.44 | 0.765 | -£269.56 |
| 14-16 Dec | £554 | £552.80 | none (folded) | £423.80 | 0.765 | -£130.20 |
| 14-17 Dec | £848 | £892.20 | Last-minute -£114.49 | £648.71 | 0.765 | -£199.29 |
| **24-27 Dec** | **£1,124** | £988.85 tight (folded) / £1,140.60 wide | Last-minute -£151.75 (wide) | **£859.85** | 0.765 | -£264.15 |
| 25-27 Dec | £767 | £819.30 | Last-minute -£103.55 | £586.75 | 0.765 | -£180.25 |
| 13-16 Dec / 24-26 Dec | min 4 / min 3 | not offered | - | - | - | OK (correct) |

- **24-27 Dec is back on Airbnb** (tight 07:07:56Z and wide 07:10:37Z, 216 cards). Yesterday it was missing from both. Why it was hidden on 11 Dec is NOT CHECKED (a pending request that expired is possible).
- At 0.765, 25 Dec sells at about **£291.47** (Smoobu £381), and 26 Dec at about £295.29.
- Booking.com (are these nights on sale, and at what price): NOT CHECKED (WAF).
- **Policy:** P06 is an intentional block. Corentin: **confirm or revert** the reopening (a-p06-reopen-0912, day 4).

### 4. P12 Mile End: Airbnb still sells from 15 Dec (day 9)

- **Smoobu:** the block still runs from 14 Dec (14 Dec is the booked Booking.com night), but **15-27 Dec is open**. 25 Dec is **£268** (was £280).
- **Airbnb: yes, every stay tested from 15 Dec is offered** (listing 1414703602412646285; search guests 2; 07:08:25Z-07:08:34Z). The wide control (15-18 Dec, 12 pages, 196 cards, 07:11:35Z) shows the same card.

| Stay (lead) | Smoobu | Card line (incl. cleaning) | Visible discount | Room after | x Smoobu |
|---|---|---|---|---|---|
| 15-18 Dec (3) | £678 | £760.20 | Last-minute -£91.54 | £518.66 (was £550.79) | 0.765 |
| 20-23 Dec | £727 | £706.14 | none (folded) | £556.14 | 0.765 |
| 23-26 Dec | £767 | £736.75 | none (folded) | £586.75 | 0.765 |
| **24-27 Dec (incl. 25 Dec £268)** | £792 | £862.80 | Last-minute -£106.92 | **£605.88** (was £647.18) | 0.765 (25 Dec about £205.02) |
| 26-28 Dec (2 n) | £581 | £647.90 (£125 cleaning) | Last-minute -£78.44 | £444.46 | 0.765 |
| 9-12 Jan (28) | £619 | £707.10 | Last-minute -£28.89 | £528.21 | 0.853 |

- **Handback-aware:** Airbnb is selling nights we do not manage. Settings:
  - Smoobu > Calendar > 2699998: re-create the block from 15 Dec, except the booked 28 Dec-5 Jan.
  - Airbnb 1414703602412646285 > Calendar: close from 15 Dec.
- **Continuing:** update `policy.handbacks.P12`.

### 5. t-p04-doublebook, day 43: yes, 1455 still sells booked nights

Wide searches, search guests 2, 07:09:52Z-07:10:29Z:

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **12-15 Dec (12 Dec booked)** | **12 Dec booked**, 13-14 open | **£636.65** (£728.00 - Last-minute £91.35) | not offered |
| **16-19 Dec** | **booked** | **£594.06** | not offered |
| **2-5 Jan** | **booked** | **£599.41** | not offered |
| **2-4 Jan** | **booked** | **£451.77** | not offered |
| 13-16 Dec | open £473 (min 2) | £574.17 | £361.83 (0.765, folded) |
| 20-23 Dec | open £510 | not offered | £390.14 (0.9 + Last-minute -£68.86) |
| 4-7 Jan | open £482 | £561.16 | £368.72 (0.9 + Last-minute -£65.08) |

- The 1455 prices on 16-19 Dec, 2-5 Jan, 2-4 Jan, 13-16 Dec and 4-7 Jan are identical to yesterday. The listing is static, not synced.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 12 Dec, 16-19 Dec and 2-4 Jan now. Then block everything, or unlist the listing and map it to 3562176.

### 6. Booking.com since 24 Oct, and the +15% check

Basis: mapped flats; the P04 20-23 Nov triplicate is counted once; room incl. VAT; from `reservations.csv` (`ch12s/bk24.py`, which reproduces 11 Dec).

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **12 Dec, continuing** | **34, £26,919.51** | **18, £14,913.91** | **16, £12,005.60 (44.6% of £)** |
| **12 Dec, handback-aware** | **33, £25,066.44** | **17, £13,060.84** | **16, £12,005.60 (47.9% of £)** |
| Memo: + Scott Ellis (unmapped) | +1 new (3-24 Jan, £3,828.68), +1 earlier cancelled (30 Dec-4 Jan, £2,238.40) | - | - |

- These figures are unchanged. No mapped Booking.com booking was made, changed or cancelled (latest Booking.com `booked_on` 8 Dec).
- **t-bcom-markup-2511: still 0 of 5** (WAF 07:07:24Z). For a screenshot, Standard should be ceil(Smoobu x 1.15):
  - P06 13 Dec **£344**, P06 25 Dec **£439**;
  - P12 25 Dec £309;
  - Scott Ellis 30 Dec £993, Scott Ellis 1 Jan £761;
  - P20 26 Dec £596.

### 7. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

**Basis**
- Smoobu `reservations.csv`, channel Airbnb, by `booked_on`, mapped refs. Last 14 = **28 Nov-11 Dec**; prior 14 = **14-27 Nov**. Paid = room before cleaning and commission (`ch12s/air14.py`).
- Scott Ellis and Eagle Wharf come from Smoobu API reads (`created_from` 14 Nov).
- The unsynced P04 1455 listing is not in Smoobu: NOT CHECKED.

| Ref | Last 14: bookings / nights / £ / £ per night | Prior 14: bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | 2 / 7 / £782.59 / **£111.80** | 4 / 17 / £2,199.15 / £129.36 (+1 cancelled, 3 n, £338.12) |
| P05 | 2 / 14 / £3,404.88 / £243.21 | 0 (+1 cancelled, 4 n, £1,219.98) |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.62 | 3 / 10 / £2,230.46 / £223.05 |
| P13 | 0 | 1 / 3 / £468.94 / £156.31 |
| P20 | 1 / 7 / £975.36 / **£139.34** | 3 / 11 / £2,944.33 / £267.67 (+1 cancelled, 1 n, £343.33) |
| **Portfolio (mapped)** | **6 / 36 / £7,247.83 / £201.33** | **11 / 41 / £7,842.88 / £191.29** (+3 cancelled, 8 n, £1,901.43) |
| **Scott Ellis 3588993 (SEG)** | 1 / 3 / £1,180.80 / £393.60 | 1 / 5 / £1,481.76 / £296.35 |
| **Eagle Wharf 13+19 (EW)** | 4 / 26 / £4,102.20 / £157.78 | 0 |
| Memo, made 12 Dec (outside the window) | EW13 17-20 Dec: 1 / 3 / £478.08 / £159.36 (0.72 x Smoobu) | - |

- The window rolled one day. Two 27 Nov bookings moved into the prior window:
  - P04: 3 n, £378.67;
  - P06: 4 n, £948.60.
- No mapped Airbnb booking was made from 9 to 11 Dec; the latest mapped `booked_on` is 8 Dec.
- Mapped portfolio: bookings 11 -> 6 (-45%), nights -12%, £ -7.6%, £/night +5.2%.
  - **P20 £/night -48%** (£267.67 -> £139.34).
  - **P04 -14%** (£129.36 -> £111.80).
- **SEG (Scott Ellis):** Airbnb £/night +33% on one booking each side. Its only booking since 29 Nov is the Booking.com 3-24 Jan stay.
- **EW:** 4 bookings in the last 14 days against none before (the listings are new), all at 0.72 or 0.765. Today's EW13 booking is the fifth, again at 0.72.

### 8. EW19 NYE and 13 Dec block; P20 26 Dec and capacity; P13 Monthly

**EW19 NYE** (listing 1831296715867275872; search guests 2; 07:09:03Z-07:09:05Z)
- List prices are now **350 / 379** on 30 / 31 Dec. This is Reyhan's 11 Dec 22:45Z DSOs, +20% and +30% (min 4).
- **30 Dec-3 Jan:** Smoobu **£1,210** (was £1,125). Room after the Special offer is **£871.20** (0.72), a gap of **-£338.80**.
- 31 Dec-4 Jan: £1,027 -> £739.44 (-£287.56).
- As for Scott Ellis, 1.2 x 0.72 = 0.864 and 1.3 x 0.72 = 0.936 of the pre-DSO price (estimate).
- EW13 is booked and not offered on both stays (correct).

**EW19 13 Dec block: it has reached Airbnb.**
- 13-16 Dec is not offered on either twin (tight 07:08:51Z; wide 07:12:44Z, 214 cards).
- 14-17 Dec is offered on EW19 at £447.84 (0.72 of £622).
- EW13 is closed on 13-15 Dec (booked to 15 Dec; the new 15 Dec block) and on 17-19 Dec (the new booking).
- EW19 is also offered on 17-20 Dec at £509.04 (Smoobu £707) and 18-21 Dec at £507.60 (£705), both 0.72.
- Setting: Airbnb listings 1831296715867275872 / 1830618525454456201 > Discounts > New listing promotion.

**P20 26 Dec single night (Smoobu £518, min 1; was £556)**
- Airbnb offers it at **£396.27** room. The card line is £546.27 incl. £150 cleaning; Last-minute is folded in, so 0.765. Search guests 2, 07:09:30Z.
- Booking.com Standard should be £596: NOT CHECKED.

**P20 capacity, day 24: not changed.**
- 26-27 Dec at 6 search guests is still offered (07:09:32Z): line £656.20 = £466.20 + **£40 extra guest** + £150 cleaning; £586.27 after Last-minute.
- Policy says max guests 4. Setting: Airbnb listing 1791529331262420081 > Guests 4 (Corentin: confirm or revert).

**P13 3064856 Monthly 25% vs policy 20%** (3-31 Jan, 28 n, search guests 4; tight 07:09:43Z and wide 07:11:57Z)
- **3064856:** Smoobu £4,829 (was £4,871).
  - Expected (-20%): £3,863.20.
  - Host side: Monthly line -£1,207.25 (**25.0%**), giving £3,621.75. That is **-£241.45 (-6.25%)**.
  - The guest pays £3,504.83 after Airbnb's own monthly savings line (-£116.92).
- **3090701:** £4,964 -> £3,971.20 host side (-20%, OK).
- Both 28-night cards price at 1.000 x Smoobu before the Monthly line (no hidden 0.9).
- Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- P13 3-10 Jan (7 n): both listings 0.765 (hidden 0.9 + Weekly 15%), which is -10.0% vs policy on each:
  - £819.30 vs £910.35;
  - £1,003.66 vs £1,115.20.

### 9. New PriceLabs edits since yesterday's run: confirm or revert

`get_user_logs` 11-12 Dec: **5 entries, all Reyhan's, 11 Dec 22:43:28Z-22:45:13Z** (these are the 22:45Z SEG/EW19 pushes):
- **Scott Ellis 3588993:** 29-30 Dec **+20%** min 4; 31 Dec **+30%** min 4; 1-2 Jan **min 2** (fixed, no price).
- **EW19 3593001:** 29-30 Dec **+20%** min 4; 31 Dec **+30%** min 4.

These raise price, which goes with Corentin's direction, but they are DSOs. Corentin: **confirm or revert** (PriceLabs > listing > Date Specific Overrides). On Airbnb, the 0.72 stack absorbs most of the premium (§2a).

Two things have no log entry:
- the **11 Dec 07:50Z refresh/push** of P12, P13 x2, P05, P06 and EW13;
- the **Smoobu blocks** saved 11 Dec 20:23-20:24 (Smoobu side).

Who did either: NOT CHECKED.

### 10. Discount stacking seen (12 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 1-27 days | hidden 0.9 + Last-minute 15% (shown or folded) | **0.765** (P04 1657, P06, P12, P20) |
| Airbnb, check-in today (lead 0) | Last-minute 15% only | **0.850** (P06 12-16 Dec, new) |
| Airbnb, lead 28 | hidden 0.9 + Last-minute 5% (visible) | 0.853-0.854 (P12, P20) |
| Airbnb, lead 29-57 | hidden 0.9 | **0.900** (P05, P12) |
| Airbnb, lead 58+ | no hidden 0.9; Early booking 5% / 10% | 0.948 / 0.898 (P12) |
| Airbnb P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 (both listings) |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings | 0.750 / 0.800 host side |
| Airbnb Scott Ellis, Eagle Wharf 13/19 | hidden 0.9 + Special offer 20% | **0.720** (cards, and the paid EW13 17-20 Dec booking) |
| Airbnb paid (P05 x3, P20, P06) | hidden 0.9 + Weekly 15% + off-card 0.85 | 0.650 (carried) |
| Booking.com paid, Scott Ellis 3-24 Jan | Standard (+15%) x Weekly 15% x promotions of about 31% (estimate) | 0.585 of Standard / 0.674 of Smoobu (carried) |
| Booking.com paid, P06 17-24 Dec | Weekly plan 15% + stacked promotions 25% | 0.638 of Standard / 0.734 of Smoobu (carried) |
| Booking.com, all flats (displayed) | Mobile / Genius / Last Minute / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 11. Parity table

How to read the columns:
- **Expected** = Smoobu x policy (Airbnb 0%; weekly 15% at 7+ nights; monthly 20% at 28+ nights).
- **Displayed** = room after visible discounts, before taxes, excluding cleaning unless stated.
- **Search guests** is a search parameter.
- Each Airbnb row's source is `ch12/air/<tag>.json` and the matching 12 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **EW13 3593000** | Airbnb (**paid, new**) | 17-20 Dec | - | £664 | £664 | £478.08 | **-28.0%** | FLAG (hidden 0.9 £53.12 + Special offer) | Smoobu mod 12 Dec (created 02:44) |
| **Scott Ellis** | Airbnb | 17-20 Dec / **29 Dec-2 Jan** / **29 Dec-3 Jan** / **30 Dec-3 Jan** / 1-3 Jan | 4 | £1,366 / £3,352 / £3,892 / £2,998 / £1,201 | same | £983.52 / **£2,413.44** / **£2,802.24** / **£2,158.56** / £864.72 | -28.0% each | FLAG | se_t1720dec 07:09:10Z ... se_t0103jan 07:09:19Z |
| Scott Ellis | Airbnb | 13-16 / 14-17 Dec; 31 Dec-3 Jan; 24-27 Jan | 4 | blocked / min 4 / min 4 | not for sale | not offered | n/a | OK | se_t1316dec, sew_1316dec 07:12:17Z, se_t3103jan, se_t2427jan |
| Scott Ellis | Booking.com (paid) | 3-24 Jan, 21 n | - | £5,679 (10 Dec) | £5,559.00 (Weekly plan) | £3,828.68 incl. VAT | -31.1% | FLAG (stacked promotions, size only) | Smoobu records (carried) |
| P06 | Airbnb | 12-16 (0) / 13-17 / 14-16 / 14-17 / **24-27** / 25-27 Dec | 2 | £1,207 / £1,147 / £554 / £848 / £1,124 / £767 | same | £1,025.95 / £877.44 / £423.80 / £648.71 / **£859.85** / £586.75 | -15.0% / -23.5% x5 | FLAG (policy block, numbers only) | p06t_* 07:07:12Z-07:08:15Z, p06w_2427dec 07:10:37Z, p06w_1416dec 07:11:06Z |
| P06 | Airbnb | 13-16 / 24-26 Dec | 2 | min 4 / min 3 | not for sale | not offered | n/a | OK | p06t_1316dec, p06t_2426dec |
| P06 | Booking.com | 13 Dec / 25 Dec | - | £299 / £381 | £344 / £439 Standard | NOT CHECKED: AWS WAF 07:07:24Z | - | - | ch12/bk/search.html |
| P12 | Airbnb | 15-18 / 20-23 / 23-26 / **24-27** / 26-28 Dec | 2 | £678 / £727 / £767 / £792 / £581 | same (post-handback) | £518.66 / £556.14 / £586.75 / **£605.88** / £444.46 | -23.5% each | FLAG (+ post-handback) | p12t_1518dec 07:08:25Z ... p12t_2628dec 07:08:32Z; p12w_1518dec 07:11:35Z |
| P12 | Airbnb | 9-12 Jan (28) | 2 | £619 | same | £528.21 | -14.7% | FLAG | p12t_0912jan 07:08:34Z |
| P12 | Airbnb | 6-9 / 7-10 Feb (56/57) | 2 | £642 / £636 | same | £577.80 / £572.40 | -10.0% each | FLAG | p12t_0609feb, p12t_0710feb |
| P12 | Airbnb | 8-11 / 9-12 Feb (58/59) | 2 | £648 / £662 | same | £614.25 / £594.35 | -5.2% / -10.2% (Early booking, visible) | OK (visible) | p12t_0811feb, p12t_0912feb 07:08:47Z |
| **EW19** | Airbnb | **30 Dec-3 Jan** / 31 Dec-4 Jan | 2 | £1,210 / £1,027 | same | **£871.20** / £739.44 | -28.0% each | FLAG | ews_3003jan 07:09:03Z, ews_3104jan |
| EW19 | Airbnb | 14-17 / 17-20 / 18-21 Dec | 2 | £622 / £707 / £705 | same | £447.84 / £509.04 / £507.60 | -28.0% each | FLAG | ews_1417dec, ews_1720dec, ews_1821dec |
| EW13 / EW19 | Airbnb | 13-16 Dec | 2 | blocked/booked on both | not for sale | not offered (tight + wide) | n/a | OK | ews_1316dec, ewsw_1316dec 07:12:44Z |
| EW13 | Airbnb | 14-17 / 17-20 / 18-21 Dec; NYE | 2 | blocked or booked | not for sale | not offered | n/a | OK | ews_* |
| P20 | Airbnb | 14-18 Dec / **26-27 Dec** / 9-12 Jan (28) | 2 | £1,104 / £518 / £582 | same | £844.55 / **£396.27** / £496.80 | -23.5% / -23.5% / -14.6% | FLAG | p20t_1418dec 07:09:24Z, p20t_2627dec 07:09:30Z, p20t_0912jan |
| P20 | Airbnb | 26-27 Dec | **6** | £518 | not for sale (max 4) | £436.27 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:09:32Z |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n | 4 | £1,071 / £1,312 | £910.35 / £1,115.20 | £819.30 / £1,003.66 | -10.0% each | FLAG | p13t_0310jan 07:09:47Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,829 | £3,863.20 | £3,621.75 host side (£3,504.83 after the Airbnb line) | **-6.25% (-£241.45)** | **FLAG** | p13t_0331jan 07:09:43Z, p13w_0331jan 07:11:57Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,964 | £3,971.20 | £3,971.20 host side (£3,843.44 after the Airbnb line) | 0.0% | OK | same |
| P05 | Airbnb | 21-24 Jan (40) | 6 | £1,287 | same | £1,158.30 | -10.0% | FLAG | p05t_2124jan 07:09:50Z |
| P04 1657 | Airbnb | 13-16 / 20-23 Dec; 4-7 Jan | 2 | £473 / £510 / £482 | same | £361.83 / £390.14 / £368.72 | -23.5% each | FLAG | p04_1316dec 07:10:16Z, p04_2023dec, p04_0407jan |
| **P04 unsynced 1455** | Airbnb | **12-15 / 16-19 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£636.65 / £594.06 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1215dec 07:09:52Z ... p04_0204jan 07:10:10Z |
| P04 1455 | Airbnb | 13-16 Dec; 4-7 Jan | 2 | open £473 / £482 | n/a (unsynced) | £574.17 / £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04_1316dec, p04_0407jan |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:07:24Z | - | - | ch12/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. The largest against Smoobu are:
- Scott Ellis 29 Dec-3 Jan **£1,089.76**, 29 Dec-2 Jan **£938.56** and 30 Dec-3 Jan £839.44 (up £71-£103 on yesterday, because of Reyhan's NYE DSOs);
- Scott Ellis 17-20 Dec £382.48;
- **EW19 NYE 30 Dec-3 Jan £338.80**;
- Scott Ellis 1-3 Jan £336.28;
- P06 13-17 Dec £269.56 and 24-27 Dec £264.15 (policy block);
- P20 14-18 Dec £259.45;
- P13 3064856 28 n monthly excess £241.45.

**Realised today:** EW13 17-20 Dec, **-£185.92 vs Smoobu** (hidden £53.12 + Special offer £132.80).

### 12. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30` (VAT-corrected)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.853 / 0.850 / 0.765 / 0.720 | £90.00 / £85.30 / £85.00 / £76.50 / £72.00 | £76.05 / £72.08 / £71.83 / £64.64 / £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| **EW13 Airbnb 17-20 Dec (paid, new)** | **£72.00** | **£60.84 (15.5%)** |
| Scott Ellis Booking.com 3-24 Jan (paid, incl. VAT) | £67.42 | £57.31 (15.0%) |
| P06 Airbnb 27 Dec-4 Jan (paid) | £54.31 | £45.89 (15.5%), still the lowest seen |
| P20 Airbnb 31 Jan-7 Feb (paid) | £65.02 | £54.95 (15.5%) |
| P06 Booking.com 17-24 Dec (paid, incl. VAT) | £73.38 | £60.17 (18.0%) |

- The pack's `channel_economics.warnings` is empty. The model ordering holds: Vrbo > Booking.com > Direct > Airbnb on net.
- **Booking.com must net at least what Airbnb nets.** This is met by the model (£97.75 vs £84.50). On paid stays, Scott Ellis Booking.com (£57.31) is **below the new EW13 Airbnb stay (£60.84)** but above the paid Airbnb 0.650 stacks (£45.89-£54.95). The two stays are on different flats, so this is not a like-for-like breach.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo and Agoda unreachable; no direct URL).

**`rate_leak_next_30` (kpi_pack 12 Dec, per property), with the VAT note applied**
- Booking.com nights are multiplied by 1.2, because PriceLabs `booked_adr` is ex-VAT for Booking.com.
- Nights with no ref (Scott Ellis, Eagle Wharf; **32 n**, was 34) are dropped.
- `ch12s/vat12.py` reproduces the pack before adjustment.
- **Caveat: the expected side is PriceLabs `booked_price`, and it rolls forward on booked nights.** Overnight it changed on **123 of 143** nights booked on both days; on 110 of them it now equals yesterday's PriceLabs price. On Scott Ellis 3-23 Jan it went £5,383 -> £7,084 (§2c). Read these figures as "paid vs a recent price", not as the leak at booking.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -33.1% (12 n) | -33.1% | all Airbnb |
| P05 | -2.8% (15 n) | -2.8% | all Airbnb |
| **P06** | -49.6% (13 n) | **-45.4%** | Airbnb 7 n -53.5%; Booking.com 6 n -31.1%; policy block (numbers only) |
| **P11** | -29.6% (11 n) | **-15.5%** | all Booking.com |
| P12 (handback-aware, as in the pack) | -40.3% (1 n: 13 Dec) | **-28.4%** | £157.52 x 1.2 vs £264 |
| P12 (continuing) | -38.9% (10 n) | -26.7% | |
| P13 | -30.7% (4 n) | **-16.9%** | all Booking.com |
| P20 | -34.8% (13 n) | -34.8% | all Airbnb |

### 13. Fees and min stay

**Fees**
- Cards reconcile with cleaning of P04 £142, P05 £195, P06 £129 and £150 for the rest (P12 2-night £125, confirmed again on 26-28 Dec). P20 adds £40 at 6 search guests.
- Paid EW13 17-20 Dec: cleaning £150; commission 15.5%.
- 1455 cleaning and Booking.com displayed fees: NOT CHECKED.

**Min stay** (Smoobu today vs cards)
- **P04 min 2 on 13-15 Dec** (Reyhan's 8 Dec DSO; it starts tomorrow) still breaks the policy min-3 rule (confirm or revert, carried). I did not test 2-night stays.
- P06: 12-13 Dec min 4 (13-16 correctly not offered; 12-16 and 13-17 offered). 14-16 Dec min 2 (offered). 24 Dec min 3 (24-27 offered again; 24-26 correctly not offered).
- **Scott Ellis 1-2 Jan min 3 -> 2** (Reyhan 22:44Z): the 2-night 1-3 Jan is now offered at £864.72. 29-31 Dec and 24 Jan min 4 are consistent.
- EW13 16 Dec: a 1-night orphan (min 3) between the 15 Dec block and the 17 Dec arrival.
- P20 26 Dec min 1 (single night offered). P12 26 Dec min 2 (26-28 offered).
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 + off-card 0.85 (a-airbnb-rules), day 44: £5,003.56 confirmed / £6,271.35 including estimates** (+£53.12 from the new EW13 17-20 Dec booking, paid 0.72 x Smoobu to the penny).
   - The cut-off holds at lead 57 yes / 58 no. The lead-28 Last-minute 5% is visible.
   - New: the layer is skipped on a same-day check-in (P06 12-16 Dec at 0.850).
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3288517, 3547481, 3588993, 3593000/3593001) > Default pricing rules. Look for an ~8-week (57-day) rule and for the 15% rule behind the off-card 0.85. Keep the visible discounts.
2. **High: Scott Ellis Special offer 20%, day 21, now on Reyhan's NYE premiums.**
   - 29 Dec-3 Jan sells at £2,802.24 (-£1,089.76); 29 Dec-2 Jan at £2,413.44 (-£938.56); 30 Dec-3 Jan at £2,158.56 (-£839.44); 17-20 Dec at £983.52 (-£382.48).
   - With the +20% / +30% DSOs, the guest still pays 0.864 / 0.936 of PriceLabs's pre-DSO NYE price (estimate).
   - The same applies to EW19 (30 Dec-3 Jan £871.20, -£338.80), and it has now been realised once on EW13 (-£185.92).
   - Setting: Airbnb > listings 1823298025501355473 / 1831296715867275872 / 1830618525454456201 > Pricing > Discounts > New listing promotion.
3. **Critical (Corentin, today): P12 still sold past the handback on Airbnb, day 9.**
   - Every stay from 15 Dec is offered at 0.765, incl. 24-27 Dec £605.88 (25 Dec about £205).
   - Decide: **handed back** (Smoobu > Calendar > 2699998: re-block from 15 Dec except 28 Dec-5 Jan; Airbnb 1414703602412646285 > Calendar: close) or **continuing** (update `policy.handbacks.P12`).
4. **Critical: unsynced 1455 still sells booked nights, day 43.**
   - 12-15 Dec £636.65 (12 Dec booked), 16-19 Dec £594.06, 2-5 Jan £599.41, 2-4 Jan £451.77. The prices are static.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
5. **High (realised, carried): Scott Ellis Booking.com 3-24 Jan, £3,828.68 (£182.32/n), -£1,730.32 vs the Weekly plan.**
   - Which promotions applied: NOT CHECKED (WAF; Smoobu has no breakdown).
   - Ask Corentin: Booking.com extranet (Scott Ellis) > Promotions.
6. **High: P06 open nights at 0.765 on Airbnb (policy block).**
   - 13-17 Dec £877.44 vs £1,147; 24-27 Dec is **back on sale** at £859.85 vs £1,124.
   - The card follows Smoobu (299/277/277), not PriceLabs (311/289/296): £43 lower on 13-15 Dec before Airbnb's layers.
   - Corentin: confirm or revert the reopening.
7. **High: Reyhan's 11 Dec 22:43-22:45Z DSOs** (Scott Ellis and EW19 NYE +20% / +30%, Scott Ellis 1-2 Jan min 2): confirm or revert (PriceLabs > DSO). The 11 Dec 07:50Z refresh and the 20:23Z Smoobu blocks have no author: ask.
8. **High: P13 3064856 Monthly 25% vs policy 20%: -£241.45** on 3-31 Jan. Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
9. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Booking.com since 24 Oct: **34 / 18 / 16 continuing; 33 / 17 / 16 handback-aware**, unchanged.
10. **Medium: Airbnb paid £/night, last 14 days vs prior 14.**
    - Mapped flats: P20 -48% (£267.67 -> £139.34); P04 -14%. Mapped portfolio: bookings 11 -> 6, £/night +5.2%.
    - SEG: 1 vs 1 booking. EW: 4 vs 0, plus today's EW13 at 0.72.
11. **Medium: P20 capacity 6, day 24** (+£40 at 6 search guests). Setting: Airbnb listing 1791529331262420081 > Guests 4 (confirm or revert).

Data gaps:
1. Booking.com live is NOT CHECKED (AWS WAF 07:07:24Z, not circumvented). This covers:
   - Standard vs Smoobu, the derived plans and the +15% check;
   - P06 / P12 / P20 open nights;
   - promotions, the P06 Visibility Booster and plan minimums;
   - same-date ordering.
2. Which Booking.com promotions made up the Scott Ellis 3-24 Jan stack: NOT CHECKED. Smoobu price elements carry no promotion names.
3. Vrbo (proxy 403), Agoda (not tried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
4. Who set the Smoobu blocks of 11 Dec 20:23-20:24 (Scott Ellis to 16 Dec, EW19 13 Dec, EW13 15 Dec), and why: NOT CHECKED. Also not checked: who triggered the 11 Dec 07:50Z refresh, and why P06 24-27 Dec was hidden on 11 Dec.
5. Why Smoobu's P06 13-15 Dec prices differ from PriceLabs: NOT CHECKED (PriceLabs section).
6. PriceLabs `booked_price` rolls forward (123 of 143 booked nights moved overnight), so `rate_leak_next_30` measures "paid vs a recent price".
7. Airbnb guest-side breakdowns (P06, P20, P05) and the Smoobu Default pricing rules screen: NOT CHECKED.
8. Airbnb monitoring leaves out the unsynced 1455 listing. Scott Ellis and Eagle Wharf come from Smoobu API reads, not `reservations.csv`.
