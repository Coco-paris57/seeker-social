## PriceLabs audit (D = 2026-12-17)

**Sources**
- Snapshot `data/snapshots/2026-12-17/`: `raw/listing_data.json`, 19 `raw/prices_*.json` (18 Dec-15 Feb), `prices.csv`, `listings.csv`. Baseline: `data/snapshots/2026-12-16/` and `reports/2026-12-16/sections/pricelabs.md`.
- Market: `data/snapshots/2026-12-16/market.csv` (latest row per ref and bedroom count, pulled 16 Dec 07:06-07:09Z). There is no 17 Dec market.csv. `kpi_pack.json` `missing.market` = "empty", and `market_percentiles` is null on every ref.
- KPI pack `reports/2026-12-17/kpi_pack.json`:
  - **`sync_issues` is empty on every ref, including P12**, which has 11 mismatched nights in `prices.csv` (P12 `bounds` is also null). The pack misses the P12 sync issue.
  - `bounds` is present for P04, P05, P06, P11, P13, P14 and P20. `gaps` is null.
- **Live PriceLabs reads on 17 Dec:** all read-only, all status 200, one call per message, 14 calls in total:
  - `get_user_logs`: listing, then group, then account (16-17 Dec)
  - `get_listing_date_overrides`: P12, EW13, EW19, P05
  - `get_listing_prices` with `reason`: P12 18 Dec; P12 21 Dec; P04 4 Jan; SEG 29-31 Dec; EW13 10 Jan
  - `get_customizations` (`toggled_on` false; booking factor, occupancy, last-minute): 3064856, 3090701, P05
- **Not called:** any write, sync, refresh or nudge tool.

### First questions answered

**(a) Who changed what since 16 Dec 06:00Z, and what caused the pushes**

- **Listing log: 27 entries, all by Reyhan (user 209350), all on 16 Dec between 21:41:16Z and 21:46:04Z.**
  - There were 18 saves: 16 DSOs and 2 minimum-price changes. The other 9 entries are copies to the Vrbo copies and to 3090701.
  - **There is no entry between 16 Dec 00:00Z and 21:41Z.**
- **Group log: 0 entries. Account log: 0 entries.** No Sync Now was logged.
- **IP addresses: the saves came from 2 different IP addresses on the same login, interleaved within seconds.** For example, the P11 16-18 Dec save came from one address at 21:41:32 and the P11 23-25 Dec save from the other at 21:41:37. This is the fourth batch with more than one address (14, 15 and 16 Dec).
- **Base: no change on any listing.** Customization changes do not appear in the logs. The 3 listings read today (3064856, 3090701, P05) show no customization change vs 16 Dec (see (e)).

| Save (Z, 16 Dec) | Listing | Saved | Was (16 Dec live list / log) |
|---|---|---|---|
| 21:41:16 | P12 2699998 (+Vrbo `_386e…`) | 16-19 Dec **-5% min 2** | min 2, no price (15 Dec 23:53:47) |
| 21:41:32 | P11 3064196 (+Vrbo) | 16-18 Dec **-5% min 2** | -2% min 2 |
| 21:41:37 | P11 | 23-25 Dec **-1% min 2** | +2% min 2 |
| 21:41:42 / :45 | P11 | 3-7 Jan and 10-14 Jan **-5% min 2** | -3% / -2% min 2 |
| 21:42:20 / :30 | P13 3064856 (+3090701 and Vrbo `_3d48…` from parent) | 3-7 and 10-14 Jan **-5% min 2** | -2% min 2 |
| 21:43:05 | P20 3547481 | 16-17 Dec **-5% min 2** | min 2, no price |
| 21:43:13 | P20 | 5-7 Jan **-5% min 2** | min 2, no price |
| 21:43:25 | P04 3562176 | 20-23 Dec **-5% min 2** | -2% min 2 |
| 21:43:39 | SEG 3588993 | 17-18 Dec **-2% min 3** | 17-18 Dec min 3 (2 Dec) |
| 21:43:52 | SEG | **1-2 Jan -2% min 2** (New Year) | not in my sources |
| 21:44:27 | EW13 3593000 | 20-23 Dec **-2% min 2** | -2% min 3 |
| 21:44:35 | EW13 | 24-26 Dec **+5% min 3** | 25 Dec +10% (0912); 24 and 26 Dec not in my sources |
| 21:44:46 | EW13 | **Minimum price 165 -> 150** | |
| 21:45:15 | EW19 3593001 | 16-21 Dec **-2% min 2** | 15-17 Dec -2% min 3 |
| 21:45:32 | EW19 | **Minimum price 165 -> 150** | |
| 21:46:04 | EW19 | **3-31 Jan -4%** | -2% (0912) |

- **The 21:41-21:54Z wave was triggered by the saves, not by a scheduled nightly push.** Each Smoobu listing was pushed 17-26 s after its last save:

| Listing | Last save | Refresh | Push |
|---|---|---|---|
| P12 | 21:41:16 | 21:41:35 | 21:41:35 |
| P11 | 21:41:45 | 21:42:02 | 21:42:03 (Vrbo: refreshed 21:50:32, pushed 21:54:27) |
| P13 x2 | 21:42:30 | 21:42:48 | 21:42:49 (Vrbo: refreshed 21:45:42, pushed 21:50:11) |
| P20 | 21:43:13 | 21:43:31 | 21:43:32 |
| P04 | 21:43:25 | 21:43:42 | 21:43:43 |
| SEG | 21:43:52 | 21:44:08 | 21:44:09 |
| P12 Vrbo | 21:41:16 (copy) | 21:41:37 | 21:44:57 |
| EW13 | 21:44:46 | 21:45:11 | 21:45:12 |
| **EW19** | **21:46:04** | **21:46:08** | **none (last push still 16 Dec 07:57:55Z)** |

- **EW19 was refreshed at 21:46:08Z, 4 s after the last save, but not pushed.** It is the first save-refresh in five nights with no push.
  - The new min £150, the January -4% and the 18-20 Dec min 2 are in PriceLabs.
  - **Whether Smoobu has them is UNKNOWN**: EW19 has no Smoobu column in `prices.csv`.
  - EW19's last push was at 07:57:55Z on 16 Dec, before all of these edits.
- **The daytime pushes on 16 Dec have no log entry of any type. Cause UNKNOWN.**
  - P05 was pushed at 07:20:17Z (refreshed 07:20:16Z); EW19 at 07:57:55Z and P06 at 07:57:56Z (refreshed 07:57:55Z).
  - The P05 push came during yesterday's run. The market agent called `get_neighbourhood_data` on 3166592 (P05) and 3288517 (P06) between 07:06 and 07:15Z. No link is established.
  - The EW19 and P06 pushes came 9 minutes after yesterday's daily report (07:48Z), one second apart.
  - The open-night changes in `prices.csv` 16 -> 17 Dec on these three listings come from those refreshes, not from edits:
    - P05: +£151 on 26 nights, of which 29 Dec 2,427 -> 2,593 (+300% gap-blocker)
    - P06: -£13 on 3 nights
- **The market agent's test of yesterday ("does a `reason` call trigger a re-price?") cannot be read.** P12, P20, P04, EW13 and SEG were all re-pushed by the 21:4xZ saves, which would overwrite any daytime push.
- **P12 was refreshed again at 17 Dec 05:38:10Z without a push** (see (c)). No log entry. P08 was pushed 30 s later (05:38:40Z). The cause is probably the Smoobu cancellation import, but that is an inference.
- **P03 (Channex) was pushed at 17 Dec 03:41:43Z** (refreshed 03:41:40Z). There is no log entry. It is the fourth daytime-or-night Channex push with no log (after 13, 14 and 15 Dec), and the first at night.

**(b) t-pl-push-1811, day 30** (`raw/listing_data.json` 16 vs 17 Dec; ages at 07:00Z 17 Dec; push-to-push gaps are upper bounds because a later push overwrites an earlier one)

| Listing | Push 17 Dec (or last) | Push-to-push | Age at 07:00Z | Refreshed since 00:00Z |
|---|---|---|---|---|
| P02 2999946 | 00:10:57Z | 23 h 59 m 20 s | 6 h 49 m | yes |
| P14 3267077 | 05:01:53Z | 23 h 49 m 21 s | 1 h 58 m | yes |
| P07 3288427 | 05:25:27Z | 23 h 59 m 48 s | 1 h 35 m | yes |
| P10 3318177 | 05:25:32Z | 23 h 59 m 42 s | 1 h 34 m | yes |
| P01 3320302 | 05:25:37Z | 23 h 59 m 41 s | 1 h 34 m | yes |
| P09 3318172 | 05:26:19Z | 23 h 59 m 49 s | 1 h 34 m | yes |
| P08 3318167 | 05:38:40Z | 23 h 57 m 44 s | 1 h 21 m | yes |
| P12 2699998 | 16 Dec 21:41:35Z | 21 h 47 m 16 s | 9 h 18 m | **refreshed 05:38:10Z, not pushed** |
| P11 / 3064856 / 3090701 / P20 / P04 | 16 Dec 21:42:03-21:43:43Z | 21 h 47 m 59 s to 21 h 51 m 32 s | 9 h 16-18 m | no |
| SEG / EW13 | 16 Dec 21:44:09Z / 21:45:12Z | **37 h 57 m 32 s / 37 h 58 m 35 s** | 9 h 15-16 m | no |
| **P05** | **16 Dec 07:20:17Z** | 23 h 35 m 01 s | **23 h 39 m 43 s** | no |
| **P06** | **16 Dec 07:57:56Z** | 8 h 02 m 47 s | **23 h 02 m 04 s** | no |
| **EW19** | **16 Dec 07:57:55Z** | 8 h 07 m 43 s | **23 h 02 m 05 s** | no (refreshed 16 Dec 21:46:08Z) |
| P03 (Channex) | 03:41:43Z | 32 h 41 m 48 s | 3 h 18 m | yes |

**Verdicts, 18 Smoobu listings:**
- **Strict rule (b)** (pushed this morning by 07:00Z **and** gap under 24 h): **FAIL, ninth night running.**
  - **7/18 pass: P02, P14, P07, P10, P01, P09 and P08** (2/18 on 16 Dec). The 05:25Z wave came 11-19 s earlier than on 16 Dec, so it got under 24 h.
  - **All 7 are blocked or pinned units.** No listing with live demand was pushed this morning. **Count stays 0 of 3.**
- **Redefinition as written** (last push by 07:00Z, gap under 24 h 30 m, PriceLabs = Smoobu):
  - **Reading "gap" as age at 07:00Z: 17/18.**
    - All ages are under 24 h; the oldest is P05 at 23 h 39 m 43 s.
    - **P12 fails "PriceLabs = Smoobu"** (11 nights, see (c)).
    - **P05 crosses 24 h at 07:20:17Z today, and EW19 and P06 at 07:57:55-56Z**, so a check after then fails all three.
  - **Reading "gap" as push-to-push: 15/18.** Fail: SEG and EW13 (37 h 58 m; upper bounds) and P12 (sync).
  - **PriceLabs = Smoobu cannot be verified for 3090701, SEG, EW13 and EW19** (no Smoobu column). For EW19 it is probably false, because EW19 was refreshed after edits and not pushed (inference).
- **With "refreshed since 00:00Z": FAIL 8/18** (P12, P02, P14, P07, P10, P01, P09, P08; 9/19 including P03).
  - The 7 listings refreshed at 21:42-21:45Z miss it by about 2 h 15 m.
  - P05, P06 and EW19 have not been refreshed since 16 Dec (EW19 since 21:46:08Z).
- **Measured price effect:**
  - The 21:4xZ refreshes stepped 31 Dec and 15 Jan on 8 listings. The P12 05:38Z refresh stepped them on P12.
  - **P05, P06 and EW19 stepped 31 Dec and 15 Jan in their 16 Dec 07:20Z / 07:57Z refreshes.** EW19 stepped them again at 21:46Z, but did not push.
  - Nothing steps today unless the listings are refreshed (see (d)).

**(c) Every change since 16 Dec 06:00Z, with factors** (`reason`; open-night sums are 16 vs 17 Dec `prices.csv`)

*Sync: P12 PriceLabs ≠ Smoobu on 11 open nights* (`prices.csv`; no other listing with a Smoobu column has a gap over £2)

| Date | PriceLabs | Smoobu | Gap |
|---|---|---|---|
| 18 Dec | 253 | 267 | +5.5% |
| 19 Dec | 263 | 277 | +5.3% |
| 20 Dec | 246 | 259 | +5.3% |
| 21 Dec | 267 | 281 | +5.2% |
| 22 Dec | 259 | 273 | +5.4% |
| 23 Dec | 266 | 280 | +5.3% |
| 24 Dec | 286 | 301 | +5.2% |
| 25 Dec | 284 | 299 | +5.3% |
| 26 Dec | 285 | 300 | +5.3% |
| 27 Dec | 315 | 331 | +5.1% |
| 15 Feb | 205 | 216 | +5.4% |
| **Total** | **£2,929** | **£3,084** | **+£155** |

- **Cause, from the `reason` factors: the cancellation re-price at 05:38:10Z was not pushed.** Smoobu holds the prices of the 21:41:35Z push.
  - **21 Dec now:** Seasonality -6% (£282), Demand (Moderately Conservative) -5% (£268), **Occupancy -5% (£254)**, DSO +5% = **£267**.
    - Smoobu's £281 = 268 x 1.05 exactly, which is the same price with **Occupancy 0%**.
  - **18 Dec now:** Seasonality -7% (£278), Demand +1% (£281), **Occupancy -5% (£267)**, DSO -5% (21:41:16Z save) = **£253**.
    - Smoobu's £267 = 281 x 0.95, which is the same price with Occupancy 0% and the new DSO. So the DSO did reach Smoobu.
  - The P12 profile is Custom (0-15 days: -15% to 0%). With the 20-28 Dec stay cancelled, next-7 occupancy fell from 29% to 0%, and next-30 from 57% to 30%. That moved the occupancy band from 0% to -5% on every date, which matches the uniform +5.1-5.5% gap.
  - **Ruled out:**
    - Sync off: `push_enabled` is true.
    - DSO only in PriceLabs: the gap also covers dates whose DSOs were unchanged.
  - **Not ruled out:** a manual Smoobu override (Smoobu was not read). It is unlikely, because Smoobu equals the pre-cancellation PriceLabs computation on every date.
- **Booking.com stay 20-28 Dec: cancelled after the 21:41:35Z push and imported before the 05:38:10Z refresh** (inference from the factors). The exact cancellation time is NOT CHECKED.
- **P12 DSOs now live on the reopened nights** (`get_listing_date_overrides`):
  - 17-19 Dec **-5% min 2** (16 Dec 21:41:16Z)
  - 20 Dec -2% min 3 (10 Dec)
  - **21-23 Dec +5% min 3, 24-25 Dec +10% min 3, 26-27 Dec +5% min 2** (Reyhan, 15 Dec 13:27Z, all live)
  - 28 Dec-1 Jan min 5 (now booked or blocked)
- **P12 18-19 Dec 274 / 285 -> 253 / 263 (-£43):** about half is the -5% DSO re-added at 21:41:16Z and half is the occupancy step at 05:38Z. On 18 Dec, 281 x 1.00 x 0.95 = 267, then 281 x 0.95 x 0.95 = 253.
- **P12 20-27 Dec, 8 nights open again: PriceLabs £2,208, Smoobu £2,324.** Under the handback these nights should not be on sale (C2).
- **P04 4-15 Jan, all 12 open nights -6% / -7% again (£1,617 -> £1,517, -£100): the occupancy band stepped from -15% to -20%** (Aggressive, 16-30-day bottom step).
  - 4 Jan now: Seasonality -7% (£185), Demand (Conservative) -8% (£170), **Occupancy -20%** (£136), DSO -6% = **£128**. On 16 Dec it was -15% (£146) and £137.
  - Check: 137 x 0.80 / 0.85 = 129, against £128 actual.
  - `optimal_price` £118. P04 next-30 occupancy is unchanged at 50%; P04's `reason` gives no basis for the band move (not read).
  - The step came in the 21:43:42Z refresh that Reyhan's P04 20-23 Dec save triggered. Days 1-3 Jan (booked) fell by the same amount.
- **P04 20-23 Dec: Reyhan deepened -2% to -5%, min 2** (171 / 173 / 172 / 173 -> 164 / 166 / 165 / 167, -£27). **Min 2 still conflicts with `listing_facts.P04.min_stay_rule`.**
- **Scott Ellis (SEG):**
  - **31 Dec 865 -> 773 (-£92), the drop forecast yesterday (forecast about £755).** Seasonality -8% (£414), Demand **+60%** (£663), **Occupancy -7%** (£618; it was +10% in the 16-30-day band), DSO +25% = **£773**. The forecast missed by £18 because Demand rose from +50% to +60% while the band fell to -7%, not -4%.
  - **29 Dec 654 -> 687 (+5%):** Seasonality -7% (£418), **Demand +68%** (£701), Occupancy -7% (£654), DSO +5% = **£687**. It was demand-driven; the 29 Dec factors were not read on 16 Dec.
  - 30 Dec 633 -> 649: Demand +50% -> +60%, Occupancy -4% -> -7%, DSO +5%.
  - 29-31 Dec open: **£2,152 -> £2,109 (-£43).**
  - **New DSOs:** 17-18 Dec -2% min 3 (18 Dec 402 -> 388) and **1-2 Jan -2% min 2** (616 / 603 -> 594 / 584, -£41).
  - **The 1-2 Jan DSO is a new discount on New Year nights**, against Corentin's direction to cut PriceLabs discounts.
- **EW13 / EW19 minimum price 165 -> 150 (Reyhan, 21:44:46Z and 21:45:32Z).**
  - **EW13 10 Jan 165 -> 155:** Seasonality -26% (£218), Demand -7% (£202), **Occupancy -20%** (£162), DSO -4% = **£155**. Min £150 no longer binds; `optimal_price` £160.
  - Nights now below the old £165 floor:

| Listing | Nights | Open January |
|---|---|---|
| EW13 | 9 (3, 4, 6, 7, 10-14 Jan; lowest **£155** on 10 Jan) | £5,112 -> £5,049 (-£63) |
| EW19 | 10 (3, 4, 6, 7, 9-14 Jan; lowest **£156** on 10 Jan) | £5,121 -> £4,978 (-£143) |

  - EW19 also had the January DSO deepened from -2% to -4% on all of 3-31 Jan. **Those EW19 prices have not been pushed** (see (a)).
  - The 15 Jan steps:
    - EW13 184 -> 174: band step; the -2% DSO is unchanged.
    - EW19 185 -> 171: band step plus the DSO change.
  - EW13 24-26 Dec: +10% (25 Dec) changed to +5% min 3 on 24-26 Dec. Prices 222 / 222 / 237 -> 212 / 213 / 230 (-£26).
  - **Min stay 3 -> 2:** EW13 20-23 Dec and EW19 18-21 Dec are DSO edits (21:44:27Z and 21:45:15Z), not the lead-time rule.
- **P11:** -5% min 2 on 16-18 Dec, 3-7 Jan and 10-14 Jan; -1% min 2 on 23-25 Dec.
  - 3-14 Jan open (10 nights): **£1,505 -> £1,466 (-£39).**
  - 18 and 23-25 Dec: £924 -> £942 (+£18). The engine rose more than the DSO cut.
  - 15 Jan 179 -> 169 is a band step.
- **P13 twins: -2% -> -5% min 2 on 3-7 and 10-14 Jan** (both twins and the Vrbo copy).
  - 3064856 **£1,682 -> £1,623 (-£59)**; 3090701 **£1,692 -> £1,623 (-£69)**.
  - **Both twins are now at identical prices on all 10 nights** (165 / 164 / 164 / 163 / 166 / 155 / 158 / 162 / 163 / 163). See `policy.json` `P13.twin_listings` ("never making them identical").
- **P20:** -5% min 2 re-added on 16-17 Dec and 5-7 Jan.
  - 5-7 Jan **£729 -> £694 (-£35)**.
  - 18 Dec £311 (min 2).
  - 26 Dec +100% min 1 still priced (£518).
- **Status of Reyhan's open items** (live DSO lists and logs, 17 Dec)
  - **a-reyhan-1512 (15 Dec batch): mostly reversed on 16 Dec.**
    - **The discount removals of 15 Dec were undone and deepened:**
      - P12 16-19 Dec: no price -> -5%
      - P20 16-17 Dec and 5-7 Jan: no price -> -5%
      - P11 Jan: -3% / -2% -> -5%
      - P11 16-18 Dec: -2% -> -5%
      - P13 Jan: -2% -> -5%
      - P04 20-23 Dec: -2% -> -5%
    - **Still live from 15 Dec:**
      - P12 10-14 and 17-21 Jan min 2, no price (confirmed)
      - P20 28-30 Jan min 2, no price (no log entry; not re-read)
      - P06 items: 24 Dec +5%, 25-26 Dec +10% min 2 (no log entry; not re-read)
      - P12 21-27 Dec premiums (confirmed)
  - **a-reyhan-1412:**
    - Still live:
      - **P04 4-7 and 10-14 Jan -6%** (4 Jan `reason`)
      - **EW13 3-7 and 10-14 Jan -4% min 3** (confirmed)
      - **SEG 29-30 Dec +5% min 4, 31 Dec +25% min 3** (`reason`)
      - **P05 4-7 and 12-31 Jan -5%** (confirmed)
      - P20 3-4 Jan -6% (no log entry; not re-read)
    - Changed: EW13 17-23 Dec -2% min 3 is now 17-19 Dec min 3 and **20-23 Dec min 2**.
  - **a-reyhan-1312:**
    - P04 22-23 Dec is now **-5% min 2** (was +2% min 2 on 13 Dec).
    - EW13 16 Dec fixed £400 min 1 has expired (past date).
  - **a-reyhan-0912:**
    - Still live: **P05 21 / 29 Dec +300% min 1** (confirmed; £1,994 / £2,593); **P20 26 Dec +100% min 1** (£518 min 1 in `prices.csv`).
    - Changed:
      - EW13 25 Dec +10% -> +5% (24-26 Dec)
      - **EW19 3-31 Jan -2% -> -4%**
      - P11 25 Dec +2% -> -1%
- **Booking Recency on the P13 twins: still ON, "default", on both 3064856 and 3090701** (5% after 15 booking-free days, up to 15% at 45). The last P13 booking was made 13 Dec, so the factor returns about 28 Dec (estimate). **t-p13-recency-0512 is still not actioned.**

**(d) Forecast for tomorrow** (estimates; each applies only if the listing is refreshed. P05, P06 and EW19 are not refreshing nightly.)
- **1 Jan enters the 0-15-day band.** It is open only on:
  - **SEG £594 -> about £502 (-£92, -15%).** Today's 31 Dec move had the band go from +10% to -7% (594 / 1.10 x 0.93). Demand held at +60%; the -2% DSO is unchanged. **This assumes 1 Jan currently carries +10%; the 1 Jan factors were not read.**
  - **EW19 £243 -> about £248-258.** This is scaled from today's 31 Dec step on EW19 (+6%) and yesterday's 30 Dec step (+2.2%). EW19 has not been pushed, so Smoobu may differ in any case.
  - P14 £565 (pinned).
- **16 Jan enters the 16-30-day band** (scaled from today's measured 15 Jan step on the same listing, net of DSO changes):

| Listing | Today | About | Basis |
|---|---|---|---|
| P12 | £211 | £211 | 15 Jan unchanged under -5% DSO |
| P11 | £182 | £172 | 15 Jan -5.6% |
| 3064856 | £179 | £169 | 15 Jan -5.6% |
| 3090701 | £168 | £168 | 15 Jan 0% |
| P04 | £143 | £135 | 15 Jan -5.6% |
| EW13 | £184 | £174 | 15 Jan -5.4% (DSO -2% unchanged) |
| EW19 | £180 | £170 | 15 Jan -5.6% net of the DSO change |
| P20 | £221 | UNKNOWN | no measured step (15 Jan booked) |
| P14 | £565 | £565 | pinned |

  P05 and SEG are booked on 16 Jan.
- **Yesterday's forecast vs actual:**
  - 31 Dec: SEG about £755 forecast, actual £773; EW19 about £336 forecast, actual £349.
  - 15 Jan:

| Listing | Forecast | Actual | Note |
|---|---|---|---|
| P12 | £211 | £211 | |
| P11 | £167 | £169 | |
| 3064856 | £167 | £168 | |
| 3090701 | £168 | £168 | |
| P04 | £143 | **£135** | missed the -15% -> -20% band step |
| EW13 | about £171 | £174 | |
| EW19 | about £172 | £171 | DSO -2% -> -4% |

**(e) Profiles, P05, P13, P12, SEG, P14** (numbers only)
- **3064856: Aggressive, unchanged.** Same table:
  - 0-15 days: -30% to 0%
  - 16-30 days: -20% to +10%
  - 31-60 days: -15% to +20%
  - Booking Recency on (default); last-minute "No discount within 14 days".
- **3090701: Market Driven, unchanged.** Recency on (default); last-minute "No discount within 14 days".
- **P05 3166592: Aggressive, unchanged.** Recency on (default); last-minute -1% within 15 days (gradual).
  - **Base £580 vs recommended "Unavailable"** (it was £536 on 16 Dec, +8.2%). The recommendation disappeared after the 07:20Z refresh on 16 Dec. Cause UNKNOWN.
  - The last P05 booking was made on 8 Dec, so recency starts about 23 Dec (estimate).
- **P13: base £270 on both twins and the Vrbo copy vs recommended £250: +8.0%** (unchanged).
- **P12: base £299 vs recommended £288: +3.8%** (unchanged).
  - The Vrbo copy's recommendation is £289.
  - **The Vrbo copy's occupancy still reads 43 / 57 / 28%, against the parent's 0 / 30 / 15%.** The copy was last refreshed at 21:41:37Z, before the cancellation was imported, so its prices are about 5% above the parent's (estimate, not read).
- **SEG: base £450 vs recommended £450 (was £446): 0.0%.**
- **P14 3267077:**
  - Base 565 = min 565, max 2000, recommended 523: **+8.0%**.
  - **60/60 open nights are at the £565 floor = £33,900.** Occupancy is 0/0/0%.
  - Toggles were not re-read (no log entry).
- Other bases vs recommended:

| Listing | Base | Recommended |
|---|---|---|
| P20 | 330 | 328 |
| P04 | 200 | 201 |
| P11 | 286 | 278 |
| EW13 / EW19 | 295 | "Unavailable" |

---

### CRITICAL

**C1. t-pl-push-1811, day 30: strict rule (b) FAILED for the ninth night running, 7/18.** All 7 passes are blocked or pinned units. **EW19 was refreshed after Reyhan's edits (16 Dec 21:46:08Z) but not pushed.**
- **EW19's last push is 16 Dec 07:57:55Z.** Not in Smoobu, most likely (inference; EW19 has no Smoobu column):
  - min £165 -> £150
  - January DSO -2% -> -4% (3-31 Jan)
  - 18-21 Dec min 3 -> 2
  - the 31 Dec and 15 Jan steps
- In PriceLabs, EW19's open January went **£5,121 -> £4,978**, and 10 nights are now below £165.
- **P05 (16 Dec 07:20:17Z) and P06 (07:57:56Z) have not been pushed since yesterday's daytime refreshes.** They cross 24 h at 07:20Z and 07:58Z today.
- **Redefinition:**
  - by age: 17/18 (P12 fails sync)
  - push-to-push: 15/18 (SEG, EW13 37 h 58 m; P12)
  - refresh clause: 8/18
- The 21:41-21:46Z wave was save-triggered (17-26 s after each save). No listing with live demand has had a scheduled nightly push for five nights.
- Source: `data/snapshots/2026-12-17/raw/listing_data.json` (`last_date_pushed`, `last_refreshed_at`); `get_user_logs` listing, group and account.
- **Check:** PriceLabs support:
  - why EW19 (refresh 21:46:08Z) and P12 (refresh 05:38:10Z) refreshed without a push
  - what triggered the P05 07:20Z and P06 / EW19 07:57Z refreshes
  - what triggered the P03 Channex pushes
- **Check (Smoobu, GET):** EW19 rates and min stay on 18-21 Dec and 3-14 Jan.

**C2. P12 Mile End: the post-handback Booking.com stay (20-28 Dec, room £1,498.33) is cancelled, and P12 is fully on sale again, with Smoobu 5% above PriceLabs on 11 nights** (`policy.json` `handbacks.P12`: blocked 14 Dec 2026 to 21 Oct 2027; day 15).
- `prices.csv`: **51 open nights on 18 Dec-15 Feb, £11,226** (PriceLabs).
- **Sync: 18-27 Dec and 15 Feb, PriceLabs £2,929 vs Smoobu £3,084 (+£155, +5.1-5.5%).**
  - Cause: the occupancy factor went from 0% to -5% after the cancellation (05:38:10Z refresh). It was not pushed; the last push was 21:41:35Z.
  - `reason` 21 Dec: Smoobu £281 = PriceLabs with Occupancy 0%. 18 Dec: £267 = the same.
- **Reyhan re-added -5% min 2 on 16-19 Dec at 21:41:16Z.** The 15 Dec 13:27Z premiums (+5% / +10%, min 3 / 2) are live again on 21-27 Dec, which are now open.
- **Check:** Corentin's decision on a-p12-handback-0412.
  - Smoobu > Calendar > 2699998 "Blocked channel".
  - PriceLabs push timing for 2699998.
  - The Vrbo copy `_386e…`: occupancy is still pre-cancellation; last push 21:44:57Z.

### HIGH

**H1. Reyhan's 16 Dec batch (21:41-21:46Z, 18 saves, 2 different IP addresses on one login) reverses most of the 15 Dec discount cuts and deepens them to -5%. It also lowers the EW floors and adds a New Year discount on SEG. Confirm or revert as a batch.**
- **Discounts re-added or deepened:**
  - P12 16-19 Dec (none -> -5%)
  - P20 16-17 Dec and 5-7 Jan (none -> -5%)
  - P11 16-18 Dec (-2% -> -5%), 3-7 Jan (-3% -> -5%), 10-14 Jan (-2% -> -5%), 23-25 Dec (+2% -> -1%)
  - P13 3-7 and 10-14 Jan (-2% -> -5%, both twins and the Vrbo copy)
  - P04 20-23 Dec (-2% -> -5%)
  - EW19 3-31 Jan (-2% -> -4%)
  - **SEG 1-2 Jan -2% min 2 (new, New Year)** and SEG 17-18 Dec -2%
  - EW13 24-26 Dec premium cut to +5%
- **Floors: EW13 and EW19 min £165 -> £150.**
- **Measured effect on open nights, 16 -> 17 Dec:**

| Listing | Nights | Change |
|---|---|---|
| P11 | Jan | -£39 |
| 3064856 | | -£59 |
| 3090701 | | -£69 |
| P20 | 5-7 Jan | -£35 |
| P04 | 20-23 Dec | -£27 |
| P12 | 18-19 Dec | -£43 (part occupancy) |
| SEG | 1-2 Jan | -£41 |
| EW13 | Jan | -£63 |
| EW19 | Jan | -£143 |

- This goes against Corentin's direction (keep Booking.com discounts, cut PriceLabs discounts).
- Question for Corentin: who else uses Reyhan's login? There were 2 different IP addresses in one batch, for the fourth day.
- Source: `get_user_logs` listing (16 Dec); live `get_listing_date_overrides` (P12, EW13, EW19, P05).

**H2. January prices keep falling on band steps, not on comps:**
- **P04 4-15 Jan:** -£100 on 12 nights. 4 Jan: Occupancy -15% -> **-20%**, DSO -6%, **£128**.
- **EW13 and EW19 are now below the old £165 floor on 9 and 10 nights** (lowest £155 / £156).
- **Check:**
  - Customizations > Occupancy Based Adjustment (Aggressive) on P04, EW13 and EW19.
  - The January DSOs: P04 -6% (a-reyhan-1412), EW13 -4%, EW19 -4%.
  - EW13 / EW19 Min Price £150.

**H3. Policy conflicts still live:**
- **P04 20-23 Dec -5% min 2** (164 / 166 / 165 / 167), against `listing_facts.P04.min_stay_rule` ("never under 3"). Reyhan re-saved it on 16 Dec 21:43:25Z.
- **P13 twins identical on 3-7 and 10-14 Jan** after the shared -5% DSO, against `policy.json` `P13.twin_listings` ("never making them identical").
- Source: `prices.csv`; `get_user_logs`.

**H4. Booking Recency is still on, "default", on both P13 twins.** It returns about 28 Dec (estimate). 3064856 is still Aggressive and 3090701 Market Driven.
- **Check:** Customizations > Booking Recency Factor on 3064856 and 3090701 (t-p13-recency-0512).

**H5. Scott Ellis New Year: 31 Dec fell 865 -> 773 as forecast. 1 Jan is next, about 594 -> 502 (estimate).**
- 31 Dec: Occupancy +10% -> -7%, Demand +60%, DSO +25%.
- 29-31 Dec open: **£2,109**.
- The new 1-2 Jan -2% DSO adds to the 1 Jan drop.
- **Check:** SEG DSOs 29 Dec-2 Jan against the comps proposal; Occupancy Based Adjustment on 3588993 (profile not read).

### MEDIUM

**M1. Sync:** 11 P12 nights (C2). Every other listing with a Smoobu column is equal to PriceLabs within £2 (`prices.csv`). **`kpi_pack.json` `sync_issues` is empty for P12, so the pack missed this.** Sync is not verifiable for 3090701, SEG, EW13 and EW19 (no Smoobu column); EW19 is probably stale (C1).

**M2. Floor and ceiling** (60-night files; the 180-night share is NOT CHECKED)
- P14 **60/60 at min** (100%)
- 0 at min on all others: EW13 0/53 and EW19 0/52 at the new £150 (11/52 and 6/52 at £165 on 16 Dec)
- 0% at max everywhere
- `kpi_pack.json` `bounds` agrees for P04, P05, P06, P11, P13, P14 and P20.

**M3. Min stay** (policy: 2-3 nights; 5 if 2+ months ahead; 7 if 4+ months)
- **Min 1:**
  - P05 21 Dec (£1,994) and 29 Dec (£2,593) (+300% gap-blockers)
  - P20 26 Dec (£518)
- **Min 2 set by DSO** (16 Dec saves):
  - EW13 20-23 Dec
  - EW19 18-21 Dec
  - SEG 1-2 Jan (19-20 Dec min 2 from 2 Dec)
  - P04 20-23 Dec
  - P11 18 and 23-25 Dec, 3-7 and 10-14 Jan
  - P13 3-7 and 10-14 Jan
  - P12 18-19 and 26-27 Dec
  - P20 18 Dec and 5-7 Jan
- **Short open runs:**
  - P11 18 Dec (£236, min 2) and 23-25 Dec 237 / 231 / 238 (min 2)
  - P06 24-26 Dec 359 / 387 / 406 (min 3 / 2 / 2)
  - SEG 18-20 Dec 388 / 443 / 380 (min 3 / 2 / 2)
  - P20 18 Dec £311 (min 2)
- **Min 4+ within 60 days:**

| Listing | Nights |
|---|---|
| P14 | 27 |
| EW19 | 16 |
| P04 | 15 |
| EW13 | 13 (28 Dec min 6) |
| SEG | 12 |
| P20 | 9 |
| P13 | 6 each |
| P05 | 6 |

- `kpi_pack.json` `gaps`: null.

**M4. Listing hygiene** (`listing_data.json` vs `data/id_map.json`, unchanged since 22 Oct)
- 23 PriceLabs listings, all push on.
- **EW19: refreshed, not pushed (C1).** **P12: refreshed, not pushed (C2).**
- **P12 Vrbo `_386e…`:** pushed 21:44:57Z, refreshed 21:41:37Z, occupancy still pre-cancellation (43 / 57 / 28%).
- P11 Vrbo was pushed at 21:54:27Z and P13 Vrbo at 21:50:11Z.
- **P02 Vrbo `_ca1c…`:** last push 24 Feb 2026, recommended base "Unavailable".
- Recommended base "Unavailable": EW13, EW19 and now **P05**.
- Not in PriceLabs (unchanged):
  - P01 Channex `d1f3…`
  - P04 Vrbo `_20df…`
  - P08 / P09 / P10 Channex
  - P13 Vrbo `_d0a5…` / `_125c…`
  - three `_unmatched`
- Not in id_map: SEG 3588993, EW13 3593000, EW19 3593001.
- P03 is priced via Channex (pushed 03:41:43Z, no log). P15-P19 have no PriceLabs listing.

**M5. Base vs market** (`data/snapshots/2026-12-16/market.csv`, latest rows 16 Dec, bedroom-matched; vs P50 / vs P75)

| Listing | Base | P50 / P75 | vs P50 | vs P75 |
|---|---|---|---|---|
| EW13 / EW19 (1 BR; EW19 uses the EW13 row) | 295 | 174 / 213 | **+69.5%** | +38.5% |
| P12 | 299 | 204 / 246 | +46.6% | +21.5% |
| P20 | 330 | 254 / 318 | +29.9% | +3.8% |
| P13 | 270 | 215 / 263 | +25.6% | +2.7% |
| SEG (3 BR, 16 Dec row) | 450 | 383 / 487 | +17.5% | -7.6% |
| P04 | 200 | 174 / 213 | +14.9% | -6.1% |
| P05 | 580 | 570 / 699 | +1.8% | -17.0% |
| P11 | 286 | 297 / 330 | -3.7% | -13.3% |
| P01 | 253 | 264 / 324 | -4.2% | -21.9% |
| P06 | 357 | 418 / 528 | -14.6% | -32.4% |
| P03 | 323 | 465 / 539 | -30.5% | -40.1% |
| P14 | | | UNKNOWN (no row) | |

**M6. PriceLabs min/max vs info pack:**
- No base, min or max change on any info-pack property since 16 Dec, so the earlier comparison stands: P05 base is 580 vs pack 455; P14 min is 565 vs pack 400. The pack is probably out of date.
- The only min changes are on EW13 and EW19 (165 -> 150), which are not in the pack.

Data gaps:
1. Causes UNKNOWN (no log entry of any type):
   - the P05 07:20Z, P06 / EW19 07:57Z (16 Dec) and P12 05:38Z (17 Dec) refreshes
   - the P03 Channex push at 03:41Z
   - why EW19 (21:46:08Z) and P12 (05:38:10Z) refreshed without pushing
2. EW19, EW13, SEG and 3090701 have no Smoobu column, so EW19's stale Smoobu rates are an inference. P12 Smoobu override was not ruled out by a Smoobu read.
3. The exact time of the P12 Booking.com cancellation, and whether a fee was kept: NOT CHECKED.
4. Factors not read: SEG 1 Jan (forecast assumes +10%), EW19 31 Dec / 1 Jan, P20, P11, P13 January.
5. Not re-read today (no log entry, so presumably unchanged): DSO lists for P04, P20, P11, P13 and P06; profiles of P11, P12, P20, P04, EW13, EW19, SEG and P14.
6. `user_price` / `booked_price` in the `reason` payload equals the Smoobu rate on P12, but not on P11 (Smoobu = `price`). Its meaning is NOT CHECKED.
7. No 17 Dec market.csv; `market_percentiles` null; 180-night floor/ceiling NOT CHECKED.
8. Who was behind the 2 IP addresses: NOT CHECKED.
9. Forecasts in (d) are estimates.
