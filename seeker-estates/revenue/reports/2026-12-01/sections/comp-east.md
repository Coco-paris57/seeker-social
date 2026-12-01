# Competitor positioning: EAST batch (D = 2026-12-01)

Batch: P01, P04, P07, P09, P12, P15.
- **P07** is blocked on purpose (policy `intentional_blocks`). Not analysed.
- **P15** has no listing of ours. Reference only.
- Nights after a handback are not inventory (policy `handbacks`): P01's last night is 20 Dec, and 30 Nov-17 Dec is inside its handback block set. P09's handback date (26 Nov) has passed. P12's last night is 13 Dec. P09 and P12 Christmas stays are comp trend only.

**Method** (same as 26-30 Nov; scripts copied from scratchpad `east30/bin` to `east01/bin`; only the dates, paths and stay list changed)
- **Comp ids:** the same set as 30 Nov (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.**
  - **P04: both "missing" comps are back, so the set has all 7 live comps.** 1733027244747346716 was returned on 25-28 Jan (£133/n, 5.0 (28)). 1387112821878102742 was returned on 8-10, 11-14 and 25-28 Jan (£168-187/n, 4.83 (29)). Both are active. They were only booked or closed through December. This closes yesterday's "below the 6 minimum" gap.
  - Not returned on any stay today, kept as booked: P01 852256049507701872; P09 958156921765583815; P12 1670196516322802487 (eighth day); P15 1371771992549776701, 1444741453093610023, 1528442618668335413.
  - P12 29297702 still shows a placeholder-like price (£1,031-1,049/n; £882.57/n on 7-14 Dec). It is kept out of the stored medians.
- **Access:** public Airbnb search pages only.
  - 93 wide searches with pagination, 0 failures (07:19:19-07:38:59Z).
  - Then 569 comp/stay checks in a 0.3 km box (to 07:40:06Z): 10 hits, 0 errors.
  - Box sizes: 2.5 km for P04, 1.8 km for P09, 1.3 km for the rest. Search party 4 for 2BR, 3 for 1BR.
  - **Booking.com: NOT CHECKED.**
- **Price basis = what guests see:** the Airbnb card total divided by nights, after discounts, with cleaning and Airbnb fees **included**. No separate taxes are shown. Our listings are priced the same way. PriceLabs/Smoobu (`prices.csv` 1 Dec) prices are **room only, cleaning excluded**. Stays of 7+ nights include the 15% weekly discount (policy).
  - Card check (P04 1657): 6-9 Dec shows **£480**. Room 146+147+148 = £441; 0.765 x 441 + £142 cleaning = £479.4. The relationship is the same as 30 Nov.
- **Stays (same dates for comps and us):**
  - Default stays: midweek **8-10 Dec** (Tue-Thu; today's 1-3 Dec arrival is same-day, so it was dropped); next Fri-Sun **4-6 Dec**; 30 days out **31 Dec-2 Jan**; trend stays 18-20, 20-22, 23-25, 24-26, 25-27 and 26-28 Dec.
  - P04: 32 extra stays: every open December run, the 1455 check stays, and **January** (4-7, 8-10, 11-14, 15-17, 22-24 and 25-28 Jan, plus the 4-11 Jan week).
  - P12: 14 extra stays covering 2-4 Dec and 7-14 Dec.
  - P01: 18-21 and 19-21 Dec.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews, inside the radius. Ours and anything over £1,000/n are excluded. P04's 1531... operator units count as one ("op").
- **"Supported room"** = band median x 0.85-1.00 (the `quality_premium` range), converted back to a room price with each stay's own Airbnb all-in / room ratio. Approximate.
- **Data written:** `data/snapshots/2026-12-01/comps.csv` was absent at 07:19Z.
  - Under `flock` on `.comps.csv.lock` I copied it forward from 30 Nov (byte-identical, `filecmp`).
  - Under the same lock I then **appended 1,489 rows**:
    - 686 `comp-east` rows: every stored comp x stay. NOT RETURNED rows are kept with a blank price.
    - 591 `east-refband` rows (`Pxx:band`).
    - 212 `east-ours` rows (`Pxx:ours`): Airbnb all-in rows including 1455, PriceLabs room rows, and 3 P04 **AS SOLD** rows (10-13, 16-20 and 24-27 Dec, from `reservations.csv` 1 Dec).
  - The file had 42,926 records after the append; other agents also write to it. All rows have 11 columns. No guest data is in any row.
- **PriceLabs (read-only, strictly one call at a time, 6 calls, all 200):**
  1. `get_listing_date_overrides` P04, 1 Dec-31 Jan.
  2. `get_user_logs` (listing; P01, P04, P09, P12; 30 Nov-1 Dec).
  3. `get_listing_date_overrides` P12, 1-14 Dec.
  4-6. `get_neighbourhood_data` detail for P04, P12 and P01 (saved to scratchpad `east01/dl/nd_*_detail.json`).
- **Smoobu: not called.** Prices come from `prices.csv` and reservations from `reservations.csv` (1 Dec).

## What changed since 30 Nov (this batch)
**1. CRITICAL (day 32 of t-p04-doublebook): the unsynced P04 Airbnb 1455876748739910219 still sells both booked stays.**
- Wide search, 1 Dec 07:20:17-07:21:23Z:
  - **10-13 Dec £601**, **11-14 Dec £597**, **16-20 Dec £764**.
  - 10-12 Dec £438, 11-13 Dec £445, 10-14 Dec £754.
  - 15-19 Dec £748, 16-19 Dec £595, 17-20 Dec £608, 18-20 Dec £451, 14-17 Dec £578.
- **Every price is the same as on 28, 29 and 30 Nov, to the pound.** Nothing on 1455 has been touched.
- 1657 (synced) is not returned on any of those stays, so its booked nights are closed there.
- **Still closed from 20 Dec? Yes, for the seventh day**, but the block is not open-ended. 1455 is not returned on any stay that includes the night of 20 Dec or later in December: 19-22, 20-22, 20-23, 20-24, 21-24, 23-25, 23-26, 24-26, 24-27, 25-27 and 26-28 Dec, and 31 Dec-2 Jan.
- **New today: 1455 is bookable in January.**
  - Prices: 4-7 Jan £640, 8-10 Jan £451, 11-14 Jan £623, 15-17 Jan £453, 22-24 Jan £459, 25-28 Jan £618, 4-11 Jan £1,185.
  - So the closure covers about 20 Dec-1 Jan only. 2-3 Jan: NOT CHECKED.
  - 1657 is also open on those January nights. Any January booking taken on the unsynced 1455 will not reach Smoobu. That is the same double-sale exposure as December, now across all of January.
- **24-27 Dec is still not exposed on 1455** (closed).

**2. Reyhan's P04 -5% on 6-26 Dec is gone: Reyhan changed it to -2% (min 3) at 30 Nov 23:44:54Z** (`get_user_logs`; overrides `updated_at` match). This is the "cut PriceLabs discounts" direction and what the comps supported. It explains P04's late-evening refresh.
- Room moves: 6-9 Dec 141/143/144 to **146/147/148** (+3.3%); 13-15 Dec 149/145/146 to **155/151/152**; 20-23 Dec 194/192/191 to **203/200/199**.
- 1657 cards moved accordingly: 6-9 Dec £470 to **£480**; 13-16 Dec £479 to **£493**; 20-23 Dec £584 to **£603**; 20-24 Dec £736 to £762.
- The other P04 overrides are unchanged: January -8% min 3 (set 9 Nov), 27-31 Dec -5% (booked), 2 Dec +200% min 1.

**3. NEW: Reyhan deepened P12 discounts again at 30 Nov 23:42:38-23:42:49Z** (`get_user_logs`):
- **30 Nov-1 Dec -8%, min 3** (was -5%).
- **2-6 Dec -4%, min 2** (was -2%).
- **7-11 Dec -8%, min 3** (was -5%; set 29 Nov 21:23Z).
- 12-13 Dec is unchanged: min 2, no price.
- Room now: 2-3 Dec **255/239** (30 Nov 246/250); 7-11 Dec **234/233/224/238/262** (234/236/240/241/258); 12-13 Dec 285/254 (271/246).
- The engine moved the other way on some nights (12 Dec +14), so not every night fell.
- This is **for Corentin: confirm or revert**. It runs against "cut PriceLabs discounts", and it is the second deepening in two days.

**4. Comps mostly held.** 114 of 140 like-for-like comp/stay prices are within £1 of 30 Nov. Moves of £10 or more:
- P01 41905186: 20-22 Dec 540 to 455; 25-27 Dec 555 to 529; 19-21 Dec 395 to 370; 18-20 Dec 377 to 397; 23-25 Dec 709 to 742.
- P01 1467264633617185891: 20-22 Dec 191.5 to 215.5.
- P04 comps moved by less than £10 (1193087690344044898 13-16 Dec 235.33 to 227.67; 1601606251010507286 -£3).

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 1 Dec)
These are market bands, not comps. "Ours" is the PriceLabs room price (`final_price` = `prices.csv`). Compsets: P12 NL 2-3BR (132); P04 NL 1-3BR (184); P01 NL 1-3BR (283). Basis "Host-only fee"; horizon not stated. Percentiles are interpolated.

| Ref | 2BR summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 1 Dec) | Ours vs daily market (stay average P25/P50/P75/P90) |
|---|---|---|---|
| P04 | 141/174/210/247 (91) | 60% / 38% vs 25% / 17% | 6-9 Dec £147.00 (122.0/150.3/201.0/246.0): **P47** (30 Nov P42); 7-10 Dec £147: P48; 13-16 Dec £152.67: **P49** (P44); 20-23 Dec £200.67: **P72** (P67); 20-24 Dec £202.5: P72. **January:** 4-7 Jan £139.33: P46; 8-10 Jan £134: **P36**; 11-14 Jan £138.67: P43; 15-17 Jan £145: P43; 22-24 Jan £146: P44; 25-28 Jan £141.33: P44; 4-11 Jan £136.57: P41. As sold (room/n): 16-20 Dec £109.40 and 24-27 Dec £115.00, both below P25 (132.5; 141.7) |
| P12 | 161/204/232/292 (118) | 63% / 82% vs 44% / 31% | 2-4 Dec £247: **P65**; 7-14 Dec £247.14: **P64** (P65); 7-13 Dec £246: P64; 7-10 Dec £230.33: P60; 10-13 Dec £261.67: P67; 11-14 Dec £267: P71 |
| P01 | 218/261/326/431 (143) | 100% / 100% vs 40% / 27% | 18-20 Dec (blocked) £274.5 (199.5/231.5/311.5/446.0): **P63**; 18-21 Dec £263: P60 |

- P04 default vs final: 6-9 Dec £184.3 vs £147.0 (-20%); 13-16 Dec £193.7 vs £152.7 (-21%); 20-23 Dec £213.0 vs £200.7 (-6%); January £148-176.5 vs £134-146 (-8% to -18%). The -2%/-8% overrides explain only part of the gap. NOT VERIFIED (pricelabs agent).

## Priority 1: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (the cap). Ours (1657) is 4.33 from 12 reviews (unchanged). The comp median is 4.83 from 28 reviews (gap -16). **Supported: -15% to 0% vs the band median.**
- **Booked next 30/60:** **60% / 38%** vs market 25% / 17%. `recommend` = **raise +10%** at both horizons (median stored-comp percentile P0).
- **Open nights:**
  - December: 2 Dec (1 n, +200%, deprioritised), **6-9 Dec (4 n)**, **13-15 Dec (3 n, min 3)**, **20-23 Dec (4 n, min 3)**.
  - **January:** open from 4 Jan, room £134-166, override -8%, min 3.
  - 27 Dec-3 Jan is booked (Airbnb, made 18 Nov).

### Open stays (Airbnb cards, 1 Dec)

| Stay | Ours, 1657 all-in £/n (30 Nov) | Room (PL = Smoobu; 30 Nov) | Stored median (n), vs | Band op median (n), vs | Pctl in band | Supported room £/n (vs today) | Market pctl |
|---|---|---|---|---|---|---|---|
| **6-9 Dec** | **160.00** (156.67) | 146/147/148 (141/143/144) | 205.33 (2), -22.1% | 196.67 (5), **-18.6%** | P40 | **154-181 (+4% to +23%)** | P47 |
| 6-10 Dec | 148.00 (144.50) | 146/147/148/146 | 201.38 (2), -26.5% | 190.00 (5), -22.1% | P20 | 160-188 (+9% to +28%) | |
| **7-10 Dec** | **160.00** (156.67) | 147/148/146 | 222 (3), -27.9% | 191.17 (8), **-16.3%** | P38 | **149-176 (+2% to +19%)** | P48 |
| **13-16 Dec** | **164.33** (159.67) | 155/151/152 (149/145/146) | 222 (3), -26.0% | 196.67 (7), **-16.4%** | P29 | **155-183 (+2% to +20%)** | P49 |
| 13-15 / 14-16 Dec (2 n) | not offered (min 3) | 155/151; 151/152 | 219 (2); 222 (3) | 201.75 (6); 200.75 (6) | | | |
| **20-23 Dec** | **201.00** (194.67) | **203/200/199** (194/192/191) | 222 (1), -9.5% | 222 (3), **-9.5%** | P33 | **188-222 (-6% to +10%)** | **P72** |
| 21-24 Dec | 202.33 (196.00) | 200/199/208 | 222 (1), -8.9% | 206.83 (6), -2.2% | P50 | 176-207 (-13% to +2%) | |
| 20-24 Dec (4 n) | 190.50 (184.00) | 203/200/199/208 | 222 (1), -14.2% | 222 (3), -14.2% | P33 | 201-236 (-1% to +17%) | P72 |
| **4-7 Jan** | **173.00** (new) | 142/138/138 | 216 (4), -19.9% | 175.83 (10), **-1.6%** | P50 | 120-142 (-14% to +2%) | P46 |
| **11-14 Jan** | **172.33** (new) | 136/139/141 | 225 (5), -23.4% | 197.83 (10), **-12.9%** | P40 | 135-159 (-2% to +15%) | P43 |
| **25-28 Jan** | **174.67** (new) | 142/141/141 | 199 (7), -12.2% | 181.67 (13), **-3.8%** | P46 | 125-147 (-12% to +4%) | P44 |
| 4-11 Jan (7 n, weekly 15% in) | 121.14 (£848 struck from £1,003) | 142/138/138/135/134/134/135 | 193.5 (4), -37.4% | 137.43 (16), -11.9% | P25 | 132-155 (-4% to +13%) | P41 |
| 8-10 / 15-17 / 22-24 Jan (Fri-Sun, 2 n) | **not offered (min 3)** | 134/134; 146/142; 148/142 | 217 (5); 225 (3); 225 (3) | 176 (9); 182 (8); 178.25 (10) | | | P36 / P43 / P44 |

**Supported moves (evidence, 1 Dec):**
- **6-9 Dec: about +10%** (supported +4% to +23%; -18.6% vs band op, n 5). That is half of yesterday's +20%. Reyhan's revert of -5% to -2% already added 3.3%, and the band median moved from 209.33 to 196.67 (a different mix).
- **7-10 Dec: about +8%** (supported +2% to +19%).
- **13-15 Dec: about +8-10%** (13-16 Dec is -16.4% vs band op, n 7; supported +2% to +20%; market P49).
- **20-23 Dec: hold** (-9.5% vs band op, n 3; supported -6% to +10%; market P72). Evidence is thin: stored n is 1.
- **January: hold.** The 3-4-night stays sit -1.6% to -12.9% vs band op (n 10-13), inside the supported -15% to 0%. Market is P41-P46.
  - Removing the January -8% override (+8.7%) would push 4-7 Jan to about +7% over the band, above the quality ceiling. On 11-14 Jan it would stay inside the range (about -5%). **The evidence does not support removing the -8% across January.**
  - Two-night January weekends (8-10, 15-17, 22-24 Jan) are not offered on 1657 because of min 3. 1455 sells them at £451-459 (min stay belongs to the occupancy agent).
- `recommend` gives +10% at both horizons, from a P0 stored-comp percentile. **Adopted for 6-16 Dec at +8-10%. Not adopted for 20-23 Dec or January**, which are already inside the quality range against the band. Stored comps are 8-37% above us everywhere, but those stored comps rate 4.76-5.0 (Superhost/parking) against our 4.33.
- **Reyhan's 30 Nov P04 change (-5% to -2% on 6-26 Dec) is supported by the evidence.** Keep it. The remaining gap on 6-15 Dec says the -2% could also go.

### As sold vs comps (carried; unchanged in `reservations.csv` 1 Dec)
| Stay | As sold (Airbnb, on 1657) | All-in £/n | Room £/n | Today's stored comp asks (n), vs | Band op (n), vs | Market (room) |
|---|---|---|---|---|---|---|
| 16-20 Dec (4 n) | £437.58 room + £142 cleaning = £579.58 (made 30 Nov) | 144.90 | 109.40 | 241.12 (2), -39.9% | 229.75 (4), -36.9% | below P25 (132.5) |
| 24-27 Dec (3 n) | £345.01 + £142 = £487.01 (made 29 Nov) | 162.34 | 115.00 | 268.33 (1), -39.5% | 200.00 (5), -18.8% | below P25 (141.7) |
| 10-13 Dec (3 n) | £378.67 + £142 = £520.67 (made 27 Nov) | 173.56 | 126.22 | 201.33 (1), -13.8% | 196.67 (3), -11.7% | at P25 (£126.22 vs 126.3) |
- Left on the table (ESTIMATE, carried from 30 Nov): £301.91-£543.41 on 16-20 and 24-27 Dec. Today's band op for 24-27 Dec is lower (200.00, n 5, vs 220.0, n 4). On today's band, 24-27 Dec is £22.99-£112.99 and 16-20 Dec is £201.57-£339.42 (x 0.85-1.00).

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)

| Listing | Stay | Airbnb total | £/n all-in | Status (checked 1 Dec) | Our nights (1657; `reservations.csv` 1 Dec) |
|---|---|---|---|---|---|
| **1455 (unsynced, 4.69 (26))** | **10-13 Dec** | **£601** (from £686) | **200.33** | **bookable** (wide 07:20:17Z) | **BOOKED (Airbnb, made 27 Nov)**; 1657 closed |
| 1455 | **11-14 Dec** | **£597** | **199.00** | **bookable** (07:20:38Z) | 11-12 Dec booked; 13 Dec open |
| 1455 | 10-12 / 11-13 / 10-14 Dec | £438 / £445 (from £502) / £754 (from £866) | 219.00 / 222.50 / 188.50 | bookable | booked nights |
| 1455 | 12-13 Dec (1 n) | n/a | n/a | not returned | booked |
| 1455 | **16-20 Dec** | **£764** (from £877) | **191.00** | **bookable** (07:21:11Z) | **BOOKED (Airbnb, made 30 Nov)**; 1657 closed |
| 1455 | 16-19 / 17-20 / 15-19 / 14-17 / 18-20 Dec | £595 / £608 / £748 / £578 / £451 | 198.33 / 202.67 / 187.00 / 192.67 / 225.50 | bookable (07:19:42-07:21:23Z) | booked nights |
| 1455 | 6-9 / 7-10 / 7-9 / 8-10 Dec | £590 / £585 / £431 / £428 | 196.67 / 195.00 / 215.50 / 214.00 | bookable | open; 1657 sells 6-9 and 7-10 Dec at £480 |
| 1455 | 13-15 / 14-16 / 13-16 Dec | £422 / £422 / £575 | 211.00 / 211.00 / 191.67 | bookable | open; 1657 sells 13-16 Dec at £493 |
| 1455 | **any stay including a night from 20 Dec to 1 Jan** (19-22, 20-22, 20-23, 20-24, 21-24, 23-25, 23-26, 24-26, 24-27, 25-27, 26-28 Dec, 31 Dec-2 Jan) | n/a | n/a | **not returned (seventh day)** | 20-23 Dec open on 1657 (£603); 24-26 Dec and 27 Dec-3 Jan booked on 1657 |
| 1455 | **January: 4-7 / 8-10 / 11-14 / 15-17 / 22-24 / 25-28 Jan; 4-11 Jan** | £640 / £451 / £623 / £453 / £459 / £618; £1,185 (from £1,303) | 213.33 / 225.50 / 207.67 / 226.50 / 229.50 / 206.00; 169.29 | **bookable (new check)** | all open on 1657 too (£519 / min 3 / £517 / min 3 / min 3 / £524; £848) |

- **Is 1455 still selling 10-13 / 11-14 / 16-20 Dec? Yes,** at £601 / £597 / £764, unchanged since 28 Nov (16-20 Dec since 30 Nov). It needs **10-12 Dec and 16-19 Dec closed** (day 32).
- **Still closed from 20 Dec? Yes (seventh day), through at least the night of 1 Jan.** It is **open again in January** (from 4 Jan; 2-3 Jan NOT CHECKED). Whether a booking sits behind the 20 Dec-1 Jan closure: NOT VERIFIED (public pages only). If one does, 20-23 Dec, which is open on 1657 at £603, is a double-sale risk.
- 1455 asks 17-23% more than 1657 on the stays both sell: 6-9 Dec £590 vs £480 (+22.9%); 13-16 Dec £575 vs £493 (+16.6%); 4-7 Jan £640 vs £519 (+23.3%); 11-14 Jan £623 vs £517 (+20.5%); 25-28 Jan £618 vs £524 (+17.9%).
- Against today's band op, 1455's 10-13 Dec (£200.33) is +1.9%, 16-20 Dec (£191) is -16.9%, and 6-9 Dec (£196.67) is 0.0%. Its 4.69 (26) rating supports about -5% (`quality_premium(4.69, 4.83)` = -0.056). Positioning only: the action on 1455 is closing nights, not pricing.

## Priority 2: P12 Mile End, 2-4 Dec and 7-13 Dec (last week before the 13 Dec handback)
- **Quality:** `quality_premium(4.27, 4.875)` = **-0.15** (the cap). Ours is 4.27 from 15 reviews (unchanged). The comp median is 4.875 from 25 reviews (gap -10). **Supported: band median x 0.85-1.00.**
- **Booked next 30/60:** **63% / 82%** vs market 44% / 31%. `recommend` = mechanical **raise +10%** at both horizons (median stored-comp percentile P0). **Not adopted**, because:
  - the raise branch ignores a negative `quality_premium`;
  - the 3-4-night stays are inside the supported band;
  - nothing after 13 Dec can be sold.
- **Open nights:** **2-3 Dec (2 n, min 2)** and **7-13 Dec (7 n; min 3 on 7-11 Dec, min 2 on 12-13 Dec)**. 1 Dec lapsed (min 3). 4-6 Dec is booked (Booking.com, made 24 Nov).
- **13 Dec min 1? No.** 13 Dec has min 2 (override set 29 Nov 21:23:46Z), so 13-14 Dec (1 n) is not offered on Airbnb. 12-14 Dec sells at £538. Min stay belongs to the occupancy agent.

| Stay | Ours, Airbnb all-in £/n (30 Nov) | Room (PL = Smoobu; 30 Nov) | Band median (n), pctl, vs | Stored median (n), vs | Supported room £/n (vs today) | Market pctl |
|---|---|---|---|---|---|---|
| **2-4 Dec** | **251.50** (252.50) | 255/239 (246/250) | 254 (3), P33, **-1.0%** | 254 (1: 53017356), -1.0% | 212-249 (-14% to +1%) | **P65** |
| 2-3 Dec (1 n) | not offered (min 2) | 255 | 304.5 (2) | 284 (1) | | |
| **7-14 Dec (7 n, whole week, weekly 15% in)** | **210.57** (210.14; £1,474 struck from £1,707) | 234/233/224/238/262/285/254 | 333.43 (6) as computed, distorted by 29297702 £882.57 and 39790006 £912.86. Without them: **277.43 (4), -24.1%** | 210.71 (1: 1077363497194834681), -0.1% | n/a (band thin) | **P64** |
| **7-13 Dec (6 n)** | **213.33** (new; £1,280) | 234/233/224/238/262/285 | 298 (4), P0, **-28.4%** | 222.5 (1), -4.1% | n/a (band thin, n 4) | P64 |
| 7-10 Dec | 226.33 (231.33) | 234/233/224 (234/236/240) | 235 (9), P44, **-3.7%** | 235 (1), -3.7% | 203-239 (-12% to +4%) | P60 |
| 7-11 Dec | 215.25 (219.50) | 234/233/224/238 | 236.12 (8), P38, -8.8% | 228.75 (1), -5.9% | 217-255 (-7% to +10%) | |
| 8-11 Dec | 227.33 (233.00) | 233/224/238 | 242.67 (8), P38, -6.3% | 235 (1), -3.3% | 210-247 (-9% to +7%) | |
| 9-12 Dec | 234.67 (new) | 224/238/262 | 293 (6), P0, **-19.9%** | 275.5 (2), -14.8% | 256-301 (+6% to +25%) | |
| 10-13 Dec | 250.33 (new) | 238/262/285 | 276.33 (8), P50, -9.4% | 239.33 (3), +4.6% | 246-289 (-6% to +10%) | P67 |
| 10-14 Dec | 236.25 (232.00) | 238/262/285/254 | 233.25 (11), P55, **+1.3%** | 233.25 (3), +1.3% | 218-256 (-16% to -1%) | |
| 11-14 Dec | 254.33 (247.67) | 262/285/254 (258/271/246) | 276.83 (6), P50, -8.1% | 241.33 (3), +5.4% | 247-291 (-7% to +9%) | P71 |
| 12-14 Dec | 269.00 (260.50) | 285/254 (271/246) | 299 (4), P25, -10.0% | 247.5 (1), +8.7% | 255-300 (-6% to +11%) | |
| 11-13 / 13-14 Dec | not offered (min 3 on 11 Dec; min 2 on 13 Dec) | | 337.5 (3); 284 (3) | | | |

- **Is P12 in line with Mile End 2-beds? Yes, on every 3-4-night stay** (band -10% to +1%, n 6-11; stored -6% to +9%, n 1-3; market P60-P71).
  - Exceptions: **9-12 Dec -19.9%** (supported +6% to +25%), and the **6-7-night stays** (-24% to -28% vs a thin, high band of n 4, but level with the one stored comp at -0.1% / -4.1%).
- **Supported now: hold, plus about +10% on 9-11 Dec**, the nights inside the under-priced 9-12 Dec stay. That is roughly what removing Reyhan's extra -3% would do.
- **Reyhan's 30 Nov 23:42Z deepening (7-11 Dec -5% to -8%; 2-6 Dec -2% to -4%; 30 Nov-1 Dec -5% to -8%): for Corentin, confirm or revert.**
  - The comps do not call for it. Before it, P12 was already 0% to -13% vs the band on every stay (30 Nov report).
  - Going back to -5% on 7-11 Dec (+3.3% on the room) keeps 7-10 Dec at about -1% vs the band, still inside the quality range.
  - On 2-3 Dec, going back to -2% gives about +1% vs the band, at the ceiling.
  - **The evidence leans to revert on 7-11 Dec, and is neutral on 2-3 Dec.** The 1 Dec part has lapsed.

## Priority 3: P01 Bowsprit Point 18-20 Dec (blocked, before the 20 Dec handback)
- **Still blocked:** 18-19 Dec `Blocked`, room 276/273 (20 Dec 240), min 3. Not returned on Airbnb. (30 Nov-17 Dec is the handback gap block in policy and is not raised.)
- Comps today:
  - 18-20 Dec: stored **£397** (n 3; 30 Nov £377), band £366 (n 8).
  - 18-21 Dec: stored **£337.67** (n 7; £341), band £333.33 (n 15).
  - 19-21 Dec: stored £370 (n 3; £395), band £333.5 (n 7).
- **If reopened** at today's room plus £149 cleaning (a carried figure), before any Airbnb guest fee:
  - 18-20 Dec: £349.00/n, -12.1% vs stored and -4.6% vs band.
  - 18-21 Dec: £312.67/n, -7.4% vs stored and -6.2% vs band.
  - 19-21 Dec: £331.00/n, -10.5% vs stored and -0.7% vs band.
  - PriceLabs NL: P63 / P60.
- **Supported: about -2% vs the comp median** (`quality_premium(4.75, 4.81)` = -0.024, on only 4 reviews). If reopened, that is **about +4-7% on the room** against the band, and up to +15% against stored on 18-20 Dec (n 3).
- **For Corentin (carried):** the handback policy says "before the date, maximise revenue normally", but £789 of room nights (276 + 273 + 240) stay blocked.

## Priority 4: P09 Torrent Lodge
- The handback has passed (26 Nov). Nothing to position.
- Trend only: 18-20 Dec stored £168 (n 3), band £211.25 (n 6); 24-26 Dec stored £211.5 (n 3); 8-10 Dec band £121 (n 5).
- `quality_premium(5.0, 4.56)` = +0.15, on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (18-20 Dec blocked) | stored 337.67-397 (n 3-7) on 18-21 Dec | n/a (would be -7% to -12% stored, -1% to -6% band) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 40%/27% | raise-signal | **-2% vs median**; about +4-7% on the room if reopened |
| P04 (synced 1657...) | open: 6-9 Dec 160.00; 7-10 Dec 160.00; 13-16 Dec 164.33; 20-23 Dec 201.00; 4-7 Jan 173.00; 11-14 Jan 172.33; 25-28 Jan 174.67; 4-11 Jan 121.14. As sold: 144.90 / 162.34 / 173.56 | stored 199-268 (n 1-7); band op 137-231 (n 3-16) | P0 vs stored on every stay; band P20-P50 | 4.33 vs 4.83 | 12 vs 28 (-16) | -0.15 | 60%/38% vs 25%/17% | raise +10% (both) | **-15% to 0% vs band: 6-9 Dec about +10%; 7-10 / 13-15 Dec about +8-10%; 20-23 Dec hold; January hold** (-2% to -13% vs band, n 10-13) |
| P04 unsynced 1455... | 186-230 on 6 Dec-28 Jan, **incl. booked 10-13 Dec £200.33 and booked 16-20 Dec £191** | | | 4.69 | 26 | -0.056 | | | **close 10-12 Dec and 16-19 Dec now**; it is open again from 4 Jan, so map, close or unlist |
| P09 | handback passed | 121-248.5 (n 1-6) | n/a | 5.0 vs 4.56 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 43%/29% | raise-signal | nothing to sell |
| P12 | 2-4 Dec 251.50; 7-14 Dec 210.57 (7 n); 7-13 Dec 213.33; 3-4-night stays 215.25-269.00 | band 233-299 (week 277.43 cleaned, n 4); stored 210.71-275.5 | band P0-P55; stored P0-P100 (n 1-3) | 4.27 vs 4.875 | 15 vs 25 (-10) | -0.15 | 63%/82% vs 44%/31% | raise +10% (P0): **not adopted** | **-15% to 0% vs band: hold; about +10% on 9-11 Dec.** Reyhan's 30 Nov -8%: lean revert to -5% on 7-11 Dec |
| P15 | no listing of ours | reference only (8-10 Dec 135, n 1; 24-26 Dec 181, n 3; 18-20 Dec 160, n 3) | n/a | n/a vs 4.84 | n/a | n/a | n/a | n/a | reference only |
| P07 | blocked on purpose (policy); not analysed | | | | | | | | |

## Plan items in this batch (status 1 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 32).** 1455 still sells the booked 10-13 Dec (£601), 11-14 Dec (£597) and 16-20 Dec (£764), plus every sub-stay. Prices are unchanged since 28/30 Nov. Closed 20 Dec-1 Jan (seventh day). **Open again in January** on nights 1657 also sells. |
| a-reyhan-2011 / a-discount-cut | **P04 -5% on 6-26 Dec was changed to -2% by Reyhan at 30 Nov 23:44:54Z. Supported by the comps.** **New P12 deepening at 30 Nov 23:42Z** (7-11 Dec -8%, 2-6 Dec -4%, 30 Nov-1 Dec -8%): confirm or revert. The evidence leans revert on 7-11 Dec. |
| a-p04-dec-1611 | 6-9 Dec is -18.6% vs band op: about +10% supported. 7-10 and 13-15 Dec: about +8-10%. 20-23 Dec: hold. |
| P04 January | Hold: -1.6% to -12.9% vs band op (n 10-13), market P36-P46. The -8% override is not contradicted. Two-night weekends are closed by min 3 (occupancy agent). |
| a-p12-trim | Closed by evidence (30 Nov); still holds. 9-12 Dec is under the band (-19.9%). |
| t-p01-1820block | **Not fixed** (still `Blocked`). For Corentin. |
| P04 comp set | **Fixed:** 1733027244747346716 and 1387112821878102742 are active (returned on January stays). 7 of 7 comps are live. |

## Critical / high findings
- **CRITICAL: the P04 unsynced 1455 still sells both booked stays (day 32).** 10-13 Dec £601, 11-14 Dec £597 and 16-20 Dec £764 are bookable (checked 1 Dec 07:20-07:21Z), with prices unchanged since 28/30 Nov. 1455 is closed for nights from 20 Dec to 1 Jan, but **is open again in January** (4-7 Jan £640, 11-14 Jan £623, 25-28 Jan £618) on nights 1657 also sells.
- **HIGH (confirm or revert): Reyhan deepened P12 again at 30 Nov 23:42Z.** 7-11 Dec went from -5% to -8%, 2-6 Dec from -2% to -4%, 30 Nov-1 Dec from -5% to -8%. P12 was already inside the supported band on every 3-4-night stay. Now 7-10 Dec is -3.7% and 2-4 Dec -1.0% vs band; only 9-12 Dec is under it (-19.9%). This runs against "cut PriceLabs discounts".
- **HIGH: P04 6-16 Dec is still under what quality supports.** 6-9 Dec is £160/n vs band op £196.67 (n 5, -18.6%). 7-10 Dec is -16.3% (n 8). 13-16 Dec is -16.4% (n 7). That supports about +8-10%. Reyhan's 30 Nov change to -2% (from -5%) was supported and closed about a third of the gap.
- **MEDIUM (for Corentin, carried): P01 18-20 Dec is still blocked.** Reopened at today's prices, it would be 1-6% below the band and 7-12% below stored comps. £789 of room nights are held.

## Comp tables
Airbnb all-in £/night, including cleaning and fees, checked 2026-12-01 07:19:19-07:40:06Z.
- "30 Nov x" = the same comp and stay on 30 Nov, where the two differ by more than £1.
- `*` = found by the 0.3 km second pass.
- "–" = not returned in the wide search or the 0.3 km box (booked or unavailable).
- "(earlier read)" = km from an earlier day.
- "Band median" is the op-collapsed band. For P12 7-14 Dec it includes two placeholder-like listings; without them it is 277.43 (n 4).
- Full source for every row: `data/snapshots/2026-12-01/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Each row carries the stay, guests, basis, check time and search URL.
- Cancellation policy: NOT CHECKED. Differentiators come from listing-page reads on 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | 253.33 | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 394 | – | 729 | 529 (30 Nov 555) | 682 (30 Nov 677) | 742* (30 Nov 709) | 455 (30 Nov 540) | 397 (30 Nov 377) | 589 | 376.33 (30 Nov 383) | 370 (30 Nov 395) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.44 (168) | none listed | – | – | – | – | – | – | 215.5 (30 Nov 191.5) | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.84 (58) | Lift | – | – | – | – | – | – | – | – | – | 337.67 (30 Nov 341) | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | 382.67 | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | 404 | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | – | – | 350 | 332.5 | 324 | 332 | 334.5 | 362.5 | 333.67 | 333.5 |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | 335 | – | – | – | – | 335 | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | 360 | – | 729 | 601.5 | 590 | 539.5 | 539.5* | 528 | 545.5 | 524 | 534 |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.91 (54) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | 281 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **377** (4) | n/a (0) | **729** (2) | **529** (3) | **590** (3) | **437.25** (4) | **393.5** (4) | **397** (3) | **545.5** (3) | **337.67** (7) | **370** (3) |
| **Band median (n)** | | | | | 328.25 (14) | 310 (1) | 726.75 (4) | 529 (5) | 390 (7) | 335 (9) | 332 (7) | 366 (8) | 545.5 (5) | 333.33 (15) | 333.5 (7) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 2 Dec-3 Dec | 6 Dec-9 Dec | 6 Dec-10 Dec | 7 Dec-10 Dec | 7 Dec-9 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 11 Dec-13 Dec | 12 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 23 Dec-26 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 8 Jan-10 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 227.67 (30 Nov 235.33) | – | 235.33 (30 Nov 243.33) | 248 (30 Nov 253.75) | 260.25 | 259.67 | 268.33 | – | – | – | – | – | 268.33 | – | – | 236 | – | – | 236 | – |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | – | 225 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 225 | 202.57 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 5.0 (28) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 133 | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | 237.5 | – | – | – | – | – | – | – | 263.5 | – | 223.33 | 223.75 | 231.67 | 225* | – | 225 | – | – | – | – | – | – | 262.5* | 265* | 267.5 | – | 273.33 | – | – | – | – | – | – | – | 248.33 | 250 | 248.33 | 250 | 250 | 248.33 | 197.57 |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | 222 | – | – | – | – | 228 | 222 | 222 | – | – | – | – | 222 | 222 | – | – | – | 222 | – | – | 222 | 222 | 222 | 222* | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | – | 207 | 199 | 199 | 199 | 199 | 199 | 189.43 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.83 (29) | Parking (in name) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 187 | 168 | – | – | 168 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | 204 | – | – | – | – | – | – | – | – | – | 187.33 (30 Nov 190.33) | 179 (30 Nov 182) | 187.33 (30 Nov 190.33) | 204 | 201.33 | 214.5 (30 Nov 216) | 225 | – | 192.5 | 205.33 | 216 | 199.33 | 216 | 199.33 | – | – | – | – | – | – | – | – | – | – | 185.33 | 217 | – | – | – | 185.33 | 155 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **421** | **160** | **148** | **160** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **164.33** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **201** | **190.5** | **202.33** | not bookable | not bookable | **173** | not bookable | **172.33** | not bookable | not bookable | **174.67** | **121.14** |
| 1455876748739910219 (unsynced, ours) | | | | | **214** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | not bookable | **196.67** | **186** | **195** | **215.5** | **200.33** | **219** | **222.5** | not bookable | **188.5** | **199** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **213.33** | **225.5** | **207.67** | **226.5** | **229.5** | **206** | **169.29** |
| **Comp median (n)** | | | | | **222** (3) | **225** (1) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | **222** (1) | **222** (1) | **263.5** (1) | n/a (0) | **205.33** (2) | **201.38** (2) | **222** (3) | **222** (3) | **201.33** (1) | **219.75** (2) | **225** (1) | **222** (1) | **192.5** (1) | **205.33** (1) | **219** (2) | **222** (3) | **222** (3) | **228.67** (4) | **248** (3) | **241.12** (2) | **259.67** (3) | **245.16** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | n/a (0) | **268.33** (1) | **216** (4) | **217** (5) | **225** (5) | **225** (3) | **225** (3) | **199** (7) | **193.5** (4) |
| **Band median (n)** | | | | | 201.75 (8) | 225 (1) | n/a (0) | 209.25 (2) | 203.75 (4) | 219 (4) | 222 (3) | 199.75 (2) | 214 (3) | 230 (1) | 196.67 (5) | 190 (5) | 191.17 (8) | 190.5 (7) | 196.67 (3) | 217.5 (4) | 190.5 (2) | 222 (1) | 190 (3) | 196.67 (3) | 201.75 (6) | 196.67 (7) | 200.75 (6) | 193.5 (6) | 227.88 (6) | 229.75 (4) | 222 (7) | 231 (4) | 222 (3) | 222 (3) | 222 (3) | 206.83 (6) | 193.5 (4) | 200 (5) | 175.83 (10) | 176 (9) | 197.83 (10) | 182 (8) | 178.25 (10) | 181.67 (13) | 137.43 (16) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | P0 (-22.1%) | P0 (-26.5%) | P0 (-27.9%) | – | – | – | – | – | – | – | – | P0 (-26.0%) | – | – | – | – | – | – | – | P0 (-9.5%) | P0 (-14.2%) | P0 (-8.9%) | – | – | P0 (-19.9%) | – | P20 (-23.4%) | – | – | P28 (-12.2%) | P0 (-37.4%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | – | – | – | – | – | – | 166.5 (30 Nov 165) | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | 210 (30 Nov 203) | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | 248.5 | 248.5 | – | 248.5 | 248.5 | 248.5 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.27 (22) | none listed | – | – | – | 226 | 211.5 | 192 | – | – | 231 |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 (earlier read) | 3 | 4.75 (16) | Skyline view/balcony | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **248.5** (1) | **248.5** (1) | n/a (0) | **237.25** (2) | **211.5** (3) | **220.25** (2) | **168** (3) | **168** (3) | **231** (1) |
| **Band median (n)** | | | | | 121 (5) | 248.5 (1) | 258 (2) | 235.5 (5) | 210.75 (6) | 135 (5) | 193 (8) | 211.25 (6) | 250 (2) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 2 Dec-4 Dec | 2 Dec-3 Dec | 7 Dec-14 Dec | 7 Dec-13 Dec | 7 Dec-10 Dec | 7 Dec-11 Dec | 8 Dec-11 Dec | 9 Dec-12 Dec | 10 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 11 Dec-13 Dec | 12 Dec-14 Dec | 13 Dec-14 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | – | 347.5 | 347.5 | 347.5 | 347.5 | 297.5 | 247.5 | 347.5 | – | – | 210.71 | 222.5 | 235 | 228.75 | 235 | 235 | 235 | 228.75 | 235* | 247.5 | 247.5 | – |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 316 | 340.33 | 330.25 | 352 | – | – | – |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 239.33 | 233.25 (30 Nov 229.25) | 241.33 (30 Nov 235.33) | – | – | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 (earlier read) | 6 | 4.94 (16) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | 254 | 284 | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1035 | 1048.5 (30 Nov 1045.5) | 1048.5 (30 Nov 1045.5) | 1035 | 1036 | 1035 | 1035 | 1035 | 1043 | 882.57 (30 Nov 879.29) | 1034.17 | 1032.33 | 1031 | 1032.33 | 1041.33 | 1041.33 | 1037.75 (30 Nov 1031) | 1041.33 (30 Nov 1032.33) | 1048.5 | 1035 | 1043 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | – | – | – | – | – | 290.5 (30 Nov 282) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **251.5** | not bookable | **210.57** | **213.33** | **226.33** | **215.25** | **227.33** | **234.67** | **250.33** | **236.25** | **254.33** | not bookable | **269** | not bookable |
| **Comp median (n)** | | | | | **247.5** (1) | n/a (0) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **294** (2) | **247.5** (1) | **347.5** (1) | **254** (1) | **284** (1) | **210.71** (1) | **222.5** (1) | **235** (1) | **228.75** (1) | **235** (1) | **275.5** (2) | **239.33** (3) | **233.25** (3) | **241.33** (3) | **247.5** (1) | **247.5** (1) | n/a (0) |
| **Band median (n)** | | | | | 249 (10) | 372.5 (1) | 372 (8) | 314 (13) | 311.5 (15) | 279.5 (11) | 290.75 (12) | 313 (7) | 317.5 (10) | 254 (3) | 304.5 (2) | 333.43 (6) | 298 (4) | 235 (9) | 236.12 (8) | 242.67 (8) | 293 (6) | 276.33 (8) | 233.25 (11) | 276.83 (6) | 337.5 (3) | 299 (4) | 284 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | P0 (-1.0%) | – | P0 (-0.1%) | P0 (-4.1%) | P0 (-3.7%) | P0 (-5.9%) | P0 (-3.3%) | P0 (-14.8%) | P67 (+4.6%) | P67 (+1.3%) | P67 (+5.4%) | – | P100 (+8.7%) | – |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | – | – | 195.5 | 183 | 170.5 | 170.5 | 195.5 | 183 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 135 | – | – | – | – | 135 | 135 | 160 | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 (earlier read) | 4 | 4.71 (14) | Lift/Paid parking | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | – | – | 181 | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (205) | Garden view/Lift/Paid parking off/Superhost | – | – | – | 140.5 | 143 | 145.5 | 145.5 | 145.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **135** (1) | n/a (0) | n/a (0) | **168** (2) | **181** (3) | **145.5** (3) | **145.5** (3) | **160** (3) | **183** (1) |
| **Band median (n)** | | | | | 148.25 (2) | n/a (0) | 259.75 (2) | 175 (5) | 181 (7) | 176.25 (8) | 160.25 (6) | 155 (4) | 179 (4) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb only).
- **1455's own calendar and bookings: NOT VERIFIED.** Only public search pages were read.
  - The 20 Dec-1 Jan closure is unexplained. 2-3 Jan was not checked.
  - That the 10-13 and 16-20 Dec bookings sit on 1657 is inferred from Smoobu (3562176) plus 1657 being closed. It was not read from the Airbnb host side.
- **Comp "asks" are not achieved rates.** Stored-comp coverage is thin on key stays: P04 20-23 Dec n 1; P12 week stays n 1 (band n 4); P12 2-4 Dec n 1.
- **Why the P12 7-11 Dec room did not fall the full 3% after the -8% override** (7 Dec unchanged at 234; 12 Dec +14): engine movement, NOT VERIFIED (pricelabs agent). The default-vs-final gaps on P04 (-6% to -21%) are also unexplained.
- **The as-sold all-in** is room + cleaning from Smoobu. The host-only fee is inferred from the 1657 card check (£480 vs £479.4) and is NOT VERIFIED on the bookings. The 4-11 Jan weekly card (£848) was not reconciled to room x 0.765 x 0.85 + cleaning.
- Who set P04's January -8% (9 Nov 21:27Z): not checked today (outside the log window).
- **Comps not returned on any stay today** (kept, inactivity NOT VERIFIED): P01 852256049507701872; P09 958156921765583815; P12 1670196516322802487 (eighth day); P15 1371771992549776701, 1444741453093610023, 1528442618668335413.
- P01 cleaning fee £149 is carried, not re-read.
- P04 31 Dec-2 Jan and 23-26 Dec have no stored comp returned (n 0).
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from the 25 Oct-15 Nov reads).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01) or 2-3BR (P12). These are market bands, not like-for-like.
