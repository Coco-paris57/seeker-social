# Competitor positioning: EAST batch (D = 2026-11-30)

Batch: P01, P04, P07, P09, P12, P15.
- **P07** is blocked on purpose (policy `intentional_blocks`). Not analysed.
- **P15** has no listing of ours. Reference only.
- Nights after a handback are not inventory (policy `handbacks`: P01 last night 20 Dec, with 30 Nov-17 Dec inside the handback block set; P09 26 Nov, passed; P12 13 Dec). P09 and P12 Christmas stays are comp trend only.

**Method** (same as 26-29 Nov; scripts copied from scratchpad `east29/bin` to `east30/bin`; only dates, paths and the stay list changed)
- **Comp ids:** the same set as 29 Nov (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced today.**
  - P04 1733027244747346716 and 1387112821878102742: not returned on any of 40 stays (1 Dec-4 Jan), **eleventh day**. The 0.3 km box checks had 0 errors. Kept; inactivity NOT VERIFIED. P04 still has 5 live comps (below the 6 minimum).
  - Not returned on any stay today, kept as booked: P01 852256049507701872; P09 958156921765583815; P12 1670196516322802487 (seventh day); P15 1371771992549776701, 1528442618668335413, 1444741453093610023.
  - P12 29297702 still shows a placeholder-like price (£1,031-1,061/n; £879.29/n on 7-14 Dec). Kept out of the stored medians.
- **Access:** public Airbnb search pages. 90 wide searches with pagination, 0 failures (07:22:46-07:43:37Z). Then 583 comp/stay checks in a 0.3 km box (to 07:45:33Z): 4 hits, 0 errors. Box sizes: 2.5 km P04, 1.8 km P09, 1.3 km the rest. Search party 4 for 2BR, 3 for 1BR. **Booking.com: NOT CHECKED.**
- **Price basis = what guests see:** the Airbnb all-in total / nights, after discounts, with cleaning and Airbnb fees **included**; no separate taxes are shown. Ours are priced the same way. PriceLabs/Smoobu (`prices.csv` 30 Nov) are **room only, cleaning excluded**. Stays of 7+ nights include the 15% weekly discount (policy).
  - Check on the P04 card: 1657 20-23 Dec shows £584. Smoobu room 194+192+191 = £577; 0.765 x 577 + £142 cleaning = £583.4. So the card total equals what the host is paid before commission (host-only fee), and an as-sold "room + cleaning" is like-for-like with comp card totals.
- **Stays (same dates for comps and us):** midweek **1-3 Dec**; next Fri-Sun **4-6 Dec**; 30 days out **30 Dec-1 Jan** (was 29-31 Dec); trend 18-20, 20-22, 23-25, 24-26, 25-27, 26-28 Dec.
  - P04: 31 extra stays. New today: **16-20 Dec** (as sold), 13-15, 14-16 and **20-24 Dec** (the open 13-15 and 20-23 Dec runs). Dropped: 30 Nov-2 Dec (arrival today).
  - P12: 12 extra stays. New: **1-4 Dec**, 12-14, 13-14 Dec. Dropped: the three 30 Nov arrivals.
  - P01: 18-20, 18-21, 19-21 Dec.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews, inside the radius. Ours and anything over £1,000/n are excluded. P04's 1531... operator units count as one ("op").
- **"Supported room"** = band median x 0.85-1.00 (the `quality_premium` range), converted back to room with each stay's own Airbnb all-in / room ratio. Approximate.
- **Data written:** `data/snapshots/2026-11-30/comps.csv` was absent at 07:24Z. Under `flock` on `.comps.csv.lock` I copied it forward from 29 Nov (34,902 records, byte-identical, `filecmp`). At 07:47Z, under the same lock, I **appended 1,353 rows**: 665 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with a blank price), 483 `east-refband` (`Pxx:band`), 205 `east-ours` (`Pxx:ours`: Airbnb all-in rows incl. 1455, PriceLabs room rows, and 3 P04 **AS SOLD** rows for 10-13, 16-20 and 24-27 Dec from `reservations.csv`). The file had 38,777 records after the append (other agents also write to it). All rows have 11 columns. No guest data is in any row.
- **PriceLabs (read-only, strictly one call at a time, 6 calls):** (1) `get_listing_date_overrides` P04 30 Nov-10 Jan; (2) `get_listing_date_overrides` P12 30 Nov-14 Dec; (3) `get_user_logs` (listing; P01, P04, P09, P12; 28-30 Nov); (4-6) `get_neighbourhood_data` detail for P12, P04, P01 (saved to scratchpad `east30/dl/nd_*_detail.json`). All returned 200.
- **Smoobu: not called.** Prices come from `prices.csv` and reservations from `reservations.csv` (30 Nov).

## What changed since 29 Nov (this batch)
**1. CRITICAL (day 31 of t-p04-doublebook): the unsynced P04 Airbnb 1455876748739910219 now sells TWO booked stays: 10-13 Dec, and the newly booked 16-20 Dec.**
- Both new bookings are on the synced 1657859794156786222. Smoobu records them on 3562176, which is the listing synced to 1657. On Airbnb, 1657 is closed on every stay that touches 16-19 Dec (14-17, 14-22, 15-19, 16-19, 17-20, 19-22 Dec) or 24-26 Dec (23-26, 23-27, 24-27, 20-26, 20-27 Dec). On 29 Nov it was open on all of them.
- **1455 is bookable on the 16-20 Dec nights** (wide search, 30 Nov 07:23:11-07:25:20Z): **16-20 Dec £764**, 16-19 Dec £595 (from £678), 17-20 Dec £608, 15-19 Dec £748, 14-17 Dec £578, 18-20 Dec £451. 1455 could not have taken 16-20 Dec, because it is still selling those nights.
- **10-13 Dec is still open on 1455:** 10-13 Dec £601, 10-12 Dec £438, 11-13 Dec £445, 10-14 Dec £754, 11-14 Dec £597. **Every 1455 price is the same as on 28 and 29 Nov, to the pound.** Nothing on 1455 has been touched.
- **24-27 Dec is not exposed on 1455.** It is still closed from the night of 20 Dec (sixth day): it is not returned on 19-22, 20-23, 21-24, 20-24, 23-26, 24-27 Dec or any Christmas default stay.
- **So 1455 now needs 10-12 Dec and 16-19 Dec closed.** 24-26 Dec is already closed there.

**2. P04 sold both Christmas-week stays on 1657 at the old, deeply discounted prices.** See "As sold vs comps" below: 16-20 Dec sold at -39% and 24-27 Dec at -26% vs the band. After the sales, the engine re-priced the booked nights to 183-198 and 199, and lifted the open 20-23 Dec nights.

**3. A correction to the dispatcher note: P04 20-23 Dec went UP 32.6%, not down.** Room 146/145/145/150 became **194/192/191/199** (`prices.csv` 29 Nov vs 30 Nov). The 1657 card for 20-23 Dec went from £476 to **£584** (+22.7%), and 21-24 Dec from £479 to £588. The overnight cuts were on 6-9 Dec (151/151/153/150 to **141/143/144/141**, -6.6%; card 6-9 Dec £491 to £470), 1-5 Dec and 10-14 Dec. 15 Dec rose (136 to 146). The P04 overrides are identical to 29 Nov (the 27 Nov -5% on 6-26 Dec is still live), and there is no P04 log entry. So these moves came from the engine, most likely its reaction to the two bookings. The cause is NOT VERIFIED (pricelabs agent).

**4. NEW Reyhan edits on P12, 29 Nov 21:23Z** (`get_user_logs`; this explains P12's evening refresh):
- 21:23:28Z: **30 Nov-1 Dec -5%, min 3** (was -2%, min 2).
- 21:23:40Z: **7-11 Dec -5%, min 3** (7-10 Dec was -2% min 2; 11 Dec was min 3 with no price).
- 21:23:46Z: **12-13 Dec min 2, no price change** (was min 3).
- Effect on the room: 1 Dec 234 to 228; 7-11 Dec 240/243/246/247/271 to **234/236/240/241/258**; 12-13 Dec 270/244 to 271/246. Airbnb: 7-14 Dec £1,498 to **£1,471**; 7-10 Dec £708 to £694.
- **Min 3 on 1 Dec closes the default midweek 1-3 Dec on Airbnb** (not returned). The only arrival left on 1 Dec is 1-4 Dec (£704), which is exactly the 3 nights before the 4 Dec booking.
- No other new entries for P01, P04 or P09 on 28-30 Nov.

**5. Comps mostly held.** 124 of 152 like-for-like comp/stay prices are within £1 of 29 Nov. The real moves of £10 or more (excluding 29297702's placeholder churn):
- P01 41905186 is down £10-32 on 20-27 Dec (25-27 Dec 587 to 555).
- P01 1316210326145130709 18-21 Dec 376.33 to 341; P01 1418178473526356202 1-3 Dec 390 to 367.5.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 30 Nov)
These are market bands, not comps. "Ours" = the PriceLabs room price (`final_price` = `prices.csv`), or the as-sold room per night where stated. Compsets: P12 NL 2-3BR (130); P04 NL 1-3BR (184); P01 NL 1-3BR (284). Basis "Host-only fee"; horizon not stated. Percentiles are interpolated.

| Ref | 2BR summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 30 Nov) | Ours vs daily market (stay average P25/P50/P75/P90) |
|---|---|---|---|
| P12 | 162/203/234/290 (116) | 63% / 82% vs 43% / 31% | **1-4 Dec £241.33 (168.0/212.0/261.7/306.7): P65**; **7-14 Dec £246.57 (172.4/216.9/267.9/320.3): P65** (29 Nov P67); 7-10 Dec £236.67: P63; 11-14 Dec £258.33: P67 |
| P04 | 142/174/210/247 (90) | 60% / 38% vs 25% / 17% (29 Nov 37% / 28%) | **AS SOLD: 16-20 Dec room £109.40/n vs P25 132.5 (P50 157.2): below P25. 24-27 Dec room £115.00/n vs P25 139.7 (P50 172.3): below P25.** 10-13 Dec £126.22 vs P25 128.3: below P25. Open: **6-9 Dec £142.67: P42**; **13-16 Dec £146.67: P44**; **20-23 Dec £192.33: P67**; 20-24 Dec £194: P68 |
| P01 | 217/260/333/440 (143) | 100% / 100% vs 39% / 27% | **18-20 Dec (blocked) £275 (199.0/231.0/311.5/446.5): P64**; 18-21 Dec £264.33: P60 |

- P04 default vs final: 6-9 Dec £185.7 vs £142.7 (-23%); 13-16 Dec £192.7 vs £146.7 (-24%); 20-24 Dec £214.2 vs £194.0 (-9%). The -5% override explains only part of the gap. NOT VERIFIED (pricelabs agent).
- P12 default vs final: 1-4 Dec £179.0 vs £241.3 (+35%); 7-14 Dec £223.0 vs £246.6 (+11%).

## Priority 1: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) is 4.33 from 12 reviews (unchanged); the comp median is 4.83 from 27 reviews (gap -15). **Supported: -15% to 0% vs band median.**
- Booked next 30/60: **60% / 38%** vs market 25% / 17%. `recommend` = **raise +10%** at both horizons (median comp percentile P0).
- Open nights now: 2 Dec (1 n, +200%, deprioritised), **6-9 Dec (4 n)**, **13-15 Dec (3 n, min 3)**, **20-23 Dec (4 n, min 3)**.

### As sold vs what comps asked for the same stays (asked)
Comp asks are the Airbnb card totals on 30 Nov 07:23Z for the same check-in/check-out. They are asking prices of listings still open, not achieved rates. The sale was made on 30 Nov (16-20 Dec) and 29 Nov (24-27 Dec).

| Stay | As sold (Airbnb, on 1657) | All-in £/n | Room £/n | Stored comps (n), vs | Band op median (n), vs | Pctl | Our 1455 asks | Market (room) |
|---|---|---|---|---|---|---|---|---|
| **16-20 Dec (4 n)** | £437.58 room + £142 cleaning = **£579.58** (made 30 Nov) | **144.90** | 109.40 | 1193087690344044898 260.25; 593405916827094880 222.00. Median **241.12 (2), -39.9%** | **237.5 (3), -39.0%** | **P0** (stored and band) | £764 (191.00/n), +31.8% over the sale | below P25 (132.5) |
| **24-27 Dec (3 n)** | £345.01 room + £142 cleaning = **£487.01** (made 29 Nov) | **162.34** | 115.00 | 1193087690344044898 **268.33 (1), -39.5%** | **220.0 (4), -26.2%** (band all 243.33, n 5) | **P0** | not offered (closed from 20 Dec) | below P25 (139.7) |
| 10-13 Dec (3 n, carried) | £378.67 + £142 = £520.67 (made 27 Nov) | 173.56 | 126.22 | 1601606251010507286 202.33 (1), -14.2% | 196.67 (3), -11.7% | P0 | £601 (200.33/n) | below P25 (128.3) |

- **Left on the table (ESTIMATE, guest-paid totals before Airbnb commission):** "supported" = band op median x 0.85-1.00 x nights.
  - 16-20 Dec: £807.50-£950.00 vs £579.58 sold, so **£227.92-£370.42**.
  - 24-27 Dec: £561.00-£660.00 vs £487.01 sold, so **£73.99-£172.99**.
  - **Both: £301.91-£543.41.** Cross-checks: our own 1455 asks £764 for 16-20 Dec (+£184.42). PriceLabs' own post-sale room (183/185/190/198; 199 x 3) on the same 0.765 layer plus £142 cleaning gives £720.34 and £598.71 (+£140.76 and +£111.70; £252.46 combined).
  - Even the bottom of the quality range (band op x 0.85) was £56.98/n above what sold on 16-20 Dec (£201.88 vs £144.90) and £24.66/n above it on 24-27 Dec (£187.00 vs £162.34). Every specialist had flagged 13-26 Dec as 17-40% under comps; Reyhan's -5% on 6-26 Dec was live when both sold.
  - Commission: £89.83 on £579.58 is 15.5%. £94.09 on £487.01 is 19.3%, which does not match 15.5% and is NOT EXPLAINED here (channel agent).

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)

| Listing | Stay | Airbnb total | £/n all-in | Status (checked 30 Nov) | Our nights (1657; `reservations.csv` 30 Nov) |
|---|---|---|---|---|---|
| **1455 (unsynced, 4.69 (26))** | **16-20 Dec** | **£764** | **191.00** | **bookable** (wide 07:23:22Z) | **BOOKED (Airbnb, made 30 Nov)**; 1657 closed |
| 1455 | **16-19 / 17-20 / 15-19 / 14-17 / 18-20 Dec** | £595 (from £678) / £608 / £748 (from £858) / £578 (from £659) / £451 | 198.33 / 202.67 / 187.00 / 192.67 / 225.50 | bookable (07:23:11-07:25:20Z) | 16-19 Dec booked |
| 1455 | **10-13 Dec** | **£601** (from £686) | **200.33** | **bookable** (07:24:13Z) | **BOOKED (Airbnb, made 27 Nov)**; 1657 closed |
| 1455 | 10-12 / 11-13 / 10-14 / 11-14 Dec | £438 / £445 / £754 / £597 | 219.00 / 222.50 / 188.50 / 199.00 | bookable | 10-12 Dec booked; 13 Dec open |
| 1455 | 12-13 Dec (1 n) | n/a | n/a | not returned | booked |
| 1455 | 6-9 / 6-10 / 7-10 Dec | £590 / £744 / £585 | 196.67 / 186.00 / 195.00 | bookable | open; 1657 sells at £470 / £578 / £470 |
| 1455 | 13-15 / 14-16 / 13-16 Dec | £422 / £422 (from £476) / £575 | 211.00 / 211.00 / 191.67 | bookable | open; 1657 sells 13-16 Dec at £479 (2-night stays are below its min 3) |
| 1455 | **any stay including the night of 20 Dec or later** (19-22, 20-23, 20-24, 21-24, 23-26, 24-27, 20-26, 20-27 Dec, Christmas defaults) | n/a | n/a | **not returned (sixth day)** | 20-23 Dec open on 1657 (£584); 24-26 Dec booked on 1657 |

- **Is 1455 still selling 10-13 / 11-14 Dec? Yes,** at £601 and £597, unchanged since 28 Nov.
- **Does 1455 now need 16-20 Dec blocked? Yes.** It sells 16-20 Dec at £764 and every sub-stay of it. **24-27 Dec: no action needed on 1455** (closed from 20 Dec).
- **Is it still closed from 20 Dec? Yes,** for the sixth day. Whether it holds a booking from 20 Dec: NOT VERIFIED (public pages only). If it does, 20-23 Dec, which is open on 1657, is a double-sale risk too.
- 1455 asks 20-25% more than 1657 on the stays both sell: 6-9 Dec £590 vs £470 (+25.5%); 7-10 Dec £585 vs £470 (+24.5%); 13-16 Dec £575 vs £479 (+20.0%).

### Open December stays (Airbnb cards, 30 Nov)

| Stay | Ours, 1657 all-in £/n (29 Nov) | Room (PL = Smoobu; 29 Nov) | Stored median (n), vs | Band op median (n), vs | Pctl in band | Supported room £/n (vs today) | Market pctl |
|---|---|---|---|---|---|---|---|
| **6-9 Dec** | **156.67** (163.67) | 141/143/144 (151/151/153) | 222 (3), -29.4% | 209.33 (6), **-25.2%** | P33 | **162-191 (+14% to +34%)** | P42 |
| 6-10 Dec | 144.50 (151.25) | 141/143/144/141 | 222 (3), -34.9% | 206 (6), -29.9% | P0 | 172-203 (+21% to +43%) | |
| **7-10 Dec** | **156.67** (163.33) | 143/144/141 | 222 (3), -29.4% | 196.67 (7), **-20.3%** | P29 | **152-179 (+7% to +26%)** | P42 |
| **13-16 Dec** | **159.67** (161.33) | 149/145/146 (158/152/136) | 222 (3), -28.1% | 196.67 (7), **-18.8%** | P29 | **154-181 (+5% to +23%)** | P44 |
| 13-15 / 14-16 Dec (2 n) | not offered (min 3) | 149/145; 145/146 | 219 (2); 222 (3) | 204 (6); 210 (7) | | | |
| **20-23 Dec** | **194.67** (158.67) | **194/192/191** (146/145/145) | 222 (1), -12.3% | 226 (2), **-13.9%** | P0 | **190-223 (-1% to +16%)** | **P67** |
| 21-24 Dec | 196.00 (159.67) | 192/191/199 | 222 (1), -11.7% | 218 (5), **-10.1%** | P20 | 183-216 (-5% to +11%) | |
| **20-24 Dec (4 n)** | **184.00** (new; struck from £841) | 194/192/191/199 | 222 (1), -17.1% | 226 (2), -18.6% | P0 | 203-238 (+4% to +23%) | P68 |

- **20-23 Dec: hold, or about +5% at most.** After the engine's +32.6% the stays sit -10% to -19% vs band op (n 2-5), inside the supported -15% to 0%. The supported range is -5% to +23% depending on the stay. The evidence is thin (stored n 1).
- **13-15 Dec: about +10%** (supported +5% to +23%; -18.8% vs band op, n 7; market P44).
- **6-9 Dec: about +20%** (supported +14% to +34%). The engine cut it another 6.6% overnight, which moved it further below the band (-25.2%; 29 Nov -21.8%). **7-10 Dec: about +12%** (supported +7% to +26%).
- `recommend` gives +10% at both horizons. 13-15 and 20-23 Dec are in line with it. 6-9 Dec is about twice the formula step because the comp gap is about 2x.
- **Reyhan's -5% on 6-26 Dec is still live** and now sits on the 6-9 and 13-15 Dec nights, which are -19% to -25% under the band. For Corentin: confirm or revert (carried). The evidence says revert.
- 2 Dec (1 n, +200% min 1, deprioritised): £417 vs band op £230 (n 3). Reported only.

## Priority 2: P12 Mile End, 1-3 Dec and 7-13 Dec (last week before the 13 Dec handback)
- **Quality:** `quality_premium(4.27, 4.875)` = **-0.15** (cap). Ours is 4.27 from 15 reviews (unchanged); the comp median is 4.875 from 25 reviews (gap -10). **Supported: band median x 0.85-1.00.**
- Booked next 30/60: **63% / 82%** vs market 43% / 31%. `recommend` = mechanical **raise +10%** at both horizons (median comp percentile P0). **Not adopted:** the raise branch ignores a negative `quality_premium`, every stay is already inside the supported band, and nothing after 13 Dec can be sold.
- Open nights: **1-3 Dec (3 n; min 3 on 1 Dec, min 2 on 2-3 Dec)** and **7-13 Dec (7 n; min 3 on 7-11, min 2 on 12-13)**. 4-6 Dec is booked (Booking.com, made 24 Nov).

| Stay | Ours, Airbnb all-in £/n (29 Nov) | Room (PL = Smoobu; 29 Nov) | Band median (n), pctl, vs | Stored median (n), pctl, vs | Supported room £/n (vs today) | Market pctl |
|---|---|---|---|---|---|---|
| 1-3 Dec (midweek default) | **not bookable** (29 Nov £246): min 3 on 1 Dec | 228/246 (234/245) | 262 (5) | 254 (3) | n/a | |
| **1-4 Dec (3 n)** | **234.67** (new; £704 struck from £802) | 228/246/250 | 264 (7), P29, **-11.1%** | 269.33 (3), P0, -12.9% | 231-271 (-4% to +12%) | **P65** |
| 2-4 Dec | 252.50 (251.50) | 246/250 (245/249) | 259.5 (4), P25, -2.7% | 268 (2), P0, -5.8% | 217-255 (-13% to +3%) | |
| **7-14 Dec (7 n, whole week)** | **210.14** (214.00; £1,471 struck from £1,704) | 234/236/240/241/258/271/246 = £1,726 (£1,761) | 285.57 (7) as computed, distorted by 29297702 £879.29 and 39790006 £912.86. Without them: **278.43 (5), -24.5%** | 210.71 (1: 1077363497194834681), P0, -0.3% | n/a (band thin) | **P65** |
| 7-10 Dec | 231.33 (236.00) | 234/236/240 (240/243/246) | 235 (9), P44, **-1.6%** | 235 (1), P0, -1.6% | 204-240 (-14% to +2%) | P63 |
| 7-11 Dec | 219.50 (224.25) | 234/236/240/241 | 236.12 (8), P38, -7.0% | 228.75 (1), P0, -4.0% | 217-256 (-9% to +8%) | |
| 8-11 Dec | 233.00 (238.00) | 236/240/241 | 250.33 (9), P33, -6.9% | 235 (1), P0, -0.9% | 218-257 (-9% to +7%) | |
| 10-14 Dec | 232.00 (235.00) | 241/258/271/246 | 232 (11), P45, **0.0%** | 229.25 (3), P67, +1.2% | 216-254 (-15% to 0%) | |
| 11-14 Dec | 247.67 (250.33) | 258/271/246 (271/270/244) | 276.33 (8), P50, **-10.4%** | 235.33 (3), P67, +5.2% | 245-288 (-5% to +12%) | P67 |
| 12-14 Dec (new, min 2) | 260.50 (£521 struck from £591) | 271/246 | 299 (4), P25, -12.9% | 247.5 (1), P100, +5.3% | 252-297 (-2% to +15%) | |
| 13-14 Dec (1 n) | not offered | 246 | 267 (4) | n/a | | |

- **Is P12 in line with Mile End 2-beds? Yes, on every bookable stay.** The 3-4-night stays sit 0% to -12.9% vs the band (n 4-11; P25-P50), inside the supported -15% to 0%. Against stored comps they run from -12.9% to +5.3% (n 1-3). The week is level with the one stored comp (-0.3%) and well under the cleaned band (-24.5%, n 5). PriceLabs market: P63-P67.
- **Supported now: hold everything.** Yesterday's "about -5% more on 11-13 Dec" is no longer needed: 11 Dec took Reyhan's -5% (271 to 258), and the band for 11-14 Dec moved up (240.33 to 276.33, a different mix). 11-14 Dec is now -10.4% vs band and +5.2% vs stored (n 3).
- **Reyhan's 29 Nov edits, for Corentin to confirm or revert** (they deepen PriceLabs discounts, against the "cut PriceLabs discounts" direction):
  - Price: -5% on 1 and 7-11 Dec. That is inside the supported range. Undoing it on 7-10 Dec (back to -2%) would put the stay about +1.6% over the band, slightly above the 0% quality ceiling. So the evidence is roughly neutral, with a slight lean to **keep** on 7-10 Dec.
  - Min 3 on 1 Dec: this closes the 1-3 Dec two-night midweek stay. Only 1-4 Dec (£704) or a 2-4 Dec stay (£505) can now fill those nights. If 2-4 Dec sells, 1 Dec is orphaned. Min stay belongs to the occupancy agent.

## Priority 3: P01 Bowsprit Point 18-20 Dec (blocked, before the 20 Dec handback)
- **Still blocked:** 18-19 Dec `Blocked`, room 277/273 (20 Dec 242), min 3. Not returned on Airbnb. (30 Nov-17 Dec is the handback gap block in policy; not raised.)
- Comps today:
  - 18-20 Dec: stored **£377** (n 3; unchanged), band £356 (n 8).
  - 18-21 Dec: stored **£341** (n 7; 29 Nov £376.33), band £312 (n 13).
  - 19-21 Dec: stored £395 (n 3), band £333.5 (n 7).
- **If reopened** at today's room plus £149 cleaning (a carried figure), before any Airbnb guest fee:
  - 18-20 Dec: £349.50/n, -7.3% vs stored and -1.8% vs band.
  - 18-21 Dec: £313.67/n, -8.0% vs stored and +0.5% vs band.
  - 19-21 Dec: £332/n, -15.9% vs stored and -0.4% vs band.
  - PriceLabs NL: P64 / P60.
- **Supported: about -2% vs the comp median** (`quality_premium(4.75, 4.81)` = -0.024, on only 4 reviews). If reopened, that means about **0% on the room** (against the band) up to about +5% (against stored).
- **For Corentin (carried):** the handback policy says "before the date, maximise revenue normally", but £792 of room nights (277 + 273 + 242) stay blocked.

## Priority 4: P09 Torrent Lodge
- The handback has passed (26 Nov). Nothing to position. Trend only: 1-3 Dec band £140.5 (n 5; no stored comp returned); 18-20 Dec stored £168 (n 3). `quality_premium(5.0, 4.56)` = +0.15 (on 3 reviews).

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (18-20 Dec blocked) | stored 341-395 (n 3-7) on 18-21 Dec | n/a (would be -7% to -16% stored, about 0% band) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 39%/27% | raise-signal | **-2% vs median**; about 0 to +5% on the room if reopened |
| P04 (synced 1657...) | **as sold: 16-20 Dec 144.90, 24-27 Dec 162.34, 10-13 Dec 173.56**; open: 6-9 Dec 156.67; 7-10 Dec 156.67; 13-16 Dec 159.67; 20-23 Dec 194.67; 20-24 Dec 184 | stored 202-268 (n 1-3); band op 196.67-237.5 (n 2-7) | **P0 on both sales (-39.9% / -39.5% stored; -39.0% / -26.2% band op)**; open P0-P33 band | 4.33 vs 4.83 | 12 vs 27 (-15) | -0.15 | 60%/38% vs 25%/17% | raise +10% (both) | **-15% to 0% vs band: 6-9 Dec about +20%; 7-10 / 13-15 Dec about +10-12%; 20-23 Dec hold (at most +5%)**. Both sales were 11-24 points under the quality floor; about £302-£543 was left on the table (estimate) |
| P04 unsynced 1455... | 186-225.5 on 6-20 Dec, **incl. booked 10-13 Dec £200.33 and booked 16-20 Dec £191** | | | 4.69 | 26 | n/a | | | **close 10-12 Dec and 16-19 Dec now**; then map, close or unlist; check its calendar from 20 Dec |
| P09 | handback passed | 140.5-282 (n 1-6) | n/a | 5.0 vs 4.56 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 42%/29% | raise-signal | nothing to sell |
| P12 | 1-4 Dec 234.67; 2-4 Dec 252.50; 7-14 Dec 210.14 (7 n); 3-4-night 7-14 Dec stays 219.50-247.67; 12-14 Dec 260.50 | band 232-299 (week 278.43 cleaned, n 5); stored 210.71-269.33 | P25-P50 band; P0-P100 stored (n 1-3) | 4.27 vs 4.875 | 15 vs 25 (-10) | -0.15 | 63%/82% vs 43%/31% | raise +10% (P0): **not adopted** | **-15% to 0% vs band: in line on every stay. Hold.** Reyhan's 29 Nov -5%: evidence neutral (slight lean keep on 7-10 Dec); min 3 on 1 Dec closes 1-3 Dec |
| P15 | no listing of ours | reference only (1-3 Dec 128.5, n 1; 24-26 Dec 181, n 3) | n/a | n/a vs 4.84 | n/a | n/a | n/a | n/a | reference only |
| P07 | blocked on purpose (policy); not analysed | | | | | | | | |

## Plan items in this batch (status 30 Nov)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Worse (day 31):** 1455 still sells the booked 10-13 Dec (£601) and now also the booked **16-20 Dec (£764)** plus 16-19 (£595), 17-20 (£608), 15-19 (£748), 14-17 (£578), 18-20 Dec (£451). Its prices are unchanged since 28 Nov. 24-27 Dec is not exposed (1455 closed from 20 Dec, sixth day). Close 10-12 and 16-19 Dec on 1455. |
| a-airbnb-rules | Add both P04 sales: 16-20 Dec £437.58 room = 0.765 x £572; 24-27 Dec £345.01 = 0.765 x £451. Against comps: -39.0% and -26.2% vs band op. Left on the table about £302-£543 (estimate; £252 against PriceLabs' own post-sale price). |
| t-p04-xmas-1711 | **24-27 Dec sold** at £162.34/n all-in (room £115/n): -26.2% vs band op (n 4), -39.5% vs stored (n 1), below market P25. 20-23 Dec is still open at £194.67/n (-13.9% vs band op): hold. |
| a-reyhan-2011 | P04 -5% on 6-26 Dec still live; both Christmas-week sales happened under it. Revert (carried, for Corentin). **New:** P12 29 Nov 21:23Z -5% on 30 Nov-1 Dec and 7-11 Dec (min 3), and min 2 on 12-13 Dec. Confirm or revert; the evidence is neutral on price. |
| a-p04-dec-1611 | 6-9 Dec is now -25.2% vs band op after another engine cut of -6.6%: about +20% supported. 13-15 Dec about +10%. |
| a-p12-trim | **Closed by evidence:** every P12 stay is 0% to -13% vs band. Hold. |
| t-p01-1820block | **Not fixed** (still `Blocked`). For Corentin. |

## Critical / high findings
- **CRITICAL: P04 unsynced 1455 now sells two booked stays (day 31).** 16-20 Dec (booked on 1657 on 30 Nov) is bookable on 1455 at £764, with 16-19, 17-20, 15-19, 14-17 and 18-20 Dec also open. 10-13 Dec (booked 27 Nov) is still bookable at £601, and 11-14 Dec at £597. Checked 30 Nov 07:23-07:25Z. 1455's prices have not changed since 28 Nov.
- **HIGH: both new P04 Christmas-week sales went at P0 vs comps.** 16-20 Dec sold at £144.90/n all-in vs stored £241.12 (n 2, -39.9%) and band op £237.5 (n 3, -39.0%). 24-27 Dec sold at £162.34/n vs stored £268.33 (n 1, -39.5%) and band op £220 (n 4, -26.2%). Both room rates were below market P25. About £302-£543 was left on the table (estimate).
- **HIGH: the dispatcher note has P04 20-23 Dec backwards.** It rose 32.6% (146/145/145/150 to 194/192/191/199), and the card went from £476 to £584. It is now -13.9% vs band op, inside the supported range: hold. The cuts were on 6-9 Dec (-6.6%), which is now -25.2% vs band op: about +20% supported.
- **HIGH (confirm or revert): Reyhan edited P12 on 29 Nov 21:23Z** (-5% min 3 on 30 Nov-1 Dec and 7-11 Dec; min 2 on 12-13 Dec). P12 is in line with the band on every stay (0% to -13%). The price part is evidence-neutral. Min 3 on 1 Dec closes the 1-3 Dec midweek stay.
- **MEDIUM (for Corentin, carried): P01 18-20 Dec is still blocked.** Reopened at today's prices it would be about 0% vs the band and 7-16% below stored comps. £792 of room nights are held.
- **MEDIUM: P04 24-27 Dec commission is £94.09 on £487.01 (19.3%)** vs 15.5% on 16-20 Dec. Not explained here (channel agent).

## Comp tables
Airbnb all-in £/night, incl. cleaning and fees, checked 2026-11-30 07:22:46-07:45:33Z.
- "29 Nov x" = the same comp and stay on 29 Nov, where the two differ by more than £1.
- `*` = found by the 0.3 km second pass.
- "–" = not returned in the wide search or the 0.3 km box (booked or unavailable).
- "(earlier read)" = km from an earlier day.
- Full source for every row: `data/snapshots/2026-11-30/comps.csv` (`comp-east`, `east-refband`, `east-ours`).
- Cancellation policy: NOT CHECKED. Differentiators come from listing-page reads on 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 30 Dec-1 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | 253.33 | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 507 | – | 724 | 555 (29 Nov 587) | 677 (29 Nov 695) | 709 (29 Nov 737) | 540 (29 Nov 550) | 377 | – | 383* | 395 |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.44 (168) | none listed | – | – | – | – | – | – | 191.5 (29 Nov 193) | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.84 (58) | Lift | 318 (29 Nov 326) | – | – | – | – | – | – | – | – | 341 (29 Nov 376.33) | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | 382.67 | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | 367.5 (29 Nov 390) | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | 299.5 | – | – | 350 | 332.5 | 324 | 332 | 334.5 | 362.5 | 333.67 | 333.5 |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | – | – | – | – | – | 335 | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | – | 589 | 601.5 | 590 | 539.5 | 539.5 | 528 | 545.5 | 524 | 534 |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.91 (54) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | 281 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **342.75** (4) | n/a (0) | **656.5** (2) | **555** (3) | **590** (3) | **437.25** (4) | **435.75** (4) | **377** (3) | **454** (2) | **341** (7) | **395** (3) |
| **Band median (n)** | | | | | 299.5 (7) | 310 (1) | 656.5 (4) | 472.5 (6) | 361.25 (8) | 335 (11) | 306.75 (8) | 356 (8) | 390 (5) | 312 (13) | 333.5 (7) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 30 Dec-1 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 16 Dec-20 Dec | 13 Dec-15 Dec | 14 Dec-16 Dec | 20 Dec-24 Dec | 2 Dec-3 Dec | 3 Dec-6 Dec | 6 Dec-9 Dec | 6 Dec-10 Dec | 7 Dec-10 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 11 Dec-13 Dec | 12 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-14 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 14 Dec-22 Dec | 15 Dec-19 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 21 Dec-24 Dec | 23 Dec-26 Dec | 23 Dec-27 Dec | 24 Dec-27 Dec | 20 Dec-26 Dec | 20 Dec-27 Dec | 27 Dec-4 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | 260.25 | – | – | – | – | 235.67 | – | – | – | – | – | – | – | – | – | – | 235.33 (29 Nov 243.33) | 243.33 (29 Nov 251) | – | 253.75* | 259.67 | 268.33 | – | – | – | – | – | 268.33 | – | – | – |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | – | 225 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 (earlier read) | 5 | 5.0 (28) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | 225 | – | – | – | – | – | – | – | 263.5 | – | – | 262.5 | – | 250 | – | 223.33 | 223.75 | 231.67 | – | 225 | – | – | – | – | – | – | 265 | – | 267.5 | 273.33 | – | – | – | – | – | – | – | – | – | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | 222 | 222 | – | – | – | 228 | 222 | 222 | – | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | – | – | 222 | – | – | 222 | 222 | 222 | 207 | 222 | 222 | 222 | 222 | 222 | 222 | – | – | – | – | – | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 (earlier read) | 6 | 4.85 (27) | Parking (in name) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | 191 (29 Nov 198) | – | – | – | – | – | – | – | – | – | 216 | 216 | – | – | – | 190.33 | 182 | 190.33 | 202.33 | 216 | 225 | – | 193.25 | 205.33 | – | 199.33 | 199.33 | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **184** | **417** | not bookable | **156.67** | **144.5** | **156.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **159.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **194.67** | **196** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| 1455876748739910219 (unsynced, ours) | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **191** | **211** | **211** | not bookable | not bookable | not bookable | **196.67** | **186** | **195** | **200.33** | **219** | **222.5** | not bookable | **188.5** | **199** | not bookable | **191.67** | **192.67** | not bookable | **187** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **222** (3) | **223.5** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | **222** (1) | **222** (1) | **263.5** (1) | **241.12** (2) | **219** (2) | **222** (3) | **222** (1) | **236** (2) | **228.83** (2) | **222** (3) | **222** (3) | **222** (3) | **202.33** (1) | **220.5** (2) | **225** (1) | **222** (1) | **193.25** (1) | **205.33** (1) | **222** (1) | **222** (3) | **232.67** (4) | **207** (1) | **253.75** (3) | **259.67** (3) | **245.16** (2) | **222** (1) | **222** (1) | **222** (1) | n/a (0) | n/a (0) | **268.33** (1) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 222 (5) | 223.5 (2) | n/a (0) | 204.75 (2) | 200.25 (4) | 219 (4) | 226 (2) | 222 (1) | 213.5 (3) | 237.5 (3) | 204 (6) | 210 (7) | 226 (2) | 230 (3) | 228.83 (2) | 209.33 (6) | 206 (6) | 196.67 (7) | 196.67 (3) | 217.5 (4) | 208.75 (2) | 222 (1) | 190 (3) | 196.67 (3) | 226 (2) | 196.67 (7) | 209.33 (8) | 207 (3) | 222 (5) | 228.5 (6) | 240 (3) | 228.5 (2) | 226 (2) | 218 (5) | 196.67 (3) | 190 (3) | 220 (4) | 195.33 (2) | 216.86 (1) | n/a (0) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-17.1%) | P100 (+76.7%) | – | P0 (-29.4%) | P0 (-34.9%) | P0 (-29.4%) | – | – | – | – | – | – | – | P0 (-28.1%) | – | – | – | – | – | – | P0 (-12.3%) | P0 (-11.7%) | – | – | – | – | – | – |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 30 Dec-1 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | – | – | – | – | – | – | 168* (29 Nov 170.5) | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | 203 (29 Nov 195) | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | – | 248.5 | – | 248.5 | 248.5 | 248.5 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.27 (22) | none listed | – | – | 282 | 226 (29 Nov 227.5) | 211.5 | 192 | – | – | 231 (29 Nov 233.5) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 (earlier read) | 3 | 4.75 (16) | Skyline view/balcony | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | n/a (0) | **248.5** (1) | **282** (1) | **237.25** (2) | **211.5** (3) | **220.25** (2) | **168** (3) | **168** (3) | **231** (1) |
| **Band median (n)** | | | | | 140.5 (5) | 248.5 (1) | 282 (1) | 235.5 (5) | 209.75 (6) | 163.5 (6) | 192.5 (5) | 211.25 (6) | 250 (2) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 30 Dec-1 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 1 Dec-4 Dec | 12 Dec-14 Dec | 13 Dec-14 Dec | 2 Dec-4 Dec | 4 Dec-7 Dec | 3 Dec-7 Dec | 7 Dec-14 Dec | 7 Dec-10 Dec | 7 Dec-11 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 8 Dec-11 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | – | 347.5 | 347.5 | 347.5 | 347.5 | 297.5 | 247.5 | 347.5 | – | 247.5 | – | – | – | – | 210.71 | 235 | 228.75 | 228.75 | 235 | 235 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | 269.33 | – | – | – | – | – | – | – | – | 330.25 | 352 | – |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 229.25 | 235.33 (29 Nov 233.33) | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 (earlier read) | 6 | 4.94 (16) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 | 5 | 4.92 (121) | Superhost/balcony/Guest fav | 254 | – | – | – | – | – | – | – | – | 250.67 | – | – | 254 | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 (29 Nov 1054.5) | 1035 | 1045.5 (29 Nov 1035) | 1045.5 (29 Nov 1054) | 1035 (29 Nov 1060.5) | 1035 | 1035 | 1035 | 1032.33 | 1035 | 1043 | 1035 | 1032.33 (29 Nov 1055.67) | 1031 (29 Nov 1048.5) | 879.29 (29 Nov 880.71) | 1032.33 | 1031 (29 Nov 1033.75) | 1031 (29 Nov 1033.75) | 1032.33 | 1032.33 (29 Nov 1036) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | 282 | – | – | – | – | – | 282 | – | – | 282 | – | – | 282 (29 Nov 283.5) | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **234.67** | **260.5** | not bookable | **252.5** | not bookable | not bookable | **210.14** | **231.33** | **219.5** | **232** | **247.67** | **233** |
| **Comp median (n)** | | | | | **254** (3) | n/a (0) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **289.75** (2) | **247.5** (1) | **347.5** (1) | **269.33** (3) | **247.5** (1) | n/a (0) | **268** (2) | n/a (0) | n/a (0) | **210.71** (1) | **235** (1) | **228.75** (1) | **229.25** (3) | **235.33** (3) | **235** (1) |
| **Band median (n)** | | | | | 262 (5) | 372.5 (1) | 400.75 (6) | 317.25 (12) | 308.25 (14) | 310.5 (13) | 270.25 (12) | 312 (7) | 319 (9) | 264 (7) | 299 (4) | 267 (4) | 259.5 (4) | 338.84 (2) | 317.88 (2) | 285.57 (7) | 235 (9) | 236.12 (8) | 232 (11) | 276.33 (8) | 250.33 (9) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | P0 (-12.9%) | P100 (+5.3%) | – | P0 (-5.8%) | – | – | P0 (-0.3%) | P0 (-1.6%) | P0 (-4.0%) | P67 (+1.2%) | P67 (+5.2%) | P0 (-0.9%) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 30 Dec-1 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | – | – | 195.5 | 183 | 170.5 | 170.5 | 195.5 | 183 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 128.5 (29 Nov 135) | – | – | – | – | 135 | 135 | 160 | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 (earlier read) | 4 | 4.71 (14) | Lift/Paid parking | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | – | – | 181 | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (204) | Garden view/Lift/Paid parking off/Superhost | – | – | – | 140.5 | 143 | 145.5 | 145.5 | 145.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **128.5** (1) | n/a (0) | n/a (0) | **168** (2) | **181** (3) | **145.5** (3) | **145.5** (3) | **160** (3) | **183** (1) |
| **Band median (n)** | | | | | 136.5 (2) | n/a (0) | 272.25 (2) | 192 (5) | 182.5 (8) | 170.5 (7) | 154.5 (7) | 160 (5) | 179 (4) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb only).
- **1455's own calendar and bookings: NOT VERIFIED.** Only public search pages were read. Its closure from 20 Dec is unexplained. That the two new bookings sit on 1657 is inferred from Smoobu (3562176) plus 1657 closing and 1455 staying open on 16-19 Dec. It is not read from the Airbnb host side.
- **Comp "asks" are not achieved rates.** The as-sold comparison sets our sale against open listings' asking prices on 30 Nov. Stored n is 2 (16-20 Dec) and 1 (24-27 Dec); band op n is 3 and 4. "Left on the table" is an estimate.
- **The as-sold all-in** is room + cleaning from Smoobu. Host-only fee is inferred from the 1657 card check (£584 vs £583.4) and is NOT VERIFIED on the booking itself.
- **Why the engine lifted P04 20-23 Dec by 32.6% and cut 6-9 Dec by 6.6%: NOT VERIFIED.** No override or log changed for P04.
- **P04 comp set is below the 6-comp minimum in practice:** 5 of 7 stored comps were returned. 1733027244747346716 and 1387112821878102742 have not been returned on any stay for 11 days. Inactivity NOT VERIFIED, so they are not replaced. Replacement candidates seen in today's band (not re-read): 1245634494660468861 (0.04 km, 4.88 (25)), 1072316558208098643 (0.33 km, 4.93 (76)).
- **P12 stored-comp coverage is thin:** 1-3 of 6 usable comps per open stay. 1670196516322802487 has not been returned for 7 days. The 7-14 Dec band includes two placeholder-like listings; without them it is n 5.
- P01 cleaning fee £149 is carried, not re-read. P04 30 Dec-4 Jan was not priced against comps (band n 0).
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from the 25 Oct-15 Nov reads).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01) or 2-3BR (P12). These are market bands, not like-for-like.
