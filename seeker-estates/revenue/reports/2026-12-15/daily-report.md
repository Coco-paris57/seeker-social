# Seeker Estates - Daily revenue report, 2026-12-15 (Tuesday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them.**

**Inputs**
- `reports/2026-12-15/kpi_pack.json` and `kpi_summary.md`.
- All seven sections in `reports/2026-12-15/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-14/daily-report.md`, the dashboard action list (15 Dec, before this step), the full id list, the overnight brief, and `data/policy.json` (read first).
- The kpi_pack was built before the agents appended today's `market.csv`, `comps.csv` and `channel_checks.csv` (`missing` lists all three as empty), so ARI, RGI and price percentiles are null in the pack; the sections use the appended rows.
- **The kpi_pack `forward_occ_30` covers 16 Dec-13 Jan (29 nights, the price-file span) and leaves out tonight. The forward rows on the scoreboard use occupancy.md (Smoobu 15 Dec-13 Jan / -12 Feb, live GET 07:05Z).**
- I made no PriceLabs, Smoobu or OTA call. Sizing uses `data/snapshots/2026-12-15/prices.csv` and the sections. **PriceLabs = Smoobu on every open night of the 14 compared listings (no difference over £2)**; not verifiable for 3090701, Scott Ellis, EW13 and EW19 (no Smoobu column).
- I used no guest data, no reservation guest counts and no booking or reservation reference numbers. "Search guests 2 / 4 / 6" are search parameters. No staff IP or email address is reproduced anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- P02/P03/P07 blocks are intentional; numbers only. **P06 is listed under `intentional_blocks` with no date; its Smoobu block still starts 4 Jan 2027 (PriceLabs blocked 4 Jan-12 Feb), so 15 Dec-3 Jan is counted as inventory and the reopening stays with you as "confirm or revert" (day 7).** P14 numbers only (special setup).
- P13 is one flat (3064856 + 3090701). The two listings must differ slightly and never be identical (they differ: section 10).
- **P04 is never open for fewer than 3 nights.** Reyhan's min 2 on 15 Dec (tonight, last night) and 22-23 Dec stay with you as "confirm or revert".
- Not raised again: Booking.com +15% markup and derived plans (only whether +15% is live); Visibility Booster; 15% weekly / 20% monthly stay discounts (only gaps beyond them); Booking.com promotion stacking (size only); P20 max 4 guests (the capacity-6 display stays confirm or revert); P11 darts +5% (`darts_override_24oct`: only whether Reyhan's -4% conflicts with it).
- **Handbacks: P08, P09, P10 out; P01 after 20 Dec. P12 after 13 Dec per policy, shown both ways** (the Booking.com 7-15 Dec stay checked out this morning; P12 is on sale from tonight: section 3). Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion. **Reyhan's edits that conflict with a standing decision or with the evidence go to you as "confirm or revert"; the ones that follow the evidence are recognised as such.**
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** Reported separately; in no portfolio KPI.

**DSO sizing method used in every row:** new price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. Live price = Smoobu = PriceLabs `price` (`prices.csv` 15 Dec). Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`) as run by the comp sections; any override is stated with its reason. Where a night sits on a PriceLabs floor, the new price is the higher of the floor and the scaled price (estimate: the pre-floor price is not in the files).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".

## 0. Data reconciliation and process notes (read first)

1. **P12 handback day count: day 12 used.** occupancy and channel say day 12; comp-east says "11th day" in its Priority 1 text and "day 13" in its header, plan table and JSON. Yesterday was day 11, so today is **day 12**; comp-east's numbers are otherwise used as written.
2. **Process: the market agent sent two read-only `get_neighbourhood_data` calls (3588993 and 3593000) in one message**, against the one-at-a-time rule. Both were read-only, returned the right listing ids, and nothing was written. Every other PriceLabs call by every agent went out on its own (pricelabs 21, comp-east 8, comp-central 6, comp-west 9, channel 4, occupancy 1).
3. **comp-west: 30 Airbnb search pages first came back with every price null (HTTP 200)** and were re-fetched at 07:14:03-07:15:02Z, after which all had prices (1 P20 stay, 24 comp or wide cells). **Earlier days were not audited for the same artefact**, so some past "not returned" cells may not be bookings (NOT CHECKED).
4. **Staff personal data:** the dashboard text and the section text had staff IP and email fragments removed by the Dispatcher before this step. This report gives none. Where it matters (section 2) it says "two different IP addresses on one login".
5. **`rate_leak_next_30` rolls with PriceLabs `booked_price`:** 131 of 146 booked nights moved overnight to today's price (channel §13). **P13 -27.5% -> -47.2% is the roll alone (3064856 23-26 Dec `booked_price` 193/192/191/197 -> 260/263/262/277), not a new leak.** The pack still omits 3090701 (the 15-22 Dec stay).
6. **No staff edit happened overnight.** The whole 14 Dec 18:38-18:47Z wave is Reyhan's saves (pricelabs, channel §10, market §3e, comp-central, comp-west). The January moves on P05, P11, EW13, EW19, P20 and P13 13 Jan are **the engine** (no log entry; section 5).

## 1. Overnight: no booking moved; one Smoobu min-stay change (Scott Ellis)

- **Whole Smoobu account (mapped and unmapped): 0 new records, 0 removed, 1 touched** (occupancy, channel). `reservations.csv` 728 -> 727: one P12 Booking.com 11-14 Dec 2025 record aged out of the 365-day window. **PriceLabs `get_pms_reservations` (Smoobu, booked 14-15 Dec): 0 records.**
  - **Touched, no value change: P11 Booking.com 19-23 Dec**, `modifiedAt` 13 Dec 13:39:15 -> **14 Dec 11:28:41** (Smoobu); room £1,096.21, cleaning £149, VAT £182.70, commission £186.78 identical. Second day; cause NOT CHECKED.
- **Only availability / min-stay change (15 Dec-11 Feb, all 18 Smoobu ids): Scott Ellis 31 Dec min 4 -> 3** (Reyhan 14 Dec 18:45:35Z), price **£843 -> £874** (DSO +20% -> +25%). This was yesterday's proposal on the min stay (section 6).
- **PriceLabs = Smoobu on every mapped open night** (`kpi_pack` `sync_issues` empty).
- **14 Dec lapsed unsold on 7 mapped unit-nights, £2,080 list:** P04 £156, P05 £449 (1-night run), P06 £290, P11 £171 (darts), P13 £188 / £206 (1-night run), P14 £565, P20 £261. P12's 14 Dec was the booked last night of the Booking.com stay (continuing view only). Unmapped: EW19 £198 lapsed.
- **Tonight (15 Dec) open: 5 mapped unit-nights, £1,419 list**: **P04 £134 (unsellable: one-night gap before the 16 Dec check-in, with the min 2 override)**, P06 £297, P11 £170, P14 £565, P20 £253. P05 and P13 arrive tonight (booked). **P12 £199 min 3 open in the continuing view.** Unmapped: EW19 £194 (min 3) open; Scott Ellis and EW13 blocked.
- **Everything else is the window roll** (14 Dec out; 13 Jan into the next 30, 12 Feb into the next 60).

## 2. Reyhan's new batch, 14 Dec 18:38:28-18:46:34Z (updated in a-reyhan-1412), and what is still live

**Source:** pricelabs (a), (c), H1; channel §10; market §3e; comp-east; comp-central; comp-west. `get_user_logs` listing: **21 entries, all Reyhan, 18:38:28-18:46:34Z; group and account logs empty; no base, min or max change.** These **21 DSO saves on 10 listings (+ Vrbo / twin copies) were the whole 18:40Z push wave** (each listing pushed 21-99 s after its last save). Not a Sync Now.

**Login question (for you, no names or addresses needed):** pricelabs (a) shows the saves came from **two different IP addresses on one login, interleaved within seconds** (e.g. 18:38:28 P12 on one, 18:38:56 P11 on the other, 18:39:23 P13 on the second, 18:39:45 P05 on the first). **Does anyone else use Reyhan's login, or are these two devices / sessions?** Who was behind the second address: NOT CHECKED.

**The edits mostly run against yesterday's proposals** (pricelabs (a)):

| Listing | Edit (14 Dec, Z) | Effect on open nights | Evidence | Verdict |
|---|---|---|---|---|
| **P12** 2699998 (+Vrbo) | 15-17 Dec **-4% -> -5%** min 3 (18:38:28) | tonight 205 -> 199; 16-17 Dec £420 -> £411 | **After the handback.** comp-east (continuing view): 15-18 Dec supported -17% to -2% (stored) / -20% to -6% (band): **follows the evidence** | **Through the handback decision** (row 1); recognised if continuing |
| **P11** 3064196 (+Vrbo) | 14-16 Dec **-2% -> -4%** min 3 (18:38:56) | 16 Dec £180 -> £177 | policy `darts_override_24oct` +5% ("leave as it is"); comp-central **P71-P83 kept, `recommend` -7% on 16-18 Dec**; market **-£178 vs Camden P50, under P50 4 of 4** | **Conflict, resolved in section 8: hold today's price; the -4% vs the policy +5% goes to you: confirm (record +5% superseded) or revert** |
| **P20** 3547481 | 14-16 Dec **-2% -> -5%** min 3 (18:41:59) | 16 Dec £244 -> £238 | comp-west: 16-19 Dec **P0 / -17.3% (n 4), 2.7% under the x0.85 line**; supported 0% to +5.3% (low confidence) | **Revert 16 Dec to 0%** (about £251, low confidence) (row 9) |
| **P04** 3562176 | 20-21 Dec **-3% -> -5%** min 3 (18:43:01) | 20-21 Dec £325 -> £332 (the engine rose more than the cut) | comp-east: **20-24 Dec P0 / -24.7% (n 1), band P0 / -26.0% (n 2), about +10% (thin)**; Barking 20-21 Dec +8 to +9 vs STLY | **Revert to 0%** (about +5%: £332 -> £350) (row 12) |
| **P05** 3166592 | 4-7 Jan **-4% -> -5%** min 3 (18:40:05); **12-31 Jan -5% min 3 (re-saved)** (18:40:17); 14 Dec +150% min 1 (past) | 4-7 Jan £1,689; 21-24 Jan card -2.2% | comp-central: 4-7 Jan **P67 / +2% kept, about 9 points of room to the +11% quality line: -5% not supported**; 12-31 Jan -5% brought 24-29 Jan from +14/+18% to +11/+12%: **follows the evidence** | **4-7 Jan revert to 0% (£1,689 -> about £1,778)** (row 10); **12-31 Jan -5% recognised** |
| **Scott Ellis** 3588993 | 29-30 Dec **+10% -> +5%** min 4 (18:45:17); 31 Dec +20% -> +10% min 4 (18:45:21) then **+25% min 3** (18:45:35) | 29 Dec 818 -> **701** (-14%: DSO about -4.5%, 0-15-day OBA band about -10%); 30 Dec 773 -> 734; 31 Dec 843 -> 874; 29-31 Dec £2,434 -> £2,309 | comp-central: **P0 on every NYE stay** (29 Dec-2 Jan £569/n P0 / -16% wider, n 2); `recommend` **raise +10%**; **the 29 Dec cut is not supported**. 31 Dec min 3 **works** (31 Dec-3 Jan now on Airbnb at £1,684) | **31 Dec min 3 recognised (our proposal). 29-30 Dec cut: revert** (section 6, row 7) |
| **EW13** 3593000 | **17-23 Dec -2% min 3 (new)** (18:46:06); **25 Dec +10% min 3** (18:46:11) | 20-23 Dec open £768 (17-19 Dec booked) | comp-central: 20-23 Dec card P50 / +2% kept, P12 / -21% wider; `recommend` fix-listing, no cut. 25 Dec previous value not in the sources (the 9 Dec report recorded +15%) | **-2% revert to 0%** (+£16); 25 Dec: confirm or revert (numbers only) (row 14) |
| **EW19** 3593001 | 14-17 Dec **-2% -> -4%** min 3 (18:46:34) | 16-17 Dec £418 -> £408 | comp-central: no EW19 card returned for 15-17 Dec (min 3); 18-21 Dec P0 / -6% kept: no cut supported | **Revert to 0%** (+£17) (row 14) |
| **P06** 3288517 | 14-16 Dec +5% removed (min 2 only); **24 Dec +15% -> +10% min 3**; 25 Dec +15% min 2 (18:40:48-18:41:04) | 16 Dec 296 -> 293; 24-26 Dec 382 / 404 / 425 = £1,211 | numbers only (policy block); market 24-26 Dec under P50 3 of 3; comp-central 24-27 Dec P13 / -32% wider. 25 Dec min 2 is not a policy conflict (the min-3 rule is P04's) | **Numbers only**; rests on the P06 decision (row 2) |
| P05 / P13 | 14 Dec **+150% / +50% min 1** (18:39:23-45) | past night; did not sell (no 14 Dec stay in `reservations.csv`) | same-night premiums | **Lapsed; no action** |

- **Six edits deepened a PriceLabs discount again** (P12, P11, P20, EW19, P04, P05 4-7 Jan) and one premium was cut (SEG 29-30 Dec). **Only three follow the evidence:** P12 15-17 Dec -5% (continuing view), P05 12-31 Jan -5%, SEG 31 Dec min 3. The rest go back to you as **confirm or revert**, sized in rows 7-14.
- **Updated in place under a-reyhan-1412** (no new id; the 13 Dec and 14 Dec batches are one stream of edits on the same nights).

**Still live from earlier batches** (a-reyhan-1312 / 0912 / 2011, updated in place):

| Edit (save) | Today | Evidence | Verdict |
|---|---|---|---|
| **P04 15 Dec min 2** (8 Dec 17:16:39Z; day 7) | tonight £134, a one-night gap before the 16 Dec check-in: **cannot sell on either Barking listing** | policy: never under 3 nights; lapses after tonight | **Confirm or revert (min 3); moot after tonight** |
| **P04 22-23 Dec +2% min 2** (13 Dec 01:35:50Z; day 3) | 177 / 179; 22-24 Dec live on Airbnb (£272.33 room, 0.765) | comp-east: price inside the range (-6% to +10%); min 2 breaks policy | **Price recognised; min 2 -> 3 confirm or revert** |
| **EW13 16 Dec fixed £400 min 1** (13 Dec 01:44:02Z) | **tomorrow night**; card £438; room after the 20% offer £288 | comp-central: **P100 / +72% wider (n 15), +108% kept (n 2)**; at the £165 floor the card is £268.80 = **P60 / +6% wider** | **Confirm or revert: £400 -> £165, min 1 kept** (row 16) |
| P20 / P04 / P11 / P13 January -6% on 3-7 and 10-14 Jan (13 Dec), -5% on the other January nights (9 Dec); EW13 -4% / -2%; EW19 3-31 Jan -2%; SEG 4 Jan-12 Feb -4% | unchanged | sections 5, 9-11, Eagle Wharf | rows 9-15 |
| **P20 26 Dec +100% min 1** (18 Nov) | £518; Airbnb £547 | comp-west: like-for-like n 0 (eleventh day); **wider one-night P62 (median £395, n 13)**; hold, range -5% to 0% | **Confirm the +100% and hold** |
| **P05 21 Dec £1,993 / 29 Dec £2,463, min 1** (+300% DSOs) | 29 Dec rose +10.5% with the engine (Demand +28%, Orphan -20%, DSO +300%) | comp-central: 29-30 Dec card £2,080 **P100 / +101%** vs the one 1-night 4-bed comp (£1,037) | **Gap-blockers: confirm intent** (a-reyhan-2011) |

## 3. P12 Mile End: handback day 12, on sale from tonight (CRITICAL)

**Source:** occupancy (P12); pricelabs C2; channel §5; comp-east Priority 1; market §3d.

- **Policy: last night 13 Dec, blocked 14 Dec 2026-21 Oct 2027.** The confirmed Booking.com 7-15 Dec stay (£1,512.23, 8 n, £189.03/n) **checked out this morning**; 14 Dec was its booked last night. **Owner agreement on the date: NOT CHECKED.**
- **Smoobu sells P12 from tonight: 15 Dec £199, min 3.** Open run **15-27 Dec (13 n, £2,978)** and from **6 Jan** (6-13 Jan £1,697); booked 28 Dec-5 Jan (£1,853.07). The Smoobu blocked record (14 Dec 2026-29 Jun 2029) still exists, but `/api/rates` shows those nights available (channel §5).
- **Airbnb sells it:** comp-east **17 of 25 rechecks bookable incl. tonight 15-18 Dec £669 all-in** (all 8 misses explained by min stay or a booked night); channel: 15-18 Dec room **£518.50 (0.850, lead 0)**, **24-27 Dec £566.86 vs £741 Smoobu (0.765)**, 26-28 Dec £406.21.
- **PriceLabs: 51 open nights 16 Dec-12 Feb, £10,867** (pricelabs C2). **Reyhan saved 15-17 Dec -5% min 3 again after the handback** (18:38:28Z, + Vrbo copy).

| View | Next 30 (15 Dec-13 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (28 Dec-5 Jan) | 9/60 = 15.0% | **-15 n / -£2,812.72 / -60.3%** (14 Dec -56.6%); 90 d -37 n / -£5,866.68 / -76.0%; Soft | 15-27 Dec **£2,978**; 6-13 Jan £1,697 and on |

- **If continuing (comp-east, estimates):** 15-18 Dec about -5% (Reyhan's -5% already in place); **18-21 Dec at least +15%** (band n 5, P0 / -32.7%); **21-24 Dec about +5%**; **23-26 Dec about +10%**; **26-28 Dec about +10%** (the 27 Dec +7% is the Demand factor, OBA still -15%); **11-14 Jan about -5%**; 14-17 Jan -5% to -10%. `recommend` raise +5% (30 d) / fix-listing (60 d).
- **If the handback stands: nothing is proposed for P12. The decision itself is the critical item (row 1).** (A) Handed back: Smoobu > Calendar > 2699998: re-create the block from **15 Dec**, except the booked 28 Dec-5 Jan; Airbnb 1414703602412646285 > Calendar: close; Vrbo copy: stop the push. (B) Continuing: update `policy.json handbacks.P12`, recognise Reyhan's 15-17 Dec -5% (inside the evidence), then row 21.

## 4. PriceLabs refresh (t-pl-push-1811, day 28): strict rule fails the seventh night

**Source:** pricelabs (b), C1, (d); market §3c.

| Listing | 14 Dec push (Z) | 15 Dec push (Z) | Push-to-push gap | Trigger |
|---|---|---|---|---|
| P02 / P08 / P07 / P10 / P01 / P09 / P14 | 00:13-05:30 | 00:12:57-05:28:24 | 23 h 53 m 20 s-23 h 59 m 34 s | nightly (blocked / pinned units) |
| P12, P11, P13 x2, P05, P06, P20, P04, SEG, EW13, EW19 | 18:40:08-18:46:59 (14 Dec) | **none overnight** | 26 h 07 m 01 s-26 h 09 m 54 s (13 -> 14 Dec, upper bounds) | **Reyhan's daytime saves** |
| P03 (Channex) | **16:50:54 (14 Dec)** | none | 24 h 58 m 50 s | **no log entry: UNKNOWN (second day)** |
| P02 Vrbo copy `_ca1c…` | last push 24 Feb 2026 | - | - | **occupancy 100% -> 0% and recommended 194 -> "Unavailable" since 14 Dec: cause UNKNOWN** |

- **Strict rule (b): FAIL, seventh night: 7/18** (P02, P08, P07, P10, P01, P09, P14 - all blocked or pinned; P02 passes today at 23 h 59 m 34 s). **The 11 listings Reyhan edited were pushed 18:40-18:47Z and then skipped by the nightly wave** (third day of the same pattern). Count stays **0 of 3**.
- **Redefinition as written:** 18/18 reading "gap" as age (oldest P12 12 h 19 m 52 s); **7/18 push-to-push**; **"refreshed since 00:00Z" 7/18**.
- **Price effect today: none missed** (the 18:4xZ refresh already moved 13 Jan into the 16-30-day band). **Pending on the 11 listings: the 14 Jan (16-30-day) and 30 Dec (0-15-day) band steps.** Estimates if refreshed (pricelabs (d), market §3c): **SEG 30 Dec £734 -> about £674**; EW19 30 Dec about £336 (market; pricelabs NOT ESTIMATED); 14 Jan: P11 about £162, P04 about £147, EW13 about £166, **EW19 to the £165 floor**, P20 about £197, 3064856 about £164, 3090701 about £167, P12 about £213.
- **Forecast record:** yesterday's 13 Jan forecasts **hit 2 of 7** (P04, P12 within £1); the misses were all lower because the 16-30-day OBA band re-rated at the same refresh (section 5). Today's 14 Jan estimates carry the same risk. SEG 29 Dec landed at £701 against the "OBA drops" case (about £710 after Reyhan's cut): that case was right.
- **Recommendation (row 8, unchanged):** adopt the redefinition **with** the "refreshed since 00:00Z" clause; ask PriceLabs support (1) why a daytime save removes a listing from the next nightly wave; (2) what pushed P03 at 15:52Z on 13 Dec and 16:50Z on 14 Dec with no log; (3) why the P02 Vrbo copy went to 0% / "Unavailable". Until answered: batch DSO edits before 00:00Z. **Who presses Sync Now or raises the ticket is your or Reyhan's call.**

## 5. Engine moves overnight (not edits): the 16-30-day occupancy band deepened

**Source:** pricelabs (c), H2, H3; market §2; comp-central; comp-west; channel §3. **The market was flat** (bedroom P50s -£2 to +£8; next-30 market occupancy -2 to +1 points; every demand cell -0.9 to +3.0 vs the 14 Dec pull): **nothing in the market explains any move of 5% or more.**

| Listing | Move | `reason` today | Back-calculated yesterday (inference) |
|---|---|---|---|
| **P11** | 4-11 Jan -5/-6% (4 Jan 161 -> 151); open 3-14 Jan £1,977 -> £1,883 | 4 Jan: seasonality -25%, demand -11%, **OBA -15%**, DSO -6% = £151 | OBA about -10% |
| **EW13** | 3-12 Jan -6/-7% to 165-179; **10-11 Jan at the £165 floor**; open 3-12 Jan £1,823 -> £1,710 | 10 Jan: seasonality -26%, demand -8%, **OBA -15%**, DSO -4% -> £164 -> floor £165 | OBA about -10% (band ≤40% -> ≤30%) |
| **P20** | 3-5 Jan -5/-6% (3 Jan 207 -> 196), 13 Jan -5%; open 3-5 Jan £645 -> £607 | 3 Jan: seasonality -18%, demand -10%, **OBA -15%**, DSO -6% = £196 | OBA about -10% |
| **P13 3064856** | 13 Jan 172 -> 163 (-5.2%) | 13 Jan: seasonality -18%, demand -2%, **OBA -20%**, DSO -6% = £163 (no recency factor) | OBA -15% |
| **P05** | **+10/+12% on every night 29 Dec-12 Jan** (4-11 Jan 378-402 -> 417-449; 29 Dec £2,229 -> £2,463); open nights +£487 | 4 Jan: seasonality -20%, demand -3%, **OBA +0%**, DSO -5% = £429 | **OBA about -10% -> 0%** as P05 filled (next 30 63%) |
| **EW19** | 13 Jan 178 -> 165 (-7.3%) | not read | **at the £165 floor on 8 of 52 open nights** (4, 6, 7, 9-13 Jan; yesterday 5) |
| **Scott Ellis** | 29 Dec 818 -> 701 | seasonality -6%, demand +57%, **OBA +1%**, DSO +5% = £701 | **Reyhan's +10% -> +5% plus the engine (0-15-day band +10% -> +1%)** |

- **These OBA values for yesterday are back-calculated from yesterday's prices (inference)**; yesterday's `reason` was not pulled for these dates. The band table was read for EW13 only (Aggressive: 16-30 days ≤10-20% occupancy -20%, ≤30% -15%, ≤40% -10%, ≥50% 0%).
- **Evidence verdicts (detail in sections 6-11 and Eagle Wharf):**
  - **P05 rise: SUPPORTED.** 4-12 Jan now **P50-P75 of kept comps, median +4.5% vs the +11% quality line**; market: over mixed P50 and under P75 on 8 of 8 nights. Reyhan's 4-7 Jan -5% is not supported. Base 580 holds.
  - **P11, EW13, EW19, P20, P13 January cuts: NOT supported** (P11 P30-P44 kept, `recommend` +5%; EW13 / EW19 P0-P33, fix-listing; P20 P8-P10, -27% to -29%; P13 P22-P44).
  - The DSOs on floor nights (EW13 -4%, EW19 -2%) now buy nothing: only the floor holds the price.

## 6. Scott Ellis Gardens (3588993, unmapped)

**Source:** occupancy; pricelabs (c); channel §4; comp-central SEG; market §2, §3c.

- **No Smoobu record changed.** Next 30 (15 Dec-13 Jan, ex-blocks) **19 booked / 2 blocked / 9 open = 67.9%, £4,668.06** (14 Dec 66.7%; 13 Jan entered booked +£182.32 from the Booking.com 3-24 Jan stay). Next 60 50.0%, £6,491.24.
- **31 Dec min 4 -> 3 (Reyhan, 18:45:35Z): done, and it works:** 31 Dec-3 Jan is now on Airbnb at **£1,684 (£561.33/n), P0 / -17% wider (£675, n 5)**; 31 Dec-2 Jan correctly not offered (min 3). Yesterday's proposal on the min stay is applied: **a-reyhan-1112 closes today.**
- **NYE: P0 on every stay** (comp-central): 29 Dec-2 Jan **£569.00/n P0 / -16% wider (£674, n 2)**; 29 Dec-3 Jan £543.40 P0 / -17% (n 2); 30 Dec-3 Jan £553.00 P0 / -21% (n 3); 1-3 Jan £527.50 P0 / -19% (n 2). Rated 3-beds within 1 km on 31 Dec-3 Jan: £633-£743 (n 5). Kept n 0 on every NYE stay. `recommend(0.70, 0.41, P0)` = **raise +10%**.
- **The 29 Dec cut is NOT supported; +10% on today's cards is supported** (about **£626/n on 29 Dec-2 Jan**, P50 / -7% wider, n 2; estimate) and is a floor, not a ceiling, on 31 Dec-3 Jan (£617/n still P0 / -9%). Market (list basis) 1.59x P50 on 29-31 Dec, over P75 on 3 of 3, over P90 on 31 Dec only. **Card basis decides (like-for-like, as every day).**
- **20% Special offer still on (day 24): every card = 0.72 x Smoobu.** 29 Dec-3 Jan sells at **£2,551.68 vs Smoobu £3,544 (-£992.32)**; 29 Dec-2 Jan -£820.68; 30 Dec-3 Jan -£796.04; **31 Dec-3 Jan (new) -£590.52**; 17-20 Dec -£369.04 (channel §4a).
- **Proposal (two options, do not stack):**
  - **(a) End the offer** (row 6, your call; it is a visible Airbnb discount): 29 Dec-3 Jan card about (£3,544 x 0.9 + £165) / 5 = **£670.92/n** (estimate), above the +10% supported level, so **then only revert the 29-30 Dec cut** (DSO +5% -> +10%: 701 / 734 -> about 734 / 769) and add nothing more.
  - **(b) If the offer stays: price in +10% on 29 Dec-2 Jan** (row 7): 701 / 734 / 874 / 622 / 613 = £3,544 -> about **771 / 807 / 961 / 684 / 674 = £3,897** (+£353). DSO equivalents: 29-30 Dec +5% -> +16%, 31 Dec +25% -> +38% (min 3 kept), 1-2 Jan +10% on whatever DSO is there (current 1-2 Jan DSO NOT CHECKED). Inside the £170-4,000 bounds.
  - If tonight's refresh lands the 30 Dec 0-15-day step (about £734 -> £674, estimate), re-base (b) on the new price.
- **t-seg-fee-1312 (day 3):** every line = 0.9 x Smoobu + **£165** (= £150 cleaning + £15); which fee NOT CHECKED (Airbnb 1823298025501355473 > Pricing > Fees). **t-seg-bcom-1112: NOT CHECKED (WAF 07:07:56Z)**; Booking.com 3-24 Jan room £3,828.68 incl. VAT, cleaning £150, total £3,978.68, £182.32/n room, £189.46/n all-in, **P0 / -39% kept, P20 / -42% wider**; -£1,730.32 (-31.1%) vs the Weekly plan. No Booking.com discount proposed for change.
- **17-21 Dec:** 411 / 426 / 481 / 418; cards P0-P17 / -25% to -31% wider (n 1-6), `recommend` +10% (thin): **hold** (the 23 Nov-17 Dec block lifts the OBA; t-seg-blocks-2411). **No SEG Airbnb booking for 16 days** (last 29 Nov; channel §8).

## 7. P06 Marylebone: reopening still unconfirmed (CRITICAL, day 7)

**Source:** occupancy (P06); pricelabs (c); channel §9; comp-central P06; market §3d.

- **No Smoobu change:** block still from **4 Jan 2027** (PriceLabs blocked 4 Jan-12 Feb). **Confirm the reopening of 15 Dec-3 Jan, or revert.**
- **Next 30: 15/20 = 75.0%, £3,858.60** (market 40%). 14 Dec lapsed at £290.
- **Open:** 15-16 Dec **£297 / £293 = £590** (min 2, exact-only; tonight £297; Airbnb 15-17 Dec card £501.50 at 0.850); **24-26 Dec £382 / £404 / £425 = £1,211**: **24-26 Dec is not bookable (24 Dec min 3)**; 24-27 Dec sells at **£926.41 on Airbnb (0.765, -£284.59)**.
- **Numbers only (policy):** comp-central 24-27 Dec card £372/n **P13 / -32% wider** (n 30, kept n 0); 25-27 Dec P14 / -34%; market 24-26 Dec under P50 on 3 of 3. Reyhan's 14 Dec P06 edits (+5% removed on 14-16 Dec; 24 Dec +15% -> +10% min 3; 25 Dec +15% min 2) are numbers only and rest on this decision.
- **Decision (row 2):** **(A) Confirm:** record in `policy.json intentional_blocks` (P06 blocked from 4 Jan 2027 only); answer the Visibility Booster question. **(B) Revert:** re-block 15-16 and 24-26 Dec in Smoobu (honour booked stays) and remove the P06 DSOs.

## 8. P11 Camden: darts unsold; comps and market disagree (resolved: hold)

**Source:** occupancy (P11); pricelabs (c); market §3a, §5; comp-central P11; `policy.json`.

- **Darts R1: 14 Dec lapsed (£171); 15-18 Dec all still open**, Smoobu **170 / 177 / 194 / 226 = £767** (min 3 / 3 / 2 / 2). 19 Dec onward booked.
- **The conflict:**
  - **comp-central (Booking.com list basis = Smoobu x 1.15 + £149/n):** 15-18 Dec £257.05/n **P71 / +19% kept** (£217, n 7), P68 / +16% wider (n 34); 16-18 Dec **P83 / +20%**. `recommend(0.29, 0.50, P71)` = fix-listing 0%; at P83 = **lower -7% on 16-18 Dec**. Comps fell another 7% overnight (survivor sample).
  - **market (room basis):** 15-18 Dec **-£178 vs Camden P50 (£945), under P50 on 4 of 4**, at or over P25 on 4 of 4; Camden firming (+4.5 / +2.6 / +1.4 / +1.8 overnight).
- **Resolution: hold today's price; no further cut, no raise.** Reason (data): the comp basis is Booking.com **list**, before the stacked Booking.com promotions that policy keeps (Mobile 10%, Genius, Last Minute). At P11's last confirmed sale ratio **0.763 of list** (carried), the 15-18 Dec guest price is about £257.05 x 0.763 = **£196/n, about -10% vs the kept median £217** (estimate), i.e. already near P40 rather than P71. A further -7% would be another PriceLabs discount against your direction. The 21-point next-7 gap (29% vs 50%) is Booking.com visibility and conversion, not price.
- **Reyhan's 14-16 Dec -4% vs policy `darts_override_24oct` (+5%, "leave as it is"):** second step down (13 Dec -2%, 14 Dec -4%). It goes in the direction comp-central supports, against the policy. **Confirm (record the +5% as superseded) or revert to +5%** (15-16 Dec £347 -> about £380, not supported by comps). **">£300" (policy 21 Oct) vs 15-17 Dec average £180.3:** still with you.
- **January (comp-central):** 3-14 Jan **P30-P44 kept** on every stay except 10-12 Jan (P67; wider P47 / -6%); `recommend(0.40, 0.40)` = **+5%**. The engine's extra -5/-6% and Reyhan's 13 Dec -6% are not supported. Market: **January under P50 on 29 of 29 open nights (-£884; yesterday -£781), under P25 on 11.** Sized in row 11.
- **Next 30: 12/30 = 40.0%, £3,341.05** (market 40%); Soft. Missed compression: P11 16 / 17 Dec £43.6 / £26.6; tonight £50.6 (outside the headline).

## 9. P04 Barking: Reyhan deepened 20-21 Dec; 1455 day 46 (check-in tomorrow)

**Source:** comp-east Priority 2; pricelabs (c), H5; channel §6; market §3d; occupancy.

| Open stay | Today | comp-east | Market | Sized here (row 12, a-p04-dec-0912 + a-reyhan-1412) |
|---|---|---|---|---|
| **15 Dec** (tonight) | **£134, min 2, one-night gap before the 16 Dec check-in: unsellable** | P33 room; no price action helps | P33 | **min 2: confirm or revert (moot after tonight)** |
| **20-23 Dec** | **166 / 166 / 177 / 179 = £688**, min 3 / 3 / 2 / 2 | **20-24 Dec P0 / -24.7% (n 1), band P0 / -26.0% (n 2): about +10% (thin)**; 22-24 Dec P0 / -9.5% (inside -6% to +10%) | P51-P54; Barking +8 to +9 vs STLY | **DSO 20-21 Dec -5% -> 0%** (166 / 166 -> about 175 / 175, +£18); **22-23 Dec +2% hold; min 2 -> 3 confirm or revert** |
| **4-8 Jan** | 145 / 142 / 140 / 138 | split: band -16% to -1%, stored +11% to +30% | P44 | **hold** (-6% stays with you as confirm or revert) |
| **9-17 Jan** | 9 Jan 140; 10-14 Jan 138 / 139 / 142 / 145 / 140; 15-17 Jan 143 / 143 / 139 | **remove supported**: 9-12 Jan band +10% to +29%, stored +17% to +38%; 11-14 Jan stored +17% to +37%; 13-16 / 14-17 Jan stored +7% to +36% | P38-P41 | **DSO 9 and 15-17 Jan -5% -> 0%; 10-14 Jan -6% -> 0%** |
| **25-28 Jan** | 137 / 135 / 137 / 137 | band -1% to +16% | P37 | **DSO -5% -> 0%** |
| 18-24 Jan, 29-31 Jan | unchanged | 18-21 Jan band -17% to -3%: hold | | **hold** |

- **January sizing:** 9 / 15-17 / 25-28 Jan £1,111 -> about **£1,169**; 10-14 Jan £704 -> about **£749** (+£103 together). `recommend` **raise +10% (30 d and 60 d)** (50% / 25% booked vs market 24% / 15%); I stop at removing Reyhan's DSOs (+5-6%) because 4-8, 12-15 and 18-21 Jan band readings split (stated override to the low end).
- **1455 (unsynced, 4.69 from 26), day 46: still sells booked nights**: **16-20 Dec £764 (a guest can check in tomorrow on top of the confirmed 1657 stay)**, 16-19 Dec £594.06, 18-20 Dec £451, 15-17 Dec £461.55, **2-4 Jan £451.77, 2-5 Jan £599.41** (static, fourth day); closed 20 Dec-1 Jan (21st day); every January stay open. **Fix: close 16, 17, 18, 19 Dec and 2, 3 Jan now** (row 3), then unlist or block and map to 3562176. 1455 asks 17-20% more than 1657 on shared stays; the fix is closing nights, not price.
- Card moves without a room move (1657 11-14 Jan -£16; 1455 -£25 on stays with 12-13 Jan, fourth day): cause NOT VERIFIED.
- **Next 30: 15/30 = 50.0%, £1,859.33** (market 24%); Soft.

## 10. P13 Shepherd's Bush: sold 15 Dec-2 Jan; January under the line

**Source:** comp-west P13; pricelabs (c), (e), H4; channel §1, §2; market §3a; occupancy.

- **The 15-22 Dec Airbnb stay (3090701, room £773.06 = £110.44/n, cleaning £150) arrives tonight**; the flat is sold solid 15 Dec-2 Jan. 3064856 shows "Blocked" on 15-21 Dec in `prices.csv` (the twin closure; author NOT CHECKED, no log entry).
- **How it was priced (channel §1):** policy records (Corentin, 21 Oct) a Smoobu Airbnb rule on both Shepherd's Bush listings: **"last-minute -10% within 14 days"**. The stay was booked at lead 2, inside it, which fits the fourth 0.9 in the 2p fit (0.9 x 0.85 x 0.85 x 0.9 = 0.585). **Current state of that rule: NOT CHECKED** (the Smoobu API exposes no channel pricing rules). One sign the 21 Oct record is out of date: 3064856 still applies Monthly 25%, not the 20% recorded. A special or inquiry offer is still not excluded (Airbnb thread NOT CHECKED).
- **January (comp-west), open 3-13 Jan:** both twins **P22-P44, -12% to -20% vs comp median (n 6-9)**, and **0.4-5.5% under their quality lines on every 3-10 Jan stay**; 10-13 Jan fell further (3064856 -3.9%, 3090701 -5.1%) with the 13 Jan OBA step. PriceLabs market: 3064856 10-11 Jan 153 / 157 **below P25**. **Supported: revert Reyhan's -6% on 3-7 and 10-14 Jan (about +6.4%)**: 3064856 £1,630 -> about **£1,734**; 3090701 £1,659 -> about **£1,766**. Hold 8-9 and 15-31 Jan at today's DSO. `recommend` "raise +10%" is capped at the revert: the +26-point lead (63% vs 37%) is December sold nights; January market occupancy is 13-23%.
- **Booking Recency still ON ("default") on both twins** (pricelabs (e), H4; channel §1). It returns after 15 booking-free days from the 13 Dec booking, about 28 Dec (estimate from the setting text). t-p13-recency-0512 is done and stays closed; the open fix is carried in **t-pl-1819dec-0412** (row 13).
- **Twins differ:** 3090701 is 1.6-2.1% dearer on 3-13 Jan cards; 3064856 dearer from 14 Jan (policy met).
- **a-p13-base-0312: keep base 270 (fifth day); 250 not supported** (3064856 3-6 Jan would be P22 / -20.1%, 6.0% under the line).
- **3090701 new review: 4.36 (11) -> 4.42 (12)** (q -0.132); 3064856 4.31 (13).
- **Airbnb 3064856 Monthly 25% vs policy 20%: 3-31 Jan host side £3,645.00 vs £3,888.00 = -£243.00** (row 23); 3090701 at 20%.
- **Next 30: 19/30 = 63.3%, £3,379.81** (market 37%).

## 11. P05, P20, P01, P14, P02 / P03 / P07

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **Engine +10/+12% on 29 Dec-12 Jan** | 4-11 Jan £3,434 (was £3,098); 4-7 Jan card £389.67 (was £359.33), on the Airbnb cards in full (channel §3) | comp-central: **4-12 Jan P50-P75 kept, -1% to +13%, median +4.5% vs the +11% line**; market over mixed P50 / under P75 on 8 of 8 | **Supported: no action** |
| P05 | **4-7 Jan -5% (Reyhan)** | 429 / 421 / 422 / 417 = £1,689 | **P67 / +2% kept**, about 9 points under the line | **Revert to 0%: about £1,778 (+£89)** (row 10) |
| P05 | 12-31 Jan -5% (Reyhan, re-saved) | 21-24 Jan card £462 (-2.2%) | 24-29 Jan moved from +14/+18% to +11/+12% (at the line) | **Recognised (follows the evidence)** |
| P05 | **Base 580** | rec 536 | implied base at the line: median **£609** (13 stays), 4-12 Jan £571-£673 (estimate) | **Hold 580** |
| P05 | Valentine's 13-16 Feb | 477 / 450 / 452 / 451 = **£1,830**; card £451.50 | **P25 / -9% kept (£497, n 4), 24th day under the line**; supported card about £553 (estimate) | **Stage 1: DSO -2% -> +10%** (about **£2,053**, +£223) (row 17) |
| P05 | 21 / 29 Dec | **£1,993 / £2,463** (+300%, min 1) | P100 (+101% / +132% vs 1-night comps, n 1-2) | gap-blockers: confirm intent (a-reyhan-2011) |
| P20 | **16 Dec** | £238 (Reyhan -5%); 17-18 Dec 306 / 319 | comp-west: **16-19 Dec P0 / -17.3% (n 4), 2.7% under the line**; same-day 15-18 Dec P25 / -6.0%; supported 0% to +5.3% | **Revert 16 Dec to 0% (about £251), low confidence** (row 9) |
| P20 | 26 Dec | **£518 min 1**; Airbnb £547 | n 0 like-for-like (eleventh day); wider P62 (£395, n 13) | **Hold; confirm the +100%** |
| P20 | **January** | 3-14 Jan **£2,354**; 15-30 Jan £3,490 | comp-west **3-13 Jan P8-P10, -26.8% to -29.3%, 13.9-17.1% under the x0.85 line on all 9 stays**; supported **+15% on 3-14 Jan (was +10% on 10-14), +5% on 15-31 Jan** | **DSO 3-7 / 10-14 Jan -6% -> +8%; 8-9 Jan -5% -> +9%; 15-31 Jan -5% -> 0%** (row 9) |
| P20 | 31 Jan-7 Feb (booked, Airbnb) | **£160.77/n all-in (room £139.34/n)** | **P0 / -36.7%** vs median £254 (n 11) | the leak, not demand (row 4) |
| P20 | Airbnb capacity | **6 (day 27)** vs policy 4 | 26-27 Dec at 6 search guests +£40 extra guest | confirm or revert (row 24) |
| P01 | 18-20 Dec | **Blocked**, 214 / 218 / 194 = **£626** | comp-east stored 18-20 Dec £381.25 (n 2; 41905186 reversed 565 -> 362), market P40 | reopen-ready (row 22) |
| P14 | all nights | **£565 = min = base**; rec base **£523**; 60 of 60 at the floor = £33,900 | **0% booked next 7 / 30 / 60** vs market 44 / 35 / 25%; **P100 on every stay, +83% to +171% vs kept** | **numbers only** |
| P02 / P03 / P07 | blocked | P02 30 Dec 235 -> 210, 14 Jan 153 -> 139 (nightly step); P03 29 Dec 546 -> 468, 12 Feb 298 -> 344 (16:50Z unlogged refresh); P07 18-19 Dec 209 / 215 (market P80) | intentional blocks | numbers only; **P02 Vrbo copy 0% / "Unavailable" (t-p02-vrbo)** |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs (c), H2; channel §9; market §2, §3c, §3d; comp-central Eagle Wharf.

**EW13**
- **16 Dec (tomorrow night): Reyhan's fixed £400, min 1, still live** (card £438; room after the offer £288). **Confirm or revert: £400 -> £165 floor** (comp-central: card about £268.80, **P60 / +6% wider**; £400 is **P100 / +72% wider, +108% kept**). Tonight's block (15 Dec) and the 17 Dec arrival make it a one-night hole.
- **January: the engine took 3-12 Jan down 6-7% (OBA -10% -> -15%) on top of Reyhan's -4%; 10-11 Jan at the £165 floor.** comp-central: **P0-P33 kept (-17% to -37%), P8-P31 wider**; `recommend` fix-listing: **the cut is not supported. Revert 3-31 Jan DSOs to 0%**: -4% nights £1,696 -> about £1,766; -2% nights £3,496 -> about £3,572 (estimates; floor nights approximate).
- **17-23 Dec -2% (new, Reyhan):** open 20-23 Dec £768 -> about £784 at 0%. 27 Dec +16% (227 -> 264) is engine and supported (card P33 / -22% wider).
- Next 30 **8 / 1 / 21 = 27.6%, £1,362.24** (14 Dec 31.0%).

**EW19**

| | market §2 / §3d | comp-central |
|---|---|---|
| Basis | Smoobu list (room) vs N1 mixed list percentiles | Guest card at 0.72 incl. cleaning vs Airbnb 1-bed / 1-2-bed cards |
| Reading | 30-31 Dec 318 / 347 = £665 over N1 P75 £593, under P90 £721 | **30 Dec-3 Jan £243.00/n: P0 / -33% wider (£361, n 14), P0 / -34% kept (n 1)**; `recommend` fix-listing, no cut |

- **Resolution: decide on the card (as every day).** **Revert NYE to +20% / +30%** (318 / 347 -> about 347 / 376, +£58) and **end the 20% offer** (30 Dec-3 Jan room £821.52 vs Smoobu £1,141, -£319.48).
- **14-17 Dec -4% (Reyhan, deepened):** 16-17 Dec £408 -> about £425 at 0%; no EW19 card returned for 15-17 Dec (min 3): **revert** (no cut supported on any EW19 stay).
- **January -2%: revert to 0%** (£5,137 -> about £5,242; floor nights approximate). **8 of 52 open nights at the £165 floor** (4, 6, 7, 9, 10, 11, 12, 13 Jan); 13-16 Jan card P50 / -17% kept, P18 / -23% wider.
- Next 30 **8 / 0 / 22 = 26.7%, £1,333.08** (unchanged); tonight £194 open (min 3).

**Recommended setup (row 14, a-eaglewharf-0212, day 14: nothing applied except Reyhan's min 3, NYE premiums (cut on 13 Dec) and the EW13 16 Dec £400)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | 20% new-listing offer | on (both) | **End** (your call; visible discount) | every EW card 0.72; EW19 NYE P0 / -33% wider; EW13 16 Dec £288 room vs £400 |
| 2 | Hidden Airbnb 0.9 | on (lead 57 or less) | **Remove** on 3593000 / 3593001 (row 4) | channel §11 |
| 3 | Occupancy profile | Aggressive (EW13 read; EW19 assumed) | **Market Driven** on both (row 13) | 16-30-day band -15% put EW13 10-11 Jan and EW19 8 nights on the floor |
| 4 | Weekend min stay | 4 | **3** on both | January Fri-Sat min 4 (pricelabs M3: EW19 16, EW13 13 nights at min 4+) |
| 5 | EW13 28 Dec | min 6 | **min 3** | 27-28 Dec open; 28 Dec cannot be an arrival |
| 6 | Far-out premium | +30% after 150 days | **0%** on both | carried |
| 7 | January DSOs | EW13 -4% / -2%, EW19 -2% | **0% on both** | your direction; January cards P0-P33 / -17% to -37% |
| 8 | NYE DSOs (EW19) | +10% / +20% | **+20% / +30%** | comp-central: no cut supported |
| 9 | December DSOs | EW13 17-23 Dec -2%, EW19 14-17 Dec -4% | **0%** | no cut supported |
| 10 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | pricelabs M4 |

## Base review

`base_price` changed on **no listing** (pricelabs: base, min and max identical to 14 Dec on all 23 listings). Base vs bedroom-matched P50 from pricelabs M5 (`market.csv` 14 Dec rows; the market agent's 15 Dec rows moved P50s -£2 to +£8).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | blocked to the 20 Dec handback; -3.8% vs P50 £263 | **Hold; off the agenda** |
| P04 | **200 (your 220)** / 201 | 50.0% vs 24%; 20-24 Dec P0 (n 1-2); January stored P0-P29; `recommend` +10% / +10%; +16.3% vs P50 £172 | **Confirm 200 and record, or revert to 220.** Levers: DSOs (row 12) |
| **P05** | **580** / 536 | 66.7% vs 45%; qp +0.112; 4-12 Jan P50-P75, median +4.5% vs the line; implied base median £609 (estimate); Valentine's P25 / -9%; +2.1% vs 4-BR P50 £568 | **Hold 580 and record it. No further rise** |
| P06 | 357 / 357 | reopening unconfirmed; qp -0.116; -15.4% vs P50 £422 | **Hold** |
| P09 | 176 / 177 | handed back | **Off the agenda** |
| P11 | 286 / 278 | 40.0% vs 40%; darts list P71-P83 (paid basis about P40, estimate); January P30-P44, `recommend` +5%; -3.1% vs P50 £295 | **Hold 286**; the rec 278 cut is not supported |
| P12 | 299 / 299 | +46.6% vs 2-BR P50 £204; continuing 30.0% vs 35%; 60-day fix-listing | **Closed (= rec). Handback decision first** |
| **P13** | **270** / **250** (both) | 63.3% vs 37% (December sold); January P22-P44, under the line; +24.4% vs P50 £217 | **Keep 270 and record it (fifth day). 250 not supported** |
| P14 | **565** / **523** | 0% vs 35%; 60 of 60 at £565; P100 | **Numbers only** |
| P20 | 330 (your 350) / 328 | 46.7% vs 34%; January P8-P10, 14-17% under the line; +32.0% vs P50 £250 | **Conflict: confirm 350 or record 330.** January lever is the DSOs (row 9) |
| Scott Ellis | 450 / 446 | +20.0% vs 3-BR P50 £375; next 30 67.9% ex-blocks; NYE card P0 / -16% to -21% (0.72 layer) | **Hold 450 (rec within 1%); record it** |
| Eagle Wharf 13 | 295 / Unavailable | +70.5% vs 1-BR P50 £173; January card P0-P33 after the engine cut; 0 reviews | **Hold 295 and record it; fix the layers** |
| Eagle Wharf 19 | 295 / Unavailable | NYE card P0 / -33% wider (0.72 + OBA); 8 January nights at the £165 floor | **Hold 295** |

## Conflicts resolved between sections

1. **P12 day count:** occupancy / channel day 12; comp-east "11th day" (text) and "day 13" (header, plan table, JSON). **Day 12 used** (yesterday day 11).
2. **P11 darts:** comp-central "list P71-P83, `recommend` -7% on 16-18 Dec" vs market "-£178 vs Camden P50, under P50 4 of 4". **Hold today's price**: the comp basis is Booking.com list before the stacked promotions policy keeps; at the 0.763 sale ratio the guest price is about -10% vs the kept median (estimate). The policy +5% vs Reyhan's -4% goes to you.
3. **P05 +10/+12%:** brief "Reyhan's 4-7 Jan -4% removed?" vs pricelabs / channel / comp-central / market "deepened to -5%; the rise is the engine (OBA -10% -> 0%)". **Engine used; the -5% is a separate confirm or revert.**
4. **P11 / EW13 / P20 January:** brief "new edit or engine?" vs every section "no log entry; OBA band -10% -> -15%". **Engine** (back-calculated; inference).
5. **SEG 29 Dec -14%:** Reyhan's +10% -> +5% (about -4.5%) plus the 0-15-day band +10% -> +1% (about -10%; estimate). Both pricelabs and comp-central agree.
6. **SEG NYE:** market "1.59x P50, over P75 on 3 of 3, over P90 on 31 Dec" (list) vs comp-central "card P0 on every stay, +10% supported". **Card basis: +10% (or end the offer instead).**
7. **EW19 NYE:** market "over P75" (list) vs comp-central "card P0 / -33%". **Card basis: revert the -8%.**
8. **EW19 30 Dec forecast:** pricelabs "EW19 30 Dec NOT ESTIMATED" vs market "about £336". **Market's figure shown, labelled estimate.**
9. **P20 16 Dec:** yesterday "hold" (at -2%) vs comp-west today "0% to +5.3%, revert the new -5% (low confidence)". **Revert to 0%.**
10. **P04 20-24 Dec:** comp-east "about +10% (thin)" vs yesterday's proposal +6%. **Revert Reyhan's -5% only (about +5%)**: n 1-2, and the stated low end.
11. **Missed compression 7 / £176.0 -> 6 / £137.2:** not an improvement (market §5). P11 15 Dec left the window (tonight, still £50.6 under); like-for-like the gap **grew £129.0 -> £137.2** (P20 16 Dec +£11.0 from Reyhan's -5%; P11 16 Dec +£2.6 from Reyhan's -4%).
12. **Reyhan's batch count:** 21 log entries (all sections agree) = 21 DSO saves on 10 listings plus Vrbo / twin copies.

## Executive summary

1. **No booking was made, changed or cancelled overnight.** The only Smoobu change is Scott Ellis 31 Dec min 4 -> 3 (Reyhan; yesterday's proposal; the stay now sells on Airbnb). 14 Dec lapsed 7 unit-nights (£2,080 list); tonight 5 open (£1,419), P04 unsellable.
2. **Reyhan saved 21 DSOs on 10 listings at 18:38-18:46Z (the whole push wave), from two different IP addresses on one login.** Six deepen a PriceLabs discount again (P12, P11, P20, EW19, P04, P05 4-7 Jan) and SEG 29-30 Dec premium was cut; only P12 15-17 Dec (continuing view), P05 12-31 Jan and SEG 31 Dec min 3 follow the evidence. Confirm or revert as a batch; ask who else uses the login.
3. **The engine deepened January:** the 16-30-day OBA band went to -15% on P11, EW13, P20 (and -20% on P13 13 Jan); EW19 now sits on the £165 floor on 8 nights. **P05 went the other way (+10/+12%, OBA to 0%) and the comps support it.** The market was flat.
4. **P12 (day 12) is on sale from tonight** on Smoobu (£199, min 3) and Airbnb (17 of 25; 15-18 Dec £669); Reyhan repriced it again. **1455 (day 46) can take a check-in tomorrow on the booked 16-20 Dec. P06 reopening (day 7) unconfirmed.**
5. **Refresh day 28: strict FAIL 7/18** (blocked / pinned only); the 11 edited listings skipped the nightly run; P03 unlogged push (second day); P02 Vrbo copy to 0% / "Unavailable".
6. **Last 30: 41.9% / ADR £205.31 / RevPAR £86.04** (window roll: 14 Nov out 9 n / £1,651.24, 14 Dec in 1 n / £189.03). **Next 30 handback-aware 47.5% (95/200, £26,775.55)**, change = window roll only. **Pickup +7 n / +£773.06** (forecast right).
7. **Hidden Airbnb layers £5,003.56 / £6,357.25 (day 47)**; SEG offer day 24 (29 Dec-3 Jan -£992.32); the P13 stay fits the Smoobu "-10% within 14 days" rule on record (current state NOT CHECKED).

**Last 30 nights (15 Nov-14 Dec, 14 units with Smoobu history):** occupancy **41.9%**, ADR **£205.31**, RevPAR **£86.04**, revenue **£36,134.84**, **176 nights** (kpi_pack `portfolio_last30`, exact; 14 Dec: 43.8% / £204.33 / £89.52 / £37,597.05 / 184).
- Reconciliation (occupancy): **14 Nov out 9 n / £1,651.24** (P01, P04, P05, P06, P09, P10, P11, P12, P13); **14 Dec in 1 n / £189.03** (P12, the booked last night of the Booking.com stay). 184 - 9 + 1 = 176; £37,597.05 - £1,651.24 + £189.03 = £36,134.84 (exact). A strict handback-aware last 30 without P12's 14 Dec is 175 n / £35,945.81.
- Last 365 (15 Dec 2025-14 Dec 2026): **2,316 n, £433,090.26**, occupancy 48.8%, ADR £187.00, RevPAR £91.27 (14 Dec 2,319 / £433,397.89; **14 Dec 2025 out 4 n / £496.66, 14 Dec 2026 in 1 n / £189.03**; exact).

**Next 30 (15 Dec-13 Jan), handback-aware: 47.5% booked (95/200), £26,775.55** (14 Dec 46.8%, 94/201). **Change = window roll only:** 14 Dec out with 7 open nights (0 booked); 13 Jan in with **P05 booked (£213.08)** and 5 open: 94 + 1 = 95; 201 - 7 + 6 = 200; exact. **Continuing: 45.2% (104/230), £28,628.62.**

**Next 60 (15 Dec-12 Feb), handback-aware: 118/380 = 31.1%, £32,050.01** (inventory only). **Continuing: 127/440 = 28.9%, £33,903.08.**

**7-day pickup (made 9-15 Dec, to 07:05Z), net of cancellations: +7 n / +£773.06 in both views** (only the P13 15-22 Dec stay). The four 8 Dec bookings dropped out (**31 n / £6,751.70**): 38 - 31 = 7. **Yesterday's forecast was right.** Not in the portfolio: Scott Ellis +21 n / +£3,828.68; EW13 +3 n / +£478.08.

**Orphans (next 60, mapped): 0** (both views). Unsellable tonight: P04 15 Dec. Single bookable nights: P05 21 / 29 Dec (gap-blockers), P20 26 Dec £518; EW13 16 Dec £400 min 1 (unmapped). Exact-only runs: P06 15-16 Dec, P06 24-26 Dec, P11 23-25 Dec, P05 2-5 Feb.

## What changed since 14 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged for every unit

| Group | Net since the rise |
|---|---|
| **Raised group, all stays** | **+82 n / +£19,791.98** (unchanged); made 42 / 182 n / £39,882.46; cancelled 19 / 100 n / £20,090.48 |
| **Raised, like-for-like, handback-aware** (excl. 7 P06 stays on reopened nights, 34 n / £7,955.67) | **+38 n / +£9,794.21** |
| Raised, like-for-like, continuing | **+48 n / +£11,836.31** |
| Unraised (P02, P08, P10, P14, P20) | +62 n / +£11,559.73 |
| **P04 (comparison)** | **+57 n / +£7,094.93** (+£4,607.53 counting import-batch stays without basePrice as £0) |
| P13 (not a comparison unit) | +31 n / +£4,992.51 |

| Ref | Net since 18 Oct (n / £) | 14 Dec | Note |
|---|---|---|---|
| P01 | 0 / £0 | same | blocked to the 20 Dec handback |
| **P05** | **+27 / +£8,580.95** | same | still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44 (like-for-like +6 / +£1,345.77)** | same | block still from 4 Jan |
| P09 | -3 / -£244.70 | same | handed back; final |
| **P11** | **-3 / -£1,527.55** | same | 19-23 Dec record touched again (14 Dec 11:28:41), values identical |
| P12 | +21 / +£3,681.84 continuing; +11 / +£1,639.74 handback-aware (policy) | same | no P12 record touched |
| **Total (all stays)** | **+82 / +£19,791.98** | same | like-for-like +38 / +£9,794.21 (handback-aware), +48 / +£11,836.31 (continuing) |

- **Reading: hold the bases.** No raised-group booking was made, changed or cancelled since 14 Dec 07:05Z; samples are 1-22 bookings per unit.

### Per property
| Ref | Change since 14 Dec |
|---|---|
| P01 | Blocked to 20 Dec; 18-20 Dec 222 / 224 / 201 -> 214 / 218 / 194 (£626); comp 41905186 reversed its Christmas rise (18-20 Dec 565 -> 362); pushed 05:25:06Z |
| P02 | Intentional block; 30 Dec 235 -> 210, 14 Jan 153 -> 139; 14 Dec 2025 stay aged out of the 365 window; pushed 00:12:57Z (23 h 59 m 34 s); Vrbo copy 100% -> 0% occupancy, rec -> "Unavailable" (cause UNKNOWN) |
| P03 | Intentional block; 29 Dec 546 -> 468, 27 Dec 397 -> 425, 12 Feb 298 -> 344 (min 4 -> 3); 16:50:54Z push with no log entry (second day, UNKNOWN) |
| P04 | Reyhan 18:43Z: 20-21 Dec -3% -> -5% (£325 -> £332, engine rose more); 15 Dec min 2 tonight, unsellable; 22-23 Dec min 2 still live; 13 Jan +5% engine step; 1455 day 46 (check-in possible tomorrow on booked 16-20 Dec); next 30 50.0% |
| P05 | Engine +10/+12% on 29 Dec-12 Jan (OBA -10% -> 0%), supported (P50-P75); Reyhan 4-7 Jan -4% -> -5% (not supported), 12-31 Jan -5% re-saved (supported); 14 Dec lapsed £449; 13 Jan entered booked (next 30 63.3% -> 66.7%); arrives tonight |
| P06 | Reyhan 18:40-18:41Z: 14-16 Dec +5% removed, 24 Dec +15% -> +10% min 3, 25 Dec +15% min 2; 14 Dec lapsed £290; 15-16 Dec £590 and 24-26 Dec £1,211 open; next 30 75.0% (15/20); block still from 4 Jan (day 7) |
| P07 | Intentional block; 18-19 Dec 218 / 223 -> 209 / 215 (market P80); numbers only; pushed 05:24:46Z |
| P08 | Handed back; pushed 05:08:29Z |
| P09 | Handed back; pushed 05:25:41Z |
| P10 | Handed back; pushed 05:25:06Z |
| P11 | Darts 14 Dec lapsed, 15-18 Dec £767 unsold; Reyhan 14-16 Dec -2% -> -4% (vs policy +5%); comps P71-P83 list (-7% on 16-18 Dec) vs market -£178 under P50: hold; January -5/-6% engine (OBA -15%), P30-P44; 19-23 Dec record touched again, no change; next 30 40.0% |
| P12 | Day 12; Booking.com stay checked out today; on sale from tonight (Smoobu £199 min 3; Airbnb 17 of 25, 15-18 Dec £669); Reyhan 15-17 Dec -4% -> -5%; 27 Dec 259 -> 276 (Demand +19%); continuing pace -60.3%; 51 open nights £10,867 |
| P13 | No booking change; the 15-22 Dec stay arrives tonight; 13 Jan 172 -> 163 (OBA -15% -> -20%); January P22-P44 under the line; recency still ON; 3090701 new review 4.42 (12); Monthly 25% gap -£243.00 |
| P14 | No edit; 60 of 60 nights £565 (£33,900); 0 / 0 / 0% booked; P100; 14 Dec lapsed, tonight open; pushed 05:28:24Z |
| P15 | Not connected (t-unmapped); reference comp 1617544963466664181 13-15 Jan 190 -> 170.5 |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference set kept medians £183-£229 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | Reyhan 18:41Z: 14-16 Dec -2% -> -5% (16 Dec £244 -> £238; 16-19 Dec P0 / -17.3%); January -2/-6% engine (OBA -15%), now P8-P10 / -27% to -29%; 10-13 Jan card -9.3% in a day; 26 Dec £518 (wider P62); capacity 6 day 27; next 30 46.7% |
| Scott Ellis | Reyhan 18:45Z: 29-30 Dec +10% -> +5% (29 Dec 818 -> 701 with the engine), 31 Dec +25% min 3 (min 4 -> 3, our proposal, works: 31 Dec-3 Jan on sale £1,684); NYE cards P0 / -16% to -21%; offer day 24 (-£992.32); £165 per stay; next 30 67.9% ex-blocks |
| Eagle Wharf 13 | Reyhan 18:46Z: 17-23 Dec -2% (new), 25 Dec +10% min 3; January -6/-7% engine, 10-11 Jan at the £165 floor; 16 Dec £400 min 1 still live (tomorrow); 27 Dec +16% engine; next 30 27.6% |
| Eagle Wharf 19 | Reyhan 18:46Z: 14-17 Dec -2% -> -4%; 13 Jan 178 -> 165 (engine); 8 of 52 open nights at the £165 floor; NYE card P0 / -33% wider; tonight open £194; next 30 26.7% |

### Open plan items: status today
| Item | Status 15 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 12, undecided; on sale from tonight** (Smoobu £199 min 3; Airbnb 17 of 25); Reyhan repriced again |
| a-p06-reopen-0912 | **Day 7, unconfirmed;** 15-16 Dec £590 and 24-26 Dec £1,211 open |
| t-p04-doublebook | **Not fixed, day 46;** 1455 sells booked 16-20 Dec (check-in tomorrow) and 2-4 Jan |
| a-airbnb-rules | **£5,003.56 / £6,357.25 unchanged (day 47)**; cut-off lead 57 yes / 58 no; P13 fourth factor fits the 21 Oct Smoobu rule on record |
| **a-reyhan-1412 (updated in place)** | Reyhan's 14 Dec 18:38-18:46Z batch added: 21 DSO saves on 10 listings; two IP addresses on one login: confirm or revert line by line (section 2) |
| **a-reyhan-1112** | **Done:** SEG 31 Dec min 4 -> 3 applied by Reyhan 18:45:35Z; 31 Dec-3 Jan sells on Airbnb (£1,684); the NYE premiums live in a-reyhan-1412 |
| a-reyhan-1312 / 0912 / 2011 | **Updated in place**; P20 14-16 Dec moved into 1412 (now -5%); P06 +5% removed; EW13 16 Dec £400 and P04 22-23 Dec min 2 still live |
| t-pl-push-1811 | Day 28: strict 7/18; 18/18 by age, 7/18 push-to-push; refresh clause 7/18; 14 Jan / 30 Dec steps pending on 11 listings |
| t-pl-1819dec-0412 | Not actioned; P13 recency still ON (back about 28 Dec); 16-30-day OBA deepened on Aggressive listings |

**Closed today: 1 (a-reyhan-1112, fixed). New today: none** (the 14 Dec batch is recorded in a-reyhan-1412; the Booking Recency fix stays in t-pl-1819dec-0412; t-p13-recency-0512 and t-p13-special-offer stay closed). No done or dismissed id reopened. **Open: 61.**

## Actions - 2026-12-15

**Ranking:** critical decisions first (P12, P06, double booking, hidden layers), then Reyhan's new batch and the Scott Ellis offer, the refresh, then by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 15 Dec, handback-aware). Upper bounds; elasticity is not measured.
- Channel factors (channel §11, comp-west): Airbnb **0.765** at lead 1-26, **0.811** at 27, **0.855** at 28, **0.900** to lead 57, **0.850** same day; Scott Ellis and Eagle Wharf **0.720** (offer removal moves them to 0.900). P11 (Booking.com only) **0.763** (last confirmed sale ratio, carried). P04 sells on both channels: booked share only. P05 Valentine's (lead 60): 1.000 x 0.88 (visible Early booking 12%).
- Booked shares (Smoobu 15 Dec): next 30 P04 0.500, P05 0.667, P11 0.400, P20 0.467, Scott Ellis 0.679 (19/28 ex-blocks), EW13 0.276, EW19 0.267; next 60 P04 0.250, P05 0.600, P11 0.200, P13 0.317, P20 0.350, EW13 0.136, EW19 0.133. **P13 uses the next-60 share (0.317):** its next-30 63.3% is December sold nights, not January demand.

**Bounds** (`listings.csv` 15 Dec; unchanged): P01 £120-650; P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £165-850. **Every proposed price is inside its bounds** (EW13 16 Dec £165 = the floor).

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 12): decide today; P12 is on sale from tonight.** (A) Handed back: re-create the block on 2699998 **from 15 Dec**, except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285; stop the Vrbo copy. (B) Continuing: update `policy.json handbacks.P12`, recognise Reyhan's 15-17 Dec -5% (inside the evidence), then row 21. | Smoobu > Calendar > 2699998; Airbnb > Calendar; `policy.json` | occupancy: stay checked out today; Smoobu 15 Dec £199 min 3, 15-27 Dec £2,978, from 6 Jan; comp-east 17 of 25 bookable, 15-18 Dec £669; channel 24-27 Dec £566.86 vs £741 (0.765); pricelabs C2 51 open nights £10,867; continuing 9/30 = 30.0%, pace -60.3%; owner agreement NOT CHECKED | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 next 30; open 15-27 Dec £2,978 | Corentin | 2026-12-15 |
| 2 | P06 | **a-p06-reopen-0912 (critical, day 7): confirm the reopening of 15 Dec-3 Jan, or revert.** (A) Confirm: `policy.json intentional_blocks` P06 = from 4 Jan 2027 only; answer the Visibility Booster question. (B) Revert: re-block 15-16 and 24-26 Dec, honour the booked stays, remove the P06 DSOs. | `policy.json`; Smoobu > Calendar > 3288517 | occupancy: block still from 4 Jan; 15/20 = 75.0%, £3,858.60; open 15-16 Dec £590, 24-26 Dec £1,211 (24 Dec min 3; 24-27 Dec Airbnb £926.41, 0.765) | Not quantified (a decision). At stake: open nights £590 + £1,211 | Corentin | 2026-12-15 |
| 3 | P04 | **t-p04-doublebook (critical, day 46). Close 16, 17, 18, 19 Dec and 2, 3 Jan on 1455 today** (a check-in tomorrow is possible). Then unlist 1455 (or block every night) and map it to 3562176. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | comp-east / channel §6: bookable **16-20 Dec £764**, 16-19 Dec £594.06, 18-20 Dec £451, 15-17 Dec £461.55, 2-4 Jan £451.77, 2-5 Jan £599.41 (static, fourth day); every January stay open | Not quantified (exposure: relocation on the booked 16-20 Dec and 27 Dec-4 Jan stays) | Corentin | 2026-12-15 |
| 4 | P13 P20 P12 P05 P06 P04 EW SEG | **a-airbnb-rules (critical, day 47).** (a) **Read the Airbnb booking breakdown for P13 15-22 Dec** and the **P13 Smoobu Airbnb rules**: is "last-minute -10% within 14 days" (on record 21 Oct) still set? (b) Find and remove the hidden **0.9 (lead 57 yes / 58 no; skipped same-day)** and the 15% last-minute rule per apartment (3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592, 3593000, 3593001). Keep visible discounts. Change nothing until read. | Airbnb > Reservations > P13 15-22 Dec > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1: P13 paid **£773.06 = 0.585 x £1,321**; fits 0.9 x 0.85 x 0.85 x 0.9 (estimate); rule state NOT CHECKED (no API); cut-off 9-12 Feb cards 0.900 / 0.900 / 1.000 / 1.000 | **Realised £5,003.56 confirmed; £6,357.25 incl. estimates** (unchanged) | Corentin | 2026-12-15 |
| 5 | P04 P05 P11 P12 P13 P20 P06 SEG EW13 EW19 | **a-reyhan-1412 (updated in place): confirm or revert the 14 Dec 18:38-18:46Z batch as a whole** (rows 7, 9, 10, 12, 14, 15 size each line). Recognise: P12 15-17 Dec -5% (continuing view), P05 12-31 Jan -5%, SEG 31 Dec min 3. **Ask: does anyone else use Reyhan's PriceLabs login? (two different IP addresses on one login, interleaved within seconds).** | PriceLabs > each listing > DSO; PriceLabs account users | pricelabs (a) / H1: 21 entries, all Reyhan, 18:38:28-18:46:34Z; group / account logs 0; no base / min / max change; pricelabs (a) lists 7 listings where the edit went against yesterday's proposal (SEG 31 Dec min 3 matched it) | Not quantified as a batch (sum of rows 7, 9, 10, 12, 14, 15) | Corentin | 2026-12-15 |
| 6 | SEG | **t-scott-ellis-2011 (high, day 24).** **End the 20% Special offer** on Airbnb 1823298025501355473 (your call): 29 Dec-3 Jan card about **£670.92/n** (estimate). If ended, row 7 shrinks to the 29-30 Dec revert only. 17-21 Dec: hold. Confirm property, channels, capacity, cleaning (row 19), base 450; map. | Airbnb 1823298025501355473 > Pricing > Discounts | channel §4a: 29 Dec-3 Jan £2,551.68 vs Smoobu £3,544 (**-£992.32**); 29 Dec-2 Jan -£820.68; 31 Dec-3 Jan -£590.52; 17-20 Dec -£369.04; comp-central NYE P0 / -16% to -21% wider | 0.18 x £3,544 = £637.92 x 0.679 = **£433** (upper bound) | Corentin (Reyhan maps) | 2026-12-15 |
| 7 | SEG | **a-reyhan-1412 (SEG NYE): the 29 Dec cut is not supported.** If the offer stays: **+10% on 29 Dec-2 Jan**: DSO **29-30 Dec +5% -> +16%, 31 Dec +25% -> +38% (min 3 kept), 1-2 Jan +10%** = 701 / 734 / 874 / 622 / 613 -> about **771 / 807 / 961 / 684 / 674** (£3,544 -> £3,897). If the offer ends: DSO 29-30 Dec +5% -> +10% only (about 734 / 769). 29-30 Dec min 4 kept. | PriceLabs 3588993 > DSO | comp-central: 29 Dec-2 Jan card **£569/n P0 / -16% wider (n 2)**; `recommend` raise +10% (about £626/n = P50 / -7%); 31 Dec-3 Jan £561.33 P0 / -17% (n 5); kept n 0; market 1.59x P50 (list) | +£353 x 0.720 x 0.679 = **£173** (upper bound; offer-stays case) | Corentin | 2026-12-15 |
| 8 | Portfolio | **t-pl-push-1811 (high, day 28): decide the rule.** Adopt the redefinition **with** "refreshed since 00:00Z". Raise with PriceLabs support: daytime save -> nightly skip (11 of 18 skipped, third day); the unlogged P03 pushes (13 Dec 15:52Z, 14 Dec 16:50Z); P02 Vrbo copy 0% / "Unavailable". Until answered: batch DSO edits before 00:00Z. | `policy.json`; PriceLabs support | pricelabs C1: strict FAIL 7/18 (blocked / pinned only); 18/18 by age; 7/18 push-to-push (26 h 07-10 m); refresh clause 7/18; 14 Jan / 30 Dec steps pending | Not quantified (gates every open night on 11 listings); no measured miss today | Corentin / Reyhan | 2026-12-15 |
| 9 | P20 | **a-reyhan-1412 + a-p20-dec-0212.** January: DSO **3-7 and 10-14 Jan -6% -> +8%; 8-9 Jan -5% -> +9%** (= +15% on today's price; £2,354 -> about **£2,707**); **15-31 Jan -5% -> 0%** (£3,490 -> about **£3,664**). **16 Dec -5% -> 0%** (£238 -> about £251, low confidence). Min 3 kept. 26 Dec: confirm +100%, hold £518. | PriceLabs 3547481 > DSO | comp-west: **3-13 Jan P8-P10, -26.8% to -29.3%, 13.9-17.1% under the x0.85 line on all 9 stays**; supported +15% on 3-14 Jan, +5% on 15-31 Jan; 16-19 Dec P0 / -17.3% (n 4); 26 Dec wider P62 | £353 x 0.765 x 0.467 + £174 x 0.900 x 0.350 + £13 x 0.850 x 0.467 = **£186** (upper bound) | Corentin | 2026-12-15 |
| 10 | P05 | **a-reyhan-1412 (P05): DSO 4-7 Jan -5% -> 0%** (429 / 421 / 422 / 417 = £1,689 -> about **£1,778**). 12-31 Jan -5%: recognised. Base 580: hold. Engine +10/+12%: no action. | PriceLabs 3166592 > DSO | comp-central: 4-7 Jan **P67 / +2% kept** (about 9 points under the +11% line); 4-12 Jan P50-P75, median +4.5%; implied base median £609 (estimate) | +£89 x 0.765 x 0.667 = **£45** (upper bound) | Corentin | 2026-12-15 |
| 11 | P11 | **a-reyhan-1412 + a-discount-cut: January.** DSO **3-5 and 10-14 Jan -6% -> 0%** (£1,225 -> about £1,303); **15-31 Jan -5% -> 0%** (£2,895 -> about £3,048); **keep the DSO on 6-9 Jan** (£658). Min 3 kept. | PriceLabs 3064196 (+Vrbo) > DSO | comp-central: 3-14 Jan P30-P44 kept, `recommend` **+5%**; 10-12 Jan P67 kept but P47 / -6% wider; market January under P50 on 29 of 29 (-£884), under P25 on 11. Stated override: 0% gives +6.4% / +5.3% vs +5% supported (your direction to cut PriceLabs discounts) | +£231 x 0.763 x 0.200 = **£35** (upper bound) | Corentin | 2026-12-15 |
| 12 | P04 | **a-reyhan-1412 + a-p04-dec-0912.** (a) **DSO 20-21 Dec -5% -> 0%** (166 / 166 -> about 175 / 175). (b) **22-23 Dec +2% hold; min stay 22-23 Dec 2 -> 3** and **15 Dec min 2** (moot after tonight): confirm or revert (policy). (c) **DSO 9 Jan and 15-17 Jan -5% -> 0%, 10-14 Jan -6% -> 0%, 25-28 Jan -5% -> 0%** (£1,815 -> about £1,918). (d) 4-8, 18-24 and 29-31 Jan: hold. | PriceLabs 3562176 > DSO | comp-east: 20-24 Dec P0 / -24.7% (n 1), about +10% (thin; stated low end = revert); 9-12 Jan band +10% to +29%, stored +17% to +38%; 13-17 Jan stored +7% to +36%; 25-28 Jan band -1% to +16%; 50% vs 24% booked; `recommend` +10% / +10% | +£18 x 0.500 + £103 x 0.250 = **£35** (upper bound) | Corentin | 2026-12-15 |
| 13 | P13 P11 P20 EW19 P04 EW13 P06 P05 | **a-reyhan-1412 (P13) + t-pl-1819dec-0412.** (a) **3064856 DSO 3-7 and 10-14 Jan -6% -> 0%** (copies to 3090701): 3064856 £1,630 -> about **£1,734**, 3090701 £1,659 -> about **£1,766**. (b) **Booking Recency Factor off on 3090701 and 3064856** (still ON; returns about 28 Dec). (c) 3064856 Occupancy Based Adjustment Aggressive -> Market Driven. Keep base 270. Then Market Driven on 3064196, 3547481, 3593000, 3593001, 3562176, 3288517, 3166592; recency off portfolio-wide. | PriceLabs 3064856 > DSO; each listing > Customizations > Occupancy Based Adjustment / Booking Recency Factor | comp-west: 3-10 Jan P22-P44, 0.4-5.5% under the line; 10-11 Jan below market P25; 13 Jan OBA -15% -> -20%; pricelabs (e): recency ON both; section 5: the -15% band put EW13 / EW19 on the floor | +£104 x 0.765 x 0.317 = **£25** (one flat sells once; upper bound); (b) / (c) not quantified | Corentin / Reyhan | 2026-12-15 |
| 14 | EW13 EW19 | **a-eaglewharf-0212 (day 14) + a-reyhan-1412 (EW).** **End the 20% offer on EW19 and EW13**; EW19 DSO **30 Dec +10% -> +20%, 31 Dec +20% -> +30%** (318 / 347 -> about 347 / 376); EW13 DSO **3-31 Jan -> 0%** (from -4% / -2%; £5,192 -> about £5,338) and **17-23 Dec -2% -> 0%** (20-23 Dec £768 -> £784); EW19 **3-31 Jan -2% -> 0%** (£5,137 -> about £5,242) and **14-17 Dec -4% -> 0%** (£408 -> £425); EW13 25 Dec +10%: confirm or revert; rest of the setup table (Eagle Wharf section). | Airbnb 1831296715867275872 / 1830618525454456201 > Discounts; PriceLabs 3593001 / 3593000 > DSO | channel §9: EW19 30 Dec-3 Jan £821.52 vs £1,141 (-£319.48); comp-central: EW19 NYE P0 / -33% wider; EW13 January P0-P33 kept, fix-listing; EW19 8 of 52 nights at the £165 floor | offer 0.18 x £1,141 x 0.267 = £55 + NYE £58 x 0.72 x 0.267 = £11 + EW13 Jan £146 x 0.72 x 0.136 = £14 + EW19 Jan £105 x 0.72 x 0.133 = £10 = **£90** (+ December £16 x 0.72 x 0.276 + £17 x 0.72 x 0.267 = £6) (upper bound) | Corentin | 2026-12-15 |
| 15 | P11 | **a-reyhan-1412 (P11 darts) + a-p13-record: hold today's price (£767 on 15-18 Dec); no further cut. Confirm or revert the 14-16 Dec -4%** against policy `darts_override_24oct` (+5%). If you keep the policy: DSO 14-16 Dec -4% -> +5% (15-16 Dec £347 -> about £380; not supported by comps). Answer ">£300" (today 15-17 Dec avg £180.3): confirm, or record it as superseded. | `policy.json`; PriceLabs 3064196 (+Vrbo) > DSO 14-16 Dec | comp-central: list **P71 / +19% kept (n 7), P83 / +20% on 16-18 Dec**, `recommend` -7% there; market **-£178 vs P50, under P50 4 of 4**; paid basis at 0.763 about £196/n = about -10% vs kept median £217 (estimate); next 7 29% vs 50% | Not quantified (hold) | Corentin | 2026-12-15 |
| 16 | EW13 P04 P05 | **a-reyhan-1312 (updated in place).** (a) **EW13 16 Dec (tomorrow) fixed £400 -> fixed £165 (the floor), min 1 kept** (confirm or revert). (b) P04 22-23 Dec +2% recognised; min 2 in row 12. (c) P05 base 580: recognise and record. (P20 14-16 Dec now in row 9; P06 +5% removed.) | PriceLabs 3593000 / 3562176 / 3166592; `policy.json` | comp-central: EW13 card £438 **P100 / +72% wider (n 15)**, supported card £268.80 (**P60 / +6% wider**); one-night hole between the 15 Dec block and the 17 Dec arrival | Not quantified (£288 room at £400 vs £118.80 at £165 per sale; sale probability not measured) | Corentin | 2026-12-15 |
| 17 | P05 | **t-p05-valentine-2211 (stage 1, 24th day).** **DSO 13-16 Feb -2% -> +10%** (477 / 450 / 452 / 451 = £1,830 -> about **£2,053**); review on 17 Dec for the rest (card about £553 supported). Min 4 kept. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central: card £451.50 **P25 / -9% kept (£497, n 4)**, P50 / -2% wider; supported card about £553 (estimate) | +£223 x 1.000 x 0.88 x 0.600 = **£118** (estimate, upper bound) | Corentin | 2026-12-17 |
| 18 | EW13 SEG | **t-ew-blocks-1212 / t-seg-blocks-2411.** Who placed the EW13 15 Dec (tonight) and Scott Ellis 23 Nov-17 Dec blocks (11 Dec 20:23-20:24, Smoobu) and why. | Smoobu > Calendar > 3593000 / 3588993 | occupancy: unchanged; author NOT CHECKED; SEG 17-20 Dec 411 / 426 / 481 / 418 lifted by the block | Not quantified | Corentin | 2026-12-16 |
| 19 | SEG | **t-seg-fee-1312 (day 3).** Find the per-stay £165 on the Scott Ellis Airbnb card (£150 cleaning + £15; which fee NOT CHECKED); record it or revert. | Airbnb 1823298025501355473 > Pricing > Fees; Smoobu > 3588993 > fees | channel §4c: every line 0.9 x Smoobu + £165 (17-20 Dec, 31 Dec-3 Jan, 1-3 Jan); SEG only | £15 per stay (guest side) | Corentin | 2026-12-15 |
| 20 | SEG | **t-seg-bcom-1112 (question).** Which Booking.com promotions stacked on the 3-24 Jan stay; intended on long stays? **No Booking.com discount proposed for change.** | Booking.com extranet (Scott Ellis) > Reservations / Promotions | NOT CHECKED (WAF 07:07:56Z); £189.46/n all-in, P0 / -39% kept; -£1,730.32 (-31.1%) vs the Weekly plan | Not quantified (size only) | Corentin | 2026-12-16 |
| 21 | P12 | **a-p12-hold (only if row 1 = continuing).** comp-east 15 Dec: **18-21 Dec at least +15%; 21-24 Dec about +5%; 23-26 Dec about +10%; 26-28 Dec about +10%; 15-18 Dec hold (Reyhan's -5%); 11-14 Jan about -5%; 14-17 Jan -5% to -10%** (estimates). | PriceLabs 2699998 (+Vrbo) > DSO | comp-east: 18-21 Dec band £332.67 (n 5) P0 / -32.7%; 23-26 Dec stored -25.5%, band -12.3%; 26-28 Dec band -24.1% (n 3); 11-14 Jan stored -1.4% P33, band +4.2%; `recommend` +5% (30) / fix-listing (60); OBA -15% | Not quantified (conditional) | Corentin | 2026-12-15 |
| 22 | P01 | **t-p01-1820block (confirm).** If the 18-20 Dec block was not intended: reopen at today's price, min 3: 214 / 218 / 194 = **£626**. | Smoobu > Calendar > Bowsprit Point; PriceLabs 3320302 | comp-east: 18-20 Dec stored £381.25 (n 2), market P40 | £626 x 0.765 = **£479** (upper bound) | Corentin | 2026-12-15 |
| 23 | P13 | **t-p13-monthly25-0512 (high).** Airbnb 3064856 **Monthly 25% -> 20%** (policy). | Airbnb 1571600691689064213 > Pricing > Discounts | channel §2 / §9: 3-31 Jan host side **£3,645.00 vs £3,888.00 at 20% (-£243.00)**; 3090701 at 20% | **-£243.00 per 28-night stay** (none on the books) | Corentin | 2026-12-15 |
| 24 | P20 | **t-p20-guests-1911 (confirm or revert, day 27).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | channel §9: 26-27 Dec at 6 search guests, line £656.20 incl. £40 extra guest; comp-west `personCapacity` 6 | Not quantified | Corentin | 2026-12-15 |
| 25 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it**; 250 not supported (fifth day). | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: at 250, 3064856 3-6 Jan P22 / -20.1% (6.0% under the line) | Not quantified | Corentin | 2026-12-16 |
| 26 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0%. | Airbnb host 660820693 > 1657859794156786222 > Discounts | channel §6: 1657 22-24 Dec / 20-23 Dec / 4-7 Jan 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-15 |
| 27 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb; P06 27 Dec-4 Jan; EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14 (P0 / -36.7% all-in), P06 -£368.36 beyond the cards | **£1,637.68 realised beyond the public cards** (partly estimates) | Corentin | 2026-12-15 |
| 28 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec (checked out 14 Dec): price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-16 |
| 29 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 11. | `policy.json` | January 3-31 Jan open £4,778 (market §3a) | Not quantified (decision) | Corentin | 2026-12-15 |
| 30 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-16 |
| 31 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried; not re-read | **£260.30 at stake (not verified)** | Corentin | 2026-12-16 |
| 32 | P06 P12 SEG P20 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **P06 24 Dec £440, P06 25 Dec £465**, P12 25 Dec £288, **Scott Ellis 30 Dec £845, 31 Dec £1,006**, P20 26 Dec £596; and the P11 9-14 Dec reservation price. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §7: **0 of 5** (WAF 07:07:56Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-15 |
| 33 | P12 P11 P13 P04 P06 | **a-bcom-cancel (question).** Rate plan and reason for the 16 cancellations. | Booking.com extranet | channel §7: **34 / 18 / 16 continuing, 33 / 17 / 16 handback-aware**; unchanged; no Booking.com booking since 8 Dec | Not quantified | Corentin | 2026-12-16 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov. | `policy.json`; PriceLabs 3547481 | 1-31 Jan min 3 (Reyhan's DSOs), 15-16 Dec min 3, 26 Dec min 1, 27-31 Dec min 5-6, Feb min 4 | Not quantified | Corentin | 2026-12-16 |
| 35 | P06 P13 | **t-p06-review-2711 / t-p13-review-2311.** Read and answer the reviews behind P06 4.38 (13), P13 3090701 4.42 (12) / 3064856 4.31 (13). | Airbnb > Reviews | comp-central / comp-west: comp medians 4.67 / 4.75 | Not quantified | Corentin | 2026-12-16 |
| 36 | P06 P20 P05 | **t-airbnb-flex15-1611.** Open the P20 27 Dec-3 Jan breakdown; Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 4) | Corentin | 2026-12-16 |
| 37 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? | Airbnb P05 > Discounts | channel §3: far-out cards 0.880 (carried); 11-16 Feb -£220.80 | £221.88 / £220.80 per stay | Corentin | 2026-12-16 |
| 38 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; and with row 4 confirm whether the Smoobu "-10% within 14 days" (policy 21 Oct) is still set and fired on the 15-22 Dec stay. | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | channel §1: the rule is on record; current state NOT CHECKED (no API); further 0.9 on 15-22 Dec = £85.90 (estimate) | about £87 per 5-night stay (carried); £85.90 on 15-22 Dec (estimate) | Corentin | 2026-12-16 |
| 39 | P02 | **t-p02-vrbo (updated).** Vrbo copy `_ca1c…` (last push 24 Feb 2026): occupancy 100% -> 0% and recommended 194 -> "Unavailable" since 14 Dec, cause UNKNOWN. Keep or remove the copy. | PriceLabs > Vrbo 4438728 > Sync | pricelabs M4 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-16 |
| 40 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-bcom-minstay-1811, t-bcom-breakdown-1511, t-cleaning-commission, t-p05-1521-live, a-p11-bcom-stack, t-p04-xmas-1711, a-reyhan-0912, a-reyhan-2011:** carried questions (see JSON). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-16 |

**Carried medium items** (a-amenities, a-p04-monthly, a-p20-conversion, a-tidy, a-titles, t-comps, t-p05-0609, t-p13-commission, t-unmapped, t-p20-delivery) are in the JSON with today's status.
- **a-tidy gains:** `booked_price` rolled on 131 of 146 booked nights (rate_leak is "paid vs today's price"); `rate_leak_next_30` and kpi_summary still omit 3090701; `price` vs `user_price` differ on SEG 29 Dec (701 / 731), P20 15 Dec (253 / 240) and 16 Dec (238 / 225); pagination fault day 19.

## Top 5 for today
1. **Decide P12 today (day 12): it is on sale from tonight** (Smoobu £199 min 3; Airbnb 17 of 25 bookable, 15-18 Dec £669) and Reyhan repriced it again. **Close 1455 on 16-19 Dec and 2-3 Jan now** (day 46; a check-in on the booked 16-20 Dec is possible tomorrow). Confirm or revert the P06 reopening (day 7).
2. **Confirm or revert Reyhan's 14 Dec 18:38-18:46Z batch (21 DSO saves, 10 listings) and ask who else uses the login** (two different IP addresses on one login): revert P20 16 Dec -5%, P04 20-21 Dec -5% (P0 / -25%), P05 4-7 Jan -5% (P67 / +2%), EW13 17-23 Dec -2%, EW19 14-17 Dec -4%, SEG 29-30 Dec cut (P0 on every NYE stay, +10% supported); recognise P12 15-17 Dec -5% (if continuing), P05 12-31 Jan -5%, SEG 31 Dec min 3. P11 -4% vs the darts +5% policy: your call (hold the price).
3. **Undo the January discounts the comps reject:** P20 +15% on 3-14 Jan / +5% on 15-31 Jan (P8-P10, -27% to -29%); P11, P04 (9-17 and 25-28 Jan), P13 (revert -6%, about +6.4%), EW13 / EW19 to 0%; switch P13 Booking Recency off (back about 28 Dec) and Aggressive OBA to Market Driven (the -15% band put EW19 on the £165 floor on 8 nights).
4. **Read the P13 15-22 Dec Airbnb breakdown and the Smoobu "-10% within 14 days" rule** (on record 21 Oct; it fits the 0.585 paid; state NOT CHECKED); hidden layers £5,003.56 / £6,357.25 (day 47). **End the 20% offers on Scott Ellis (29 Dec-3 Jan -£992.32; about £433) and Eagle Wharf (EW19 NYE -£319.48)**; EW13 16 Dec £400 -> £165 for tomorrow night.
5. **Fix the refresh (day 28): strict FAIL 7/18**; the 11 edited listings skipped the nightly run for the third day; the 14 Jan and 30 Dec band steps are pending on them; P03 pushed unlogged again; P02 Vrbo copy went to 0% / "Unavailable".

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - Tiers today (channel §11): **0.765** at lead 1-26; 0.811 at 27; 0.855 at 28; **0.900** to lead 57; 1.000 from 58 (visible Early booking 5.3-10%); **0.850** same day; **0.720 Scott Ellis and both Eagle Wharf flats**; **paid 0.585 on P13 15-22 Dec**.
  - Owner net per £100 Smoobu (channel §13): Airbnb model £84.50; observed £76.05 / £71.83 / £68.53 / £64.64 / £60.84 at 0.900 / 0.850 / 0.811 / 0.765 / 0.720; **P13 15-22 Dec £49.45**; Booking.com Scott Ellis 21 n £57.31; Booking.com model £97.75; Direct model £90.00.
  - Target: **Airbnb 1.00x before visible discounts by 2026-12-21** (rows 4, 27, 38).
- **PriceLabs-side discounts (your direction).** Today: January -5% / -6% on P04 / P11 / P13 / P20, EW13 -4% / -2%, EW19 -2%, SEG -4%, P05 4-7 Jan -5%; December P04 20-21 -5%, P11 14-16 -4%, P20 14-16 -5%, EW19 14-17 -4%, EW13 17-23 -2%, P12 15-17 -5%; the Aggressive 16-30-day band now -15% / -20%; Booking Recency ON everywhere (P13 back about 28 Dec). Target: only your recorded overrides, Market Driven bands and recency off by 2026-12-18 (rows 5, 7, 9-16).
- **Booking.com.** Cancellations since 24 Oct **16 of 34 (continuing) / 16 of 33 (handback-aware)**, unchanged; **no Booking.com booking since 8 Dec (7 days)**; target under 20% by 2026-12-31 (rows 30, 33). Promotion stacks on long stays (Scott Ellis -31.1% beyond the Weekly plan): document per flat (row 20). P11 is Booking.com only at next-7 29% vs 50%: visibility and conversion, not price (section 8).
- **Distribution.** Nights offered that are not ours: P12 from tonight if handed back (row 1); 1455 sells booked nights (row 3); P06 open nights if not confirmed (row 2). Target 0 by 2026-12-15.
- **Airbnb monitoring (bookings made 1-14 Dec vs 17-30 Nov, mapped; channel §8):** **5 / 36 n / £201.06 per n vs 10 / 34 / £172.45** - the count fell **-50%, exactly half, not more than half, so no alert**; nights +5.9%, £ per night +16.6% (P05 £243.21 lifts it; P13 £110.44 and P20 £139.34 are the lowest). **SEG 0 vs 2 (no SEG Airbnb booking for 16 days); EW 5 vs 0** (all at 0.72). Portfolio: one Airbnb booking in the last 5 days. Unsynced 1455 NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).** KPI: card vs like-for-like median. Today **SEG NYE P0 / -16% to -21% wider; SEG 17-21 Dec P0-P17 / -25% to -31%; SEG 3-24 Jan sold P0 / -39% kept; EW19 NYE P0 / -33%; EW13 January P0-P33 / -17% to -37% kept; EW13 16 Dec P100 / +72% (the one over-priced night)**. Target **-10% or better by 2026-12-21** (rows 6, 7, 14, 16); then 3 reviews each by 2027-01-31.
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.815 |
  | P13 3090701 / 3064856 | **4.42 (12)** (was 4.36 (11)) / 4.31 (13) | 4.75 (16) |
  | P06 | 4.38 (13) | 4.67 |
  | P04 synced 1657 | 4.33 (12) | 4.83 (unsynced 1455: 4.69 (26)) |
  | P05 | **4.78 (41)** | 4.50 |
  | P01 | 4.75 (4) | 4.825 |
  | P20 | 5.0 (4) | 4.815 |
  | Scott Ellis | 0 reviews | 4.88 (34) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.82 (35.5) |
  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - The -0.15 cap binds on P12, synced P04 and 3064856; 3090701 eased to -0.132 with its new review; P06 at -0.116. **P05 (+0.112) is the only flat where the rating supports a premium** - which is why its base 580 and the +10/+12% engine rise hold.
  - Fixes: answer reviews (row 35); map 1455 to keep its 26 reviews (row 3); review requests after December / NYE stays (P13 15-22 Dec arrives tonight; EW13 17-20 Dec is next). Target: P13 twins and P06 4.6 by 2027-01-31; P20 5 reviews (now 4); Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.** P11 next-7 29% vs 50% at list P71-P83: conversion and Booking.com visibility, not price. P12 60-day `recommend` fix-listing. P13: no lift / view / balcony amenity listed while 1205241472054931937 (lift / balcony / view) rose +33.5% on 18-20 Dec (a-amenities). Eagle Wharf weekend min 4 hides January Fridays (row 14); P04 one listing, not two (row 3); P20 parking first photo and capacity (row 24); no "Free cancellation" pill on ours.
- **Gap fill and length of stay.**
  - **0 mapped orphan nights in the next 60.** Tonight unsellable: P04 15 Dec (min 2, one-night gap before 16 Dec). EW13 16 Dec 1-night min 1 at £400 (row 16: price it at £165 to sell). Exact-only runs: P06 15-16 Dec, P06 24-26 Dec (24 Dec min 3 makes the 2-night shape unbookable), P11 23-25 Dec, P05 2-5 Feb.
  - Min stay below policy: **P04 15 Dec and 22-23 Dec min 2** (row 12). Min 4+ within 60 days (pricelabs M3): P14 26 nights, EW19 16, EW13 13, P04 13, SEG 11, P20 7, P13 5 each, P05 4; EW13 28 Dec min 6.
  - Single nights at min 1: P05 21 / 29 Dec (£1,993 / £2,463, gap-blockers); P20 26 Dec £518; EW13 16 Dec £400.
  - Mid-term (91+ nights): NOT CHECKED. 7-night stays are where the Airbnb stack bites hardest (P13 15-22 Dec 0.585): fix the hidden layers before pushing length of stay. Price 28+ night offers at the policy 20% monthly; P13 3064856 Monthly back to 20% first (row 23).
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). Target 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £64.64 on an Airbnb 0.765 sale and £49.45 on the P13 0.585 sale.
- **Event compression** (market §4-§5): **6 n / £137.2** (14 Dec 7 / £176.0). **The drop is only P11 15 Dec leaving the window** (tonight, still £50.6 under); **like-for-like the gap GREW £129.0 -> £137.2** (P20 16 Dec +£11.0 from Reyhan's -5%; P11 16 Dec +£2.6 from Reyhan's -4%; P11 3 Jan -£3.2). Venue-event only **5 / £131.6** (14 Dec 6 / £169.0).
  - P20 16 Dec £47.4 (Darkness O2 / Horse Show; row 9 reverts the -5%); P11 16 / 17 Dec £43.6 / £26.6 (row 15); P11 3 Jan £13.4 (row 11); P11 24 Dec £5.6; P11 23 Dec £0.6.
  - Not counted: P11 15 Dec £50.6; P20 15 Dec Don Toliver £30.5; EW 20 Dec EW13 £11.6, EW19 £8.5; EAG P20 12 / 13 Jan £12.3 / £5.3; MegaCon 24 Jan P20 £4.1, P04 £1.4; **Cisco Live P20 8-12 Feb £69.5, P04 £40.5**; ExCeL 24-28 Feb P20 £51.5, P04 £18.7; P05 14 Feb £11.3.
  - **The market was flat overnight** (cells -0.9 to +3.0 points; P50s -£2 to +£8): every price move is Reyhan or the engine. Mile End firmed most (+3.0 / +2.0) from the weakest base (Christmas-NYE -19.4 vs STLY); Barking 15-24 Dec +6.2 vs STLY; Shepherd's Bush Christmas-NYE +5.2.
  - Next events (search summaries; **theo2.co.uk and pdc.tv not fetchable from this network**: data gap): Don Toliver Tue 15 Dec (conflict did not reproduce), The Darkness 16, **Greg Davies 17 Dec (one listing says 16: new conflict)**, Kasabian 18, Amr Diab Sun 20 Dec; darts R1 to 19 Dec, R2 20-23 Dec, R3-R4 27-29 Dec, SF 2 Jan, final 3 Jan (P11); **Arsenal v Man Utd Sat 19 vs Sun 20 Dec (new conflict)**; Horse Show 17-21 Dec; Disney On Ice 24 Dec-3 Jan; NYE; Arsenal v Brentford Tue 5 Jan (moved from 6 Jan); EAG 12-14 Jan; Source Fashion 19-21 Jan (new); London Art Fair 19-24 Jan; MegaCon 23-24 Jan; Genomics 27-28 Jan; **Cisco Live 7 vs 8 Feb start (new conflict)** to 12 Feb; England v France 14 Feb 15:10; England v Italy 20 Feb; NoVacancy 24-25 Feb; motor shows 26-28 Feb.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (15 Nov-14 Dec, 14 units) | **41.9%** (176 n; 14 Dec 43.8%, 184 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£205.31** (14 Dec £204.33) | £205 | 2026-12-31 |
| RevPAR, last 30 | **£86.04** (14 Dec £89.52) | £129 | 2026-12-31 |
| Revenue, last 30 | **£36,134.84** (176 n; 14 Dec £37,597.05 / 184; window roll: 14 Nov out 9 n / £1,651.24, 14 Dec in 1 n / £189.03; exact) | - | - |
| Last 365 | **2,316 n / £433,090.26** / 48.8%, ADR £187.00, RevPAR £91.27 (14 Dec 2,319 / £433,397.89; 14 Dec 2025 out 4 n / £496.66, 14 Dec 2026 in 1 n / £189.03) | - | - |
| Booked next 30 (Smoobu, occupancy.md; the kpi_pack `forward_occ_30` covers 16 Dec-13 Jan and excludes tonight) | **47.5%** (95/200, £26,775.55) handback-aware; continuing **45.2% (104/230, £28,628.62)**; change = window roll only (14 Dec out with 7 open nights; 13 Jan in with P05 booked £213.08) | each unit at least market + 10 pts | 2026-12-21 |
| Booked next 60 (Smoobu) | **31.1%** (118/380, £32,050.01); continuing **28.9% (127/440, £33,903.08)** | at least market + 10 pts | 2026-12-21 |
| 7-day pickup, net | **+7 n / +£773.06** (only the P13 stay; the 8 Dec bookings dropped out, 31 n / £6,751.70); forecast was right | at least 10 bookings a week, net positive | 2026-12-21 |
| P13 forward | **63.3% (19/30)** vs market 37%; sold 15 Dec-2 Jan; January P22-P44 under the line | January 3-14 at least market + 10 pts | 2026-12-28 |
| P06 (reopened) | **15/20 = 75.0%** vs market 40%; open £590 + £1,211 | decision recorded | 2026-12-15 |
| P11 forward | **40.0% (12/30), Soft**; next-7 29% vs 50%; darts 15-18 Dec £767 unsold | at least market (40%) + 10 pts | 2026-12-21 |
| P04 / P20 forward | **50.0% (15/30) / 46.7% (14/30), Soft** | 60%+ | 2026-12-21 |
| P05 forward | **66.7% (20/30)** | 65%+ (met; hold) | 2026-12-21 |
| Lapsed unsold | 14 Dec 7 unit-nights (£2,080 list); tonight 5 open (£1,419 list), P04 unsellable | 0 avoidable | 2026-12-16 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -60.3% (30 d, Soft)** | decision recorded | 2026-12-15 |
| 18 Oct raised flats, net since rise | **+82 n / +£19,791.98 all stays; like-for-like +38 / +£9,794.21 handback-aware, +48 / +£11,836.31 continuing**; P06 +40 / +£9,301.44 (lfl +6 / +£1,345.77); P05 +27 / +£8,580.95; P11 -3 / -£1,527.55; P09 -3 / -£244.70; P01 0; P12 +21 / +£3,681.84 continuing (+11 / +£1,639.74 policy); P04 comparison +57 / +£7,094.93; P13 (not a comparison unit) +31 / +£4,992.51 | positive without P05 | 2026-12-21 |
| Booking.com since 24 Oct | **34 / 18 / 16 continuing; 33 / 17 / 16 handback-aware**; no Booking.com booking since 8 Dec | under 20% cancelled | 2026-12-31 |
| Booking.com markup applied | **0 of 5** (WAF) | x1.15 on every flat | 2026-12-16 |
| Airbnb hidden layers | **£5,003.56 confirmed / £6,357.25 incl. estimates, unchanged (day 47)**; cut-off still lead 57 yes / 58 no | 1.00x before visible discounts | 2026-12-21 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates) + P13 15-22 Dec £237.51 vs the 0.765 card | breakdowns received | 2026-12-16 |
| PriceLabs-side discounts | Reyhan's 13-14 Dec batches live; 16-30-day OBA -15% / -20% on Aggressive listings; recency ON everywhere | your recorded overrides only; Market Driven; recency off | 2026-12-18 |
| PriceLabs refresh | **t-pl-push-1811 day 28: strict 7/18 FAIL (seventh night)**; 18/18 by age; 7/18 push-to-push; refresh clause 7/18 | rule decided; 3 clean mornings | 2026-12-18 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights over £2** | 0 | daily |
| P13 twins distinct | **Different** (3090701 1.6-2.1% dearer on 3-13 Jan; 3064856 dearer from 14 Jan) | always different (policy) | daily |
| Unsellable nights (next 60) | **0 mapped orphan nights**; P04 15 Dec (tonight); EW13 28 Dec min 6 | 0 outside policy | 2026-12-16 |
| Barking two-listing risk | **1455 sells booked 16-20 Dec, 2-4 Jan** + all January | 0 | 2026-12-15 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-21 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P0 / -16% to -21%; EW19 NYE P0 / -33%; EW13 January P0-P33** | -10% or better | 2026-12-21 |
| Missed compression | **6 n / £137.2** (14 Dec 7 / £176.0; the drop is only P11 15 Dec leaving the window; like-for-like £129.0 -> £137.2); venue-event only 5 / £131.6 | under 5 nights | 2026-12-21 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-21; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.27-4.78; comp medians 4.50-4.83; P20 5.0 (4); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Process notes:** (a) the market agent sent **two read-only `get_neighbourhood_data` calls (3588993, 3593000) in one message**, breaking the one-at-a-time rule (no write; correct ids returned); every other call was one per message. (b) **comp-west found 30 Airbnb search pages that first came back without prices** and re-fetched them (all priced on the second pass); **earlier days were not audited**, so some past "not returned" cells may be the artefact. (c) **P12 handback day: day 12 used**; comp-east said 11 in its text and 13 in its header / JSON. (d) **The Dispatcher removed staff IP and email fragments from the dashboard and section text**; this report contains none. **Recommend:** the market agent keeps PriceLabs calls one per message; comp agents log empty-price pages as a check line every day.
2. **P13 15-22 Dec:** the Airbnb booking breakdown, the guest thread and the **current state of the Smoobu "-10% within 14 days" rule** (on record in policy 21 Oct; the Smoobu API exposes no channel pricing rules): NOT CHECKED. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb (rows 4, 38).
3. **Refresh:** cause of the P03 pushes (13 Dec 15:52Z, 14 Dec 16:50Z; no log); why a daytime save removes a listing from the nightly wave; why the P02 Vrbo copy went to 0% / "Unavailable"; whether the 11 skipped listings get a catch-up push today: NOT CHECKED / UNKNOWN. Source: PriceLabs support (row 8).
4. **Login:** who was behind the second IP address on Reyhan's login: NOT CHECKED. Source: you / PriceLabs account users (row 5).
5. **P12:** owner agreement on the handback date; Airbnb / Booking.com / Vrbo closure from tonight: NOT CHECKED. Source: you / Reyhan (row 1).
6. **Engine:** OBA values for yesterday are back-calculated (inference); the band table was read for EW13 only (others assumed); P05 split by factor, EW13 27 Dec +16%, P04 20-21 Dec rise, 3090701 13 Jan +2.5% and SEG 1-2 Jan DSOs not read; EW19 30 Dec 0-15-day factor not read. Customization changes are not in `get_user_logs`; profiles read live on 4 listings only (3064856, 3090701, P05, P14).
7. **`rate_leak_next_30` rolls with `booked_price`** (131 of 146 booked nights moved overnight): read it as "paid vs today's price"; **the P13 jump -27.5% -> -47.2% is the roll, not a new leak**; the pack omits 3090701. PriceLabs = Smoobu not verifiable for 3090701, Scott Ellis, EW13 and EW19 (no Smoobu column): add them to `id_map` (a-tidy).
8. **Booking.com live and markup:** NOT CHECKED (AWS WAF 07:07:56Z; not bypassed). **Vrbo** (proxy 403), Agoda (not tried) and Direct (no URL) NOT CHECKED; Vrbo +8% and Direct -10% unconfirmed. The P11 darts paid-basis position uses the carried 0.763 ratio (estimate).
9. **1455:** own calendar and reservations NOT VERIFIED (row 3). Card moves without room moves (P12 15-18 Dec +£40; 1657 11-14 Jan -£16; 1455 -£25 on 12-13 Jan stays): cause NOT VERIFIED. P20 same-day factor 0.85: cause NOT CHECKED.
10. **Comps:** SEG kept n 0 on every NYE stay (wider n 2-5); P20 26 Dec like-for-like n 0 (eleventh day); P12 18-21 and 26-28 Dec band only (n 5 / n 3); P04 Christmas n 0-2; P13 December kept n 1. "Probably booked" readings are inference. P01 1684834789445533643 not returned for 5 days (first retirement candidate).
11. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace UNKNOWN except P12 (continuing), P11 and P13 (STLY incomplete) and P02.
12. **Events:** theo2.co.uk and pdc.tv do not resolve for WebFetch (search summaries only). New date conflicts: **Arsenal v Man Utd 19 vs 20 Dec, Cisco Live 7 vs 8 Feb, Greg Davies 16 vs 17 Dec**; Newcastle KO 15:00 vs 17:30; Amr Diab 19 vs 20 Dec listing. No 15 Dec market.csv at pull time (copied forward and appended). Files end 13 Feb (180-night floor / ceiling shares NOT CHECKED). P15-P19 need the second-account keys (t-unmapped).

```json
{
 "scoreboard": {
  "note": "15 Dec 2026. Last 30 nights = 15 Nov-14 Dec, 14 Smoobu units (kpi_pack portfolio_last30, exact; occupancy: 184 - 9 + 1 = 176; £37,597.05 - £1,651.24 + £189.03 = £36,134.84). Last 365 from kpi_pack portfolio_last365 (2,319 - 4 + 1 = 2,316; exact). Forward and pickup from occupancy.md (live Smoobu, 07:05Z), handback-aware per policy, continuing-P12 view alongside; kpi_pack forward_occ_30 covers 16 Dec-13 Jan excluding tonight, so occupancy.md is used. No booking made, changed or cancelled overnight; change = window roll only. Scott Ellis and Eagle Wharf 13 / 19 (unmapped) not counted. Airbnb hidden-layer cost from channel §1. Booking.com totals from channel (live NOT CHECKED, WAF). Refresh from pricelabs C1. Missed compression from market §5. RGI unknown: no comp occupancy.",
  "items": [
   {
    "label": "Occupancy last 30",
    "value": "41.9% (14 Dec 43.8%)"
   },
   {
    "label": "ADR last 30",
    "value": "£205.31 (14 Dec £204.33)"
   },
   {
    "label": "RevPAR last 30",
    "value": "£86.04 (14 Dec £89.52)"
   },
   {
    "label": "Revenue last 30",
    "value": "£36,134.84 (14 Dec £37,597.05; window roll: 14 Nov out 9 n / £1,651.24, 14 Dec in 1 n / £189.03)"
   },
   {
    "label": "Nights last 30",
    "value": "176 (14 Dec 184)"
   },
   {
    "label": "Last 365",
    "value": "2,316 n / £433,090.26 (14 Dec 2,319 / £433,397.89; 14 Dec 2025 out 4 n / £496.66, 14 Dec 2026 in 1 n / £189.03)"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "95/200 = 47.5% (£26,775.55); change = window roll only (14 Dec out, 13 Jan in with P05 booked £213.08)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "118/380 = 31.1% (£32,050.01)"
   },
   {
    "label": "Booked next 30 / 60 (continuing P12)",
    "value": "104/230 = 45.2% (£28,628.62) / 127/440 = 28.9% (£33,903.08)"
   },
   {
    "label": "7-day pickup net",
    "value": "+7 n / +£773.06 in both views (the 8 Dec bookings dropped out, 31 n / £6,751.70; yesterday's forecast right)"
   },
   {
    "label": "Airbnb hidden-layer cost",
    "value": "£5,003.56 confirmed / £6,357.25 incl. estimates (unchanged, day 47); cut-off lead 57 yes / 58 no"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "34 / 18 / 16 continuing; 33 / 17 / 16 handback-aware; none since 8 Dec"
   },
   {
    "label": "Booking.com markup x1.15 evidenced",
    "value": "0 of 5 (WAF)"
   },
   {
    "label": "Missed compression",
    "value": "6 n / £137.2 (yesterday 7 / £176.0; the drop is P11 15 Dec leaving the window; like-for-like the gap grew £129.0 -> £137.2); venue-event 5 / £131.6"
   },
   {
    "label": "PriceLabs refresh (t-pl-push-1811)",
    "value": "Day 28: strict 7/18 FAIL (seventh night); 18/18 by age; 7/18 push-to-push"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy)"
   },
   {
    "label": "Direct share",
    "value": "1.47%"
   }
  ]
 },
 "actions": [
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Unchanged 15 Dec: Advice carried: before Agoda goes live with the 33% new-listing discount set a Smoobu Agoda markup of about +72% or at least +50%; agoda.com NOT CHECKED; not quantified",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 47, not fixed: £5,003.56 confirmed / £6,357.25 incl. estimates (unchanged); cut-off lead 57 yes / 58 no (9-12 Feb cards 0.900 / 0.900 / 1.000 / 1.000); P13 15-22 Dec paid room £773.06 = 0.585 x PriceLabs £1,321 fits 0.9 x 0.85 x 0.85 x 0.9 (estimate), the last 0.9 likely P13's Smoobu Airbnb rule 'last-minute -10% within 14 days' on record 21 Oct (current state NOT CHECKED, no API); read the P13 15-22 Dec Airbnb price breakdown and the P13 Smoobu Airbnb rules; then find and remove the hidden 0.9 and the 15% last-minute rule per apartment (3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592, 3593000, 3593001); keep visible discounts; change nothing until read",
   "gbp": 5003.56
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 15 Dec: free Airbnb fixes (lift P13/P04/P12; view/balcony; P20 parking in first photo); P13 comp 1205241472054931937 (lift/balcony/view) rose +17% to +35% on 15-20 Dec; no Free cancellation pill on ours",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P11 P12 P13 P04 P06",
   "priority": "high",
   "title": "Since 24 Oct 34 / 18 / 16 continuing, 33 / 17 / 16 handback-aware; unchanged 15 Dec (no Booking.com booking since 8 Dec); send rate plans and reasons for the 16 cancellations",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 15 Dec: Deadline passed (20 Nov); no decision recorded: £1,000 hold / waiver / ID check; record in policy",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P11 P04 P05 P20 P13",
   "priority": "high",
   "title": "After t-p11-block2029-2311: P11 DSO 3-5 and 10-14 Jan -6% -> 0% (£1,225 -> about £1,303), 15-31 Jan -5% -> 0% (£2,895 -> about £3,048), keep 6-9 Jan (£658); comp-central 3-14 Jan P30-P44 kept, recommend +5%; market January under P50 on 29 of 29 (-£884); stated override 0% (+6.4% / +5.3%) per Corentin's direction to cut PriceLabs discounts; Booking.com discounts kept; £231 x 0.763 x 0.200 = £35 upper bound",
   "gbp": 35
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 14: end the 20% offer on EW19 and EW13 (EW19 30 Dec-3 Jan £821.52 vs £1,141, -£319.48; NYE card P0 / -33% wider); EW19 DSO 30 Dec +10% -> +20%, 31 Dec +20% -> +30% (318 / 347 -> about 347 / 376); EW13 3-31 Jan -> 0% (£5,192 -> about £5,338) and 17-23 Dec -2% -> 0%; EW19 3-31 Jan -2% -> 0% (£5,137 -> about £5,242) and 14-17 Dec -4% -> 0%; EW13 25 Dec +10% confirm or revert; remove hidden 0.9; titles, map; next 30 EW13 27.6%, EW19 26.7%; £90 upper bound (+£6 December)",
   "gbp": 90
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 15 Dec: P04 £120, P06 £80, P20 +£40 at 6 search guests (re-seen 14 Dec), P05 £20/night above 6, Eagle Wharf £15 per extra guest; confirm and record",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 15 Dec: DSO 20-21 Dec -5% (Reyhan 14 Dec) -> 0% (166 / 166 -> about 175 / 175; comp-east 20-24 Dec P0 / -24.7%, n 1, thin); 22-23 Dec +2% hold, min 2 -> 3 confirm or revert (policy); 15 Dec min 2 lapses tonight; January DSO 9 and 15-17 Jan -5% -> 0%, 10-14 Jan -6% -> 0%, 25-28 Jan -5% -> 0% (£1,815 -> about £1,918); 4-8, 18-24, 29-31 Jan hold; next 30 50.0% vs market 24%; £18 x 0.500 + £103 x 0.250 = £35 upper bound",
   "gbp": 35
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 15 Dec: Booking.com Monthly-plan 28-night minimum not enforced on the 14-18 Nov stay; checked under t-bcom-minstay-1811 (NOT CHECKED, WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 15 Dec: Visible 12% early booking: not in policy: yours, or 0%?; far-out cards still 0.880",
   "gbp": 221.88
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 7, unconfirmed: Smoobu block still from 4 Jan 2027; confirm the reopening of 15 Dec-3 Jan (policy intentional_blocks P06 = from 4 Jan only) or revert; next 30 15/20 = 75.0% (£3,858.60); open 15-16 Dec £590 and 24-26 Dec £1,211 (24 Dec min 3; 24-27 Dec Airbnb £926.41 at 0.765); Reyhan 14 Dec removed 14-16 Dec +5%, 24 Dec +15% -> +10%; Visibility Booster on P06 NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 15 Dec: No change proposed (your direction); only ask: extranet breakdown of 4-8 Dec, 25-27 Nov and 9-14 Dec (still £502.80 for 5 n)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 12, undecided: the Booking.com stay checked out today and P12 is on sale from tonight (Smoobu 15 Dec £199 min 3, 15-27 Dec £2,978, from 6 Jan; Airbnb 17 of 25 stays bookable, 15-18 Dec £669; 24-27 Dec £566.86 vs £741 at 0.765); Reyhan repriced 15-17 Dec -4% -> -5%; 51 open nights £10,867; continuing 9/30 = 30.0%, pace -60.3%; owner agreement NOT CHECKED; decide (A) re-block from 15 Dec except booked 28 Dec-5 Jan, close Airbnb, stop the Vrbo copy, or (B) update policy then a-p12-hold",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (comp-east 15 Dec): 18-21 Dec at least +15% (band £332.67, n 5, P0 / -32.7%); 21-24 Dec about +5%; 23-26 Dec about +10%; 26-28 Dec about +10% (band -24.1%, n 3); 15-18 Dec hold (Reyhan's -5%); 11-14 Jan about -5%; 14-17 Jan -5% to -10% (estimates); recommend +5% (30) / fix-listing (60)",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Fifth day (comp-west): keep base 270 on both twins and record it; 250 not supported (3064856 3-6 Jan would be P22 / -20.1%, 6.0% under the line); January lever is reverting the -6% and the recency setting (t-pl-1819dec-0412)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P11 P20 P04 P13",
   "priority": "high",
   "title": "Updated 15 Dec: P11 darts 14 Dec lapsed, 15-18 Dec unsold at £767; Reyhan 14-16 Dec -2% -> -4% vs policy darts_override_24oct +5%: hold today's price, confirm or revert (comp-central list P71 / +19% kept, n 7, P83 / +20% on 16-18 Dec; market -£178 vs P50; paid basis at 0.763 about -10% vs kept median £217, estimate); answer '>£300' (today 15-17 Dec avg £180.3): confirm or record as superseded",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Unchanged 15 Dec: 5.0 from 4 reviews (comp median 4.815 / 18.5); target 5 reviews by 31 Jan; parking first photo; review requests after December and NYE stays; capacity 6 (t-p20-guests-1911); corrected: 31 Jan-7 Feb sold £160.77/n all-in = P0 / -36.7% vs median £254 (n 11), not £139.34 all-in (room £139.34/n); Airbnb paid room £/night -51% (last 14 vs prior 14)",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 15 Dec (comp-west): 3-13 Jan P8-P10, -26.8% to -29.3%, 13.9-17.1% under the x0.85 line on all 9 stays (engine OBA -15% deepened it); DSO 3-7 and 10-14 Jan -6% -> +8%, 8-9 Jan -5% -> +9% (= +15%; £2,354 -> about £2,707); 15-31 Jan -5% -> 0% (£3,490 -> about £3,664); 16 Dec -5% -> 0% (£238 -> about £251, low confidence); min 3 kept; 26 Dec +100% confirm, hold £518; £353 x 0.765 x 0.467 + £174 x 0.900 x 0.350 + £13 x 0.850 x 0.467 = £186 upper bound",
   "gbp": 186
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06 P13",
   "priority": "high",
   "title": "Updated 15 Dec: still live via other rows: P12 18-20 Dec -2% (handback, a-p12-hold), P20 January (a-p20-dec-0212), P04 January (a-p04-dec-0912; 15 Dec min 2 lapses tonight), EW19 3-31 Jan -2% (a-eaglewharf-0212); P13 13-18 Dec lapsed/sold; recognise EW13 / EW19 min 3; P11 January author NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-reyhan-1112",
   "status": "done",
   "prop": "SEG EW19",
   "priority": "high",
   "title": "Done 15 Dec: SEG 31 Dec min 4 -> 3 applied by Reyhan 14 Dec 18:45:35Z (our proposal); 31 Dec-3 Jan now sells on Airbnb (£1,684); the remaining NYE premium questions live in a-reyhan-1412",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Updated 15 Dec, still live: EW13 16 Dec (tomorrow) fixed £400 min 1 -> fixed £165 (the floor) confirm or revert (card £438 P100 / +72% wider, n 15; one-night hole); P04 22-23 Dec +2% recognised, min 2 -> 3 in a-p04-dec-0912; P05 base 580 recognise and record (implied median about £609, estimate); P20 14-16 Dec now in a-reyhan-1412 (-5%); P06 14-16 Dec +5% removed by Reyhan 14 Dec",
   "gbp": null
  },
  {
   "id": "a-reyhan-1412",
   "status": "open",
   "prop": "P04 P05 P11 P12 P13 P20 P06 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 15 Dec in place: Reyhan's 14 Dec 18:38:28-18:46:34Z batch added (21 DSO saves on 10 listings; group/account logs 0; no base/min/max change; two different IP addresses on one login, interleaved within seconds: ask whether anyone else uses the login). Confirm or revert as a batch: P20 14-16 Dec -2% -> -5% (16-19 Dec P0 / -17.3%; revert to 0%); P04 20-21 Dec -3% -> -5% (P0 / -24.7%; revert to 0%); P05 4-7 Jan -4% -> -5% (P67 / +2% kept; revert to 0%, £1,689 -> about £1,778); EW13 17-23 Dec -2% (new; to 0%); EW19 14-17 Dec -2% -> -4% (to 0%); SEG 29-30 Dec +10% -> +5% (NYE card P0 / -16% to -21%; +10% supported, about £3,544 -> £3,897 if the offer stays); P11 14-16 Dec -2% -> -4% vs policy darts +5% (hold price; confirm or revert); recognise P12 15-17 Dec -5% (continuing view), P05 12-31 Jan -5%, SEG 31 Dec min 3. Earlier 13 Dec lines (January -6% on P04, P11, P13, P20, EW) carried in a-discount-cut, a-p20-dec-0212, a-p04-dec-0912, t-pl-1819dec-0412, a-eaglewharf-0212",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "SEG EW13 P04 P05 P13 P20 P14 P11 P12",
   "priority": "high",
   "title": "Unchanged 15 Dec: confirm or revert SEG 4 Jan-12 Feb -4%, EW13 January (now -4% / -2%), P12 21-25 Dec (handback); February -2% on P04 / P05 / P20; P14 565/565, P20 min 180, P13 19-21 Dec +5% (sold); P05 21 / 29 Dec +300% min 1 (£1,988 / £2,229; pricelabs: orphan -20% applies first, then the DSO; gap-blockers, P100)",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Hygiene: add Scott Ellis, EW13, EW19 (and a ref for 3090701) to id_map (rate_leak_next_30 and kpi_summary still omit 3090701); booked_price rolled on 131 of 146 booked nights; price vs user_price differ on SEG 29 Dec (701 / 731), P20 15 Dec (253 / 240) and 16 Dec (238 / 225); pagination fault day 19",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 15 Dec: Titles for Barking and Camden; P05 Airbnb title change date NOT CHECKED; Eagle Wharf 13 / 19 own titles (a-eaglewharf-0212)",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 15 Dec: identified extra 15% £318.33 (P20 27 Dec-3 Jan); open the reservation breakdowns; Flexible-test comparison overdue; inside a-airbnb-rules",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12 P11 P06",
   "priority": "medium",
   "title": "Unchanged 15 Dec: P11 9-14 Dec (rate plan, promotions; £502.80 room vs £651.80 total), P06 17-24 Dec, P12 7-15 Dec, 28 Dec-6 Jan, P11 4-8 Dec, P13 22-27 Dec, P11 25-27 Nov",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P11 P12 P13 SEG P06 P20",
   "priority": "high",
   "title": "0 of 5 (WAF 07:07:56Z); screenshot Standard = ceil(Smoobu x 1.15): P06 24 Dec £440, P06 25 Dec £465, P12 25 Dec £288, Scott Ellis 30 Dec £845, 31 Dec £1,006, P20 26 Dec £596; and the P11 9-14 Dec reservation price; about £136.02 room (estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 15 Dec: Not verified (WAF 07:07:56Z): confirm NR 3, Weekly 7, Monthly 28, NR Weekly 7 minimums are enforced; send reservation details of P11 4-8 Dec, 9-14 Dec, P12 7-15 Dec, 28 Dec-6 Jan",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Unchanged 15 Dec: P11 9-14 Dec commission £117.32 = 18.0% of room + cleaning; P06 Booking.com 17-24 Dec 18.0% of total; SEG 3-24 Jan 15.0% of total; Airbnb stays 15.5% of room + cleaning (P13 15-22 Dec £143.08 of £923.06); accept or challenge",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "15 Dec: no comp retired or added; P01 41905186 reversed its Christmas rise (18-20 Dec 565 -> 362); P20 1684834789445533643 still inactive; SEG kept n 0 on every NYE stay; P20 26 Dec like-for-like n 0 (eleventh day); P13 December kept n 1",
   "gbp": null
  },
  {
   "id": "t-ew-blocks-1212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Unchanged 15 Dec: EW13 15 Dec (tonight) block (11 Dec 20:23, Smoobu); who and why NOT CHECKED; EW13 16 Dec £400 min 1 handled in a-reyhan-1312",
   "gbp": null
  },
  {
   "id": "t-p01-1820block",
   "status": "open",
   "prop": "P01",
   "priority": "high",
   "title": "18-20 Dec blocked (now 214 / 218 / 194 = £626); comp-east stored 18-20 Dec £381.25 (n 2), market P40; comp 41905186 reversed its Christmas rise (565 -> 362); confirm intent or reopen at today's price min 3; £626 x 0.765 = £479 upper bound",
   "gbp": 479
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Updated 15 Dec: Notting Hill Vrbo copy (last push 24 Feb 2026) went occupancy 100% -> 0% and recommended 194 -> Unavailable since 14 Dec, cause UNKNOWN; keep or remove the copy (P02 blocked on purpose)",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 46, not fixed: 1455 still sells booked nights 16-20 Dec £764, 16-19 Dec £594.06, 18-20 Dec £451, 15-17 Dec £461.55, 2-4 Jan £451.77, 2-5 Jan £599.41 (static, fourth day); a check-in on the booked 16-20 Dec is possible tomorrow; every January stay open; close 16-19 Dec and 2-3 Jan today, then unlist/block and map to 3562176",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 15 Dec: Barking 1657 Weekly 18% -> 15% (-£27.81 beyond policy, carried); Last-minute 15% on 1657 (14-16 Dec £263.50 at 0.850, lead 0): keep and record or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p04-xmas-1711",
   "status": "open",
   "prop": "P04 P13",
   "priority": "high",
   "title": "Recorded: Christmas sold 16-20 Dec and 24-27 Dec; 20-21 Dec now -5% after Reyhan's 14 Dec save (revert to 0% in a-p04-dec-0912, 166 / 166 -> about 175 / 175); 22-23 Dec min 2 confirm or revert; valid only if 1455 holds no booking from 20 Dec (1455 still sells booked 16-20 Dec, t-p04-doublebook)",
   "gbp": 240.41
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 15 Dec: St John's Wood 6-9 Nov paid 0.639x PL: send the price breakdown (same request as t-p05-0611feb-0412)",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05 P20 P06 EW19",
   "priority": "critical",
   "title": "Unchanged 15 Dec: Check only: open the Airbnb guest breakdowns of P05 12-21 Jan (-£589.17 beyond the card), 6-11 Feb, 1 Feb night, P20 31 Jan-7 Feb (-£172.14; corrected position £160.77/n all-in, P0 / -36.7% vs £254, n 11), P06 27 Dec-4 Jan (-£368.36, weaker basis) and EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517; change nothing",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-1521-live",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 15 Dec: confirm on Airbnb that 15-21 Dec (£2,962.17) is live; Smoobu / PriceLabs show 15-20 Dec booked",
   "gbp": null
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 15 Dec: Long stay 10% from 5 nights live (11-16 Feb card -£220.80); keep and record, or 0%",
   "gbp": 220.8
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "24th day: 13-17 Feb card £451.50 = P25 / -9% kept (£497, n 4), P50 / -2% wider; supported card about £553 (estimate); stage 1: DSO 13-16 Feb -2% -> +10% (477 / 450 / 452 / 451 = £1,830 -> about £2,053); min 4 kept; rest after review 17 Dec; £223 x 1.000 x 0.88 x 0.600 = £118 (estimate, upper bound)",
   "gbp": 118
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 15 Dec: P06 4.38 (13) vs kept median 4.67; qp -0.116; review text NOT READ; answer it; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 15 Dec: confirm Camden is not handed back and record it; gates the January DSO removal (3-31 Jan £4,778 open, market §3a)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 15 Dec: payout on cancelled 9-14 Dec and Standard terms NOT CHECKED; your call on stricter terms inside 14 days; no Booking.com discount touched",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Booking.com 9-14 Dec stay checked out 14 Dec: base £502.80 for 5 n; open the reservation for the 12-13 Dec price and any modification charge (extranet, WAF); about £345-£521 at stake (estimate, carried)",
   "gbp": 345
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 15 Dec: Airbnb 28 Nov-1 Dec reduced after check-out (room £517.90 -> £210.07); possible clawback £260.30 (NOT VERIFIED); check Airbnb Earnings > Transaction history",
   "gbp": 260.3
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 15 Dec: Shepherd's Bush 12-16 Oct commission 26.3%: re-test on the room + cleaning basis (Airbnb stays now confirm 15.5% of room + cleaning)",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Updated 15 Dec: Long stay 10% on 5+ nights live on both twins: keep and record, or 0%; with a-airbnb-rules confirm whether the Smoobu '-10% within 14 days' rule (on record 21 Oct) is still set and fired on the P13 15-22 Dec stay (further 0.9 = £85.90, estimate)",
   "gbp": 87.12
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Airbnb 3064856 Monthly 25%: 3-31 Jan host side £3,645.00 vs £3,888.00 at policy 20% = -£243.00 per 28-night stay (none on the books); 3090701 at 20%; set Monthly 20% on 1571600691689064213",
   "gbp": 243.0
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Updated 15 Dec: 3090701 new review, now 4.42 (12); 3064856 4.31 (13) vs comp median 4.75; review text NOT READ; P13 15-22 Dec (arrives tonight) is the next review chance; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 15 Dec: delivery date (or cancelled) not given; update policy listing_facts.P20.block_20_21_nov; price hold",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 27: Airbnb capacity 6 (26-27 Dec at 6 search guests, line £656.20 incl. £40 extra guest; personCapacity 6) vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Policy min stay ended 30 Nov; min 3 held only by DSOs (1-31 Jan Reyhan's -5% / -6%; 15-16 Dec min 3; 26 Dec min 1; 27-31 Dec min 5-6; Feb min 4); Corentin to state the rule and record it",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 P11 P20 EW19 P04 EW13 P06 P05",
   "priority": "high",
   "title": "Not actioned: Booking Recency still ON on both P13 twins (returns about 28 Dec); revert 3064856 DSO 3-7 and 10-14 Jan -6% -> 0% (copies to 3090701; £1,630 -> about £1,734, £1,659 -> about £1,766; comp-west P22-P44, under the line); 3064856 OBA Aggressive -> Market Driven, then Market Driven on 3064196, 3547481, 3593000, 3593001, 3562176, 3288517, 3166592 (the 16-30-day band went to -15%, -20% on P13 13 Jan; EW19 on the £165 floor 8 nights); recency off portfolio-wide; keep base 270; £104 x 0.765 x 0.317 = £25 upper bound",
   "gbp": 25
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Day 28: strict rule FAIL seventh night, 7/18 (blocked / pinned listings only); 18/18 by age; 7/18 push-to-push (26 h 07-10 m); refresh clause 7/18; the 11 listings Reyhan edited in daytime skipped the nightly run (third day); 14 Jan / 30 Dec band steps pending on them; P03 pushed 14 Dec 16:50Z with no log entry (second day); P02 Vrbo copy to 0% / Unavailable; decide the rule (redefinition with 'refreshed since 00:00Z'), raise with PriceLabs support; batch DSO edits before 00:00Z",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Offer day 24: 29 Dec-3 Jan sells at £2,551.68 vs Smoobu £3,544 (-£992.32); 29 Dec-2 Jan -£820.68; 31 Dec-3 Jan -£590.52 (now on sale after min 4 -> 3); 17-20 Dec -£369.04; NYE cards P0 / -16% to -21% wider (comp-central); end the 20% offer (29 Dec-3 Jan card about £670.92/n, estimate); 17-21 Dec hold; confirm property, channels, capacity, cleaning, base 450; map; 0.18 x £3,544 x 0.679 = £433 upper bound",
   "gbp": 433
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "NOT CHECKED (WAF 07:07:56Z): Scott Ellis Booking.com 3-24 Jan, 21 n, £189.46/n all-in, P0 / -39% kept; -£1,730.32 (-31.1%) vs the Weekly plan; which promotions stacked, intended on long stays? No Booking.com discount proposed for change",
   "gbp": null
  },
  {
   "id": "t-seg-blocks-2411",
   "status": "open",
   "prop": "Scott Ellis Gardens 3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 15 Dec: Scott Ellis block 23 Nov-17 Dec (extended 11 Dec 20:24, Smoobu); who and why NOT CHECKED; it lifts 17-20 Dec (411 / 426 / 481 / 418); confirm (record) or remove",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 3: every Scott Ellis Airbnb card = 0.9 x Smoobu (offer) + £165 per stay (17-20 Dec, 31 Dec-3 Jan, 1-3 Jan); £150 cleaning + £15, which fee NOT CHECKED; record it or revert",
   "gbp": 15
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "",
   "priority": "medium",
   "title": "Unchanged 15 Dec: connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "No booking made, changed or cancelled overnight; last 30 down on the window roll, next 30 up one night",
   "evidence": "last 30 184 - 9 + 1 = 176 (41.9%, £36,134.84); next 30 94 + 1 = 95/200 = 47.5% (£26,775.55); pickup +7 / +£773.06 (8 Dec bookings dropped, 31 n / £6,751.70)"
  },
  {
   "agent": "occupancy",
   "severity": "critical",
   "ref": "P12",
   "title": "Handback day 12: Booking.com stay checked out today; P12 on sale from tonight",
   "evidence": "Smoobu 15 Dec £199 min 3, 15-27 Dec £2,978, from 6 Jan; continuing 9/30 = 30.0%, pace -60.3%; 51 open nights £10,867 (pricelabs C2)"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 still sells booked nights; check-in possible tomorrow (day 46)",
   "evidence": "bookable 16-20 Dec £764, 16-19 Dec £594.06, 18-20 Dec £451, 2-4 Jan £451.77, 2-5 Jan £599.41 (static, fourth day)"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Reyhan saved 21 DSOs on 10 listings 14 Dec 18:38:28-18:46:34Z from two different IP addresses on one login",
   "evidence": "pricelabs (a) / H1: 21 entries, all Reyhan; group/account logs 0; no base/min/max change; 7 listings edited against yesterday's proposal; SEG 31 Dec min 3 matched it"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Engine deepened the 16-30-day OBA band to -15% (P13 13 Jan -20%)",
   "evidence": "P11, EW13, P20 January -5/-6%; P13 13 Jan 172 -> 163; EW19 8 of 52 open nights at the £165 floor; P05 went the other way (+10/+12%, OBA to 0%)"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Refresh day 28: strict rule FAIL 7/18",
   "evidence": "only blocked/pinned listings passed; 11 edited listings skipped the nightly run (third day); 14 Jan / 30 Dec steps pending; P03 16:50:54Z push with no log entry; P02 Vrbo copy 0% / Unavailable"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "Portfolio",
   "title": "Hidden Airbnb layers unchanged at £5,003.56 / £6,357.25 (day 47)",
   "evidence": "cut-off lead 57 yes / 58 no; P13 15-22 Dec £773.06 = 0.585 x £1,321 fits 0.9 x 0.85 x 0.85 x 0.9 (estimate); Smoobu '-10% within 14 days' rule on record 21 Oct, state NOT CHECKED"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "Scott Ellis Gardens",
   "title": "20% offer day 24: 29 Dec-3 Jan sells £992.32 under Smoobu",
   "evidence": "£2,551.68 vs £3,544; 29 Dec-2 Jan -£820.68; 31 Dec-3 Jan -£590.52; 17-20 Dec -£369.04; +£165 per stay on every card"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Scott Ellis Gardens",
   "title": "31 Dec min 4 -> 3 applied (our proposal); 31 Dec-3 Jan now on sale",
   "evidence": "Reyhan 18:45:35Z; Airbnb 31 Dec-3 Jan £1,684; a-reyhan-1112 done"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "Scott Ellis Gardens",
   "title": "NYE cards P0 on every stay; +10% supported, the 29-30 Dec cut is not",
   "evidence": "29 Dec-2 Jan £569/n P0 / -16% wider (n 2); 31 Dec-3 Jan £561.33 P0 / -17% (n 5); kept n 0; recommend +10% (about £626/n)"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "January 13.9-17.1% under the x0.85 line on all 9 stays",
   "evidence": "3-13 Jan P8-P10, -26.8% to -29.3%; supported +15% on 3-14 Jan, +5% on 15-31 Jan; 16-19 Dec P0 / -17.3% (n 4)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "Engine rise +10/+12% supported; Reyhan's 4-7 Jan -5% not",
   "evidence": "4-12 Jan P50-P75, median +4.5%; 4-7 Jan P67 / +2% kept; implied base median £609 (estimate); Valentine's card P25 / -9% kept"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "Darts unsold; comps (list) and market disagree: hold the price",
   "evidence": "list P71 / +19% kept (n 7), P83 / +20% on 16-18 Dec; market -£178 vs P50, under P50 4 of 4; paid basis at 0.763 about -10% vs kept median £217 (estimate); next 7 29% vs 50%"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "January under the comps; +5% supported",
   "evidence": "3-14 Jan P30-P44 kept; market January under P50 on 29 of 29 (-£884), under P25 on 11"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "20-24 Dec P0 / -24.7% after Reyhan's -5%",
   "evidence": "n 1-2 (thin); January stored P0-P29; 9-12 Jan band +10% to +29%; next 30 50.0% vs market 24%"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P12",
   "title": "Continuing view: 18-21 Dec well under the band",
   "evidence": "18-21 Dec band £332.67 (n 5) P0 / -32.7%; 23-26 Dec stored -25.5%; 26-28 Dec band -24.1% (n 3); Airbnb 15-18 Dec £669"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "January under the line; base 270 holds, 250 not supported",
   "evidence": "3-10 Jan P22-P44, 0.4-5.5% under the line; 10-11 Jan below market P25; at 250 3064856 3-6 Jan P22 / -20.1%"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P13",
   "title": "3090701 new review: 4.42 (12)",
   "evidence": "3064856 4.31 (13) vs comp median 4.75; text NOT READ"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "Eagle Wharf 19",
   "title": "NYE card P0 / -33% wider; 8 January nights at the £165 floor",
   "evidence": "channel §9: 30 Dec-3 Jan £821.52 vs £1,141 (-£319.48)"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "Eagle Wharf 13",
   "title": "16 Dec fixed £400 is P100 / +72% wider",
   "evidence": "card £438 (n 15); supported card £268.80 = P60 / +6% wider; one-night hole between 15 Dec block and 17 Dec arrival"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Airbnb Monthly 25% on 3064856 vs policy 20%",
   "evidence": "3-31 Jan host side £3,645.00 vs £3,888.00 = -£243.00 per 28-night stay"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Booking.com unchanged: no booking since 8 Dec; markup 0 of 5",
   "evidence": "34 / 18 / 16 continuing, 33 / 17 / 16 handback-aware; live extranet NOT CHECKED (WAF 07:07:56Z)"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Missed compression 6 n / £137.2; like-for-like gap grew",
   "evidence": "yesterday 7 / £176.0; P11 15 Dec left the window; same nights £129.0 -> £137.2 (P20 16 Dec +£11.0, P11 16 Dec +£2.6 from Reyhan's cuts); venue-event 5 / £131.6"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Event date conflicts between sources",
   "evidence": "Arsenal v Man Utd 19 vs 20 Dec; Cisco Live 7 vs 8 Feb; Greg Davies 16 vs 17 Dec; theo2.co.uk and pdc.tv not resolvable (search summaries only)"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P02",
   "title": "Vrbo copy went to 0% occupancy / Unavailable",
   "evidence": "pricelabs M4: occupancy 100% -> 0%, recommended 194 -> Unavailable since 14 Dec; cause UNKNOWN; last push 24 Feb 2026"
  },
  {
   "agent": "comp-east",
   "severity": "medium",
   "ref": "P01",
   "title": "18-20 Dec block; comp reversed its Christmas rise",
   "evidence": "18-20 Dec now 214 / 218 / 194 = £626; comp 41905186 565 -> 362; stored £381.25 (n 2), market P40"
  }
 ],
 "top5": [
  "Decide P12 today (day 12): on sale from tonight (Smoobu £199 min 3; Airbnb 17 of 25, 15-18 Dec £669); close 1455 on 16-19 Dec and 2-3 Jan now (day 46; check-in possible tomorrow); confirm or revert the P06 reopening (day 7)",
  "Confirm or revert Reyhan's 14 Dec 18:38-18:46Z batch (21 DSO saves, 10 listings) and ask who else uses the login (two different IP addresses on one login): revert P20 16 Dec, P04 20-21 Dec, P05 4-7 Jan, EW13 17-23 Dec, EW19 14-17 Dec, SEG 29-30 Dec cut; recognise P12 15-17 Dec, P05 12-31 Jan, SEG 31 Dec min 3; P11 -4% vs darts +5% policy: your call (hold the price)",
  "Undo the January discounts the comps reject: P20 +15% on 3-14 Jan / +5% on 15-31 Jan (P8-P10); P11, P04 (9-17, 25-28 Jan), P13 revert -6%, EW13 / EW19 to 0%; P13 Booking Recency off and Aggressive OBA to Market Driven",
  "Read the P13 15-22 Dec Airbnb breakdown and the Smoobu '-10% within 14 days' rule; hidden layers £5,003.56 / £6,357.25 (day 47); end the 20% offers on Scott Ellis (29 Dec-3 Jan -£992.32; about £433) and Eagle Wharf (EW19 NYE -£319.48); EW13 16 Dec £400 -> £165",
  "Fix the refresh (day 28): strict FAIL 7/18; edited listings skipped the nightly run for the third day; P03 unlogged push; P02 Vrbo copy to 0% / Unavailable"
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Blocked to 20 Dec; 18-20 Dec 222 / 224 / 201 -> 214 / 218 / 194 (£626); comp 41905186 reversed its Christmas rise (18-20 Dec 565 -> 362); pushed 05:25:06Z"
  },
  {
   "ref": "P02",
   "change": "Intentional block; 30 Dec 235 -> 210, 14 Jan 153 -> 139; 14 Dec 2025 stay aged out of the 365 window; pushed 00:12:57Z (23 h 59 m 34 s); Vrbo copy 100% -> 0% occupancy, rec -> \"Unavailable\" (cause UNKNOWN)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; 29 Dec 546 -> 468, 27 Dec 397 -> 425, 12 Feb 298 -> 344 (min 4 -> 3); 16:50:54Z push with no log entry (second day, UNKNOWN)"
  },
  {
   "ref": "P04",
   "change": "Reyhan 18:43Z: 20-21 Dec -3% -> -5% (£325 -> £332, engine rose more); 15 Dec min 2 tonight, unsellable; 22-23 Dec min 2 still live; 13 Jan +5% engine step; 1455 day 46 (check-in possible tomorrow on booked 16-20 Dec); next 30 50.0%"
  },
  {
   "ref": "P05",
   "change": "Engine +10/+12% on 29 Dec-12 Jan (OBA -10% -> 0%), supported (P50-P75); Reyhan 4-7 Jan -4% -> -5% (not supported), 12-31 Jan -5% re-saved (supported); 14 Dec lapsed £449; 13 Jan entered booked (next 30 63.3% -> 66.7%); arrives tonight"
  },
  {
   "ref": "P06",
   "change": "Reyhan 18:40-18:41Z: 14-16 Dec +5% removed, 24 Dec +15% -> +10% min 3, 25 Dec +15% min 2; 14 Dec lapsed £290; 15-16 Dec £590 and 24-26 Dec £1,211 open; next 30 75.0% (15/20); block still from 4 Jan (day 7)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; 18-19 Dec 218 / 223 -> 209 / 215 (market P80); numbers only; pushed 05:24:46Z"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 05:08:29Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; pushed 05:25:41Z"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed 05:25:06Z"
  },
  {
   "ref": "P11",
   "change": "Darts 14 Dec lapsed, 15-18 Dec £767 unsold; Reyhan 14-16 Dec -2% -> -4% (vs policy +5%); comps P71-P83 list (-7% on 16-18 Dec) vs market -£178 under P50: hold; January -5/-6% engine (OBA -15%), P30-P44; 19-23 Dec record touched again, no change; next 30 40.0%"
  },
  {
   "ref": "P12",
   "change": "Day 12; Booking.com stay checked out today; on sale from tonight (Smoobu £199 min 3; Airbnb 17 of 25, 15-18 Dec £669); Reyhan 15-17 Dec -4% -> -5%; 27 Dec 259 -> 276 (Demand +19%); continuing pace -60.3%; 51 open nights £10,867"
  },
  {
   "ref": "P13",
   "change": "No booking change; the 15-22 Dec stay arrives tonight; 13 Jan 172 -> 163 (OBA -15% -> -20%); January P22-P44 under the line; recency still ON; 3090701 new review 4.42 (12); Monthly 25% gap -£243.00"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 nights £565 (£33,900); 0 / 0 / 0% booked; P100; 14 Dec lapsed, tonight open; pushed 05:28:24Z"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); reference comp 1617544963466664181 13-15 Jan 190 -> 170.5"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference set kept medians £183-£229"
  },
  {
   "ref": "P18",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P19",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P20",
   "change": "Reyhan 18:41Z: 14-16 Dec -2% -> -5% (16 Dec £244 -> £238; 16-19 Dec P0 / -17.3%); January -2/-6% engine (OBA -15%), now P8-P10 / -27% to -29%; 10-13 Jan card -9.3% in a day; 26 Dec £518 (wider P62); capacity 6 day 27; next 30 46.7%"
  },
  {
   "ref": "Scott Ellis Gardens",
   "change": "Reyhan 18:45Z: 29-30 Dec +10% -> +5% (29 Dec 818 -> 701 with the engine), 31 Dec +25% min 3 (min 4 -> 3, our proposal, works: 31 Dec-3 Jan on sale £1,684); NYE cards P0 / -16% to -21%; offer day 24 (-£992.32); £165 per stay; next 30 67.9% ex-blocks"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "Reyhan 18:46Z: 17-23 Dec -2% (new), 25 Dec +10% min 3; January -6/-7% engine, 10-11 Jan at the £165 floor; 16 Dec £400 min 1 still live (tomorrow); 27 Dec +16% engine; next 30 27.6%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "Reyhan 18:46Z: 14-17 Dec -2% -> -4%; 13 Jan 178 -> 165 (engine); 8 of 52 open nights at the £165 floor; NYE card P0 / -33% wider; tonight open £194; next 30 26.7%"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253",
   "recommendation": "Hold; off the agenda",
   "reason": "blocked to the 20 Dec handback; -3.8% vs P50 £263"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 201",
   "recommendation": "Confirm 200 and record, or revert to 220. Levers: DSOs (row 12)",
   "reason": "50.0% vs 24%; 20-24 Dec P0 (n 1-2); January stored P0-P29; recommend +10% / +10%; +16.3% vs P50 £172"
  },
  {
   "ref": "P05",
   "base": "580 / 536",
   "recommendation": "Hold 580 and record it. No further rise",
   "reason": "66.7% vs 45%; qp +0.112; 4-12 Jan P50-P75, median +4.5% vs the line; implied base median £609 (estimate); Valentine's P25 / -9%; +2.1% vs 4-BR P50 £568"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold",
   "reason": "reopening unconfirmed; qp -0.116; -15.4% vs P50 £422"
  },
  {
   "ref": "P09",
   "base": "176 / 177",
   "recommendation": "Off the agenda",
   "reason": "handed back"
  },
  {
   "ref": "P11",
   "base": "286 / 278",
   "recommendation": "Hold 286; the rec 278 cut is not supported",
   "reason": "40.0% vs 40%; darts list P71-P83 (paid basis about P40, estimate); January P30-P44, recommend +5%; -3.1% vs P50 £295"
  },
  {
   "ref": "P12",
   "base": "299 / 299",
   "recommendation": "Closed (= rec). Handback decision first",
   "reason": "+46.6% vs 2-BR P50 £204; continuing 30.0% vs 35%; 60-day fix-listing"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (both)",
   "recommendation": "Keep 270 and record it (fifth day). 250 not supported",
   "reason": "63.3% vs 37% (December sold); January P22-P44, under the line; +24.4% vs P50 £217"
  },
  {
   "ref": "P14",
   "base": "565 / 523",
   "recommendation": "Numbers only",
   "reason": "0% vs 35%; 60 of 60 at £565; P100"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 328",
   "recommendation": "Conflict: confirm 350 or record 330. January lever is the DSOs (row 9)",
   "reason": "46.7% vs 34%; January P8-P10, 14-17% under the line; +32.0% vs P50 £250"
  },
  {
   "ref": "Scott Ellis Gardens",
   "base": "450 / 446",
   "recommendation": "Hold 450 (rec within 1%); record it",
   "reason": "+20.0% vs 3-BR P50 £375; next 30 67.9% ex-blocks; NYE card P0 / -16% to -21% (0.72 layer)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295 and record it; fix the layers",
   "reason": "+70.5% vs 1-BR P50 £173; January card P0-P33 after the engine cut; 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295",
   "reason": "NYE card P0 / -33% wider (0.72 + OBA); 8 January nights at the £165 floor"
  }
 ]
}
```
