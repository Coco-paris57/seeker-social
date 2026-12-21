# Competitor positioning: EAST batch (D = 2026-12-21, Monday)

Batch: P04 (plus 1455, its unsynced Airbnb copy), P12, and numbers only for P07, P09 and P15. P01's comp set is retired today.
- **Scott Ellis Gardens and Eagle Wharf 13/19 are not priced here.** comp-central covers them today. This avoids yesterday's duplicated rows (a-tidy, t-comps). No SEG or EW rows were appended by comp-east.
- **P01 is retired** (policy `handbacks.P01` last night 20 Dec; t-p01-1820block is moot). No P01 search or row today. Its last comp read is in the 20 Dec section and `comps.csv`. Stored comp 1684834789445533643 is retired with the set; it was not replaced.
- **P07** is blocked on purpose (policy). **P09** is handed back. **P15** has no listing of ours. Numbers only.
- **P12**: policy `handbacks.P12` puts the last night at 13 Dec (a-p12-handback-0412, **day 18**). Airbnb still sells it, and Reyhan changed it twice more (below). P12 is shown both ways: handback-aware (nothing proposed) and continuing.

**Method (same rules as 20 Dec)**
- **Comp ids:** the stored set, with one replacement:
  - **P04 985683261536682900 is retired.** Its page is live, 4.82 (17), but it had no price on any of 16 stays for the fourth day running (18-21 Dec; wide search plus 0.3 km recheck), so I treat it as inactive.
  - **Replaced by 1561622457725657732:** 2BR, sleeps 6 (same as ours), 4.0 from 13 reviews, 1.5 km from P04, priced on 8 of 16 stays today. It is the closest same-capacity candidate in the band. It is cheap (£111-121/n), with a low rating and Airbnb quality bucket "bottom 10%". This pulls the P04 comp medians down a little on the January stays where it is priced.
  - All other 30 stored and own pages were live.
- **Stays** (same stays for comps and ours; `date` = check-in in `comps.csv`):
  - Core, every ref:
    - tonight 21-23 Dec;
    - midweek Tue-Thu 22-24 Dec;
    - next Fri-Sun 25-27 Dec;
    - **NYE 31 Dec-2 Jan** (new);
    - 30 days out Tue-Thu 19-21 Jan.
  - January weekends Fri-Mon (min 3 on Fridays): 8-11, 15-18, 22-25 Jan and 29 Jan-1 Feb.
  - P04 extras: 21-24 Dec, the 1455 check stays 2-4 and 3-5 Jan, 4-7, 12-15 and 25-28 Jan. February is priced as **5-9 Feb (4 n)**: P04 has min 4 in February, so 5-8 Feb could not book.
  - P12 extras: 21-24, 23-26, 24-27 and 25-28 Dec, the 21-28 Dec gap, 6-9, 10-13 and 18-21 Jan, and 5-8 Feb.
- **Access (public Airbnb pages only, 0 failures):**
  - 49 wide map searches, 06:58:41-07:00:38Z, paginated to the end.
  - 153 rechecks in a 0.3 km box (0.15 km for ours), 07:03:59-07:08:57Z, with 7 hits. These cover our listings on every stay and stored comps on the core stays.
  - 270 listing pages for rating, reviews, capacity, Superhost and Guest favourite: 32 stored/ours and 238 band.
  - **Booking.com and Vrbo: NOT CHECKED** (no bot-check bypass; the Vrbo host is refused by this session's proxy). Cancellation policy: NOT CHECKED.
- **Price basis:**
  - Airbnb = search-card total / nights, after visible discounts. Cleaning and the Airbnb fee are **included**; no separate taxes are shown.
  - PriceLabs room = `prices.csv` 21 Dec (room only, cleaning **excluded**). 21 Dec itself comes from `get_neighbourhood_data` `final_price`.
  - Reference band = every Airbnb listing in the same searches with the same bedroom count and 10+ reviews, inside the radius.
- **Supported range:** comp median x (1 + `quality_premium`) up to the comp median, converted to room with that stay's own card/room ratio. This needs comp n 3+; otherwise the band median is used and labelled, and n under 3 is marked THIN.
- **PriceLabs (read-only, 5 calls, each sent alone, all status 200):**
  - `get_neighbourhood_data` detail for P04 and for P12;
  - `get_listing_date_overrides` for P12 and for P04 (21 Dec-19 Feb);
  - `get_user_logs` (listing: P04 + P12, 20-21 Dec).
- **Smoobu:** GET reservations only, for the new P04 booking: price fields only, no guest data.
- **Data written:** `data/snapshots/2026-12-21/comps.csv` already existed (3,988 lines; header plus other agents' rows). Under `flock` on `.comps.csv.lock` I appended **874 rows**, making 4,862 lines, all 11 columns:
  - 304 `comp-east` (every stored comp x stay; NOT RETURNED kept with a blank price; 29297702 kept with a blank price and excluded as a placeholder-like price);
  - 473 `east-refband`;
  - 97 `east-ours` (Airbnb cards incl. 1455 and not-returned rows, plus PriceLabs room rows);
  - 1 retirement row for 985683261536682900.

## What changed since 20 Dec (this batch)
**1. P04 sold 21-24 Dec on Airbnb, 2.5 hours after Reyhan cut it again.** P04 is now booked every night from 21 Dec to 3 Jan; the next open night is 4 Jan.

| Field | Value (Smoobu GET; `reservations.csv`) |
|---|---|
| Created | 20 Dec 13:49 (Smoobu `created-at`); modified 15:36:40 |
| Lead time | 1 day (arrival 21 Dec) |
| Smoobu price | £485.48, incl. £142 cleaning |
| Room | **£343.48 = £114.49/n** |
| Host fee / payout | £75.25 (15.5%) / £410.23 |
| Listing | Probably the synced 1657 (£142 cleaning; 1455 uses £129 and is closed 20 Dec-1 Jan). Inference. |

- **Paid vs PriceLabs:**
  - Against the 20 Dec 07:00 snapshot room (153 / 157 / 160 = £470), the room paid is **0.731x**.
  - Reyhan saved new cuts at 11:21:56-11:22:02Z (below), and the 11:22:31Z push carried them. The pushed room was about £456 (estimate, from the implied uncustomised price; the pushed nightly values were NOT CHECKED). Against that, paid = **0.753x**.
  - That is about £5.6 under the 0.765 Airbnb layer (£349.06), so the booking is consistent with a-airbnb-rules.
- **The extra cut cost about £14 list / about £11 room (estimate).** Whether it caused the sale cannot be shown.
- On 20 Dec 07:00 the 1657 card for 21-24 Dec was £167.33/n, P0 / -24.6% vs the only priced comp (n 1).
- The 20-23 Dec proposals in a-p04-dec-0912, a-reyhan-1712 and a-reyhan-1912 (+2%, min 3 on 22-23 Dec) are **moot: sold.** t-p04-xmas-1711's Christmas question is answered.
- **20 Dec night:** a "Blocked channel" 1-night block for 20-21 Dec was created at 13:50, one minute after the booking. 20 Dec did not sell; it was blocked. Who created the block: NOT CHECKED.

**2. Reyhan's new saves: 10 log entries, 20 Dec 11:18:45-11:22:09Z and 21 Dec 00:15:19-00:15:24Z, web, two different IP addresses on one login.** Nothing else was logged on P04 or P12. `get_listing_date_overrides` confirms these values are live.

| created_at (Z) | Listing | Dates | Now | Was | Room effect (`prices.csv` 20 -> 21 Dec) | Evidence today |
|---|---|---|---|---|---|---|
| 20 Dec 11:21:56 | **P04** | 22-23 Dec | -10%, min 2 | -7% min 2 | sold 13:49 | moot (sold) |
| 20 Dec 11:22:02 | **P04** | 20-21 Dec | -12%, min 3 | -10% min 3 | sold 13:49 | moot (sold) |
| 20 Dec 11:22:09 | **P04** | **1-28 Feb** | **-5%, min 4** | -2% (a-reyhan-2011) | 1-19 Feb -£3 to -£4/n (19 n now £2,714) | **5-9 Feb: 1657 P20 / -13.5% vs comp median (n 5). Supported range starts at -2%. Not supported.** |
| 20 Dec 11:18:45 | **P12** | 20-22 Dec | -15%, min 3 | -10% min 3 | superseded at 00:15 | |
| 21 Dec 00:15:19 | **P12** | 20-22 Dec | **-20%, min 3** | -15% | 21 Dec 233 -> 215 (`final_price`); 22 Dec 228 -> 211 | 21-24 Dec stay avg 229.33 is inside the supported 200-235 (band n 7). Same-day; no move. **Min 3 still blocks 21-23 and 22-24 Dec.** |
| 20 Dec 11:18:58 | **P12** | 23-25 Dec | +10%, min 3 | 23 Dec discount min 2; 24-25 Dec premiums | superseded at 00:15 | |
| 21 Dec 00:15:24 | **P12** | 23-25 Dec | **+2%, min 3** | +10% | 23 Dec 237 -> 262; 24 Dec 275 -> 265; 25 Dec 272 -> 263 | 23-26 / 24-27 Dec now at band P45 / P40; **inside the range: hold.** This is close to yesterday's "24-27 Dec about -8%". |
| 20 Dec 11:19:04 | **P12** | 26-27 Dec | price removed (0%), min 2 | premium | 279 / 285 (about unchanged) | hold |
| 20 Dec 11:19:15 | **P12** | 10-14 Jan | **-5%, min 2** | -3% (19 Dec) | 10-14 Jan -£2 to -£8/n | 10-13 Jan comp n 6: -0.5% to +17%. **Not supported (0%).** |
| 20 Dec 11:19:18 | **P12** | 17-21 Jan | **-5%, min 2** | -3% (19 Dec) | 17-21 Jan -£4 to -£16/n | 18-21 Jan -10% to +6%: inside, but the 28-day layer already lowers the card (point 4). |

- **Push timing (for the pricelabs auditor):**
  - P04's 20 Dec 11:22:31Z `last_date_pushed` follows Reyhan's 11:21:56-11:22:09Z saves.
  - **P12's 21 Dec 00:15:55Z push follows Reyhan's 00:15:19-24Z saves. It is not evidence that the nightly wave covered P12** (ctx lists P12 00:15 in the wave).
  - P04 has not been pushed since: PriceLabs 4-5 Jan is now 148 / 148, but Smoobu still holds 141 / 119 (-£36). The engine raised 4-5 Jan from 118 / 117 overnight; cause NOT CHECKED.

**3. Our Airbnb cards (same stays):**
- **P04 1657:** 4-7 Jan £143.33 (£136.33; partial room rise: Smoobu 141/119/116); other January stays within ±£1.
- **P12:**
  - 21-24 Dec **£245 (£228)** and 21-28 Dec £237.57 (£219.29). Both rose although the room fell (232.67 -> 229.33). This is the same same-day pattern seen on P04 on 20 Dec; why is NOT VERIFIED.
  - 24-27 Dec £256 (£261); 25-28 Dec £261 (£263.67); 10-13 Jan £190 (£194.33).
  - **18-21 Jan £209.67 (£228.33)** and 19-21 Jan £233 (£247).
- **1455:** unchanged on every shared stay.

**4. Lead-time layer check (a-airbnb-rules, from yesterday's prediction):**
- The P12 18-21 Jan card fell 8.2%, while the room fell 5.9% (Reyhan's -5%). Card/room went from 1.153 to 1.125.
- 18 Jan is now 28 days out and 19-20 Jan are 29-30. So one of three nights crossed into the 0.765 layer, and the stay ratio sits between 15-18 Jan (1.024, all inside 28 days) and 22-25 Jan (1.142, all outside).
- This fits the 0.765 / 0.900 layer at night level (inference; the rule itself is not read). **Cutting the room for stays 29+ days out double-counts:** the card falls on its own as the nights cross 28 days.

**5. Comps:**
- P04 985683261536682900 retired; 1561622457725657732 added (above).
- **P04 1577633201778145138 raised January +£17 to +£38/n** (4-7 Jan 173.33 -> 210; 8-11 Jan 181.67 -> 210; 25-28 Jan 185.33 -> 208.33), and priced NYE at £251.
- P04 1733027244747346716 cut 3-7 Jan by £8-9.5.
- 1387112821878102742 regained Guest favourite.
- P12:
  - 1098554019818216597 -£9 on 21-24 and 23-26 Dec, and back on 24-27 Dec at £383.33.
  - 8483407 no longer returned on 23-26 Dec (probably booked).
  - 1670196516322802487 back on 6-9 and 15-18 Jan (£225 / £230); its rating moved 4.82 (22) -> 4.79 (24).
  - 1383544079404594066 back from 19 Jan at £282.
- P15 1617544963466664181: 4.73 (11) -> 4.58 (12).

**6. Market (PriceLabs, room basis):**
- P04 2BR 142/172/217/273 (n 92; 20 Dec 142/174/219/274).
- P12 2BR 160/205/236/302 (n 122; 161/206/240/302).
- Booked next 30/60 (`pl_kpis` 21 Dec):
  - **P04 47%/23% vs 22%/14%** (20 Dec 40%/20%); next 7 100%.
  - P12 30%/15% vs 35%/25%.

## Priority 1: P04 Barking (in management)
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). 1657 has 4.33 from 12 reviews; the comp median is 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **`recommend`** (median stored-comp percentile **P27**, n 8):
  - 30 days **raise +10%** ("booked +25% vs market but priced at P27: under-priced");
  - 60 days **raise +5%** ("in line with market but priced below what quality supports (P27)").
- **Christmas and NYE are fully booked** (21 Dec-3 Jan). Comps for the record: 21-24 Dec £222 (n 1); NYE 31 Dec-2 Jan £251 (n 1); market P46-P65.

| Stay | 1657 card £/n | Room avg | Comp median (n), ours vs, pctl | Band median (n) | Supported (basis) -> room | Market pctl |
|---|---|---|---|---|---|---|
| **4-7 Jan** | 143.33 | 137.33 | 185.33 (5), -22.7%, P40 | 185.17 (16), P25 | **+10% to +29%** -> 151-178 | P39 |
| **8-11 Jan** (Fri-Mon) | 135.33 | 115.00 | 193.33 (7), -30.0%, P29 | 196.67 (19), P21 | **+21% to +43%** -> 140-164 | at or below P25 |
| 12-15 Jan | 139.67 | 120.67 | 204.50 (4), -31.7%, P25 | 197.83 (16), P25 | **+25% to +46%** -> 150-177 | at or below P25 |
| **15-18 Jan** (Fri-Mon) | 141.00 | 122.33 | 199.00 (3), -29.1%, P33 | 199.00 (15), P20 | **+20% to +41%** -> 147-173 | at or below P25 |
| **19-21 Jan** (30 days out) | not bookable (min 3) | 121.50 | 178.50 (3) | 175.00 (9) | n/a | at or below P25 |
| **22-25 Jan** (Fri-Mon) | 166.67 | 132.33 | 203.67 (4), -18.2%, P25 | 208.33 (13), P31 | +4% to +22% -> 137-162 | P29 |
| 25-28 Jan | 161.67 | 127.00 | 173.50 (6), -6.8%, P33 | 196.00 (16), P31 | -9% to +7% -> 116-136 | P30 |
| **29 Jan-1 Feb** (Fri-Mon) | 164.00 | 129.33 | 196.17 (6), -16.4%, P17 | 197.83 (16), P25 | +2% to +20% -> 131-155 | P29 |
| **5-9 Feb** (4 n, min 4) | 163.00 | 141.50 | 188.50 (5), -13.5%, P20 | 190.00 (19), P42 | -2% to +16% -> 139-164 | P38 |

**What the evidence supports (21 Dec):**
- **January (unchanged call; the comps moved up, not down): Reyhan's 19 Dec -10% on 4-31 Jan is not supported.**
  - 1657 sits at P25-P40 vs comps and -23% to -32% vs the comp median on 4-18 Jan, with the market at or below P25 on 8-21 Jan.
  - Every range on 4-18 Jan starts at +10% or higher, and P04 is booked +25 points over market on the next 30 days.
  - Within the stated override in a-p04-dec-0912 ("stop at +5% DSO"):
    - **4-18 Jan -10% -> +5%** (15 open nights, today £1,836 -> about £2,142, **+£306** list);
    - **19-31 Jan -10% -> 0%** (13 open nights, £1,666 -> about £1,851, **+£185** list).
  - These are list-price deltas before occupancy, not expected values.
- **February (new): Reyhan's 20 Dec 11:22:09Z -2% -> -5% on 1-28 Feb is not supported.** 5-9 Feb is P20 / -13.5% vs comps, and the range starts at -2%. Confirm or revert:
  - back to -2%: +£86 list on 1-19 Feb;
  - or to 0%: +£143.
  - Min 4 is kept (Reyhan's).
- **Push P04:** PriceLabs 4-5 Jan 148 / 148 vs Smoobu 141 / 119 (t-pl-push-1811).

### Unsynced Airbnb 1455876748739910219 (t-p04-doublebook, day 52)
| Stay | 1455 card today (£/n) | 20 Dec | Our nights (1657 / `prices.csv`) |
|---|---|---|---|
| 21-23 / 21-24 / 22-24 / 25-27 Dec, 31 Dec-2 Jan | not returned | not returned | all BOOKED (21 Dec-3 Jan) |
| **2-4 Jan** | **226.00 (bookable)** | 226.00 | **2-3 Jan BOOKED** (27 Dec-4 Jan stay) |
| **3-5 Jan** | **210.00 (bookable)** | 210.00 | **3 Jan BOOKED**, 4 Jan open |
| **19-21 Jan** (2 n) | **226.00 (bookable)** | 226.00 | open on 1657 at min 3 |
| 4-7 / 8-11 / 12-15 / 15-18 / 22-25 / 25-28 Jan / 29 Jan-1 Feb / 5-9 Feb | 187.33 / 180.33 / 182 / 181.33* / 207.67 / 206* / 209 / 205.25 | same | open on 1657 |

- **Answer: yes. 1455 still sells 2-3 Jan, over the booked 27 Dec-4 Jan stay (day 52). Close 2-3 Jan on 1455 now.**
- It has been closed 20 Dec-1 Jan for the 27th day. It was not returned on any Christmas or NYE stay today, so there is no evidence it can be booked over 21 Dec-1 Jan. A search miss does not prove the nights are closed.
- **New point:** 1455 also takes **2-night stays** (2-4 Jan, 3-5 Jan, 19-21 Jan), below policy `listing_facts.P04.min_stay_rule` (never under 3). 1657 correctly rejects 19-21 Jan.
- **Price:**
  - `quality_premium(4.69, 4.83)` = -0.056, so about -6% to 0% vs the comp median is supported.
  - 1455 is above the comp median on 8 of 11 priced stays (range -11% to +27%).
  - It ignores Reyhan's January -10%, so it asks **+25% to +33%** more than 1657 on the same stays (8-11 Jan £180.33 vs £135.33).
- **The action on 1455 is closing nights, not price.**

## Priority 2: P12 Mile End (handback unconfirmed, day 18)
- **Still on Airbnb? Yes.** 1414703602412646285, 4.27 (15), is bookable on 14 of 18 stays.
  - The misses: 21-23 and 22-24 Dec (min 3 on 21-22 Dec), 25-27 Dec (min 3 on 25 Dec), and 31 Dec-2 Jan (booked 28 Dec-5 Jan).
  - **Reyhan changed it twice more (20 Dec 11:18-11:19Z and 21 Dec 00:15Z): the 5th and 6th post-handback overrides.**
- **Quality:** `quality_premium(4.27, 4.79)` = **-0.15** (cap). The comp median is 4.79 from 24 reviews (gap -9).
- **`recommend`** (median stored-comp percentile **P27**, n 14):
  - 30 days **raise +5%** ("in line with market but priced below what quality supports (P27)");
  - 60 days **fix-listing** ("behind market -10% while already at P27").

| Stay | Card £/n | Room avg | Comp median (n), vs, pctl | Band median (n), vs, pctl | Supported (basis) -> room | Market | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| 21-23 Dec (tonight) | not bookable (min 3) | 213.00 | none | 260.75 (4) | n/a | P51 | min 3 blocks it |
| **21-24 Dec** | 245.00 | 229.33 | 221.84 (2), +10.4% | 251.00 (7), -2.4%, P29 | **-13% to +2%** (band n 7) -> 200-235 | P56 | inside; same-day: no move |
| **22-24 Dec** (midweek) | not bookable (min 3) | 236.50 | none | 246.75 (6) | n/a | P58 | min 3 blocks the only Tue-Thu stay |
| 23-26 Dec | 251.67 | 263.33 | 342.33 (1) | 262.00 (11), -3.9%, P45 | -12% to +4% -> 233-274 | P67 | **hold** (Reyhan's +2% fits) |
| 24-27 Dec | 256.00 | 269.00 | 383.33 (1) | 262.16 (10), -2.3%, P40 | -13% to +2% -> 234-275 | P69 | **hold** (yesterday's -8% met by +10% -> +2%) |
| **25-27 Dec** (Fri-Sun) | not bookable (min 3) | 271.00 | none | 245.25 (6) | n/a | P69 | min 3 on 25 Dec |
| 25-28 Dec | 261.00 | 275.67 | 393.33 (1) | 289.16 (8), -9.7%, P38 | -6% to +11% -> 260-305 | P71 | hold to +5% |
| 21-28 Dec (gap) | 237.57 | 254.29 | 285.86 (1) | 229.14 (5), +3.7%, P60 | -18% to -4% (band n 5) -> 208-245 | P64 | hold (weekly discount in card) |
| **31 Dec-2 Jan** (NYE) | booked | 343.50 | none | 402.00 (5) | n/a | P85 | sold |
| 6-9 Jan | 198.33 | 193.67 | 253.50 (4), -21.8%, P0 | 225.00 (19), P11 | **+9% to +28%** -> 210-248 | P53 | **about +8%** (DSO -5% -> 0%) |
| **8-11 Jan** (Fri-Mon) | 194.33 | 188.67 | 256.00 (4), -24.1%, P0 | 227.33 (20), P15 | **+12% to +32%** -> 211-249 | P51 | **about +8%** (8-11 Jan -5% -> 0%) |
| 10-13 Jan | 190.00 | 183.00 | 222.50 (6), -14.6%, P33 | 213.83 (22), P27 | -0.5% to +17% -> 182-214 | P51 | **Reyhan's -5% not supported: to 0%** |
| **15-18 Jan** (Fri-Mon) | 198.33 | 193.67 | 230.00 (5), -13.8%, P20 | 225.00 (17), P18 | -1% to +16% -> 191-225 | P54 | **about +5%** (15-16 Jan -5% -> 0%) |
| 18-21 Jan | 209.67 | 186.33 | 222.50 (6), -5.8%, P33 | 211.67 (23), P48 | -10% to +6% -> 168-198 | P54 | hold room (Reyhan's -5% is inside, but the layer, point 4) |
| **19-21 Jan** (30 days out) | 233.00 | 189.00 | 237.50 (3), -1.9%, P33 | 222.50 (15), P60 | -13% to +2% -> 164-193 | P56 | hold |
| **22-25 Jan** (Fri-Mon) | 236.67 | 207.33 | 230.00 (5), +2.9%, P60 | 225.00 (21), P62 | -17% to -3% -> 171-201 | P63 | hold room (layer) |
| **29 Jan-1 Feb** (Fri-Mon) | 231.67 | 201.67 | 230.00 (5), +0.7%, P60 | 226.50 (24), P58 | -16% to -1% -> 170-200 | P59 | hold room (layer) |
| 5-8 Feb | 240.67 | 211.67 | 253.50 (4), -5.1%, P50 | 232.67 (21), P62 | -11% to +5% -> 190-223 | P62 | hold |

- **Continuing case:**
  - Christmas is now inside the supported ranges on every bookable stay, so hold.
  - Reyhan's -20% on 21-22 Dec puts the 21-24 Dec stay inside the range. It is same-day, so I make no call on the price. **Min 3 on 21-22 Dec still removes the 2-night stays tonight and the only Tue-Thu stay (22-24 Dec): min 2** if continuing.
  - January: 6-9 and 8-11 Jan about +8% (remove the -5% DSOs); **10-14 Jan -5% -> 0%** (Reyhan's 20 Dec deepening is not supported); 15-18 Jan about +5%; from 18 Jan hold the room (layer).
  - This updates a-p12-hold.
- **Handback-aware view:** under policy none of these nights is ours, so nothing is proposed. Reyhan's 20-21 Dec P12 saves go to Corentin with a-p12-handback-0412 as "confirm handback or continuing" (day 18).

## Numbers only: P01 (retired), P07, P09, P15
- **P01:** retired today. Last read 20 Dec: comp medians £275-335 (n 2-3). No row today.
- **P07 Woolwich (blocked on purpose):**
  - No stored comps. 1BR band: £184.50 (n 4), £199 (3), £191 (5), none on NYE, £174.25 (6).
  - Room (Blocked): 22-24 Dec 165; 25-27 Dec 180.5; NYE 246.5; 19-21 Jan 210.
  - Nothing proposed (policy).
- **P09 Greenwich (handed back):**
  - Comp medians: none (21-23 and 22-24 Dec; band £115.50 n 3 / £112.75 n 2); 25-27 Dec £206.75 (2; 1501211872839579235 184.5 -> 165); NYE £258.50 (1); 19-21 Jan £172 (2).
  - Ours 5.0 (5) vs 4.545 (25): `quality_premium` +0.15. Our listing was not returned on any stay.
  - Nothing to sell.
- **P15 Devons Road (no listing of ours):**
  - Comp medians: £144.50 (n 2), £148 (2), none, none (NYE), £167.50 (5).
  - Band: £157.75 (6), £159 (8), £175 (3), none, £133.50 (12).
  - Comp median rating 4.84 (14).

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P04 (1657) | 4-7 Jan 143.33; 8-11 Jan 135.33; 15-18 Jan 141; 22-25 Jan 166.67; 29 Jan-1 Feb 164; 5-9 Feb 163 | 173.50-204.50 (n 3-7) | comps P17-P40 (median P27); market at or below P25 on 8-21 Jan | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 47%/23% vs 22%/14% | raise +10% / raise +5% | **-15% to 0% vs median. Christmas/NYE sold (21 Dec-3 Jan). 4-18 Jan -10% -> +5% (cap); 19-31 Jan -10% -> 0%; Feb -5% -> -2% (or 0%); push 4-5 Jan** |
| P04 1455 (unsynced) | 180.33-226; incl. booked 2-4 Jan 226 and 3-5 Jan 210; 2-night stays accepted | same | -11% to +27% vs comp median | 4.69 | 26 | -0.056 | | | about -6% to 0% vs median; **close 2-3 Jan now; never under 3 nights** |
| P12 | 21-24 Dec 245; 23-26 Dec 251.67; 24-27 Dec 256; 6-9 Jan 198.33; 15-18 Jan 198.33; 19-21 Jan 233 | 221.84-393.33 (n 1-6) | comps P0-P60 (median P27); band P11-P62; market P51-P71 | 4.27 vs 4.79 | 15 vs 24 (-9) | -0.15 | 30%/15% vs 35%/25% | raise +5% / fix-listing | **Handback-aware: nothing. Continuing: Christmas hold (min 2 on 21-22 Dec); 6-11 Jan about +8%; 10-14 Jan -5% -> 0%; 15-18 Jan about +5%; from 18 Jan hold room** |
| P01 | retired (handed back 20 Dec) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired |
| P07 | blocked on purpose | none (band £174-199) | n/a | n/a | n/a | n/a | n/a | n/a | nothing proposed (policy) |
| P09 | handed back | 172-258.50 (n 1-2) | n/a | 5.0 vs 4.545 | 5 vs 25 | +0.15 | n/a | n/a | nothing to sell |
| P15 | no listing | 144.50-167.50 (n 2-5) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 21 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 52).** 1455 still sells 2-4 Jan (£226/n) and 3-5 Jan (£210/n) over the 27 Dec-4 Jan stay. It also accepts 2-night stays (policy min 3). Closed 21 Dec-1 Jan (day 27; search miss only). |
| **a-p04-dec-0912 / t-p04-xmas-1711 / a-reyhan-1912 (P04)** | 20-23 Dec: **sold** (21-24 Dec booked 20 Dec 13:49 after Reyhan's 11:21-11:22Z cuts; 20 Dec blocked). January -10% is still not supported: +£306 / +£185 list. **New: February -2% -> -5% (20 Dec 11:22:09Z): confirm or revert.** |
| **a-p12-handback-0412 / a-p12-hold** | Day 18, unconfirmed. **New: 7 P12 saves on 20 Dec 11:18-11:19Z and 21 Dec 00:15Z** (5th/6th post-handback overrides). Continuing-case table updated. |
| **a-airbnb-rules** | The new P04 booking pays 0.753x the estimated pushed room (0.731x the 07:00 snapshot), consistent with the 0.765 layer. The P12 18-21 Jan card step matches the 28-day night-level layer (inference). |
| **t-pl-push-1811** | P04 not pushed since 20 Dec 11:22:31Z (4-5 Jan PL 148/148 vs Smoobu 141/119). P12's 00:15:55Z push follows Reyhan's 00:15Z save, not the nightly wave. |
| **t-comps** | **P04 985683261536682900 retired (inactive 4 days) -> 1561622457725657732. P01 set retired** (t-p01-1820block moot). SEG/EW left to comp-central (no duplicate rows today). 29297702 still placeholder-like, excluded. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-21 06:58:41-07:08:57Z.
- "(20 Dec x)" = the same comp and stay on 20 Dec, where different by more than £1.
- `*` = found by the 0.3 km recheck (0.15 km for ours). "–" = not returned (booked, unavailable or min stay).
- Differentiators are carried from listing-page reads (25 Oct-15 Nov). Superhost, Guest favourite, rating, reviews and capacity were read today.
- Full source per row: `data/snapshots/2026-12-21/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Cancellation policy: NOT CHECKED.

### P04 Barking 2BR, sleeps 6 (ours: synced 1657859794156786222, 4.33 (12); unsynced 1455876748739910219, 4.69 (26)); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 21 Dec-23 Dec | 21 Dec-24 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 31 Dec-2 Jan | 2 Jan-4 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 19 Jan-21 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | – | – | – | – | – | – | 252.33 | 236 | 252.33 | – | 252.33 | – | 252.33 | 243.5 |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (13) | NEW 21 Dec (replaces 985683261536682900); Quality bucket bottom 10%; differentiators NOT READ; - | – | – | – | – | – | – | – | 114.33 | 117 | 111.33 | 116.33 | 121 | 116.67 | 112 | – | 112.5 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (33) | Free parking; Superhost/Guest fav (20 Dec 4.97 (32), GF) | – | – | – | – | – | – | 119 (20 Dec 128.5) | 122 (20 Dec 130) | 128.67 | – | – | – | – | 134.67 | 138.33 | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking; Superhost | – | – | – | – | 251 | 211.5 (20 Dec 175) | 211.5 (20 Dec 170) | 210 (20 Dec 173.33) | 210 (20 Dec 181.67) | 210 (20 Dec 173.33) | – | – | 208.33 (20 Dec 191.33) | 208.33 (20 Dec 185.33) | 208.33 (20 Dec 197.33) | 188.5 |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | 222* | 222 | 222* | – | – | – | 207 | 207 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (31) | Parking (in name); Guest fav (20 Dec 4.84 (31)) | – | – | – | – | – | – | – | – | 172.67 | – | – | 178.5 (20 Dec 170.5) | – | 161.67 | 172.67 | 168.5 |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.95 (20) | Free street parking; Superhost/Guest fav | – | – | – | – | – | 214 | 208 | 185.33 | 193.33 | – | – | – | – | 185.33 | 193.33 | – |
| **Ours 1657859794156786222 (synced)** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **143.33*** (20 Dec 136.33) | **135.33** | **139.67** | **141** | not returned | **166.67** | **161.67** | **164** | **163** |
| Room (PriceLabs), avg/n | | | | | 156 | 157 | 158 | 174.5 | 208 | 179.5 | 156 | 137.33 | 115 | 120.67 | 122.33 | 121.5 | 132.33 | 127 | 129.33 | 141.5 |
| **1455876748739910219 (unsynced, ours)** | | | | | not returned | not returned | not returned | not returned | not returned | **226** | **210** | **187.33** | **180.33** | **182** | **181.33*** | **226** | **207.67** | **206*** | **209** | **205.25** |
| **Comp median (n)** | | | | | **222** (1) | **222** (1) | **222** (1) | **–** (0) | **251** (1) | **212.75** (2) | **207.5** (4) | **185.33** (5) | **193.33** (7) | **204.5** (4) | **199** (3) | **178.5** (3) | **203.67** (4) | **173.5** (6) | **196.17** (6) | **188.5** (5) |
| **Band median (n)** | | | | | 230 (1) | 226 (2) | 238.75 (2) | 181 (2) | 251 (1) | 189.75 (6) | 177 (9) | 185.17 (16) | 196.67 (19) | 197.83 (16) | 199 (15) | 175 (9) | 208.33 (13) | 196 (16) | 197.83 (16) | 190 (19) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | – | – | – | P40 (-22.7%) | P29 (-30.0%) | P25 (-31.7%) | P33 (-29.1%) | – | P25 (-18.2%) | P33 (-6.8%) | P17 (-16.4%) | P20 (-13.5%) |
| PriceLabs market pctl (room) | | | | | P46 | P46 | P46 | P51 | P65 | P63 | P53 | P39 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P29 | P30 | P29 | P38 |
| **Pctl vs comps (vs median) 1455** | | | | | – | – | – | – | – | P100 (+6.2%) | P75 (+1.2%) | P60 (+1.1%) | P43 (-6.7%) | P25 (-11.0%) | P33 (-8.9%) | P100 (+26.6%) | P50 (+2.0%) | P83 (+18.7%) | P83 (+6.5%) | P80 (+8.9%) |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 21 Dec-23 Dec | 21 Dec-24 Dec | 21 Dec-28 Dec | 22 Dec-24 Dec | 23 Dec-26 Dec | 24 Dec-27 Dec | 25 Dec-27 Dec | 25 Dec-28 Dec | 31 Dec-2 Jan | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 22 Jan-25 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | – | – | – | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 237.5 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | – | 278.67 (20 Dec 288) | 285.86 | – | 342.33 (20 Dec 351.67) | 383.33 | – | 393.33 | – | 283.33 | 293.33 | 280 | 293.33 | 276.67 | – | 293.33 | 293.33 | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (81) | none listed; Superhost | – | 165 | – | – | – | – | – | – | – | – | – | 142.67 | 156 (20 Dec 158) | 147 | – | – | 144.33 (20 Dec 145.67) | 155.67 (20 Dec 151.33) |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.79 (24) | none listed; Superhost (20 Dec 4.82 (22)) | – | – | – | – | – | – | – | – | – | 225 | 230 | 220 | 230 | 220 | – | 230 | 230 | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | – | – | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - (20 Dec 4.58 (31)) | – | – | – | – | – | – | – | – | – | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | – | – | – | – | – | – | – | – | – | 185.67 | – | 185.67 | 195.5 | 199.67 | – | – |
| **Ours 1414703602412646285** | | | | | not returned | **245** (20 Dec 228) | **237.57** (20 Dec 219.29) | not returned | **251.67** (20 Dec 250) | **256** (20 Dec 261) | not returned | **261** (20 Dec 263.67) | not returned | **198.33** | **194.33** (20 Dec 196.67) | **190** (20 Dec 194.33) | **198.33*** (20 Dec 200) | **209.67** (20 Dec 228.33) | **233** (20 Dec 247) | **236.67** | **231.67** (20 Dec 233) | **240.67** (20 Dec 239.33) |
| Room (PriceLabs), avg/n | | | | | 213 | 229.33 | 254.29 | 236.5 | 263.33 | 269 | 271 | 275.67 | 343.5 | 193.67 | 188.67 | 183 | 193.67 | 186.33 | 189 | 207.33 | 201.67 | 211.67 |
| **Comp median (n)** | | | | | **–** (0) | **221.84** (2) | **285.86** (1) | **–** (0) | **342.33** (1) | **383.33** (1) | **–** (0) | **393.33** (1) | **–** (0) | **253.5** (4) | **256** (4) | **222.5** (6) | **230** (5) | **222.5** (6) | **237.5** (3) | **230** (5) | **230** (5) | **253.5** (4) |
| **Band median (n)** | | | | | 260.75 (4) | 251 (7) | 229.14 (5) | 246.75 (6) | 262 (11) | 262.16 (10) | 245.25 (6) | 289.16 (8) | 402 (5) | 225 (19) | 227.33 (20) | 213.83 (22) | 225 (17) | 211.67 (23) | 222.5 (15) | 225 (21) | 226.5 (24) | 232.67 (21) |
| **Pctl vs comps (vs median)** | | | | | – | P50 (+10.4%) | P0 (-16.9%) | – | P0 (-26.5%) | P0 (-33.2%) | – | P0 (-33.6%) | – | P0 (-21.8%) | P0 (-24.1%) | P33 (-14.6%) | P20 (-13.8%) | P33 (-5.8%) | P33 (-1.9%) | P60 (+2.9%) | P60 (+0.7%) | P50 (-5.1%) |
| PriceLabs market pctl (room) | | | | | P51 | P56 | P64 | P58 | P67 | P69 | P69 | P71 | P85 | P53 | P51 | P51 | P54 | P54 | P56 | P63 | P59 | P62 |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5); handed back); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 21 Dec-23 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | – | – | – | 143.5* |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | – | – | 248.5 | – | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.3 (23) | none listed; - | – | – | 165 (20 Dec 184.5) | 258.5 | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | – | – | – | – |
| **Ours 1681417771483132994** | | | | | not returned | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | | – | 123.5 | 140 | 225.5 | 140.5 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **206.75** (2) | **258.5** (1) | **172** (2) |
| **Band median (n)** | | | | | 115.5 (3) | 112.75 (2) | 183 (3) | 258.5 (1) | 187 (11) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no stored comps, band only); 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 21 Dec-23 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|
| Room (PriceLabs, Blocked), avg/n | | | | | – | 165 | 180.5 | 246.5 | 210 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) |
| **Band median (n)** | | | | | 184.5 (4) | 199 (3) | 191 (5) | – (0) | 174.25 (6) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 21 Dec-23 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - (20 Dec 4.73 (11)) | – | – | – | – | 170.5 (20 Dec 190) |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.87 (15) | Paid parking; Superhost | 121.5 | 128.5 (20 Dec 135) | – | – | 135 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | 167.5 | 167.5 | – | – | 167.5 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (25) | Free parking; Guest fav | – | – | – | – | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | – | – | – | 122.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – |
| **Comp median (n)** | | | | | **144.5** (2) | **148** (2) | **–** (0) | **–** (0) | **167.5** (5) |
| **Band median (n)** | | | | | 157.75 (6) | 159 (8) | 175 (3) | – (0) | 133.5 (12) |

Data gaps:
- Booking.com and Vrbo, all refs: NOT CHECKED. This includes whether P12 is still on sale there. No bot-check bypass was attempted, and the Vrbo host is refused by this session's proxy.
- Cancellation policy and listing-page differentiators (view, balcony, lift, parking, floor): NOT CHECKED today; carried from 25 Oct-15 Nov reads. Differentiators of the new P04 comp 1561622457725657732: NOT READ.
- Stored-comp rechecks covered the core stays only (ours on every stay). Comp n on the extra stays may be slightly understated.
- Pushed P04 nightly prices at 11:22:31Z on 20 Dec: NOT CHECKED. The 0.753x paid ratio uses an estimated pushed room (implied uncustomised x new DSO).
- Who created the P04 20-21 Dec "Blocked channel" block (13:50): NOT CHECKED. Which Airbnb listing took 21-24 Dec: inferred from the £142 cleaning (1657), not verified.
- Cause of the P04 4-5 Jan engine rise (118/117 -> 148/148): NOT CHECKED (no `reason` call).
- Why same-day stays show higher cards while the room falls (P12 21-24 Dec today, P04 20-24 Dec yesterday): NOT VERIFIED.
- The 28-day lead-time layer is an inference from cards; the Airbnb/Smoobu rule itself was not read (a-airbnb-rules).
- Thin samples:
  - P04 Christmas/NYE: comp n 0-1 (sold anyway).
  - P12 Christmas: comp n 0-2 (decisions rest on the band, n 5-11).
  - P09 and P15: n 1-5.
- Market percentiles for P07, P09 and P15: NOT CHECKED (no call; nothing to sell).
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay: approximate.
