# Terminus v2: Product Spec

Status: build-ready draft, 13 Dec 2026 (revised the same day: MVP cut from 7 capabilities to 3)
Inputs: *5/3/1 trilogy: prescription inventory and contradictions* (Step 1) and *Terminus rewrite: product brief* (Step 2, chosen shape: Gym clipboard)
Rule source: *5/3/1 Forever* (2017) unless a decision below says otherwise. Page numbers are PDF pages, as in the inventory.

Every claim about user behavior carries an "(assumption)" tag. Untagged statements about the owner are things he has said.

---

## 1. Problem statement

The owner runs Jim Wendler's 5/3/1. His current app, Terminus v1, lacks many of the Leader and Anchor templates he wants and keeps no record of progression, which he calls a misstep. As a result he works out new blocks by hand and can't see whether his estimated maxes are rising (assumption).

**Who it is for: the owner.** He is a 5/3/1 lifter who already knows which template he wants to run. His main device is an iPhone. His training days shift from week to week (assumption). He regrets that Terminus v1 never tracked progression. The next users come later: lifters switching in from another program who also know what they want (assumption).

---

## 2. The core loop

Three to four times a week (assumption), the owner opens the app and sees **Today**: the next session in his block, with exact weights and plates for every set from warm-up to conditioning. He works top to bottom and confirms each barbell work set with one tap. For PR and test sets he types the reps. In return he gets:
- today's weights without arithmetic
- a "reps to beat" target on every PR set, built from what he logged before
- after each session, any new rep PRs and his best estimated max for each lift

The last two are why he opens it a second time (assumption): the next session is already worked out, and its targets come from the last one's log.

Every 3 weeks the app starts a new cycle and raises each training max by the book's fixed amount. A block lasts 11 weeks at 4 days a week. Inside it, a 7th Week deload follows the two Leader cycles and a 7th Week training-max test follows the Anchor, and after each the app asks which template comes next. The app never changes a training max on its own beyond that fixed increment. In v1, missed reps or a failed training-max test hold the TM instead of raising it. From v1.1, every reset is proposed, and the owner confirms or declines it.

### Walkthrough: one session, start to finish

Example: Anchor template *PR Set + Jokers + 5×5 FSL*, Squat, cycle week 1 (3/5/1 order). Squat training max (TM) 320 lb. Best squat estimated 1RM on record 360 lb. 45 lb bar.

1. **Open.** Today shows the header "Anchor · Week 1 · Squat · TM 320". The sections below are all collapsed except the first one. When every set in a section is confirmed, that section collapses and the next one opens by itself. Tapping a section's heading opens or closes it at any time.
2. **General warm-up.** A checklist of the 8 Agile 8 items: IT-band foam roll 10–15 passes per leg, adductor foam roll 10–15 per leg, glute/piriformis ball 30 s per side, rollovers into V-sit ×10, fire-hydrant circles 10 forward and 10 back per leg, mountain climbers ×10, groiners ×10 with the last held 10 s, hip-flexor stretch 3 × 10 s per leg. The owner does them and scrolls on. Checking them off is v1.1.
3. **Jumps/throws.** Target: 20, shown as a number to hit. Logging it is v1.1.
4. **Barbell warm-up.** 130 lb × 5 (per side: 35, 5, 2.5), 160 × 5 (45, 10, 2.5), 190 × 3 (45, 25, 2.5). Warm-up sets are shown, not logged.
5. **Main sets.** 225 × 3 (45, 45), then 255 × 3 (45, 45, 10, 5). He confirms each with one tap. (From v1.1, each tap also starts a 3:00 rest timer.) The third row, 290 × 3+ (45, 45, 25, 5, 2.5), is a PR set. It reads "8 reps beats your best (est. 1RM 360)" and "Leave 1–2 reps in the tank." The owner types 7.
6. **Jokers (optional).** Because the PR set made at least its 3 reps, a "Joker: 305 × 3" row appears (95% of TM; plates 45, 45, 35, 5). The owner does it and taps it. A second Joker, 320 × 3 (100%), is offered. He taps **No more Jokers**.
7. **Supplemental.** 5 × 5 at 225 lb. He taps each of the five sets.
8. **Assistance.** Targets: "Push 50–100 · Pull 50–100 · Single-leg/Core 50–100". The owner does dips, chin-ups and hanging leg raises. Logging them and the progress bars are v1.1.
9. **Conditioning.** "This week: Hard 2–3 · Easy 3–5." The running count needs conditioning logging, which is v1.1.
10. **Finish.** The summary shows a new rep PR at 290 lb (7 reps), that set's estimated 1RM of 358 lb against his best of 360, and "Next: Bench · Week 1." The session is saved and Today moves on to the next session. That makes 12 taps for the whole session. On the next squat PR set, reps-to-beat is built from today's log.

---

## 3. MVP scope (3 capabilities)

The test for v1 is whether someone opens it a second time. The first visit sets up and runs one session. The second visit needs two things the first one left behind: the next session already worked out, and a target built from what was logged. Three capabilities deliver that. Everything else from the earlier 7-item list is in the v1.1 table below, with its "done when" test kept.

1. **Setup to Today.** Pick a Leader from the five reference templates (R18), enter one weight × reps set per main lift, pick 4 or 3 days a week, then land on Today. Your numbers can be reopened from Today's menu to change a TM by hand.
   *Done when:* a first-time user with no help reaches Today with all four TMs set in 60 s or less, stopwatch-timed.
2. **Today, run forward.** Today shows the next session in the queue: general warm-up checklist, jumps target, barbell warm-up, main sets, PR sets, Jokers, supplemental sets, assistance targets and weekly conditioning targets, each load with its plates per side. The queue runs a whole block (R4): Leader ×2, 7th Week Deload, Anchor (picked from the reference Anchors), 7th Week TM Test. It applies the fixed increment at each cycle start (R9).
   *Done when:* for each reference template, a full block at TMs of 100, 225, 300 and 405 lb matches a hand-built reference sheet in every session's order, weight, rep and plate breakdown, with zero mismatches.
3. **Log it, and see it next time.** One tap confirms a barbell work set (main, PR, Joker, supplemental, 7th Week) as prescribed, and PR and test sets take one number. The next PR set shows reps-to-beat (R15), the session summary shows new rep PRs, and the Record screen lists each lift's best estimated 1RM and rep PRs by weight.
   *Done when:* a full session's barbell work logs in 15 taps or fewer and survives closing the app mid-session, and the next PR set on that lift shows reps-to-beat computed from it.

What this v1 deliberately lacks, and what that costs:
- **No backup.** The record lives on one phone, and losing the phone loses it. Q7 asks how long that is acceptable.
- **No reset proposals.** A failed TM test or a missed set holds the TM where it is and proposes nothing else. Any TM can still be changed by hand.
- **No logging outside the barbell.** Assistance, jumps, conditioning and the warm-up checklist are prescribed but not recorded.

### v1.1 (moved from the 7-item v1 list; nothing deleted)

| Capability | Moved from | Done when |
| --- | --- | --- |
| Full template catalog beyond the five reference templates (Q2) | Earlier v1 item 1 (catalog) | For every added template, a fresh profile runs from setup to the second Leader prompt with no manual date or week entry, and every session matches the reference sheet at TMs of 100, 225, 300 and 405 lb. |
| Logging for assistance, jumps/throws, conditioning and the warm-up checklist, plus the rest timer (R14) | Earlier v1 item 4 (in-session logging) | A full session (warm-up through assistance) logs in 30 taps or fewer, assistance, jumps and conditioning entries take 3 taps or fewer each, and a rest timer starts on every confirmed set. |
| Reset proposals for failed TM tests and stalls (R10), on the Training-max review screen | Earlier v1 item 5 (progression and resets) | All worked test cases in R19 pass, and no TM ever changes except through the scheduled increment, setup, or a user-confirmed choice. |
| Estimated-1RM trend chart, TM history and the Lift history screen | Earlier v1 item 6 (record) | After any logged session, Lift history shows that session's point, and the chart's TM line matches TM history. |
| Backup: export all data to one file, and import it to restore everything | Earlier v1 item 7 (backup) | Export, delete all app data, then import restores every session, set, entry and TM, identical field for field. |
| Program screen: next 6 sessions, insert a 7th Week Deload, change the next template | Earlier v1 item 1 (sequencing controls) | Each action changes the queue exactly as R4 defines, and Today shows the result. |

Also v1.1, deferred before the cut:
- block-timeline tab
- conditioning goals with 50%-rule prescriptions
- 2-day-per-week layouts
- 7th Week PR Test as its own option
- main-lift substitutions for injury
- a template picker for newcomers

---

## 4. Explicit non-goals (v1)

| # | Not in v1 | Why not |
| --- | --- | --- |
| 1 | A quiz or picker that chooses a template | The v1 user already knows which template he wants (stated), and choosing one well needs decision logic nobody has specified yet. |
| 2 | Importing past training | The first-60-seconds goal is Today, not history. Source spreadsheets and apps differ in layout (assumption). |
| 3 | Adaptive coaching: automatic TM changes, auto-regulated loads, AI suggestions | The owner wants a record to look at, not an app that decides for him (stated). Only the book's fixed increment is automatic. |
| 4 | Nutrition and sleep tracking | Scope is everything inside the training session. Whether "cover everything" included food and sleep is still open (Q1). |
| 5 | A custom template builder | The catalog is curated data. A builder multiplies the validation work behind MVP capability 2. |
| 6 | Accounts, sync, sharing, leaderboards | The chosen shape keeps data on the device. Sync means logins, server upkeep and privacy duties (brief, shape 3). |
| 7 | Push notifications, streaks and missed-workout reminders | No guilt mechanics or nagging, a principle the owner set for his earlier 5/3/1 app. "Carry on unchanged" stays a first-class option. |
| 8 | Main lifts other than squat, bench press, deadlift and press | Forever fixes the four main lifts and allows substitutes only for injury (Strength, p.27). Substitutes move to v1.1. |

---

## 5. Screens

| Screen | Release | Purpose | Primary action | Empty state | Loading state | Error state |
| --- | --- | --- | --- | --- | --- | --- |
| Template catalog | v1 lists the five reference templates (R18); the full catalog is v1.1 | Choose a Leader at setup, or the Anchor and next Leader at block boundaries | **Use this template** | If a filter (role, days/week) matches nothing: "No templates fit 3 days a week. Show all." | Rows render from built-in data; placeholder rows appear if it takes over 300 ms | "Templates couldn't load. Close and reopen the app." Nothing else is usable until this resolves |
| Template detail | v1 | Show one template: TM %, days/week, every week's sets, supplemental, assistance targets, conditioning caps, source page | **Use this template** | — (every template has data) | Same as catalog | Same as catalog |
| Your numbers | v1 | Enter one recent set per main lift; preview estimated 1RM and TM. Reopened from Today's menu to change a TM by hand | **Next** (enabled when all 4 rows are valid); **Save** when reopened | Four blank weight fields, reps prefilled to 1, hint: "A set you could do today" | None; the math updates live | Inline per row: "Reps must be 1–10" · "Weight must be 45–1,000 lb" |
| Schedule & equipment | v1 | Days per week (4 or 3); bar weight; plate pairs owned and how many of each. Reopened from Today's menu | **Start** (**Save** when reopened) | Prefilled: template's default days, 45 lb bar, plate pairs 45/35/25/10/5/2.5 | None | "These plates can't make 5 lb jumps. Add a 2.5 lb pair or accept 10 lb steps." |
| Today | v1 | Run the next session top to bottom. Its menu holds Do a different session this week, Skip, Your numbers, Schedule & equipment and Record. On a cycle's first session, a one-line notice lists each TM increment. Logging conditioning on off days is v1.1 | **Complete set** (tap a set row) | No program: goes to Template catalog. Block finished: a card "Choose your Anchor" or "Choose your next Leader" | Restoring an in-progress session: spinner for up to 1 s, then the session | Save failed: banner "That set didn't save. Tap to retry." The set stays unconfirmed |
| Session summary | v1 | Show what was logged, any rep PRs, and the next session. Tap any set to edit or delete it | **Done** | — | — | Same save-failure banner as Today |
| Training-max review | v1.1 | At each cycle start, after a TM test, or after a stall: old → new TM per lift, with choices | **Confirm** | "No changes this cycle" (shown only after a 7th Week) | — | Change can't be saved: "TM not changed. Try again." Old TMs stay |
| Program | v1.1 (in v1, Skip and TM edits are in Today's menu) | Where you are (block, cycle, week, next 6 sessions); edit TMs; insert a 7th Week Deload; skip a session; change the next template | **Edit training maxes** | Before setup: "Pick a template to start" | — | Same save-failure banner |
| Record | v1 shows best est. 1RM, current TM and rep PRs; the export line and the Lift history link are v1.1 | All four lifts: best est. 1RM, current TM, rep PRs by weight, days since last export | v1: tap a lift to expand its rep PRs. v1.1: tap a lift → **Lift history** | "Your record starts with your first logged set." | Calculating: placeholder rows for up to 1 s | "Your history couldn't be read." From v1.1 it also offers **Restore from backup** |
| Lift history | v1.1 | One lift: est. 1RM trend with the TM line, rep-PR table by weight, TM history with reasons | **Change range** (12 weeks / 1 year / all) | "No sets logged for this lift yet." | Same as Record | Same as Record |
| Settings & backup | v1.1 (in v1, equipment is edited on Schedule & equipment) | Equipment, increments, rest-timer defaults, export and import | **Export backup** | Last export: "Never" | "Preparing file…" while exporting | Export: "Export failed. Check free storage and try again." Import: "This file isn't a valid backup. Nothing changed." |

---

## 6. Data model

Every entity ships in v1 unless its Notes say [v1.1].

| Entity | Fields (plain language) | Notes |
| --- | --- | --- |
| Lifter settings | Unit (lb); bar weight; plate pairs owned (each size with a pair count; no limit by default); rest defaults for main, supplemental and assistance sets; days per week (4 or 3); date of last export | One per install. Rest defaults and date of last export are [v1.1] |
| Lift | Name (Squat, Bench Press, Deadlift, Press); current TM in lb; TM % (from the block's Leader, with an optional per-lift override); increment per cycle (5 or 10 lb, or the smaller 2.5 or 5 lb option); position in session order | Exactly four in v1 |
| TM change | Lift; date; TM before and after; reason (setup, cycle increment, held after failed TM test, held after missed reps, held: no sessions done, manual edit; v1.1 adds TM-test reset, stall back-up and "keep" choice) | Append-only. Written from v1 so the history exists when v1.1 shows it |
| Template | Name; role (Leader, Anchor or both); source book and page; default TM %; week order (5/3/1 or 3/5/1); main scheme (5's PRO, standard reps, or PR set), with which weeks get PR sets; Jokers allowed (which weeks); supplemental scheme (type, sets × reps, % rule, same lift); assistance target per category (min–max reps); jumps/throws target; hard conditioning cap per week, and whether it is limited to lifting days; easy conditioning target per week; supported days per week; recommended next templates | Read-only catalog data |
| Block | Leader template; number of Leader cycles (2); Anchor template (empty until chosen); number of Anchor cycles (1); TM % for the block; start date | A new block starts after each TM Test |
| Cycle | Block; kind (Leader, Anchor, 7th Week Deload, 7th Week TM Test); order number; TM per lift at cycle start | Snapshot at the start, so increments are traceable |
| Session | Cycle; wave week (1, 2 or 3; 7th Weeks have one); lift; queue position; status (planned, in progress, done, skipped); date completed; "ended after main work" flag | One lift per session in v1 |
| Set | Session; lift; kind (warm-up, main, PR, Joker, supplemental, 7th-Week, TM-test); set number (counted within its kind); % of TM; load in lb; prescribed reps; open-ended (yes/no); performed reps (empty = not done); time confirmed | A missed set has reps entered below the prescription. A set never confirmed is not done, never missed. Finishing a session saves its unconfirmed sets too, with empty performed reps |
| Warm-up check | Session; done (yes/no) | [v1.1]. The Agile 8 checklist is fixed content |
| Jumps/throws entry | Session; kind (box jump, broad jump, med-ball throw, other); count | [v1.1] |
| Assistance entry | Session; category (push, pull, single-leg/core); exercise (from a fixed list, or "Other" with a typed name); reps; load in lb (optional) | [v1.1]. Counts toward the category total |
| Conditioning entry | Date; intensity (easy or hard); mode (AirDyne, walk, weighted-vest walk, run, Prowler, sled, hills, stairs, other); minutes; miles (optional); load in lb (optional); trips and yards per trip (optional) | [v1.1]. Can be logged on non-lifting days |
| Derived, never stored | Rep PRs by lift and weight; estimated 1RM per set and best per session; reps-to-beat; weekly conditioning counts; category assistance totals | Recomputed from sets and entries, so they can never disagree with the log. Weekly conditioning counts and assistance totals are [v1.1] |
| Backup file | Every entity above except the derived items; app version; export date | [v1.1]. Import replaces everything after a confirm step |

---

## 7. Rules engine

All percentages are of the lift's **training max (TM)** unless stated. All loads are in lb. Every rule ships in v1 unless it is tagged **[v1.1]**. Where a v1.1 rule needs something in its place in v1, that stand-in is stated next to it.

Each rule ends with its **edge cases**. Each one names what breaks the rule, tagged by kind: missed week, injury, travel, no equipment, wrong starting weight, or data entry. It then gives the handling. An edge case that no rule can handle goes to Open questions instead.

### R1. Rounding and plates
- **Prescribed loads** round to the nearest *buildable* load: the bar plus a whole number of load steps, where one step is twice the smallest plate pair owned. Exact halves round up. With the default 45 lb bar and 2.5 lb plates this is the nearest 5 lb, for example 217 → 215 and 142.5 → 145.
- **Training maxes** round *down* to a multiple of 5 lb at setup, after a reset and after a manual edit.
- **Plate math**: (load − bar) ÷ 2 per side, filled largest-first from the plates the lifter owns, using no more pairs of each size than he has. If the plates can't build a rounded load, use the heaviest load below it that they can build.
- **Minimum load** is the bar (45 lb). Any computed load below the bar shows "Bar" at 45 lb.

**Edge cases**
- *No 2.5 lb plates* (no equipment). Breaks: fixed 5 lb rounding gives loads like 145 that need 2.5s, and "use the load below" then silently drops 10 lb. Handling: the load step above. With 5 lb as the smallest pair, loads run 55, 65, 75 …, and Schedule & equipment says "Your loads move in 10 lb steps."
- *Not enough plates* (no equipment, home gym). Breaks: largest-first fill assumes unlimited plates of every size. With 2 pairs of 45s and one pair of each smaller size, 405 can't be built. Handling: each plate size has a pair count, with no limit by default. The set row shows the shortfall: "Loaded 380 (25 lb under: not enough plates)."
- *A different bar on the road* (travel). Breaks: the bar is fixed at 45 lb. Handling: changing the bar on Schedule & equipment recomputes every session not yet done. Logged sets keep their recorded total load, so records stay comparable. A different bar for one lift only (safety squat bar, trap bar) changes the lift itself, which is a main-lift substitution [v1.1]. In v1, leave that session in the queue or skip it.
- *Kilogram plates on the road* (travel). Not handled by a rule in v1: see Q3.

### R2. Estimated 1RM (e1RM)
- **Formula**: e1RM = weight × reps × 0.0333 + weight, for reps 1–10. A single is its own e1RM.
- **More than 10 reps**: no e1RM is calculated. The set still counts for rep PRs.

**Edge cases**
- *A typo on a logged set* (data entry). Breaks: typing 290 × 9 for 290 × 6 lifts best e1RM from 348 to 377, so every later reps-to-beat is too high. Handling: an entry over 20 reps asks "25 reps at 290 lb?" with **Confirm** and **Fix**, and an entry over 50 is rejected. Any confirmed set can be edited or deleted, either from the session summary or from its row in the Record's rep-PR list. Rep PRs, best e1RM and reps-to-beat are derived, so they recompute.
- *Zero reps* (a failed first rep). Handling: logged as a miss with no e1RM. It counts toward R9's hold but never toward records.

### R3. Training max at setup
- **Input**: one weight × reps pair per lift, reps 1–10.
- **Calculation**: TM = round down to 5 lb of (e1RM × block TM %).
- **Block TM %**: comes from the Leader template; the default is 85%. A per-lift override is allowed from 75% to 90% in whole percents. 90% is the ceiling.
- **Example**: Squat 315 × 5 gives e1RM 367.4, so TM = 312.3 rounded down = **310 lb**.

**Edge cases**
- *Starting numbers too heavy* (wrong starting weight). Breaks: an old or optimistic set ("405 × 3, two years ago") gives a TM the lifter can't hit, and v1 has no reset proposals. Handling: Your numbers reopens from Today's menu. Changing a TM there recomputes every session not yet done, leaves logged sets alone and writes "manual edit" to TM history. The next increment then adds to the new TM. Missed reps also hold the TM (R9), so it stops climbing. Whether the app should point to Your numbers after an early miss is Q8.
- *Only a high-rep set is known* (wrong starting weight). Breaks: 135 × 12 is rejected and setup stalls. Handling: the error offers **Use 10 reps**, which keeps the weight and enters 10. That underestimates (e1RM 180 instead of 189, TM 150), which errs light, in line with "start too light" (2nd Ed. p.8).
- *No recent set for a lift* (injury, layoff). Breaks: all four rows are required. Handling: the row hint reads "No recent set? Enter a weight you could lift for 5 clean reps today." If the TM comes out at the bar, setup says so: "Press TM 45: your first sets will be the empty bar."

### R4. Block and session sequencing
- **Block order**: Leader cycle 1 → Leader cycle 2 → 7th Week Deload → Anchor cycle 1 → 7th Week TM Test → new block. The first block after setup skips the TM Test that would normally come first.
- **A cycle** is 3 wave weeks. Each wave week is one session per lift, in order Squat, Bench Press, Deadlift, Press. A cycle is therefore 12 sessions, and a 7th Week is 4.
- **Pacing**: sessions form a queue. Today always shows the first session not yet done. Nothing expires and nothing is tied to a date. Days per week (4 or 3) only sets how many sessions count toward a calendar week (Monday–Sunday) for the conditioning counters. With 3 days a week the lifts rotate (Squat, Bench, Deadlift / Press, Squat, Bench / …), as in Forever's 3-day layout (p.59–60).
- **Skip**: an explicit **Skip** marks the session skipped and moves on. Skipped sessions are not made up. The next cycle's increment still applies, unless every session of that lift since its last increment was skipped (R9).
- **Optional deload** [v1.1, from the Program screen]: a 7th Week Deload can be inserted after any training cycle (Forever p.31).
- **Next template**: at the end of Leader cycle 2's last session, the Template catalog opens filtered to Anchors, with the Leader's recommended Anchors listed first. At the end of the TM Test it opens filtered to Leaders, with the previous Leader preselected.

**Edge cases**
- *A missed week or two* (missed week, travel). Handling: nothing to do. The queue waits, and Today shows the next session without mentioning the gap. Away from a barbell, leave sessions in the queue rather than skipping them; Skip is for sessions the lifter won't do.
- *A long layoff* (missed weeks). Breaks: after a month off, the waiting session's loads may be too heavy, and none of the three books sets a return rule. Forever p.64 only warns against starting a challenge right after one. Not handled by a rule: see Q9.
- *Today's gym time fits a different lift* (travel, schedule). Breaks: strict queue order. Handling: Today's menu offers **Do a different session this week**, which lists the wave week's sessions not yet done. Order within a wave week is free (Beyond p.98). The next wave week opens only when every session in this one is done or skipped.
- *A lift can't be trained for weeks* (injury). Breaks: skipped sessions still earned increments, so the TM climbed with no training. Handling: skip that lift's sessions. A lift whose sessions were all skipped since its last increment gets none (R9). On return, lower the TM by hand (R3) and, if wanted, pick a 5's PRO template for the next block; Beyond p.83 recommends the 5-rep cap after injury. Replacing the lift with a variation (Forever p.27) is the v1.1 substitution feature.
- *Wanting a different template mid-block* (injury, dislike). Breaks: templates change only at block boundaries, and the Program screen is v1.1. Not handled by a rule: see Q10.

### R5. Main-set schemes

Percentages by wave week in **5/3/1 order**:

| Week | Set 1 | Set 2 | Set 3 |
| --- | --- | --- | --- |
| 1 ("5s") | 65% × 5 | 75% × 5 | 85% × 5 |
| 2 ("3s") | 70% × 3 | 80% × 3 | 90% × 3 |
| 3 ("5/3/1") | 75% × 5 | 85% × 3 | 95% × 1 |

- **3/5/1 order** swaps weeks 1 and 2: week 1 = 70/80/90%, week 2 = 65/75/85%, week 3 unchanged.
- **5's PRO**: every main set is 5 reps at the week's percentages. No open-ended set.
- **Standard reps with PR sets**: reps as in the table. On the weeks the template marks as PR weeks, set 3 is open-ended ("+"). On non-PR weeks set 3 is the prescribed reps only.
- **PR sets have no rep cap.** Each one shows the line "Leave 1–2 reps in the tank" (Forever p.17) and the reps-to-beat target (R15).

**Edge cases**
- *Stopping partway* (injury, bad day, gym closing). Breaks: a blank set could be read as 0 reps, which is a miss. Handling: a miss is only a set with reps entered below the prescription. A set never confirmed is *not done*: it is not a miss, not a PR and not a record point. **Finish** works at any point and saves every unconfirmed set as not done.
- *More reps than prescribed on a fixed set*. Handling: tapping a confirmed set's rep count edits it. The extra reps count for rep PRs and e1RM like any other set.

### R6. Jokers (the only autoregulation in v1)
- **When**: only on templates that allow Jokers, only on weeks 1 and 3 in 3/5/1 order, and only if the day's top set reached at least its prescribed reps.
- **Load**: Joker 1 = top-set % + 5% (for example 90% → 95%). Joker 2 = Joker 1 + 5%. There are never more than 2.
- **Reps**: 3 in week 1, 1 in week 3.
- **If a Joker misses its reps**, no further Jokers are offered that session. A missed Joker is not a stall signal.

**Edge cases**
- *A Joker rounds to the top set's load* (low TM). Breaks: Press TM 70, 3/5/1 week 1: the top set (90%) and Joker 1 (95%) both round to 65 lb. Handling: each Joker is at least one load step heavier than the set before it, so Joker 1 is 70 × 3 and Joker 2 is 75 × 3.
- *Feeling off after a good top set* (injury, bad day). Handling: Jokers are offered, never prescribed. **No more Jokers** ends them, and nothing is recorded against the lift.

### R7. Supplemental schemes (always on the same lift as the main work)

| Scheme | Prescription | Rest |
| --- | --- | --- |
| BBB, Forever | 5 × 10. 5/3/1 order: 50% / 60% / 70% in weeks 1/2/3. 3/5/1 order: 60% / 50% / 70%. Template option for advanced lifters or BBB newcomers: 10 points lower each week | 2:00 |
| BBB, Original | 5 × 10 at one fixed % from 40% to 60%; default 50% | 2:00 |
| BBB, FSL | 5 × 10 at the week's first-set % | 2:00 |
| FSL | 5 × 5 at the week's first-set % | 2:00 |
| SSL | 5 × 5 at the week's second-set % | 2:00 |
| BBS | 10 × 5 at the week's first-set % | 2:00 |
| Widowmaker | 1 × 20 at the week's first-set %, open-ended | — |

Supplemental sets are skipped in 7th Weeks.

**Edge cases**
- *No time or energy for every set, or the lift aggravates an injury* (bad day, injury). Handling: confirm the sets done and finish; the rest count as not done (R5). Supplemental sets never feed R9's hold or the record, so cutting them short changes nothing else.

### R8. 7th Week Protocol (Forever p.31–35)
- **Deload** (between Leader and Anchor): 70% × 5, 80% × 3 (open to 5), 90% × 1, 100% × 1. No supplemental work. Assistance 25–50 reps per category. Jumps/throws 10. Conditioning: easy 3–5, hard 0.
- **TM Test** (after the Anchor): 70% × 5, 80% × 5, 90% × 5, 100% × open-ended (the target shows "3–5 strong reps").
  - **Pass** if the last set reaches 5 reps when the lift's TM % is 85% or less, or 3 reps when it is 86% or more.
  - **Fail, in v1**: the TM is held for the next block, with no increment. TM history records "held after failed TM test", and the summary says, for example, "Squat TM held at 330: the test needed 5 reps." The three-choice proposal (R10) is [v1.1].
  - Assistance, jumps and conditioning are the same as Deload.
- **Missed sets**: 7th Week sets follow the same missed-set rule as main sets: R9's hold in v1, and R10 from v1.1.

**Edge cases**
- *A lift with its own TM %* (wrong starting weight). Breaks: the pass rule used the block's TM %, but a lift can be overridden to 90%, where 5 reps is the wrong bar. Handling: the pass rule now reads that lift's TM %.
- *TM Test skipped* (missed week, travel, injury). Breaks: there is no result to pass or fail. Handling: a skipped test counts as *untested*, and the next block's increment applies as normal (R9). Skipping is not failing.
- *Deload skipped* (missed week, travel). Handling: nothing changes, because the deload never affects progression.
- *Zero reps on the last test set*. Handling: it is a fail, so the TM holds in v1. For v1.1's "Lower to X", see R10.

### R9. Progression (automatic)
- **When**: at the start of each training cycle after the first in a block (Leader 2 and the Anchor), and at the start of the next block's Leader 1 if the TM Test passed. Each TM goes up by that lift's increment, except where an edge case below holds it.
- **Default increments**: +5 lb on bench press and press, +10 lb on squat and deadlift. Smaller steps (+2.5 / +5 lb) can be chosen in Settings [v1.1].
- **Never larger**, whatever the PR-set reps (Forever p.32–33).
- **7th Weeks** don't trigger an increment; they use the TM of the cycle before them.
- **Display**: in v1, a one-line notice on the first Today of the new cycle lists each change ("New cycle: Squat 310 → 320 · Bench 220 → 225 · …"). From v1.1, the Training-max review screen shows it with **Confirm**. Neither offers a "skip increment" option; holding a TM is a manual edit in Your numbers.

**Edge cases**
- *Missing reps every week while the TM keeps rising* (wrong starting weight). Breaks: v1 has no stall proposals, so a lifter who misses every week still gets +10 lb a cycle. Handling: a lift with any missed main, PR or 7th-Week set since its last increment is held at the next cycle start. TM history records "held after missed reps", and the notice says "Squat held at 310: missed reps on 8 Dec." From v1.1, the stall proposal (R10) replaces this hold.
- *Every session of a lift skipped since its last increment* (injury, travel). Handling: no increment; TM history records "held: no sessions done".
- *A TM edited mid-cycle* (wrong starting weight). Handling: the next increment adds to the edited TM. An edit never counts as a hold.
- *A held lift the lifter wants to raise anyway*. Handling: the notice links to Your numbers, where the TM can be raised by hand.

### R10. Resets (proposed, never automatic) [v1.1]
- **v1 stand-in**: a failed TM test holds the TM (R8), and a missed set holds that lift's next increment (R9). Neither proposes anything. Any TM can be changed by hand in Your numbers, which TM history records as a manual edit.
- **Failed TM Test**: the review screen offers three equal choices for that lift:
  - "Lower to X", where X = round down to 5 lb of (the highest e1RM among the test's four sets × the lift's TM %)
  - "Keep current TM (no increase)"
  - "Increase as normal"
- **Stall**: any main, PR or 7th-Week set where performed reps < prescribed reps. Jokers and supplemental sets don't count. At the end of that session the review screen offers three equal choices for that lift only:
  - "Back up 3 increments (for example, Squat 300 → 270)" (Forever p.56)
  - "Keep it and re-test at the next 7th Week"
  - "Carry on as planned"
- **Frequency**: at most one stall proposal per lift per cycle.
- **History**: every choice, including "carry on", is written to TM history with its reason.

**Edge cases**
- *Zero reps on the last test set*. Breaks: "Lower to X" used that set's e1RM, which doesn't exist at 0 reps. Handling: X uses the highest e1RM among the test's four sets. Squat TM 330 with 295 × 5 then 330 × 0 gives "Lower to 290".
- *Backing up below the bar* (low TM). Breaks: Press TM 55 minus 3 increments is 40. Handling: a TM never goes below the bar weight (45 lb).
- *A stall during the TM Test week*. Breaks: the test rule and the stall rule both fire. Handling: in the TM Test week, only the test proposal shows.
- *Stopping for pain* (injury). Handling: an unconfirmed set is not done (R5), so it never triggers a stall.

### R11. Warm-up and jumps
- **General warm-up**: the Agile 8 checklist (walkthrough step 2), every session (Forever p.19). It is shown in v1; marking it done with one tap is [v1.1].
- **Barbell warm-up**: 40% × 5, 50% × 5, 60% × 3 before the first main set, on training cycles and 7th Weeks (2nd Ed. p.31).
- **Jumps/throws target**: the template's value (10 on BBB and 7th Weeks, 20 on FSL-family templates).
- **Suggested content**: box jumps 3–5 sets of 3–5, medicine-ball throws with a 10–12 lb ball. Never more than 3 reps per set when the jumps are done between warm-up sets (Forever p.21–26).

**Edge cases**
- *Warm-up sets at or below the bar* (low TM). Breaks: Press TM 75 gives 30, 40 and 45 lb, which is three rows of empty bar. Handling: warm-up rows that round to the same load merge and keep the most reps, so Press TM 75 shows one row: Bar × 5.
- *No box or medicine ball, or jumping hurts* (travel, no equipment, injury). Handling: the target is a count, not an exercise, and broad jumps need no equipment. Nothing is logged in v1, so nothing breaks.

### R12. Assistance (Forever p.36)
- **Structure**: three categories every session (push, pull, single-leg/core), each with a min–max rep target from the template.
- **Display**: v1 shows each category's target as text, for example "Push 50–100 · Pull 50–100 · Single-leg/Core 50–100". From v1.1, with assistance logging, it shows progress against the minimum. Reaching the minimum turns the bar solid; going past the maximum shows the count without any warning.
- **On BBB Leaders**: single-leg/core is 0–50 reps, and the exercise list shows abdominal exercises only. No low-back work during BBB (Forever p.69).
- **Prowler/sled swap** [v1.1, needs conditioning logging]: if hard conditioning logged the same day is Prowler or sled work, the single-leg part of the single-leg/core target is dropped and only the core list shows (Forever p.258, 261).

**Edge cases**
- *No dip station or chin-up bar, or an exercise hurts* (travel, no equipment, injury). Handling: each category takes any exercise, so swap in a bodyweight movement of the same kind, as Forever does (p.221: push-ups for dips). In v1 the targets are text only, so nothing breaks. The v1.1 exercise list includes push-ups, inverted rows and lunges, which need little or no equipment.

### R13. Conditioning (Forever p.256–266)
- **Easy**: aerobic work of 30 minutes or more (AirDyne, walk, weighted-vest walk, easy run). Target 3–5 sessions per Monday–Sunday week; template values override this.
- **Hard**: Prowler, sled, hills, stairs, run intervals. Cap from the template: 2 per week on BBB, and on lifting days only; 2–3 on FSL-family templates; 3–4 on Original 5/3/1; 0 in 7th Weeks unless the user marks it as a conditioning test.
- **Counter**: v1 shows the template's targets as text ("This week: Hard 2–3 · Easy 3–5"). From v1.1, with conditioning logging, it shows "Hard n of cap · Easy n of target". Going over a cap shows the number and the line "Forever caps hard conditioning at N on this template." Nothing is blocked.
- **Running prescription** [v1.1] for anyone who picks "new runner": 1 mile per session as repeats of 0.06–0.25 mile, 3 sessions a week for one full cycle. After that, 1.5 miles, then 2 miles per session. Rest is open for the first 2 cycles, then 3× the run time, and optionally 2× later (Forever p.264–265).

**Edge cases**
- *A calendar week spans two cycles*. Breaks: counters run Monday to Sunday, but caps belong to cycles. A week with the last Leader session and the first Deload session has two hard caps, 2 and 0. Handling: a lifting day uses the cap of that day's session, and a rest day uses the cap of the next queued session.
- *No equipment, or running hurts* (travel, injury). Handling: the counts ignore the mode. Walking counts as easy, and hills and stairs count as hard; none of them needs equipment.

### R14. Rest timer [v1.1]
Defaults:
- Main, PR, Joker and 7th-Week sets: 3:00 (2nd Ed. p.101)
- Supplemental sets: 2:00
- Assistance: 1:30

The timer starts when a set is confirmed. The user can skip it or add 30 s. Defaults can be edited in Settings.

**Edge cases**
- *Phone locked during rest*. Breaks: a timer that pauses in the background shows the wrong time. Handling: the timer counts from the moment the set was confirmed, so reopening the app shows the true time left. It is undecided whether the timer may sound or vibrate at 0:00 while the phone is locked, given "no notifications of any kind" (R16): see Q11.

### R15. Record and PR targets
- **Eligible sets**: main, PR, Joker and 7th-Week/TM-test sets on the four main lifts. Supplemental and warm-up sets are excluded.
- **Rep PR**: for each lift and exact load, the most reps ever logged on an eligible set. A new one gets a badge in the session summary.
- **Best e1RM**: the highest e1RM (R2) among all eligible sets with 1–10 reps. It is shown on the Record screen and used for reps-to-beat.
- **e1RM trend** [v1.1]: one point per session per lift, the highest e1RM (R2) among that session's eligible sets with 1–10 reps. Points from fixed-rep sets (5's PRO, non-PR weeks) are drawn hollow and labeled "at least", because the lifter stopped at the prescribed reps. The TM is drawn as a step line on the same chart.
- **Reps to beat**, shown on every PR set at load W:
  - It is the smallest whole number of reps r, at least the prescribed reps, such that W × r × 0.0333 + W exceeds the lift's best e1RM. Example: W = 290, best = 360, so r = 8.
  - If r would exceed 10, show instead "Beat your rep PR at 290: N+1 reps", or "Set your first rep PR at 290" if none exists.
  - On a lift's first PR set ever, show only the prescribed reps.

**Edge cases**
- *A typo in a logged set* (data entry). Handling: as in R2, edit or delete the set, and every record recomputes.
- *The target moving mid-session*. Breaks: if a set earlier in the same session beats the best e1RM, it's unclear which best the PR set should target. Handling: reps-to-beat uses the best e1RM as of the start of the session.
- *A different bar or implement* (travel). Handling: loads are recorded as total weight, so sets on a 35 lb bar compare fine. Trap-bar or safety-bar work isn't logged as a main lift in v1 (R1), so it never enters the record.

### R16. Adherence nudges
Allowed:
- the reps-to-beat line
- the conditioning counters
- the session summary's PR badges
- "days since last export" on the Record screen (shown, never pushed) [v1.1, with backup]

Not allowed:
- notifications of any kind
- streaks
- missed-day messages
- red "behind schedule" states

**Bad day**: after the main sets, an **End after main work** button marks supplemental and assistance as not done, with no penalty and no message (2nd Ed. p.33).

**Edge cases**
- *Hurt before the main sets are done* (injury). Breaks: **End after main work** appears only after the main sets. Handling: **Finish** works at any point, so there is no separate "end session" control. It saves every unconfirmed set as not done (R5), with no message about them.
- *Back after a long gap* (missed weeks). Handling: no catch-up or "welcome back" message; Today shows the next session. Whether a long gap should offer a TM Test is Q9.

### R17. Nutrition targets
None in v1. The app computes no protein, calorie or meal targets until Q1 is settled.

**Edge cases**: none. v1 computes nothing here, so nothing can break, and bodyweight changes affect no rule.

### R18. Reference templates (the v1 catalog and the worked tests; additions are Q2)

| Template | Role | TM % | Order | Main | PR weeks | Jokers | Supplemental | Assistance per category (reps) | Jumps | Hard / Easy per week | Days |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Forever BBB (p.57–69) | Leader | 85 | 3/5/1 | 5's PRO | none | no | BBB Forever, 60/50/70% | Push 25–50 · Pull 25–50 · SL/Core 0–50 (abs only) | 10 | ≤2 (lifting days) / 3–5 | 4 or 3 |
| BBB FSL (Boring But Big chapter, p.57–69) | Leader | 85 | 3/5/1 | 5's PRO | none | no | BBB FSL, 70/65/75% | Push 25–50 · Pull 25–50 · SL/Core 0–50 (abs only) | 10 | ≤2 (lifting days) / 3–5 | 4 or 3 |
| 5's PRO + 5×5 FSL (p.70–74) | Leader or Anchor | 85 | 5/3/1 | 5's PRO | none | no | FSL 5×5 | 50–100 each | 20 | 2–3 / 3–5 | 4 or 3 |
| PR Set + Jokers + 5×5 FSL (p.76–79, 85) | Anchor | 85 | 3/5/1 | standard reps | 1 and 3 | weeks 1 and 3 | FSL 5×5 | 50–100 each | 20 | 2–3 / 3–5 | 4 or 3 |
| Original 5/3/1 + FSL (p.176–182) | Anchor | 85 | 5/3/1 | standard reps | 1, 2 and 3 | no | FSL 5×5 | 50–100 each | 10–20 | 3–4 / 3–5 | 4 or 3 |

Recommended pairing (Forever p.85): Forever BBB → PR Set + Jokers + 5×5 FSL.

**Edge cases**
- *A Leader with no recommended Anchor in v1* (5's PRO + 5×5 FSL as Leader, BBB FSL). Handling: the Anchor list shows the three v1 Anchors in table order, with none preselected.
- *A short week* (missed week, travel). Handling: every v1 template runs on 4 or 3 days, and the queue (R4) absorbs weeks with fewer sessions.

### R19. Worked test cases

| # | Input | Expected output |
| --- | --- | --- |
| 1 | Setup: Squat 315 × 5, TM 85% | e1RM 367.4; TM 310 |
| 2 | Forever BBB, week 1 (3/5/1), Squat TM 310 | Warm-up 125×5, 155×5, 185×3; main 215×5, 250×5, 280×5; BBB 5×10 at 185 |
| 3 | Leader 2 starts after setup TMs Squat 310 / Press 145 | Squat 320, Press 150, shown in the new-cycle notice on Today (from v1.1, on Training-max review with **Confirm**) |
| 4 | TM Test, Squat TM 330, block TM 85%, last set 330 × 4 | Fail (needs 5). v1: TM held at 330 for the next block. v1.1 choices: Lower to 315 · Keep 330 · Increase to 340 |
| 5 | Press TM 150, 3/5/1 week 3, top set 95% | Load 145 (142.5 rounds up). If logged 0 of 1: v1 records the miss and holds Press at 150 at the next cycle start (R9). v1.1 stall proposal: Back up to 135 · Keep and re-test · Carry on |
| 6 | PR set 290 lb, Squat best e1RM 360 | Reps to beat: 8 |
| 7 | Joker after 290 × 7 on Squat TM 320, week 1 | Joker 1: 305 × 3; Joker 2 (if Joker 1 made): 320 × 3 |
| 8 | Load 270, 45 lb bar, standard plates | Per side: 45, 45, 10, 10, 2.5 |
| 9 | Press TM 75, barbell warm-up | 40/50/60% = 30, 37.5 and 45 lb, all at or below the bar, so one row: Bar × 5 |
| 10 | Squat 225 × 12 at setup | Rejected: "Reps must be 1–10", with **Use 10 reps** → e1RM 299.9, TM 250 |
| 11 | Smallest plate pair 5 lb, 45 lb bar; Press TM 150, 65% | 97.5 → 95 (loads step 55, 65 … 95, 105); 25 per side |
| 12 | Plates: 2 pairs of 45, 1 pair each of 35, 25, 10, 5, 2.5; Deadlift load 405 | Loaded 380, "25 lb under: not enough plates" |
| 13 | Press TM 70, Jokers template, 3/5/1 week 1, top set 65 × 3 made | Joker 1: 70 × 3; Joker 2: 75 × 3 |
| 14 | PR set entered as 290 × 25, then as 290 × 60 | 25: asks to confirm. 60: rejected |
| 15 | Squat TM 310, Leader 1, one main set logged 4 of 5 | Leader 2: Squat stays 310 ("held after missed reps"); Bench, Deadlift and Press increase as normal |
| 16 | All three Press sessions skipped in Leader 1 | Leader 2: Press TM unchanged ("held: no sessions done") |
| 17 | TM Test: Squat session skipped, other lifts pass | Next block's Leader 1: Squat +10, like the others |
| 18 | Press TM % overridden to 90; TM Test last set 3 reps | Pass (3 reps needed at 86% and above) |
| 19 | v1.1: Squat TM 330, TM Test 230 × 5, 265 × 5, 295 × 5, 330 × 0 | Fail; "Lower to 290" (295 × 5 → e1RM 344.1 × 85% = 292.5) |
| 20 | Leader 1 week 1, Today shows Squat; lifter picks Press from **Do a different session this week** | Press done; Today shows Squat again |
| 21 | BBB FSL, week 1 (3/5/1), Squat TM 245 | Warm-up 100×5, 125×5, 145×3; main 170×5, 195×5, 220×5; BBB 5×10 at 170 |

---

## 8. First 60 seconds

Target: Today on screen in 60 s or less. The per-screen times are estimates (assumption).

1. **Template catalog (about 15 s).** The screen is titled "Pick your template." v1 lists the five reference templates, Leaders first; each row shows name, TM %, days per week and a one-line description. The user taps **Forever BBB**, the detail opens with week 1 of the sets, and the user taps **Use this template**.
2. **Your numbers (about 30 s).** Four rows: Squat, Bench Press, Deadlift, Press. Each row has a weight field and a reps field prefilled with 1. The user types, for example, 315 and 5, 225 and 5, 405 and 3, 135 and 8. Each row updates live: "e1RM 367 → TM 310 (85%)", "262 → 220", "445 → 375", "171 → 145". The user taps **Next**.
3. **Schedule & equipment (about 10 s).** "How many days a week?" offers 4 and 3, with the template's default selected. The equipment line reads "45 lb bar · plates 45/35/25/10/5/2.5 · Edit". The user taps **Start**.
4. **Today.** "Leader 1 · Week 1 · Squat · TM 310", with the R19 case 2 weights and plates.

There is no account, no tutorial and no TM test in this flow.

---

## 9. Decisions log

| Choice | Alternatives rejected | Reason | Which book |
| --- | --- | --- | --- |
| Forever is the rule source | 2nd Edition (2011); Beyond (2013) | It is the newest, and its Leader/Anchor model is what the owner wants more of. It also matches his earlier engine choice | Forever |
| Default TM 85%; per-lift override 75–90% | 90% (2nd Ed. p.21–22); "train like hell to hold 90%" (Beyond p.10) | It is Wendler's latest default and what he uses in his own gym | Forever p.32 |
| One TM % per block, taken from the Leader | Recompute TMs when the Anchor's % differs | Avoids TM jumps mid-block. The reference pairings share 85% | Forever (product choice) |
| Block = 2 Leaders → Deload → 1 Anchor → TM Test | 4-week cycle with a deload every 4th week (2nd Ed.); 6-week blocks with a deload every 7th week (Beyond) | The catalog is built of Leader/Anchor templates | Forever p.29–35 |
| Deload loads: 70×5, 80×3–5, 90×1, 100×1 | 40/50/60% × 5 (2nd Ed. p.23); five deload variants (Beyond p.85) | Fits the block model. The research on deload timing is thin either way | Forever p.33 |
| First block skips the TM Test | Force a TM test week before the first Leader | Setup already sets TMs from a recent set, and the 60-second goal rules out a test week | Forever p.33 (adapted) |
| PR set = goal set with reps-to-beat and no rep cap | AMRAP "ball buster" (2nd Ed. p.23); cap at 5–10 reps (Beyond p.55) | It is Forever's latest guidance. The reps-to-beat formula turns "have a goal" into a number | Forever p.17, 77; 2nd Ed. p.32 (formula) |
| Jokers: at most 2, +5% each, 3 reps (week 1) / 1 rep (week 3), never after a missed top set | Unlimited +5–10% until reps fail (Beyond p.53) | Wendler retracted the Beyond version ("my biggest regret") | Forever p.75–76 |
| TM increments +5 / +10 lb, applied automatically at cycle start | Manual confirmation of every increment | All three books agree on the rule, so automating it doesn't count as coaching | All three |
| Resets proposed with three equal choices, never automatic | Automatic reset to 90% of e1RM (2nd Ed. p.30) | The owner wants a record, not a coach | Forever p.33 (math); product choice |
| Stall response = back up 3 increments | Reset to 90% of newest e1RM (2nd Ed. p.30) | Forever's stall fix, and the rule the owner already chose for Terminus | Forever p.56 |
| Stall signal from main, PR and 7th-Week sets only | Every working set including supplemental (the owner's earlier engine) | Missed reps late in a 5 × 10 likely reflect fatigue, not an oversized TM (assumption) | Forever p.71, 76 |
| Rounding: nearest 5 lb, ties up; TMs round down | Always round up (2nd Ed. Excel, p.92); exact loads (Beyond p.16) | Load error stays within 2.5 lb. Rounding TMs down honors "start too light" | 2nd Ed. p.8 (principle) |
| Barbell warm-up 40/50/60% | 10% steps from a base weight (Beyond p.15); no fixed sets (Forever) | Fewest sets with concrete numbers | 2nd Ed. p.31 |
| Rest: 3:00 main, 2:00 supplemental, 1:30 assistance | 30 s–3 min assistance (2nd Ed.); 1–3 min (Beyond) | 3 min on main lifts matches the book and the research. The other two are picked from within the books' ranges | 2nd Ed. p.101 |
| Assistance counted as rep totals in 3 categories | Named templates such as Triumvirate and 5 × 10 (2nd Ed.); 150–200 lat reps (Beyond) | This is what Forever's Leader/Anchor templates specify | Forever p.36 |
| Forever BBB uses the same lift as the main work | Opposite lift (Beyond p.30; Original BBB, Forever p.62) | It is Forever's own rule for Forever BBB | Forever p.61 |
| Conditioning: easy mandatory 3–5 a week, hard capped per template | Hard conditioning 2–4 days on any day (2nd Ed. p.75) | It is Forever's balance model, and it fits the research on lifting with conditioning | Forever p.69, 256–266 |
| Sessions form a queue; skipped sessions are not made up | Date-locked calendar; "miss a day, train two days in a row" (Beyond p.147) | The owner's training days shift from week to week, and the queue avoids guilt mechanics | 2nd Ed. p.11 ("train on any days") |
| e1RM formula weight × reps × 0.0333 + weight, reps 1–10 only | Other formulas; no rep limit | All three books use it, and estimates degrade above 10 reps (research) | All three |
| Week order follows each template as printed | Always 5/3/1 | Forever recommends 3/5/1 with Jokers, PR + FSL, and Forever BBB | Forever p.60, 76–77 |
| 4- and 3-day layouts in v1; 2-day in v1.1 | All three layouts in v1 | No reference template prints a 2-day layout outside the 7th Week | Forever p.34, 59 |
| TM Test only; no separate PR Test week | Offer both 7th Week variants | The TM Test's open last set already records a PR. One fewer path | Forever p.32–33 |
| v1 = 3 capabilities: setup, Today run forward, barbell logging with rep PRs | The 7-item MVP; backup in place of logging | The bar is a second open, which needs the next session plus a target from the last log. Backup protects the record but gives no reason to come back | None (product choice) |
| v1 ships the five reference templates in R18 | The full Forever catalog; only the owner's next pair | Together they cover every scheme in the engine (5's PRO, PR sets, Jokers, BBB, FSL) and a full Leader → Anchor pairing, and R19 already tests them. BBB FSL is the fifth because it is what the owner trains | Forever p.57–85, 176–182 |
| In v1, a failed TM test holds the TM | Lower it automatically (Forever's math); increase as normal | Holding is one of R10's three equal choices, changes nothing on its own, and stays reversible by hand until v1.1 brings the choice screen | Forever p.33 (adapted) |
| In v1, a missed main, PR or 7th-Week set holds that lift's next increment | Increment anyway; back up 3 increments automatically | No book adds weight after missed reps (Forever backs up 3 increments; 2nd Ed. resets to 90% of e1RM). Holding changes nothing else until v1.1's proposal | Forever p.56; 2nd Ed. p.30 |
| A lift skipped for a whole cycle gets no increment | Increment anyway (the earlier R4 rule) | A TM shouldn't rise for a lift that wasn't trained | None (product choice) |
| A skipped TM Test counts as untested, and the increment applies | Hold until tested; force the test | The test is prompted and skippable, and skipping isn't failing | Forever p.33 |
| An unconfirmed set is "not done", never a miss | Treat a blank set as 0 reps | Stopping for pain, time or a bad day isn't evidence the TM is wrong | 2nd Ed. p.33 (bad-day rule) |
| Sessions within a wave week can be done in any order | Strict queue order | Getting the week's workouts done matters; their order doesn't | Beyond p.98 |
| Load step = 2 × the smallest plate pair owned; loads round to the nearest buildable load | Fixed 5 lb rounding, then "use the next lower load" | Without 2.5s, fixed rounding drops loads 10 lb without saying so. Default plates give the same 5 lb as before | None (product choice) |
| A Joker is at least one load step above the set before it | Allow a Joker at the same load | A Joker at the top set's load isn't heavier work | Forever p.75–76 |
| Setup reps over 10: offer "Use 10 reps" | Reject only; accept and compute above 10 | 10 reps underestimates, which errs light, and keeps setup under 60 s | 2nd Ed. p.8 (start light) |
| The TM-test pass bar uses the lift's own TM % | The block's TM % | A lift overridden to 90% needs the 3-rep bar | Forever p.33 |
| BBB FSL runs in 3/5/1 order | 5/3/1 order, as the book's table prints it | The book allows either order for this template, and 3/5/1 is how the owner runs it | Forever (Boring But Big chapter) |
| **Finish** replaces End session | A separate End session menu item | Finish works at any point and already saves unconfirmed sets as not done, so the two controls did the same thing | None (product choice) |

---

## 10. Open questions

| Question | Options | What would settle it |
| --- | --- | --- |
| Q1. Are nutrition and sleep in v1? | (a) None. (b) A display-only daily protein target of 0.73–1 g per lb of bodyweight, which needs a bodyweight field. (c) Forever's 4-meal check-off, counting toward 90% compliance | The owner saying whether "cover everything" meant the session only or also food and sleep |
| Q2. Which templates join the five reference templates in v1.1? | (a) The rest of Forever's FSL-chapter pairings: BBS, SSL, PR Set + FSL (7 total). (b) Every Leader and Anchor in Forever. (c) Only templates the owner asks for, one at a time | The owner listing the templates he expects to run in the next 12 months, plus a timed estimate of entering and testing one template |
| Q3. Pounds only, or pounds and kilograms? | (a) lb only. (b) A per-install lb/kg setting with kg plates (25/20/15/10/5/2.5/1.25) | Whether anyone besides the owner uses v1 within its first 3 months, or the owner trains at a kilogram-plate gym while traveling |
| Q4. When does sync come in? | (a) Never in v1.x. (b) When the owner logs on both iPhone and iPad. (c) When a second lifter uses the app | Whether the owner logs a session on a second device during the first block |
| Q5. Can a block run 3 Leaders + 2 Anchors? | (a) Fixed 2 + 1. (b) Per-template value (Forever allows 3 + 2 for beginners and the BBB/BBS challenges). (c) User setting | Whether a challenge template is in the launch set (Q2) |
| Q6. Should the Record count supplemental sets? | (a) No (current rule). (b) Widowmaker 20-rep sets only. (c) All supplemental sets | Whether the owner looks for BBB or Widowmaker progress in the first block's record (assumption that he might) |
| Q7. How long can v1 run with no backup? | (a) Ship v1.1 backup before the first cycle ends (3 weeks). (b) Accept the risk for the first block (11 weeks). (c) Pull backup back into v1 as a fourth capability | The owner saying how much logged history he would accept losing: 3 weeks, a whole block, or none |
| Q8. Should the app say anything when early sessions suggest the starting numbers were too heavy? (R3) | (a) Nothing: the R9 hold stops the climb, and Your numbers is one tap away. (b) After a missed main set in the first cycle after setup only, the summary adds one link: "Starting numbers too heavy? Edit Your numbers." (c) Bring R10's stall proposal into v1 for the first cycle only | The owner deciding whether a one-time link breaks his no-nagging rule, and how many of the 3 setup testers miss reps in week 1 (assumption that some will) |
| Q9. What happens after a long layoff, meaning 3 or more weeks since the last session? (R4) | (a) Resume where it stopped, and the lifter edits TMs by hand. (b) Today offers a 7th Week TM Test (R8) before resuming. (c) Today offers restarting the block at Leader 1 with the current TMs | None of the three books sets a rule. The owner saying how he has handled past gaps (assumption that 3-week gaps happen), and whether an offer on return counts as a nudge |
| Q10. Can the lifter change template mid-block in v1? (R4) | (a) No: finish or skip through to the block boundary. (b) A **Start a new block** menu item that keeps TMs and the log and drops the rest of the queue. (c) Wait for the v1.1 Program screen | Whether the owner has ever abandoned a template mid-block (assumption that it is rare) |
| Q11. May the rest timer [v1.1] alert while the phone is locked? (R14) | (a) No alert; reopening shows the true time. (b) A sound or vibration at 0:00, as the only exception to "no notifications". (c) No timer at all; use the phone's own clock app | The owner's call on whether a rest alert is the kind of notification he ruled out, and whether he already times rest some other way (assumption) |

---

## 11. Success criteria

1. **Prescription accuracy:** zero mismatches between the app and a hand-built reference sheet across every launch template, every wave week, both 7th Weeks, and TMs of 100, 225, 300 and 405 lb, checked before release.
2. **Setup speed:** the median time from first open to Today is 60 s or less across the owner and at least 3 other lifters (assumption: 3 can be recruited), stopwatch-timed, with no help given.
3. **Logging adoption:** over one full block (11 weeks, 44 sessions at 4 days a week), the owner completes at least 40 sessions fully in the app, with every main and supplemental set confirmed, and does no barbell tracking in a spreadsheet or notes.
