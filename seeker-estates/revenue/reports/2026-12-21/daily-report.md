# Seeker Estates - Daily revenue report, 2026-12-21 (Monday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-21/kpi_pack.json` and `kpi_summary.md` (headline last 30: 158 n / £34,649.41 / 37.6% / ADR £219.30 / RevPAR £82.50; **10 check lines failing, 9 yesterday**: P04 "PriceLabs = Smoobu" (4 nights) is the new one; paid-vs-price on P04, P06, P13, P20; "not in PriceLabs" on P15-P19).
- All seven sections in `reports/2026-12-21/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-20/daily-report.md` (yesterday), the dashboard action list (21 Dec, before this step: **65 open**), the full id list (**192 ids**), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18, 19, 20 and 21 Dec are available** (nothing older). Day-over-day figures are true file diffs: `reservations.csv` 20 -> 21 Dec gains one row (the new P04 Airbnb booking) and loses one P13 2025 Booking.com record that aged out of the 365-day window (724 -> 724 rows; occupancy); `prices.csv` 20 vs 21 Dec compared on the 22 Dec-18 Feb overlap (pricelabs, market, comp sections).
- Today's `market.csv` (10 rows, now incl. EW19) was written by market; `comps.csv` (comp-west 1,853 + comp-central 2,134 + comp-east 874 rows) and `channel_checks.csv` (27 Airbnb rows) were written by the agents after the kpi_pack was built, so the pack still lists all three as missing: ARI, RGI and price percentiles are null in the pack.
- **`prices.csv` today starts 22 Dec.** Tonight (21 Dec) comes from the Smoobu live pull (occupancy, channel) or PriceLabs `final_price` (market, comp-east), marked as such.
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" and "adults" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- P02/P03/P07 blocks are intentional: numbers only. **P06 is listed under `intentional_blocks` with no date; its Smoobu block still starts 4 Jan 2027, so 21 Dec-3 Jan counts as inventory and the reopening stays with you as "confirm or revert" (day 13).** P14 gets numbers only (special setup).
- P13 is one flat (3064856 + 3090701). **The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). Reyhan's 21 Dec copy-from-parent keeps them identical on 15 open nights (6-20 Jan)** (pricelabs); row 14 makes them differ again.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** Reyhan's 22-23 Dec min 2 is now moot (sold). No min 1 or 2 is proposed on any P04 night. **The unsynced copy 1455 accepts 2-night stays (comp-east): that breaks the rule on a listing PriceLabs cannot reach (row 2).**
- **`darts_override_24oct`: not re-raised.** Reyhan removed the 23-25 Dec +5% on 21 Dec 00:15:42Z; the call in conflict 1 rests on the market and comps and only asks you to record the scope of the darts override.
- Not raised again: the Booking.com +15% markup and derived plans (only whether +15% is live); Visibility Booster; 15% weekly / 20% monthly stay discounts (only gaps beyond them: the EW long stays pay 0.68, not 0.80; P13 3064856 Monthly 25%); Booking.com promotion stacking (size only); P20 max 4 guests (the capacity-6 display stays confirm or revert).
- **Handbacks: P01 (from 21 Dec), P08, P09, P10 out. P12 after 13 Dec per policy, shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion. **Reyhan's edits that conflict with a standing decision or with the evidence go to you as "confirm or revert"; the ones that follow the evidence are recognised as such** (section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:** new price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. Live price = PriceLabs `price` in `prices.csv` 21 Dec (= Smoobu on every mapped open night except P04 4-5 / 20 Jan / 19 Feb, which are unpushed engine moves). Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`) as run by the comp sections. Any override is stated with its reason. Per-night results are in the rows.

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)". **One record suggests Smoobu displays UTC+1** (P11 block: PriceLabs `cancelled_on` 11:18:11Z vs Smoobu `modifiedAt` 12:18:10; occupancy). Where it matters it is said: the P04 booking at 13:49 (Smoobu) is about 12:49Z, so it came **about 1 h 27 m** after the 11:22:31Z P04 push (channel's "2 h 27 m" reads the Smoobu time as UTC).

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-21 Dec are in the container; nothing older. Smoobu availability changed only on P04 21-23 Dec (sold) and P20 26 Dec (blocked). Min stay changed on EW19 21 Dec (2 -> 1), EW13 21-23 Dec (2 -> 3) and 28 Dec (6 -> 2), P12 23 Dec (2 -> 3) and the 18 Feb edge (occupancy).
2. **One booking since 20 Dec: P04 Airbnb 21-24 Dec, 3 n, room £343.48 (£114.49/n), created 20 Dec 13:49 (Smoobu), lead 1 day.** It is the **first Airbnb booking anywhere since 17 Dec and the first mapped booking since 15 Dec.** No cancellation. Three Smoobu "Blocked channel" records were created on 20 Dec (authors not in the data): **P04 20-21 Dec** (13:50 Smoobu, one minute after the booking: 20 Dec was blocked, not sold), **P20 26-27 Dec** (12:17 Smoobu) and **P11 25-26 Dec** (created 12:16, cancelled 12:18 Smoobu: no net effect). One P13 Booking.com record (22-27 Dec) was touched at 22:56:36 (Smoobu) with no field change.
3. **The ctx21 "nightly wave" (21 Dec 00:12-00:19Z) was Reyhan's second session, not the nightly sync.** pricelabs, market, comp-central, comp-west and comp-east agree: each live listing pushed 31-49 s after its own save. Only P02 (00:12Z) and the blocked / pinned units were pushed by the scheduled wave (section 4).
4. **Reyhan's log: 40 listing entries, 28 saves, two sessions** (20 Dec 11:18:45-11:24:27Z and 21 Dec 00:15:19-00:18:27Z); group and account logs 0. Sections counted the same log on their own listings (comp-central 16, comp-east 10, comp-west 4, channel 3 on P04). **pricelabs' 40 / 28 is used** (it lists every save with time and listing). **Two different IP addresses on one login, the eighth day.**
5. **Timing note (inference, not proof):** the P20 26-27 Dec block (about 11:17Z) and the P11 25-26 Dec block (about 11:16-11:18Z) were made in Smoobu one to two minutes before Reyhan's PriceLabs session started at 11:18:45Z, if Smoobu runs at UTC+1. Who made them is NOT CHECKED.
6. **Process:** every PriceLabs call went out read-only, one per message (pricelabs 8, market 11, comp-west 7, comp-east 5, comp-central 2, channel 1, occupancy 1). No write, sync, refresh or nudge tool was used. **Booking.com live: AWS WAF challenge at 07:00:56Z (channel); not retried, not bypassed.** Vrbo refused by the proxy (403); Agoda not tried; Direct has no URL. **No duplicate SEG / EW comp rows today:** comp-east left Scott Ellis and Eagle Wharf to comp-central (yesterday's double coverage is resolved).
7. **Smoobu pagination fault, day 25:** the full pull returned 926 rows / 923 unique ids; month pulls recovered the rest; every affected record is outside every window (occupancy).

## 1. Overnight: one booking (P04 Airbnb 21-24 Dec); Reyhan's two sessions explain every live push

| Change | Detail | View |
|---|---|---|
| **P04 Airbnb 21-24 Dec** (created 20 Dec 13:49 Smoobu, about 12:49Z) | 3 n, room **£343.48 = £114.49/n**, cleaning £142, commission £75.25 (15.5%); fills the 21-23 Dec gap; **P04 now booked every night 21 Dec-3 Jan** | row 3 (paid 0.765) |
| Reyhan, 20 Dec 11:18:45-11:24:27Z and 21 Dec 00:15:19-00:18:27Z | 40 entries / 28 saves on P12, P05, P04, SEG, EW13, EW19, P11, P13 x2, P06; **21 of 28 cut a price or deepen a discount** (about -£766 day-on-day on the saved ranges, save plus engine) | section 2 |
| PriceLabs engine, no log | **P05 February -£268 on 11 n; 29 Dec blocker 2,390 -> 2,217; SEG -£179; 3090701 -£81; EW13 -£72**; rises P04 / P11 4-5 Jan, P20 19 Jan | section 5 |
| Smoobu blocks (authors not in data) | **P20 26-27 Dec blocked** (the +100% orphan night is off sale; Airbnb does not offer it); P04 20-21 Dec blocked; P11 25-26 Dec created and removed | rows 11, 12 |
| P06 24-26 Dec | **Smoobu £1,092 = PriceLabs £1,092** after the 00:17:09Z push (Reyhan's 25-26 Dec +10% -> +5% save); yesterday's £1,142 vs £1,213 mismatch is gone | section 7 |
| 1455 (unsynced P04 copy) | still sells **2-5 Jan £599.41 incl. cleaning** over the booked 2-3 Jan, identical to 18-20 Dec; also accepts 2-night stays | row 2 |

- **Lapsed unsold, 20 Dec (handback-aware): P14 £565.** P04 20 Dec was blocked, not lapsed. Continuing adds P12 £215. **Unmapped, all unsold: Scott Ellis £368 (min 1 applied, +10%), EW19 £180, EW13 £184.**
- **Tonight (21 Dec) open at 06:56Z:** mapped P05 £1,952 (min 1, +300% gap-blocker) and P14 £565; continuing adds P12 £215 (min 3). **Unmapped: EW13 £178 (min 3, 21-28 Dec run; N1 compressed tonight) and EW19 £200 (min 1, gap fill applied; Airbnb room £160.00, 0.80).**
- **Orphans:** 0 mapped and 0 unmapped orphan nights between bookings in the next 60 (occupancy). **Unsellable arrivals** (a one-night run with min 2+; pricelabs M4): **EW13 28 Dec, SEG 2 Jan, P11 25 Dec, P20 7 Jan and 30 Jan, P05 11 Jan, 28 Jan and 5 Feb (P05 27 Jan is min 3 on a 2-night run), P12 27 Dec (handback), P06 26 Dec (numbers only)** (row 21).

## 2. Reyhan's 20-21 Dec sessions: 40 log entries, 28 saves (new id a-reyhan-2012)

**Source:** pricelabs (activity log, H2, push table); market §2; comp-central "Overnight"; comp-east "What changed"; comp-west P13; channel §1. `get_user_logs` listing: **40 entries, all Reyhan: session 1, 20 Dec 11:18:45-11:24:27Z (21 entries: 16 saves + 5 Vrbo copies); session 2, 21 Dec 00:15:19-00:18:27Z (19 entries: 12 saves + 7 copies).** No base, min or max change. **Two different IP addresses on one login, alternating inside both sessions (eighth day).**

**Login question (for you; no names or addresses needed): does anyone else use Reyhan's PriceLabs login?** NOT CHECKED, eighth day.

| Save (Z) | Listing | Saved (was) | Effect on open nights (`prices.csv` 20 -> 21 Dec) | Evidence | Verdict (one call) |
|---|---|---|---|---|---|
| 20 Dec 11:21:17-24, then **21 Dec 00:16:18 / :22** | **P05** | **4-9 and 12-31 Jan -5% -> -8% min 3**; 10-11 Jan -5% min 2 | 4-11 Jan **-£187**, 21-28 Jan **-£267** (12-20 Jan booked); total **-£454** | comp-central: January **P25-P75 -> P0-P67 kept**; quality line **+9.6%** (4.74 (42) vs 4.50 (17)); market: **SJW January 26.7%, +3.7 vs STLY, the strongest January submarket**; P05 above the mixed P50 on all 16 open nights but **open January mean £376 vs 4-BR P50 £569** | **Revert (row 7): 0% on 4-11 and 24-28 Jan, -5% on 21-23 Jan** |
| 20 Dec 11:22:09 | **P04** | **1-28 Feb -2% -> -5% min 4** | 1-17 Feb -£3 to -£4/n (**-£56**) | comp-east: 5-9 Feb **P20 / -13.5% vs comp median (n 5); supported range starts at -2%**; market: **Barking 18-19 Feb 20.2% vs 6.9% fortnight (+15.3 / +14.0 vs STLY)**, the only Barking compression in February | **Revert (row 9): -2% on 1-17 Feb, +5% on 18-19 Feb; min 4 kept** |
| 20 Dec 11:21:56 / 11:22:02 | P04 | 22-23 Dec -7% -> -10% min 2; 20-21 Dec -10% -> -12% min 3 | **sold in the new 21-24 Dec stay**; cost on that stay **-£16.07 room** vs the 06:57Z rate (channel) | `min_stay_rule` (min 2 for the fourth time) | **Moot (sold / blocked). Recorded only** |
| 21 Dec 00:15:57 / 00:16:02 | **P13** (3064856, copied to 3090701 and Vrbo) | **3-7 and 10-14 Jan -8% min 2** (3-4 Jan none; 5-7 / 10-14 Jan -5%) | 3064856 3-7 Jan +£6 net (engine OBA swing on 5 Jan: 162 -> 185), **10-14 Jan -£30**; 3090701 -£5 / -£30; **twins identical on 15 nights** | comp-west: same-id comps flat (-0.6%); 10-13 Jan **P25 / -18.7%** (-4.0% vs same-id), under the quality line; 3-6 Jan P62 after the engine swing; market: SB January +0.6 vs STLY, all 29 open nights under mixed P50 | **10-14 Jan revert (row 14); 3-7 Jan hold today's level on 3064856, 3090701 to -5% so the twins differ** |
| 20 Dec 11:23:26, then **21 Dec 00:17:59** | **EW13** | 20-23 Dec -8% min 3, then **21-23 Dec -12% min 3** (-5% min 2) | 22-23 Dec 180 / 186 -> **176 / 181**; tonight 178 (`final_price`) | market: **N1 tonight 62.9% vs 49.1% fortnight (+3.5 vs STLY): compressed**; comp-central `recommend(0.00, 0.53)` **fix-listing 0%**; **min 3 removes the 22-24 Dec 2-night stay** (our card absent) | **Revert (row 6): 0%, 22-23 Dec min 2** |
| 21 Dec 00:17:13 / 00:17:21 | **SEG** | **31 Dec +20% -> +10% min 3; 1-2 Jan -2% -> -5% min 2** | 31 Dec 746 -> **714**; 1 Jan 554 -> 613 (engine +£59), 2 Jan 543 -> **508**; NYE run £3,190 -> £3,205 | market: NW8 31 Dec 67.5% vs 50.7% (+5.0), 1 / 2 Jan +8.9 / +8.2 vs STLY, "cuts not supported"; comp-central: 31 Dec-3 Jan P33 / -12% rated, 1-3 Jan P40 / -51% band | **Revert (row 8): 31 Dec +20%, 1-2 Jan 0%** (conflict 3) |
| 21 Dec 00:15:42 | **P11** (+Vrbo) | **23-25 Dec +5% -> 0% min 2** | 240 / 240 / 249 -> **230 / 229 / 236 (-£34)** | market: Camden 23-25 Dec 50.4% vs 54.5%, **25 Dec -15.1 vs STLY**: "0% fits the market"; comp-central: list still **P100 / +29% kept (n 2), P92 / +39% wider (n 13)**, `recommend` hold; pricelabs: against `darts_override_24oct` | **Recognise 0% (conflict 1)**; record the scope of the darts override (row 19) |
| 21 Dec 00:16:37 | P06 | 25-26 Dec +10% -> +5% min 2 | 404 / 434 -> 357 / 381 (incl. engine) | policy `intentional_blocks` | **Numbers only.** It also triggered the push that closed the 24-26 Dec mismatch |
| 20 Dec 11:18:45-11:19:18, then 21 Dec 00:15:19 / :24 | **P12** (+Vrbo) | 20-22 Dec -10% -> -15% -> **-20% min 3**; 23-25 Dec -> +10% -> **+2% min 3**; 26-27 Dec 0% min 2; **10-14 / 17-21 Jan -3% -> -5%** | **-£90** on saved nights (22 Dec 228 -> 211; 10-14 Jan -£32; 17-21 Jan -£46) | policy `handbacks.P12` | **5th and 6th post-handback overrides: with the handback (row 1)** |
| 20 Dec 11:23:56 | EW13 | **3 Jan +10% -> +20% min 1** | **151 -> 184 (+£33)** | a-eaglewharf-0212 asked +21%; comp-central P89 / +47% wider (cleaning-led 1-night card) | **Recognise (applied in substance)** |
| 20 Dec 11:23:35 | EW13 | 28 Dec min 6 -> **2** (0%) | 262 -> 273 (engine) | gap fill asked min 1 (29 Dec is a check-in) | **Recognise the step; finish to min 1 (row 6)** |
| 20 Dec 11:24:27, then 21 Dec 00:18:27 | EW19 | 20-21 Dec -10% min 2, then **21 Dec +5% min 1** | tonight £200 (Smoobu; was £208); on Airbnb at £160.00 room | gap fill (t-gapfill-2012); market: N1 compressed tonight, over P50 192 | **Recognise (min 1 done; +5% fits the compressed night)** |
| 20 Dec 11:22:33 / :47 | SEG | **20 Dec +15%, then +10% min 1** | past night; Smoobu £368, min 1; **did not sell** (occupancy) | t-seg-bcom-1812 asked min 1 at 0% | **Recognise min 1; night passed unsold** |

- **Net: 21 of the 28 saves cut a price or deepen a discount** (pricelabs): about **-£766** day-on-day on the saved ranges (P05 -£454, P06 -£100, P12 -£90, P13 -£59, P04 -£56, P11 -£34, SEG -£8, EW13 +£35; save plus engine). **Against your direction on P05, P04 February, P13, EW13 and SEG.**
- **Yesterday's proposals:** **a-reyhan-1912 not reverted** (P04, P12, EW13 and P05 went deeper; P04 January -10% and P20 3-7 Jan -5% still live). **a-p04-dec-0912:** the 20-23 Dec items are moot (sold); January unchanged at -10%; February cut further. **a-eaglewharf-0212 partly applied** (3 Jan +20%, EW19 21 Dec min 1, EW13 28 Dec min 2). **t-seg-bcom-1812:** 20 Dec min 1 applied at 11:22:47Z (at +10%), unsold; the night has passed.
- **What this does to older Reyhan items:** a-reyhan-1712 (P04 22-23 Dec sold; EW13 3 Jan and SEG 31 Dec re-saved; EW19 30 Dec recognised), a-reyhan-1512 (P12 23-27 Dec and P06 25-26 Dec re-saved; P04 22-23 Dec sold) and a-reyhan-1412 (P05 January re-saved at -8%; SEG 29-30 Dec carried in t-scott-ellis-2011) have **nothing live that is not now in a-reyhan-2012 or another open row: closed as done (superseded / moot)**.

## 3. P12 Mile End: post-handback day 18, still on sale (CRITICAL)

**Source:** occupancy (P12); pricelabs C2; channel §6; comp-east Priority 2; market §1, §3a.

- **Policy: last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block.** Day 18 undecided. Owner agreement NOT CHECKED.
- **Open inventory (one calendar):** pricelabs **51 open nights, £10,619** (22 Dec-19 Feb; Smoobu = PriceLabs on all 51) + tonight £215 (Smoobu, min 3) = **52 n / £10,834**. occupancy (continuing, next 30): **21-27 Dec 7 n £1,780** (min 3 on 21-23 Dec) and **6-19 Jan 14 n £2,639**.
- **On sale on Airbnb 1414703602412646285:** channel 21-24 Dec room £584.80 (0.85, lead 0), 24-27 Dec £617.34, 10-13 Jan £419.98 (0.765); comp-east: bookable on 14 of 18 stays. The Vrbo copy received every DSO (pushed 00:22:37Z); public page NOT CHECKED. Booking.com NOT CHECKED (WAF).
- **Reyhan's 5th and 6th post-handback overrides** (section 2): -£90 on the saved nights. **27 Dec (£285, min 2) is a one-night run before the 28 Dec check-in.**

| View | Next 30 (21 Dec-19 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | -10 n / -£2,090.69 / **-53.0%** | 21-27 Dec £1,780; 6-19 Jan £2,639 |

- **Decision (row 1, critical, day 18): (A) handed back:** close P12 everywhere from tonight except the booked 28 Dec-5 Jan (Smoobu "Blocked channel" on 2699998; Airbnb calendar; Booking.com calendar; stop the Vrbo copy's push and close it on Vrbo). Reyhan's P12 DSOs become moot. **(B) continuing:** update `policy.json handbacks.P12`, then row 23.
- **If continuing (comp-east, 21 Dec):** Christmas is now inside the supported ranges on every bookable stay (23-26 Dec band P45, 24-27 Dec P40): hold, including Reyhan's 23-25 Dec +2%. **21-22 Dec min 3 -> 2** (min 3 removes tonight's 2-night stays and the only Tue-Thu stay). **6-9 and 8-11 Jan about +8%** (remove the -5% DSOs: P0 / -22% to -24% vs comps); **10-14 Jan -5% -> 0%** (Reyhan's new -5% not supported: 10-13 Jan range -0.5% to +17%); 15-18 Jan about +5%; **from 18 Jan hold the room** (the Airbnb 28-day layer already drops the card: 18-21 Jan card -8.2% on a room -5.9%). `recommend` 30 d raise +5% / 60 d fix-listing. Market: Mile End is the weakest submarket (21-24 Dec -10.2, 25 Dec-1 Jan -15.8, January -9.0 vs STLY).
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 34): strict rule fails the thirteenth night, 9/18

**Source:** pricelabs push table, C1, H1.

| Listing | Push (Z) | Push-to-push (upper bound) | Trigger |
|---|---|---|---|
| P07 / P09 / P10 / P01 | 21 Dec 04:53-04:54 | about 23 h 55 m | nightly - **pass** (blocked / handed back) |
| P08 | 21 Dec 05:31:20 | 23 h 54 m | nightly - pass |
| P14 | 21 Dec 04:42:25 | 23 h 56 m | nightly (pinned) - pass |
| P03 Channex | 21 Dec 03:02:29 | 23 h 53 m | nightly |
| P02 | 21 Dec 00:12:52 | **24 h 00 m 39 s** | nightly - **fail by 39 s** |
| P13 3064856 / 3090701 | 21 Dec 00:16:37 / :38 | 17 h 47 m | **Reyhan's save (00:16:02Z)** - pass |
| P05 | 21 Dec 00:16:57 | 17 h 32 m | **Reyhan's save (00:16:22Z)** - pass; its usual unlogged 06:44Z refresh did not happen |
| P12 / P11 / SEG / EW13 / EW19 | 21 Dec 00:15:55-00:19:12 | about 27 h 09 m recorded (the 20 Dec 11:2xZ save pushes are not visible) | **Reyhan's saves** |
| **P06** | 21 Dec 00:17:09 | **41 h 18 m** | Reyhan's save |
| **P04** | **20 Dec 11:22:31** | - | Reyhan's save; **refreshed 21 Dec 00:16:59Z but not pushed**; **crosses 24 h at 11:22:31Z today** |
| **P20** | **20 Dec 08:36:00** | - | **unlogged refresh 08:35:59Z**; no refresh since; **crosses 24 h at 08:36:00Z today** (34 open nights, £8,074) |
| P11 Vrbo copy | 20 Dec 09:08:27 | - | unlogged; **not pushed after Reyhan's 00:15:42Z copy** |

- **Strict rule (pushed by 07:00Z and under 24 h since the previous push): FAIL, thirteenth night: 9/18 on recorded data (at most 13/18 if the unseen 20 Dec 11:2xZ save pushes count).** **The nightly wave covered no live listing for the ninth night**: without Reyhan's 00:15Z saves no live listing would have been pushed overnight.
- **P04 is out of sync on 4 open nights (kpi_summary, pricelabs H1):** **4 Jan Smoobu £141 vs PriceLabs £148; 5 Jan £119 vs £148; 20 Jan £130 vs £123; 19 Feb £196 vs £166.** Smoobu holds PriceLabs' own last push (`user_price` = `last_price`); the engine's occupancy adjustment moved to 0% after the push. Cause: refreshed-not-pushed (or a push failure), not a DSO. **5 Jan sells £29 under PriceLabs until P04 is pushed.**
- **Recommendation (row 10, updated):** push P04 and P20 today (Sync Now); adopt the redefinition **with** "refreshed since 00:00Z"; raise with PriceLabs support: (1) the nightly wave covers only blocked / pinned units plus P03 (ninth night); (2) **P04 "refreshed but not pushed" at 00:16:59Z**; (3) the unlogged P20 08:35:59Z refresh and P11 Vrbo 09:08:27Z push; (4) why the P02 Vrbo copy (last push 24 Feb 2026) is still push-on. Until answered: batch DSO edits before 00:00Z.

## 5. Engine moves overnight (not edits): what to check

**Source:** pricelabs H3; market §2; comp-central "Engine moves"; comp-west P13 / P20. **The market was flat:** no period moved more than 3.6 points; bedroom P50s moved -£5 to +£1 (market). **No market move explains any of the cuts.**

| Listing | Move (open nights, `prices.csv` 20 vs 21 Dec, outside the saved ranges) | Cause | Check |
|---|---|---|---|
| **P05** | **February -£268 on 11 nights (2-17 Feb, about -6% each; 12 Feb 455 -> 428)**; 29 Dec blocker 2,390 -> 2,217 | February DSOs unchanged since 2 / 7 Dec (read live), so the engine; SJW February is +5.0 vs STLY: not market-driven. Customizations not read | 3166592 > Customizations (occupancy profile, Booking Recency); `reason` on 12 Feb |
| **SEG** | **-£179** (25 of 27 open nights down; 24 Jan-18 Feb -£3 to -£17 a night); NYE 30 Dec +£24 | Booking Recency ON (default 5% -> 15%, read 20 Dec); the slide continues beyond 30 days | 3588993 > Booking Recency off; `reason` on 29 Jan / 8 Feb |
| **3090701** | -£81 (30 of 36 down); 5 Jan 162 -> 202 | 5 Jan: OBA about -20% -> -5% (comp-west `reason` on 3064856) | P13 customizations |
| **EW13** | -£72 (8-17 Feb -£7 to -£15); 24-28 Dec +£4 to +£11 | **Occupancy profile Aggressive (-30% at 10% occupancy within 15 days) and Booking Recency ON, read live** (pricelabs) | 3593000 > Market Driven; recency off |
| P13 3064856 | -£29; 5 Jan 162 -> 185 (OBA swing) | as above | - |
| P06 / EW19 | P06 24 Dec -£21; EW19 30 Dec 354 -> 334 (-£20) | NOT CHECKED | - |
| Rises | **P04 4-5 Jan 118 / 117 -> 148 / 148** (OBA to 0%; unpushed); **P11 4-5 Jan +£25 each** (net +£31); **P20 19 Jan 215 -> 240** (lead-29 step); P20 26 Dec 514 -> 503 | engine | none (right direction) |

- **Unlogged cuts on open nights, summed here: £670** (P05 -£268, SEG -£179, 3090701 -£81, EW13 -£72, 3064856 -£29, P06 -£21, EW19 -£20), plus the P05 29 Dec blocker -£173. Yesterday £507.
- **18 Feb edge, again:** P11 -£37, SEG -£43, P20 -£27, P04 -£27 on the last night of yesterday's file: a file-edge artefact (pricelabs, market).
- **Forecasts scored (market): 19 Jan 5 of 6** (only 3064856 missed by £10). New forecasts for 20 Jan (estimates): P11 ≈150, P04 ≈116, P13 ≈171 both, P12 ≈180, P20 ≈222.

## 6. Scott Ellis Gardens (3588993, unmapped): 20 Dec unsold; NYE cut by Reyhan; offer day 30

**Source:** occupancy; pricelabs; channel §4; comp-central SEG; market §2, §3a.

- **20 Dec did not sell.** Min 1 was applied (Reyhan, 20 Dec 11:22:47Z, at +10%; Smoobu £368). The 21-26 Dec Airbnb stay is in place. Next 30 **25/30 = 83.3%, £5,761.97** (window roll); next 60 48.3%. **No Scott Ellis Airbnb booking for 22 days (last 29 Nov).**
- **NYE run (open 29 Dec-2 Jan, min 4 / 4 / 3 / 2 / 2): 693 / 677 / 714 / 613 / 508 = £3,205** (yesterday £3,190). Reyhan cut 31 Dec +20% -> +10% and 1-2 Jan -2% -> -5% at 00:17Z.

| Stay | Airbnb card /n (comp-central) | Rated wider (n) | 3-bed band incl. unrated (n) | Market (list room) |
|---|---|---|---|---|
| 29 Dec-2 Jan | **£526.75** | P0 / -4% (1) | P14 / -27% (7) | over P75 on 5 of 5; NW8 NYE 67.5% vs 50.7% |
| 29 Dec-3 Jan | £494.60 | P0 / -9% (1) | P10 / -25% (10) | |
| 31 Dec-3 Jan | £495.67 | **P33 / -12% (3)** | P22 / -29% (9) | 31 Dec £714 vs fortnight £512.0 |
| 1-3 Jan | £486.50 | P100 / +1% (1) | P40 / -51% (5) | NW8 1 / 2 Jan +8.9 / +8.2 vs STLY |

**SEG NYE, one call (comp-central +10% / +£321 list vs market hold at £3,205): revert Reyhan's two cuts, nothing more: 31 Dec +10% -> +20% (714 -> 779), 1-2 Jan -5% -> 0% (613 / 508 -> 645 / 535); 29-30 Dec hold. £3,205 -> £3,329 (+£124, +3.9%).**
- Both sections reject the cuts (market: "not supported by NW8 +5.0 / +8.9 / +8.2"; comp-central: "at minimum, revert"). The extra +10% rests on rated n 1-3 and a flat with 0 reviews, and the list price is already over P75 on 5 of 5 (market), so it is not taken.
- Yesterday's +6.3% target (£3,391) is withdrawn: the engine has since moved 1 Jan +£59 and 30 Dec +£24, so the same DSOs would now give about £3,514 (+9.6%), which is the comp-central figure the market rejects.
- **The 20% Special offer (day 30) stays your separate call:** every SEG card is 0.72 x Smoobu + £165; **29 Dec-3 Jan £2,307.60 vs Smoobu £3,205 (-£897.40)**, 29 Dec-2 Jan -£755.16, 31 Dec-3 Jan -£513.80 (channel §4). **Do not stack:** if you end the offer, skip the NYE revert and the late-January rise below.
- **24 Jan-16 Feb (comp-central, new sizing):** cards **P0 vs kept on every stay (24-28 Jan -32%, 29 Jan-2 Feb -27%, 12-16 Feb -25%), P21-P36 wider**; `recommend(0.48, 0.26, P0)` raise +10%; the engine cut another 1-4% overnight. Proposed under a-reyhan-2011 (whose SEG -4% DSO covers these nights): **DSO -4% -> +5% on 24 Jan-16 Feb** (24 n, **£6,953 -> £7,607**; e.g. 24 Jan 256 -> 280, 5 Feb 339 -> 371, 13 Feb 320 -> 350), together with recency off (row 13). Inside bounds (£170-£4,000).
- **Booking.com test (t-seg-bcom-1812):** still NOT CHECKED (WAF). For 29 Dec-2 Jan, 2 adults, expected Standard = ceil(Smoobu x 1.15) **£797 / £779 / £822 / £705** = £3,103 before promotions (channel §12). January weekends are reachable only as 4-night stays (min 4 on Fri/Sat): your call.

## 7. P06 Marylebone: reopening still unconfirmed (CRITICAL, day 13); mismatch closed

**Source:** occupancy (P06); pricelabs M1; channel §6; comp-central P06; market §3a.
- Block still from **4 Jan 2027**. Next 30 **11/14 = 78.6%, £2,845.11** (non-blocked; market 40%).
- **24-26 Dec mismatch closed:** Smoobu **£1,092 (354 / 357 / 381) = PriceLabs £1,092** after the 21 Dec 00:17:09Z push, which Reyhan's 25-26 Dec +10% -> +5% save triggered. Yesterday's £1,142 vs £1,213: cause still NOT CHECKED, now moot. Push-to-push was **41 h 18 m**.
- **Numbers only (policy):** 24-26 Dec exact-only (min 3 / 2 / 2); Airbnb 24-27 Dec card room £835.37 (0.765 x £1,092); comp-central 24-27 Dec P38 / -19% wider, 25-27 Dec P31 / -12%. Rating 4.36 (14).
- **Decision (row 4):** **(A) Confirm:** record in `policy.json intentional_blocks` (P06 blocked from 4 Jan 2027 only). **(B) Revert:** re-block 24-26 Dec (honour booked stays) and remove the P06 DSOs.

## 8. P11 Camden: Christmas back to 0% (recognised); January 6-20 Jan still under the market

**Source:** occupancy (P11); comp-central P11; market §3, §5; pricelabs.
- Open **23-25 Dec (230 / 229 / 236, min 2; 25 Dec unsellable as an arrival)** and **3-19 Jan (17 n, £2,614)** in the next 30. Next 30 **10/30 = 33.3%** (market 35%); **Soft**. Pace -30.7% (STLY incomplete; not used).
- **Christmas, one call: recognise Reyhan's 0% (conflict 1).** Camden 25 Dec is -15.1 vs STLY and 23-25 Dec run 50.4% vs a 54.5% fortnight; the list is still P92 / +39% wider. 23 Dec (the last darts R2 night) sits £1.7 under its fortnight on 3 thin nights: not worth a move.
- **January (comp-central, horizon-matched `recommend`, new today):** 3-5 Jan **hold** (the engine lifted 4-5 Jan +17-18%; 3-5 Jan P57 / +2% kept); **6-20 Jan: `recommend(0.33, 0.35)` raise +5% = remove the -5% DSO** (10 of 11 stays P29-P43 kept, -3% to -19%); **21 Jan-15 Feb: `recommend(0.17, 0.27)` fix-listing 0%** (already P12-P50; price is not the lever). Market: every open January night under the mixed P50 (29 of 29), 12 under P25, Camden January +2.4 vs STLY.
- **Sized in row 16: DSO -5% -> 0% on 6-20 Jan, 15 n £2,264 -> £2,383** (e.g. 6 Jan 143 -> 151, 11 Jan 141 -> 148, 16 Jan 167 -> 176). This narrows yesterday's whole-January removal (+£246). Gated by t-p11-block2029-2311.
- 18-20 and 19-21 Jan cannot book as 2-night stays (min 3 on arrival). 12-15 Feb is P12 / -23% kept: Valentine demand is not reaching Camden, and comp-central reads it as visibility, not price.

## 9. P04 Barking: sold 21-24 Dec at 0.765; 1455 day 52; January and February cuts not supported

**Source:** occupancy; channel §1, §5; comp-east Priority 1 and 1455; market §2, §5; pricelabs H1, H4.

**New booking, one figure (conflict 2):** Airbnb 21-24 Dec room **£343.48 = 0.765 x the Smoobu rate at booking £449 (148 / 150 / 151), -£105.52** (channel). 3 nights carry no policy stay discount, so the whole gap is the hidden lead 1-28 layer (row 3). Reyhan's 11:21-11:22Z cuts cost this stay **-£16.07 room** against the 06:57Z rate; whether they caused the sale is not knowable. **P04 is now booked every night 21 Dec-3 Jan; next 30 14/30 = 46.7% vs market 22% (Soft, +3 n / +£343.48 since yesterday).**

| Open stay | Today (DSO) | comp-east | Market | Sized here |
|---|---|---|---|---|
| **4-18 Jan** | 15 n **£1,836** (-10%; 4-5 Jan PriceLabs 148 / 148 vs Smoobu 141 / 119, unpushed) | 1657 card **P25-P40, -23% to -32% vs comp median** (n 3-7); ranges start at **+10% to +25%**; `recommend` +10% (30 d) | at or below P25 on 8-21 Jan; **14 of 28 January nights under P25** (yday 11); Barking January -2.9 vs STLY | **DSO -10% -> +5%: £1,836 -> £2,143** (row 9) |
| **19-31 Jan** | 13 n **£1,666** (-10%) | 22-25 Jan P25 / -18.2%; 25-28 Jan P33 / -6.8%; 29 Jan-1 Feb P17 / -16.4%; ranges start at -9% to +4% | P29-P30 | **DSO -10% -> 0%: £1,666 -> £1,852** (row 9) |
| **1-17 Feb** | 17 n **£2,383** (-5% min 4, Reyhan 20 Dec) | 5-9 Feb **P20 / -13.5%** (n 5), range starts at -2% | Barking February 6.6% (+0.2): normal | **DSO -5% -> -2%: £2,383 -> £2,456**; min 4 kept (row 9) |
| **18-19 Feb** | 165 / 166 (-5%); **Smoobu 19 Feb £196** (unpushed) | inside February | **20.2% vs 6.9% fortnight (+15.3 / +14.0 vs STLY)**: half-term compression; under the mixed P50 (169 / 172) | **DSO -5% -> +5%: 165 / 166 -> 182 / 183** (row 9) |

- **Stated override (unchanged):** positioning supports +10% to +25% in early January; I stop at **+5% DSO on 4-18 Jan and 0% on 19-31 Jan** (comp-east's own split) because Barking January market occupancy is 8.8% (-2.9 vs STLY) and the new comp 1561622457725657732 (4.0, bottom-10% quality) prices at £111-121/n. P04 books +25 points over market on the next 30. `recommend` raise +10% (30 d) / +5% (60 d).
- **1455 (unsynced, 4.69 from 26), day 52: still sells 2-4 Jan (£226/n), 3-5 Jan (£210/n) and 2-5 Jan £599.41 incl. cleaning over the booked 27 Dec-4 Jan stay** (channel 06:59:44Z; comp-east). **New: it accepts 2-night stays (2-4, 3-5, 19-21 Jan) against the policy minimum of 3.** It ignores Reyhan's January -10% and asks 25-33% more than 1657. Fix (row 2): close 2-4 Jan now, then 21 Dec-4 Jan, then unlist or block everything and map it to 3562176.
- **Comp set (t-comps):** 985683261536682900 retired (no price 4 days running); replaced by 1561622457725657732 (2BR, sleeps 6, 4.0 (13), 1.5 km).
- **Sync:** push P04 today (section 4): 5 Jan sells £29 under PriceLabs; 19 Feb sells £30 over.

## 10. P13 Shepherd's Bush: Reyhan's -8% copied to both twins; 10-14 Jan back to P25

**Source:** comp-west P13; pricelabs; channel §6; occupancy; market §3b, §5.
- **Sold to 2 Jan; no booking change.** Next 30 **13/30 = 43.3%** (market 33%); **Soft** (roll only). Pace +28.0% (STLY incomplete; not used).
- **Reyhan 21 Dec 00:15:57 / 00:16:02Z: 3-7 and 10-14 Jan -8% min 2 on 3064856, copied to 3090701 and the Vrbo copy.** Engine on top: 5 Jan OBA about -20% -> -5% outweighed the cut (162 -> 185 / 202). 10 Jan is now £150 (£40 over the £110 floor).
- **January positioning (comp-west; same-id comps flat):**
  - **3-7 Jan: hold today's level on 3064856** (3-6 Jan P62 / +5.8%, 5-7 Jan P50; range 0% to +3.3%); **3090701 -8% -> -5%** (inside the range) so the twins differ on 6-7 Jan.
  - **10-14 Jan: revert. 3064856 -8% -> -3% (+5.4%, top of the +3.3% to +5.4% range); 3090701 -8% -> -4%** (10-13 Jan P25 / -18.7%, -4.0% vs same-id, under the quality line).
  - **15-20 Jan: 3064856 -5% -> 0%; 3090701 -5% -> -1%** (unchanged from a-reyhan-1612: 15-18 Jan P0 / -24.3%, -11% / -13% under the line).
  - **8-9 Jan: 3090701 -5% -> -4%** (twin rule only; both still identical at 165 / 164).
  - 21-27 Jan hold; 28-31 Jan hold.
- **Twins (policy `twin_listings`):** after row 14 they differ by £1-£24 a night on every open night 3-20 Jan.
- **Airbnb 3064856 Monthly 25% vs policy 20%:** 3-31 Jan **-£1,199.50 = 25.0% of £4,798, -£239.90 vs 20%** (channel §6); 3090701 at 20% (row 17).
- **January weekends (8-10, 15-17, 22-24, 29-31 Jan) and 5-7 / 12-14 Feb: P13 is not offered** (min 3 / min 4; comp medians £207.50-£256.50, n 4-7). Reported, not proposed: weekend min stays are your call.
- **a-p13-base-0312: keep base 270 (eleventh day).** Missed compression 14 Feb (England v France, SB 15.3% vs 11.0%): 3064856 182 vs 186.8 fortnight (£4.8; noted, below the threshold for a row).

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **January after Reyhan's -8%** | 4-11 Jan 8 n £3,183; 21-28 Jan 8 n £2,838 (12-20 and 29-31 Jan booked) | comp-central: **P0-P67 kept, -9% to +3%**; without any DSO 4-11 / 24-28 Jan stay inside the **+9.6% quality line**, 21-23 Jan at 0% would be +10.6% (just outside), so -5% there; market: SJW January +3.7 vs STLY; **open January mean £376 vs 4-BR P50 £569** | **Row 7: 4-9 Jan -8% -> 0%, 10-11 Jan -5% -> 0%, 21-23 Jan -8% -> -5%, 24-28 Jan -8% -> 0%: +£439** |
| P05 | Valentine's 13-16 Feb | **428 / 400 / 392 / 396 = £1,616** (engine -6% overnight) | **comp-central refreshed the comps (t-p05-valentine-2211): 12-16 Feb card £419.75 = P0 / -19% kept (n 3), P17 / -4% wider; +10% supported** | **Row 15: DSO -2% -> +10%, £1,616 -> £1,813** |
| P05 | 21 Dec (tonight) / 29 Dec gap-blockers | £1,952 / £2,217 (+300%, min 1); cards £1,659.20 (0.85) / £1,696.00 (0.765) | kept n 0 | confirm intent (a-reyhan-0912 / 2011) |
| P05 | Engine February -£268 | section 5 | customizations not read | row 13 |
| P05 | Base 580 | +1.9% vs 4-BR P50 £569; next 30 66.7% vs 42% | still no stay made at the 580 base (occupancy) | hold and record (a-reyhan-1312) |
| P20 | **3-7 Jan after Reyhan's -5%** | 230 / 235 / 229 / 223 / 223 = £1,140 | comp-west: 3-6 Jan **P12 / -17.8%** (median moved by composition), 3.3% under the x0.85 line; 5-7 Jan P40; **+5.3% supported** (range 0 to +10%) | **Row 12: -5% -> 0%, £1,140 -> £1,200** |
| P20 | 16-27 Jan | -5% (9 Dec), 12 n £2,687 | 16-19 Jan **P12 / -20.4%, 6.4% under the line** (18 Jan entered the 28-day layer); 21-24 Jan P40 / -5.7% | **Row 12: -5% -> 0%, £2,687 -> £2,830** |
| P20 | **26 Dec** | **blocked in Smoobu 20 Dec 12:17 (Smoobu; about 11:17Z), author not in data; not offered on Airbnb (06:59:22Z)**; PriceLabs still shows it open at £503 min 1 | market: CW 26 Dec 44.9% (-9.5 vs STLY), £203.7 over its fortnight, "lower"; comp-west: like-for-like n 0 (17th day), "hold" | **The "hold, -5% if unsold on 23 Dec" plan is moot while blocked. Say whether the block is intended (row 11)** |
| P20 | status / capacity | next 30 **20/29 = 69.0%** vs 33%; rating 5.0 (5); **capacity 6 (day 33)** vs policy 4 | comp-west `personCapacity` 6 | confirm or revert (row 18) |
| P01 | handed back | last managed night 20 Dec (blocked); **comp set retired** (comp-east) | policy `handbacks.P01` | **off the agenda; t-p01-1820block closed (moot)** |
| P14 | all nights | **£565 = min**; 60 of 60 open nights at the floor (£33,900) | 0% booked next 7 / 30 / 60 vs market; P100, +80% to +168% vs kept | **numbers only** |
| P02 / P03 / P07 | blocked | P02 below P25 on December dates (22 Dec 109 vs P25 150); P03 31 Dec 418; P07 band £174-£199 | intentional blocks | numbers only; P02 Vrbo copy push on, last push 24 Feb 2026 (t-p02-vrbo) |
| P09 | handed back | rating 5.0 (5) | numbers only | off the agenda |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs; channel §3; market §2, §3a, §5; comp-central Eagle Wharf.

**Long stays: the 0.68 now looks like an inside-28-days layer on 28+ night stays (channel, estimate)**

| Flat | Stay (Smoobu) | Room | Per night | Paid / 18 Dec reference | Gap vs policy 0.80 |
|---|---|---|---|---|---|
| **EW13** | 4 Jan-8 Feb, 35 n | £4,251.36 | £121.47 | **0.6800 of £6,252, to the penny** | **-£750.24, exact** |
| **EW19** | 31 Dec-21 Feb, 52 n | £6,704.80 | £128.94 | 0.68 (estimate) | -£1,183.20, estimate |

- **New evidence (channel §3, live 06:59:08Z / 06:59:11Z):** EW 28-night cards **at lead 50 and 63 pay 0.800 host side** (Special offer 20%, no extra layer). The booked stays (lead 14 / 18) paid 0.68 = 0.80 x 0.85. **So the extra 15% bites only inside about 28 days: most likely the EW last-minute 15% rule applying to 28+ night stays**, which the synced P13 28-night card does not get. Estimate: no open EW 28-night run inside 28 days exists to test it live. **Setting:** Smoobu > Channel Manager > Airbnb > 3593000 / 3593001 > Default pricing rules: no last-minute rule on 28+ night stays (row 3).
- Next 30: EW13 **21/30 = 70.0%**, EW19 **28/30 = 93.3%** (compressed; it rests on the 52-night stay sold at 0.68). Market N1 February 17.3% (**-7.1 vs STLY**, the weakest cell).

**Tonight: N1 compressed, EW13 cut to -12% and closed to 2-night stays**
- Market: **N1 tonight 62.9% vs fortnight 49.1% (+3.5 vs STLY)**; EW13 tonight £178 (`final_price`) vs £199.5 fortnight (-£21.5). 22-23 Dec normal (55.3% / 45.4%).
- comp-central: `recommend(0.00, 0.53)` **fix-listing 0%**; EW13 next 7 is **0% booked vs 53%** at mid-pack prices: the gap is 0 reviews against 35.5, not price. **Reyhan's min 3 removed the cheapest Christmas entry (22-24 Dec, 2 n) from search.**
- **Call (row 6): EW13 21-23 Dec DSO -12% -> 0% and 22-23 Dec min 3 -> 2** (tonight 178 -> about 202, same-day; 22 / 23 Dec 176 / 181 -> **200 / 206**, still under the mixed P75 225 / 231 / 234). **EW13 28 Dec min 2 -> 1** (29 Dec is a check-in, so only a 1-night arrival can use it).
- **EW19 tonight £200 min 1 and 30 Dec £334 min 1: recognise and hold** (30 Dec P100 / +40% wider, n 3).
- **EW13 24-27 Dec** (220 / 221 / 228 / 236): over P50 on soft nights (N1 -4.6 to -14.2 vs STLY; market) yet only P20-P50 vs kept (comp-central). **Hold; if unsold on 23 Dec, -5% (market's trigger, estimate).**

**Open EW cards below the £150 floor (channel §3):** **EW13 3-4 Jan card room £132.48** (Smoobu rose 151 -> 184 after Reyhan's +20%, x 0.72): still **£17.52 under the floor**. EW13 24-27 Dec £160.56/n; EW19 30-31 Dec £240.48; EW19 tonight £160.00. The PriceLabs floor applies before Airbnb's layers; **the fix is the offer and the hidden layer, not the floor.**

**EW13 February (comp-central `recommend` +10% on 8-19 Feb, +£273 list): not taken.** Stated override: market puts N1 February at 17.3%, -7.1 vs STLY (the weakest cell in the calendar), and the engine cut February another £72 overnight under the Aggressive profile; the first lever is that profile (row 13), not a DSO rise.

**Recommended setup (row 6, a-eaglewharf-0212, day 20)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | Minimum price | **150** (Reyhan 16 Dec) | **165** on both (confirm or revert) | lowest open night EW13 22 Dec £176; the floor never protects the card |
| 2 | 20% Special offer | on (both) | **End** (your call; visible discount) | every EW card 0.72; EW13 3 Jan card room £132.48 < floor |
| 3 | Hidden Airbnb layers | 0.9 on short stays; **extra 15% on 28+ night stays inside 28 days (0.68)** | **Remove** on 3593000 / 3593001 (row 3) | channel §3 |
| 4 | Occupancy profile / recency | **Aggressive (-30% at 10% occupancy within 15 days); Booking Recency ON** (read live) | **Market Driven; recency off; Orphan factor off** (row 13) | pricelabs `get_customizations` 3593000; EW13 February -£72 |
| 5 | EW13 21-23 Dec | -12% min 3 (Reyhan) | **0%; 22-23 Dec min 2** | market N1 compressed tonight; comp-central fix-listing 0% |
| 6 | EW13 28 Dec | min 2 (Reyhan, from 6) | **min 1** | 29 Dec check-in |
| 7 | Gap nights | EW13 3 Jan +20% min 1 (£184); EW19 21 / 30 Dec min 1 | **recognise; hold** | comp-central P89 / P100 wider |
| 8 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

`base_price` changed on **no listing**; no min or max change (pricelabs M5, `listing_data.json` 20 vs 21 Dec). EW19 `recommended_base_price` is now 308 (was "Unavailable"); P13 3090701 250 -> 254. Base vs bedroom-matched P50 from **today's `market.csv`** (market §1).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 200 | 46.7% vs 22%; January under P25 on 14 of 28 nights after Reyhan's -10%; `recommend` +10% / +5%; +16.3% vs 2-BR P50 £172; open average -31.0% vs P50 | **Confirm 200 and record, or revert to 220.** Levers: DSOs and OBA (rows 9, 13) |
| **P05** | **580** / "Unavailable" | 66.7% vs 42%; q +0.096; +1.9% vs 4-BR P50 £569; no stay made at 580 yet | **Hold 580 and record it.** Lever: Reyhan's -8% (row 7) |
| P06 | 357 / 357 | reopening unconfirmed; q -0.124; -15.6% vs P50 £423 | **Hold** (numbers only) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 278 | 33.3% vs 35%; 6-20 Jan P29-P43 kept, `recommend` +5%; -2.4% vs P50 £293; open average -43.5% vs P50 | **Hold 286**; the rec 278 cut is not supported |
| P12 | 299 / 288 | +45.9% vs 2-BR P50 £205; continuing 30.0% vs 35%; `recommend` raise +5% / fix-listing | **Hold; handback decision first** |
| **P13** | **270** / 250 (3064856), 254 (3090701) | 43.3% vs 33%; January P0-P62; +25.0% vs P50 £216; 10 Jan already £150 at -8% | **Keep 270 and record it (eleventh day). 250 not supported** |
| P14 | **565** / 524 | 0% vs 31%; 60 of 60 at £565; P100 | **Numbers only** |
| P20 | 330 (your 350) / 331 | 69.0% vs 33%; January P12-P56; +32.0% vs P50 £250 | **Conflict: confirm 350 or record 330.** January lever is the DSOs (row 12) |
| Scott Ellis | 450 / 450 | +17.2% vs 3-BR P50 £384; next 30 83.3%; cards P0 kept (0.72 layer) | **Hold 450; record it** |
| Eagle Wharf 13 | 295 / 292 | +70.5% vs 1-BR P50 £173; next 30 70.0%; 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / **308** | +70.5% vs P50 £173; next 30 93.3% | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **P11 23-25 Dec, now 0% (Reyhan 21 Dec 00:15:42Z).** pricelabs: "confirm or revert vs `darts_override_24oct` (+5%)". market: "24-25 Dec 0% fits the market" (Camden 25 Dec -15.1 vs STLY; 23-25 Dec 50.4% vs 54.5%). comp-central: "in line with yesterday's call (revert to -1%), hold". **One call: recognise 0%.** Two of three sections read the nights as soft or over the comps (list P92 / +39% wider, n 13), and 24-25 Dec are not darts nights (darts R2 ends 23 Dec, resumes 27 Dec; market §4). The override in policy was Reyhan's own +5% of 23 Oct for the 13-17 Dec darts nights; it is not re-raised. **Ask only that you record whether it was meant to cover 23-25 Dec (row 19).** Yesterday's review trigger (unsold on 22 Dec 23:00 London) is superseded.
2. **P04 booking paid ratio:** channel **0.765 x Smoobu at booking (£449)** vs comp-east **0.731 x PriceLabs 07:00 (£470)** / about **0.753 x an estimated pushed room (£456)**. **Channel's figure is used:** £449 is the stored Smoobu rate set by the 11:22:31Z push, with no P04 push after it, so it is what the guest was offered at 12:49Z (13:49 Smoobu); £470 predates Reyhan's cut and £456 is reconstructed. It also fits 0.765 to the penny (£449 x 0.765 = £343.485), the same layer seen on every synced card.
3. **SEG NYE:** comp-central "+10% (+£321 list)" vs market "hold at £3,205 (over P75 on 5 of 5); Reyhan's cuts not supported". **One call: revert the two cuts only (31 Dec +20%, 1-2 Jan 0%): £3,205 -> £3,329.** Both sources agree on the revert; the +10% beyond it rests on rated n 1-3 and 0 reviews.
4. **P12 near term:** comp-east (continuing) "21-22 Dec min 2; 6-11 Jan +8%; 10-14 Jan 0%" vs pricelabs / market / channel "handback still on sale; 5th and 6th post-handback overrides". **Lead with the handback decision (row 1); row 23 applies only if you choose "continuing".**
5. **The 21 Dec 00:12-00:19Z "nightly wave" (ctx21):** pricelabs, market, comp-central, comp-west and comp-east all show each live listing pushed 31-49 s after Reyhan's save. **It was session 2, not the nightly sync** (section 4).
6. **P05 January size:** comp-central "0% on 4-11 and 24-31 Jan, -5% on 21-23 Jan (+£436)" vs market "-8% -> -5% at most (+£170)". **comp-central used:** it is the `rm/positioning.py` sizing on 4-bed comps with the +9.6% quality line; market's mixed P50 is not bedroom-matched (against the 4-BR P50 £569 the open January mean of £376 is -34%). Recomputed on today's file: **+£439**.
7. **P13 3-7 Jan:** comp-west "hold today's level (range 0% to +3.3%)" vs market "back to -5% or less". **comp-west owns the level:** hold on 3064856; 3090701 goes to -5% (inside both readings) so the twins differ.
8. **P04 February:** comp-east "-5% -> -2% (+£86) or 0%" vs market "exempt 18-19 Feb and +5%". **Both taken:** -2% on 1-17 Feb (where the comp range starts) and +5% on 18-19 Feb (the only compressed Barking nights).
9. **P11 January span:** market "29 of 29 January nights under the mixed P50" vs comp-central "remove the -5% on 6-20 Jan only; 21 Jan-15 Feb fix-listing". **comp-central's horizon-matched `recommend` used** (next 60 17% vs 27% makes later January a visibility problem).
10. **P20 26 Dec:** comp-west "open in PriceLabs and Smoobu but missing on Airbnb" vs occupancy / channel "blocked in Smoobu 20 Dec 12:17 (Smoobu)". **Smoobu block explains it** (comp-west read prices.csv, where PriceLabs still shows it open).
11. **EW13 February:** comp-central "+10%" vs market "N1 February -7.1 vs STLY". **Hold** (stated override in the Eagle Wharf section).
12. **Reyhan's batch count:** pricelabs 40 / 28 vs comp-central 16, comp-east 10, comp-west 4, channel 3 (their own listings). **pricelabs used.**
13. **P05 overnight drop:** occupancy -£1,037 (Smoobu sum incl. tonight and 29 Dec) vs pricelabs -£454 (saved ranges) + -£268 (February engine) vs market -£919 (open nights 22 Dec-19 Feb). **Different scopes; pricelabs' split is used** because it separates saves from engine.

## Executive summary

1. **One booking since yesterday: P04 Airbnb 21-24 Dec, £343.48 room (£114.49/n), lead 1 day: the first Airbnb booking anywhere since 17 Dec.** It paid exactly **0.765 of the Smoobu rate (-£105.52)**: the hidden layer again (ledger £5,992.86 confirmed / £8,591.72 incl. estimates, day 53). P04 is now full 21 Dec-3 Jan.
2. **Reyhan made two more sessions (new id a-reyhan-2012): 40 log entries, 28 saves, two different IP addresses on one login (eighth day). 21 of 28 cut (about -£766).** Against the evidence: **P05 January -5% -> -8% (-£454)**, P04 February -2% -> -5%, P13 3-7 / 10-14 Jan -8% (twins identical on 15 nights), EW13 21-23 Dec -12% min 3 on a compressed N1 night, SEG NYE +20% -> +10% and 1-2 Jan -5%. **Recognised:** EW13 3 Jan +20%, EW13 28 Dec min 2, EW19 21 Dec min 1, SEG 20 Dec min 1 (unsold), and **P11 23-25 Dec back to 0% (fits the market)**.
3. **The "nightly wave" was Reyhan's session; refresh day 34 still FAILS (9/18).** P04 refreshed without pushing (5 Jan Smoobu £119 vs PriceLabs £148) and P20 has had no refresh since 20 Dec 08:36Z: **push both today**.
4. **Still critical:** P12 day 18 (51 open nights, £10,619; 5th and 6th post-handback overrides); 1455 day 52 (2-3 Jan sellable over a booked stay, and 2-night stays); P06 day 13 (mismatch now closed; the decision is not); hidden Airbnb layers day 53 (EW 0.68 now traced to an inside-28-days layer on 28+ night stays).
5. **P20 26 Dec is blocked in Smoobu** (20 Dec 12:17 Smoobu; author not in the data): the +100% orphan night is off sale. Say whether that is intended.
6. **The comps still reject the PriceLabs discounts:** P04 January (P25-P40, -23% to -32%) and February (P20); P05 January (P0-P67 after -8%); P20 3-7 / 16-27 Jan (P12); P11 6-20 Jan (P29-P43); P13 10-20 Jan (P0-P25); SEG late January (P0 kept); SEG NYE cuts rejected by both market and comps.

**Last 30 nights (21 Nov-20 Dec, 14 units with Smoobu history):** occupancy **37.6%**, ADR **£219.30**, RevPAR **£82.50**, revenue **£34,649.41**, **158 nights** (kpi_pack `portfolio_last30`; 20 Dec: 38.3% / £217.05 / £83.20 / £34,944.40 / 161).
- Reconciliation (occupancy): **20 Nov out 8 n / £1,630.53** (P01 £152.13, P04 £122.40, P05 £458.77, P06 £214.20, P09 £102.71, P11 £215.06, P13 £127.08, P20 £238.18); **20 Dec in 5 n / £1,335.55** (P05 £493.69, P06 £253.37, P11 £274.05, P13 £110.44, P20 £204.00). 161 - 8 + 5 = 158; £34,944.40 - £1,630.53 + £1,335.55 = £34,649.42 (pack £34,649.41, 1p rounding). P04 20 Dec was blocked, P14 lapsed.
- Last 365 (21 Dec 2025-20 Dec 2026): **2,318 n, £436,392.29**, occupancy 48.9%, ADR £188.26, RevPAR £91.97 (20 Dec 2,316 / £435,478.95 / 48.8% / £188.03 / £91.78; 20 Dec 2025 out 3 n / £422.23, 20 Dec 2026 in 5 n / £1,335.55; 2p rounding; P04 null in the pack).

**Next 30 (21 Dec-19 Jan), handback-aware: 88/193 = 45.6%, £23,505.41** (20 Dec 89/195 = 45.6%, £24,284.40). 89 - 5 + 3 + 1 = 88; 195 - 7 + 6 - 1 = 193 (P20 26 Dec blocked); £24,284.40 - £1,335.55 + £343.48 + £213.08 = £23,505.41 (exact). **Continuing: 97/223 = 43.5%, £25,358.48.**

**Next 60 (21 Dec-18 Feb), handback-aware: 105/373 = 28.2%, £27,501.37.** **Continuing: 114/433 = 26.3%, £29,354.44.**

**Pickup: one new booking since 20 Dec (P04, 3 n, £343.48). 7 days (made 15-21 Dec), net of cancellations: +11 n / +£1,483.32** (20 Dec +8 n / +£1,139.84): gross 3 bookings / 19 n / £2,981.65 (P20 Airbnb 8-16 Jan 8 n / £1,139.84; P04 Airbnb 21-24 Dec 3 n / £343.48; P12 Booking.com 20-28 Dec 8 n / £1,498.33, cancelled 17 Dec). Unmapped +87 n / +£10,956.16 (the two EW long stays, made 17 Dec; unchanged).

## What changed since 20 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged today

Method unchanged (occupancy): stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `data/snapshots/2026-12-21/reservations.csv` joined to the 21 Dec Smoobu pull (all 724 rows matched); cumulative. **No raised unit made, changed or lost a booking since 20 Dec.**

| Group | Net since the rise (21 Dec) | 20 Dec |
|---|---|---|
| **Raised group, continuing** | **+82 n / +£19,791.98** | unchanged |
| **Raised group, handback-aware** | **+72 n / +£17,749.88** | unchanged |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 34 n / £7,955.67) | +38 n / +£9,794.21 | unchanged |
| Raised, like-for-like, continuing | +48 n / +£11,836.31 | unchanged |
| Unraised (P02, P08, P10, P14, P20) | +70 n / +£12,699.57 | unchanged |
| **P04 (comparison)** | **+60 n / +£7,438.41** (made 95 / £12,647.70, cancelled 35 / £5,209.29) | **+3 n / +£343.48** (new booking) |
| P13 (comparison) | +31 n / +£4,992.51 | unchanged |

| Ref | Net since 18 Oct (21 Dec) | Change vs 20 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none; management ended 20 Dec |
| **P05** | **+27 / +£8,580.95** (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44** (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| **P11** | **-3 / -£1,527.55** (made 43 / £7,464.59, cancelled 46 / £8,992.14) | none |
| **P12** | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** Nothing moved in the raised group for four days; samples are 1-22 bookings per unit. The only movement in the whole comparison is P04's new booking.

### Per property
| Ref | Change since 20 Dec |
|---|---|
| P01 | Handed back after 20 Dec (blocked); comp set retired; t-p01-1820block closed (moot) |
| P02 | Intentional block; pushed 00:12:52Z (missed 24 h by 39 s); Vrbo copy push on, last push 24 Feb 2026 |
| P03 | Intentional block; Channex push 03:02:29Z |
| P04 | **New Airbnb 21-24 Dec (£343.48, 0.765 of £449); booked 21 Dec-3 Jan; 20 Dec blocked (13:50 Smoobu)**; Reyhan February -2% -> -5% min 4 (-£56); not pushed since 20 Dec 11:22:31Z, 4 nights out of sync; 1455 day 52, also takes 2-night stays; comp 985683261536682900 replaced; next 30 46.7% |
| P05 | **Reyhan January -5% -> -8% (-£454)**; engine February -£268; 29 Dec blocker 2,390 -> 2,217; tonight £1,952 open; Valentine comps refreshed (+10% supported); next 30 66.7% |
| P06 | **24-26 Dec mismatch closed (£1,092 both)** after Reyhan's 25-26 Dec +5% save pushed; push-to-push 41 h 18 m; block from 4 Jan (day 13) |
| P07 | Intentional block; numbers only |
| P08 | Handed back; pushed 05:31:20Z |
| P09 | Handed back; numbers only |
| P10 | Handed back |
| P11 | **Reyhan 23-25 Dec +5% -> 0% (recognised)**; Smoobu block 25-26 Dec created and removed; engine 4-5 Jan +£25 each; January call narrowed to 6-20 Jan; Vrbo copy not pushed after the copy; next 30 33.3% |
| P12 | Day 18; **Reyhan's 5th / 6th post-handback overrides** (20-22 Dec -20% min 3, 23-25 Dec +2% min 3, 26-27 Dec 0%, January -5%; -£90); 23 Dec min 2 -> 3; 51 open nights £10,619 |
| P13 | **Reyhan 3-7 / 10-14 Jan -8% on both twins (identical on 15 nights)**; 5 Jan engine OBA swing up; 3090701 -£81 engine; one 2025 record aged out; next 30 43.3% |
| P14 | No edit; 60 of 60 at £565; 0 / 0 / 0% booked |
| P15 | Not connected (t-unmapped); reference comps (comp-east) £144.50-£167.50 (n 2-5) |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £155.50-£206 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | **26 Dec blocked in Smoobu (20 Dec 12:17 Smoobu); off Airbnb**; no PriceLabs refresh since 20 Dec 08:36Z (unlogged); 19 Jan 215 -> 240 (engine); 3-6 / 16-19 Jan P12; capacity 6 day 33; next 30 69.0% (20/29) |
| Scott Ellis | **20 Dec unsold (min 1 applied at +10%)**; **Reyhan NYE cuts (31 Dec +10%, 1-2 Jan -5%)**; engine -£179; NYE £3,205; offer day 30; no Airbnb booking 22 days; next 30 83.3% |
| Eagle Wharf 13 | **Reyhan 21-23 Dec -12% min 3; 3 Jan +20% (£184); 28 Dec min 2**; engine February -£72 (Aggressive OBA, recency ON); 3 Jan card room £132.48 < floor; next 30 70.0% |
| Eagle Wharf 19 | **21 Dec min 1 applied (+5%, £200; on Airbnb tonight at £160 room)**; 20 Dec lapsed (£180); 30 Dec 354 -> 334 (engine); PL rec base 308; next 30 93.3% |

### Open plan items: status today
| Item | Status 21 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 18, undecided; 51 open nights / £10,619; 5th and 6th post-handback overrides** |
| t-p04-doublebook | **Not fixed, day 52;** 1455 sells 2-4 / 3-5 / 2-5 Jan over the booked 2-3 Jan; takes 2-night stays |
| a-p06-reopen-0912 | **Day 13, unconfirmed;** 24-26 Dec mismatch closed (£1,092 both) |
| a-airbnb-rules | **Day 53;** ledger +£105.52 (P04 21-24 Dec at 0.765); 11 of 12 post-21 Oct Airbnb bookings below policy |
| **a-reyhan-2012 (new)** | Reyhan's 20-21 Dec sessions: 40 entries / 28 saves (section 2) |
| a-reyhan-1912 | **Not reverted; went deeper.** Still live: P04 4-31 Jan -10%, P20 3-7 Jan -5%; the rest overwritten or moot |
| a-p04-dec-0912 | 20-23 Dec moot (sold); January -10% still live and unsupported |
| a-eaglewharf-0212 | **Partly applied:** 3 Jan +20%, EW19 21 Dec min 1, EW13 28 Dec min 2; floor, OBA, recency, offer not applied |
| t-seg-bcom-1812 | 20 Dec min 1 applied, unsold, night passed; Booking.com test still NOT CHECKED (WAF) |
| t-gapfill-2012 | 3 of 7 applied (SEG 20 Dec, EW19 21 Dec, EW13 28 Dec partly); new candidates P20 30 Jan, P05 11 / 28 Jan |
| t-pl-push-1811 | Day 34: strict FAIL 9/18 (thirteenth night); P04 refreshed not pushed; P20 08:36Z |
| **t-p01-1820block** | **Done (moot):** P01 handed back after 20 Dec; comp set retired |
| **t-p04-xmas-1711** | **Done (moot):** P04 booked every night 21 Dec-3 Jan (occupancy); 20 Dec blocked; Christmas question answered (comp-east) |
| **a-reyhan-1712** | **Done (superseded / moot):** P04 22-23 Dec sold; EW13 3 Jan and SEG 31 Dec re-saved on 20-21 Dec (now in a-reyhan-2012); EW19 30 Dec recognised |
| **a-reyhan-1512** | **Done (superseded / moot):** P12 23-27 Dec and P06 25-26 Dec re-saved on 20-21 Dec; P04 22-23 Dec sold; P20 28-30 Jan recognised; P06 is carried in a-p06-reopen-0912 |
| **a-reyhan-1412** | **Done (superseded):** P05 January re-saved at -8% on 21 Dec 00:16Z (now a-reyhan-2012, row 7); SEG 29-30 Dec carried in t-scott-ellis-2011; P04 January in a-p04-dec-0912; EW13 January moot (booked) |

**Closed today: 5** (t-p01-1820block, t-p04-xmas-1711, a-reyhan-1712, a-reyhan-1512, a-reyhan-1412), each on today's data. **New today: 1 (a-reyhan-2012; checked: not in the 192-id list).** No done, dismissed or dropped id reopened. **Open: 61** (65 - 5 + 1).

## Actions - 2026-12-21

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items first (P12, double booking, hidden layers, P06, Reyhan's sessions, Eagle Wharf tonight, the SEG NYE revert, P04 / P20 pushes), then by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 21 Dec, handback-aware). Upper bounds; elasticity is not measured.
- Channel factors (channel §2, §7; comp-west fits): Airbnb **0.765** at lead 1-28, **0.900** at lead 29-57, **0.850** same day; Scott Ellis and Eagle Wharf **0.720**. P11 (Booking.com only) **0.763** (last confirmed sale ratio, carried). P04 sells on both channels: booked share only.
- Booked shares (occupancy 21 Dec): next 30 P04 0.467, P05 0.667, P11 0.333, P13 0.433, P20 0.690, Scott Ellis 0.833, EW13 0.700; next 60 P04 0.233, P05 0.500, P11 0.167, P13 0.217, P20 0.458, Scott Ellis 0.483.

**Bounds** (`listings.csv` 21 Dec): P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 6 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 18): decide today.** (A) Handed back: block 2699998 from tonight (21 Dec) except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; stop the Vrbo copy. Reyhan's P12 DSOs become moot. (B) Continuing: update `policy.json handbacks.P12`, then row 23. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs Vrbo copy; `policy.json` | pricelabs C2: **51 open nights £10,619** (22 Dec-19 Feb) + tonight £215; comp-east: bookable on 14 of 18 stays; Reyhan 20 Dec 11:18-11:19Z and 21 Dec 00:15Z: 5th and 6th post-handback overrides (-£90) | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 next 30 | Corentin | 2026-12-21 |
| 2 | P04 | **t-p04-doublebook (critical, day 52). Close 2-4 Jan on 1455 now**, then 21 Dec-4 Jan, then unlist 1455 (or block every night) and map it to 3562176. Its 2-night stays break the 3-night rule. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | channel §5 (06:59:44Z): **2-5 Jan £599.41 incl. cleaning bookable over the booked 27 Dec-4 Jan stay**, identical 18-21 Dec; comp-east: 2-4 Jan £226/n, 3-5 Jan £210/n, 19-21 Jan 2-night stay bookable | Not quantified (exposure: relocation on a booked stay) | Corentin | 2026-12-21 |
| 3 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 53) + t-ew-longstay-1812.** (a) Read the Airbnb breakdowns of EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan, P13 15-22 Dec and **P04 21-24 Dec**. (b) Read Smoobu Airbnb Default pricing rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. (c) Then remove the hidden 0.9 and the 15% last-minute within 28 days; on EW13 / EW19 stop any last-minute rule applying to 28+ night stays. Keep visible discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1-§3: **P04 21-24 Dec room £343.48 = 0.765 x £449 (-£105.52)**; every synced card 0.765 at lead 1-28, 0.850 at lead 0; **EW 28-night cards at lead 50 / 63 = 0.800 (no extra layer), booked EW stays (lead 14 / 18) 0.68**; 11 of 12 post-21 Oct Airbnb bookings below policy | **Realised £5,992.86 confirmed; £8,591.72 incl. estimates** | Corentin | 2026-12-21 |
| 4 | P06 | **a-p06-reopen-0912 (critical, day 13): confirm the reopening of 21 Dec-3 Jan, or revert.** (A) Confirm: `policy.json intentional_blocks` P06 = from 4 Jan 2027 only. (B) Revert: re-block 24-26 Dec, honour booked stays, remove the P06 DSOs. | `policy.json`; Smoobu > Calendar > 3288517 | occupancy: block from 4 Jan; 11/14 = 78.6%, £2,845.11; pricelabs M1: **24-26 Dec Smoobu £1,092 = PriceLabs** after the 00:17:09Z push (mismatch closed); push-to-push 41 h 18 m | Not quantified (a decision). At stake: £1,092 open | Corentin | 2026-12-21 |
| 5 | P05 P04 P13 EW13 SEG P11 P06 P12 EW19 | **a-reyhan-2012 (new): Reyhan's 20-21 Dec sessions (40 entries / 28 saves; 20 Dec 11:18:45-11:24:27Z, 21 Dec 00:15:19-00:18:27Z). Confirm or revert:** P05 January -8% (row 7); P04 February -5% (row 9); P13 3-7 / 10-14 Jan -8% (row 14); EW13 21-23 Dec -12% min 3 (row 6); SEG 31 Dec +10% and 1-2 Jan -5% (row 8); P12 overrides (with row 1); P04 22-23 Dec min 2 (moot, sold). **Recognise:** EW13 3 Jan +20% (£184), EW13 28 Dec min 2 (finish to 1), EW19 21 Dec min 1 at +5%, SEG 20 Dec min 1 (unsold), **P11 23-25 Dec 0% (fits the market)**, P06 25-26 Dec +5% (numbers only). **Ask: does anyone else use Reyhan's PriceLabs login? (two different IP addresses on one login, eighth day).** | PriceLabs 3166592 / 3562176 / 3064856 / 3090701 / 3593000 / 3593001 / 3588993 / 3064196 / 3288517 / 2699998 (+Vrbo copies) > DSO; PriceLabs account users | pricelabs H2 and activity log: **21 of 28 saves cut; about -£766 on the saved ranges**; comp-central P05 P25-P75 -> P0-P67; comp-west P13 10-13 Jan P25; market NW8 NYE / SJW January / N1 tonight all reject the cuts | Sized in rows 6-9 and 14 (P05 £213 + P04 February £25 + P13 10-14 Jan £14 = **£252** under this id) | Corentin | 2026-12-21 |
| 6 | EW13 EW19 | **a-eaglewharf-0212 (day 20) + a-reyhan-2012 (EW), tonight.** **EW13 DSO 21-23 Dec -12% -> 0% and 22-23 Dec min 3 -> 2** (tonight 178 -> about 202; 22 / 23 Dec 176 / 181 -> **200 / 206**); **EW13 28 Dec min 2 -> 1**; minimum price 150 -> 165 on both; occupancy profile Aggressive -> Market Driven, Booking Recency off, Orphan factor off on both; end the 20% offer (your call); EW13 24-27 Dec hold (-5% if unsold on 23 Dec); EW13 3 Jan, EW19 21 / 30 Dec: recognise, hold. | PriceLabs 3593000 / 3593001 > DSO / Min price / Customizations; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts | market: **N1 tonight 62.9% vs 49.1% (+3.5 vs STLY)**, EW13 £178 vs £199.5 fortnight; comp-central `recommend(0.00, 0.53)` fix-listing 0%; **min 3 removes the 22-24 Dec stay from search**; pricelabs: Aggressive OBA -30%, recency ON (read live); channel: EW13 3 Jan card room £132.48 < floor | DSOs: £49 x 0.720 x 0.700 = **£25** (upper bound; EW13 next-7 is 0%, so £0 is possible); offer: not quantified (your call) | Corentin | 2026-12-21 |
| 7 | P05 | **a-reyhan-2012 (P05 January): DSO 4-9 Jan -8% -> 0%** (388 / 378 / 397 / 397 / 409 / 413 -> **422 / 411 / 432 / 432 / 445 / 449**); **10-11 Jan -5% -> 0%** (404 / 397 -> 425 / 418); **21-23 Jan -8% -> -5%** (360 / 367 / 373 -> 372 / 379 / 385); **24-28 Jan -8% -> 0%** (340 / 333 / 346 / 353 / 366 -> 370 / 362 / 376 / 384 / 398). Open January **£6,021 -> £6,460**. Min stays as set. | PriceLabs 3166592 > DSO | comp-central: **P0-P67 kept (-9% to +3%) after the -8%**; without DSO 4-11 / 24-28 Jan inside the **+9.6% quality line** (4.74 (42) vs 4.50 (17)); 21-23 Jan at 0% = +10.6% (outside), so -5%; market: **SJW January 26.7%, +3.7 vs STLY**; next 30 67% vs 42% | (£209 + £42) x 0.765 x 0.667 + (£36 + £152) x 0.900 x 0.500 = **£213** (upper bound) | Corentin | 2026-12-22 |
| 8 | SEG | **t-scott-ellis-2011 + a-reyhan-2012 (SEG NYE), one call: DSO 31 Dec +10% -> +20% (714 -> 779, min 3 kept) and 1-2 Jan -5% -> 0% (613 / 508 -> 645 / 535, min 2 kept); 29-30 Dec hold (693 / 677).** NYE run £3,205 -> **£3,329**. The 20% Special offer (day 30) is your separate call; do not stack (if ended, skip this). | PriceLabs 3588993 > DSO; Airbnb 1823298025501355473 > Pricing > Discounts > Special offer | market: NW8 31 Dec 67.5% vs 50.7% (+5.0), 1 / 2 Jan +8.9 / +8.2 vs STLY, "cuts not supported"; comp-central: 31 Dec-3 Jan **P33 / -12% rated (n 3)**, 1-3 Jan P40 / -51% band, "at minimum revert"; channel §4: **29 Dec-3 Jan £2,307.60 vs Smoobu £3,205 (-£897.40)** | £124 x 0.720 x 0.833 = **£74** (upper bound). Offer alternative, not additive: 0.18 x £3,205 x 0.833 = £481 | Corentin | 2026-12-22 |
| 9 | P04 | **a-p04-dec-0912 + a-reyhan-2012 (P04). (a) Push P04 today** (refreshed 00:16:59Z, not pushed; 4 / 5 Jan Smoobu £141 / £119 vs PriceLabs £148 / £148; 20 Jan £130 vs £123; 19 Feb £196 vs £166). **(b) DSO 4-18 Jan -10% -> +5%** (£1,836 -> **£2,143**; e.g. 4 Jan 148 -> 173, 8 Jan 115 -> 134, 15 Jan 124 -> 145); **19-31 Jan -10% -> 0%** (£1,666 -> **£1,852**; e.g. 22 Jan 133 -> 148); min 3 kept. **(c) February: 1-17 Feb -5% -> -2%** (£2,383 -> £2,456), **18-19 Feb -5% -> +5%** (165 / 166 -> 182 / 183); min 4 kept. **Stated override:** positioning supports +10% to +25% on 4-18 Jan; I stop at +5% / 0% because Barking January is 8.8% (-2.9 vs STLY) and the new comp prices at £111-121/n. | PriceLabs 3562176 > Sync Now; > DSO | comp-east: **4-18 Jan P25-P40, -23% to -32% vs comp median, ranges start at +10% to +25%; 19-31 Jan ranges start at -9% to +4%; 5-9 Feb P20 / -13.5%, range starts at -2%**; `recommend` +10% / +5%; market: **14 of 28 January nights under P25; Barking 18-19 Feb 20.2% vs 6.9% (+15.3 / +14.0)**; pricelabs H1 / kpi_summary: 4 nights out of sync | £307 x 0.467 + £186 x 0.233 + (£73 + £34) x 0.233 = **£212** (upper bound; £187 under a-p04-dec-0912, £25 under a-reyhan-2012) | Corentin / Reyhan | 2026-12-21 |
| 10 | Portfolio | **t-pl-push-1811 (high, day 34). Push P20 and P04 today** (P20 no refresh since the unlogged 20 Dec 08:35:59Z; crosses 24 h at 08:36Z; P04 crosses at 11:22:31Z). **Decide the rule:** adopt the redefinition with "refreshed since 00:00Z". Raise with PriceLabs support: nightly wave covers only blocked / pinned units (ninth night); **P04 "refreshed but not pushed" 21 Dec 00:16:59Z**; unlogged P20 08:35:59Z refresh and P11 Vrbo 09:08:27Z push; P02 Vrbo push on since 24 Feb 2026. Until answered: batch DSO edits before 00:00Z. | PriceLabs 3547481 / 3562176 > Sync Now; `policy.json`; PriceLabs support | pricelabs C1: **strict FAIL 9/18 (at most 13/18), thirteenth night**; the 00:15-00:19Z pushes follow Reyhan's saves by 31-49 s; P06 41 h 18 m; P11 Vrbo not pushed after the copy | Not quantified (gates every open night; P20 34 open nights £8,074 priced on a 20 Dec refresh) | Corentin / Reyhan | 2026-12-21 |
| 11 | P20 P05 | **a-reyhan-0912 (updated).** **P20 26 Dec: say whether the Smoobu block (20 Dec 12:17 Smoobu, about 11:17Z; author not in the data) is intended.** If not: remove it; then hold £503 and keep the "-5% if unsold on 23 Dec" trigger (a-p20-dec-0212). **P05 21 Dec (tonight, £1,952) and 29 Dec (£2,217) +300% min 1 gap-blockers: confirm intent.** P12 24-25 Dec superseded (+2%). | Smoobu > Calendar > 3547481; PriceLabs 3547481 / 3166592 > DSO | occupancy: block created 20 Dec 12:17 (Smoobu); channel: 26-27 Dec not offered on Airbnb (06:59:22Z); comp-west: missing from 3 searches; market: CW 26 Dec -9.5 vs STLY, £203.7 over its fortnight | Not quantified (P20 26 Dec list £503) | Corentin | 2026-12-21 |
| 12 | P20 | **a-p20-dec-0212 + a-reyhan-1912 (P20).** **DSO 3-7 Jan -5% -> 0%** (230 / 235 / 229 / 223 / 223 -> **242 / 247 / 241 / 235 / 235**; £1,140 -> £1,200); **16-27 Jan -5% -> 0%** (£2,687 -> **£2,830**; 16 Jan 247 -> 260, 19 Jan 240 -> 253, 24 Jan 204 -> 215). 28-30 Jan hold. | PriceLabs 3547481 > DSO | comp-west: **3-6 Jan P12 / -17.8%, 3.3% under the x0.85 line; 16-19 Jan P12 / -20.4%, 6.4% under the line; +5.3% supported (range 0 to +10% / 0 to +5.3%)**; same-id comps flat | £60 x 0.765 x 0.690 + £37 x 0.765 x 0.690 + £106 x 0.900 x 0.458 = **£95** (upper bound) | Corentin | 2026-12-22 |
| 13 | SEG EW13 EW19 P05 P11 P13 P20 P04 P06 | **t-pl-1819dec-0412 (engine layers), updated.** (a) **Booking Recency Factor off on SEG, EW13, EW19, P11, 3064856, 3090701.** (b) **Occupancy Based Adjustment -> Market Driven** on 3593000 / 3593001 (read Aggressive), 3166592, 3064196, 3064856, 3547481, 3562176, 3288517. (c) Orphan Day factor off on EW. (d) **Read 3166592 customizations and `reason` on P05 12 Feb** (February -6% with no DSO change), and SEG 29 Jan / 8 Feb. | PriceLabs > each listing > Customizations | pricelabs H3: **P05 February -£268 on 11 n; SEG -£179; 3090701 -£81; EW13 -£72 (Aggressive, recency ON, read live)**; summed **£670 of unlogged cuts overnight** (yday £507); market flat (no period moved more than 3.6 points) | Not quantified (removes engine cuts the comps reject) | Corentin / Reyhan | 2026-12-22 |
| 14 | P13 | **a-reyhan-2012 (P13) + a-reyhan-1612 (P13), twins distinct.** **3064856:** 3-7 Jan hold (-8%); **10-14 Jan -8% -> -3%** (150 / 151 / 155 / 157 / 159 -> 158 / 159 / 163 / 166 / 168); **15-20 Jan -5% -> 0%** (£1,013 -> £1,067). **3090701:** **3-7 Jan -8% -> -5%** (216 / 204 / 202 / 155 / 158 -> 223 / 211 / 209 / 160 / 163); **8-9 Jan -5% -> -4%**; **10-14 Jan -8% -> -4%** (-> 157 / 158 / 162 / 164 / 166); **15-20 Jan -5% -> -1%** (-> 176 / 177 / 171 / 175 / 178 / 178). Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: same-id comps flat (-0.6%); **10-13 Jan P25 / -18.7%** (-4.0% vs same-id), range +3.3% to +5.4%; **15-18 Jan P0 / -24.3%**, -11% / -13% under the quality line; 3-6 Jan P62, 5-7 Jan P50 (hold); pricelabs: **twins identical on 15 open nights (6-20 Jan)**; policy `twin_listings` | (£42 + £54) x 0.765 x 0.433 = **£32** (upper bound; one flat, 3064856 deltas; £14 under a-reyhan-2012, £18 under a-reyhan-1612) | Corentin | 2026-12-22 |
| 15 | P05 | **t-p05-valentine-2211 (stage 1, day 30): DSO 13-16 Feb -2% -> +10%** (428 / 400 / 392 / 396 = £1,616 -> **480 / 449 / 440 / 444 = £1,813**). Min 4 kept. | PriceLabs 3166592 > DSO 13-16 Feb | **comp-central refreshed the comps today: 12-16 Feb card £419.75 = P0 / -19% kept (£516.50, n 3), P17 / -4% wider; +10% supported (about P0 / -10% kept, P67 / +6% wider)**; market: half-term Mon-Wed 15-17 Feb P05 -£106.7 under the fortnight | £197 x 0.900 x 0.500 = **£89** (upper bound) | Corentin | 2026-12-22 |
| 16 | P11 | **a-discount-cut (P11 January), narrowed: DSO 6-20 Jan -5% -> 0%** (15 n £2,264 -> **£2,383**; e.g. 6 Jan 143 -> 151, 11 Jan 141 -> 148, 16 Jan 167 -> 176). 3-5 Jan hold; 21 Jan-15 Feb no change (fix-listing). Gated by row 24. | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **`recommend(0.33, 0.35)` raise +5%; 10 of 11 stays to 20 Jan P29-P43 kept (-3% to -19%)**; 21 Jan-15 Feb `recommend(0.17, 0.27)` fix-listing; market: 29 of 29 January nights under mixed P50, 12 under P25, Camden January +2.4 vs STLY | £119 x 0.763 x 0.333 = **£30** (upper bound) | Corentin | 2026-12-22 |
| 17 | P13 | **t-p13-monthly25-0512 (high).** Airbnb 3064856 **Monthly 25% -> 20%** (policy). | Airbnb 1571600691689064213 > Pricing > Discounts | channel §6: 3-31 Jan Monthly **-£1,199.50 = 25.0% of £4,798; -£239.90 vs 20%**; 3090701 at 20% | **-£239.90 per 28-night stay** (none on the books) | Corentin | 2026-12-22 |
| 18 | P20 | **t-p20-guests-1911 (confirm or revert, day 33).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | comp-west `personCapacity` 6 (06:58:11Z) | Not quantified | Corentin | 2026-12-22 |
| 19 | P11 | **a-p13-record (P11 darts), updated.** Record whether `darts_override_24oct` (+5%, set 23 Oct for the 13-17 Dec darts nights) was meant to cover 23-25 Dec; Reyhan removed the 23-25 Dec +5% on 21 Dec 00:15:42Z and the call here recognises it (conflict 1). Carried: P20 base 350 -> 330 vs policy; P13 base 250 not in policy. | `policy.json` | pricelabs H2; market §3a / §5 (Camden 25 Dec -15.1 vs STLY); comp-central P92 / +39% wider | Not quantified (record) | Corentin | 2026-12-22 |
| 20 | SEG | **a-reyhan-2011 (SEG -4%), updated: DSO 24 Jan-16 Feb -4% -> +5%** (24 n £6,953 -> **£7,607**; e.g. 24 Jan 256 -> 280, 5 Feb 339 -> 371, 13 Feb 320 -> 350), with recency off (row 13). Do not stack with ending the offer. Also confirm or revert: P05 / P20 February -2% (hold), P14 565 / 565, P20 min 180, P05 gap-blockers. | PriceLabs 3588993 > DSO | comp-central: **24-28 Jan P0 / -32% kept (n 5), 29 Jan-2 Feb P0 / -27% (n 6), 12-16 Feb P0 / -25% (n 6); P21-P36 wider**; `recommend(0.48, 0.26, P0)` raise +10%; engine -£179 overnight; market NW8 January +3.2, February +1.7 vs STLY | £654 x 0.720 x 0.483 = **£227** (upper bound) | Corentin | 2026-12-22 |
| 21 | SEG EW13 P11 P20 P05 | **t-gapfill-2012 (updated).** Min stay 1 on the last open night of a run when the next night is a check-in (price unchanged): **EW13 28 Dec (row 6), SEG 2 Jan, P11 25 Dec, P20 7 Jan and 30 Jan, P05 11 Jan, 28 Jan and 5 Feb; P05 27 Jan min 3 -> 2.** Not on P04 (policy min 3), P06 (numbers only), P12 (handback) or P14. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | pricelabs M4: unsellable arrivals listed; applied so far: SEG 20 Dec (unsold), EW19 21 Dec (on sale tonight), EW13 28 Dec min 2 (part) | Not quantified (each night can sell only as a single; e.g. P11 25 Dec £236, P20 7 Jan £223, SEG 2 Jan £508) | Corentin / Reyhan | 2026-12-22 |
| 22 | P05 P20 P06 EW19 P04 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 3) | Corentin | 2026-12-22 |
| 23 | P12 | **a-p12-hold (only if row 1 = continuing), updated.** **21-22 Dec min 3 -> 2**; Christmas hold (Reyhan's 23-25 Dec +2% is inside the range); **6-9 and 8-11 Jan -5% -> 0% (about +8%)**; **10-14 Jan -5% -> 0%**; 15-18 Jan about +5%; from 18 Jan hold the room. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: 21-24 Dec inside the supported 200-235 (band n 7); 6-9 / 8-11 Jan P0 / -22% to -24% vs comps; 10-13 Jan range -0.5% to +17%; 18-21 Jan card -8.2% on room -5.9% (28-day layer) | Not quantified (conditional) | Corentin | 2026-12-22 |
| 24 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 16. | `policy.json` | 3-19 Jan open (17 of 20 next-30 open nights) | Not quantified (decision) | Corentin | 2026-12-22 |
| 25 | SEG | **t-seg-bcom-1812 (updated) + t-seg-fee-1312 (day 9).** Booking.com test on **29 Dec-2 Jan, 2 adults** (expected Standard £797 / £779 / £822 / £705 = £3,103 before promotions); if missing: Room 1770470801, every rate plan on 29 Dec-1 Jan (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD); then Smoobu resend availability, then Partner Support. Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | occupancy: 20 Dec min 1 applied at +10%, unsold; channel §12: WAF 07:00:56Z; channel §10: SEG card cleaning £165 vs Smoobu / Booking.com £150 | Not quantified (Booking.com); £15 per stay (fee) | Corentin | 2026-12-22 |
| 26 | P12 P04 | **t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the cancelled P12 Booking.com 20-28 Dec reservation (fee or payout); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums are enforced on every flat; rate plan and reason for the 17 cancellations. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans > minimum stay | channel §12: **35 / 18 / 17 continuing since 24 Oct; no Booking.com booking since 15 Dec (6 days), none on an in-management flat since 8 Dec (13 days)** | Not quantified | Corentin | 2026-12-23 |
| 27 | SEG P11 P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 29 / 30 / 31 Dec / 1 Jan £797 / £779 / £822 / £705**; P11 23 / 24 / 25 Dec £265 / £264 / £272; P06 24 Dec £408 (computed here: ceil(354 x 1.15)); and the P11 9-14 Dec reservation price. P20 26 Dec dropped (blocked). | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §12: **0 of 5** (WAF 07:00:56Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-23 |
| 28 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-23 |
| 29 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried; not re-read | **£260.30 at stake (not verified)** | Corentin | 2026-12-23 |
| 30 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-23 |
| 31 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (eleventh day); 250 not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: with Reyhan's -8%, 10 Jan is already £150; 10-13 Jan P25 | Not quantified | Corentin | 2026-12-23 |
| 32 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (live: 3-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; 1-19 Feb min 4, 13 open nights inside 2 months). 7 Jan and 30 Jan are unsellable arrivals (row 21). | `policy.json`; PriceLabs 3547481 | comp-west `get_listing_date_overrides` 3547481; pricelabs M4 | Not quantified | Corentin | 2026-12-23 |
| 33 | P06 P13 | **t-p06-review-2711 / t-p13-review-2311.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)**, 3090701 4.42 (12). | Airbnb > Reviews | comp-central / comp-west: comp medians 4.67 / 4.75; ours unchanged | Not quantified | Corentin | 2026-12-23 |
| 34 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 3) | Corentin | 2026-12-23 |
| 35 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? | Airbnb P05 > Discounts | carried (channel 20 Dec) | £221.88 / £220.80 per stay (carried) | Corentin | 2026-12-23 |
| 36 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 3 confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: P13 cards fit 0.765 / 0.900 + £150 | about £87 per 5-night stay (carried) | Corentin | 2026-12-23 |
| 37 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0%. | Airbnb > 1657859794156786222 > Discounts | channel: 1657 4-7 Jan card 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-23 |
| 38 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026): keep or remove. | PriceLabs > Vrbo 4438728 > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-23 |
| 39 | Portfolio | **t-comps (updated).** Record: P04 comp 985683261536682900 retired (no price 4 days) and replaced by 1561622457725657732; P01 set retired. Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-east; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-23 |
| 40 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-p11-bcom-stack, a-reyhan-1312, a-reyhan-1612 (P11 part), a-reyhan-1912, t-seg-bcom-1112, t-p20-delivery:** carried questions (see JSON). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-23 |

**Carried medium items** (a-amenities, a-p04-monthly, a-p20-conversion, a-tidy, a-titles, t-p05-0609, t-p13-commission, t-unmapped) are in the JSON with today's status.
- **a-tidy gains:** P06 Smoobu vs PriceLabs mismatch gone; `booked_price` moved on 166 of 212 booked nights overnight; Smoobu pagination fault day 25; Smoobu clock UTC+1 on one record; kpi_pack `forward_occ_30` still misses the P20 26 Dec Smoobu block and counts blocked nights; SEG / EW13 / EW19 still not in `id_map` / `reservations.csv`; comp rows no longer duplicated.

## Top 5 for today
1. **Tonight and this morning:** EW13 (N1 compressed: 62.9% vs 49.1%) **21-23 Dec back to 0% and 22-23 Dec min 2; 28 Dec min 1**. **Push P20 (crosses 24 h at 08:36Z) and P04 (11:22Z; 5 Jan Smoobu £119 vs PriceLabs £148).** Say whether the **P20 26 Dec Smoobu block** is intended.
2. **Reyhan's 20-21 Dec sessions (a-reyhan-2012; 40 entries, 28 saves, 21 cuts, about -£766; two different IP addresses on one login, eighth day).** Confirm or revert: **P05 January -8% (to 0% on 4-11 / 24-28 Jan, -5% on 21-23 Jan: +£439)**, P04 February -5% (to -2%, +5% on 18-19 Feb), P13 10-14 Jan -8% (to -3% / -4%), EW13 -12% min 3, SEG NYE cuts. Recognise EW13 3 Jan +20%, EW19 21 Dec min 1, SEG 20 Dec min 1, P11 23-25 Dec 0%. The ctx21 "nightly wave" was this session.
3. **Decide the critical items:** P12 day 18 (51 open nights, £10,619; 5th / 6th post-handback overrides); close 1455 on 2-4 Jan now (day 52; it also takes 2-night stays); confirm or revert the P06 reopening (day 13; the price mismatch is closed); read the Airbnb rules behind the 0.765 / 0.68 layers (day 53; **the new P04 booking paid exactly 0.765: -£105.52**).
4. **Scott Ellis NYE: revert Reyhan's two cuts (31 Dec +20%, 1-2 Jan 0%: £3,205 -> £3,329)**; the 20% offer (29 Dec-3 Jan -£897.40, day 30) stays your separate call, do not stack.
5. **Undo the PriceLabs discounts the comps reject:** P04 4-18 Jan +5% / 19-31 Jan 0%; P20 3-7 and 16-27 Jan to 0%; P11 6-20 Jan to 0%; P13 15-20 Jan to 0% / -1% (twins distinct); P05 Valentine +10% (comps refreshed); SEG 24 Jan-16 Feb to +5%; recency off and Market Driven where read Aggressive (engine took £670 overnight). Refresh day 34: FAIL 9/18.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - Tiers today (channel §2, §7; comp-west fits): **0.765** at lead 1-28 (**realised again: P04 21-24 Dec, exactly**); **0.900** to lead 57; **0.850** same day; **0.720 Scott Ellis and both Eagle Wharf flats**; **0.800 on EW 28-night cards at lead 50 / 63 (no extra layer)** vs **0.680 paid on the EW long stays booked inside 28 days**; P13 28-night 0.750 (3064856, Monthly 25%) / 0.800 (3090701).
  - Owner net per £100 Smoobu (channel §9): Airbnb model £84.50; observed £71.83 / £64.64 / £60.84 at 0.850 / 0.765 / 0.720; EW long stays £57.46; Booking.com model £97.75; Direct model £90.00.
  - Target: **Airbnb 1.00x before visible discounts, and monthly stays at exactly 0.80, by 2026-12-24** (rows 3, 22, 36).
- **Engine-side discounts (your direction).** Overnight the engine alone took **£670** off open nights with no edit (P05 February -£268, SEG -£179, 3090701 -£81, EW13 -£72), and Reyhan's saves about **-£766**. Live PriceLabs cuts: **-20% P12 20-22 Dec; -12% EW13 21-23 Dec; -10% P04 4-31 Jan; -8% P05 4-9 / 12-31 Jan, P13 3-7 / 10-14 Jan**; -5% P04 February, P11 3-31 Jan, P20 3-7 / 15-27 Jan, P13 2 / 8-9 / 15-31 Jan, SEG 1-2 Jan, P12 January; -4% SEG 4 Jan-28 Feb; -2% P05 / P20 February; Aggressive OBA on EW13 (read) and 7 others (carried); recency ON on SEG, EW13, P11. KPI: open-night price lost overnight with no edit (today £670). Target: only your recorded overrides, Market Driven bands and recency off by 2026-12-23 (rows 5-9, 12-16, 20).
- **Mid-term (28+ nights) pipeline.** EW sold 87 nights into N1's softest months (February -7.1 vs STLY). The same holes exist on **P04 4-31 Jan (28 open n, Barking January 8.8%), P11 3-19 Jan (17 n), P13 3-19 Jan (17 n), P05 21-28 Jan**. Play: once row 3 stops the EW inside-28-days layer on 28+ nights and row 17 sets P13 Monthly to 20%, keep the policy monthly 20% visible and add no PriceLabs cut on top. Today's evidence that it works: EW 28-night cards at lead 50 / 63 already pay 0.80. KPI: monthly stays paid at 0.80 x PriceLabs. Target: one 28+ night stay on P04 or P11 by 2027-01-15. 91+ nights: NOT CHECKED (no listing set up for it).
- **Booking.com.** Since 24 Oct **35 bookings / 18 confirmed / 17 cancelled (continuing)**, unchanged; **no Booking.com booking since 15 Dec (6 days), none on an in-management flat since 8 Dec (13 days)**. P11 (Booking.com only) and P13 (50.7% Booking.com) depend on it. Target: cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 25-27).
- **Distribution.** Nights offered that are not ours or not sellable: P12 21-27 Dec and 6 Jan onward on three channels (row 1); 1455 sells booked 2-3 Jan and takes 2-night stays (row 2); P06 24-26 Dec if not confirmed (row 4); **9 unsellable last nights of open runs** (row 21); P20 26 Dec now closed by an unexplained block (row 11). Target 0 by 2026-12-22.
- **Airbnb monitoring (made 7-20 Dec vs 23 Nov-6 Dec, mapped; channel §11):** **6 / 42 n / £172.25 per n vs 6 / 20 / £201.15** - count level, nights +110%, £ per night -14.4%. **Scott Ellis 0 vs 1 (none for 22 days); EW 3 vs 4 bookings, 90 vs 26 nights, £127.05 vs £157.78 per n (-19.5%).** Unsynced 1455 NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).** KPI: card vs like-for-like median. Today **SEG NYE P0-P33 rated (-4% to -12%), late January P0 kept (-25% to -32%); EW13 Christmas P20-P50 kept; EW13 3 Jan card room £132.48 (under the floor); EW monthly sold at 0.68**. Target **-10% or better and no card under the floor by 2026-12-23** (rows 6, 8, 20); then 3 reviews each by 2027-01-31 (EW13 next 7 is 0% vs 53% at mid-pack prices: comp-central reads it as a review gap, not a price gap).
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.79 (24) |
  | P13 3090701 / 3064856 | 4.42 (12) / 4.21 (14) | 4.75 (16) |
  | P06 | 4.36 (14) | 4.67 (35) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | P05 | 4.74 (42) | 4.50 (17) |
  | P20 | 5.0 (5) | 4.805 (18.5) |
  | Scott Ellis | 0 reviews | 4.88 (35) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.81 (35.5) |
  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - The -0.15 cap binds on P12, synced P04 and 3064856; 3090701 at -0.132; P06 at -0.124; **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its January reverts stop inside the line (row 7).
  - Fixes: read and answer the recent reviews (row 33); map 1455 to keep its 26 reviews (row 2); review requests after the December stays (P13 15-22 Dec, P04 16-20 Dec, EW13 17-20 Dec, P06 17-24 Dec, P05 15-21 Dec, P11 19-22 Dec, P20 19-26 Dec, P04 21-24 Dec). Target: P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.** P11 after 20 Jan and on 12-15 Feb: `recommend` fix-listing (P12 / -23% kept on Valentine, behind market on next 60: visibility, not price). P12 fix-listing (if continuing). EW December gap is 0 reviews (fix-listing 0%). P13 twin visibility rotates in search (cause NOT CHECKED); no lift / view amenity listed (a-amenities). P20 parking first photo and capacity (row 18); no "Free cancellation" pill on ours. **Weekend min stays:** P13 is not offered on any January Fri-Sun nor 5-7 / 12-14 Feb (comp medians £207.50-£256.50); SEG late-January weekends need 4 nights: your call (reported, not proposed for P13).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60 (mapped and unmapped).** **Unsellable last nights** (row 21): EW13 28 Dec, SEG 2 Jan, P11 25 Dec, P20 7 / 30 Jan, P05 11 / 28 Jan, 5 Feb (+ P05 27 Jan min 3 on 2 nights); P12 27 Dec and P06 26 Dec numbers only. Min-1 gap fills live: P05 21 / 29 Dec (gap-blockers), EW13 3 Jan £184, EW19 21 Dec £200 and 30 Dec £334.
  - Min 4+ on open nights inside 2 months (pricelabs M4): P14 25, P04 19 (1-19 Feb, re-saved by Reyhan), P20 13, SEG 13, P05 10, P13 7 each, EW13 3. EW13 profile: weekend min 4 within 90 days (above the 2-3 policy band).
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). Target 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £64.64 on a 0.765 Airbnb booking like today's P04 sale. Every Airbnb card today (0.72-0.85) is below the Direct model, so "Direct is the cheapest guest price" fails against Airbnb (channel §9).
- **Event compression** (market §4-§5): **like-for-like misses £20.6 over 6 nights** (20 Dec £73.2 over 12). **On compressed nights: EW13 tonight £21.5 (N1 62.9% vs 49.1%; row 6) and P13 3064856 14 Feb £4.8 (England v France).** Others are verified events without compression: P20 Cisco Live 9-11 Feb £14.0, P11 23 Dec £1.7.
  - **Next (verified 21 Dec):** darts resumes 27 Dec (R3-R4), QF 1 Jan, SF 2 Jan 19:30, final 3 Jan 20:00 (P11 3 Jan +£13.9 over its fortnight: priced); Disney On Ice O2 24 Dec-3 Jan; **NYE: compression in every submarket** (NW8 67.5% vs 50.7%, priced on SEG); Arsenal v Ipswich 2 Jan, v Brentford 5 Jan (19:15 vs 19:30 conflict), v Newcastle 23 Jan (17:30 vs 15:00 conflict); EAG360 12-14 Jan; **Anirudh O2 15 Jan (new)**; aespa O2 16 Jan; Source Fashion 19-21 Jan; MegaCon 23-24 Jan; Genomics 27-28 Jan; Cisco Live 8-12 Feb (no CW compression yet); **Strictly Live O2 12-14 Feb (new)**; England v France 14 Feb; **half term 15-19 Feb (Barking 18-19 Feb +15.3 / +14.0 vs STLY: row 9; Mon-Wed 15-17 Feb under the fortnight on 6 units, market suggests +5%, estimate)**; England v Italy 20 Feb; motor shows 26-28 Feb; **C2C O2 12-14 Mar and England v Scotland 13 Mar: CW 14.3% vs 6.1%, priced**; London Book Fair 16-18 Mar; **UFC O2 20 Mar (new)**. UNVERIFIED, not used: Hot Wheels O2 (15 vs 16 Jan conflict), Disney Worlds Collide (15-16 vs 19-20 Feb), Charli XCX, Kasabian, Chinese New Year parade, Champions League.
  - **Market flat overnight** (no period moved more than 3.6 points): every price move is Reyhan or the engine. Mile End weakest (to January), N1 February -7.1; Shepherd's Bush leads Christmas-NYE (+1.7 / +3.8); St John's Wood (+3.7), NW8 (+3.2) and Camden (+2.4) lead January; Barking January -2.9.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (21 Nov-20 Dec, 14 units) | **37.6%** (158 n; 20 Dec 38.3%, 161 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£219.30** (20 Dec £217.05) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£82.50** (20 Dec £83.20) | £129 | 2026-12-31 |
| Revenue, last 30 | **£34,649.41** (158 n; window roll: 20 Nov out 8 n / £1,630.53, 20 Dec in 5 n / £1,335.55) | - | - |
| Last 365 | **2,318 n / £436,392.29** / 48.9%, ADR £188.26, RevPAR £91.97 (20 Dec 2,316 / £435,478.95 / 48.8% / £188.03 / £91.78) | - | - |
| Booked next 30 (Smoobu, occupancy.md) | **45.6%** (88/193, £23,505.41) handback-aware, 20 Dec 45.6% (89/195, £24,284.40); continuing **43.5% (97/223, £25,358.48)** | each unit at least market + 10 pts | 2026-12-23 |
| Booked next 60 (Smoobu) | **28.2%** (105/373, £27,501.37); continuing **26.3% (114/433, £29,354.44)** | at least market + 10 pts | 2026-12-23 |
| Pickup | **1 booking since 20 Dec (P04, 3 n, £343.48, lead 1, 0.765)**; 7-day net **+11 n / +£1,483.32** (20 Dec +8 / +£1,139.84); unmapped +87 n / +£10,956.16 | at least 10 bookings a week, net positive | 2026-12-23 |
| P04 forward | **46.7% (14/30), Soft** vs market 22%; booked 21 Dec-3 Jan | 60%+ | 2026-12-23 |
| P05 forward | **66.7% (20/30)** vs 42% | 65%+ (met; hold) | 2026-12-23 |
| P11 forward | **33.3% (10/30), Soft**; 6-20 Jan P29-P43 kept | at least market (35%) + 10 pts | 2026-12-23 |
| P13 forward | **43.3% (13/30), Soft** vs 33%; 10-20 Jan P0-P25 | January 3-19 at least market + 10 pts | 2026-12-28 |
| P20 forward | **69.0% (20/29)** vs 33% (26 Dec blocked) | 60%+ (met) at ADR not below P25 | 2026-12-23 |
| P06 (reopened) | **11/14 = 78.6%** vs market 40%; open £1,092 (Smoobu = PriceLabs) | decision recorded | 2026-12-21 |
| Scott Ellis forward (unmapped) | **83.3% (25/30)** vs NW8 38%; NYE £3,205 open; 20 Dec unsold | NYE sold at £3,329+ | 2026-12-29 |
| Lapsed unsold | 20 Dec: mapped P14 £565 (P04 blocked); unmapped SEG £368, EW19 £180, EW13 £184. Tonight open: P05 £1,952, P14 £565; EW13 £178, EW19 £200 | 0 avoidable | 2026-12-22 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -53.0% (30 d)** | decision recorded | 2026-12-21 |
| 18 Oct raised flats, net since rise | **+82 n / +£19,791.98 continuing; +72 / +£17,749.88 handback-aware (unchanged)**; like-for-like +38 / +£9,794.21 and +48 / +£11,836.31; P04 comparison +60 / +£7,438.41 (+3 / +£343.48) | positive without P05 | 2026-12-23 |
| Booking.com since 24 Oct | **35 / 18 / 17 continuing**; none since 15 Dec | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com markup applied | **NOT CHECKED (WAF); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-23 |
| Airbnb hidden layers | **£5,992.86 confirmed / £8,591.72 incl. estimates** (+£105.52, P04), day 53; 11 of 12 post-21 Oct bookings below policy | 1.00x before visible discounts; monthly at 0.80 | 2026-12-24 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-22 |
| Engine cuts with no edit (overnight) | **£670** (P05 Feb -£268, SEG -£179, 3090701 -£81, EW13 -£72; 20 Dec £507); Reyhan's saves about -£766 | £0 (Market Driven, recency off) | 2026-12-23 |
| PriceLabs refresh | **t-pl-push-1811 day 34: strict 9/18 FAIL (thirteenth night)**; P04 refreshed not pushed; P20 no refresh since 20 Dec 08:36Z | rule decided; 3 clean mornings | 2026-12-22 |
| PriceLabs = Smoobu (mapped open nights) | **P04 4 nights differ (4 / 5 / 20 Jan, 19 Feb)**; 0 elsewhere; P06 mismatch closed; 3090701 / SEG / EW unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 15 open nights (6-20 Jan)** | always different (policy) | 2026-12-22 |
| Unsellable nights (next 60) | **0 orphans; 9 unsellable last nights** (pricelabs M4) | 0 outside policy | 2026-12-22 |
| Barking two-listing risk | **1455 sells booked 2-3 Jan and takes 2-night stays** | 0 | 2026-12-21 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-23 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P0-P33 rated; SEG late January P0 kept; EW13 3 Jan card room £132.48 (< floor); EW monthly 0.68 (inside 28 days)** | -10% or better; no card under the floor | 2026-12-23 |
| Missed compression | **£20.6 / 6 n like-for-like**; on compressed nights EW13 tonight £21.5, P13 14 Feb £4.8 | under 5 nights and under £30 (met) | 2026-12-23 |
| Forecast hits (market) | 19 Jan 5 of 6 (18 Jan 3 of 6) | - | - |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-23; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74; comp medians 4.50-4.83; P20 5.0 (5); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Booking.com live:** NOT CHECKED (AWS WAF challenge 07:00:56Z; not retried, not bypassed). Scott Ellis bookability, Standard vs Smoobu (+15%), promotions in force, plan minimums and fees all unverified. Source: Booking.com extranet > Room 1770470801 and rate plans (rows 25-27).
2. **Smoobu block authors:** who created P20 26-27 Dec, P04 20-21 Dec and P11 25-26 Dec (created and removed) on 20 Dec: not in the data. Source: Smoobu > activity / you (row 11).
3. **P04 21-24 Dec booking:** which Airbnb listing took it (1657 inferred from the £142 cleaning; 1455 not excluded), what the 15:36:40 (Smoobu) modification changed, and Airbnb's own breakdown: NOT CHECKED. Source: Airbnb host > Reservations (row 3).
4. **Engine causes:** P05 February -6% (no DSO change), SEG slide beyond 30 days, P13 5 Jan OBA swing, P04 4-5 Jan OBA to 0%, 18 Feb file-edge resets. Customizations for P05, P04, P12, P13, P20 and SEG not read today. Source: PriceLabs `get_listing_prices` with `reason`; Customizations (row 13).
5. **EW long stays:** the inside-28-days reading of the 0.68 is an estimate (no open EW 28-night run inside 28 days to test); Airbnb breakdowns and the Smoobu Airbnb rules on 3593000 / 3593001 NOT CHECKED. `booked_price` moves after booking (166 of 212 nights overnight), so EW19 -£1,183.20 stays an estimate. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb (row 3).
6. **Airbnb layer (0.765 / 0.900 / 0.850)** and the £150 Airbnb cleaning: inferred from exact fits, not seen as a setting. Source: Smoobu > Channel Manager > Airbnb > Default pricing rules (rows 3, 36).
7. **Refresh:** why the nightly wave skips live listings (ninth night); why P04 refreshed without pushing; what triggered the unlogged P20 08:35:59Z refresh and P11 Vrbo 09:08:27Z push; the 20 Dec 11:2xZ save pushes are not visible (only the latest push is stored). Source: PriceLabs support (row 10).
8. **Login:** who is behind the second IP address on Reyhan's login: NOT CHECKED (eighth day). Source: you / PriceLabs account users (row 5).
9. **P12:** owner agreement on the handback date; whether the public Vrbo page and Booking.com show P12 open; Booking.com fee on the 17 Dec cancellation: NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (rows 1, 26).
10. **1455:** 21 Dec-1 Jan closure is inferred from search misses only; its fees and why 2-4 / 3-5 Jan searches were not returned by channel (comp-east returned them) NOT CHECKED. Source: Airbnb host 551951609 > 1455 calendar (row 2).
11. **Vrbo** (proxy refused, 403), **Agoda** (not tried) and **Direct** (no URL) NOT CHECKED; Vrbo +8% and Direct -10% unconfirmed. P11 positions use the list basis and the carried 0.763 ratio (estimate).
12. **Comps:** SEG rated n 1-3 on NYE; P20 26 Dec like-for-like n 0 (17th day); P11 Christmas kept n 2-3; P05 kept n 2-4 (12-16 Feb n 3); EW 3 Jan kept n 0-1, 30 Dec wider n 3; P04 Christmas n 0-1 (sold anyway). "Not returned = booked" is weak. Survivor bias on holiday stays.
13. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace UNKNOWN except P12 (continuing), P11 and P13 (STLY incomplete) and P02.
14. **Tonight's prices:** `prices.csv` starts 22 Dec; 21 Dec prices after the saves on P04, P12, EW13 and EW19 come from Smoobu (occupancy, channel) or `final_price` (market, comp-east).
15. **Events:** search-result summaries from official domains; theo2.co.uk not fetchable in this session; no attendance figures. Fortnights around Christmas are thin (P11 23 Dec on 3 nights; EW tonight on 4).
16. **Smoobu clock:** UTC+1 on one record (P11 block vs PriceLabs `cancelled_on`); not confirmed account-wide. Smoobu pagination fault day 25 (affected records outside every window).
17. **P15-P19:** second Smoobu and PriceLabs accounts not connected (t-unmapped).

```json
{
 "scoreboard": {
  "note": "21 Dec 2026. Last 30 nights = 21 Nov-20 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 161 - 8 + 5 = 158; £34,944.40 - £1,630.53 + £1,335.55 = £34,649.42, pack £34,649.41, 1p rounding). Last 365 from kpi_pack portfolio_last365 (2,316 - 3 + 5 = 2,318; £435,478.95 - £422.23 + £1,335.55 = £436,392.27, pack £436,392.29). Forward and pickup from occupancy.md (live Smoobu 06:56Z, 21 Dec-19 Jan / 18 Feb), handback-aware per policy, continuing-P12 view alongside; kpi_pack forward_occ_30 starts 22 Dec, counts blocked nights and misses the P20 26 Dec Smoobu block, so occupancy.md is used. One booking since 20 Dec (P04 Airbnb 21-24 Dec). Scott Ellis and Eagle Wharf are unmapped and not counted. Hidden-layer ledger from channel.md. Refresh from pricelabs push table. Engine moves from pricelabs (prices.csv 20 vs 21 Dec), summed here. Missed compression from market §5. Booking.com live NOT CHECKED (WAF). RGI unknown: no comp occupancy.",
  "items": [
   {
    "label": "Occupancy last 30",
    "value": "37.6% (20 Dec 38.3%)"
   },
   {
    "label": "ADR last 30",
    "value": "£219.30 (20 Dec £217.05)"
   },
   {
    "label": "RevPAR last 30",
    "value": "£82.50 (20 Dec £83.20)"
   },
   {
    "label": "Revenue last 30",
    "value": "£34,649.41 / 158 n (window roll: -8 n / £1,630.53 out, +5 n / £1,335.55 in)"
   },
   {
    "label": "Last 365",
    "value": "2,318 n / £436,392.29 / 48.9% / ADR £188.26 / RevPAR £91.97"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "45.6% (88/193, £23,505.41); continuing 43.5% (97/223, £25,358.48)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "28.2% (105/373, £27,501.37); continuing 26.3% (114/433, £29,354.44)"
   },
   {
    "label": "Pickup",
    "value": "1 booking since 20 Dec (P04 Airbnb 21-24 Dec, 3 n, £343.48, lead 1); 7-day net +11 n / +£1,483.32"
   },
   {
    "label": "18 Oct raised group, net",
    "value": "+82 n / +£19,791.98 continuing; +72 / +£17,749.88 handback-aware (unchanged); P04 comparison +60 / +£7,438.41"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "35 / 18 / 17 continuing; none since 15 Dec"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£5,992.86 confirmed / £8,591.72 incl. estimates (+£105.52 P04), day 53"
   },
   {
    "label": "Engine cuts overnight, no edit",
    "value": "£670 (P05 Feb -£268, SEG -£179, 3090701 -£81, EW13 -£72); Reyhan's saves about -£766"
   },
   {
    "label": "PriceLabs refresh",
    "value": "Day 34: strict 9/18 FAIL (thirteenth night); P04 refreshed not pushed; P20 last push 20 Dec 08:36Z"
   },
   {
    "label": "PriceLabs = Smoobu",
    "value": "P04 4 nights differ (4 / 5 / 20 Jan, 19 Feb); P06 mismatch closed"
   },
   {
    "label": "Missed compression",
    "value": "£20.6 / 6 n like-for-like; EW13 tonight £21.5 on a compressed night"
   },
   {
    "label": "Scott Ellis NYE",
    "value": "£3,205 open (29 Dec-2 Jan); proposed £3,329 (revert Reyhan's cuts); offer -£897.40 on 29 Dec-3 Jan"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy)"
   },
   {
    "label": "Direct share",
    "value": "1.47% (carried)"
   },
   {
    "label": "Actions",
    "value": "61 open / 1 new / 5 done today"
   }
  ]
 },
 "actions": [
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 18, decide today: P12 still on sale after the handback: 51 open nights 22 Dec-19 Feb £10,619 (pricelabs; Smoobu = PriceLabs) + tonight £215 (Smoobu, min 3); continuing next 30 9/30 = 30.0% (£1,853.07), open 21-27 Dec £1,780 and 6-19 Jan £2,639 (occupancy); Airbnb bookable on 14 of 18 stays (comp-east); Reyhan's 5th and 6th post-handback overrides 20 Dec 11:18-11:19Z and 21 Dec 00:15Z (20-22 Dec -20% min 3, 23-25 Dec +2% min 3, 26-27 Dec 0%, 10-14 / 17-21 Jan -3% -> -5%; -£90 on saved nights; Vrbo copies); 27 Dec a one-night run before the 28 Dec check-in; Booking.com NOT CHECKED; close everywhere from 21 Dec except 28 Dec-5 Jan, or update policy.handbacks.P12",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 52, not fixed: 1455 still offers 2-5 Jan £599.41 incl. cleaning (channel 06:59:44Z, identical 18-21 Dec), 2-4 Jan £226/n and 3-5 Jan £210/n (comp-east) over the booked 27 Dec-4 Jan stay; new: 1455 accepts 2-night stays (2-4, 3-5, 19-21 Jan) against listing_facts.P04.min_stay_rule; P04 now booked every night 21 Dec-3 Jan; close 2-4 Jan now, then 21 Dec-4 Jan, then unlist or block and map to 3562176",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04",
   "priority": "critical",
   "title": "Day 53, not fixed. New realised loss: P04 Airbnb 21-24 Dec (created 20 Dec 13:49 Smoobu, lead 1) room £343.48 = exactly 0.765 x Smoobu rate at booking £449, -£105.52 (first Airbnb booking since 17 Dec). Ledger £5,992.86 confirmed / £8,591.72 incl. estimates (strict £5,859.32 / £8,591.72); 11 of 12 Airbnb bookings made after 21 Oct below PriceLabs minus policy stay discounts. Cards today: 0.765 at lead 1-28 (P04 1657, P05, P06, P12, P13 x2, P20), 0.850 at lead 0, no hidden 0.9 on 28+ night cards; EW 28-night cards at lead 50 / 63 = 0.800, so the EW 0.68 is an inside-28-days layer on 28+ nights (estimate). Read the breakdowns (EW13, EW19, P20 8-16 Jan, P13 15-22 Dec, P04 21-24 Dec) and the Smoobu Airbnb rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701; then remove the hidden 0.9, the 15% last-minute within 28 days and any last-minute rule on 28+ night EW stays; keep visible discounts; change nothing until read",
   "gbp": 5992.86
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 13, unconfirmed: Smoobu block still from 4 Jan 2027; confirm the reopening of 21 Dec-3 Jan (policy intentional_blocks P06) or revert; next 30 11/14 = 78.6% (£2,845.11); 24-26 Dec mismatch CLOSED: Smoobu £1,092 (354/357/381) = PriceLabs after the 21 Dec 00:17:09Z push (triggered by Reyhan's 25-26 Dec +10% -> +5% save; the earlier £1,142 vs £1,213 cause NOT CHECKED, now moot); push-to-push 41 h 18 m; Airbnb 24-27 Dec room £835.37 (0.765); comp-central P38 / -19% wider (numbers only)",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 21 Dec: check only: open the Airbnb guest breakdowns of P05 12-21 Jan (-£589.17 beyond the card), 6-11 Feb, 1 Feb night, P20 31 Jan-7 Feb (-£172.14) and 8-16 Jan (0.854, -£195.51), P06 27 Dec-4 Jan (-£368.36) and EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517; change nothing; £1,637.68 realised beyond the cards (partly estimates)",
   "gbp": 1637.68
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "NEW: Reyhan's 20-21 Dec sessions, 20 Dec 11:18:45-11:24:27Z and 21 Dec 00:15:19-00:18:27Z: 40 log entries / 28 saves (+12 Vrbo / child copies), two different IP addresses on one login (eighth day); session 2 is the ctx21 'nightly wave' (each live listing pushed 31-49 s after its save). 21 of 28 saves cut (about -£766 day-on-day on the saved ranges). Confirm or revert: P05 4-9 / 12-31 Jan -5% -> -8% (-£454; to 0% on 4-11 / 24-28 Jan, -5% on 21-23 Jan: +£439); P04 1-28 Feb -2% -> -5% min 4 (-£56; to -2% on 1-17 Feb, +5% on 18-19 Feb); P13 3-7 / 10-14 Jan -8% copied to 3090701 (twins identical on 15 nights; 10-14 Jan to -3% / -4%, 3-7 Jan hold 3064856, 3090701 to -5%); EW13 21-23 Dec -12% min 3 (to 0%, 22-23 Dec min 2); SEG 31 Dec +20% -> +10% and 1-2 Jan -2% -> -5% (to +20% / 0%); P12 overrides (with the handback); P04 22-23 Dec -10% min 2 and 20-21 Dec -12% moot (sold 21-24 Dec, -£16.07 room). Recognise: EW13 3 Jan +20% (£184), EW13 28 Dec min 6 -> 2 (finish to 1), EW19 21 Dec min 1 at +5%, SEG 20 Dec min 1 at +10% (unsold), P11 23-25 Dec +5% -> 0% (fits the market), P06 25-26 Dec +5% (numbers only). Ask who else uses the login. Sized: P05 £213 + P04 February £25 + P13 10-14 Jan £14 = £252 (upper bound)",
   "gbp": 252
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 34: strict rule FAIL thirteenth night, 9/18 on recorded data (at most 13/18); the 21 Dec 00:15-00:19Z live pushes are Reyhan's saves (31-49 s after each), the nightly wave covered no live listing for the ninth night (P02 missed by 39 s); P04 refreshed 21 Dec 00:16:59Z but NOT pushed (last push 20 Dec 11:22:31Z; crosses 24 h 11:22Z): Smoobu != PriceLabs on 4 Jan £141/£148, 5 Jan £119/£148, 20 Jan £130/£123, 19 Feb £196/£166 (kpi_summary 4 nights); P20 unlogged refresh/push 20 Dec 08:35:59/08:36:00Z, none since (crosses 24 h 08:36Z; 34 open nights £8,074); P06 41 h 18 m; P11 Vrbo not pushed after Reyhan's copy; P05's usual 06:44Z refresh did not happen; push P04 and P20 today, decide the rule, raise with PriceLabs support",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 21 Dec: 20-23 Dec items moot (21-24 Dec sold on Airbnb 20 Dec at Reyhan's -12% / -10%; 20 Dec blocked 13:50 Smoobu); January -10% still live and not supported: comp-east 4-18 Jan 1657 P25-P40, -23% to -32% vs comp median, ranges start at +10% to +25%; 19-31 Jan ranges start at -9% to +4%; market 14 of 28 January nights under P25 (Barking January -2.9 vs STLY); 4-18 Jan -10% -> +5% (£1,836 -> £2,143), 19-31 Jan -10% -> 0% (£1,666 -> £1,852); stated override: stop at +5% / 0%; £307 x 0.467 + £186 x 0.233 = £187 upper bound",
   "gbp": 187
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Offer day 30: every SEG card 0.72 x Smoobu + £165; 29 Dec-3 Jan £2,307.60 vs Smoobu £3,205 (-£897.40), 29 Dec-2 Jan -£755.16. NYE call (comp-central +10% vs market hold; both reject Reyhan's 21 Dec cuts): revert the cuts only: DSO 31 Dec +10% -> +20% (714 -> 779), 1-2 Jan -5% -> 0% (613/508 -> 645/535), 29-30 Dec hold (693/677): £3,205 -> £3,329; yesterday's +6.3% target withdrawn (engine moved 1 Jan +£59); £124 x 0.720 x 0.833 = £74. Offer is Corentin's separate call (0.18 x £3,205 x 0.833 = £481), do not stack; no SEG Airbnb booking for 22 days; January weekends need 4 nights; confirm property, channels, capacity, cleaning, base 450; map",
   "gbp": 74
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 20, partly applied (Reyhan 20 Dec): EW13 3 Jan +20% (£184, recognised), EW19 21 Dec min 1 at +5% (on sale tonight £200, Airbnb room £160.00), EW13 28 Dec min 6 -> 2 (finish to 1). Not applied: floor 150 -> 165, occupancy profile (live: Aggressive, -30% at 10% occupancy within 15 days) to Market Driven, Booking Recency off, Orphan factor off, end the 20% offer (your call). New: Reyhan cut EW13 21-23 Dec to -12% min 3 on a compressed N1 night (62.9% vs 49.1%, +3.5 vs STLY) and min 3 removed the 22-24 Dec stay: DSO -12% -> 0% (176/181 -> 200/206; tonight 178 -> about 202), 22-23 Dec min 2; EW13 3 Jan card room £132.48 still under the £150 floor; EW13 24-27 Dec hold (-5% if unsold 23 Dec); EW13 Feb +10% (comp-central) not taken: N1 February -7.1 vs STLY; map as P21 / P22; £49 x 0.720 x 0.700 = £25 upper bound",
   "gbp": 25
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Updated 21 Dec: no new long stay; EW13 4 Jan-8 Feb (35 n, £4,251.36) and EW19 31 Dec-21 Feb (52 n, £6,704.80) unchanged; -£750.24 exact (18 Dec reference) / -£1,183.20 estimate. New (channel live 06:59:08Z / 06:59:11Z): EW 28-night cards at lead 50 and 63 are 0.800 host side (Special offer 20%, no extra layer), so the extra 15% (0.68 = 0.80 x 0.85) bites only inside about 28 days: most likely the EW last-minute 15% rule applying to 28+ night stays (estimate; no open EW 28-night run inside 28 days to test). Setting: Smoobu > Channel Manager > Airbnb > 3593000 / 3593001 > Default pricing rules: no last-minute rule on 28+ night stays; open both Airbnb breakdowns",
   "gbp": 750.24
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Updated 21 Dec: NOT reverted; Reyhan went deeper on 20-21 Dec (a-reyhan-2012). Still live from this batch: P04 4-31 Jan -10% min 3 (a-p04-dec-0912: to +5% on 4-18 Jan, 0% on 19-31 Jan) and P20 3-7 Jan -5% (a-p20-dec-0212: to 0%). Overwritten on 20-21 Dec: EW13 20-23 Dec, EW19 19-21 Dec, P12 20-22 Dec / January, P11 23-25 Dec (+5% -> 0%). Moot: P04 20-21 Dec (sold / blocked), SEG 19-20 Dec (passed unsold). Login question carried into a-reyhan-2012",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 21 Dec: comp-west (comps held, same-id medians flat): 3-6 Jan P12 / -17.8%, 3.3% under the x0.85 line; 16-19 Jan P12 / -20.4%, 6.4% under (18 Jan entered the 28-day layer); +5.3% supported: DSO 3-7 Jan -5% -> 0% (£1,140 -> £1,200), 16-27 Jan -5% -> 0% (£2,687 -> £2,830); 28-30 Jan hold. 26 Dec: blocked in Smoobu 20 Dec 12:17 (Smoobu; author not in data) and not offered on Airbnb; PriceLabs still shows it open at £503: the 'hold, -5% if unsold on 23 Dec' plan is moot while blocked; £60 x 0.765 x 0.690 + £37 x 0.765 x 0.690 + £106 x 0.900 x 0.458 = £95 upper bound",
   "gbp": 95
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 21 Dec: still live: P05 21 Dec (tonight, £1,952, card 0.85) and 29 Dec (£2,217, card £1,696.00) +300% min 1 gap-blockers: confirm intent; P20 26 Dec +100% min 1 now behind a Smoobu block created 20 Dec 12:17 (Smoobu; author not in data; Airbnb does not offer it): is the block intended? If not, remove it and keep the -5%-if-unsold-on-23-Dec trigger; P12 24-25 Dec +10% superseded by Reyhan's +2% (with the handback)",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 21 Dec (P11 January, narrowed by comp-central's horizon-matched recommend): 6-20 Jan recommend(0.33, 0.35) raise +5% = DSO -5% -> 0% (15 n £2,264 -> £2,383; 10 of 11 stays P29-P43 kept, -3% to -19%); 3-5 Jan hold (engine +17-18%); 21 Jan-15 Feb recommend(0.17, 0.27) fix-listing 0%; market: 29 of 29 January nights under the mixed P50, 12 under P25, Camden January +2.4 vs STLY; gated by t-p11-block2029-2311; Booking.com discounts kept; £119 x 0.763 x 0.333 = £30 upper bound",
   "gbp": 30
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 21 Dec: still live and not supported: P13 15-20 Jan -5% (15-18 Jan P0 / -24.3%, -11% / -13% under the quality line: 3064856 -> 0% (£1,013 -> £1,067), 3090701 -> -1%); P11 3-31 Jan -5% (a-discount-cut, now 6-20 Jan); EW floors 150. Overwritten by Reyhan 21 Dec (now a-reyhan-2012): P13 5-7 / 10-14 Jan (-8%), SEG 1-2 Jan (-5%); £54 x 0.765 x 0.433 = £18 upper bound (P13)",
   "gbp": 18
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Updated 21 Dec: SEG 4 Jan-28 Feb -4%: comp-central 24-28 Jan P0 / -32% kept (n 5), 29 Jan-2 Feb P0 / -27% (n 6), 12-16 Feb P0 / -25% (n 6), P21-P36 wider; recommend(0.48, 0.26, P0) +10%; engine -£179 overnight: DSO 24 Jan-16 Feb -4% -> +5% (24 n £6,953 -> £7,607), with recency off; do not stack with ending the offer; P04 February now -5% (a-reyhan-2012); P05 / P20 February -2% hold; P14 565/565, P20 min 180, P05 21 / 29 Dec +300% min 1 (£1,952 / £2,217) confirm; P12 21-25 Dec superseded; £654 x 0.720 x 0.483 = £227 upper bound",
   "gbp": 227
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 21 Dec: remaining: P05 base 580 recognise and record (+1.9% vs 4-BR P50 £569; still no stay made at the 580 base, occupancy)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 21 Dec: Reyhan set P11 23-25 Dec +5% -> 0% (21 Dec 00:15:42Z); recognised here (Camden 25 Dec -15.1 vs STLY; list P92 / +39% wider): record whether darts_override_24oct (+5%, set 23 Oct for the 13-17 Dec darts nights) was meant to cover 23-25 Dec, and 3 Jan (engine 170, +£13.9 over its fortnight); carried: P20 base 350 -> 330 vs policy; P13 base 250 not in policy",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 21 Dec: unlogged engine cuts £670 on open nights: P05 February -£268 on 11 n (about -6% each; DSOs unchanged since 2 / 7 Dec, read live) and 29 Dec blocker 2,390 -> 2,217; SEG -£179 (24 Jan-18 Feb, recency ON); 3090701 -£81; EW13 -£72 (live: occupancy profile Aggressive, -30% at 10% within 15 days; Booking Recency ON); 3064856 -£29; P06 -£21; EW19 -£20; rises P04 4-5 Jan 118/117 -> 148/148 (OBA to 0%, unpushed), P11 4-5 Jan +£25 each, P20 19 Jan 215 -> 240; market flat. Recency off on SEG, EW13, EW19, P11, 3064856, 3090701; OBA Market Driven on 3593000, 3593001, 3166592, 3064196, 3064856, 3547481, 3562176, 3288517; Orphan factor off on EW; read P05 customizations and reason on 12 Feb; not quantified",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Updated 21 Dec: 20 Dec min 1 applied by Reyhan 11:22:47Z (at +10%, £368), did not sell; that night has passed. Corentin's issue (Scott Ellis dropped from the Booking.com property page 18 Dec) still NOT CHECKED (WAF 07:00:56Z). Next test 29 Dec-2 Jan, 2 adults: expected Standard £797 / £779 / £822 / £705 = £3,103 before promotions; then Room 1770470801 rate plans (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD), Smoobu resend availability, Partner Support",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 30: comp refresh done (comp-central 21 Dec): 12-16 Feb card £419.75 = P0 / -19% kept (£516.50, n 3), P17 / -4% wider; +10% supported (about P0 / -10% kept, P67 / +6% wider); stage 1: DSO 13-16 Feb -2% -> +10% (428/400/392/396 = £1,616 -> 480/449/440/444 = £1,813); engine took February -6% overnight; market: half-term Mon-Wed 15-17 Feb P05 -£106.7 under the fortnight; £197 x 0.900 x 0.500 = £89 upper bound",
   "gbp": 89
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Still live 21 Dec: Airbnb 3064856 Monthly 25%: 3-31 Jan -£1,199.50 = 25.0% of £4,798, -£239.90 vs policy 20% per 28-night stay (none on the books); 3090701 at 20% (host side 0.800); set Monthly 20% on 1571600691689064213",
   "gbp": 239.9
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 33: Airbnb capacity 6 (comp-west personCapacity 6, 06:58:11Z) vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 21 Dec (comp-west overrides read): 3-7 Jan min 2 (Reyhan 19 Dec), 8-9 Jan min 3, 15-27 Jan min 3, 28-30 Jan min 2, 31 Jan min 3, 1-19 Feb min 4 (13 open nights inside 2 months); 26 Dec min 1 but blocked in Smoobu; 7 Jan and 30 Jan unsellable arrivals (t-gapfill-2012); Corentin to state the rule and record it",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 21 Dec: confirm Camden is not handed back and record it; gates the 6-20 Jan DSO removal (a-discount-cut); 3-19 Jan 17 open nights",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 21 Dec: payout on cancelled 9-14 Dec and Standard terms NOT CHECKED; your call on stricter terms inside 14 days; no Booking.com discount touched",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 21 Dec: Booking.com 9-14 Dec stay: base £502.80 for 5 n; open the reservation for the 12-13 Dec price and any modification charge (extranet, WAF); about £345-£521 at stake (estimate, carried)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 21 Dec: Airbnb 28 Nov-1 Dec reduced after check-out (room £517.90 -> £210.07); possible clawback £260.30 (NOT VERIFIED); check Airbnb Earnings > Transaction history",
   "gbp": 260.3
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 07:00:56Z); screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £797 / £779 / £822 / £705; P11 23 / 24 / 25 Dec £265 / £264 / £272; P06 24 Dec £408 (computed: ceil(354 x 1.15)); P20 26 Dec dropped (blocked); and the P11 9-14 Dec reservation price; about £136.02 room (estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 21 Dec: not verified (Booking.com WAF 07:00:56Z); confirm NR 3, Weekly 7, Monthly 28, NR Weekly 7 minimums are enforced on every flat; same screen as the Scott Ellis 29 Dec-2 Jan rate-plan check (t-seg-bcom-1812)",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 21 Dec: no change proposed (your direction); only ask: extranet breakdown of 4-8 Dec, 25-27 Nov and 9-14 Dec (still £502.80 for 5 n)",
   "gbp": null
  },
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Unchanged 21 Dec: advice carried: before Agoda goes live with the 33% new-listing discount set a Smoobu Agoda markup of about +72% or at least +50%; agoda.com NOT CHECKED; not quantified",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Unchanged 21 Dec: since 24 Oct 35 / 18 / 17 continuing (cancelled 47.5% of £), 33 / 17 / 16 handback-aware; no Booking.com booking since 15 Dec (6 days) and none on an in-management flat since 8 Dec (13 days); send rate plans and reasons for the cancellations; P12 20-28 Dec cancellation fee NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Eleventh day (comp-west): keep base 270 on both twins and record it; 250 not supported (with Reyhan's -8%, 10 Jan is already £150; 10-13 Jan P25 / -18.7%)",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 21 Dec: identified extra 15% £318.33 on P20 27 Dec-3 Jan stays; open the reservation breakdowns; Flexible-test comparison overdue; inside a-airbnb-rules",
   "gbp": 318.33
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 21 Dec: NOT CHECKED (WAF): Scott Ellis Booking.com 3-24 Jan, 21 n, £189.46/n all-in, P0 / -37% kept (survivor bias); which promotions stacked, intended on long stays? No Booking.com discount proposed for change",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 21 Dec: delivery date (or cancelled) not given; update policy listing_facts.P20.block_20_21_nov",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (comp-east 21 Dec): Christmas inside the supported ranges: hold (Reyhan's 23-25 Dec +2% fits; 23-26 Dec band P45, 24-27 Dec P40); 21-22 Dec min 3 -> 2 (min 3 removes tonight's 2-night stays and the only Tue-Thu stay); 6-9 / 8-11 Jan about +8% (remove the -5% DSOs; P0 / -22% to -24% vs comps); 10-14 Jan -5% -> 0% (Reyhan's 20 Dec deepening not supported: 10-13 Jan range -0.5% to +17%); 15-18 Jan about +5%; from 18 Jan hold the room (Airbnb 28-day layer: 18-21 Jan card -8.2% on room -5.9%); recommend raise +5% (30 d) / fix-listing (60 d); not quantified",
   "gbp": null
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Updated 21 Dec: applied: SEG 20 Dec min 1 (at +10%, unsold, night passed), EW19 21 Dec min 1 (on sale tonight £200; Airbnb room £160.00), EW13 28 Dec min 6 -> 2 (finish to 1: 29 Dec is a check-in). Not applied: P11 25 Dec, P20 7 Jan, SEG 2 Jan (re-saved min 2 by Reyhan 00:17:21Z), P05 5 Feb. New candidates (pricelabs M4): P20 30 Jan, P05 11 Jan and 28 Jan, P05 27 Jan min 3 on a 2-night run (-> 2). Not on P04 (policy min 3), P06 (numbers only), P12 (handback) or P14. Record the rule in policy.json; not quantified",
   "gbp": null
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 21 Dec: free Airbnb fixes (lift P13/P04/P12; view/balcony; P20 parking in first photo); no Free cancellation pill on ours; P13 twin visibility rotates in search (3090701 still missing on 28-31 Jan; why NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 21 Dec: deadline passed (20 Nov); no decision recorded: £1,000 hold / waiver / ID check; record in policy",
   "gbp": null
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 21 Dec: P04 £120, P06 £80, P20 +£40 at 6 search guests, P05 £20/night above 6, Eagle Wharf £15 per extra guest; confirm and record",
   "gbp": null
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 21 Dec: Booking.com Monthly-plan 28-night minimum not enforced on the 14-18 Nov stay; checked under t-bcom-minstay-1811 (NOT CHECKED, WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 21 Dec: visible 12% early booking not in policy: yours, or 0%? Far-out cards 0.880; P05 4-11 Jan 7-night card 0.765 (-10% vs Weekly policy); cause NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Updated 21 Dec: 5.0 from 5 reviews (comp median 4.805 / 18.5); next 30 69.0% (20/29) vs 33%; January stays P12-P56; target 8 reviews by 31 Jan; parking first photo; capacity 6 (t-p20-guests-1911); review request after the 19-26 Dec stay",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 21 Dec: add Scott Ellis, EW13, EW19 (and a ref for 3090701) to id_map and the Smoobu export; Smoobu pagination fault day 25; booked_price moved on 166 of 212 booked nights overnight (rate_leak_* uses a moving reference); P06 24-26 Dec mismatch closed (£1,092 both); Smoobu clock UTC+1 on one record (P11 block vs PriceLabs cancelled_on), not confirmed account-wide; kpi_pack forward_occ_30 counts blocked nights, starts tomorrow and misses the P20 26 Dec Smoobu block; rate_leak_next_30 top level null and omits 3090701; SEG / EW comp rows now from comp-central only (no duplicates)",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 21 Dec: titles for Barking and Camden; P05 Airbnb title change date NOT CHECKED; Eagle Wharf 13 / 19 own titles",
   "gbp": null
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Unchanged 21 Dec: P12 20-28 Dec cancelled (fee kept NOT CHECKED); carried: P11 9-14 Dec, P06 17-24 Dec, P12 7-15 Dec, 28 Dec-6 Jan, P11 4-8 Dec, P13 22-27 Dec (record touched 20 Dec 22:56 Smoobu, no field change), P11 25-27 Nov",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Updated 21 Dec: P04 21-24 Dec commission £75.25 = 15.5% of £485.48 (room + cleaning); EW long stays commission £682.21 / £1,062.50 (channel); carried P11 9-14 Dec 18.0%; accept or challenge",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "21 Dec: P04 comp 985683261536682900 retired (no price on 16 of 16 stays, fourth day) and replaced by 1561622457725657732 (2BR, sleeps 6, 4.0 (13), 1.5 km, bottom-10% quality); P01 set retired (handed back); SEG / EW priced by comp-central only (no duplicates); no other comp replaced; PriceLabs Competitor Listings not enabled, so RGI cannot be measured",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 21 Dec: Notting Hill Vrbo copy push on, last push 24 Feb 2026 (about 300 days), cause UNKNOWN; keep or remove (P02 blocked on purpose)",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 21 Dec: Barking 1657 Weekly 18% -> 15% (£244.33 realised, carried); Last-minute 15% on 1657 (P04 21-24 Dec paid 0.765): keep and record or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 21 Dec: St John's Wood 6-9 Nov paid 0.639x PL: send the price breakdown (same request as t-p05-0611feb-0412)",
   "gbp": null
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 21 Dec: long stay 10% from 5 nights live; keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 21 Dec: P06 4.36 (14) vs comp median 4.67 (35); q -0.124; review text NOT READ; answer it; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 21 Dec: Shepherd's Bush 12-16 Oct commission 26.3%: re-test on the room + cleaning basis",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 21 Dec: long stay 10% on 5+ nights on both twins: keep and record, or 0%; comp-west fits 0.765 inside 28 days / 0.900 beyond on P13 and P20 (policy 21 Oct says -10% within 14 days): confirm under a-airbnb-rules",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 21 Dec: 3064856 4.21 (14) (q -0.15 cap); 3090701 4.42 (12) (q -0.132); comp median 4.75 (16); review text NOT READ; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 9: every Scott Ellis Airbnb card = 0.72 x Smoobu + £165 per stay; £150 cleaning + £15, which fee NOT CHECKED; Booking.com cleaning £150; record it or revert",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "",
   "priority": "medium",
   "title": "Unchanged 21 Dec: connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  },
  {
   "id": "t-p01-1820block",
   "status": "done",
   "prop": "P01",
   "priority": "high",
   "title": "DONE 21 Dec (moot): P01's last managed night (20 Dec) lapsed blocked; P01 handed back per policy handbacks.P01; comp set retired by comp-east",
   "gbp": null
  },
  {
   "id": "t-p04-xmas-1711",
   "status": "done",
   "prop": "P04 P13",
   "priority": "high",
   "title": "DONE 21 Dec (moot): P04 booked every night 21 Dec-3 Jan (new Airbnb 21-24 Dec made 20 Dec; 24-27 Dec and 27 Dec-4 Jan already booked; occupancy); 20 Dec blocked 13:50 Smoobu; comp-east: the Christmas question is answered",
   "gbp": null
  },
  {
   "id": "a-reyhan-1712",
   "status": "done",
   "prop": "P12 P11 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "DONE 21 Dec (superseded / moot): P04 22-23 Dec -7% min 2 sold in the 21-24 Dec booking; EW13 3 Jan re-saved +20% (20 Dec 11:23:56Z, recognised) and SEG 31 Dec re-saved +10% (21 Dec 00:17:13Z), both now in a-reyhan-2012; EW19 30 Dec +25% min 1 recognised (hold, £334)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1512",
   "status": "done",
   "prop": "P20 P13 P11 P04 EW19 P06 P12",
   "priority": "high",
   "title": "DONE 21 Dec (superseded / moot): P12 23-27 Dec premiums re-saved by Reyhan 20-21 Dec (+2% / 0%, with the handback); P06 25-26 Dec re-saved +5% (21 Dec 00:16:37Z; numbers only, carried in a-p06-reopen-0912); P04 22-23 Dec sold; P20 28-30 Jan removal recognised",
   "gbp": null
  },
  {
   "id": "a-reyhan-1412",
   "status": "done",
   "prop": "P04 P05 P11 P12 P13 P20 P06 SEG EW13 EW19",
   "priority": "high",
   "title": "DONE 21 Dec (superseded): P05 4-9 / 12-31 Jan re-saved -5% -> -8% by Reyhan 21 Dec 00:16:18Z (now a-reyhan-2012; revert sized there); SEG 29-30 Dec +5% min 4 held inside t-scott-ellis-2011; P04 January in a-p04-dec-0912; EW13 January moot (booked)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "P04",
   "title": "One new booking: P04 Airbnb 21-24 Dec, 3 n, £343.48 room (£114.49/n), lead 1 day; first Airbnb booking since 17 Dec, first mapped since 15 Dec",
   "evidence": "reservations.csv 20 -> 21 Dec +1 row; Smoobu created 20 Dec 13:49 (Smoobu); PriceLabs get_pms_reservations agrees; next 30 88/193 = 45.6% (£23,505.41); 7-day net +11 n / +£1,483.32"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "P04 21-24 Dec paid exactly 0.765 x Smoobu rate at booking (£449): -£105.52; ledger £5,992.86 confirmed / £8,591.72 incl. estimates",
   "evidence": "Smoobu price elements 06:56:47Z; Smoobu stored rate 148/150/151 set by the 20 Dec 11:22:31Z push; 11 of 12 post-21 Oct Airbnb bookings below policy"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Window roll only on last 30: 161 - 8 + 5 = 158 n; 37.6% / ADR £219.30 / RevPAR £82.50",
   "evidence": "kpi_pack portfolio_last30; 20 Nov out £1,630.53, 20 Dec in £1,335.55; P04 20 Dec blocked, P14 lapsed"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P05 P04 P13 EW13 SEG P11 P06 P12",
   "title": "Reyhan's 20-21 Dec sessions: 40 entries / 28 saves, 21 cut (about -£766); two different IP addresses on one login (eighth day)",
   "evidence": "get_user_logs listing 20 Dec 11:18:45-11:24:27Z and 21 Dec 00:15:19-00:18:27Z; group/account 0; prices.csv 20 vs 21 Dec"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "P05 January -5% -> -8% moved stays from P25-P75 to P0-P67 kept; revert to 0% on 4-11 / 24-28 Jan and -5% on 21-23 Jan (+£439) is inside the +9.6% quality line",
   "evidence": "comp-central P05 table; get_listing_date_overrides 3166592; market SJW January 26.7%, +3.7 vs STLY"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "Portfolio P04 P20",
   "title": "Refresh day 34: strict FAIL 9/18 (thirteenth night); the 00:15-00:19Z wave was Reyhan's saves; P04 refreshed 00:16:59Z but not pushed; P20 no refresh since 20 Dec 08:36Z",
   "evidence": "listings.csv last_push; get_listing_prices last_refreshed_at; get_user_logs"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P04",
   "title": "P04 Smoobu != PriceLabs on 4 open nights: 4 Jan £141/£148, 5 Jan £119/£148, 20 Jan £130/£123, 19 Feb £196/£166 (engine OBA moved after the last push)",
   "evidence": "prices.csv 21 Dec; kpi_pack sync_issues; get_listing_prices 3562176 reason=true"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 handback day 18: 51 open nights £10,619 still on sale; Reyhan's 5th and 6th post-handback overrides (-£90)",
   "evidence": "prices.csv 22 Dec-19 Feb; get_user_logs; policy handbacks.P12"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 (unsynced) still sells 2-5 Jan £599.41 over the booked 27 Dec-4 Jan stay, day 52",
   "evidence": "live airbnb.co.uk p04w_01-02_01-05 06:59:44Z; Smoobu rates 06:56:46Z"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "1455 accepts 2-night stays (2-4, 3-5, 19-21 Jan) against listing_facts.P04.min_stay_rule",
   "evidence": "comp-east 1455 table, 06:58:41-07:08:57Z"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 January -10% and February -5% not supported: 4-18 Jan P25-P40 (-23% to -32%), ranges start +10% to +25%; 5-9 Feb P20 / -13.5%, range starts at -2%",
   "evidence": "comp-east Priority 1 table; comps.csv comp-east rows"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P04",
   "title": "Barking 18-19 Feb half-term compression (20.2% vs 6.9% fortnight, +15.3 / +14.0 vs STLY) under Reyhan's blanket February -5%",
   "evidence": "market §2, §5; get_neighbourhood_data 3562176"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "P20",
   "title": "P20 26-27 Dec blocked in Smoobu 20 Dec 12:17 (Smoobu), author not in data; PriceLabs still shows it open at £503",
   "evidence": "Smoobu reservations GET 06:56:43Z; prices.csv 21 Dec; channel: not offered on Airbnb 06:59:22Z"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "P20 3-6 / 16-19 Jan P12 (-17.8% / -20.4%), under the x0.85 line; +5.3% supported",
   "evidence": "comp-west P20 table; same-id comp medians flat"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "Reyhan's P13 3-7 / 10-14 Jan -8% copied to 3090701: 10-13 Jan P25 / -18.7%; twins identical on 15 open nights (6-20 Jan)",
   "evidence": "get_user_logs 21 Dec 00:15:57 / 00:16:02Z; get_listing_date_overrides 3064856; pricelabs M5"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "EW13",
   "title": "N1 compressed tonight (62.9% vs 49.1%, +3.5 vs STLY) while Reyhan cut EW13 21-23 Dec to -12% min 3; min 3 removes the 22-24 Dec stay",
   "evidence": "market §2, §5; comp-central EW table (our card absent on 21-23 / 22-24 Dec)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW 28-night cards at lead 50 / 63 pay 0.800 host side: the 0.68 on the booked long stays is an inside-28-days layer on 28+ nights (estimate)",
   "evidence": "live airbnb.co.uk ew28t_02-22_03-22 06:59:08Z, ew28t_02-09_03-09 06:59:11Z"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13",
   "title": "EW13 3-4 Jan card room £132.48, £17.52 under the £150 floor after the +20% DSO",
   "evidence": "live airbnb ew2_01-03_01-04 06:59:05Z; Smoobu 184"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "EW13",
   "title": "EW13 live customizations: occupancy profile Aggressive (-30% at 10% within 15 days), Booking Recency ON, weekend min 4 within 90 days",
   "evidence": "get_customizations 3593000"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "3588993",
   "title": "Scott Ellis Special offer 20% day 30: 29 Dec-3 Jan £2,307.60 vs Smoobu £3,205 (-£897.40); no SEG Airbnb booking 22 days",
   "evidence": "live airbnb se4_* 06:58:40-06:58:51Z; channel_checks.csv"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "3588993",
   "title": "Reyhan's SEG 31 Dec +20% -> +10% and 1-2 Jan -5% not supported (NW8 +5.0 / +8.9 / +8.2 vs STLY); all 5 NYE nights still over mixed P75",
   "evidence": "market §2, §3a"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "3588993",
   "title": "SEG 24 Jan-16 Feb cards P0 vs kept (-25% to -32%), recommend +10%; engine cut another 1-4% overnight",
   "evidence": "comp-central SEG table; prices.csv 20 vs 21 Dec"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P05 SEG 3090701 EW13",
   "title": "Unlogged engine cuts £670 on open nights (P05 February -£268, SEG -£179, 3090701 -£81, EW13 -£72) plus P05 29 Dec 2,390 -> 2,217",
   "evidence": "prices.csv 20 vs 21 Dec; get_listing_date_overrides 3166592 (February DSOs unchanged)"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P11",
   "title": "P11 23-25 Dec back to 0% (Reyhan): list still P100 kept / P92 wider; Camden 25 Dec -15.1 vs STLY: recognised",
   "evidence": "get_user_logs 21 Dec 00:15:42Z; comp-central P11 table; market §3a"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "P11 6-20 Jan P29-P43 kept, recommend +5% (remove -5% DSO); 21 Jan-15 Feb fix-listing",
   "evidence": "comp-central P11 table; pl_kpis horizon-matched occupancy"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P06",
   "title": "P06 24-26 Dec mismatch closed: Smoobu £1,092 = PriceLabs after the 00:17:09Z push; push-to-push 41 h 18 m",
   "evidence": "prices.csv 21 Dec; occupancy Smoobu rates; listings.csv"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "P05 Valentine comps refreshed: 12-16 Feb P0 / -19% kept (n 3); +10% supported",
   "evidence": "comp-central P05 table"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "P13 3064856 Airbnb Monthly 25%: 3-31 Jan -£239.90 vs policy 20%",
   "evidence": "live airbnb p13n_01-03_01-31 06:59:31Z"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Unsellable arrivals: EW13 28 Dec, SEG 2 Jan, P11 25 Dec, P20 7 / 30 Jan, P05 11 / 28 Jan, 5 Feb (27 Jan min 3 on 2 nights), P12 27 Dec, P06 26 Dec",
   "evidence": "prices.csv min_stay; pricelabs M4"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 Airbnb capacity still 6 vs policy 4 (day 33)",
   "evidence": "comp-west listing page personCapacity 06:58:11Z"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P14",
   "title": "P14 60 of 60 open nights at the £565 minimum (special setup, numbers only)",
   "evidence": "prices.csv; kpi_pack bounds"
  },
  {
   "agent": "comp-east",
   "severity": "medium",
   "ref": "P04 P01",
   "title": "Comp set changes: P04 985683261536682900 retired -> 1561622457725657732; P01 set retired",
   "evidence": "comp-east method; comps.csv retirement row"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Market flat overnight (no period moved more than 3.6 points); every price move is Reyhan or the engine; missed compression like-for-like £20.6 over 6 nights",
   "evidence": "market §1, §5"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Booking.com live NOT CHECKED (WAF 07:00:56Z); no Booking.com booking since 15 Dec, none on an in-management flat since 8 Dec",
   "evidence": "channel §12"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Smoobu clock reads UTC+1 on one record (P11 block: PriceLabs cancelled_on 11:18:11Z vs Smoobu 12:18:10)",
   "evidence": "PriceLabs get_pms_reservations; Smoobu modifiedAt"
  }
 ],
 "top5": [
  "Tonight and this morning: EW13 (N1 compressed, 62.9% vs 49.1%) 21-23 Dec back to 0% and 22-23 Dec min 2; EW13 28 Dec min 1. Push P20 (crosses 24 h at 08:36Z) and P04 (11:22Z; 5 Jan Smoobu £119 vs PriceLabs £148). Say whether the P20 26 Dec Smoobu block is intended.",
  "Reyhan's 20-21 Dec sessions (a-reyhan-2012; 40 entries, 28 saves, 21 cuts, about -£766; two different IP addresses on one login, eighth day): confirm or revert P05 January -8% (to 0% on 4-11 / 24-28 Jan, -5% on 21-23 Jan: +£439), P04 February -5% (to -2%, +5% on 18-19 Feb), P13 10-14 Jan -8%, EW13 -12% min 3, SEG NYE cuts. Recognise EW13 3 Jan +20%, EW19 21 Dec min 1, SEG 20 Dec min 1, P11 23-25 Dec 0%. The ctx21 'nightly wave' was this session.",
  "Decide the critical items: P12 day 18 (51 open nights, £10,619; 5th / 6th post-handback overrides); close 1455 on 2-4 Jan now (day 52; it also takes 2-night stays); confirm or revert the P06 reopening (day 13; mismatch closed); read the Airbnb rules behind the 0.765 / 0.68 layers (day 53; the new P04 booking paid exactly 0.765: -£105.52).",
  "Scott Ellis NYE: revert Reyhan's two cuts (31 Dec +20%, 1-2 Jan 0%: £3,205 -> £3,329); the 20% offer (29 Dec-3 Jan -£897.40, day 30) stays your separate call, do not stack.",
  "Undo the PriceLabs discounts the comps reject: P04 4-18 Jan +5% / 19-31 Jan 0%; P20 3-7 and 16-27 Jan to 0%; P11 6-20 Jan to 0%; P13 15-20 Jan to 0% / -1% (twins distinct); P05 Valentine +10% (comps refreshed); SEG 24 Jan-16 Feb to +5%; recency off and Market Driven (engine took £670 overnight). Refresh day 34: FAIL 9/18."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back after 20 Dec (blocked); comp set retired; t-p01-1820block closed (moot)"
  },
  {
   "ref": "P02",
   "change": "Intentional block; pushed 00:12:52Z (missed 24 h by 39 s); Vrbo copy push on, last push 24 Feb 2026"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 03:02:29Z"
  },
  {
   "ref": "P04",
   "change": "New Airbnb 21-24 Dec (£343.48, 0.765 of £449); booked 21 Dec-3 Jan; 20 Dec blocked; Reyhan February -2% -> -5% min 4 (-£56); not pushed since 20 Dec 11:22:31Z (4 nights out of sync); 1455 day 52, takes 2-night stays; comp replaced; next 30 46.7%"
  },
  {
   "ref": "P05",
   "change": "Reyhan January -5% -> -8% (-£454); engine February -£268; 29 Dec blocker 2,390 -> 2,217; Valentine comps refreshed (+10% supported); next 30 66.7%"
  },
  {
   "ref": "P06",
   "change": "24-26 Dec mismatch closed (£1,092 both) after Reyhan's 25-26 Dec +5% save pushed; push-to-push 41 h 18 m; block from 4 Jan (day 13)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 05:31:20Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; numbers only"
  },
  {
   "ref": "P10",
   "change": "Handed back"
  },
  {
   "ref": "P11",
   "change": "Reyhan 23-25 Dec +5% -> 0% (recognised); Smoobu 25-26 Dec block created and removed; engine 4-5 Jan +£25 each; January call narrowed to 6-20 Jan; Vrbo copy not pushed after the copy; next 30 33.3%"
  },
  {
   "ref": "P12",
   "change": "Day 18; Reyhan's 5th / 6th post-handback overrides (20-22 Dec -20% min 3, 23-25 Dec +2%, 26-27 Dec 0%, January -5%; -£90); 51 open nights £10,619"
  },
  {
   "ref": "P13",
   "change": "Reyhan 3-7 / 10-14 Jan -8% on both twins (identical on 15 nights); 5 Jan engine OBA swing up; 3090701 -£81 engine; next 30 43.3%"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 at £565; 0 / 0 / 0% booked"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); reference comps £144.50-£167.50"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £155.50-£206"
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
   "change": "26 Dec blocked in Smoobu (20 Dec 12:17 Smoobu), off Airbnb; no PriceLabs refresh since 20 Dec 08:36Z (unlogged); 19 Jan 215 -> 240 (engine); 3-6 / 16-19 Jan P12; capacity 6 day 33; next 30 69.0% (20/29)"
  },
  {
   "ref": "Scott Ellis",
   "change": "20 Dec unsold (min 1 at +10%); Reyhan NYE cuts (31 Dec +10%, 1-2 Jan -5%); engine -£179; NYE £3,205; offer day 30; no Airbnb booking 22 days; next 30 83.3%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "Reyhan 21-23 Dec -12% min 3, 3 Jan +20% (£184), 28 Dec min 2; engine February -£72 (Aggressive, recency ON); 3 Jan card room £132.48 < floor; next 30 70.0%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "21 Dec min 1 applied (+5%, £200; Airbnb £160 room); 20 Dec lapsed (£180); 30 Dec 354 -> 334 (engine); PL rec base 308; next 30 93.3%"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253",
   "recommendation": "Off the agenda",
   "reason": "handed back (last night 20 Dec)"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 200",
   "recommendation": "Confirm 200 and record, or revert to 220. Levers: DSOs and OBA",
   "reason": "46.7% vs 22%; January under P25 14/28; recommend +10% / +5%; +16.3% vs 2-BR P50 £172"
  },
  {
   "ref": "P05",
   "base": "580 / Unavailable",
   "recommendation": "Hold 580 and record it; lever is Reyhan's -8%",
   "reason": "66.7% vs 42%; q +0.096; +1.9% vs 4-BR P50 £569; no stay made at 580"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed; q -0.124; -15.6% vs P50 £423"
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
   "reason": "33.3% vs 35%; 6-20 Jan P29-P43, recommend +5%; -2.4% vs P50 £293"
  },
  {
   "ref": "P12",
   "base": "299 / 288",
   "recommendation": "Hold; handback decision first",
   "reason": "+45.9% vs 2-BR P50 £205; continuing 30.0% vs 35%"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (3064856), 254 (3090701)",
   "recommendation": "Keep 270 and record it (eleventh day); 250 not supported",
   "reason": "43.3% vs 33%; January P0-P62; +25.0% vs P50 £216; 10 Jan already £150"
  },
  {
   "ref": "P14",
   "base": "565 / 524",
   "recommendation": "Numbers only",
   "reason": "0% vs 31%; 60 of 60 at £565"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 331",
   "recommendation": "Confirm 350 or record 330; January lever is the DSOs",
   "reason": "69.0% vs 33%; January P12-P56; +32.0% vs P50 £250"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+17.2% vs 3-BR P50 £384; next 30 83.3%; cards P0 kept"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 292",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs 1-BR P50 £173; next 30 70.0%; 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / 308",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs P50 £173; next 30 93.3%"
  }
 ]
}
```
