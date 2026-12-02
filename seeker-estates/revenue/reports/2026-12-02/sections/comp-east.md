# Competitor positioning: EAST batch (D = 2026-12-02)

Batch: P01, P04, P07, P09, P12, P15.
- **P07** is blocked on purpose (policy `intentional_blocks`). Not analysed.
- **P15** has no listing of ours. Reference only.
- Handbacks (policy `handbacks`): P01 last night 20 Dec (30 Nov-17 Dec is inside its handback block set); P09 passed (26 Nov); P12 last night 13 Dec. Nights after a handback are trend only.

**Method** (same as 26 Nov-1 Dec; scripts copied from scratchpad `east01/bin` to `east02/bin`; only dates, paths and the stay list changed)
- **Comp ids:** the same set as 1 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.** Not returned on any stay today, kept as booked (inactivity NOT VERIFIED): P01 852256049507701872; P09 958156921765583815; P12 1670196516322802487 (ninth day); P15 1371771992549776701, 1444741453093610023, 1528442618668335413. P12 29297702 still shows a placeholder-like price (£1,035-1,048.5/n; £879.29/n on 7-14 Dec) and stays out of the medians.
- **Access:** public Airbnb search pages only. 98 wide searches with pagination, 0 failures (07:23:16-07:45:46Z), then 613 comp/stay checks in a 0.3 km box (to 07:47:12Z): 10 hits, 0 errors. Box 2.5 km P04, 1.8 km P09, 1.3 km others. Search party 4 for 2BR, 3 for 1BR. **Booking.com: NOT CHECKED.**
- **Price basis = what guests see:** Airbnb card total / nights, after discounts, cleaning and Airbnb fees **included**, no separate taxes shown. Ours priced the same way. PriceLabs/Smoobu (`prices.csv` 2 Dec) are **room only, cleaning excluded**. 7+ night stays include the 15% weekly discount (policy).
  - Card check (P04 1657, ratio 0.765 x room + £142 from 1 Dec): 20-23 Dec card **£592** vs PriceLabs room 587 -> £591.1, Smoobu 584 -> £588.8; 20-24 Dec **£747** vs PL £746.4, Smoobu £740.2. **Airbnb shows the PriceLabs-level price** on these stays (inference from one ratio; Smoobu snapshot slightly behind). January cards fit about 0.90 x room + £142 (4-7 Jan £499; room 396).
- **Stays (same dates for comps and us):** midweek **8-10 Dec** (Tue-Thu); next Fri-Sun **4-6 Dec**; 30 days out **1-3 Jan** (new) plus trend 31 Dec-2 Jan, 18-20, 20-22, 23-25, 24-26, 25-27, 26-28 Dec. P04: 34 extra stays (every open December run, the 1455 checks, **3-6 Dec** and **2-4 Jan** (new), January). P12: 3-4 Dec and 12 stays inside 7-14 Dec. P01: 18-21 and 19-21 Dec.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius; ours and >£1,000/n excluded; P04's 1531... operator units count as one ("op").
- **"Supported room"** = band op median x 0.85-1.00 (the `quality_premium` range), converted to room with each stay's own all-in/room ratio. Approximate.
- **Data written:** `data/snapshots/2026-12-02/comps.csv` was absent at 07:22Z; copied forward from 1 Dec under `flock` on `.comps.csv.lock` (byte-identical, `filecmp`). Then appended under the same lock **1,568 rows**: 724 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with blank price), 622 `east-refband` (`Pxx:band`), 222 `east-ours` (`Pxx:ours`: Airbnb all-in incl. 1455, PriceLabs room rows, 3 P04 AS SOLD rows). File: 47,739 records, all 11 columns, no guest data.
- **PriceLabs (read-only, strictly one call at a time, 6 calls, all 200):** `get_listing_date_overrides` P04 (2 Dec-31 Jan); `get_user_logs` listing (P01, P04, P09, P12; 1-2 Dec); `get_listing_date_overrides` P12 (2-14 Dec); `get_neighbourhood_data` detail P04, P12, P01 (saved to scratchpad `east02/dl/nd_*_detail.json`). **Smoobu: not called** (prices.csv / reservations.csv 2 Dec).

## What changed since 1 Dec (this batch)
**1. CRITICAL (day 33 of t-p04-doublebook): the unsynced P04 Airbnb 1455876748739910219 still sells both booked December stays, and now also sells booked 2-3 Jan nights.**
- 2 Dec 07:28:33-07:29:42Z: **10-13 Dec £601** (from £686), **11-14 Dec £597** (from £681), **16-20 Dec £764**; sub-stays 10-12 £438, 11-13 £445, 10-14 £754, 16-19 £595, 17-20 £608, 15-19 £748, 14-17 £578 (box), 18-20 Dec £451, 8-10 Dec £428 (box). **Every price identical to 28 Nov-1 Dec.** 1657 is closed on all of them (booked).
- **NEW: 2-4 Jan £511 (£255.50/n) is bookable on 1455** (07:31:14Z). 1657 has 27 Dec-4 Jan **booked** (Airbnb, made 18 Nov; `reservations.csv` 2 Dec). So the nights of **2 and 3 Jan are now a double-sale exposure** too (yesterday "2-3 Jan NOT CHECKED").
- Still closed on 1455 (not returned): every stay with a night from 19/20 Dec to **1 Jan** (19-22, 20-22, 20-23, 20-24, 21-24, 23-25, 23-26, 24-26, 24-27, 25-27, 26-28 Dec, 31 Dec-2 Jan, **1-3 Jan**), and **3-6 Dec / 4-6 Dec** (P04 Booking.com 3-6 Dec booked; not exposed). So the 1455 closure is about 20 Dec-1 Jan only (eighth day).
- January on 1455 unchanged: 4-7 £640, 8-10 £451, 11-14 £623, 15-17 £453, 22-24 £459, 25-28 £618, 4-11 £1,185 (from £1,303). 1657 sells the same nights.

**2. Reyhan put P04 6-26 Dec back to -5% (min 3) at 1 Dec 21:33:54Z** (`get_user_logs`, overrides `updated_at` match). This undoes Reyhan's own 30 Nov 23:44Z change to -2%, which the comps supported. It explains P04's 21:3xZ evening push. **For Corentin: confirm or revert** (runs against "cut PriceLabs discounts"). Room effect is mixed because the engine also moved: 6-9 Dec 146/147/148 -> **149/150/150** (+2%, engine up more than -3pp); 13-15 Dec 155/151/152 -> **158/154/155**; 20-23 Dec 203/200/199 -> **197/197/193** (-3%). 1657 cards: 6-9 Dec £480 -> **£486**; 13-16 Dec £493 -> **£500**; 20-23 Dec £603 -> **£592**; 20-24 Dec £762 -> £747. Other P04 overrides unchanged: 3-5 Dec -8% (booked), 27-31 Dec -5% (booked), 1 Jan -2% min 4, 2-31 Jan -8% min 3 (set 9 Nov 21:27Z), 2 Dec +200% min 1 (deprioritised).

**3. P04 January fell about 5% overnight (engine, no override change).** Room 4-7 Jan 142/138/138 -> **134/131/131**; 11-14 Jan 136/139/141 -> 129/131/133; 25-28 Jan 142/141/141 -> 134/132/133. Cards: 4-7 Jan £519 -> **£499**, 11-14 Jan £517 -> £496, 25-28 Jan £524 -> £502, 4-11 Jan £848 -> £811. Market percentile dropped from P41-P46 to **P31-P40**. This changes yesterday's January "hold" (see P04 below).

**4. P12: no new edits** (`get_user_logs` 1-2 Dec: only the P04 entry). Reyhan's 30 Nov -8% (7-11 Dec) and -4% (2-6 Dec) still stand. Engine cut 7-8 Dec: room 234/233/224/238/262/285/254 -> **225/221/229/229/259/291/254**. 3 Dec 239 -> **212**.

**5. Comps mostly held:** 148 of 188 like-for-like comp/stay prices within £1 of 1 Dec. Moves >= £10 are all P01/P09 Christmas trend stays (e.g. P01 41905186 24-26 Dec 682 -> 767; 1684834789445533643 down ~£20 on every stay; 1439222085860877494 31 Dec-2 Jan 729 -> 617) and P09 1501211872839579235 (+£10-12). No P04 or P12 stored comp moved by £10 or more (P04 1601606251010507286 -£2 to -£3).
- **P04 band note:** the 6-9 Dec band op median jumped 196.67 -> **223.33** (n 5) because one band listing, 934755638180855305, went £151.67 -> £241.67/n (and it re-priced on every stay). The stored comps did not move. Positioning below therefore quotes both today's band and the 1 Dec mix.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 2 Dec)
Market bands, not comps. "Ours" = PriceLabs room price (`prices.csv` 2 Dec). Compsets: P04 NL 1-3BR (186); P12 NL 2-3BR (134); P01 NL 1-3BR (283). Basis "Host-only fee"; horizon not stated. Percentiles interpolated.

| Ref | 2BR summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 2 Dec) | Ours vs daily market (stay average P25/P50/P75/P90) |
|---|---|---|---|
| P04 | 141/171/210/247 (91) | 63% / 38% vs 26% / 17% | 6-9 Dec £149.67 (122.7/150.7/201.0/243.3): **P49** (1 Dec P47); 7-10 Dec £149.33: P50; 13-16 Dec £155.67: **P52** (P49); 20-23 Dec £195.67: **P69** (P72); 20-24 Dec: P69. **January:** 4-7 Jan £132: **P40** (P46); 8-10 Jan £127: P31; 11-14 Jan £131: P38; 15-17 Jan: P37; 22-24 Jan: P39; 25-28 Jan £133: P38; 4-11 Jan £129.43: P36. As sold (room/n): 16-20 Dec £109.40, 24-27 Dec £115.00, 10-13 Dec £126.22: all at or below P25 (131.5 / 141.3 / 127.0) |
| P12 | 162/204/235/292 (120) | 70% / 85% vs 45% / 31% | 3-4 Dec £212: **P45**; 7-14 Dec £244: **P64**; 7-13 Dec £242.33: P62; 7-10 Dec £225: P58; 7-11 Dec: P56; 9-12 Dec £239: P59; 10-13 Dec £259.67: P68; 11-14 Dec £268: P74; 12-14 Dec £272.5: P76; 13-14 Dec £254: P72 |
| P01 | 219/262/327/429 (143) | 100% / 100% vs 41% / 27% | 18-20 Dec (blocked) £271.5 (200.5/232.0/311.5/440.0): **P62**; 18-21 Dec £260.33: P59; 19-21 Dec £255.5: P57 |

- P04 default vs final (nd file): 6-9 Dec £175.7 vs £150.3 (-14%); 13-16 Dec £189.0 vs £156.0 (-17%); 20-23 Dec £215.3 vs £194.7 (-10%); January £143.5-175.5 vs £125.5-136 (-12% to -22%). The -5%/-8% overrides explain only part. NOT VERIFIED (pricelabs agent).

## Priority 1: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews (unchanged); stored comp median 4.83 from 28 (gap -16). **Supported: -15% to 0% vs band median.**
- **Booked next 30/60:** **63% / 38%** vs market 26% / 17%. `recommend` = **raise +10%** at both horizons (median stored-comp percentile P0).
- **Open nights:** **6-9 Dec (4 n)**, **13-15 Dec (3 n, min 3 -> sold only as 13-16 Dec)**, **20-23 Dec (4 n, min 3)**, **January from 4 Jan** (min 3). 3-6 Dec booked (Booking.com), 10-13, 16-20, 24-27 Dec and 27 Dec-4 Jan booked (Airbnb).

### Open stays (Airbnb cards, 2 Dec)

| Stay | Ours, 1657 all-in £/n (1 Dec) | Room PL (Smoobu) | Stored median (n), vs | Band op median (n), vs | Pctl in band | Supported room (vs today) | Market pctl |
|---|---|---|---|---|---|---|---|
| **6-9 Dec** | **162.00** (160.00) | 149/150/150 (149/150/152) | 205.33 (2), -21.1% | 223.33 (5), **-27.5%** [1 Dec mix 196.67: -17.6%] | P20 | 175-206 (+17% to +38%) [1 Dec mix: 154-182, +3% to +21%] | P49 |
| 6-10 Dec | 149.75 (148.00) | 149/150/150/148 | 201.38 (2), -25.6% | 223.75 (5), -33.1% | P0 | 190-223 (+27% to +49%) | |
| **7-10 Dec** | **161.67** (160.00) | 150/150/148 | 222 (3), -27.2% | 196.67 (7), **-17.8%** | P29 | **154-182 (+3% to +22%)** | P50 |
| **13-16 Dec** | **166.67** (164.33) | 158/154/155 (158/154/156) | 210.67 (2), -20.9% | 209.33 (6), **-20.4%** | P17 | **166-196 (+7% to +26%)** | P52 |
| 13-15 / 14-16 Dec (2 n) | not offered (min 3) | 158/154; 154/155 | 219 (2); 222 (3) | 216 (6); 222 (7) | | | P52 |
| **20-23 Dec** | **197.33** (201.00) | 197/197/193 (194/195/195) | 222 (1), -11.1% | 222 (3), **-11.1%** | P33 | **187-220 (-4% to +13%)** | **P69** |
| 20-24 Dec | 186.75 (190.50) | 197/197/193/203 | 222 (1), -15.9% | 222 (3), -15.9% | P33 | 200-235 (+1% to +19%) | P69 |
| 21-24 Dec | 198.67 (202.33) | 197/193/203 | 222 (1), -10.5% | 206.83 (6), -3.9% | P50 | 175-206 (-12% to +4%) | |
| **4-7 Jan** | **166.33** (173.00) | 134/131/131 (133/130/130) | 216 (4), -23.0% | 201.83 (10), **-17.6%** | P40 | **136-160 (+3% to +21%)** | P40 |
| **11-14 Jan** | **165.33** (172.33) | 129/131/133 | 225 (5), -26.5% | 199 (11), **-16.9%** | P27 | **134-158 (+2% to +20%)** | P38 |
| **25-28 Jan** | **167.33** (174.67) | 134/132/133 | 199 (7), -15.9% (P14) | 189.17 (14), **-11.5%** | P36 | 128-150 (-4% to +13%) | P38 |
| 4-11 Jan (7 n, weekly 15% in) | 115.86 (121.14; £811 struck from £958) | 134/131/131/128/127/127/128 | 193.5 (4), -40.1% | 136.71 (15), -15.3% | P27 | 130-153 (0% to +18%) | P36 |
| 8-10 / 15-17 / 22-24 Jan (Fri-Sun, 2 n) | **not offered (min 3)** | 127/127; 136/137; 136/141 | 217 (5); 225 (3); 225 (3) | 199 (9); 199 (9); 210 (9) | | | P31 / P37 / P39 |

**Supported moves (evidence, 2 Dec):**
- **6-9 Dec: about +10-15%.** -27.5% vs today's band (n 5), -17.6% on the 1 Dec band mix (the jump is one listing), -21.1% vs stored (n 2). Even the conservative read (+3% to +21%) supports +10%.
- **7-10 Dec: about +10%** (supported +3% to +22%; -17.8% vs band n 7).
- **13-15 Dec (sold as 13-16 Dec): about +10-15%** (-20.4% vs band n 6; supported +7% to +26%; market P52).
- **20-23 Dec: about +3% (undo Reyhan's 1 Dec -5%, back to -2%)**. -11.1% vs band (n 3, thin), supported -4% to +13%, market P69. Going back to -2% puts the card at about £201.7/n (ESTIMATE, 0.765 x room + £142), -9.1% vs band, still inside the quality range.
- **January: now about +8% (remove the -8% override) on 4-28 Jan.** Yesterday's "hold" no longer holds: the engine cut January ~5% overnight, so 4-7 and 11-14 Jan sit -17.6% / -16.9% vs band (n 10-11), below the -15% floor, at market P31-P40. Removing -8% (+8.7% room) gives estimated cards of about £176.7 (4-7 Jan, -12.5% vs band), £175.6 (11-14 Jan, -11.8%), £177.7 (25-28 Jan, -6.0%) and about £126/n on 4-11 Jan (-7.9%): all inside -15% to 0%. ESTIMATE (card ratio about 0.90 x room + £142 from today's January cards).
- `recommend` +10% at both horizons (P0 stored) is **adopted for 6-16 Dec at +10-15% and January at about +8%; for 20-23 Dec only about +3%** (band n 3, market P69 already).
- **Reyhan's 1 Dec 21:33Z P04 change (-2% back to -5% on 6-26 Dec): the evidence says revert to -2% (or remove).** Every open December stay is 11-28% under the band and P0 vs stored comps; the -5% cut the 20-23 Dec card £603 -> £592.

### As sold vs comps (unchanged in `reservations.csv` 2 Dec)
| Stay | As sold (Airbnb, on 1657) | All-in £/n | Room £/n | Stored asks today (n), vs | Band op (n), vs | Market (room) |
|---|---|---|---|---|---|---|
| 16-20 Dec (4 n) | £437.58 room + £142 cleaning (made 30 Nov) | 144.90 | 109.40 | 222 (1), -34.7% | 222 (3), -34.7% | below P25 (131.5) |
| 24-27 Dec (3 n) | £345.01 + £142 (made 29 Nov) | 162.34 | 115.00 | 268.33 (1), -39.5% | 210.67 (5), -22.9% | below P25 (141.3) |
| 10-13 Dec (3 n) | £378.67 + £142 (made 27 Nov) | 173.56 | 126.22 | 198.67 (1), -12.6% | 179.33 (2), -3.2% | at P25 (126.22 vs 127.0) |
- Left on the table (ESTIMATE, on today's band op x 0.85-1.00): 16-20 Dec £175.18-£308.42; 24-27 Dec £50.19-£144.99.

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)

| Listing | Stay | Airbnb total | £/n all-in | Status (checked 2 Dec) | Our nights (1657; `reservations.csv` 2 Dec) |
|---|---|---|---|---|---|
| **1455 (unsynced, 4.69 (26))** | **10-13 Dec** | **£601** (from £686) | **200.33** | **bookable** (wide 07:28:33Z) | **BOOKED (Airbnb, made 27 Nov)**; 1657 closed |
| 1455 | **11-14 Dec** | **£597** (from £681) | **199.00** | **bookable** (07:28:55Z) | 11-12 Dec booked; 13 Dec open |
| 1455 | 10-12 / 11-13 / 10-14 Dec | £438 / £445 (from £502) / £754 (from £866) | 219.00 / 222.50 / 188.50 | bookable | booked nights |
| 1455 | **16-20 Dec** | **£764** | **191.00** | **bookable** (07:29:31Z) | **BOOKED (Airbnb, made 30 Nov)**; 1657 closed |
| 1455 | 16-19 / 17-20 / 15-19 / 14-17 / 18-20 Dec | £595 / £608 / £748 / £578 / £451 | 198.33 / 202.67 / 187.00 / 192.67 / 225.50 | bookable (07:27:55-07:29:42Z) | booked nights |
| 1455 | **2-4 Jan (NEW check)** | **£511** | **255.50** | **bookable** (07:31:14Z) | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan, made 18 Nov)**; 1657 closed |
| 1455 | 6-9 / 6-10 / 7-10 / 7-9 / 8-10 Dec | £590 / £744 / £585 (from £667) / £431 / £428 | 196.67 / 186.00 / 195.00 / 215.50 / 214.00 | bookable | open; 1657 sells 6-9 at £486, 7-10 at £485 |
| 1455 | 13-15 / 14-16 / 13-16 Dec | £422 / £422 / £575 | 211.00 / 211.00 / 191.67 | bookable | open; 1657 sells 13-16 Dec at £500 |
| 1455 | 3-6 Dec, 4-6 Dec; 12-13 Dec (1 n) | n/a | n/a | not returned | 3-6 Dec booked (Booking.com) - not exposed |
| 1455 | **any stay with a night from 20 Dec to 1 Jan** (19-22, 20-22, 20-23, 20-24, 21-24, 23-25, 23-26, 24-26, 24-27, 25-27, 26-28 Dec, 31 Dec-2 Jan, 1-3 Jan) | n/a | n/a | **not returned (eighth day)** | 20-23 Dec open on 1657 (£592); 24-27 Dec and 27 Dec-4 Jan booked |
| 1455 | **January: 4-7 / 8-10 / 11-14 / 15-17 / 22-24 / 25-28 Jan; 4-11 Jan** | £640 / £451 / £623 / £453 / £459 / £618; £1,185 (from £1,303) | 213.33 / 225.50 / 207.67 / 226.50 / 229.50 / 206.00; 169.29 | **bookable** (unchanged) | all open on 1657 (£499 / min 3 / £496 / min 3 / min 3 / £502; £811) |

- **Is 1455 still selling 10-13 / 11-14 / 16-20 Dec? Yes** (day 33), at £601 / £597 / £764, prices unchanged since 28/30 Nov. Needs **10-12 Dec, 16-19 Dec and now 2-3 Jan closed**.
- **January nights: yes, all open and bookable on 1455** on nights 1657 also sells; any January booking taken on 1455 will not reach Smoobu (same double-sale exposure). Whether a booking sits behind the 20 Dec-1 Jan closure: NOT VERIFIED.
- 1455 asks 15-28% more than 1657 on shared stays: 6-9 Dec £590 vs £486 (+21.4%); 13-16 Dec £575 vs £500 (+15.0%); 4-7 Jan £640 vs £499 (+28.3%); 11-14 Jan £623 vs £496 (+25.6%); 25-28 Jan £618 vs £502 (+23.1%). The gap widened in January because 1657 fell ~4% and 1455 did not move.
- 1455 vs band op: 6-9 Dec -11.9%; 13-16 Dec -8.4%; 4-7 Jan +5.7%; 11-14 Jan +4.4%; 25-28 Jan +8.9%. Its 4.69 (26) supports about -5.6% (`quality_premium(4.69, 4.83)`). Positioning only: the action on 1455 is closing nights.

## Priority 2: P12 Mile End, 3-4 Dec and 7-13 Dec (last week before the 13 Dec handback)
- **Quality:** `quality_premium(4.27, 4.875)` = **-0.15** (cap). Ours 4.27 from 15 reviews (unchanged); stored median 4.875 from 25 (gap -10). **Supported: band median x 0.85-1.00.**
- **Booked next 30/60:** **70% / 85%** vs market 45% / 31%. `recommend` = mechanical **raise +10%** (P0 stored). **Not adopted** across the board: the raise branch ignores a negative `quality_premium`, most 3-4-night stays are inside the supported band, and nothing after 13 Dec can be sold.
- **Open nights: 8** (yesterday 9; 2 Dec lapsed): **3 Dec (1 n)** and **7-13 Dec (7 n)**. 4-6 Dec booked (Booking.com, made 24 Nov).
- **3-4 Dec is not offered on Airbnb** (3 Dec override -4% min 2; 4 Dec booked), so 3 Dec lapses unless min 1 (occupancy agent). Comps for that night: band 292.5 (n 4), stored 284 (n 1: 53017356); room £212 = market P45.
- **13 Dec min 1? No** - still min 2 (override 29 Nov 21:23:46Z), so 13-14 Dec (1 n) is not offered; band 284 (n 3). 12-14 Dec sells at £542.

| Stay | Ours, Airbnb all-in £/n (1 Dec) | Room PL = Smoobu (1 Dec) | Band op (n), pctl, vs | Stored (n), vs | Supported room (vs today) | Market pctl |
|---|---|---|---|---|---|---|
| 3-4 Dec (1 n) | not offered (min 2) | 212 (239) | 292.5 (4) | 284 (1) | | P45 |
| **7-14 Dec (7 n, weekly 15% in)** | **208.14** (210.57; £1,457 struck from £1,688) | 225/221/229/229/259/291/254 | 337 (6) as computed incl. 29297702 £879.29 and 39790006 £912.86; **without them 276.65 (4), -24.8%** | 210.71 (1), -1.2% | n/a (band thin) | **P64** |
| **7-13 Dec (6 n)** | **210.50** (213.33; £1,263 from £1,459) | 225/221/229/229/259/291 | 297.09 (4), P0, **-29.1%** | 222.5 (1), -5.4% | n/a (band thin) | P62 |
| 7-10 Dec | 222.33 (226.33) | 225/221/229 (234/233/224) | 235 (9), P44, **-5.4%** | 235 (1), -5.4% | 202-238 (-10% to +6%) | P58 |
| 7-11 Dec | 210.50 (215.25) | 225/221/229/229 | 236.12 (8), P38, -10.9% | 228.75 (1), -8.0% | 215-254 (-5% to +12%) | P56 |
| 8-11 Dec | 223.33 (227.33) | 221/229/229 | 242.67 (8), P38, -8.0% | 235 (1), -5.0% | 209-246 (-8% to +9%) | |
| **9-12 Dec** | 233.00 (234.67) | 229/229/259 | 297.67 (5), P0, **-21.7%** | 275.5 (2), -15.4% | **260-305 (+9% to +28%)** | P59 |
| 10-13 Dec | 248.67 (250.33) | 229/259/291 | 276.33 (8), P50, -10.0% | 238.33 (3), +4.3% | 245-289 (-6% to +11%) | P68 |
| 10-14 Dec | 235.25 (236.25) | 229/259/291/254 | 233.75 (11), P55, +0.6% | 233.75 (3), +0.6% | 218-257 (-16% to -1%) | |
| 11-14 Dec | 255.33 (254.33) | 259/291/254 | 278.5 (8), P50, -8.3% | 244.67 (3), +4.4% | 248-292 (-7% to +9%) | P74 |
| 12-14 Dec | 271.00 (269.00) | 291/254 | 301 (4), P25, -10.0% | 247.5 (1), +9.5% | 257-303 (-6% to +11%) | P76 |
| 11-13 / 13-14 Dec | not offered (min 3 on 11 Dec; min 2 on 13 Dec) | | 337.5 (3); 284 (3) | | | P72 (13-14) |

- **In line with Mile End 2-beds on every 3-4-night stay except 9-12 Dec** (band -11% to +1%, n 4-11; stored -8% to +10%, n 1-3; market P56-P76). 9-12 Dec is -21.7% (supported +9% to +28%). The 6-7-night stays are -25% to -29% vs a thin, high band (n 4), but level with the one stored comp (-1% / -5%).
- **Supported: hold, plus about +10% on 9-11 Dec.** Reyhan's 30 Nov -8% on 7-11 Dec (from -5%): **evidence leans revert to -5%** (+3.3% room keeps 7-10 Dec at about -2% vs band, inside the range). The engine took 7-8 Dec down a further £9-12 overnight, so 7-10 Dec slipped from -3.7% to -5.4% vs band.

## Priority 3: P01 Bowsprit Point 18-20 Dec (blocked, before the 20 Dec handback)
- **Still `Blocked`** (prices.csv 2 Dec): room 18/19/20 Dec **270/273/238** (1 Dec 276/273/240), min 3. Not returned on Airbnb. (30 Nov-17 Dec is the handback gap block in policy; not raised.)
- Comps today: 18-20 Dec stored **£375** (n 3; 1 Dec £397), band £355 (n 8); 18-21 Dec stored **£348** (n 7; £337.67), band £314.33 (n 15); 19-21 Dec stored £367 (n 3), band £330.5 (n 7).
- **If reopened** at today's room + £149 cleaning (carried), before any Airbnb guest fee: 18-20 Dec £346.00/n (-7.7% stored, -2.5% band); 18-21 Dec £310.00/n (-10.9% stored, -1.4% band); 19-21 Dec £330.00/n (-10.1% stored, -0.2% band). Market P57-P62.
- **Supported: about -2% vs comp median** (`quality_premium(4.75, 4.81)` = -0.024, on 4 reviews). Reopened at today's room it would sit at about the supported level vs band and could take +5-9% vs stored comps.
- **For Corentin (carried):** policy says "before the date, maximise revenue normally", but £781 of room nights (270 + 273 + 238) stay blocked.

## Priority 4: P09 Torrent Lodge
- Handback passed (26 Nov). Trend only: 18-20 Dec stored £168 (n 3), band £211.25 (n 6); 24-26 Dec stored £223 (n 3); 8-10 Dec band £180 (n 5). `quality_premium(5.0, 4.56)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (18-20 Dec blocked) | stored 348-375 (n 3-7) on 18-21 Dec | n/a (would be -8% to -11% stored, 0% to -3% band) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 41%/27% | raise-signal | **-2% vs median**; reopen at today's price (band-level) or up to +5-9% vs stored |
| P04 (synced 1657...) | 6-9 Dec 162.00; 7-10 Dec 161.67; 13-16 Dec 166.67; 20-23 Dec 197.33; 4-7 Jan 166.33; 11-14 Jan 165.33; 25-28 Jan 167.33; 4-11 Jan 115.86. As sold 144.90 / 162.34 / 173.56 | stored 199-268 (n 1-7); band op 137-224 (n 3-15) | P0 vs stored (25-28 Jan P14); band P17-P50 | 4.33 vs 4.83 | 12 vs 28 (-16) | -0.15 | 63%/38% vs 26%/17% | raise +10% (both) | **-15% to 0% vs band: 6-9 / 7-10 / 13-15 Dec +10-15%; 20-23 Dec +3% (undo the 1 Dec -5%); January about +8% (remove -8%)** |
| P04 unsynced 1455... | 186-256 on 6 Dec-28 Jan, **incl. booked 10-13 Dec £200.33, 16-20 Dec £191 and 2-4 Jan £255.50** | | | 4.69 | 26 | -0.056 | | | **close 10-12 Dec, 16-19 Dec and 2-3 Jan now**; open across January: map, close or unlist |
| P09 | handback passed | 168-248.5 (n 1-3) | n/a | 5.0 vs 4.56 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 44%/29% | raise-signal | nothing to sell |
| P12 | 7-14 Dec 208.14 (7 n); 7-13 Dec 210.50; 3-4-night stays 210.50-271.00; 3 Dec not offered | band 233.75-301 (week 276.65 cleaned, n 4); stored 210.71-275.5 | band P0-P55; stored P0-P100 (n 1-3) | 4.27 vs 4.875 | 15 vs 25 (-10) | -0.15 | 70%/85% vs 45%/31% | raise +10% (P0): **not adopted** | **hold; about +10% on 9-11 Dec; revert Reyhan's -8% to -5% on 7-11 Dec** |
| P15 | no listing of ours | reference (8-10 Dec 123, n 2; 24-26 Dec 181, n 3; 18-20 Dec 170.5, n 2) | n/a | n/a vs 4.84 | n/a | n/a | n/a | n/a | reference only |
| P07 | blocked on purpose (policy); not analysed | | | | | | | | |

## Plan items in this batch (status 2 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 33).** 1455 still sells booked 10-13 Dec (£601), 11-14 Dec (£597), 16-20 Dec (£764), plus every sub-stay; prices unchanged since 28/30 Nov. **NEW: 2-4 Jan (£511) bookable on 1455 while 1657 is booked 27 Dec-4 Jan.** Closed 20 Dec-1 Jan (eighth day). Open across January. |
| a-reyhan-2011 / a-discount-cut | **NEW: Reyhan put P04 6-26 Dec back to -5% at 1 Dec 21:33:54Z** (from -2% set 30 Nov). Confirm or revert: evidence says revert. P12 30 Nov deepening (7-11 Dec -8%, 2-6 Dec -4%) unchanged: evidence leans revert on 7-11 Dec. |
| a-p04-dec-1611 | 6-9 Dec -17.6% to -27.5% vs band: +10-15% supported. 7-10 / 13-15 Dec: +10% / +10-15%. 20-23 Dec: +3% (undo -5%). |
| P04 January | **Changed from hold to about +8%**: engine cut January ~5% overnight; 4-7 / 11-14 Jan now -17.6% / -16.9% vs band (n 10-11), market P31-P40. Removing the -8% keeps every January stay inside the quality range. 2-night weekends still closed by min 3 (occupancy agent). |
| a-p12-trim | Closed by evidence; still holds. 9-12 Dec under the band (-21.7%). |
| t-p01-1820block | **Not fixed** (still `Blocked`). For Corentin. |
| P04 comp set | 7 of 7 live (all returned on at least one stay). |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-02 07:23:16-07:47:12Z. "1 Dec x" = same comp and stay on 1 Dec where different by more than £1; `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable); "(earlier read)" = km from an earlier day. Band median = op-collapsed band (P12 7-14 Dec includes two placeholder-like listings; 276.65 (n 4) without them). Full source for every row: `data/snapshots/2026-12-02/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators from listing-page reads 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | – | 253.33 | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 409* (1 Dec 394) | – | 559 | – | 589 (1 Dec 529) | 767 (1 Dec 682) | 767 (1 Dec 742) | 474 (1 Dec 455) | 375 (1 Dec 397) | 589 | 366.33 (1 Dec 376.33) | 367 (1 Dec 370) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.44 (168) | none listed | – | – | – | – | – | – | – | 215 | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.84 (58) | Lift | – | – | – | – | – | – | – | – | – | – | 348 (1 Dec 337.67) | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | 382.67 | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | 383.5 (1 Dec 404) | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | – | – | – | 329 (1 Dec 350) | 313 (1 Dec 332.5) | 304.5 (1 Dec 324) | 312 (1 Dec 332) | 315.5 (1 Dec 334.5) | 341 (1 Dec 362.5) | 314.33 (1 Dec 333.67) | 314 (1 Dec 333.5) |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | 335 | – | – | – | – | – | 335 | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | 360 | – | 556 | 617 (1 Dec 729) | 601.5 | 590 | 539.5 | 539.5 | 528 | 545.5 | 524 | 534 |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.91 (54) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | 281 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **371.75** (4) | n/a (0) | **557.5** (2) | **617** (1) | **589** (3) | **590** (3) | **437.25** (4) | **393** (4) | **375** (3) | **545.5** (3) | **348** (7) | **367** (3) |
| **Band median (n)** | | | | | 327.5 (13) | 310 (1) | 353.5 (10) | 612.5 (3) | 489.5 (6) | 390 (7) | 362.5 (10) | 335 (8) | 355 (8) | 467.75 (6) | 314.33 (15) | 330.5 (7) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 3 Dec-6 Dec | 6 Dec-9 Dec | 6 Dec-10 Dec | 7 Dec-10 Dec | 7 Dec-9 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 11 Dec-13 Dec | 12 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 23 Dec-26 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 8 Jan-10 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 2 Jan-4 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | 230.67 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 268.33 | – | – | 236 | – | – | 236 | – | – |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | – | – | 225 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 225 | 202.57 | 225 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 5.0 (28) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 132 | – | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | 237.5 | – | 250 | – | – | – | – | – | – | 263.5 | – | 223.33 | 223.75 | 231.67 | 225* | – | 225 | – | – | – | – | – | – | 262.5 | 265* | 267.5 | – | 273.33 | – | – | – | – | – | – | – | 248.33 | 250 | 248.33 | 250 | 250 | 248.33 | 197.57 | 250* |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | 222 | – | 220.5 | – | – | – | 228 | 222 | 222 | – | – | – | – | 222 | 222 | – | – | – | 222 | – | – | 222 | 222 | 222 | 222* | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | – | 207 | 199 | 199 | 199 | 199 | 199 | 189.43 | 207 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.83 (29) | Parking (in name) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 187 | 168 | – | – | 168 | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | 204 | – | – | – | – | – | – | – | – | – | – | 187.33 | 179 | 187.33 | 204 | 198.67 (1 Dec 201.33) | 212.5 (1 Dec 214.5) | 221 (1 Dec 225) | – | 190.5 (1 Dec 192.5) | 202.67 (1 Dec 205.33) | 216 | 199.33 | 216 | 199.33 | – | – | – | – | – | – | – | – | – | – | 185.33 | 217 | – | – | – | 185.33 | 155 | 222 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **162** | **149.75** | **161.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **166.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **197.33** | **186.75** | **198.67** | not bookable | not bookable | **166.33** | not bookable | **165.33** | not bookable | not bookable | **167.33** | **115.86** | not bookable |
| 1455876748739910219 (unsynced, ours) | | | | | **214** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | not bookable | **196.67** | **186** | **195** | **215.5** | **200.33** | **219** | **222.5** | not bookable | **188.5** | **199** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **213.33** | **225.5** | **207.67** | **226.5** | **229.5** | **206** | **169.29** | **255.5** |
| **Comp median (n)** | | | | | **222** (3) | n/a (0) | **225** (3) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | **222** (1) | **222** (1) | **263.5** (1) | **230.67** (1) | **205.33** (2) | **201.38** (2) | **222** (3) | **222** (3) | **198.67** (1) | **218.75** (2) | **221** (1) | **222** (1) | **190.5** (1) | **202.67** (1) | **219** (2) | **210.67** (2) | **222** (3) | **222** (3) | **244.75** (2) | **222** (1) | **247.66** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | n/a (0) | **268.33** (1) | **216** (4) | **217** (5) | **225** (5) | **225** (3) | **225** (3) | **199** (7) | **193.5** (4) | **223.5** (4) |
| **Band median (n)** | | | | | 216 (8) | n/a (0) | 210 (6) | n/a (0) | 215 (2) | 208.5 (4) | 219 (4) | 222 (3) | 202.5 (2) | 214.5 (3) | 230.67 (1) | 223.33 (5) | 223.75 (5) | 196.67 (7) | 210 (7) | 179.33 (2) | 225 (3) | 164 (1) | 222 (1) | 177.12 (2) | 179.33 (2) | 216 (6) | 209.33 (6) | 222 (7) | 196.67 (5) | 206 (6) | 222 (3) | 222 (5) | 222 (3) | 222 (3) | 222 (3) | 222 (3) | 206.83 (6) | 198 (4) | 210.67 (5) | 201.83 (10) | 199 (9) | 199 (11) | 199 (9) | 210 (9) | 189.17 (14) | 136.71 (15) | 189.75 (8) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | P0 (-21.1%) | P0 (-25.6%) | P0 (-27.2%) | – | – | – | – | – | – | – | – | P0 (-20.9%) | – | – | – | – | – | – | – | P0 (-11.1%) | P0 (-15.9%) | P0 (-10.5%) | – | – | P0 (-23.0%) | – | P0 (-26.5%) | – | – | P14 (-15.9%) | P0 (-40.1%) | – |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | – | – | – | – | – | – | – | 165* (1 Dec 166.5) | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | – | 209 | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | 248.5 | – | – | – | 248.5 | 248.5 | 248.5 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.27 (22) | none listed | – | – | – | – | 238.5 (1 Dec 226) | 223 (1 Dec 211.5) | 202 (1 Dec 192) | – | – | 242 (1 Dec 231) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 (earlier read) | 3 | 4.75 (16) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **248.5** (1) | n/a (0) | n/a (0) | n/a (0) | **243.5** (2) | **223** (3) | **225.25** (2) | **168** (3) | **168** (3) | **242** (1) |
| **Band median (n)** | | | | | 180 (5) | n/a (0) | 220 (2) | 258 (2) | 238.5 (5) | 223 (7) | 168.5 (6) | 193.5 (7) | 211.25 (6) | 255.5 (2) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 3 Dec-4 Dec | 7 Dec-14 Dec | 7 Dec-13 Dec | 7 Dec-10 Dec | 7 Dec-11 Dec | 8 Dec-11 Dec | 9 Dec-12 Dec | 10 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 11 Dec-13 Dec | 12 Dec-14 Dec | 13 Dec-14 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | – | 347.5 | 347.5 | 347.5 | 347.5 | 347.5 | 297.5 | 247.5 | 347.5 | – | 210.71 | 222.5 | 235 | 228.75 | 235 | 235 | 235 | 228.75 | 235 | 247.5 | 247.5 | – |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 316 | 340.33 | 330.25 | 352 | – | – | – |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 238.33 | 233.75 | 244.67 (1 Dec 241.33) | – | – | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 (earlier read) | 6 | 4.94 (16) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | 284 | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1035 | 1035 | 1035 (1 Dec 1048.5) | 1035 (1 Dec 1048.5) | 1035 | 1035 | 1035 | 1035 | 1043 | 879.29 (1 Dec 882.57) | 1029.67 (1 Dec 1034.17) | 1032.33 | 1031 | 1032.33 | 1032.33 (1 Dec 1041.33) | 1032.33 (1 Dec 1041.33) | 1031 (1 Dec 1037.75) | 1032.33 (1 Dec 1041.33) | 1035 (1 Dec 1048.5) | 1035 | 1043 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | – | – | – | – | – | – | 299.5 (1 Dec 290.5) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **208.14** | **210.5** | **222.33** | **210.5** | **223.33** | **233** | **248.67** | **235.25** | **255.33** | not bookable | **271** | not bookable |
| **Comp median (n)** | | | | | **247.5** (1) | n/a (0) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **298.5** (2) | **247.5** (1) | **347.5** (1) | **284** (1) | **210.71** (1) | **222.5** (1) | **235** (1) | **228.75** (1) | **235** (1) | **275.5** (2) | **238.33** (3) | **233.75** (3) | **244.67** (3) | **247.5** (1) | **247.5** (1) | n/a (0) |
| **Band median (n)** | | | | | 249 (10) | 372.5 (1) | 327.75 (12) | 347.5 (9) | 315 (11) | 313 (15) | 305.25 (14) | 294 (12) | 313 (7) | 317.75 (10) | 292.5 (4) | 337 (6) | 297.09 (4) | 235 (9) | 236.12 (8) | 242.67 (8) | 297.67 (5) | 276.33 (8) | 233.75 (11) | 278.5 (8) | 337.5 (3) | 301 (4) | 284 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | P0 (-1.2%) | P0 (-5.4%) | P0 (-5.4%) | P0 (-8.0%) | P0 (-5.0%) | P0 (-15.4%) | P67 (+4.3%) | P67 (+0.6%) | P67 (+4.4%) | – | P100 (+9.5%) | – |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | 111 | – | – | – | 195.5 | 183 | 170.5* | 170.5 | 195.5 | 183 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 135 | – | 160 | – | – | – | 135 | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 (earlier read) | 4 | 4.71 (14) | Lift/Paid parking | – | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | – | – | – | 181 | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (205) | Garden view/Lift/Paid parking off/Superhost | – | – | – | – | 140.5 | 143 | 145.5* | 145.5 | 145.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **123** (2) | n/a (0) | **160** (1) | n/a (0) | **168** (2) | **181** (3) | **145.5** (3) | **158** (2) | **170.5** (2) | **183** (1) |
| **Band median (n)** | | | | | 135 (3) | n/a (0) | 143 (5) | n/a (0) | 175 (3) | 176.5 (8) | 173.75 (6) | 166.5 (5) | 150 (3) | 183 (3) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb public search pages only).
- **1455's own calendar and bookings: NOT VERIFIED** (public pages only). The 20 Dec-1 Jan closure is unexplained. That the 10-13 / 16-20 Dec and 27 Dec-4 Jan bookings sit on 1657 is inferred from Smoobu (3562176) plus 1657 being closed, not read from the Airbnb host side.
- **Comp "asks" are not achieved rates.** Thin coverage on key stays: P04 20-23 Dec stored n 1 / band n 3; P12 week stays stored n 1 / band n 4; P12 3-4 Dec stored n 1.
- **P04 6-9 Dec band jump** (196.67 -> 223.33) rests on one band listing (934755638180855305, £151.67 -> £241.67/n); both readings are shown.
- **Card-to-room ratios** (0.765 in December, ~0.90 in January, + £142 cleaning) are inferred from card totals, not from Airbnb price breakdowns; the January "+8%" card estimates and the 20-23 Dec -2% estimate depend on them. Which Smoobu vs PriceLabs price Airbnb shows is an inference from two stays.
- **PriceLabs default-vs-final gaps** on P04 (-10% to -22%) and the overnight -5% January engine move: cause NOT VERIFIED (pricelabs agent).
- **As-sold all-in** = room + cleaning from Smoobu; Airbnb guest fee not added (host-only fee assumed, NOT VERIFIED).
- **Comps not returned on any stay today** (kept; inactivity NOT VERIFIED): P01 852256049507701872; P09 958156921765583815; P12 1670196516322802487 (ninth day); P15 1371771992549776701, 1444741453093610023, 1528442618668335413.
- P01 cleaning £149 is carried, not re-read. P04 31 Dec-2 Jan, 24-26 and 25-27 Dec have no stored comp returned (n 0).
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from 25 Oct-15 Nov listing reads).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01) or 2-3BR (P12). Market bands, not like-for-like.
