# Seeker Estates - Daily revenue report, 2026-12-17 (Thursday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them.**

**Inputs**
- `reports/2026-12-17/kpi_pack.json` and `kpi_summary.md` (10 check lines marked as failing, 9 yesterday).
- All seven sections in `reports/2026-12-17/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-16/daily-report.md`, the dashboard action list (17 Dec, before this step: 60 open; you changed none overnight), the full id list, the overnight brief, and `data/policy.json` (read first).
- The kpi_pack was built before the agents appended today's `market.csv`, `comps.csv` and `channel_checks.csv` (`missing` lists all three as empty), so ARI, RGI and price percentiles are null in the pack; the sections use the appended rows.
- **The kpi_pack `forward_occ_30` covers 18 Dec-15 Jan (29 nights, the price-file span) and leaves out tonight. The forward rows on the scoreboard use occupancy.md (Smoobu 17 Dec-15 Jan / -14 Feb, live GET 07:05Z).**
- The pack's `sync_issues` is empty on every ref, but `prices.csv` has 11 P12 nights where Smoobu and PriceLabs differ (pricelabs M1). This report uses the section figure.
- I made no PriceLabs, Smoobu or OTA call. Sizing uses `data/snapshots/2026-12-17/prices.csv` and the sections. **PriceLabs = Smoobu on every open night of the mapped listings except P12 (11 nights, +5.1% to +5.5% in Smoobu)**. This cannot be checked for 3090701, Scott Ellis, EW13 and EW19 because they have no Smoobu column. EW19 is probably stale, because it was refreshed after edits and not pushed (pricelabs C1).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- P02/P03/P07 blocks are intentional, so they get numbers only. **P06 is listed under `intentional_blocks` with no date. Its Smoobu block still starts 4 Jan 2027, so 17 Dec-3 Jan counts as inventory, and the reopening stays with you as "confirm or revert" (day 9).** P14 gets numbers only (special setup).
- P13 is one flat (3064856 + 3090701). **The two listings must differ slightly and never be identical. Since Reyhan's 16 Dec shared -5% they are identical on every 3-15 Jan night** (section 10).
- **P04 is never open for fewer than 3 nights.** Reyhan re-saved 20-23 Dec at min 2 on 16 Dec. That goes to you as "confirm or revert".
- Not raised again: the Booking.com +15% markup and derived plans (only whether +15% is live); Visibility Booster; 15% weekly / 20% monthly stay discounts (only gaps beyond them); Booking.com promotion stacking (size only); P20 max 4 guests (the capacity-6 display stays confirm or revert); P11 darts +5% (`darts_override_24oct`: only whether Reyhan's -5% conflicts with it).
- **Handbacks: P08, P09, P10 out; P01 after 20 Dec. P12 after 13 Dec per policy, shown both ways.** The post-handback Booking.com stay was cancelled overnight, and P12 is fully on sale again (section 3). Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion. **Reyhan's edits that conflict with a standing decision go to you as "confirm or revert". The ones that follow the evidence are recognised as such.** Most of the 16 Dec batch runs against your direction (section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:** new price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. Live price = Smoobu = PriceLabs `price` (`prices.csv` 17 Dec), except on P12 18-27 Dec, where the unpushed PriceLabs price is used and the gap is shown. Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`) as run by the comp sections. Any override is stated with its reason.

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".

## 0. Data reconciliation and process notes (read first)

1. **Process: market sent four read-only `get_neighbourhood_data` calls (3562176, 3593000, 3588993, 3064196) in one message**, against the one-at-a-time rule. All four were read-only and returned normally; nothing was written. Every other PriceLabs call by every agent went out on its own (pricelabs 14, market 17 incl. the four, comp-west 9, comp-east 7, comp-central 7, occupancy 1, channel 2).
2. **P12 handback day count: day 14 used everywhere.** Occupancy, channel and comp-east say day 14; pricelabs C2 says "day 15". Yesterday was day 13.
3. **Staff personal data and the IP count.** pricelabs, channel, market, comp-central and comp-west all report **two different IP addresses on one login** for the 16 Dec batch, interleaved within seconds. comp-east saw one address on its two saves (P12, P04), which is a subset of the batch. This report says "two different IP addresses on one login" and prints no address and no email. This is the fourth day running with more than one address (14, 15 and 16 Dec).
4. **P12 cancellation time.** PriceLabs `get_pms_reservations` gives `cancelled_on` **17 Dec 04:37:58Z**. Smoobu `modifiedAt` shows 05:37:57 (Smoobu clock). occupancy reads the one-hour difference as Smoobu stamping in CET; that is an inference, not verified. channel reads the Smoobu stamp as GMT, which would make the 05:38:10Z PriceLabs refresh follow the import by 13 s. **04:37:58Z is used.** Whether the 05:38:10Z refresh was the cancellation import is still an inference.
5. **comp-west: 0 of 955 Airbnb search pages came back without prices** (0 of 871 yesterday). comp-central and comp-east had 0 failures.
6. **`rate_leak_next_30` and `booked_price`:** `booked_price` rolled on 99 of 106 nights that were booked on both days (channel §11). Read the leak figures as "paid vs a moving reference". The pack still omits 3090701.

## 1. Overnight: NO new stays, ONE cancellation (P12)

**Whole Smoobu account (mapped and unmapped): 0 records created, 0 removed, 1 changed** (occupancy, channel). `reservations.csv` went 728 -> 727: 0 new, 1 status change, 1 aged out.

| Change | Detail | View |
|---|---|---|
| **P12 Booking.com 20-28 Dec, CANCELLED** | 8 n, room **£1,498.33** (£187.29/n), made 15 Dec 23:29 (Smoobu); **cancelled 17 Dec 04:37:58Z** (PriceLabs `cancelled_on`), about 29 hours after it was made and 3 nights before arrival. Price elements unchanged (room £1,498.33, cleaning £150, commission £247.25, VAT £249.72); **no cancellation-fee or penalty line**. Whether Booking.com kept a fee: NOT CHECKED (extranet, WAF). | **Continuing view only** (it never counted handback-aware) |
| Aged out of last-365 | a P02 Airbnb 13-16 Dec 2025 stay (3 n, £372.00). Its nights had already left the 365-day window, so it moves no 365-day figure, only P02's booking profile (66 -> 65 bookings). | - |

- **What the cancellation reopened:** P12 is now one open 11-night run 17-27 Dec in Smoobu (250 / 267 / 277 / 259 / 281 / 273 / 280 / 301 / 299 / 300 / 331 = **£3,118**; min 2 on 17-19 and 26-27 Dec, min 3 on 20-25 Dec), plus 6-15 Jan (10 n, £2,073). The same 8 nights 20-27 Dec list at £2,324 (Smoobu) / £2,208 (PriceLabs) against the £1,498.33 the cancelled stay paid.
- **Availability / min-stay changes (17 Dec-11 Feb, `/api/rates`):** P12 20-27 Dec closed -> open (cancellation); **EW13 20-23 Dec min 3 -> 2** (Reyhan's 16 Dec DSO). **EW19 18-20 Dec is still min 3 in Smoobu** although PriceLabs has min 2, because EW19 was not pushed after the edit (inference). Nothing else changed: no block was added or removed on any mapped unit.
- **16 Dec lapsed unsold: 4 mapped unit-nights, £1,255 list** (P06 £251 min 1, P11 £190 darts, P14 £565, P20 £249). The continuing view adds P12 £246. **EW13 16 Dec (Reyhan's fixed £400, min 1) lapsed unsold** (no EW13 record was created); EW19 £202 lapsed.
- **Tonight (17 Dec) open: 3 mapped unit-nights, £1,037 list**: P11 £200 (min 2, darts), P14 £565, P20 £272 (min 2). P04, P05, P06 and P13 are booked. The continuing view adds **P12 £250 (min 2), on sale on Airbnb at £439.45 for 17-19 Dec**. Unmapped: Scott Ellis open (£362, min 3; the block ended with the 17 Dec departure); EW13 booked (Airbnb 17-20 Dec arrives today); EW19 open, Smoobu £170 min 3 vs PriceLabs £209 min 2 (EW19 not pushed; cause of the lower Smoobu figure NOT CHECKED).
- **P06 Booking.com 17-24 Dec arrives today** (policy block, numbers only).

## 2. Reyhan's 16 Dec edits: 27 log entries, 18 saves, against your direction (new id a-reyhan-1612)

**Source:** pricelabs (a), H1, H3; channel §8, §12; market §2; comp-east "What changed"; comp-central "Overnight"; comp-west sources. `get_user_logs` listing: **27 entries, all Reyhan, 16 Dec 21:41:16-21:46:04Z**: 18 saves (16 DSOs, 2 minimum-price changes), plus 9 copies to Vrbo copies and 3090701. Group and account logs: 0. No base change. **The saves came from two different IP addresses on one login.** No entry between 16 Dec 00:00Z and 21:41Z.

**Login question (for you; no names or addresses needed): two different IP addresses on one login again, interleaved within seconds, the fourth day running. Does anyone else use Reyhan's PriceLabs login?** Who was behind each address: NOT CHECKED.

**This batch re-added most of the PriceLabs discounts the 15 Dec batch had removed, and deepened several to -5%. That runs against your direction (keep Booking.com discounts, cut PriceLabs discounts), so the batch goes to you as "confirm or revert".** It is recorded as a new item, **a-reyhan-1612** (id checked: not in the existing id list). a-reyhan-1512 is updated in place for what is still live from 15 Dec.

| Save (16 Dec, Z) | Listing | Edit (was) | Effect on open nights | Evidence | Verdict |
|---|---|---|---|---|---|
| 21:41:16 | **P12** (+Vrbo) | 16-19 Dec **-5% min 2** (no price since 15 Dec 23:53Z) | 18-19 Dec 274 / 285 -> 253 / 263 (about half DSO, half the occupancy step after the cancellation) | comp-east (continuing): 18-19 Dec **hold**; the -5% is not supported (band n 4-5); market P69-P70 | **Post-handback edit: confirm or revert with the handback (row 1)** |
| 21:41:32 | **P11** (+Vrbo) | darts 16-18 Dec -2% -> **-5%** min 2 | 17 Dec stayed 200; 18 Dec 233 -> 236 (engine) | policy `darts_override_24oct` +5%; comp-central list P67 / +8% kept, `recommend` hold; market -£31 / -£30 vs P50 | **Fourth change against the policy +5%: confirm or revert** (section 8) |
| 21:41:37 | **P11** | 23-25 Dec +2% -> **-1%** min 2 | 23-25 Dec 237 / 231 / 238 (engine rose more) | comp-central 23-25 Dec **P75 / +12% kept**, `recommend` hold | **Premium cut against your direction; level supported: confirm (hold)** |
| 21:41:42 / :45 | **P11** (+Vrbo) | 3-7 Jan -3% -> **-5%**; 10-14 Jan -2% -> **-5%**, min 2 | 3-14 Jan £1,505 -> £1,466 (-£39) | comp-central every January stay **P14-P43, `recommend` +5%** | **Not supported: revert to 0% (row 11)** |
| 21:42:20 / :30 | **P13** 3064856 (+3090701, Vrbo) | 3-7 / 10-14 Jan -2% -> **-5%** min 2 | 3064856 £1,682 -> £1,623; 3090701 £1,692 -> £1,623; **twins now identical** | comp-west: P56 -> **P22-P38**; **+3% supported (back to -2%)**; policy `twin_listings` | **Not supported: back to -2%, and make the twins differ (row 12)** |
| 21:43:05 | **P20** | 16-17 Dec **-5%** min 2 (no price) | past dates (16 Dec lapsed; 17 Dec £272 tonight) | - | moot after tonight |
| 21:43:13 | **P20** | 5-7 Jan **-5%** min 2 (removed 15 Dec) | 5-7 Jan £729 -> £694 (-£35) | comp-west: 5-7 Jan P43 / -3.8% (was -0.4%); 3-8 Jan stays P9-P27; **+5.3% supported** | **Not supported: revert to 0% (row 9)** |
| 21:43:25 | **P04** | 20-23 Dec -2% -> **-5%**, **min 2** | 171/173/172/173 -> **164/166/165/167** (-£27) | comp-east: band-op +8% to +27%, market P47-P50; **about +10% supported** | **Price: not supported (row 10). Min 2: policy conflict, confirm or revert** |
| 21:43:39 | **SEG** | 17-18 Dec **-2% min 3** | 18 Dec 402 -> 388; makes 17-19 unbookable | comp-central 17-20 Dec P25 / -20% wider, `recommend` fix-listing 0% | **Confirm or revert** (no cut supported) |
| 21:43:52 | **SEG** | **1-2 Jan -2% min 2** (new) | 616 / 603 -> 594 / 584 (-£41) | comp-central: NYE still P0; +10% supported | **New Year discount against your direction: revert (row 7)** |
| 21:44:27 | **EW13** | 20-23 Dec -2%, **min 3 -> 2** | 2-night 20-22 Dec on sale (£267.84 room) | comp-central: 2-night stays P0-P32, below the medians: **supported** | **Follows the evidence: recognise the min 2** (the -2% stays in row 13) |
| 21:44:35 | **EW13** | 24-26 Dec **+5% min 3** (25 Dec was +10%) | 222 / 222 / 237 -> 212 / 213 / 230 (-£26) | market: EW13 24-25 Dec over the fortnight (priced) | **Premium cut against your direction: confirm or revert** |
| 21:44:46 / 21:45:32 | **EW13 / EW19** | **minimum price 165 -> 150** | EW13 9 open nights below £165 (lowest 10 Jan £155, live); EW19 10 in PriceLabs (lowest £156, not pushed) | comp-central: `recommend` fix-listing 0%; **the lower floor is not supported** (10-13 Jan P17 -> P12, -17% -> -25%) | **Revert to 165 (row 13)** |
| 21:45:15 | **EW19** | 16-21 Dec -2%, **min 2** (was 15-17 Dec -2% min 3) | PriceLabs only (not pushed) | - | with the push question (row 8) |
| 21:46:04 | **EW19** | **3-31 Jan -2% -> -4%** | £5,121 -> £4,978 in PriceLabs (not pushed) | comp-central EW January P12-P33 | **Not supported: 0% (row 13)** |

- **The 21:41-21:46Z push wave was triggered by these saves.** Each listing was pushed 17-26 s after its last save (P12 21:41:35Z ... EW13 21:45:12Z). **EW19 was refreshed at 21:46:08Z, 4 s after its last save, and NOT pushed**, so its last push is still 16 Dec 07:57:55Z. The new £150 floor, the January -4% and the 18-21 Dec min 2 are in PriceLabs only (comp-central sees EW19's Airbnb cards unchanged).
- **The P05 (07:20:17Z) and P06 / EW19 (07:57:55-56Z) daytime pushes on 16 Dec have no log entry.** Cause UNKNOWN.
- **Measured effect on open nights, 16 -> 17 Dec (pricelabs H1):** P11 January -£39; 3064856 -£59; 3090701 -£69; P20 5-7 Jan -£35; P04 20-23 Dec -£27; P12 18-19 Dec -£43 (part occupancy); SEG 1-2 Jan -£41; EW13 January -£63; EW19 January -£143 (PriceLabs only).
- **Follows the evidence (recognise): EW13 20-23 Dec min 2 only.**
- **Policy conflicts:** **P04 20-23 Dec min 2** (`listing_facts.P04.min_stay_rule`; the 2-night 20-22 Dec stay is on sale on Airbnb 1657 at £252.45); **P13 twins identical on 3-15 Jan** (`listing_facts.P13.twin_listings`); **P11 darts -5% vs `darts_override_24oct` +5%** (fourth change).
- **Against your direction (new or deepened PriceLabs discounts):** P11 16-18 Dec, 3-7 / 10-14 Jan, 23-25 Dec; P13 3-7 / 10-14 Jan; P20 5-7 Jan; P04 20-23 Dec; EW19 3-31 Jan; SEG 17-18 Dec and 1-2 Jan; EW13 24-26 Dec premium cut; EW13 / EW19 floors.

## 3. P12 Mile End: the post-handback sale is cancelled, and P12 is fully on sale again (CRITICAL, day 14)

**Source:** occupancy (P12 cancellation); pricelabs C2, (c); channel §2, §3; comp-east Priority 1; market §3a.

- **Policy: last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu has no such block.** Day 14 undecided. Owner agreement NOT CHECKED.
- **The only post-handback sale (Booking.com 20-28 Dec, £1,498.33) was cancelled 17 Dec 04:37:58Z.** It sold at market P29 (comp-east). No fee line in Smoobu; fee kept by Booking.com NOT CHECKED.
- **On sale on Airbnb (channel §3, comp-east): yes, including tonight and the reopened 20-27 Dec.** comp-east: **26 of 31 rechecks bookable**, the 5 misses all explained by min stay or the booked stay. Cards: **17-19 Dec £439.45 room (0.850, tonight)**; 18-20 Dec £416.15; **20-23 Dec £621.93**; **20-27 Dec £1,524.62** (Weekly -£269.08); 24-27 Dec £688.49; 10-13 Jan £475.06. Whole gap 18-28 Dec £2,344 all-in from £2,732. Booking.com: NOT CHECKED (WAF); Smoobu has 20-27 Dec open, so Standard is probably open again (inference).
- **Sync: Smoobu is +5.1% to +5.5% above PriceLabs on 11 nights (18-27 Dec and 15 Feb): £3,084 vs £2,929, +£155** (pricelabs C2). Cause from `reason`: after the cancellation, P12's next-30 occupancy fell 57% -> 30%, the occupancy factor went 0% -> -5% at the **05:38:10Z refresh, which was not pushed** (last push 21:41:35Z). Example: 21 Dec Smoobu £281 = 268 x 1.05 (occupancy 0%); PriceLabs £267 (occupancy -5%). **Airbnb shows the Smoobu level** (channel).
- **Live P12 DSOs on the reopened nights:** 17-19 Dec -5% min 2 (Reyhan 16 Dec 21:41:16Z); 20 Dec -2% min 3; **21-23 Dec +5% min 3, 24-25 Dec +10% min 3, 26-27 Dec +5% min 2 (Reyhan 15 Dec 13:27Z, moot while booked, live again)**; 10-14 and 17-21 Jan min 2 with no price (15 Dec).
- **Vrbo copy:** still reads 43 / 57 / 28% (next 7 / 30 / 60) against the parent's 0 / 30 / 15%; `get_listing_prices` shows 20 Dec-5 Jan "Unavailable" on the copy; last refresh 16 Dec 21:41:37Z, before the cancellation. Public Vrbo calendar: NOT CHECKED (proxy 403).
- **Market (numbers only):** 18-27 Dec PriceLabs **£2,724 = 1.22x mixed P50 (£2,225)**, under P75 on 9 of 10; Smoobu £2,868 = 1.29x P50, over P75 on 7 of 10. Mile End is the weakest submarket (Christmas-NYE **-18.0 vs STLY**). The cancelled stay paid 0.84x P50. market's estimate: an 8-night resale at today's price is unlikely; short stays on 18-20 Dec possible (estimate, not a probability model).

| View | Next 30 (17 Dec-15 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (28 Dec-5 Jan only; 16 Dec 17/30 = 56.7%) | 9/60 = 15.0% | **-13 n / -£2,529.17 / -57.7%** (16 Dec -25.9%); 90 d -75.1% | 17-27 Dec **£3,118** (Smoobu); 6-15 Jan £2,073 |

- **Decision (row 1, critical, escalated): (A) handed back:** close P12 everywhere from **17 Dec** except the booked 28 Dec-5 Jan: Smoobu > Calendar > 2699998 re-create the block; Airbnb 1414703602412646285 > Calendar: close; Booking.com extranet > Mile End > Calendar: close; Vrbo copy: stop the push; Reyhan's P12 DSOs become moot. **(B) continuing:** update `policy.json handbacks.P12` (remove the 13 Dec last night and the 2027 block note), push PriceLabs, then a-p12-hold.
- **If continuing (comp-east, continuing view):** **18-22 Dec hold** (room 253-267, bottom of the supported range; the band n is 4-5); **23-27 Dec about -10%**, which means removing Reyhan's 15 Dec +5% / +10% premiums (23-27 Dec £1,436 -> about £1,292 in PriceLabs; supported range -21% to -3%; a push alone closes about half of the gap because Smoobu is 5% above PriceLabs); **6-16 Jan hold**; **17-21 Jan about -5% to -10%**. Reyhan's 16 Dec 16-19 Dec -5%: not supported (confirm or revert).
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 30): strict rule fails the ninth night, 7/18

**Source:** pricelabs (a), (b), C1; market §2.

| Listing | Push (Z) | Push-to-push | Age at 07:00Z | Trigger |
|---|---|---|---|---|
| P02 / P14 / P07 / P10 / P01 / P09 / P08 | 17 Dec 00:10:57-05:38:40 | 23 h 49 m-23 h 59 m 49 s | 1 h 21 m-6 h 49 m | nightly - **pass** (all blocked or pinned) |
| P12 | 16 Dec 21:41:35 | 21 h 47 m | 9 h 18 m | Reyhan's save; **refreshed 17 Dec 05:38:10Z, not pushed** (sync gap +£155) |
| P11 / 3064856 / 3090701 / P20 / P04 | 16 Dec 21:42:03-21:43:43 | 21 h 48-52 m | 9 h 16-18 m | Reyhan's saves |
| SEG / EW13 | 16 Dec 21:44:09 / 21:45:12 | **37 h 58 m** (upper bound) | 9 h 15-16 m | Reyhan's saves |
| **P05** | **16 Dec 07:20:17** | 23 h 35 m | **23 h 40 m** (crosses 24 h at 07:20Z today) | **no log entry: UNKNOWN** |
| **P06 / EW19** | **16 Dec 07:57:56 / 07:57:55** | 8 h 03-08 m | **23 h 02 m** (crosses 24 h at 07:58Z) | **no log entry: UNKNOWN**; EW19 refreshed 21:46:08Z after the edits, **not pushed** |
| P03 (Channex) | 17 Dec 03:41:43 | 32 h 42 m | 3 h 18 m | **no log entry; fourth unlogged Channex push** |

- **Strict rule (b): FAIL, ninth night: 7/18 (P02, P14, P07, P10, P01, P09, P08).** All 7 are blocked or pinned units; no listing with live demand was pushed this morning. Count stays **0 of 3**.
- **Redefinition as written:** **by age 17/18** (P12 fails "PriceLabs = Smoobu"); **push-to-push 15/18** (SEG, EW13, P12 fail); **"refreshed since 00:00Z" 8/18**.
- **Two refreshes without a push in one night (EW19 21:46:08Z, P12 05:38:10Z) are new.** Neither has a log entry. P12's unpushed refresh is what puts Smoobu 5% above PriceLabs. EW19's means Smoobu and Airbnb still show the pre-edit EW19 (min 3 on 18-20 Dec; the old floor), which happens to keep Reyhan's floor cut off EW19's Airbnb cards.
- **The market agent's 16 Dec test (does a read-only `reason` call trigger a re-price?) cannot be read:** the 21:4xZ saves re-pushed every listing it touched.
- **Recommendation (row 8, unchanged):** adopt the redefinition **with** the "refreshed since 00:00Z" clause; ask PriceLabs support (1) why EW19 and P12 refreshed without pushing, (2) what triggered the 16 Dec 07:20Z / 07:57Z refreshes and the four unlogged P03 Channex pushes, (3) why daytime-touched listings drop out of the nightly push (fifth night), (4) why the P02 Vrbo copy shows "Unavailable". Until answered: batch DSO edits before 00:00Z. **Who presses Sync Now (P12, EW19) or raises the ticket is your or Reyhan's call.**

## 5. Engine moves overnight (not edits): occupancy bands stepped down on save-triggered refreshes

**Source:** pricelabs (c); market §1, §2; comp-east; comp-central; comp-west. **The market was flat:** bedroom P50s -£1 to +£4 (N1 2 BR +£9, n 47); next-30 market occupancy -2 to +1 points; demand cells -1.3 to +1.8 points. **Nothing in the market explains any move of 5% or more.** Each 16 Dec save re-priced the whole listing, so the engine re-rated nights the edits did not touch.

| Listing | Move | `reason` today | Cause |
|---|---|---|---|
| **P04** | **4-15 Jan -6/-7% on all 12 open nights (£1,617 -> £1,517)**, second day; booked 1-3 Jan same | 4 Jan: seasonality -7%, demand -8% (Conservative), **OBA -20% (was -15%)**, DSO -6% = £128; 8 Jan: demand -8%, OBA -20%, DSO -5% = £124 | **Engine, started by Reyhan's 21:43Z P04 save.** P04 next-30 occupancy is unchanged at 50% in PriceLabs, so the band step is unexplained (pricelabs H2) |
| **P12** | 18-19 Dec -8% (274 / 285 -> 253 / 263); 20-27 Dec open again | 18 Dec: seasonality -7%, demand +1%, **OBA -5% (was 0%)**, DSO -5% = £253 | Reyhan's -5% plus the cancellation (next-30 57% -> 30%) |
| **SEG** | **31 Dec 865 -> 773 (-11%)**; 29 Dec 654 -> 687 (+5%); 30 Dec 633 -> 649; 1-2 Jan -3/-4% | 31 Dec: demand +60%, **OBA -7% (was +10% in the 16-30-day band)**, DSO +25% = £773; 29 Dec: demand **+68%**, OBA -7%, DSO +5% = £687 | **Engine** (the +25% DSO is unchanged); 1-2 Jan adds Reyhan's -2% |
| **EW13** | 10 Jan 165 -> 155, 15 Jan 184 -> 174 | 10 Jan: seasonality -26%, demand -7%, **OBA -20%**, DSO -4% = £155; floor £150 no longer binds | Reyhan's floor cut plus the engine |
| **EW19** | 31 Dec 329 -> 349 (+6%, live since 16 Dec 07:57Z); 10 / 15 Jan -> 156 / 171 (PriceLabs only) | not read | engine (31 Dec); floor and -4% (January) |
| **P11 / P13** | 15 Jan -6% (P11 179 -> 169; 3064856 178 -> 168) | 3064856 15 Jan: seasonality -19%, demand +1%, **OBA -20%**, DSO -5% = £168 (`optimal_price` £205) | engine; no edit covers 15 Jan |
| **P03** (numbers only) | 18 Dec-1 Jan -4% to -15% (31 Dec 532 -> 452) | not read | unlogged Channex push 03:41Z |

- **Pattern (market, inference):** on every refreshed listing, nights up to 15 Jan (29 days out) fell 5-8% and 16 Jan did not, which fits an OBA band edge at about 30 days. The band table was not read.
- **Evidence verdicts (detail in sections 6-11 and Eagle Wharf):**
  - **P04 January cut: NOT supported** (at or below market P25 on 4-14 Jan; 27-37% under the stored median; 15-28% under the band-op median).
  - **SEG NYE cut: NOT supported** (still P0 on every NYE stay; market puts 31 Dec at P90 on the list basis).
  - **EW floor 150: NOT supported.** **EW19 31 Dec +6%: supported.**
  - **P11 / P13 / P20 January cuts (Reyhan's re-added -5%): NOT supported.**

## 6. Scott Ellis Gardens (3588993, unmapped)

**Source:** occupancy; pricelabs (c), H5, (d); channel §4; comp-central SEG; market §3b, §3e.

- **No Smoobu record changed.** Next 30 (17 Dec-15 Jan) **21 booked / 0 blocked / 9 open = 70.0%, £5,032.70** (16 Dec 69.0%; 15 Jan entered booked +£182.32 from the Booking.com 3-24 Jan stay). Next 60 48.3%, £6,491.24. **The block to the 17 Dec departure has ended** (t-seg-blocks-2411 lapsed: section "Open plan items"); open tonight £362 min 3 to 20 Dec, and 29 Dec-2 Jan.
- **NYE after the engine cut (comp-central, search guests 6), still P0 on every bookable stay:** 29 Dec-2 Jan card **£528.00/n (was £539.50) = P0 / -22% wider (£674, n 2)**; 29 Dec-3 Jan £506.40 P0 / -23%; **30 Dec-3 Jan £509.25 P0 / -23%**; **31 Dec-3 Jan £523.33 (was £555.33) P0 / -18% (n 4)**; 1-3 Jan £507.00 P0 / -10% (n 1). Kept n 0. `recommend(0.70, 0.40, P0)` = **raise +10%**. **Supported: at least +10% over today's prices on 29 Dec-2 Jan (31 Dec at least £850), with room up to +20%**; thin n and 0 reviews keep it at +10%.
- **Market (list basis) disagrees in level only:** 29-31 Dec £2,109 is over P75 on 3 of 3 and **31 Dec 773 sits at P90 (+£3)**, 1.62x P50. **Card basis decides (like-for-like), as every day.** market's "priced above the market" reading is on the room before the 0.72 offer layer.
- **20% Special offer still on (day 26): every card = 0.72 x Smoobu + £165** (0.80 same day). **29 Dec-3 Jan sells at £2,366.64 vs Smoobu £3,287 (-£920.36)**; 29 Dec-2 Jan -£756.84; 30 Dec-3 Jan -£728.00; **31 Dec-3 Jan -£546.28 (card -6.4% vs yesterday)**; 1-3 Jan -£329.84; 17-20 Dec (lead 0) -£238.60.
- **17-20 Dec (tonight):** card £373.33/n = P25 / -20% wider (n 4), kept n 0; `recommend(0.43, 0.49, P25)` = **fix-listing 0%: no move** (yesterday +5%: today's position no longer supports it). Reyhan's 17-18 Dec -2% min 3 makes 17-19 unbookable: confirm or revert.
- **1 Jan forecast (estimates; the two sections disagree):** market **about £585** (two-day steps incl. Reyhan's -2%); pricelabs **about £502** (assumes 1 Jan carries the +10% band and steps to -7% as 31 Dec did; 1 Jan factors not read). Both shown; re-base the 1-2 Jan DSO on whatever lands.
- **Proposal (two options, do not stack):**
  - **(a) End the offer** (row 5, your call; it is a visible Airbnb discount): cards 0.72 -> 0.90 of Smoobu. 0.18 x £3,287 x 0.700 = **£414** (upper bound).
  - **(b) If the offer stays: +10% on 29 Dec-2 Jan** (row 7): 687 / 649 / 773 / 594 / 584 = £3,287 -> about **756 / 714 / 850 / 653 / 642 = £3,615** (+£328). DSO equivalents: **29-30 Dec +5% -> +15.5% (min 4 kept), 31 Dec +25% -> +37.5% (min 3 kept), 1-2 Jan -2% -> +7.8% (min 2 kept; Reyhan's -2% reverted and +10% added)**. Inside £170-4,000.
- **t-seg-fee-1312 (day 5):** every card = 0.72 (or 0.9) x Smoobu + **£165** per stay (£150 cleaning + £15); which fee NOT CHECKED. **t-seg-bcom-1112:** NOT CHECKED (WAF); Booking.com 3-24 Jan room £3,828.68 incl. VAT, cleaning £150, total £3,978.68, £182.32/n room, **£189.46/n all-in = P0 / -37% kept, P18 / -46% wider (n 11)** (survivor bias). No Booking.com discount proposed for change.
- **No SEG Airbnb booking for 18 days** (last made 29 Nov; channel §7).

## 7. P06 Marylebone: reopening still unconfirmed (CRITICAL, day 9)

**Source:** occupancy (P06); pricelabs (c); channel §8; comp-central P06; market §3f.

- **No Smoobu value change.** Block still from **4 Jan 2027**. The Booking.com 17-24 Dec stay arrives today.
- **16 Dec (£251, min 1, Reyhan's +10%) lapsed unsold.** Next 30: **15/18 = 83.3%, £3,858.60** (market 41%; inventory -1 as 15 Jan entered blocked).
- **Open: 24-26 Dec 359 / 387 / 406 = £1,152** (min 3 / 2 / 2, exact-only). **New: 24-27 Dec is now offered on Airbnb at £881.27** (3 x £336.76 incl. £129 cleaning; 0.765); yesterday it was not offered.
- **Numbers only (policy):** comp-central 24-27 Dec card £357.00/n **P14 / -30% wider** (n 35); 25-27 Dec £388.00 P14 / -20%; market 24-26 Dec under P50 on 3 of 3 (£1,152 vs £1,398). Reyhan's 15 Dec P06 DSOs (24 Dec +5%, 25-26 Dec +10% min 2) cut premiums against your direction and rest on this decision. Rating 4.36 (14).
- **Decision (row 3):** **(A) Confirm:** record in `policy.json intentional_blocks` (P06 blocked from 4 Jan 2027 only); answer the Visibility Booster question. **(B) Revert:** re-block 24-26 Dec in Smoobu (honour the booked stays) and remove the P06 DSOs.

## 8. P11 Camden: darts 17-18 Dec unsold; the policy conflict, stated (resolved: hold)

**Source:** occupancy (P11); pricelabs (c); market §3d, §5; comp-central P11; `policy.json`.

- **Darts Round One: 16 Dec lapsed (£190); tonight 17 Dec (£200) and 18 Dec (£236) are open, min 2** (a 2-night exact-only run before the 19 Dec arrival). From tomorrow, 18 Dec is a 1-night gap at min 2 (a min-stay matter, not price; comp-central).
- **The conflict, stated:**
  - **Policy `darts_override_24oct`: +5% ("leave as it is").** Reyhan has now moved it +5% -> -2% -> -4% -> -2% -> **-5%** (16 Dec 21:41:32Z): **the fourth change against the policy.**
  - **comp-central (Booking.com list = Smoobu x 1.15 + £149/n):** 17-19 Dec £325.20/n **P67 / +8% kept (£302, n 3), P82 / +38% wider (£235, n 22)**; `recommend(0.57, 0.50)` = **hold 0%**. Reyhan's -5% did not lower 17 Dec (200 on both days).
  - **market (room basis):** 17 Dec 200 vs P50 231 (**-£31**), 18 Dec 236 vs P50 266 (**-£30**); under P50, over P25; Camden tonight demand +6.1 points.
- **Recommendation: hold today's price; record the +5% darts override as superseded, or revert to +5% (your call).** Reason (data): on the like-for-like list basis P11 already sits P67 kept and P82 wider, and on the paid basis (0.763 of list, carried) the guest price is about £248/n (estimate), so neither a cut nor the +5% is supported by the comps. The market's -£30 is room against a mixed-bedroom P50. Booked next 7 57% vs 50%: the remaining nights are a min-stay and visibility problem.
- **23-25 Dec 237 / 231 / 238 (Reyhan +2% -> -1%; the engine rose):** comp-central 23-25 Dec **P75 / +12% kept**, 24-26 P80 / +9%: `recommend` **hold**. The premium cut runs against your direction, but today's level is supported: **confirm (hold).** market: 23-25 Dec -£127 vs P50 (3 nights, room basis).
- **January (comp-central):** every bookable stay **P14-P43 kept, -5% to -20%**; `recommend(0.40, 0.38)` = **+5%**. Reyhan deepened 3-7 Jan -3% -> -5% and 10-14 Jan -2% -> -5%. market: 3 Jan (darts final) 141 vs P25 160, **under P25**. Sized in row 11.
- **Next 30: 12/30 = 40.0%, £3,341.05** (market 38%); Soft. Missed compression: P11 23 Dec £4.0, 24 Dec £10.0, 25 Dec £3.0, 3 Jan £10.4; tonight £42.2 (outside the headline).

## 9. P04 Barking: 1455 day 48 (check-in still possible tonight); January cut again by the engine

**Source:** comp-east Priority 2 and 1455; pricelabs (c), H2, H3; channel §5; market §2, §3f; occupancy.

| Open stay | Today | comp-east | Market | Sized here (row 10) |
|---|---|---|---|---|
| **20-23 Dec** | **164 / 166 / 165 / 167 = £662, -5% min 2** (Reyhan 21:43:25Z) | band-op 21-24 Dec (n 3) +8% to +27%; 22-24 Dec (n 4) 0% to +18%; 20-23 Dec (n 1) +13% to +32%; **about +10% supported** | **P47-P50** (16 Dec P52); now at or just under P50 on 4 of 4 | **DSO -5% -> +5% (£662 -> about £731). Min 2 -> 3: confirm or revert** (the 4-night run still sells at min 3) |
| **4-7 Jan** | 128 / 125 / 124 / 122 (-6%) | stored -30.6% (P20); band-op -15.5% (P38); supported +1% to +18% | **at or below P25** | **DSO -6% -> 0%** |
| **8-9 Jan** | 124 / 125 (-5%) | stored -28.5% (P14) | at or below P25 | **DSO -5% -> 0%** |
| **10-14 Jan** | 123 / 124 / 127 / 128 / 132 (-6%) | 9-12 Jan stored -32.9% (P0), band-op -27.6%; 11-14 Jan stored -36.0%; supported +8% to +38% | at or below P25 (9-12 Jan P31) | **DSO -6% -> 0%** |
| **15-17 Jan** | 135 / 143 / 139 (-5%) | 13-16 / 14-17 Jan stored -34% / -31%, band-op -21.5% / -16.8% | P31-P37 | **DSO -5% -> 0%** |
| 18-31 Jan | unchanged | 18-21 Jan -11% to +5%; 25-28 Jan -5% to +11% | P35-P37 | **hold** |

- **January sizing:** 4-17 Jan **£1,799 -> about £1,907 (+£108)**. **Stated override:** `positioning` and comp-east give about +10% on 4-17 Jan (+15% on 7-10 / 9-12 Jan); I stop at removing Reyhan's DSOs (+5.3% / +6.4%) because Barking January market occupancy is 7.8% and softened again (-0.7 points), and PriceLabs reads "Low Demand". The OBA -20% step is the bigger lever and sits in row 14 (Market Driven).
- **20-23 Dec override check:** the +10% rests on band n 1-4 (thin). Reyhan's -2% -> -5% went the other way; reverting the -5% alone is +5.3% (£697). +10% is the positioning figure and is proposed; the floor of the proposal is the revert.
- **1455 (unsynced, 4.69 from 26), day 48: still sells booked P04 nights, including tonight** (comp-east, channel §5): **17-19 Dec £475 and 17-20 Dec £663 (check-in tonight possible on top of the 1657 stay in residence 16-20 Dec)**, 18-20 Dec £451; **2-4 Jan £452 and 3-5 Jan £420** (over the booked 27 Dec-4 Jan stay); stays with a night 20 Dec-1 Jan not returned (23rd day); every January stay open. Same-day check-in cards rose again (+£36 / +£55; cause NOT VERIFIED). **Fix: close 17, 18, 19 Dec and 24 Dec-3 Jan on 1455 now (at the very least 17-19 Dec and 2-3 Jan, the booked nights it sells today)** (row 2), then unlist or block and map to 3562176. The action on 1455 is closing nights, not price.
- **Next 30: 14/30 = 46.7%, £1,749.93** (market 24%); Soft. `recommend` raise +10% (30 d and 60 d). Paid vs expected -20% on 11 nights (kpi_summary).

## 10. P13 Shepherd's Bush: January back to P22-P38 after Reyhan's -5%; twins identical

**Source:** comp-west P13; pricelabs (c), (e), H3, H4; channel §8; market §2; occupancy.

- **Sold 15 Dec-2 Jan; no booking change.** Next 30 **17/30 = 56.7%, £3,158.94** (market 35%); **Soft** (was Unclassifiable: the booked 16 Dec night left and 15 Jan entered open). Pace +49.2% vs an incomplete STLY (not used).
- **January after Reyhan's -2% -> -5% (comp-west):** both twins **P56 -> P22-P38** on 3-14 Jan (3-6 Jan £176.00 = P33 / -5.0% vs £185.33; 10-13 Jan £171.33 = P33 / -1.7%; 7-10 Jan P38 / -13.4%). Comps held: 10 of 11 within +/-3%; one Superhost comp rose 4-6% (3-6 Jan median 177.33 -> 185.33); the cheap garden comp kept its 17-26% cut. **Supported: +3% on 3-7 and 10-14 Jan (back to -2%), range 0% to +3%.** Not more: the twins sit up to 16% above their review-discounted lines on most stays (3064856 x0.85, 3090701 x0.868; 7-10 Jan only +1.9% / -0.2%). `recommend` "raise +10%" not followed (the +25-point lead is December sold nights; January market occupancy 13-25%).
- **15 Jan -6% on 3064856 is the engine** (OBA -20%; DSO -5% since 9 Dec): hold, range 0% to +3%.
- **Twins identical (policy `twin_listings`):** Smoobu prices are equal on every 3-15 Jan night (165 / 164 / 164 / 163 / 166 / 166 / 164 / 155 / 158 / 162 / 163 / 163 / 168); 3-6 Jan (£377.14) and 3-10 Jan (£881.27) cards are identical on both listings (channel §8). **Fix in row 12: set 3064856 to -2% and 3090701 to -1% on 3-7 / 10-14 Jan** (3090701 about £1.50-£2/n dearer, as before the edit).
- **Booking Recency still ON ("default") on both twins** (pricelabs (e), H4); returns about 28 Dec (estimate). t-p13-recency-0512 is done and stays closed; the fix stays in **t-pl-1819dec-0412** (row 14). 3064856 Aggressive, 3090701 Market Driven.
- **a-p13-base-0312: keep base 270 (seventh day); 250 not supported** (at 250, 3064856 would sit P22-P25 in January with comps steady; PriceLabs' own `optimal_price` on 15 Jan is £205 vs £168 charged).
- **Airbnb 3064856 Monthly 25% vs policy 20%: 3-31 Jan -£1,205.25 = 25.0% of £4,821, -£241.05** (channel §8); 3090701 at 20% (row 17).
- PriceLabs market: both twins P25-P50 on 3-14 Jan; 10 Jan £155 = exactly market P25. 15 Jan 168 vs P50 209 (-£41).

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **4-7 Jan -5% (Reyhan, 14 Dec)** | 422 / 412 / 416 / 414 = £1,664 | comp-central: **P33 / -4% kept**; without it about £400.53 card = P67 / +0.4% (estimate) | **Revert to 0%: about £1,752 (+£88)** (row 15) |
| P05 | 4-12 Jan generally | P25-P75 kept, -5% to +7%, under the +9.6% quality line | room for about +5% on 4-8 and 10-12 Jan | not proposed today (no change since 16 Dec) |
| P05 | **Base 580 vs recommended "Unavailable"** (was 536 on 16 Dec) | rec vanished after the unlogged 16 Dec 07:20Z refresh; cause UNKNOWN | 66.7% vs 43%; q +0.096; +1.8% vs 4-BR P50 £570 | **Hold 580 and record it** |
| P05 | 29 Dec gap-blocker | 2,427 -> **2,593** (+300%, min 1; the 07:20Z refresh); 21 Dec £1,994 | P100 (+119% / +135%, n 1-2) | gap-blockers: confirm intent (a-reyhan-2011 / 0912) |
| P05 | Valentine's 13-16 Feb | 13-14 Feb 480 / 449; 15 Feb 445 (16 Feb outside the file) | no comp refresh today; 15 Dec: P25 / -9% kept, supported card about £553 (estimate) | **Stage 1 carried: DSO 13-16 Feb -2% -> +10%** (about +£223, estimate) (row 21) |
| P20 | **January after Reyhan's 5-7 Jan -5% (re-added)** | 3-4 Jan 227 / 236 (-6%); 5-7 Jan 237 / 230 / 227 (-5%) | comp-west: **3-6 / 4-7 / 5-8 / 3-7 / 3-8 Jan P9-P27, -18% to -25%, 4-11% under the x0.85 line**; 5-7 Jan P43 / -3.8% (was -0.4%) | **3-4 Jan -6% -> 0% (£463 -> £492); 5-7 Jan -5% -> 0% (£694 -> £730)** (row 9) |
| P20 | 16-27 Jan | -5% (9 Dec), £2,601 open | P25-P45 (-17.3% to -1.3%); +5% supported | **-5% -> 0% (about £2,739)** (row 9) |
| P20 | **18 Dec** | £311, +5% DSO, **min 2; 19 Dec booked = an unbookable 1-night gap** | like-for-like n 0; wider 1-night median £398 (n 18); market P75-P90 | **price hold; min stay 1 on 18 Dec (confirm)** (row 9) |
| P20 | 26 Dec | £518 (+100% min 1), Airbnb £547 | like-for-like n 0 (13th day); wider P56 (£451, n 18) | hold; +100% confirm |
| P20 | status / capacity | next 30 **73.3% (22/30)** vs market 32%; capacity **6 (day 29)** vs policy 4 | occupancy; comp-west; channel §8 | confirm or revert capacity (row 24) |
| P01 | 18-20 Dec | **Blocked**, 202 / 211 / 187 = **£600** | comp-east stored £317 (n 1), band £293 (n 4); market P33 | numbers only (handback 20 Dec); block confirm carried (row 22) |
| P14 | all nights | **£565 = min = base**; rec 523; **60 of 60 at the floor = £33,900** | **0% booked next 7 / 30 / 60** vs market 44 / 34 / 25%; **P100 on every stay, +80% to +129% vs kept** | **numbers only** |
| P02 / P03 / P07 | blocked | P02 1 Jan 204 -> 187, 16 Jan 159 -> 146; **P03 18 Dec-1 Jan -4% to -15% (31 Dec 532 -> 452), no log entry** (unlogged Channex push 03:41Z); P07 market P57-P87 | intentional blocks | numbers only; P02 Vrbo copy still "Unavailable" (t-p02-vrbo) |
| P09 | handed back | stored 16-18 Jan £200.50 (n 1) | numbers only | off the agenda |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs (a), (c), C1, H1, H2; channel §8; market §2, §3c, §4; comp-central Eagle Wharf.

**Both listings**
- **Minimum price 165 -> 150 (Reyhan, 16 Dec 21:44:46Z / 21:45:32Z). Not supported** (comp-central `recommend(0.27, 0.42, P12-P33)` = fix-listing 0%): at £165 EW was already P12-P33 kept, -4% to -34%; the cut moves EW13 10-13 Jan from P17 / -17% to **P12 / -25% kept** and closes no ranking gap. The gap is 0 reviews against a kept median of 4.82 (35.5). market: 10 Jan now under the mixed N1 P50 (-£12 / -£11) but about £10-11 over the estimated 1-BR P50; 15 Jan at P50; 3-16 Jan under P50 on 12 of 14. **Revert to 165 (confirm or revert, row 13).** Nights below the old floor: EW13 9 (-£46), EW19 10 (-£46 in PriceLabs).
- Next 30: EW13 **8/0/22 = 26.7%, £1,362.24**; EW19 **8/0/22 = 26.7%, £1,333.08** (both unchanged). Next 60 13.3% each.

**EW13**
- **16 Dec fixed £400 min 1 lapsed unsold.** The Airbnb 17-20 Dec stay arrives today.
- **Min 2 on 20-23 Dec: supported** (2-night stays P0-P32, below the medians; 20-22 Dec £209.00/n). The -2% on those nights: revert to 0% (£751 -> £767).
- **24-26 Dec +5% (was +10% on 25 Dec):** premium cut against your direction; market shows EW13 24-28 Dec over the fortnight on 5 of 5: confirm or revert.
- 28 Dec min 6 (only sellable inside 27-29 Dec): setup row 5.
- Arsenal v Man Utd (Sun 20 Dec 16:30): EW13 20 Dec £188 vs fortnight £203.3 (-£15.3).

**EW19**
- **Not pushed since 16 Dec 07:57:55Z** (refreshed 21:46:08Z after the edits). Airbnb cards still at the pre-edit prices (10-13 Jan £169.00/n = 0.72 x 3 x £165 + £150); Smoobu still min 3 on 18-20 Dec (18-20 Dec not offered). When it is pushed, January cards fall about 4% (channel estimate).
- **31 Dec 349 (+6%, engine): supported** (30 Dec-3 Jan £242.75/n P15 / -23% wider; 31 Dec-4 Jan P0 / -44% kept; `recommend` 0%: **no further move**). **Yesterday's NYE DSO raise (+20% / +30%) is dropped**; market has 31 Dec 349 vs N1 P90 363.
- **3-31 Jan -2% -> -4%: not supported; to 0%** (PriceLabs £4,978 -> about £5,185).
- 20% offer: 30 Dec-3 Jan room **£820.08 vs Smoobu £1,139 (-£318.92)**.
- Arsenal v Man Utd: EW19 20 Dec £200 vs fortnight £218.3 (-£18.3).

**Recommended setup (row 13, a-eaglewharf-0212, day 16; nothing applied except Reyhan's own edits)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | Minimum price | **150 (Reyhan 16 Dec)** | **165** on both (confirm or revert) | comp-central: floor cut not supported |
| 2 | 20% new-listing offer | on (both) | **End** (your call; visible discount) | every EW card 0.72; EW19 NYE -£318.92 |
| 3 | Hidden Airbnb 0.9 | on (lead 57 or less) | **Remove** on 3593000 / 3593001 (row 4) | channel §1 |
| 4 | Occupancy profile | Aggressive (OBA -20% on January) | **Market Driven** on both (row 14) | EW13 10 Jan OBA -20% |
| 5 | EW13 28 Dec | min 6 | **min 3** | 27-29 Dec only |
| 6 | Weekend min stay | 4 | **3** on both | pricelabs M3: EW19 16, EW13 13 nights at min 4+ |
| 7 | January DSOs | EW13 -4% / -2%, **EW19 -4%** | **0% on both** | your direction; January cards P12-P33 |
| 8 | December DSOs | EW13 20-23 Dec -2% (min 2 kept), 24-26 Dec +5%; EW19 16-21 Dec -2% | **0%** (min 2 kept); EW13 24-26 Dec: confirm or revert | comp-central: no cut supported |
| 9 | EW19 NYE | engine 31 Dec 349 | **hold** (yesterday's +20% / +30% dropped) | comp-central: +6% supported, `recommend` 0% |
| 10 | Push | EW19 not pushed since 16 Dec 07:57Z | Sync Now after the settings above (yours or Reyhan's) | pricelabs C1 |
| 11 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | pricelabs M4 |

## Base review

`base_price` changed on **no listing** (pricelabs). The only min changes are EW13 / EW19 165 -> 150. Base vs bedroom-matched P50 from pricelabs M5 (`market.csv` 16 Dec rows).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | blocked to the 20 Dec handback; -4.2% vs P50 £264 | **Hold; off the agenda** |
| P04 | **200 (your 220)** / 201 | 46.7% vs 24%; January at or below market P25; `recommend` +10% / +10%; +14.9% vs P50 £174 | **Confirm 200 and record, or revert to 220.** Levers: DSOs and OBA (rows 10, 14) |
| **P05** | **580** / **"Unavailable"** (was 536) | 66.7% vs 43%; q +0.096; 4-12 Jan P25-P75 under the +9.6% line; +1.8% vs 4-BR P50 £570 | **Hold 580 and record it. No further rise.** Ask PriceLabs why the recommendation vanished |
| P06 | 357 / 357 | reopening unconfirmed; q -0.124; -14.6% vs P50 £418 | **Hold** (numbers only) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 278 | 40.0% vs 38%; January P14-P43, `recommend` +5%; -3.7% vs P50 £297 | **Hold 286**; the rec 278 cut is not supported |
| P12 | 299 / 288 | +46.6% vs 2-BR P50 £204; continuing 30.0% vs 35%; 18-27 Dec 1.22x P50 | **Hold; handback decision first** |
| **P13** | **270** / **250** (both) | 56.7% vs 35%; January P22-P38 after the -5%; +25.6% vs P50 £215 | **Keep 270 and record it (seventh day). 250 not supported** |
| P14 | **565** / **523** | 0% vs 34%; 60 of 60 at £565; P100 | **Numbers only** |
| P20 | 330 (your 350) / 328 | 73.3% vs 32%; January 3-night stays P9-P27, 4-11% under the line; +29.9% vs P50 £254 | **Conflict: confirm 350 or record 330.** January lever is the DSOs (row 9) |
| Scott Ellis | 450 / 450 (was 446) | +17.5% vs 3-BR P50 £383; next 30 70.0%; NYE card P0 / -10% to -23% (0.72 layer) | **Hold 450 (rec now equal); record it** |
| Eagle Wharf 13 | 295 / Unavailable | +69.5% vs 1-BR P50 £174; floor cut to 150; 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / Unavailable | not pushed; NYE card P0-P15 | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **P12 day count:** pricelabs C2 "day 15" vs occupancy / channel / comp-east "day 14". **Day 14 used** (yesterday day 13).
2. **IP count:** five sections "two"; comp-east "one" for its two saves. **Two different IP addresses on one login for the batch.**
3. **P12 cancellation time:** PriceLabs `cancelled_on` 04:37:58Z vs Smoobu `modifiedAt` 05:37:57 (CET per occupancy, GMT per channel). **04:37:58Z used**; the link to the 05:38:10Z refresh is an inference either way.
4. **P12 sync size:** pricelabs £2,929 vs £3,084 (+£155, 11 nights incl. 15 Feb); market £2,724 vs £2,868 (+£144, 10 nights 18-27 Dec). Same gap, different spans.
5. **P04 20-23 Dec:** yesterday "hold (P52)" vs today comp-east "+10%" (market P47-P50; band-op +8% to +27%). **+10% used** (thin n stated; the revert of the -5% is the floor of the proposal).
6. **P11 darts:** comp-central "hold" vs market "-£31 / -£30 vs P50" vs policy "+5%". **Hold; record +5% as superseded or revert (section 8).**
7. **SEG NYE:** comp-central card basis P0 (+10% supported) vs market list basis "31 Dec at P90". **Card basis decides.**
8. **SEG 1 Jan forecast:** market about £585 vs pricelabs about £502. **Both shown (estimates).**
9. **SEG 17-20 Dec:** yesterday "+5%" vs today comp-central "fix-listing 0%" (P25 / -20%). **Hold used.**
10. **EW19 NYE:** yesterday "+20% / +30% DSOs" vs today "+6% supported, `recommend` 0%". **Hold; the DSO raise is dropped.**
11. **P13:** yesterday "hold (P56)" vs today "+3%" (P22-P38 after Reyhan's -5%). **+3% used.**
12. **P20 5-7 Jan:** yesterday "hold (Reyhan's removal recognised)" vs today "+5.3%" (the -5% was re-added). **+5.3% used.**
13. **P04 January cause:** pricelabs "OBA -15% -> -20%, no basis in P04's own occupancy (50% unchanged)" vs comp-east "OBA step at the 21:43Z refresh after Reyhan's save". **Engine OBA step, triggered by the save; why the band moved: UNKNOWN.**
14. **1455 nights to close:** channel "17-20 Dec and 24 Dec-4 Jan" vs comp-east "17-19 Dec and 2-3 Jan". **Both: close nights 17-19 Dec and 24 Dec-3 Jan; 17-19 Dec and 2-3 Jan are the ones on sale today.**
15. **EW19 tonight:** occupancy Smoobu £170 min 3 vs comp-central PriceLabs £209 min 2. **Not pushed; Smoobu is what guests see; why Smoobu fell £210 -> £170: NOT CHECKED.**
16. **Forecast scores:** market scores its own forecasts 31 Dec 1 of 2 and 15 Jan 0 of 7; pricelabs' 15 Jan forecasts landed within £2 on 5 of 7 (missed P04 and EW19). **market's scores are used on the scoreboard; both methods missed the OBA step on P04.**
17. **Missed compression 3 / £48.1 -> 4 / £27.4:** window roll (P11 17 Dec left the window and is tonight, £42.2) plus P11 23 and 25 Dec becoming "missed" again as the fortnight reference rose on booked nights.

## Executive summary

1. **No new stays; one cancellation.** The post-handback P12 Booking.com 20-28 Dec stay (£1,498.33) was cancelled 17 Dec 04:37:58Z (fee NOT CHECKED). It only counted in the continuing view. 16 Dec lapsed 4 mapped unit-nights (£1,255 list); tonight 3 open (£1,037).
2. **P12 (day 14) is fully on sale again** on Airbnb 17-27 Dec (tonight £439.45) and 6-15 Jan, with Smoobu 5% above PriceLabs on 11 nights (unpushed refresh, +£155). **Close it everywhere or update the policy.** 1455 can still take a check-in tonight on the booked P04 nights (day 48). P06 reopening unconfirmed (day 9).
3. **Reyhan's 16 Dec batch (27 entries, 18 saves, two different IP addresses on one login) re-added the PriceLabs discounts the 15 Dec batch removed**, deepened them to -5% (P11, P13, P20, P04, P12), cut the EW floors 165 -> 150, added a New Year -2% on SEG and made the P13 twins identical. Against your direction: confirm or revert (a-reyhan-1612). Only EW13 20-23 Dec min 2 follows the evidence. Ask who else uses the login.
4. **The engine stepped OBA down on the save-triggered refreshes:** P04 January -6/-7% again (now at or below market P25), SEG 31 Dec -11% (still P0 on the card), P11 / P13 15 Jan -6%. The market was flat.
5. **Refresh day 30: strict FAIL 7/18 (ninth night; all passes blocked or pinned).** EW19 and P12 refreshed without a push.
6. **Last 30: 39.5% / ADR £210.68 / RevPAR £83.27** (window roll). **Next 30 handback-aware 50.5% (100/198, £27,023.90)**, window roll only; continuing 47.8% (roll plus the cancellation). **Pickup +15 n / +£1,912.90 in both views.**
7. **Hidden Airbnb layers £5,137.10 / £6,552.76 (day 49, carried: no new Airbnb booking)**; SEG offer day 26 (29 Dec-3 Jan -£920.36).

**Last 30 nights (17 Nov-16 Dec, 14 units with Smoobu history):** occupancy **39.5%**, ADR **£210.68**, RevPAR **£83.27**, revenue **£34,973.24**, **166 nights** (kpi_pack `portfolio_last30`, exact; 16 Dec: 40.5% / £207.60 / £84.03 / £35,291.97 / 170).
- Reconciliation (occupancy): **16 Nov out 7 n / £1,032.26** (P01, P04, P09, P10, P11, P12, P13); **16 Dec in 3 n / £713.52** (P04 £109.39, P05 £493.69, P13 £110.44). 170 - 7 + 3 = 166; £35,291.97 - £1,032.26 + £713.52 = £34,973.23 (pack £34,973.24, 1p rounding). The P12 cancellation touches future nights only.
- Last 365 (17 Dec 2025-16 Dec 2026): **2,314 n, £433,554.94**, occupancy 48.8%, ADR £187.36, RevPAR £91.37 (16 Dec 2,315 / £433,314.75; **16 Dec 2025 out 3 n / £363.93, 16 Dec 2026 in 2 n / £604.13**; 1p rounding).

**Next 30 (17 Dec-15 Jan), handback-aware: 50.5% booked (100/198), £27,023.90** (16 Dec 50.8%, 101/199). **Change = window roll only:** 16 Dec out (3 booked £713.52, 4 open); 15 Jan in with P05 booked (£213.08), P20 booked (£142.48) and 4 open; 101 - 3 + 2 = 100; 199 - 7 + 6 = 198; exact. **Continuing: 47.8% (109/228), £28,876.97** (roll -1 / -£357.96 plus the cancellation -8 / -£1,498.33).

**Next 60 (17 Dec-14 Feb), handback-aware: 121/378 = 32.0%, £31,872.19** (roll only). **Continuing: 130/438 = 29.7%, £33,725.26.**

**7-day pickup (made 11-17 Dec, to 07:05Z), net of cancellations: +15 n / +£1,912.90 in both views.** Gross made 3 bookings / 23 n / £3,411.23 (P13 Airbnb 15-22 Dec 7 n / £773.06; P20 Airbnb 8-16 Jan 8 n / £1,139.84; P12 Booking.com 20-28 Dec 8 n / £1,498.33); **cancelled in the window 1 / 8 n / £1,498.33 (the P12 stay)**. Change from 16 Dec: continuing -8 n / -£1,498.33; handback-aware unchanged. Not in the portfolio: EW13 +3 n / +£478.08 (made 12 Dec). Tomorrow, with no new booking: unchanged.

**Orphans (next 60, mapped): 0** (both views). The cancellation creates none (P12 17-27 Dec is an 11-night run). 2-night exact-only runs before an arrival: P11 17-18 Dec (£436), P20 17-18 Dec (£583). Single bookable nights: P05 21 / 29 Dec (gap-blockers), P20 26 Dec £518. **P20 18 Dec becomes an unbookable 1-night gap tomorrow (min 2; 19 Dec booked).** Exact-only runs: P06 24-26 Dec, P05 2-5 Feb.

## What changed since 16 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): only P12's cancellation moved

Method unchanged (occupancy): stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp`; cumulative.

| Group | Net since the rise (17 Dec) | 16 Dec |
|---|---|---|
| **Raised group, continuing** | **+82 n / +£19,791.98** (made 43 / 190 n / £41,380.79; cancelled 20 / 108 n / £21,588.81) | +90 / +£21,290.31 |
| Raised group, handback-aware | +72 n / +£17,749.88, unchanged | same |
| **Raised, like-for-like, handback-aware** (excl. 7 P06 reopened-night stays, 34 n / £7,955.67) | **+38 n / +£9,794.21** (unchanged) | +38 / +£9,794.21 |
| **Raised, like-for-like, continuing** | **+48 n / +£11,836.31** | +56 / +£13,334.64 |
| **Unraised (P02, P08, P10, P14, P20)** | **+70 n / +£12,699.57** (unchanged; P20 +61 / +£11,497.97) | same |
| **P04 (comparison)** | **+57 n / +£7,094.93** (+£4,607.53 counting import-batch stays without basePrice as £0), unchanged | same |
| P13 (comparison) | +31 n / +£4,992.51, unchanged | same |

| Ref | Net since 18 Oct (n / £) | Change vs 16 Dec | Note |
|---|---|---|---|
| P01 | 0 / £0 | none | blocked to the 20 Dec handback |
| **P05** | **+27 / +£8,580.95** | none | still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44 (like-for-like +6 / +£1,345.77)** | none | block still from 4 Jan |
| P09 | -3 / -£244.70 | none | handed back; final |
| **P11** | **-3 / -£1,527.55** | none | |
| **P12** | **continuing +21 / +£3,681.84** (made 13 / 67 n / £13,477.03; cancelled 9 / 46 n / £9,795.19); handback-aware +11 / +£1,639.74 | **-8 / -£1,498.33 continuing** (Booking.com 20-28 Dec cancelled 17 Dec); handback-aware unchanged | the continuing total returns exactly to its 15 Dec value |
| **Total (continuing)** | **+82 / +£19,791.98** | -8 / -£1,498.33 | like-for-like +38 / +£9,794.21 (handback-aware), +48 / +£11,836.31 (continuing) |

- **Reading: hold the bases.** No raised-group booking was made since 16 Dec; the only move is the cancellation of a post-handback sale that sold at market P29. Samples are 1-22 bookings per unit.

### Per property
| Ref | Change since 16 Dec |
|---|---|
| P01 | Blocked to 20 Dec; 18-20 Dec 202 / 211 / 187 (£600); comp 41905186 down on most stays; 16 Nov night left the last 30; pushed 05:25:37Z (numbers only) |
| P02 | Intentional block; 1 Jan 204 -> 187, 16 Jan 159 -> 146; a 13-16 Dec 2025 Airbnb stay aged out (profile 65 bookings; no 365-day figure moved); pushed 00:10:57Z; Vrbo copy still last push 24 Feb, "Unavailable" |
| P03 | Intentional block; 18 Dec-1 Jan -4% to -15% (31 Dec 532 -> 452), no log entry; unlogged Channex push 03:41:43Z (fourth) |
| P04 | Reyhan 21:43:25Z 20-23 Dec -2% -> -5% min 2 (164-167; +10% supported; min 2 against policy); engine OBA -15% -> -20%: 4-15 Jan £1,617 -> £1,517 (at or below market P25); 1455 day 48 sells 17-19 / 17-20 / 18-20 Dec and 2-4 / 3-5 Jan; next 30 46.7% |
| P05 | No booking change; no edit; unlogged 16 Dec 07:20Z refresh: +£151 on 26 nights, 29 Dec 2,427 -> 2,593; recommended base 536 -> "Unavailable"; 4-7 Jan -5% still P33; not pushed since 07:20Z 16 Dec |
| P06 | 16 Dec £251 min 1 lapsed; Booking.com 17-24 Dec arrives today; 24-26 Dec £1,152 now offered on Airbnb 24-27 Dec (£881.27); unlogged 07:57Z refresh (-£13 on 3 nights); next 30 83.3% (15/18); block still from 4 Jan (day 9) |
| P07 | Intentional block; numbers only; market P57-P87; pushed 05:25:27Z |
| P08 | Handed back; pushed 05:38:40Z |
| P09 | Handed back; pushed 05:26:19Z |
| P10 | Handed back; pushed 05:25:32Z |
| P11 | Reyhan 21:41Z: darts 16-18 Dec -2% -> -5% (fourth change vs policy +5%), 23-25 Dec +2% -> -1%, January -3% / -2% -> -5% (3-14 Jan £1,505 -> £1,466); 16 Dec lapsed; 17-18 Dec £436 unsold; 15 Jan -6% engine; next 30 40.0% |
| P12 | Day 14; **Booking.com 20-28 Dec cancelled 17 Dec 04:37:58Z**; 17-27 Dec open (£3,118) and on Airbnb incl. tonight (£439.45); Reyhan 21:41:16Z 16-19 Dec -5%; Smoobu +5% vs PriceLabs on 11 nights (unpushed 05:38Z refresh, +£155); continuing next 30 56.7% -> 30.0%, pace -57.7%; Vrbo copy stale |
| P13 | No booking change; Reyhan 21:42Z 3-7 / 10-14 Jan -2% -> -5% (P56 -> P22-P38; twins identical on 3-15 Jan); 15 Jan -6% engine (3064856); recency still ON; Monthly 25% gap -£241.05; next 30 56.7%; Unclassifiable -> Soft |
| P14 | No edit; 60 of 60 nights £565 (£33,900); 0 / 0 / 0% booked; P100; 16 Dec lapsed, tonight open; pushed 05:01:53Z |
| P15 | Not connected (t-unmapped); reference comps 15-17 Jan 218 -> 195.5 (1617544963466664181) |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference set kept medians £167-£234 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | Reyhan 21:43Z re-added -5% on 16-17 Dec and 5-7 Jan (5-7 Jan £729 -> £694; P43 / -3.8%); 3-8 Jan stays P9-P27; 18 Dec unbookable 1-night gap (min 2); 16 Dec lapsed; capacity 6 day 29; next 30 73.3% |
| Scott Ellis | No booking change; Reyhan 21:43Z 17-18 Dec -2% min 3 and 1-2 Jan -2% min 2; engine 31 Dec 865 -> 773 (OBA +10% -> -7%), 29 Dec 654 -> 687; NYE cards still P0 (-10% to -23%); block to 17 Dec ended (open tonight £362); offer day 26 (29 Dec-3 Jan -£920.36); +£15 per stay day 5; next 30 70.0% |
| Eagle Wharf 13 | Reyhan 21:44Z: min 165 -> 150 (10 Jan 155 live), 20-23 Dec min 2 (supported), 24-26 Dec +5% (25 Dec was +10%); 16 Dec £400 lapsed unsold; Airbnb 17-20 Dec stay arrives today; next 30 26.7% |
| Eagle Wharf 19 | Reyhan 21:45-21:46Z: min 165 -> 150, 16-21 Dec min 2, 3-31 Jan -2% -> -4%, all **not pushed** (refreshed 21:46:08Z); 31 Dec 349 (+6%, supported); Smoobu still min 3 on 18-20 Dec; 16 Dec £202 lapsed; next 30 26.7% |

### Open plan items: status today
| Item | Status 17 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 14, undecided; the post-handback sale was cancelled; P12 fully on sale again on Airbnb (26 of 31), Smoobu 5% over PriceLabs**; Reyhan edited it again (16 Dec 21:41Z): escalated |
| t-p04-doublebook | **Not fixed, day 48;** 1455 sells 17-19 / 17-20 / 18-20 Dec (check-in tonight possible) and 2-4 / 3-5 Jan |
| a-p06-reopen-0912 | **Day 9, unconfirmed;** 16 Dec lapsed; 24-27 Dec now offered on Airbnb (£881.27) |
| a-airbnb-rules | **£5,137.10 / £6,552.76 (day 49), carried** (no new Airbnb booking); cut-off lead 57 yes / 58 no |
| **a-reyhan-1612 (new)** | Reyhan's 16 Dec batch: 27 entries / 18 saves, two different IP addresses on one login; re-added and deepened PriceLabs discounts; EW floors 150; P13 twins identical |
| a-reyhan-1512 | **Updated in place:** most recognised removals undone by a-reyhan-1612; still live: P20 28-30 Jan removal, P12 21-27 Dec premiums and January min 2, P06 24-26 Dec, P04 min 2 |
| a-reyhan-1412 / 1312 / 0912 / 2011 | **Updated in place;** EW13 16 Dec £400 lapsed (1312); EW19 January -2% -> -4% and EW13 25 Dec +10% -> 24-26 Dec +5% and P11 25 Dec -> -1% moved into 1612 (0912) |
| t-pl-push-1811 | Day 30: strict 7/18 FAIL (ninth night); by age 17/18; push-to-push 15/18; refresh clause 8/18; EW19 and P12 refreshed without a push |
| **t-seg-blocks-2411** | **Done (lapsed):** the Scott Ellis block ran to the 17 Dec departure and has ended; SEG is open tonight (£362, min 3). Who set it and why: NOT CHECKED (kept in data gaps) |

**Closed today: 1** (t-seg-blocks-2411, lapsed). **New today: 1 (a-reyhan-1612).** No done or dismissed id reopened (t-p13-recency-0512 and t-p13-identical-1312 stay closed; the recency and identical-twin issues are carried in t-pl-1819dec-0412 and a-reyhan-1612). **Open: 60.**

## Actions - 2026-12-17

**Ranking:** critical decisions first (P12, double booking, P06, hidden layers), then Reyhan's new batch and the Scott Ellis offer, the refresh, then by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 17 Dec, handback-aware). Upper bounds; elasticity is not measured.
- Channel factors (channel §1, §9; comp-west): Airbnb **0.765** at lead 1-28 (and on 7-8 night stays), **0.900** at lead 29-57, **0.850** same day; Scott Ellis and Eagle Wharf **0.720** (0.80 same day; offer removal moves them to 0.900). P11 (Booking.com only) **0.763** (last confirmed sale ratio, carried). P04 sells on both channels: booked share only. P05 Valentine's (lead 58+): 1.000 x 0.88 (visible Early booking).
- Booked shares (Smoobu 17 Dec): next 30 P04 0.467, P05 0.667, P11 0.400, P13 0.567, P20 0.733, Scott Ellis 0.700, EW13 0.267, EW19 0.267; next 60 P04 0.233, P05 0.567, P11 0.200, P13 0.283, P20 0.483, EW13 0.133, EW19 0.133.

**Bounds** (`listings.csv` 17 Dec): P01 £120-650; P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; **Eagle Wharf £150-850 (was £165; row 13 asks to restore 165 first)**. **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 14): ESCALATED. Decide today.** (A) Handed back: re-create the block on 2699998 **from 17 Dec** except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; stop the Vrbo copy; Reyhan's P12 DSOs become moot. (B) Continuing: update `policy.json handbacks.P12`, have P12 pushed (Sync Now), then row 19. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; `policy.json` | occupancy / channel §2: **Booking.com 20-28 Dec £1,498.33 cancelled 17 Dec 04:37:58Z**, no fee line; channel §3 / comp-east: **26 of 31 Airbnb rechecks bookable, 17-19 Dec £439.45 tonight, 20-27 Dec £1,524.62**; pricelabs C2: Smoobu +£155 over PriceLabs on 11 nights; market: 18-27 Dec 1.22x P50; Reyhan save 16 Dec 21:41:16Z | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 next 30; open 17-27 Dec £3,118 | Corentin | 2026-12-17 |
| 2 | P04 | **t-p04-doublebook (critical, day 48). Close 17, 18, 19 Dec and 24 Dec-3 Jan on 1455 now** (at the very least 17-19 Dec and 2-3 Jan, which it sells today; a check-in tonight is possible over the stay in residence). Then unlist 1455 (or block every night) and map it to 3562176. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | comp-east / channel §5: bookable **17-19 Dec £475, 17-20 Dec £663**, 18-20 Dec £451, **2-4 Jan £452, 3-5 Jan £420**; P04 booked 16-20 Dec (in residence), 24-27 Dec and 27 Dec-4 Jan | Not quantified (exposure: relocation on the booked stays) | Corentin | 2026-12-17 |
| 3 | P06 | **a-p06-reopen-0912 (critical, day 9): confirm the reopening of 17 Dec-3 Jan, or revert.** (A) Confirm: `policy.json intentional_blocks` P06 = from 4 Jan 2027 only; answer the Visibility Booster question. (B) Revert: re-block 24-26 Dec, honour booked stays, remove the P06 DSOs. | `policy.json`; Smoobu > Calendar > 3288517 | occupancy: block still from 4 Jan; 15/18 = 83.3%, £3,858.60; 16 Dec £251 lapsed; channel §8: 24-27 Dec now offered on Airbnb £881.27 | Not quantified (a decision). At stake: £1,152 open | Corentin | 2026-12-17 |
| 4 | P20 P13 P12 P05 P06 P04 EW SEG | **a-airbnb-rules (critical, day 49).** (a) **Read the Airbnb price breakdowns of P20 8-16 Jan** (identify the off-card 0.948) **and P13 15-22 Dec**, and the P13 / P20 Smoobu Airbnb rules. (b) Find and remove the hidden **0.9 (lead 57 yes / 58 no; skipped same-day)** and the 15% last-minute rule per apartment (3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592, 3593000, 3593001). Keep visible discounts. Change nothing until read. | Airbnb > Reservations > P20 8-16 Jan / P13 15-22 Dec > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1: no new Airbnb booking; P12 cards 11-12 Feb 0.900, 13 Feb 1.000 (Early booking 5.0%), 14 Feb 1.000 (10.2%); lead 0 0.850; lead 1-28 0.765 | **Realised £5,137.10 confirmed; £6,552.76 incl. estimates** (strict rule £5,003.56 / £6,552.76) | Corentin | 2026-12-17 |
| 5 | P12 P11 P13 P20 P04 SEG EW13 EW19 | **a-reyhan-1612 (new): Reyhan's 16 Dec batch (27 entries / 18 saves, 21:41:16-21:46:04Z). Confirm or revert as a batch.** Against your direction (re-added or deepened PriceLabs discounts): P11 16-18 Dec -5% (fourth change vs `darts_override_24oct`), 23-25 Dec -1%, 3-7 / 10-14 Jan -5%; P13 3-7 / 10-14 Jan -5% (**twins now identical**, policy); P20 5-7 Jan -5%; P04 20-23 Dec -5% **min 2** (policy); EW19 3-31 Jan -4%; SEG 17-18 Dec -2% min 3, **1-2 Jan -2% min 2**; EW13 24-26 Dec +5% (25 Dec was +10%); **EW13 / EW19 min price 165 -> 150**; P12 16-19 Dec -5% (with row 1). **Recognise:** EW13 20-23 Dec min 2. Proposed replacements: rows 7, 9, 10, 11, 12, 13. **Ask: does anyone else use Reyhan's PriceLabs login? (two different IP addresses on one login, fourth day).** | PriceLabs > each listing > DSO / Min price; PriceLabs account users | pricelabs (a), H1, H3: 27 entries, all Reyhan; group / account 0; EW19 refreshed 21:46:08Z, not pushed; comp-west P13 P56 -> P22-P38, P20 5-7 Jan -0.4% -> -3.8%; comp-central EW floor not supported, P11 January P14-P43, SEG NYE P0; comp-east P04 20-23 Dec +10% supported | Not quantified as a batch (measured on open nights: P11 -£39, 3064856 -£59, 3090701 -£69, P20 -£35, P04 -£27, SEG -£41, EW13 -£63, EW19 -£143) | Corentin | 2026-12-17 |
| 6 | SEG | **t-scott-ellis-2011 (high, day 26). End the 20% Special offer** on Airbnb 1823298025501355473 (your call): cards 0.72 -> 0.90 of Smoobu. If ended, row 7 shrinks to whatever the cards still lack. Confirm property, channels, capacity, cleaning (row 18), base 450; map. | Airbnb 1823298025501355473 > Pricing > Discounts | channel §4a: 29 Dec-3 Jan **£2,366.64 vs Smoobu £3,287 (-£920.36)**; 29 Dec-2 Jan -£756.84; 30 Dec-3 Jan -£728.00; 31 Dec-3 Jan -£546.28; comp-central NYE P0 / -10% to -23% wider | 0.18 x £3,287 x 0.700 = **£414** (upper bound) | Corentin (Reyhan maps) | 2026-12-17 |
| 7 | SEG | **SEG NYE (t-scott-ellis-2011 + a-reyhan-1412/1612): the engine cut and the 1-2 Jan -2% are not supported.** If the offer stays: **+10% on 29 Dec-2 Jan**: DSO **29-30 Dec +5% -> +15.5% (min 4 kept), 31 Dec +25% -> +37.5% (min 3 kept), 1-2 Jan -2% -> +7.8% (min 2 kept)** = 687 / 649 / 773 / 594 / 584 -> about **756 / 714 / 850 / 653 / 642** (£3,287 -> £3,615). Re-base 1 Jan if tonight's refresh lands it at about £502-585. **17-20 Dec: hold** (Reyhan's 17-18 Dec -2% min 3: confirm or revert). | PriceLabs 3588993 > DSO | comp-central: 29 Dec-2 Jan card **£528.00/n P0 / -22% wider (n 2)**; 31 Dec-3 Jan P0 / -18% (n 4); `recommend` +10% (evidence up to +20%); 17-20 Dec P25 / -20%, fix-listing 0%; pricelabs H5: 31 Dec OBA +10% -> -7% | +£328 x 0.720 x 0.700 = **£165** (upper bound; offer-stays case) | Corentin | 2026-12-17 |
| 8 | Portfolio | **t-pl-push-1811 (high, day 30): decide the rule.** Adopt the redefinition **with** "refreshed since 00:00Z". Raise with PriceLabs support: EW19 (21:46:08Z) and P12 (05:38:10Z) refreshed without a push; the unlogged 16 Dec 07:20Z (P05) and 07:57Z (P06, EW19) refreshes; the four unlogged P03 Channex pushes; daytime-touched listings drop out of the nightly push (fifth night); P02 Vrbo "Unavailable". **Sync Now on P12 and EW19 after rows 1 and 13 are decided.** Until answered: batch DSO edits before 00:00Z. | `policy.json`; PriceLabs support; PriceLabs > Sync Now | pricelabs C1: strict **FAIL 7/18 (all blocked or pinned)**; by age 17/18; push-to-push 15/18; refresh clause 8/18; P12 Smoobu +£155; EW19 Smoobu min 3 on 18-20 Dec vs PriceLabs 2 | Not quantified (gates every open night on 11 listings) | Corentin / Reyhan | 2026-12-17 |
| 9 | P20 | **a-p20-dec-0212 + a-reyhan-1412/1612 (P20).** **DSO 3-4 Jan -6% -> 0%** (227 / 236 -> about 241 / 251; £463 -> £492); **5-7 Jan -5% -> 0%** (237 / 230 / 227 -> about 249 / 242 / 239; £694 -> £730); **16-27 Jan -5% -> 0%** (£2,601 -> about £2,739). **18 Dec: min stay 2 -> 1** (an unbookable 1-night gap before the 19 Dec arrival; price £311 hold). 26 Dec: confirm +100%, hold £518. | PriceLabs 3547481 > DSO | comp-west: **3-6 / 4-7 / 5-8 / 3-7 / 3-8 Jan P9-P27, -18% to -25%, 4-11% under the x0.85 line; +6.4% on 3-4 Jan and +5.3% on 5-7 Jan supported** (range 0 to +10%); 16-27 Jan P25-P45, +5% supported; comps held (no comp moved more than +/-3% on 3-8 Jan); 18 Dec like-for-like n 0, wider £398 (n 18), market P75-P90 | £65 x 0.765 x 0.733 + £138 x 0.900 x 0.483 = **£96** (upper bound); 18 Dec if sold £311 x 0.765 = £238 (upper bound, one night) | Corentin | 2026-12-18 |
| 10 | P04 | **a-p04-dec-0912 + a-reyhan-1412/1612 (P04).** (a) **20-23 Dec: DSO -5% -> +5%** (164 / 166 / 165 / 167 -> about 181 / 183 / 182 / 185; £662 -> £731); **min stay 2 -> 3** (confirm or revert; policy). (b) **DSO 4-7 Jan -6% -> 0%, 8-9 Jan -5% -> 0%, 10-14 Jan -6% -> 0%, 15-17 Jan -5% -> 0%** (4-17 Jan £1,799 -> about £1,907). (c) 18-31 Jan: hold. Stated override: positioning gives about +10% in January; I stop at removing the DSOs (Barking January 7.8% occupied and softening, "Low Demand"); the OBA -20% step is in row 14. | PriceLabs 3562176 > DSO | comp-east: 20-24 Dec band-op +8% to +27% (n 1-4), market P47-P50; 4-14 Jan at or below market P25, 27-37% under the stored median, 15-28% under band-op; `recommend` +10% / +10%; pricelabs: OBA -15% -> -20% at 21:43:42Z | £69 x 0.467 + £93 x 0.467 + £15 x 0.233 = **£79** (upper bound) | Corentin | 2026-12-18 |
| 11 | P11 | **a-discount-cut + a-reyhan-1612 (P11 January).** DSO **3-7 Jan -5% -> 0%** (£735 -> about £774); **8-9 Jan -5% -> 0%** (£322 -> about £339); **10-14 Jan -5% -> 0%** (£731 -> about £770); **15-31 Jan -5% -> 0%** (£2,910 -> about £3,063). Min as set. Gated by row 27 (P11 not handed back). | PriceLabs 3064196 (+Vrbo) > DSO | comp-central: every January stay **P14-P43 kept, -5% to -20%; `recommend` +5%**; market 3 Jan under P25; 0% gives +5.3%, at the +5% line | (£95 x 0.763 x 0.400) + (£153 x 0.763 x 0.200) = **£52** (upper bound) | Corentin | 2026-12-18 |
| 12 | P13 | **a-reyhan-1612 (P13): 3-7 and 10-14 Jan: 3064856 DSO -5% -> -2%, 3090701 DSO -5% -> -1%** (3064856 £1,623 -> about £1,673; 3090701 about £1,693, so the twins differ by about £1.50-£2/n again). Hold 15 Jan; hold 8-9 and 15-31 Jan -5%. Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo) > DSO | comp-west: both twins **P56 -> P22-P38** (3-6 Jan P33 / -5.0%); comps held, one rose 4-6%; **+3% supported, range 0 to +3%**; both above the review line; channel §8: twins identical on 3-15 Jan; policy `twin_listings` | +£50 x 0.765 x 0.567 = **£22** (upper bound; one flat) | Corentin | 2026-12-18 |
| 13 | EW13 EW19 | **a-eaglewharf-0212 (day 16) + a-reyhan-1612 (EW).** **Minimum price 150 -> 165 on both** (confirm or revert). **End the 20% offer on both.** EW19 **3-31 Jan -4% -> 0%** (PriceLabs £4,978 -> about £5,185); EW13 **3-31 Jan DSOs -> 0%** (about +£140, estimate carried); EW13 **20-23 Dec -2% -> 0%, min 2 kept** (£751 -> £767); EW19 16-21 Dec -2% -> 0%; **EW19 31 Dec: hold 349** (NYE DSO raise dropped); EW13 24-26 Dec +5%: confirm or revert; OBA Market Driven; then Sync Now on EW19. Rest of the setup table. | PriceLabs 3593000 / 3593001 > Min price / DSO; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts | comp-central: floor cut not supported (10-13 Jan P12 / -25%); January P12-P33; EW13 2-night 20-22 Dec P0-P32 (supported); EW19 NYE +6% supported, `recommend` 0%; channel §8: EW19 30 Dec-3 Jan £820.08 vs £1,139 (-£318.92); pricelabs: EW19 not pushed | offer 0.18 x £1,139 x 0.267 = £55 + January (£207 + £140) x 0.72 x 0.133 = £33 + December £16 x 0.72 x 0.267 = £3 = **£91** (upper bound; January part estimate) | Corentin | 2026-12-18 |
| 14 | P13 EW13 EW19 P11 P20 P04 P06 P05 P12 | **t-pl-1819dec-0412 (recency + bands).** (a) **Booking Recency Factor off on 3090701 and 3064856** (still ON; returns about 28 Dec). (b) Occupancy Based Adjustment Aggressive -> **Market Driven** on 3064856, 3593000, 3593001, 3547481, 3562176, 3064196, 3288517, 3166592. Recency off portfolio-wide. | PriceLabs > each listing > Customizations > Occupancy Based Adjustment / Booking Recency Factor | pricelabs (e), H2, H4: recency ON on both twins; OBA -20% now on P04 January (4-15 Jan -£100 overnight), EW13 10 Jan and 3064856 15 Jan; P12 band 0% -> -5% on one cancellation | Not quantified (removes engine cuts the comps reject: P04 -£100, EW13 / EW19 January) | Corentin / Reyhan | 2026-12-18 |
| 15 | P05 | **a-reyhan-1412 (P05): DSO 4-7 Jan -5% -> 0%** (422 / 412 / 416 / 414 = £1,664 -> about **£1,752**). 12-31 Jan -5%: recognised. Base 580: hold and record. | PriceLabs 3166592 > DSO | comp-central: 4-7 Jan **P33 / -4% kept**; without the -5% about £400.53 card = P67 / +0.4% (estimate); 4-12 Jan P25-P75 under the +9.6% line | +£88 x 0.765 x 0.667 = **£45** (upper bound) | Corentin | 2026-12-18 |
| 16 | P11 | **a-p13-record + a-reyhan-1612 (P11 darts / Christmas): hold today's price** (17-18 Dec 200 / 236; 23-25 Dec 237 / 231 / 238). **Record `darts_override_24oct` (+5%) as superseded by Reyhan's -5%, or revert to +5% (not supported).** 23-25 Dec -1%: confirm (hold). | `policy.json`; PriceLabs 3064196 (+Vrbo) > DSO | comp-central: 17-19 Dec list **P67 / +8% kept, P82 / +38% wider**, `recommend` hold; 23-25 Dec P75 / +12%; market 17 / 18 Dec -£31 / -£30 vs P50 (room) | Not quantified (hold) | Corentin | 2026-12-17 |
| 17 | P13 | **t-p13-monthly25-0512 (high).** Airbnb 3064856 **Monthly 25% -> 20%** (policy). | Airbnb 1571600691689064213 > Pricing > Discounts | channel §8: 3-31 Jan Monthly **-£1,205.25 = 25.0% of £4,821; -£241.05 vs 20%**; 3090701 at 20% | **-£241.05 per 28-night stay** (none on the books) | Corentin | 2026-12-17 |
| 18 | SEG | **t-seg-fee-1312 (day 5).** Find the per-stay £165 on the Scott Ellis Airbnb card (£150 cleaning + £15; which fee NOT CHECKED); record it or revert. | Airbnb 1823298025501355473 > Pricing > Fees; Smoobu > 3588993 > fees | channel §4c: every 0.9 card = 0.9 x Smoobu + £165 (1-3 Jan £1,060.20 + £165) | £15 per stay (guest side) | Corentin | 2026-12-17 |
| 19 | P12 | **a-p12-hold (only if row 1 = continuing).** comp-east 17 Dec: push first; **18-22 Dec hold**; **23-27 Dec about -10%**: remove Reyhan's 15 Dec premiums (21-23 Dec +5%, 24-25 Dec +10%, 26-27 Dec +5%; 23-27 Dec £1,436 -> about £1,292 in PriceLabs); **6-16 Jan hold**; **17-21 Jan about -5% to -10%**. Reyhan's 16-19 Dec -5%: revert. | PriceLabs 2699998 (+Vrbo) > DSO | comp-east: 18-22 Dec band P20-P40 (n 4-5), market P69-P70; 23-28 Dec band P56-P64, supported -21% to -3%; 17-21 Jan supported -24% to -5%; q -0.15 | Not quantified (conditional) | Corentin | 2026-12-17 |
| 20 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0%. | Airbnb host 660820693 > 1657859794156786222 > Discounts | channel §9: 1657 20-23 Dec / 4-7 Jan 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-17 |
| 21 | P05 | **t-p05-valentine-2211 (stage 1, 26th day).** **DSO 13-16 Feb -2% -> +10%** (13-14 Feb 480 / 449, 15 Feb 445; 16 Feb outside the file). Min 4 kept. Re-price the comps when 16 Feb enters the file. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central 15 Dec: card £451.50 **P25 / -9% kept (£497, n 4)**; supported card about £553 (estimate); no comp refresh since | +£223 x 1.000 x 0.88 x 0.600 = **£118** (estimate, upper bound; carried) | Corentin | 2026-12-18 |
| 22 | P01 | **t-p01-1820block (confirm).** If the 18-20 Dec block was not intended: reopen at today's price, min 3: 202 / 211 / 187 = **£600**. Numbers only otherwise (handback 20 Dec). | Smoobu > Calendar > Bowsprit Point; PriceLabs 3320302 | comp-east: 18-20 Dec stored £317 (n 1), band £293 (n 4); market P33 | £600 x 0.765 = **£459** (upper bound) | Corentin | 2026-12-17 |
| 23 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it**; 250 not supported (seventh day). | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: at 250, 3064856 3-6 Jan P22 / -10.1%, 7-10 Jan P25 / -18.0%, 15-18 Jan P33 / -12.3% | Not quantified | Corentin | 2026-12-18 |
| 24 | P20 | **t-p20-guests-1911 (confirm or revert, day 29).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | channel §8: 26-27 Dec at 6 search guests £586.27 incl. £40 extra guest; comp-west `personCapacity` 6 | Not quantified | Corentin | 2026-12-17 |
| 25 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan off-card -£61.98 (estimate) | **£1,637.68 realised beyond the public cards** (partly estimates; P20 8-16 Jan inside row 4) | Corentin | 2026-12-17 |
| 26 | P12 P04 | **t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the cancelled P12 Booking.com 20-28 Dec reservation: cancellation fee or payout, rate plan (best fit was Monthly plan on 8 nights, estimate); confirm the NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums are enforced on every flat; rate plan and reason for the 17 cancellations. **No Booking.com discount proposed for change.** | Booking.com extranet > Mile End > Reservations; Rate plans > minimum stay | channel §2: **35 / 18 / 17 continuing (cancelled 47.5% of £)**, 33 / 17 / 16 handback-aware; no Smoobu fee line; WAF 07:06:32Z | Not quantified (fee kept unknown; the stay was £1,498.33) | Corentin | 2026-12-18 |
| 27 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 11. | `policy.json` | 3-31 Jan open (18 of 30 next-30 nights open) | Not quantified (decision) | Corentin | 2026-12-17 |
| 28 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-18 |
| 29 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried; not re-read | **£260.30 at stake (not verified)** | Corentin | 2026-12-18 |
| 30 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-18 |
| 31 | P06 P11 SEG P20 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **P06 24 Dec £413, 25 Dec £446, Scott Ellis 30 Dec £747, 31 Dec £889**, P20 26 Dec £596, P11 23 Dec £273; and the P11 9-14 Dec reservation price. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §6: **0 of 5** (WAF 07:06:32Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-18 |
| 32 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (now: min 2 on 18 Dec (unbookable gap), 5-7 and 28-30 Jan; min 3 on 3-4 and 16-27 Jan; 26 Dec min 1; Feb min 4). | `policy.json`; PriceLabs 3547481 | comp-west overrides list; pricelabs M3 | Not quantified | Corentin | 2026-12-18 |
| 33 | P06 P13 | **t-p06-review-2711 / t-p13-review-2311.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)**, 3090701 4.42 (12). | Airbnb > Reviews | comp-central / comp-west: comp medians 4.67 / 4.75; no rating change today | Not quantified | Corentin | 2026-12-18 |
| 34 | P06 P20 P05 | **t-airbnb-flex15-1611.** Open the P20 27 Dec-3 Jan breakdown; Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 4) | Corentin | 2026-12-18 |
| 35 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? | Airbnb P05 > Discounts | channel: far-out cards 0.880 (carried); 11-16 Feb -£220.80 | £221.88 / £220.80 per stay | Corentin | 2026-12-18 |
| 36 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 4 confirm whether the Smoobu "-10% within 14 days" (policy 21 Oct) is still set. | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | carried; current state NOT CHECKED (no API) | about £87 per 5-night stay (carried) | Corentin | 2026-12-18 |
| 37 | P02 | **t-p02-vrbo.** Vrbo copy (last push 24 Feb 2026, recommended "Unavailable"): keep or remove. | PriceLabs > Vrbo 4438728 > Sync | pricelabs M4 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-18 |
| 38 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-p11-bcom-stack, t-p04-xmas-1711, a-reyhan-0912, a-reyhan-1312, a-reyhan-1512, a-reyhan-2011, t-seg-bcom-1112:** carried questions (see JSON). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-18 |

**Carried medium items** (a-amenities, a-p04-monthly, a-p20-conversion, a-tidy, a-titles, t-comps, t-p05-0609, t-p13-commission, t-unmapped, t-p20-delivery) are in the JSON with today's status.
- **a-tidy gains:** Smoobu pagination fault day 21 (919 rows, 918 unique); `booked_price` rolled on 99 of 106 booked nights; `rate_leak_next_30` top level null and still omits 3090701; **kpi_pack `sync_issues` empty although P12 differs on 11 nights**, and P12 `bounds` null; `user_price` vs `price` meaning NOT CHECKED (P11 17 Dec 170 / 200).

## Top 5 for today
1. **P12 (day 14): the post-handback Booking.com sale was cancelled, and P12 is fully on sale again (Airbnb 17-27 Dec incl. tonight £439.45; Smoobu 5% over PriceLabs, +£155 unpushed). Close it everywhere or update `policy.handbacks.P12` today.** Close 1455 on 17-19 Dec and 24 Dec-3 Jan now (day 48; check-in tonight possible). Confirm or revert the P06 reopening (day 9).
2. **Reyhan's 16 Dec batch (a-reyhan-1612: 27 entries / 18 saves, two different IP addresses on one login) re-added and deepened the PriceLabs discounts the 15 Dec batch removed, against your direction:** P11, P13 (twins now identical), P20 5-7 Jan, P04 20-23 Dec (min 2 against policy), EW19 January, SEG 1-2 Jan; and cut the EW floors 165 -> 150. Confirm or revert; only EW13 20-23 Dec min 2 follows the evidence. Ask who else uses the login.
3. **Undo the discounts the comps reject:** P04 20-23 Dec to +5% (+10%) and 4-17 Jan to 0% (at or below market P25); P20 3-7 Jan and 16-27 Jan to 0% (P9-P27); P11 January to 0% (P14-P43); P13 back to -2% / -1% (P22-P38); P05 4-7 Jan to 0% (P33); EW floors back to 165 and January to 0%; OBA Market Driven on the Aggressive listings.
4. **New Year: end the 20% offers** - Scott Ellis 29 Dec-3 Jan -£920.36 (still P0 after the engine cut 865 -> 773; about £414) and EW19 NYE -£318.92; or price in +10% on SEG 29 Dec-2 Jan (31 Dec at least £850) and revert Reyhan's 1-2 Jan -2%.
5. **Fix the refresh (day 30: strict FAIL 7/18, ninth night):** EW19 and P12 refreshed without a push; push both once rows 1 and 13 are decided. **Hidden Airbnb layers £5,137.10 / £6,552.76 (day 49): read the P20 8-16 Jan breakdown.**

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - Tiers today (channel §9): **0.765** at lead 1-28 and on 7-8 night stays; **0.900** to lead 57; 1.000 from 58 (visible Early booking 5.0-10.2%); **0.850** same day; **0.720 Scott Ellis and both Eagle Wharf flats** (0.800 same day); paid 0.726 on P20 8-16 Jan, 0.585 on P13 15-22 Dec (carried).
  - Owner net per £100 Smoobu (channel §11): Airbnb model £84.50; observed £76.05 / £71.83 / £64.64 / £60.84 at 0.900 / 0.850 / 0.765 / 0.720; P20 8-16 Jan £61.31; Booking.com Scott Ellis £57.31 (the only realised Booking.com example left after the P12 cancellation); Booking.com model £97.75; Direct model £90.00.
  - Target: **Airbnb 1.00x before visible discounts by 2026-12-21** (rows 4, 25, 36).
- **PriceLabs-side discounts (your direction).** Today, after Reyhan's 16 Dec re-adds: -6% on P20 3-4 Jan and P04 4-7 / 10-14 Jan; -5% on P04 8-9 / 15-31 Jan and 20-23 Dec, P20 5-7 / 16-27 Jan, **P11 16-18 Dec / 3-14 Jan / 15-31 Jan**, P05 4-7 / 12-31 Jan, **P13 3-31 Jan**, P12 16-19 Dec; -4% EW13 3-7 / 10-14 Jan and **EW19 3-31 Jan**; -2% SEG 17-18 Dec, **1-2 Jan** and 4 Jan-12 Feb (-4%); EW floors 150. OBA bands: -20% on P04, EW13 and 3064856 January; recency ON everywhere. Target: only your recorded overrides, Market Driven bands and recency off by 2026-12-18 (rows 5, 9-15).
- **Booking.com.** Since 24 Oct **35 bookings / 18 confirmed / 17 cancelled (continuing; 47.5% of £)**, 33 / 17 / 16 handback-aware. **No Booking.com booking on an in-management flat since 8 Dec**, and the one post-handback sale is now cancelled. Target: cancellations under 20% by 2026-12-31 and plan minimums enforced (row 26). P11 (Booking.com only) next-7 57% vs 50%; its darts nights are a min-stay and visibility matter, not price (section 8).
- **Distribution.** Nights offered that are not ours (or not sellable): P12 17-27 Dec and 6-15 Jan if handed back (row 1); 1455 sells booked P04 nights incl. tonight (row 2); P06 24-26 Dec if not confirmed (row 3); P04 20-22 Dec 2-night stay against the min-3 policy (row 10). Target 0 by 2026-12-17.
- **Airbnb monitoring (bookings made 3-16 Dec vs 19 Nov-2 Dec, mapped; channel §7):** **6 / 44 n / £190.41 per n vs 8 / 24 / £188.84** - count -25% (no alert at under half), nights +83.3%, £ +84.9%, £ per night +0.8%. **SEG 0 vs 2 (no SEG Airbnb booking for 18 days); EW 3 vs 2** (£155.90 vs £161.28 per n, all at 0.72). Unsynced 1455 NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).** KPI: card vs like-for-like median. Today **SEG NYE P0 / -10% to -23% wider; SEG 17-20 Dec P25 / -20%; SEG 3-24 Jan sold P0 / -37% kept; EW19 NYE P0-P15 / -23% to -44%; EW13 January P12-P33 after the floor cut**. Target **-10% or better by 2026-12-21** (rows 6, 7, 13); then 3 reviews each by 2027-01-31 (EW13 17-20 Dec arrives today: ask for a review after checkout).
- **Review score** (Airbnb, ours vs comp median; no change today):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.815 |
  | P13 3090701 / 3064856 | 4.42 (12) / 4.21 (14) | 4.75 (16) |
  | P06 | 4.36 (14) | 4.67 |
  | P04 synced 1657 | 4.33 (12) | 4.83 (unsynced 1455: 4.69 (26)) |
  | P05 | 4.74 (42) | 4.50 |
  | P01 | 4.75 (4) | 4.82 |
  | P20 | 5.0 (4) | 4.805 |
  | Scott Ellis | 0 reviews | 4.88 (35) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.82 (35.5) |
  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - The -0.15 cap binds on P12, synced P04 and 3064856; P06 at -0.124; P05 at +0.096 is the only flat where the rating supports a premium, which is why its base 580 holds.
  - Fixes: read and answer the recent reviews (row 33); map 1455 to keep its 26 reviews (row 2); review requests after December / NYE stays (P13 15-22 Dec, P04 16-20 Dec, EW13 17-20 Dec, P06 17-24 Dec). Target: P13 twins and P06 4.6 by 2027-01-31; P20 5 reviews (now 4); Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.** EW's January gap is 0 reviews, not price (comp-central): cutting the floor does not close it. P12 rating 4.27 caps it at q -0.15. P13: no lift / view / balcony amenity listed (a-amenities). Eagle Wharf weekend min 4 hides January Fridays (row 13); P04 one listing, not two (row 2); P20 parking first photo and capacity (row 24); no "Free cancellation" pill on ours.
- **Gap fill and length of stay.**
  - **0 mapped orphan nights in the next 60.** **P20 18 Dec becomes an unbookable 1-night gap at min 2 (row 9: min 1)**; P11 18 Dec does the same from tomorrow (min-stay matter; P11 is Booking.com only). Single bookable nights: P05 21 / 29 Dec (gap-blockers), P20 26 Dec £518. Exact-only runs: P06 24-26 Dec, P05 2-5 Feb.
  - Min stay below policy: **P04 20-23 Dec min 2** (row 10). Min 4+ within 60 days (pricelabs M3): P14 27 nights, EW19 16, P04 15, EW13 13 (28 Dec min 6), SEG 12, P20 9, P13 6 each, P05 6.
  - Mid-term (91+ nights): NOT CHECKED. 7-8 night stays are where the Airbnb stack bites hardest (P20 0.726, P13 0.585); fix the hidden layers and plan minimums before pushing length of stay. P13 3064856 Monthly back to 20% first (row 17).
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). Target 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £61.31 on the P20 Airbnb sale and £57.31 on the Scott Ellis Booking.com sale.
- **Event compression** (market §4-§5): **4 n / £27.4** (16 Dec 3 / £48.1); **venue-event only 2 / £14.4** (16 Dec 2 / £41.9). The fall is window roll, not improvement: P11 17 Dec left the window and is tonight, still under (£42.2). P11 23 and 25 Dec became "missed" again (+£7.0) because the fortnight reference rose on booked nights. Like-for-like (24 Dec, 3 Jan) £16.9 -> £20.4.
  - In the headline: P11 23 Dec £4.0 (darts R2), 24 Dec £10.0, 25 Dec £3.0, 3 Jan £10.4 (darts final; under P25).
  - Not counted: **tonight P11 £42.2, P20 £9.0; P11 18 Dec £6.2; Arsenal v Man Utd (Sun 20 Dec 16:30, re-confirmed): EW13 £15.3, EW19 £18.3**; **Cisco Live 8-12 Feb: P20 £40.4 (3 n), P04 £21.8 (4 n)**; EAG 12-13 Jan P04 £8.4; MegaCon 24 Jan P20 £6.2, P04 £0.3; Art Fair 24 Jan EW13 £3.7, EW19 £4.8; P05 14 Feb £6.6; P13 14 Feb £12.8 (60-day edge, not reliable); ExCeL 24-28 Feb P20 £19.2, P04 £20.8.
  - **Forecasts (estimates): 31 Dec hits 1 of 2; 15 Jan 0 of 7** (all misses on the low side: the 16 Dec evening saves deepened OBA on every night up to 29 days out). **1 Jan:** SEG 594 -> about £585 (market) / about £502 (pricelabs); EW19 243 -> about £241 (market) / £248-258 (pricelabs). **16 Jan (market):** P11 182 -> about **172** (about £23 under P50 £195); P04 143 -> about **135** (about £28 under P50 £163); EW13 184 -> about **174** (about £4 over P50 £170); EW19 180 -> about **173** (about £3 over); P13 3064856 / 3090701 179 / 168 -> about **169 / 168** (about £35-36 under P50 £204); P12 211 -> about 211 (about £25 over P50 £186); P20 221 (no step; 15 Jan booked).
  - **The market was flat overnight** (cells -1.3 to +1.8 points; P50s -£1 to +£9): every price move is Reyhan or the engine. Mile End weakest (Christmas-NYE -18.0 vs STLY); Shepherd's Bush and Barking lead Christmas-NYE (+3.7 / +5.0); St John's Wood and Camden lead January-March. Barking softened on every period to January.
  - Next events (search summaries; no page reads): Horse Show 17-21 Dec; Kasabian 18 Dec; darts R1 to 19 Dec, R2 20-23, R3 27-29, QF 1 Jan, SF 2 Jan, final 3 Jan (P11); **Arsenal v Man Utd Sun 20 Dec 16:30**; Amr Diab 20 Dec; Disney On Ice 24 Dec-3 Jan; NYE; EAG 12-14 Jan; Source Fashion 19-21 Jan; MegaCon 23-24 Jan; Genomics 27-28 Jan; **Cisco Live 8-12 Feb**; Eng v France 14 Feb; Eng v Italy 20 Feb; motor shows 26-28 Feb; **Event Production Show 3-4 vs 3-5 Mar (new conflict)**; Eng v Scotland 13 Mar.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (17 Nov-16 Dec, 14 units) | **39.5%** (166 n; 16 Dec 40.5%, 170 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£210.68** (16 Dec £207.60) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£83.27** (16 Dec £84.03) | £129 | 2026-12-31 |
| Revenue, last 30 | **£34,973.24** (166 n; 16 Dec £35,291.97 / 170; window roll: 16 Nov out 7 n / £1,032.26, 16 Dec in 3 n / £713.52; 1p rounding) | - | - |
| Last 365 | **2,314 n / £433,554.94** / 48.8%, ADR £187.36, RevPAR £91.37 (16 Dec 2,315 / £433,314.75; 16 Dec 2025 out 3 n / £363.93, 16 Dec 2026 in 2 n / £604.13) | - | - |
| Booked next 30 (Smoobu, occupancy.md; the kpi_pack `forward_occ_30` covers 18 Dec-15 Jan and excludes tonight) | **50.5%** (100/198, £27,023.90) handback-aware; continuing **47.8% (109/228, £28,876.97)**; change = window roll only (continuing: roll plus the P12 cancellation -8 n / -£1,498.33) | each unit at least market + 10 pts | 2026-12-21 |
| Booked next 60 (Smoobu) | **32.0%** (121/378, £31,872.19); continuing **29.7% (130/438, £33,725.26)** | at least market + 10 pts | 2026-12-21 |
| 7-day pickup, net | **+15 n / +£1,912.90 in both views** (gross 3 / 23 n / £3,411.23; cancelled 1 / 8 n / £1,498.33) | at least 10 bookings a week, net positive | 2026-12-21 |
| P20 forward | **73.3% (22/30)** vs market 32% | 60%+ (met) at ADR not below P25 | 2026-12-21 |
| P13 forward | **56.7% (17/30)** vs market 35%; January P22-P38 | January 3-14 at least market + 10 pts | 2026-12-28 |
| P06 (reopened) | **15/18 = 83.3%** vs market 41%; open £1,152 | decision recorded | 2026-12-17 |
| P11 forward | **40.0% (12/30), Soft**; darts 17-18 Dec £436 unsold | at least market (38%) + 10 pts | 2026-12-21 |
| P04 forward | **46.7% (14/30), Soft** vs market 24% | 60%+ | 2026-12-21 |
| P05 forward | **66.7% (20/30)** vs 43% | 65%+ (met; hold) | 2026-12-21 |
| Lapsed unsold | 16 Dec 4 unit-nights (£1,255 list); tonight 3 open (£1,037 list) | 0 avoidable | 2026-12-18 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -57.7% (30 d, Soft)** | decision recorded | 2026-12-17 |
| 18 Oct raised flats, net since rise | **+82 n / +£19,791.98 continuing; like-for-like +38 / +£9,794.21 handback-aware, +48 / +£11,836.31 continuing**; P05 +27 / +£8,580.95; P06 +40 / +£9,301.44 (lfl +6 / +£1,345.77); P11 -3 / -£1,527.55; P09 -3 / -£244.70; P01 0; P12 +21 / +£3,681.84 continuing (+11 / +£1,639.74 policy); P04 comparison +57 / +£7,094.93; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57 | positive without P05 | 2026-12-21 |
| Booking.com since 24 Oct | **35 / 18 / 17 continuing (P12 stay confirmed -> cancelled); 33 / 17 / 16 handback-aware**; no in-management booking since 8 Dec | under 20% cancelled | 2026-12-31 |
| Booking.com markup applied | **NOT CHECKED (WAF); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-18 |
| Airbnb hidden layers | **£5,137.10 confirmed / £6,552.76 incl. estimates (strict £5,003.56 / £6,552.76), carried, day 49** (no new Airbnb booking); cut-off lead 57 yes / 58 no | 1.00x before visible discounts | 2026-12-21 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates) + P20 8-16 Jan off-card £61.98 (estimate) | breakdowns received | 2026-12-18 |
| PriceLabs-side discounts | Reyhan re-added / deepened on 16 Dec: P11, P13, P20, P04, P12, EW19, SEG 1-2 Jan; EW floors 150; OBA -20% on P04 / EW13 / 3064856 January; recency ON | your recorded overrides only; Market Driven; recency off | 2026-12-18 |
| PriceLabs refresh | **t-pl-push-1811 day 30: strict 7/18 FAIL (ninth night; all passes blocked or pinned)**; by age 17/18; push-to-push 15/18; refresh clause 8/18 | rule decided; 3 clean mornings | 2026-12-18 |
| PriceLabs = Smoobu (mapped open nights) | **11 P12 nights (+£155)**; EW19 probably stale (no Smoobu column) | 0 | daily |
| P13 twins distinct | **Identical on 3-15 Jan** (policy breach) | always different (policy) | 2026-12-18 |
| Unsellable nights (next 60) | **0 mapped orphan nights**; P20 18 Dec 1-night gap at min 2; EW13 28 Dec min 6 | 0 outside policy | 2026-12-18 |
| Barking two-listing risk | **1455 sells booked 17-19 / 17-20 / 18-20 Dec (tonight) and 2-4 / 3-5 Jan** + all January | 0 | 2026-12-17 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-21 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P0 / -10% to -23%; EW19 NYE P0-P15; EW13 January P12-P33 (floor 150)** | -10% or better | 2026-12-21 |
| Missed compression | **4 n / £27.4** (16 Dec 3 / £48.1; the fall is window roll); venue-event only **2 / £14.4** | under 5 nights | 2026-12-21 |
| Forecast hits (market) | 31 Dec 1 of 2; 15 Jan 0 of 7 | - | - |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-21; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74; comp medians 4.50-4.83; P20 5.0 (4); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Process notes:** (a) **market sent four read-only `get_neighbourhood_data` calls (3562176, 3593000, 3588993, 3064196) in one message**, breaking the one-at-a-time rule (no write; all returned normally); every other call by every agent was one per message. (b) **P12 handback day: 14 used everywhere** (pricelabs said 15). (c) **IP count:** two different IP addresses on one login for the 16 Dec batch; no address is printed. **Recommend:** market keeps PriceLabs calls one per message.
2. **P12 cancellation:** whether Booking.com kept a fee, the rate plan, who cancelled and why: NOT CHECKED (Smoobu shows no fee element; extranet behind WAF). Whether the 05:38:10Z refresh was the cancellation import (CET vs GMT Smoobu stamp): inference. Whether P12 20-27 Dec is open on Booking.com and the public Vrbo calendar: NOT CHECKED. Source: Booking.com extranet > Mile End > Reservations; Vrbo host dashboard (rows 1, 26).
3. **P20 8-16 Jan and P13 15-22 Dec:** the Airbnb booking breakdowns and the **current Smoobu Airbnb rules** (the API exposes no channel pricing rules): NOT CHECKED. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb (rows 4, 25, 36).
4. **Refresh:** why EW19 (21:46:08Z) and P12 (05:38:10Z) refreshed without a push; what triggered the 16 Dec 07:20Z (P05) and 07:57Z (P06, EW19) refreshes and the four unlogged P03 Channex pushes; why P05's recommended base became "Unavailable": NOT CHECKED / UNKNOWN. Source: PriceLabs support (row 8).
5. **EW19 in Smoobu:** rates and min stay on 18-21 Dec and 3-14 Jan (Smoobu £170 tonight vs PriceLabs £209): NOT CHECKED (no Smoobu column; GET `/api/rates` for 3593001). Source: Smoobu (row 8).
6. **Login:** who was behind each of the two IP addresses on Reyhan's login: NOT CHECKED. Source: you / PriceLabs account users (row 5).
7. **P12:** owner agreement on the handback date: NOT CHECKED. Source: you (row 1).
8. **Engine:** factors not read for SEG 1 Jan (forecast assumes +10%), EW19 31 Dec / 1 Jan, P20, P11, P13 January (beyond 3064856 15 Jan). Why P04's OBA stepped to -20% with its own next-30 occupancy unchanged at 50%: UNKNOWN. DSO lists for P04, P20, P11, P13 and P06 and the profiles of P11, P12, P20, P04, EW13, EW19, SEG and P14 were not re-read today. Customization changes are not in `get_user_logs`.
9. **`booked_price` rolls** (99 of 106 booked nights moved overnight): `rate_leak_next_30` is "paid vs a moving reference"; the pack omits 3090701 and misses the P12 sync issue. PriceLabs = Smoobu not verifiable for 3090701, SEG, EW13 and EW19 (add them to `id_map`, a-tidy). The meaning of `user_price` vs `price`: NOT CHECKED.
10. **Booking.com live and markup:** NOT CHECKED (AWS WAF 07:06:32Z; not bypassed). **Vrbo** (proxy 403), Agoda (not tried) and Direct (no URL) NOT CHECKED; Vrbo +8% and Direct -10% unconfirmed. The P11 darts paid-basis position uses the carried 0.763 ratio (estimate).
11. **1455:** own calendar and reservations NOT VERIFIED (row 2); why same-day check-in cards rose (+£36 / +£55) and why stays with the night about 28 days out fall £25 (sixth day): NOT VERIFIED.
12. **Comps:** SEG kept n 0 on every NYE stay (wider n 1-4); P20 26 Dec like-for-like n 0 (13th day) and 18 Dec n 0; P12 18-22 Dec band n 4-5, stored n 0; P04 20-24 Dec stored n 0, band-op n 1-4; **P13 January median sensitive to two comps** (one cut 17-26% and held, one Superhost +4-6%; why: NOT CHECKED). P04 1577633201778145138 +£46-62 on every January stay (why: NOT CHECKED). P01 1684834789445533643 not returned for 7 days (retirement candidate). "Probably booked" readings are inference. P05 Valentine's not re-priced (file ends 15 Feb).
13. **Scott Ellis block:** who set the 23 Nov-17 Dec block and why: NOT CHECKED (the block has now lapsed). The +£15 per stay fee: NOT CHECKED.
14. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace UNKNOWN except P12 (continuing), P11 and P13 (STLY incomplete) and P02.
15. **Events:** domain-restricted search summaries only. Open conflicts: Greg Davies 16 vs 17 Dec (not re-searched), Arsenal v Newcastle KO, Art Fair public opening 19 vs 20 Jan, **Event Production Show 3-4 vs 3-5 Mar (new)**. No 17 Dec `market.csv` at pull time (copied forward and appended). Files end 15 Feb (180-night floor / ceiling shares NOT CHECKED). P15-P19 need the second-account keys (t-unmapped).

```json
{
 "scoreboard": {
  "note": "17 Dec 2026. Last 30 nights = 17 Nov-16 Dec, 14 Smoobu units (kpi_pack portfolio_last30, exact; occupancy: 170 - 7 + 3 = 166; £35,291.97 - £1,032.26 + £713.52 = £34,973.23, pack £34,973.24, 1p rounding). Last 365 from kpi_pack portfolio_last365 (2,315 - 3 + 2 = 2,314). Forward and pickup from occupancy.md (live Smoobu 07:05Z), handback-aware per policy, continuing-P12 view alongside; kpi_pack forward_occ_30 covers 18 Dec-15 Jan and excludes tonight, so occupancy.md is used for the forward rows. No new stay overnight; one cancellation (P12 Booking.com 20-28 Dec, continuing view only). Scott Ellis and Eagle Wharf 13 / 19 (unmapped) not counted. Airbnb hidden-layer cost and Booking.com totals from channel.md (Booking.com live NOT CHECKED, WAF). Refresh from pricelabs C1. Missed compression from market §5. RGI unknown: no comp occupancy.",
  "items": [
   {
    "label": "Occupancy last 30",
    "value": "39.5% (16 Dec 40.5%)"
   },
   {
    "label": "ADR last 30",
    "value": "£210.68 (16 Dec £207.60)"
   },
   {
    "label": "RevPAR last 30",
    "value": "£83.27 (16 Dec £84.03)"
   },
   {
    "label": "Revenue last 30",
    "value": "£34,973.24 (16 Dec £35,291.97; window roll: 16 Nov out 7 n / £1,032.26, 16 Dec in 3 n / £713.52)"
   },
   {
    "label": "Nights last 30",
    "value": "166 (16 Dec 170)"
   },
   {
    "label": "Last 365",
    "value": "2,314 n / £433,554.94 (16 Dec 2,315 / £433,314.75; 16 Dec 2025 out 3 n / £363.93, 16 Dec 2026 in 2 n / £604.13)"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "100/198 = 50.5% (£27,023.90); change = window roll only"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "121/378 = 32.0% (£31,872.19)"
   },
   {
    "label": "Booked next 30 / 60 (continuing P12)",
    "value": "109/228 = 47.8% (£28,876.97) / 130/438 = 29.7% (£33,725.26); change = roll plus the P12 cancellation (-8 n / -£1,498.33)"
   },
   {
    "label": "7-day pickup net",
    "value": "+15 n / +£1,912.90 in both views (gross 3 / 23 n / £3,411.23; cancelled 1 / 8 n / £1,498.33)"
   },
   {
    "label": "Airbnb hidden-layer cost",
    "value": "£5,137.10 confirmed / £6,552.76 incl. estimates (strict £5,003.56 / £6,552.76), carried, day 49 (no new Airbnb booking)"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "35 / 18 / 17 continuing (the P12 stay moved confirmed -> cancelled); 33 / 17 / 16 handback-aware"
   },
   {
    "label": "Booking.com markup x1.15 evidenced",
    "value": "NOT CHECKED (WAF); 0 of 5"
   },
   {
    "label": "Missed compression",
    "value": "4 n / £27.4 (16 Dec 3 / £48.1; the fall is window roll); venue-event only 2 / £14.4"
   },
   {
    "label": "PriceLabs refresh (t-pl-push-1811)",
    "value": "Day 30: strict FAIL 7/18, ninth night (all passes blocked or pinned); by age 17/18; push-to-push 15/18; refresh clause 8/18"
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
   "title": "Unchanged 17 Dec: Advice carried: before Agoda goes live with the 33% new-listing discount set a Smoobu Agoda markup of about +72% or at least +50%; agoda.com NOT CHECKED; not quantified",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 49, not fixed; no new Airbnb booking, ledger carried: £5,137.10 confirmed / £6,552.76 incl. estimates (strict rule £5,003.56 / £6,552.76); cut-off lead 57 yes / 58 no (P12 12 Feb 0.900, 13 Feb 1.000 with visible Early booking 5.0%); read the P20 8-16 Jan and P13 15-22 Dec Airbnb price breakdowns and the Smoobu Airbnb rules; then remove the hidden 0.9 and the 15% last-minute rule per apartment (3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592, 3593000, 3593001); keep visible discounts; change nothing until read",
   "gbp": 5137.1
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 17 Dec: free Airbnb fixes (lift P13/P04/P12; view/balcony; P20 parking in first photo); no Free cancellation pill on ours",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P11 P12 P13 P04 P06",
   "priority": "high",
   "title": "Since 24 Oct 35 / 18 / 17 continuing (cancelled 47.5% of £; the post-handback P12 20-28 Dec stay moved confirmed -> cancelled 17 Dec 04:37:58Z, fee NOT CHECKED), 33 / 17 / 16 handback-aware; no in-management Booking.com booking since 8 Dec; send rate plans and reasons for the cancellations",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 17 Dec: Deadline passed (20 Nov); no decision recorded: £1,000 hold / waiver / ID check; record in policy",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 17 Dec (P11 January): Reyhan deepened 3-7 Jan -3% and 10-14 Jan -2% to -5% (16 Dec 21:41:42-45Z; 3-14 Jan £1,505 -> £1,466); comp-central every January stay P14-P43, recommend +5%: DSO 3-7 Jan -5% -> 0% (£735 -> about £774), 8-9 Jan -5% -> 0% (£322 -> about £339), 10-14 Jan -5% -> 0% (£731 -> about £770), 15-31 Jan -5% -> 0% (£2,910 -> about £3,063); gated by t-p11-block2029-2311; Booking.com discounts kept; (£95 x 0.763 x 0.400) + (£153 x 0.763 x 0.200) = £52 upper bound",
   "gbp": 52
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 16: min price 150 -> 165 on both (Reyhan's 16 Dec cut not supported, a-reyhan-1612); end the 20% offer (EW19 30 Dec-3 Jan £820.08 vs £1,139, -£318.92); EW19 31 Dec 349 hold (+6% supported; yesterday's NYE DSO raise dropped); EW19 3-31 Jan -4% -> 0% (PriceLabs £4,978 -> about £5,185, not pushed); EW13 3-31 Jan DSOs -> 0% (about +£140, estimate carried); EW13 20-23 Dec min 2 recognised, -2% -> 0% (£751 -> £767); EW13 24-26 Dec +5% confirm or revert; OBA Market Driven; Sync Now on EW19 (Smoobu still min 3 on 18-20 Dec); remove hidden 0.9; titles; map; next 30 26.7% each; £91 upper bound",
   "gbp": 91
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 17 Dec: P04 £120, P06 £80, P20 +£40 at 6 search guests (re-seen 17 Dec), P05 £20/night above 6, Eagle Wharf £15 per extra guest; confirm and record",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 17 Dec: 20-23 Dec Reyhan -2% -> -5% min 2 (164/166/165/167 = £662): DSO -5% -> +5% (about +10%; comp-east band-op +8% to +27%, market P47-P50; £662 -> about £731), min 2 -> 3 confirm or revert (policy); January engine OBA -15% -> -20% (4-15 Jan £1,617 -> £1,517; at or below market P25 on 4-14 Jan, 27-37% under the stored median): DSO 4-7 and 10-14 Jan -6% -> 0%, 8-9 and 15-17 Jan -5% -> 0% (4-17 Jan £1,799 -> about £1,907); 18-31 Jan hold; £69 x 0.467 + £93 x 0.467 + £15 x 0.233 = £79 upper bound",
   "gbp": 79
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 17 Dec: Booking.com Monthly-plan 28-night minimum not enforced on the 14-18 Nov stay; the P12 20-28 Dec stay that fitted the Monthly plan on 8 nights (estimate) was cancelled 17 Dec; checked under t-bcom-minstay-1811 (NOT CHECKED, WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 17 Dec: Visible 12% early booking: not in policy: yours, or 0%?; far-out cards still 0.880",
   "gbp": 221.88
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 9, unconfirmed: Smoobu block still from 4 Jan 2027; confirm the reopening of 17 Dec-3 Jan (policy intentional_blocks P06) or revert; 16 Dec £251 min 1 lapsed unsold; Booking.com 17-24 Dec arrives today; 24-26 Dec £1,152 (min 3/2/2) now offered on Airbnb 24-27 Dec at £881.27; next 30 15/18 = 83.3%; Reyhan's 24-26 Dec premium cuts rest on this; Visibility Booster on P06 NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 17 Dec: No change proposed (your direction); only ask: extranet breakdown of 4-8 Dec, 25-27 Nov and 9-14 Dec (still £502.80 for 5 n)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 14, ESCALATED: the post-handback Booking.com 20-28 Dec stay (£1,498.33) was cancelled 17 Dec 04:37:58Z (no fee line in Smoobu; fee kept NOT CHECKED); P12 is fully on sale again: Airbnb 26 of 31 rechecks bookable incl. tonight 17-19 Dec £439.45 and 20-27 Dec £1,524.62; Smoobu 17-27 Dec £3,118 and 6-15 Jan open; Smoobu +5.1-5.5% over PriceLabs on 11 nights (£3,084 vs £2,929, +£155; occupancy 0% -> -5% at 05:38:10Z not pushed); market 18-27 Dec PriceLabs £2,724 = 1.22x P50; Reyhan edited P12 again 16 Dec 21:41:16Z (16-19 Dec -5% min 2); Vrbo copy stale (57/28%); continuing 9/30 = 30.0%, pace -57.7%; decide (A) close everywhere from 17 Dec except booked 28 Dec-5 Jan, or (B) update policy.handbacks.P12, push, then a-p12-hold",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (comp-east 17 Dec): push first; 18-22 Dec hold; 23-27 Dec about -10% = remove Reyhan's 15 Dec premiums (21-23 Dec +5%, 24-25 Dec +10%, 26-27 Dec +5%; £1,436 -> about £1,292); 6-16 Jan hold; 17-21 Jan about -5% to -10%; Reyhan's 16-19 Dec -5% revert; market P67-P77 on 18-27 Dec; not quantified",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Seventh day (comp-west): keep base 270 on both twins and record it; 250 not supported (3064856 would sit P22-P25 in January with comps steady; optimal_price 15 Jan £205 vs £168 charged)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 17 Dec: P11 darts 16 Dec lapsed (£190); 17-18 Dec 200 / 236 = £436 unsold (min 2); Reyhan -2% -> -5% (16 Dec 21:41:32Z) = fourth change from policy darts_override_24oct +5%; comp-central list 17-19 Dec P67 / +8% kept, P82 / +38% wider, recommend hold; market -£31 / -£30 vs P50 (room): hold today's price and record the +5% as superseded, or revert; 23-25 Dec -1% (was +2%) P75: confirm (hold); carried: P20 base 350 -> 330 and min 220 -> 200 vs policy; P13 base 250 (Reyhan 24 Oct) not in policy",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Updated 17 Dec: 5.0 from 4 reviews (comp median 4.805 / 18.5); 8-16 Jan sold P12 / -39.3% (comp-west), 31 Jan-7 Feb P0 / -36.7%; target 5 reviews by 31 Jan; parking first photo; capacity 6 (t-p20-guests-1911)",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 17 Dec (comp-west): Reyhan re-added 5-7 Jan -5% min 2 (16 Dec 21:43:13Z); 3-6 / 4-7 / 5-8 / 3-7 / 3-8 Jan P9-P27, -18% to -25%, 4-11% under the x0.85 line; DSO 3-4 Jan -6% -> 0% (£463 -> about £492), 5-7 Jan -5% -> 0% (£694 -> about £730), 16-27 Jan -5% -> 0% (£2,601 -> about £2,739); 18 Dec unbookable 1-night gap (£311, min 2, 19 Dec booked): min stay 1, price hold; 26 Dec +100% confirm, hold £518; £65 x 0.765 x 0.733 + £138 x 0.900 x 0.483 = £96 upper bound",
   "gbp": 96
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 17 Dec: still live: P05 21 / 29 Dec +300% min 1 (£1,994 / £2,593), P20 26 Dec +100% min 1 (£518); changed on 16 Dec (now in a-reyhan-1612): EW13 25 Dec +10% -> 24-26 Dec +5%, EW19 3-31 Jan -2% -> -4%, P11 25 Dec +2% -> -1%; P12 25 Dec +10% live again (reopened)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Updated 17 Dec: EW13 16 Dec fixed £400 min 1 lapsed unsold (no EW13 record created); P04 22-23 Dec now -5% min 2 (a-reyhan-1612); remaining: P05 base 580 recognise and record",
   "gbp": null
  },
  {
   "id": "a-reyhan-1412",
   "status": "open",
   "prop": "P04 P05 P11 P12 P13 P20 P06 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 17 Dec, still live: P20 3-4 Jan -6% (to 0%, a-p20-dec-0212); P04 4-7 / 10-14 Jan -6% (a-p04-dec-0912); EW13 3-7 / 10-14 Jan -4% min 3 (a-eaglewharf-0212); P05 4-7 Jan -5% (P33 / -4%: revert to 0%, £1,664 -> about £1,752, +£88 x 0.765 x 0.667 = £45) and 12-31 Jan -5% (recognised); SEG 29-30 Dec +5% min 4, 31 Dec +25% min 3 (NYE still P0: +10% supported, t-scott-ellis-2011); EW13 17-19 Dec -2% min 3 (20-23 Dec now min 2)",
   "gbp": 45
  },
  {
   "id": "a-reyhan-1512",
   "status": "open",
   "prop": "P20 P13 P11 P04 EW19 P06 P12",
   "priority": "high",
   "title": "Updated 17 Dec: most of the removals recognised on 16 Dec were undone by Reyhan's 16 Dec batch (a-reyhan-1612): P12 16-19 Dec, P20 16-17 Dec and 5-7 Jan, P11 darts and January, P13 January now -5%, P04 20-23 Dec -5%; still live from 15 Dec: P20 28-30 Jan removal (recognised), P12 21-27 Dec premiums and 10-14 / 17-21 Jan min 2 (live again since the cancellation; with the handback), P06 24 Dec +5%, 25-26 Dec +10% min 2 (confirm or revert with a-p06-reopen-0912), P04 20-23 Dec min 2 (confirm or revert)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "NEW: Reyhan's 16 Dec batch, 21:41:16-21:46:04Z, 27 log entries / 18 saves, two different IP addresses on one login; re-added and deepened the PriceLabs discounts the 15 Dec batch removed, against Corentin's direction: confirm or revert: P11 16-18 Dec -5% (fourth change vs darts_override_24oct +5%), 23-25 Dec -1%, 3-7 / 10-14 Jan -5% (P14-P43, +5% supported); P13 3-7 / 10-14 Jan -5% (P56 -> P22-P38; +3% supported; twins now identical on 3-15 Jan, policy twin_listings); P20 5-7 Jan -5% (+5.3% supported); P04 20-23 Dec -5% min 2 (+10% supported; min 2 breaks policy); EW19 3-31 Jan -4%; SEG 17-18 Dec -2% min 3 and 1-2 Jan -2% min 2 (NYE P0); EW13 24-26 Dec +5% (was +10% on 25 Dec); EW13 / EW19 min price 165 -> 150 (not supported); P12 16-19 Dec -5% (with the handback); recognise EW13 20-23 Dec min 2 (supported); EW19 refreshed 21:46:08Z, not pushed; measured on open nights P11 -£39, 3064856 -£59, 3090701 -£69, P20 -£35, P04 -£27, SEG -£41, EW13 -£63, EW19 -£143; ask who else uses the login",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Unchanged 17 Dec: confirm or revert SEG 4 Jan-12 Feb -4%, EW13 January (now -4% / -2%), P12 21-25 Dec (handback; open again); February -2% on P04 / P05 / P20; P14 565/565, P20 min 180, P05 21 / 29 Dec +300% min 1 (£1,994 / £2,593; gap-blockers, P100)",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Hygiene: add Scott Ellis, EW13, EW19 (and a ref for 3090701) to id_map; booked_price rolled on 99 of 106 booked nights; kpi_pack sync_issues empty although P12 differs on 11 nights (and P12 bounds null); user_price vs price meaning NOT CHECKED (P11 17 Dec 170 / 200); Smoobu pagination fault day 21",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 17 Dec: Titles for Barking and Camden; P05 Airbnb title change date NOT CHECKED; Eagle Wharf 13 / 19 own titles (a-eaglewharf-0212)",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 17 Dec: identified extra 15% £318.33 (P20 27 Dec-3 Jan); open the reservation breakdowns; Flexible-test comparison overdue; inside a-airbnb-rules",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Updated 17 Dec: P12 Booking.com 20-28 Dec cancelled 17 Dec (rate plan now academic; fee kept NOT CHECKED); carried: P11 9-14 Dec, P06 17-24 Dec, P12 7-15 Dec, 28 Dec-6 Jan, P11 4-8 Dec, P13 22-27 Dec, P11 25-27 Nov",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (WAF 07:06:32Z); screenshot Standard = ceil(Smoobu x 1.15): P06 24 Dec £413, P06 25 Dec £446, Scott Ellis 30 Dec £747, 31 Dec £889, P20 26 Dec £596, P11 23 Dec £273; and the P11 9-14 Dec reservation price; about £136.02 room (estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 P12 (check all)",
   "priority": "high",
   "title": "Updated 17 Dec: not verified (WAF 07:06:32Z); the P12 Booking.com 20-28 Dec stay that best fitted the Monthly plan on 8 nights (estimate) was cancelled 17 Dec; confirm NR 3, Weekly 7, Monthly 28, NR Weekly 7 minimums are enforced on every flat",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Updated 17 Dec: P12 Booking.com 20-28 Dec (commission £247.25 = 15.0% of £1,648.33) cancelled; whether commission is charged on the cancellation NOT CHECKED; P20 Airbnb 8-16 Jan £199.93 = 15.5% of room + cleaning; carried P11 9-14 Dec 18.0%; accept or challenge",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "17 Dec: no comp retired or added in any batch; P13 comp 1568189670839493789 kept its 17-26% cut and 1411449348357673454 rose 4-6% (P13 January median fragile); P04 1577633201778145138 +£46-62 on every January stay; P01 1684834789445533643 not returned 7 days (retirement candidate); SEG kept n 0 on every NYE stay; P20 26 Dec like-for-like n 0 (13th day); PriceLabs Competitor Listings not enabled, so RGI cannot be measured",
   "gbp": null
  },
  {
   "id": "t-p01-1820block",
   "status": "open",
   "prop": "P01",
   "priority": "high",
   "title": "18-20 Dec still blocked (202 / 211 / 187 = £600); comp-east stored 18-20 Dec £317 (n 1), band £293 (n 4), market P33; confirm intent or reopen at today's price min 3; numbers only otherwise (handback 20 Dec); £600 x 0.765 = £459 upper bound",
   "gbp": 459
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 17 Dec: Notting Hill Vrbo copy (last push 24 Feb 2026) recommended 'Unavailable', cause UNKNOWN; keep or remove the copy (P02 blocked on purpose)",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 48, not fixed: 1455 still sells booked P04 nights incl. tonight: 17-19 Dec £475, 17-20 Dec £663 (check-in tonight possible over the 16-20 Dec stay in residence), 18-20 Dec £451, 2-4 Jan £452 and 3-5 Jan £420 (over the booked 27 Dec-4 Jan stay); every January stay open; close nights 17-19 Dec and 24 Dec-3 Jan now (at least 17-19 Dec and 2-3 Jan), then unlist/block and map to 3562176",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 17 Dec: Barking 1657 Weekly 18% -> 15% (-£27.81 beyond policy, carried); Last-minute 15% on 1657: keep and record or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p04-xmas-1711",
   "status": "open",
   "prop": "P04 P13",
   "priority": "high",
   "title": "Updated 17 Dec: 16-20 Dec in residence; 24-27 Dec sold; 20-23 Dec open £662 at -5% min 2 (Reyhan 16 Dec; +10% and min 3 proposed in a-p04-dec-0912); valid only if 1455 holds no booking on 17-20 Dec (t-p04-doublebook)",
   "gbp": 240.41
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 17 Dec: St John's Wood 6-9 Nov paid 0.639x PL: send the price breakdown (same request as t-p05-0611feb-0412)",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 17 Dec: Check only: open the Airbnb guest breakdowns of P05 12-21 Jan (-£589.17 beyond the card), 6-11 Feb, 1 Feb night, P20 31 Jan-7 Feb (-£172.14) and 8-16 Jan (off-card 0.948, -£61.98 estimate), P06 27 Dec-4 Jan (-£368.36) and EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517; change nothing",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 17 Dec: Long stay 10% from 5 nights live (11-16 Feb card -£220.80); keep and record, or 0%",
   "gbp": 220.8
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "26th day: stage 1 carried: DSO 13-16 Feb -2% -> +10% (today 13-14 Feb 480 / 449, 15 Feb 445; 16 Feb outside the file); no comp refresh since 15 Dec (P25 / -9% kept, supported card about £553, estimate); re-price comps when 16 Feb enters the file; £223 x 1.000 x 0.88 x 0.600 = £118 (estimate, upper bound)",
   "gbp": 118
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 17 Dec: P06 4.36 (14) vs kept median 4.67; q -0.124; review text NOT READ; answer it; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 17 Dec: confirm Camden is not handed back and record it; gates the January DSO removal (a-discount-cut)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 17 Dec: payout on cancelled 9-14 Dec and Standard terms NOT CHECKED; your call on stricter terms inside 14 days; no Booking.com discount touched",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 17 Dec: Booking.com 9-14 Dec stay: base £502.80 for 5 n; open the reservation for the 12-13 Dec price and any modification charge (extranet, WAF); about £345-£521 at stake (estimate, carried)",
   "gbp": 345
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 17 Dec: Airbnb 28 Nov-1 Dec reduced after check-out (room £517.90 -> £210.07); possible clawback £260.30 (NOT VERIFIED); check Airbnb Earnings > Transaction history",
   "gbp": 260.3
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 17 Dec: Shepherd's Bush 12-16 Oct commission 26.3%: re-test on the room + cleaning basis",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 17 Dec: Long stay 10% on 5+ nights live on both twins: keep and record, or 0%; with a-airbnb-rules confirm whether the Smoobu '-10% within 14 days' rule (on record 21 Oct) is still set",
   "gbp": 87.12
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Airbnb 3064856 Monthly 25%: 3-31 Jan -£1,205.25 = 25.0% of £4,821, -£241.05 vs policy 20% per 28-night stay (none on the books); 3090701 at 20%; set Monthly 20% on 1571600691689064213",
   "gbp": 241.05
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 17 Dec: 3064856 4.21 (14) (q -0.15 cap); 3090701 4.42 (12); comp median 4.75; review text NOT READ; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 17 Dec: delivery date (or cancelled) not given; update policy listing_facts.P20.block_20_21_nov",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 29: Airbnb capacity 6 (26-27 Dec at 6 search guests £586.27 incl. £40 extra guest; personCapacity 6) vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 17 Dec: policy min stay ended 30 Nov; Reyhan set min 2 on 16-17 Dec and 5-7 Jan (16 Dec) and 28-30 Jan (15 Dec); 18 Dec min 2 with 19 Dec booked = an unbookable 1-night gap (min 1 proposed in a-p20-dec-0212); min 3 on 3-4 and 16-27 Jan; 26 Dec min 1; Feb min 4; Corentin to state the rule and record it",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12 P04",
   "priority": "high",
   "title": "Updated 17 Dec: Booking Recency still ON on both P13 twins (returns about 28 Dec); OBA bands stepped down on the 16 Dec save-triggered refreshes: P04 -15% -> -20% (4-15 Jan -£100), EW13 10 Jan -20%, 3064856 15 Jan -20%, P12 0% -> -5% after the cancellation; Market Driven on 3064856, 3593000, 3593001, 3547481, 3562176, 3064196, 3288517, 3166592; recency off portfolio-wide; keep base 270; not quantified",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Day 30: strict rule FAIL ninth night, 7/18 (all blocked or pinned); by age 17/18, push-to-push 15/18, refresh clause 8/18; EW19 refreshed 16 Dec 21:46:08Z and P12 17 Dec 05:38:10Z without a push (P12 Smoobu +£155 over PriceLabs); P05 / P06 / EW19 last pushed at unlogged 16 Dec 07:20Z / 07:57Z refreshes; P03 fourth unlogged Channex push (03:41:43Z); P02 Vrbo 'Unavailable'; decide the rule (redefinition with 'refreshed since 00:00Z'), raise with PriceLabs support; Sync Now on P12 / EW19 after the decisions; batch DSO edits before 00:00Z",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Offer day 26: 29 Dec-3 Jan sells at £2,366.64 vs Smoobu £3,287 (-£920.36); 29 Dec-2 Jan -£756.84; 30 Dec-3 Jan -£728.00; 31 Dec-3 Jan -£546.28; engine cut 31 Dec 865 -> 773 (OBA +10% -> -7%); Reyhan 1-2 Jan -2% min 2; NYE cards still P0 / -10% to -23% wider (comp-central); end the 20% offer or price in +10% on 29 Dec-2 Jan (DSO 29-30 Dec +5% -> +15.5%, 31 Dec +25% -> +37.5%, 1-2 Jan -2% -> +7.8%; £3,287 -> about £3,615; 31 Dec at least £850); 17-20 Dec hold (fix-listing 0%); confirm property, channels, capacity, cleaning, base 450; map; 0.18 x £3,287 x 0.700 = £414 upper bound",
   "gbp": 414
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 17 Dec, NOT CHECKED (WAF): Scott Ellis Booking.com 3-24 Jan, 21 n, £189.46/n all-in, P0 / -37% kept, P18 / -46% wider (survivor bias); which promotions stacked, intended on long stays? No Booking.com discount proposed for change",
   "gbp": null
  },
  {
   "id": "t-seg-blocks-2411",
   "status": "done",
   "prop": "Scott Ellis Gardens 3588993 (unmapped)",
   "priority": "high",
   "title": "Done (lapsed) 17 Dec: the Scott Ellis block ran to the 17 Dec departure and has ended; SEG is open tonight (£362, min 3); who set it and why: NOT CHECKED (kept in data gaps)",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 5: every Scott Ellis Airbnb card = 0.72 (0.9 without the offer) x Smoobu + £165 per stay (1-3 Jan £1,060.20 + £165); £150 cleaning + £15, which fee NOT CHECKED; record it or revert",
   "gbp": 15
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "",
   "priority": "medium",
   "title": "Unchanged 17 Dec: connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "No new stay; one cancellation; forward change is window roll (plus the cancellation in the continuing view)",
   "evidence": "last 30 170 - 7 + 3 = 166 (39.5%, £34,973.24); next 30 handback-aware 101 - 3 + 2 = 100/198 = 50.5% (£27,023.90); continuing 109/228 = 47.8% (£28,876.97); pickup +15 n / +£1,912.90 both views"
  },
  {
   "agent": "occupancy",
   "severity": "critical",
   "ref": "P12",
   "title": "Post-handback Booking.com 20-28 Dec stay cancelled; 17-27 Dec open again",
   "evidence": "room £1,498.33 made 15 Dec 23:29 (Smoobu), cancelled_on 17 Dec 04:37:58Z (PriceLabs); no fee line; Smoobu 17-27 Dec £3,118 open; continuing next 30 30.0%, pace -57.7%"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "Portfolio",
   "title": "t-pl-push-1811 day 30: strict rule FAIL ninth night 7/18",
   "evidence": "all 7 passes blocked or pinned; EW19 refreshed 21:46:08Z and P12 05:38:10Z without a push; P05 / P06 / EW19 last pushed at unlogged 16 Dec 07:20Z / 07:57Z refreshes; by age 17/18, push-to-push 15/18, refresh clause 8/18"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "Smoobu 5% above PriceLabs on 11 nights after the cancellation re-price",
   "evidence": "18-27 Dec and 15 Feb PriceLabs £2,929 vs Smoobu £3,084 (+£155); 21 Dec reason: occupancy -5% (Smoobu £281 = occupancy 0%); last push 21:41:35Z"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Reyhan's 16 Dec batch re-added and deepened PriceLabs discounts; EW floors 165 -> 150",
   "evidence": "27 entries / 18 saves 21:41:16-21:46:04Z, two different IP addresses on one login; open-night effect P11 -£39, 3064856 -£59, 3090701 -£69, P20 -£35, P04 -£27, SEG -£41, EW13 -£63, EW19 -£143"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P13",
   "title": "Twins identical on 3-15 Jan after the shared -5% DSO",
   "evidence": "165 / 164 / 164 / 163 / 166 / 155 / 158 / 162 / 163 / 163 on both; policy listing_facts.P13.twin_listings"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 on sale on Airbnb incl. tonight and the reopened 20-27 Dec",
   "evidence": "17-19 Dec £439.45 (0.850), 20-23 Dec £621.93, 20-27 Dec £1,524.62 (0.765); Booking.com NOT CHECKED (WAF 07:06:32Z); Vrbo copy stale (20 Dec-5 Jan 'Unavailable')"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG",
   "title": "20% Special offer day 26 on NYE, on top of the engine's 31 Dec cut",
   "evidence": "29 Dec-3 Jan £2,366.64 vs £3,287 (-£920.36); 31 Dec-3 Jan -£546.28 (card -6.4% vs 16 Dec)"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 still sells booked P04 nights (day 48)",
   "evidence": "17-20 Dec £662.15, 18-20 Dec £450.24, 2-5 Jan £599.41, 2-4 Jan £451.77 incl. cleaning; P04 16-20 Dec in residence"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Booking.com since 24 Oct 35 / 18 / 17 continuing",
   "evidence": "cancelled 47.5% of £ (was 42.2%); handback-aware 33 / 17 / 16 unchanged; no in-management booking since 8 Dec; markup 0 of 5 (WAF)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "3064856 Monthly 25% vs policy 20%",
   "evidence": "3-31 Jan -£1,205.25 = 25.0% of £4,821; -£241.05 vs 20%"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P04",
   "title": "P04 4-15 Jan under P25 on 7 of 12 after the OBA step",
   "evidence": "£1,517 vs mixed P50 £1,855 (-£338); reason 8 Jan OBA -20% (was -15%); Barking pull -0.9; no user edit on January"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Missed compression 4 n / £27.4 (window roll)",
   "evidence": "venue-event only 2 / £14.4; P11 17 Dec left the window (tonight £42.2); forecast hits 31 Dec 1/2, 15 Jan 0/7"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P12",
   "title": "P12 18-27 Dec priced 1.22x P50 in the weakest submarket",
   "evidence": "PriceLabs £2,724 vs P50 £2,225 (Smoobu £2,868 = 1.29x); Mile End Christmas-NYE -18.0 vs STLY; cancelled stay paid 0.84x P50"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P12",
   "title": "Airbnb bookable 26 of 31 rechecks; continuing evidence",
   "evidence": "18-22 Dec hold; 23-27 Dec about -10% (Reyhan's +5/+10% not supported); 6-16 Jan hold; 17-21 Jan -5% to -10%; market P67-P77"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "20-23 Dec +10% and 4-17 Jan +10% supported; Reyhan's -5% and min 2 not",
   "evidence": "band-op 21-24 Dec +8% to +27% (n 3); 4-14 Jan at or below market P25, 27-37% under the stored median, 15-28% under band-op"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "NYE still P0 on every stay; +10% supported (31 Dec at least £850)",
   "evidence": "29 Dec-2 Jan £528.00/n P0 / -22% wider (n 2); 31 Dec-3 Jan £523.33 P0 / -18% (n 4); recommend(0.70, 0.40, P0) +10%; 1-2 Jan -2% not supported"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "Floor 165 -> 150 not supported; EW13 min 2 supported; EW19 31 Dec +6% supported",
   "evidence": "10-13 Jan P17 / -17% -> P12 / -25% kept; recommend(0.27, 0.42) fix-listing 0%; EW19 cards unchanged (not pushed)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "Darts hold; January +5%; Reyhan's -5% not supported",
   "evidence": "17-19 Dec list P67 / +8% kept, P82 / +38% wider (hold); January P14-P43, recommend +5%"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P05",
   "title": "4-7 Jan -5% still not supported",
   "evidence": "P33 / -4% kept; without it about £400.53 = P67 / +0.4% (estimate); base 580 rec now 'Unavailable'"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "January P56 -> P22-P38 after Reyhan's -5%; +3% supported",
   "evidence": "3-6 Jan £176.00 P33 / -5.0% vs £185.33 (n 9); comps held, one +4-6%; twins identical on Airbnb 3-14 Jan; base 270 kept"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "3-8 Jan P9-P27; +6.4% on 3-4 Jan and +5.3% on 5-7 Jan supported; 18 Dec unbookable",
   "evidence": "3-6 Jan £228.67 P10 / -20.0%; 5-7 Jan P43 / -3.8% (was -0.4%); 16-27 Jan +5%; 18 Dec min 2 with 19 Dec booked; capacity 6 day 29"
  }
 ],
 "top5": [
  "P12 (day 14): the post-handback Booking.com sale (20-28 Dec, £1,498.33) was cancelled 17 Dec 04:37:58Z and P12 is fully on sale again (Airbnb 17-27 Dec incl. tonight £439.45; Smoobu 5% over PriceLabs, +£155 unpushed): close it everywhere or update policy.handbacks.P12 today. Close 1455 on 17-19 Dec and 24 Dec-3 Jan now (day 48). Confirm or revert the P06 reopening (day 9).",
  "Reyhan's 16 Dec batch (a-reyhan-1612: 27 entries / 18 saves, two different IP addresses on one login) re-added and deepened the PriceLabs discounts the 15 Dec batch removed, against your direction (P11, P13 twins now identical, P20 5-7 Jan, P04 20-23 Dec min 2, EW19 January, SEG 1-2 Jan) and cut the EW floors 165 -> 150: confirm or revert; only EW13 20-23 Dec min 2 follows the evidence. Ask who else uses the login.",
  "Undo the discounts the comps reject: P04 20-23 Dec +10% and 4-17 Jan to 0% (at or below market P25); P20 3-7 and 16-27 Jan to 0% (P9-P27); P11 January to 0% (P14-P43); P13 back to -2% / -1% (P22-P38); P05 4-7 Jan to 0% (P33); EW floors back to 165, January to 0%; OBA Market Driven.",
  "New Year: end the 20% offers - Scott Ellis 29 Dec-3 Jan -£920.36 (still P0 after the engine cut 865 -> 773; about £414) and EW19 NYE -£318.92; or +10% on SEG 29 Dec-2 Jan (31 Dec at least £850) and revert Reyhan's 1-2 Jan -2%.",
  "Fix the refresh (day 30, strict FAIL 7/18, ninth night): EW19 and P12 refreshed without a push; push both once rows 1 and 13 are decided. Hidden Airbnb layers £5,137.10 / £6,552.76 (day 49): read the P20 8-16 Jan breakdown."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Blocked to 20 Dec; 18-20 Dec 202 / 211 / 187 (£600); 16 Nov night left the last 30; pushed 05:25:37Z; numbers only"
  },
  {
   "ref": "P02",
   "change": "Intentional block; 1 Jan 204 -> 187, 16 Jan 159 -> 146; a 13-16 Dec 2025 Airbnb stay aged out (profile only); pushed 00:10:57Z; Vrbo copy still 'Unavailable'"
  },
  {
   "ref": "P03",
   "change": "Intentional block; 18 Dec-1 Jan -4% to -15% (31 Dec 532 -> 452) with no log entry; fourth unlogged Channex push 03:41:43Z"
  },
  {
   "ref": "P04",
   "change": "Reyhan 20-23 Dec -2% -> -5% min 2 (+10% supported; min 2 against policy); engine OBA -15% -> -20%: 4-15 Jan £1,617 -> £1,517, at or below market P25; 1455 day 48 sells 17-20 Dec and 2-5 Jan; next 30 46.7%"
  },
  {
   "ref": "P05",
   "change": "No booking change, no edit; unlogged 16 Dec 07:20Z refresh (29 Dec 2,427 -> 2,593); recommended base 536 -> 'Unavailable'; 4-7 Jan -5% still P33; next 30 66.7%"
  },
  {
   "ref": "P06",
   "change": "16 Dec £251 min 1 lapsed; Booking.com 17-24 Dec arrives today; 24-27 Dec now offered on Airbnb £881.27; next 30 83.3% (15/18); block still from 4 Jan (day 9)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; numbers only; market P57-P87; pushed 05:25:27Z"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 05:38:40Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; pushed 05:26:19Z; stored 16-18 Jan £200.50 (n 1)"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed 05:25:32Z"
  },
  {
   "ref": "P11",
   "change": "Reyhan darts 16-18 Dec -2% -> -5% (fourth change vs policy +5%), 23-25 Dec +2% -> -1%, January -3% / -2% -> -5% (3-14 Jan £1,505 -> £1,466); 16 Dec lapsed; 17-18 Dec £436 unsold; next 30 40.0%"
  },
  {
   "ref": "P12",
   "change": "Day 14; Booking.com 20-28 Dec cancelled 17 Dec 04:37:58Z; 17-27 Dec (£3,118) and 6-15 Jan open and on Airbnb incl. tonight; Reyhan 16-19 Dec -5%; Smoobu +£155 over PriceLabs on 11 nights; continuing next 30 56.7% -> 30.0%"
  },
  {
   "ref": "P13",
   "change": "Reyhan 3-7 / 10-14 Jan -2% -> -5% (P56 -> P22-P38; twins identical 3-15 Jan); 15 Jan -6% engine; recency ON; next 30 56.7%, Unclassifiable -> Soft"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 nights £565 (£33,900); 0 / 0 / 0% booked; P100; numbers only"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); reference comp 15-17 Jan 218 -> 195.5"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £167-£234"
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
   "change": "Reyhan re-added -5% on 16-17 Dec and 5-7 Jan (5-7 Jan £729 -> £694, P43 / -3.8%); 3-8 Jan stays P9-P27; 18 Dec unbookable 1-night gap at min 2; capacity 6 day 29; next 30 73.3%"
  },
  {
   "ref": "Scott Ellis Gardens",
   "change": "Reyhan 17-18 Dec -2% min 3 and 1-2 Jan -2% min 2; engine 31 Dec 865 -> 773, 29 Dec 654 -> 687; NYE cards still P0; block ended, open tonight £362; offer day 26 (-£920.36); +£15 fee day 5; next 30 70.0%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "Reyhan min 165 -> 150 (10 Jan 155 live), 20-23 Dec min 2 (supported), 24-26 Dec +5% (25 Dec was +10%); 16 Dec £400 lapsed unsold; 17-20 Dec stay arrives today; next 30 26.7%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "Reyhan min 165 -> 150, 16-21 Dec min 2, 3-31 Jan -2% -> -4%, all not pushed (refreshed 21:46:08Z); 31 Dec 349 +6% supported; Smoobu still min 3 on 18-20 Dec; next 30 26.7%"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253",
   "recommendation": "Hold; off the agenda",
   "reason": "blocked to the 20 Dec handback; -4.2% vs P50 £264"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 201",
   "recommendation": "Confirm 200 and record, or revert to 220. Levers: DSOs and OBA (rows 10, 14)",
   "reason": "46.7% vs 24%; January at or below market P25; recommend +10% / +10%; +14.9% vs P50 £174"
  },
  {
   "ref": "P05",
   "base": "580 / Unavailable (was 536)",
   "recommendation": "Hold 580 and record it. No further rise; ask PriceLabs why the recommendation vanished",
   "reason": "66.7% vs 43%; q +0.096; 4-12 Jan P25-P75 under the +9.6% line; +1.8% vs 4-BR P50 £570"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed; q -0.124; -14.6% vs P50 £418"
  },
  {
   "ref": "P09",
   "base": "176 / 176",
   "recommendation": "Off the agenda",
   "reason": "handed back"
  },
  {
   "ref": "P11",
   "base": "286 / 278",
   "recommendation": "Hold 286; the rec 278 cut is not supported",
   "reason": "40.0% vs 38%; January P14-P43, recommend +5%; -3.7% vs P50 £297"
  },
  {
   "ref": "P12",
   "base": "299 / 288",
   "recommendation": "Hold; handback decision first",
   "reason": "+46.6% vs 2-BR P50 £204; continuing 30.0% vs 35%; 18-27 Dec 1.22x P50"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (both)",
   "recommendation": "Keep 270 and record it (seventh day); 250 not supported",
   "reason": "56.7% vs 35%; January P22-P38 after the -5%; at 250 P22-P25; +25.6% vs P50 £215"
  },
  {
   "ref": "P14",
   "base": "565 / 523",
   "recommendation": "Numbers only",
   "reason": "0% vs 34%; 60 of 60 at £565; P100"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 328",
   "recommendation": "Conflict: confirm 350 or record 330; January lever is the DSOs (row 9)",
   "reason": "73.3% vs 32%; January 3-night stays P9-P27, 4-11% under the line; +29.9% vs P50 £254"
  },
  {
   "ref": "Scott Ellis Gardens",
   "base": "450 / 450 (was 446)",
   "recommendation": "Hold 450 (rec now equal); record it",
   "reason": "+17.5% vs 3-BR P50 £383; next 30 70.0%; NYE card P0 / -10% to -23% (0.72 layer)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs 1-BR P50 £174; floor cut to 150 not supported; 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "not pushed since 16 Dec 07:57Z; NYE card P0-P15; 0 reviews"
  }
 ]
}
```
