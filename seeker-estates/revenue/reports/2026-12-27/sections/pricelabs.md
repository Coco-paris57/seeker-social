## PriceLabs audit (D = 2026-12-27)

**Sources**
- Snapshot `data/snapshots/2026-12-27/`: `prices.csv` and `raw/prices_<id>.json` (28 Dec-25 Feb; **27 Dec, tonight, is not in the files**), `listings.csv`, `reservations.csv`, `raw/listing_data.json` (pulled 06:53Z). Day-on-day comparison: `data/snapshots/2026-12-26/raw/` on the overlap 28 Dec-24 Feb.
- Market: `data/snapshots/2026-12-26/market.csv` (**carried**; no 27 Dec file, `kpi_pack.missing.market` = "empty"; `market_percentiles` null on every ref in `reports/2026-12-27/kpi_pack.json`).
- **Live PriceLabs reads today (read-only, one call per message):** `get_user_logs` listing / group / account (from 26 Dec); DSOs P20, SEG, P05, P12, P13 3064856; `get_listing_prices` P20 14-24 Jan; `get_listing_data` as my last call (about 07:01Z). No write, sync, refresh or nudge tool was called.

### Activity log since 26 Dec 07:00Z: 11 listing entries, all on Reyhan's login, one IP address on one login; 0 group, 0 account
All on 26 Dec, web, 19:55:46-19:57:03Z. Nothing between 26 Dec 07:00Z and 19:55Z, nothing after 19:57:03Z. No base, min, max or sync change (`listings.csv` 26 vs 27 Dec: only push times and recommended base EW13 292 -> 301, EW19 308 -> 307).

| Time (26 Dec, Z) | Listing | Dates | Saved (live DSO confirms) | Effect on open nights |
|---|---|---|---|---|
| 19:55:46 | P12 2699998 + Vrbo copy `_386e…` | 27 Dec (tonight) | **+15%, min 1** (was -10% min 2, 25 Dec) | gap-fill on the one-night run before the 28 Dec arrival; tonight's price not in the files (NOT CHECKED) |
| 19:56:12 | P13 3064856, copied to 3090701 and Vrbo `_3d48…` | 8-9 Jan | **-8%, min 3** | 3064856 £167 / £165 -> **£152 / £151**; 3090701 £193 / £192 -> £182 / £181 |
| 19:56:16 | P13 3064856, copied to 3090701 and Vrbo | 15-31 Jan | **-8%, min 3** (was -5% on 15-20 Jan) | 17 open nights **£2,969 -> £2,878 (-£91)** on 3064856, **£2,930 -> £2,844 (-£86)** on 3090701 |
| 19:56:35 | P05 3166592 | 4-9 Jan | **-8% -> -10%, min 3** | **£2,168 -> £1,995 (-£173)**; the DSO step is about -£47, the rest engine |
| 19:56:41 | P05 3166592 | 12-31 Jan | **-10%, min 3** (was -8% / -6% on the open nights) | open 21-28 Jan **£2,800 -> £2,777 (-£23)**, incl. an engine +£29 on 25 Jan; 12-20 and 29-31 Jan are booked |
| 19:57:03 | P06 3288517 | 26 Dec | **+15%, min 1** (was -10% min 2) | gap-fill on 26 Dec, now lapsed. PriceLabs at 19:57:24Z still had 26 Dec open (next_7 86% = 6 of 7) |

**Confirm or revert (Reyhan's saves that conflict with open actions / "keep Booking.com discounts, cut PriceLabs discounts"):**
- P05 4-9 Jan -10% and 12-31 Jan -10%: a-reyhan-2012 asked 4-9 and 24-28 Jan **-8% -> 0%**; this goes the other way.
- P13 15-31 Jan -8% and 8-9 Jan -8%: a-reyhan-1612 asked 15-20 Jan **-5% -> 0% (3064856) / -1% (3090701), twins distinct**. The save was made on 3064856 and **copied from parent** to 3090701, so the twins now get the same DSO. Policy (`listing_facts.P13.twin_listings`) says never identical: **15 open nights 11-25 Jan are priced identically on both twins** (e.g. 15 Jan £164 / £164, 25 Jan £162 / £162). Yesterday it was 15 nights 10-24 Jan.
- P12 27 Dec and P06 26 Dec +15% min 1: raises and gap-fill (in line with t-gapfill-2012). Record only; the P12 handback decision (a-p12-handback-0412) is still not visible.

### Push waves (`listing_data` 26 vs 27 Dec, plus the logs)
**(a) 26 Dec 07:00:57-07:43:08Z: automatic. No save at any level** (the first log entry is 19:55:46Z).
- P07 07:00:57, P10 07:01:10, P01 07:01:15, P09 07:01:27: the tail of the job that started at 06:44:22Z (yesterday's wave check).
- P20 07:25:21 (23h23m06s after 25 Dec), SEG 07:33:19 (23h15m38s), P11 07:43:06 (19h16m18s after the 25 Dec save push), EW13 07:43:08 (19h14m51s); Vrbo P11 08:33:12 (refresh 08:26:56).
- **P12 and P06 were not in this job.** Their previous push was the 25 Dec 12:26-12:27Z save push.
- **SEG refreshed again at 09:56:41Z without a push.** That refresh is when SEG 29 Dec-1 Jan shows as Booked (booked 26 Dec). The prices computed then (e.g. **2 Jan £504 -> £400**) were not pushed until **27 Dec 06:56:50Z**. No save is logged, so this was a booking-driven refresh (inference).

**(b) 26 Dec 19:56:13-20:03:05Z: a person (Reyhan's saves).** Each push followed the last save on that listing:

| Listing | Last save | Push | Gap |
|---|---|---|---|
| P12 | 19:55:46 | 19:56:13 | 27 s |
| P13 3090701 / 3064856 | 19:56:16 | 19:56:36 / 19:56:37 | 20-21 s |
| P05 | 19:56:41 | 19:57:01 | 20 s |
| Vrbo P12 `_386e…` | 19:55:46 | 19:57:07 | 81 s |
| P06 | 19:57:03 | 19:57:25 | 22 s |
| Vrbo P13 `_3d48…` | 19:56:16 | 20:03:05 (refresh 19:57:33) | 6m49s |

**(c) 27 Dec 00:11:54-06:52:31Z: automatic, no save.** P02 00:11:54 (24h00m10s after 26 Dec 00:11:44), P03 Channex 05:16:47 (23h47m45s), EW19 06:31:54 (23h47m32s), P04 06:32:51 (23h47m31s), P08 06:38:57 (23h47m18s), P14 06:52:31 (23h52m07s after 26 Dec 07:00:24).

### Refresh rule (t-pl-push-1811, day 40)
- **Interval since the previous push (25/26 -> 26/27 Dec): 16 of 19 non-Vrbo listings pass** (26 Dec: 8/19). The failures:
  - **P12: 31h30m12s** (25 Dec 12:26:01 -> 26 Dec 19:56:13Z).
  - **P06: 31h29m59s** (25 Dec 12:27:26 -> 26 Dec 19:57:25Z).
  - P02: 24h00m10s, 10 s over.
  - Vrbo copies: P12 31h30m42s, P13 33h33m31s.
- **P12 and P06 missed the 26 Dec automatic job.** They were pushed only because Reyhan saved at 19:55-19:57Z. Without those saves, P06 would have gone on without the 13-21 Jan booking (H2).
- **Age at about 07:01Z today (`get_listing_data`):** all 19 non-Vrbo listings are under 24 h. The closest are **P20 (26 Dec 07:25:21Z, 24 h at 07:25:21Z today), P11 07:43:06, EW13 07:43:08**; Vrbo P11 is due at 08:33:12Z. P02 Vrbo has not pushed since 24 Feb 2026 (306 days).
- Start of the morning job: 24 Dec 07:16Z, 25 Dec 07:31Z, 26 Dec 06:44:22Z, **27 Dec 06:31:54Z** (EW19).
- **Check:** PriceLabs support: why did P12 and P06 skip the 26 Dec job, and why did SEG's 09:56:41Z refresh not push? Corentin to state the rule.

---

### CRITICAL

**C1. Scott Ellis Gardens (3588993): PriceLabs dropped about 21 booked nights at 06:56:49Z today.** NOT CHECKED in Smoobu.
- `get_listing_data` at about 07:01Z: **next_7 100% -> 86%, next_30 93% -> 20%, next_60 47% -> 10%**. SEG was refreshed at 06:56:49Z and pushed at 06:56:50Z (after our 06:54Z snapshot).
- The 06:54Z snapshot (`raw/prices_3588993.json`, refresh 26 Dec 09:56:41Z) had **3-23 Jan Booked**: 21 nights, booked 10 Dec, PriceLabs ADR £151.93 (21 x £151.93 = £3,190.53 on PriceLabs' ADR basis). next_30 = 20% fits only 27 Dec-1 Jan booked (6 of 30). So PriceLabs now treats 3-23 Jan as **open and has pushed prices to Smoobu for them**.
- Possible causes (none picked): a cancellation; a changed or shortened reservation in Smoobu; a calendar sync fault. A blocked night would still count as occupied (P02 shows 100%), so this is not a block.
- **Check now:** Smoobu SEG reservations for 3-23 Jan (GET) and PriceLabs SEG calendar 3-23 Jan. If the stay is cancelled, the a-eaglewharf / SEG proposals and the t-scott-ellis-2011 numbers need redoing. Arrival on 29 Dec is in 2 days.
- Sources: `get_listing_data` (my last call); `raw/prices_3588993.json`; `raw/listing_data.json` (06:53Z: 100% / 93% / 47%).

**C2. P20: the Airbnb 17-22 Jan booking (made 26 Dec) is not in PriceLabs.** It paid exactly 0.850 of the pushed price.
- `get_listing_prices` 3547481 (live, `last_refreshed_at` **26 Dec 07:25:20Z**): **17-21 Jan open** at £196 / £194 / £205 / £214 / £213 = **£1,022**. Smoobu holds the same rates (`prices.csv`).
- Paid: `reservations.csv` room **£868.70 = £173.74 / n = 0.8500 x £1,022, exact**, so the booking came after the 07:25:21Z push (inference). Against the 26 Dec file's £1,031 it is 0.843. Cleaning £150 on top; commission £157.90.
- What PriceLabs took off: uncustomized **£1,212 -> £1,022 (-£190, -15.7%)**. That is the -8% DSO (Reyhan, 23 Dec 21:02:52Z, still live) plus about -8.6% engine (OBA, inference).
- **Policy:** this is a 5-night stay, so no weekly 15% applies. Lead time was 22 days, outside P20's 0-14-day last-minute window (`listing_facts.P20.airbnb_discounts_22oct`). **The 15% (£153.30) is unexplained by policy.** Raise it under a-airbnb-rules; the layer is NOT CHECKED. Against PriceLabs' own uncustomized price the guest paid **0.717**.
- Side effects until PriceLabs refreshes P20:
  - The OBA occupancy is understated: next_30 53% (should rise by about 5 nights / 30, inference).
  - **16 Jan is now a one-night orphan** between the 15 Jan stay and the 17 Jan check-in: £213, min 3 (`kpi_pack` P20 `gaps`). It can't be sold.
- **Check:** PriceLabs P20 calendar 17-21 Jan after the next job (Sync Now is a write; not done). Proposals: 16 Jan min 1 (t-gapfill-2012); a-p20-dec-0212 stands (16-21 Jan -8% -> 0% now applies only to 16 Jan).

### HIGH

**H1. Reyhan's 26 Dec 19:56Z cuts on P05 and P13: confirm or revert** (table above). Refs: a-reyhan-2012, a-reyhan-1612, a-discount-cut.
- P05 4-9 Jan **-10%**: £1,995 for 6 nights (344 / 330 / 328 / 326 / 331 / 336), against the 4-BR P50 £563.
- P13 15-31 Jan **-8%** on both twins: 3064856 £2,878, 3090701 £2,844 for 17 nights. 15-18 Jan £164 / £167 / £160 / £163, all under the 2-BR P25 £179.
- **Twins identical on 11-25 Jan** because the DSO is copied from parent. **Check:** 3090701 > DSO "copied from parent" link; give it its own -1% / 0% so it stays distinct.

**H2. P06: PriceLabs registered the 13-21 Jan booking, about 31 h late; the engine then raised the open nights by £450.**
- `raw/prices_3288517.json`: 13 Jan "Booked (Check-In)", 14-20 Jan "Booked", **refresh 26 Dec 19:57:24Z**, 21 s after Reyhan's 19:57:03Z save. The booking was made 25 Dec; P06 had not been refreshed since 25 Dec 12:27:25Z.
- next_30 27% -> 53% (+8 nights) and next_60 52% -> 67% come from this booking.
- PriceLabs ADR on those nights is **£107.38 = Smoobu £128.86 / 1.20**: PriceLabs appears to show ADR net of 20% (inference; it affects how SEG's ADR is read, C1 / H3).
- **Unlogged engine moves after ingestion: +£450 on 19 open nights.** 11-12 Jan £200 / £200 -> £240 / £241; 21-25 Jan £200 / £213 / £208 / £209 / £207 -> **£263 / £283 / £275 / £262 / £246**; 4-9 Jan +£9 to +£13 a night. **0 nights at the £200 floor now** (26 Dec: 5 of 19). This fits OBA Aggressive and Booking Recency resetting (inference; customizations not re-read).
- **Can't be sold as arrivals now that the booking is in:** 10 Jan min 4 on a 3-night run (£205); 11 Jan min 3 on 2 nights (£240); 12 Jan min 3 on 1 night (£241); 29-30 Jan min 4 on 2 nights (£249 / £248). Gap-fill would sell 10-12 Jan as one 3-night stay at min 3 (£686).
- Numbers only (`intentional_blocks` P06; a-p06-reopen-0912 still to decide).

**H3. SEG New Year 29 Dec-1 Jan sold (booked 26 Dec); registered at 26 Dec 09:56:41Z.**
- `raw/prices_3588993.json`: 29 Dec "Booked (Check-In)", 30 Dec-1 Jan "Booked", **PriceLabs ADR £334.53 x 4 = £1,338.12**. If this ADR is net of 20% as on P06 (inference), the room is about £401.44 / n, **£1,605.74 (estimate)**. Smoobu GET is needed for the actual figure.
- At the 26 Dec prices (589 / 545 / 593 / 524 = **£2,251** for the 4 nights), the PriceLabs ADR is 0.594 and the estimate 0.713.
- **2 Jan is not part of the stay.** It is now a **one-night orphan before the 3 Jan check-in** (if that stay still exists, C1): £400 (was £504), DSO -8% min 2 (23 Dec 21:03:32Z). It can't be sold. Gap-fill: 2 Jan min 1.
- t-scott-ellis-2011 (29 Dec -8% -> -5%): **not applied, and now moot**. The DSO is unchanged since 24 Dec 15:00:19Z.
- Unlogged engine +£33 on 30 open nights (25 Jan £224 -> £303; 11-20 Feb +£8 to +£22; 24 Feb £337 -> £275).

**H4. Yesterday's proposals: what the logs and prices show**

| Proposal | Status | Evidence |
|---|---|---|
| (1) Close 1455 on 2-4 Jan / 15-18 Jan; unlist or map to 3562176 | **Not visible / NOT CHECKED**: 1455 has no PriceLabs listing (day 58) | `raw/listing_data.json` |
| (2) P12 handback decision | **Not decided in PriceLabs**: Reyhan's 27 Dec +15% min 1 keeps selling; 2-9 Jan -10% and 10-14 Jan -10% still live (a-p12-hold 0% not applied) | log 19:55:46Z; DSO 2699998 |
| (2) P06 reopening; PriceLabs showing 13-20 Jan booked | **Booked in PriceLabs: yes** (26 Dec 19:57:24Z); guest-paid floor not stated (min still £200) | H2; `listings.csv` |
| (2) a-airbnb-rules; both P13 Monthly 20% (t-p13-monthly25-0512) | **Not visible in PriceLabs** (Airbnb / Smoobu settings) | - |
| (3) SEG 29 Dec -5% only | **Not applied; moot** (sold 26 Dec at -8%) | DSO 3588993 |
| (4) P11 3-14 Jan back to -5% | **Not applied**: still -10% (no log), 3-14 Jan £1,765 open | `raw/prices_3064196.json` |
| (4) EW13 28 Dec min 1 | **Not applied**: 28 Dec min 2, £270, a one-night run before the 29 Dec check-in | `raw/prices_3593000.json` |
| (4) P14 £536 minimum (confirm or revert) | **In Smoobu: yes**. 60 / 60 open nights PriceLabs £536 = Smoobu £536 (`prices.csv`; `kpi_pack` P14 sync_issues empty); pushed 26 Dec 07:00:24Z. Corentin's confirmation not recorded | `prices.csv`; `listings.csv` |
| (4) P11 30 Jan min 2 / 31 Jan min 1 | **Not applied**: min 3 / 3 (£217 / £176) | `raw/prices_3064196.json` |
| (5) Cut PriceLabs discounts the comps reject; OBA Market Driven on P20 / P05 | **Not applied; deeper on P05 and P13** (H1). OBA setting NOT CHECKED today (customizations not read) | logs |
| a-discount-cut | **No cut removed**; new or deeper: P05 4-9 Jan, P05 12-31 Jan, P13 8-9 and 15-31 Jan | logs |
| t-feb-compression-2312 | **Not applied**: P05 17-18 Feb £402 / £401; P13 15-16 Feb £181 / £181 (3064856), £175 / £175 (3090701); 20 Feb £189 / £182 | raw files |

Carried, no log: a-p04-dec-0912 (P04 4-14 Jan open £1,353; 1-23 Feb min 4), a-p20-dec-0212 (P20 3-7 Jan £1,053, -10% since 23 Dec 21:02:46Z), a-reyhan-2112 (EW13 8-22 Feb £3,261 at -3%), t-p05-valentine-2211 (13-16 Feb £421 / £398 / £395 / £398, -2%).

**H5. Unlogged engine moves, 26 -> 27 Dec** (open nights on both days, outside the ranges saved on 26 Dec)
- **P05 -£306 on 15 nights**: 29 Dec blocker **£1,979 -> £1,788** (+300% min 1, a-reyhan-0912) and 10 Jan £402 -> £341 (DSO -5% unchanged). The saved ranges moved another -£196.
- **P13 3064856 -£77**: 3-7 Jan -£9 to -£11 a night (3 Jan £160 -> £149) under the unchanged -8% DSO (21 Dec 00:15:57Z); 10 Jan £153 -> £145. **3090701 -£50**, but 10 Jan £153 -> £174. Twins on 3 Jan: **£149 vs £179 (gap £30**, yesterday £25).
- **P06 +£450** (H2). **P03 Channex -£100** (11 Jan £238 -> £216). **P20 -£37, P11 -£30, EW19 -£7. SEG +£33, P12 +£17** (10 Jan £177 -> £198 under the unchanged -10%). **P04 +£5** (4-10 Jan -£7 to -£9 a night, 11 Jan +£8). EW13 +£4.
- 24 Feb dropped on most listings (P13 £221 -> £187 / £181, P05 £442 -> £398, SEG £337 -> £275, P11 £217 -> £197): the far edge of yesterday's file (lead-time step, inference).
- P01, P02, P07, P08, P09, P10, P14: no move.

### MEDIUM

**M1. Sync: 0 open nights over £2** on P12 (51 open), P11 (48), P13 3064856 (54), P05 (36), P14 (60), P06 (19), P20 (39), P04 (50) (`prices.csv`; `kpi_pack` sync_issues empty on every ref). **P14 is fixed**: yesterday it had 60 nights at £536 vs £565.
- Can't be verified: 3090701, SEG, EW13, EW19 have no Smoobu column; P03 is Channex. **SEG's 09:56Z prices (2 Jan £400) reached Smoobu only at 06:56:50Z today**, and SEG has changed again since (C1).
- Exception: P20 17-21 Jan are open in PriceLabs and Smoobu stores rates for them, though Smoobu has the booking (C2).

**M2. Floor and ceiling** (60 nights, 28 Dec-25 Feb; the 180-night share is NOT CHECKED)
- **P14: 60 / 60 at the £536 minimum** (special setup: numbers only).
- Every other listing: **0 at min, 0 at max**. P06 has left the floor (H2).
- Closest to the floor: P06 10 Jan £205 vs £200 (1.02x), P20 18 Jan £194 vs £180 (1.08x), P11 11 Jan £134 vs £120 (1.12x), P13 10 Jan £145 vs £110 (1.32x).

**M3. Base vs market** (`data/snapshots/2026-12-26/market.csv`, carried; bedroom-matched; bases unchanged)

| Listing | Base | P50 | P75 | Base vs P50 | vs P75 | Avg open 28 Dec-26 Jan | Avg vs P50 | Open nights under P25 |
|---|---|---|---|---|---|---|---|---|
| EW13 / EW19 (1-bed) | 295 | 173 | 208 | +70.5% | +41.8% | £235.00 (2 n) / £338 (1 n) | +35.8% / +95.4% | 0 |
| P12 | 299 | 205 | 241 | +45.9% | +24.1% | £192.24 (21 n) | -6.2% | 0 |
| P20 | 330 | 252 | 319 | +31.0% | +3.4% | £208.50 (16 n, incl. the booked 17-21 Jan) | -17.3% | 9 |
| P13 | 270 | 213 | 259 | +26.8% | +4.2% | £159.04 / £168.62 (24 n) | **-25.3% / -20.8%** | 24 / 20 |
| SEG (3-bed) | 450 | 388 | 490 | +16.0% | -8.2% | £313.50 (4 n; before C1) | -19.2% | 2 |
| P04 | 200 | 175 | 220 | +14.3% | -9.1% | £124.35 (20 n) | **-28.9%** | 20 |
| P05 (4-bed) | 580 | 563 | 693 | +3.0% | -16.3% | £452.80 (15 n, incl. the £1,788 blocker) | -19.6% | 14 |
| P11 | 286 | 285 | 329 | +0.4% | -13.1% | **£155.96** (24 n) | **-45.3%** | 24 |
| P06 | 357 | 419 | 527 | -14.8% | -32.3% | **£235.80** (15 n) | **-43.7%** | 15 |

- P01-P03, P07-P10, P14 have no market row: UNKNOWN (`market.csv`).

**M4. Min stay** (`raw/prices_*.json`; policy 2-3 nights, 5 from 2+ months ahead; the file reaches 25 Feb, 60 days)
- **Can't be sold as an arrival** (min stay longer than the open run):
  - P06 10-12 Jan and 29-30 Jan (H2)
  - P20 16 Jan (C2), 7 Jan (£204) and 30 Jan (£233)
  - SEG 2 Jan (£400)
  - EW13 28 Dec (£270)
  - P11 30-31 Jan (£217 / £176)
  - P05 11 Jan (£392), 27-28 Jan (£344 / £357) and 5 Feb (£416)
  - P04 13-14 Jan (£122 / £125): 3-night rule (`listing_facts.P04`), no change proposed
- **Gap-fill (t-gapfill-2012) would sell:**
  - P06 10 Jan min 3 (10-12 Jan £686)
  - P20 16 Jan, 7 Jan and 30 Jan at min 1
  - SEG 2 Jan min 1
  - EW13 28 Dec min 1
  - P11 30 Jan min 2 / 31 Jan min 1
  - P05 11 Jan, 28 Jan and 5 Feb at min 1; 27 Jan min 3 -> 2
  - `kpi_pack` `gaps`: P20 16 Jan only.
- **Min 4+ on open nights inside 2 months:** P04 25 (incl. 1-23 Feb min 4, against its 3-night rule), P14 24 (special setup), P20 19, P05 16, SEG 13, P13 9 each, P06 8, EW13 4.
- **25 Feb (60 days out):** min 3-4 on every open listing, against the policy's 5.
- **Min 1:** P05 29 Dec £1,788 (+300% blocker), EW13 3 Jan £200 (+20%), EW19 30 Dec £338.

**M5. Listing hygiene** (`get_listing_data` today vs `data/id_map.json`)
- 23 listings: all push on, none hidden.
- **P02 Vrbo `_ca1c…`**: push on, last push 24 Feb 2026 07:31:33Z (306 days). Medium (P02 is blocked on purpose; t-p02-vrbo): keep or remove?
- **Vrbo copies inherit saves "copied from parent" and push separately:** P12 `_386e…` (19:57:07Z), P13 `_3d48…` (20:03:05Z), P11 `_7fd3…` (26 Dec 08:33:12Z). Are they live on Vrbo?
- **P13 3090701 is a child of 3064856 for DSOs** (log `parent_listing_id`). This is why the twins match on 11-25 Jan (H1). Question: is the parent link intended?
- Same coordinates: P13 3064856 / 3090701 are one flat (policy); EW13 / EW19 are two flats at 51.534603, -0.0905508 (carried).
- P03 is priced via Channex (`confidence: check`).
- `_unmatched`: the three Marylebone Vrbo ids are absent from PriceLabs. The 7 id_map `pricelabs_other` ids are no longer in PriceLabs (a-tidy).
- P15-P19 have no PriceLabs listing (t-unmapped). SEG, EW13 and EW19 are in PriceLabs but not in id_map (a-tidy).
- **1455 (unsynced Barking Airbnb copy), day 58:** no PriceLabs listing, so PriceLabs can't close it (t-p04-doublebook).

**M6. Min / base vs the info pack** (`/home/user/seeker-social/seeker-estates/build/properties.py`, last commit 3 Nov 07:42Z; out of date). No change since yesterday.
- Min ("low") differs only on P14: 536 vs 400.
- Base differs on P01 253 / 230, P04 200 / 220, P05 580 / 455, P06 357 / 340, P09 176 / 160, P11 286 / 260, P12 299 / 270, P13 270 / 235, P14 565 / 475.
- The pack's "high" is a seasonal range, so it was not compared with the PriceLabs max. P20, SEG, EW13 and EW19 are not in the pack.

**M7. Overrides that pin prices or floors** (DSOs read live on P20, SEG, P05, P12, P13 3064856)
- All DSOs are percentages; there are no fixed prices.
- Pins:
  - P05 29 Dec +300% min 1 (£1,788)
  - EW13 3 Jan +20% min 1
  - P12 27 Dec +15% min 1
  - P14 floor £536
  - P06 floor £200 (not binding today)
- Long-running cuts still live:
  - SEG 4 Jan-28 Feb -4%
  - P12 15 Jan-28 Feb -5%
  - P13 1-28 Feb -5%
  - P20 1-28 Feb -2% min 4, 10-14 Jan -6%, 15-27 Jan -8%, 3-7 Jan -10%
  - P05 1-28 Feb -2%
- **P20 26 Dec +100% min 1 has lapsed** (date passed; a-reyhan-0912 moot).

**M8. `listing_data` occupancy changes since 26 Dec, classified**
- **Sale:**
  - SEG next_30 83% -> 93% (29 Dec-1 Jan) at 06:53Z, **then 20% at 06:56Z (C1)**
  - P06 next_30 27% -> 53% and next_60 52% -> 67% (13-21 Jan, registered 19:57Z)
- **Window roll:**
  - P12 next_7 57% -> 71% (26-27 Dec open, 28 Dec-1 Jan booked = 5 / 7)
  - P11 86% -> 100% (26 Dec-1 Jan inside the existing stay)
  - EW13 next_7 43% -> 57% and next_30 83% -> 87% (25 Dec, unsold, out; 24 Jan, inside the 4 Jan-8 Feb stay, in)
  - P06 next_7 71% -> 86%
  - P04 next_30 40% -> 37%
  - P20 next_30 57% -> 53% (refreshed before its booking: C2)
  - P13 30% -> 27%, P05 60% -> 57%
- **P12, P11, EW13 sold 26 or 27 Dec?** Not per PriceLabs:
  - P12: 26-27 Dec open at 19:56Z.
  - EW13: 27-28 Dec open at its 26 Dec 07:43:07Z refresh. It has not been refreshed since, so a later sale (the 27 Dec arrival in ctx) would not show. Smoobu GET NOT CHECKED.
  - P11: already booked 26 Dec-2 Jan.
  - `reservations.csv`: no new P11 or P12 booking.

### Morning wave check (one `get_listing_data` call, my last call, about 07:01Z; evidence only)
- **Today's job so far, no save at any level** (no log entry after 26 Dec 19:57:03Z):
  - P02 00:11:54, P03 05:16:47
  - EW19 06:31:54, P04 06:32:51, P08 06:38:57, P14 06:52:31 (all in the 06:53Z snapshot)
  - **SEG 06:56:50** (refresh 06:56:49; 23h23m31s after 26 Dec 07:33:19; occupancy collapse, C1)
  - **P07 06:57:47, P10 06:58:01, P01 06:58:05, P09 06:58:11** (23h56m44s-23h56m51s after 26 Dec)
- **Not yet pushed today at read time:**
  - P12 19:56:13, P13 x2 19:56:36 / 37, P05 19:57:01, P06 19:57:25 (the 26 Dec save pushes)
  - P20 07:25:21 (does not have the 17-22 Jan booking)
  - P11 07:43:06, EW13 07:43:08
  - Vrbo P11 08:33:12, Vrbo P12 19:57:07, Vrbo P13 20:03:05, P02 Vrbo 24 Feb 2026
- **Start times:** 24 Dec 07:16:27Z, 25 Dec 07:31:28Z, 26 Dec 06:44:22Z, **27 Dec 06:31:54Z**. The job order matches 26 Dec (EW19, P04, P08 first; P07, P10, P01, P09 after the P14 / SEG pair).
- **Read coincidence:** I did not read P07, P10, P01, P09, P04, P08, EW19 or P14 today, yet they were pushed. My PriceLabs reads today were logs, DSOs (P20, SEG, P05, P12, P13) and P20 prices; exact call times not recorded (all before 07:00:05Z). Evidence against read-triggered pushes; other agents' call times NOT CHECKED.

```json
{"findings":[
{"ref":"3588993","severity":"critical","finding":"SEG: get_listing_data ~07:01Z shows next_7 100->86%, next_30 93->20%, next_60 47->10% after a 06:56:49Z refresh / 06:56:50Z push (after the 06:54Z snapshot). Snapshot had 3-23 Jan Booked (21 n, booked 10 Dec, PriceLabs ADR £151.93; 21 x £151.93 = £3,190.53); 20% fits only 27 Dec-1 Jan booked, so PriceLabs now treats 3-23 Jan as open and has pushed prices for them. Cause (cancellation / changed reservation / sync fault) NOT CHECKED: Smoobu GET and PriceLabs calendar now","source":"get_listing_data 27 Dec ~07:01Z; raw/prices_3588993.json; raw/listing_data.json"},
{"ref":"P20","severity":"critical","finding":"Airbnb 17-22 Jan (made 26 Dec) not in PriceLabs: live 17-21 Jan open £196/£194/£205/£214/£213 = £1,022, last refresh 26 Dec 07:25:20Z. Paid £868.70 room = 0.8500 x £1,022 exact (0.717 of uncustomized £1,212; PriceLabs took -£190 = DSO -8% 23 Dec 21:02:52Z + ~-8.6% engine). 5 nights, lead 22 days: the 15% (£153.30) is not explained by policy (P20 last-minute 0-14 d): a-airbnb-rules. 16 Jan now a 1-night orphan £213 min 3 (kpi_pack gaps)","source":"get_listing_prices 3547481 14-24 Jan; reservations.csv; get_listing_date_overrides 3547481; kpi_pack"},
{"ref":"P05 P13","severity":"high","finding":"Reyhan's login 26 Dec 19:56:12-19:56:41Z (one IP address on one login): P05 4-9 Jan -8% -> -10% min 3 (£2,168 -> £1,995, -£173) and 12-31 Jan -10% min 3 (open 21-28 Jan £2,800 -> £2,777); P13 3064856 8-9 Jan and 15-31 Jan -8% min 3, copied from parent to 3090701 and Vrbo (15-31 Jan £2,969 -> £2,878 / £2,930 -> £2,844). Conflict with a-reyhan-2012 (P05 0%) and a-reyhan-1612 (P13 15-20 Jan 0% / -1%, twins distinct): confirm or revert. Twins identical on 15 open nights 11-25 Jan (policy: never identical)","source":"get_user_logs listing; get_listing_date_overrides 3166592 / 3064856; raw/prices_*.json 26 vs 27 Dec"},
{"ref":"P06","severity":"high","finding":"13-21 Jan booking registered in PriceLabs at 26 Dec 19:57:24Z (21 s after Reyhan's 19:57:03Z 26 Dec +15% min 1 save), ~31 h after it was made; P06 skipped the 26 Dec automatic job (push interval 31h29m59s). PriceLabs ADR £107.38 = Smoobu £128.86 / 1.20. Engine then +£450 on 19 open nights (11-12 Jan £200 -> £240/£241; 21-25 Jan -> £263/£283/£275/£262/£246); 0 nights at £200 (was 5). Unsellable now: 10 Jan min 4 run 3 (£205), 11-12 Jan min 3 (£240/£241), 29-30 Jan min 4 (£249/£248). Numbers only","source":"raw/prices_3288517.json 26 vs 27 Dec; get_user_logs; raw/listing_data.json"},
{"ref":"3588993","severity":"high","finding":"SEG New Year 29 Dec-1 Jan sold (booked 26 Dec), registered at 26 Dec 09:56:41Z refresh, pushed only 27 Dec 06:56:50Z; PriceLabs ADR £334.53 x 4 = £1,338.12 (if net of 20% as on P06, about £1,605.74, estimate) vs £2,251 at 26 Dec prices; 2 Jan not in the stay: 1-night orphan £400 (was £504) min 2; t-scott-ellis-2011 29 Dec -5% not applied (moot). Smoobu paid NOT CHECKED","source":"raw/prices_3588993.json; get_listing_date_overrides 3588993; raw/listing_data.json"},
{"ref":"P12 P06 P02","severity":"high","finding":"Refresh rule day 40: 16/19 pass the interval (26 Dec: 8/19). P12 31h30m12s and P06 31h29m59s (missed the 26 Dec job; pushed only via Reyhan's 19:55-19:57Z saves), P02 24h00m10s; Vrbo P12 31h30m42s, P13 33h33m31s. SEG refresh 09:56:41Z not pushed until 06:56:50Z. Job start 27 Dec 06:31:54Z (26 Dec 06:44:22Z). At ~07:01Z all 19 under 24 h; P20 due 07:25:21Z, P11 07:43:06Z, EW13 07:43:08Z","source":"raw/listing_data.json 26/27 Dec; get_listing_data ~07:01Z"},
{"ref":"Portfolio","severity":"high","finding":"Logs since 26 Dec 07:00Z: 11 listing entries, all Reyhan's login, one IP address, 26 Dec 19:55:46-19:57:03Z (P12 27 Dec +15% min 1; P13 8-9 & 15-31 Jan -8%; P05 4-9 & 12-31 Jan -10%; P06 26 Dec +15% min 1); 0 group, 0 account. Waves: (a) 26 Dec 07:00:57-07:43:08Z automatic; (b) 19:56:13-20:03:05Z person (20-81 s after saves; Vrbo P13 6m49s); (c) 27 Dec 00:11:54-06:58:11Z automatic. Proposals not applied: P11 3-14 Jan -5% (still -10%, £1,765), EW13 28 Dec min 1 (min 2, £270), P11 30/31 Jan min (3/3), SEG 29 Dec -5% (moot), a-p12-hold, a-discount-cut (deeper on P05/P13), t-feb-compression-2312 (P05 17-18 Feb £402/£401; P13 15-16 Feb £181/£181, £175/£175; 20 Feb £189/£182); t-p13-monthly25-0512 and 1455 not visible in PriceLabs. Applied: P14 £536 now in Smoobu (60/60 equal)","source":"get_user_logs listing/group/account; raw/prices_*.json; prices.csv"},
{"ref":"P05 P13 P03 P12","severity":"high","finding":"Unlogged engine 26 -> 27 Dec outside saved ranges: P05 -£306 (29 Dec blocker £1,979 -> £1,788; 10 Jan £402 -> £341); P13 3064856 -£77 (3-7 Jan -£9 to -£11/n under unchanged -8%), 3090701 -£50 (10 Jan £153 -> £174), twins 3 Jan £149 vs £179; P06 +£450; P03 -£100; P20 -£37; P11 -£30; SEG +£33; P12 +£17 (10 Jan £177 -> £198 under unchanged -10%)","source":"raw/prices_*.json 2026-12-26 vs 2026-12-27"},
{"ref":"Portfolio","severity":"medium","finding":"Sync: 0 nights over £2 on every verifiable listing (P14 fixed); unverifiable on 3090701, SEG, EW13, EW19, P03. Floor: P14 60/60 at £536 (special setup), all others 0 at min/max. Avg open price 28 Dec-26 Jan vs P50 (26 Dec market.csv): P11 -45.3%, P06 -43.7%, P04 -28.9%, P13 -25.3%/-20.8%, P05 -19.6%, P20 -17.3%; bases EW +70.5%, P12 +45.9%","source":"prices.csv; kpi_pack; raw/prices_*.json; data/snapshots/2026-12-26/market.csv"},
{"ref":"Portfolio","severity":"medium","finding":"Unsellable arrivals: P06 10-12 Jan, 29-30 Jan; P20 16 Jan, 7 Jan, 30 Jan; SEG 2 Jan; EW13 28 Dec; P11 30-31 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; P04 13-14 Jan (3-night rule). Min 4+ inside 2 months: P04 25, P14 24, P20 19, P05 16, SEG 13, P13 9 each, P06 8, EW13 4; 25 Feb min 3-4 vs policy 5","source":"raw/prices_*.json; kpi_pack gaps"},
{"ref":"P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 1455","severity":"medium","finding":"23 listings push on, none hidden; P02 Vrbo last push 24 Feb 2026 (306 d); Vrbo copies inherit every save; 3090701 is a DSO child of 3064856 (identical twins 11-25 Jan); _unmatched Marylebone Vrbo ids and 7 pricelabs_other ids absent; SEG/EW13/EW19 not in id_map; P15-P19 no listing; 1455 day 58 has no PriceLabs listing","source":"get_listing_data; get_user_logs; data/id_map.json"}
],
"gaps":["SEG 3-23 Jan status after 06:56:49Z not re-read (get_listing_data was the last call by rule); Smoobu GET NOT CHECKED","27 Dec (tonight) not in prices files: P12 27 Dec price after +15% NOT CHECKED","No market.csv for 27 Dec; 26 Dec file carried; get_listing_neighborhood_market not called","180-night floor/ceiling NOT CHECKED (60-night files)","last_date_pushed keeps only the latest push: intervals are upper bounds","SEG and P20 paid amounts per Smoobu NOT CHECKED; PriceLabs ADR basis (net of 20%) is an inference from P06","EW13 27 Dec arrival not visible in PriceLabs (last refresh 26 Dec 07:43:07Z); Smoobu NOT CHECKED","No Smoobu column for 3090701, SEG, EW13, EW19","Customizations (OBA, Booking Recency) not read today; DSOs not re-read on P04, P06, P11, EW13, EW19","Previous DSO value on P13 8-9 Jan not in the log","Airbnb Monthly (t-p13-monthly25-0512) and 1455 not visible in PriceLabs","Pack 'high' column is a seasonal range: max not compared","Other agents' PriceLabs call times NOT CHECKED"]}
```

Data gaps:
1. SEG 3-23 Jan was not re-read after the 06:56:49Z refresh, because `get_listing_data` had to be my last call. Smoobu GET NOT CHECKED.
2. 27 Dec (tonight) is not in the price files, so the P12 27 Dec price after +15% is NOT CHECKED.
3. There is no `market.csv` for 27 Dec; the 26 Dec file was carried. `get_listing_neighborhood_market` was not called.
4. The 180-night floor/ceiling share is NOT CHECKED: the files cover 60 nights.
5. `last_date_pushed` keeps only the latest push, so every interval is an upper bound.
6. What SEG and P20 paid per Smoobu is NOT CHECKED for SEG (it is not in `reservations.csv`). Reading PriceLabs ADR as net of 20% is an inference from P06.
7. The EW13 27 Dec arrival is not visible in PriceLabs (last refresh 26 Dec 07:43:07Z); Smoobu NOT CHECKED.
8. No Smoobu column for 3090701, SEG, EW13, EW19.
9. Customizations (OBA, Booking Recency) were not read today. DSOs were not re-read on P04, P06, P11, EW13 or EW19 (no log entry on them).
10. The previous DSO value on P13 8-9 Jan is not in the log.
11. The Airbnb Monthly discount (t-p13-monthly25-0512) and 1455 are not visible in PriceLabs.
12. The info pack's "high" column is a seasonal range, so the PriceLabs max was not compared.
13. Other agents' PriceLabs call times are NOT CHECKED.
