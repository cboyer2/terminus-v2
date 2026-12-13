# Terminus v2: Implementation plan

Status: draft, 13 Dec 2026
Input: SPEC.md (the 13 Dec revision, with the 3-capability MVP and rules R1–R19 with edge cases)
Builder: you, solo, with Claude Code writing the code
Goal: the shortest path to something one real lifter uses in the gym, built to test whether the product is worth building. Scale and elegance don't matter here.

---

## Stack & dependencies

The stack is Terminus v1's stack: Svelte, Vite and TypeScript, with data in localStorage, hosted on GitHub Pages and added to the iPhone Home Screen. It already works on your phone, so the boring choice is to reuse it.

| Piece | Choice | Why (one line) | Boring alternative |
| --- | --- | --- | --- |
| Language | TypeScript | The engine is arithmetic on pounds and percentages, and types stop a percentage being used as a load. | Plain JavaScript with type comments |
| UI | Svelte and Vite, at the versions v1 already uses | You've shipped v1 on it, so there are no new tools to learn. | Plain HTML and TypeScript, no framework |
| App shell | A single page with no SvelteKit and no router; one "current screen" value picks the screen | v1 has about eight screens, no deep links and no server. | Hash routing, if the iPhone back-swipe turns out to matter |
| Storage | localStorage: one JSON document under one namespaced key | A year of logs is about 0.5 MB, well under the quota, and synchronous writes make "survives a force-quit" free. | IndexedDB, only if the document passes about 2 MB |
| Install | A web app manifest plus Apple Home Screen meta tags | This is the path v1 already uses. | None simpler |
| Offline | None at first, matching your v1 decision | A service worker brings cache bugs; add one only if the M2 trial hits a no-signal failure. | vite-plugin-pwa with its default settings |
| Hosting | GitHub Pages from a new public repo, deployed by a GitHub Action on push | Same as v1, with free HTTPS. | Build locally and push to a gh-pages branch by hand |
| Tests | Vitest | It runs the engine's TypeScript with the Vite config that's already there. | Node's built-in test runner |
| Reference data | CSV files exported from your existing Google Sheets 5/3/1 spreadsheet | It's an implementation independent of the app's code, which is what makes it a check. | Tables typed in by hand from the books |
| Styling | One global stylesheet, the system font, no component library | There's nothing to configure, and big tap targets are just CSS. | None simpler |
| Anything else | No other dependencies: no date, state, chart, UUID or validation library | Every extra package is one more thing for Claude Code to misuse. The browser's built-in ID generator and Date cover the rest. | — |

---

## Repo layout

Start a **new repo** (terminus-v2), so v1 keeps working on your phone until v2 passes M6.

```
terminus-v2/
├── CLAUDE.md                  standing rules for every Claude Code session (M1)
├── SPEC.md                    product spec; rule numbers R1–R19 are the shared vocabulary
├── PLAN.md                    this file
├── README.md                  run locally, deploy, install on an iPhone (3 lines for testers)
├── package.json
├── vite.config.ts
├── tsconfig.json
├── index.html                 manifest link and Apple Home Screen meta tags
├── public/
│   ├── manifest.webmanifest
│   ├── apple-touch-icon.png   reuse v1's icon for now
│   ├── icon-192.png
│   └── icon-512.png
├── .github/workflows/
│   └── deploy.yml             run the tests, then build and publish; a failed test blocks the deploy
├── src/
│   ├── main.ts
│   ├── App.svelte             holds the "current screen" value; no router
│   ├── app.css
│   ├── engine/                pure functions only: no Svelte, no storage, no clock
│   │   ├── types.ts           Lift, Template, Block, Session, Set; the Set shape is frozen in M1
│   │   ├── rounding.ts        R1: load steps, rounding, plates per side, plate counts
│   │   ├── e1rm.ts            R2
│   │   ├── setup.ts           R3
│   │   ├── templates.ts       R18: four plain data entries
│   │   ├── schemes.ts         R5–R8 and R11: main sets, Jokers, supplemental, 7th Weeks, warm-up
│   │   ├── queue.ts           R4: block skeleton, next session, Skip, a different session this week
│   │   ├── progression.ts     R9: increments and holds
│   │   └── record.ts          R15: best e1RM, rep PRs, reps-to-beat
│   ├── state/
│   │   ├── store.ts           load, save, schema version, persistent-storage request; the one store
│   │   ├── fake.ts            M1 only: four fake sessions
│   │   ├── trial.ts           M2 only: your template, four TMs and starting week
│   │   └── migrate.ts         M4: trial data → v1 shape
│   └── screens/
│       ├── Today.svelte
│       ├── SetRow.svelte
│       ├── Summary.svelte
│       ├── Menu.svelte
│       ├── Catalog.svelte
│       ├── TemplateDetail.svelte
│       ├── Numbers.svelte
│       ├── Schedule.svelte
│       ├── BoundaryCard.svelte
│       ├── Record.svelte
│       └── Debug.svelte       trial stats, block preview, fill helpers, copy-out and paste-in
└── tests/
    ├── engine/                one test file per engine file, with the same name
    ├── state/                 the migration test (M4)
    ├── fixtures/
    │   └── trial.json         your exported M2 trial data (M4)
    └── golden/
        ├── README.md          which sheet, which tab, which date, and how each CSV was exported
        └── *.csv              one per template × wave week × TM, plus the 7th Weeks
```

---

## Milestones (M1..M6)

**The assumptions being tested**, riskiest first:

| ID | Assumption | Source in SPEC.md |
| --- | --- | --- |
| A1 | You'll log every barbell work set on your phone, mid-session, session after session. | The riskiest assumption; success criterion 3 |
| A2 | The app's loads match the books at every TM through a whole block. | MVP 2; success criterion 1 |
| A3 | Home Screen storage on the iPhone holds the record with no backup feature. | Q7 |
| A4 | A first-time lifter reaches Today in 60 seconds or less. | MVP 1; success criterion 2 |
| A5 | The record gives a reason to open the app a second time. | MVP 3 |

**Overview:**

| M | Name | Sessions | De-risks | Gate |
| --- | --- | --- | --- | --- |
| M1 | Skeleton on your phone, fake data | 1 | A3 (part) | — |
| M2 | Logging trial in the gym | 2, plus 8 real training sessions | **A1**, A5 if the template has PR sets | **Stop or go** |
| M3 | Engine checked against the books | 3, done during M2's training weeks | A2 | — |
| M4 | Setup to Today | 2 | A4 | — |
| M5 | Record, block boundaries, edge-case controls | 3 | A5 | Ship before week 6 of your real block |
| M6 | One real user who isn't you | 1 | A3 (rest), "someone else can use it" | — |
| | **Total** | **12** | | |

The logging trial (M2) comes before every piece of fun UI: the catalog, the setup flow, the Record screen and the block cards. Those are M4 and M5, and they only get built if M2 passes.

### M1. Skeleton on your phone, fake data (1 session)

**De-risks:** part of A3. The app installs from a URL, opens full-screen, and keeps state across a force-quit. It also confirms it can share an origin with v1 without damage.

**Buildable at the end:** a deployed app on your Home Screen. Today shows a hard-coded fake session: three main sets, one PR set and five supplemental sets, with made-up weights. Tapping a set confirms it, the PR set takes a number, **Finish** goes to a summary, and **Done** moves to the next of four fake sessions. Every tap is written to storage immediately, and the app asks the browser for persistent storage on launch.

**Files:**
- Create:
  - package.json, vite.config.ts, tsconfig.json, index.html
  - public/manifest.webmanifest, public/apple-touch-icon.png, public/icon-192.png, public/icon-512.png
  - .github/workflows/deploy.yml
  - CLAUDE.md, README.md, SPEC.md, PLAN.md
  - src/main.ts, src/App.svelte, src/app.css
  - src/engine/types.ts
  - src/state/store.ts, src/state/fake.ts
  - src/screens/Today.svelte, src/screens/SetRow.svelte, src/screens/Summary.svelte
- CLAUDE.md holds these rules:
  - SPEC.md's rule numbers are the vocabulary.
  - Nothing in engine/ may import Svelte or storage, or read the clock.
  - Every rule change gets a test first.
  - Never clear all of localStorage; touch only the terminus2 key.
  - Add no dependency without asking.
  - Run the tests before saying a change is done.
  - Ask before running commands that change state.

**Acceptance test (you, on the iPhone):**
1. Push to main. The Action goes green and the URL loads within a few minutes.
2. In Safari, use Share → Add to Home Screen, then open it from the icon. It opens full-screen with no Safari bars.
3. Confirm two sets, swipe the app away in the app switcher, and reopen it. Both sets are still confirmed.
4. Type 7 on the PR set, then **Finish** → **Done**. Today shows fake session 2.
5. Open Terminus v1. Its data is untouched (both apps live on the same github.io origin).

**Deliberately broken:** every number is fake and hard-coded. There is no engine, no setup, no record, no menu, and no Skip or End session. The icons are v1's.

### M2. Logging trial in the gym (2 sessions, plus 8 real training sessions): the go/no-go gate

**De-risks: A1, the spec's riskiest assumption.** If the trial template has PR sets, it also de-risks A5: the second session's reps-to-beat comes from the first session's log.

**Buildable at the end:** Today runs real sessions for **one template**: the one you'll actually train over the next 2–3 weeks. Your four TMs and the starting week are set in a file. Start the trial at week 1 of a cycle, so the 8 trial sessions fit inside its 12 and no increment logic is needed yet. The app shows:
- the R11 barbell warm-up and real main and supplemental loads (R1, R5, R7), with plates per side and default plates only
- reps-to-beat on PR sets (R15)
- the assistance, jumps and conditioning targets as text (R12, R13)
- **Skip** and **End session** (R4, R16)
- the queue for one cycle (R4)

A Debug screen shows the trial numbers: sessions finished and skipped, and for each session the barbell work sets confirmed against those prescribed. It also has **Copy data**, which copies the whole state as text so the trial log can't be lost.

**Files:**
- Create:
  - src/engine/rounding.ts, src/engine/e1rm.ts, src/engine/schemes.ts, src/engine/queue.ts (one cycle only), src/engine/record.ts (best e1RM and reps-to-beat only), src/engine/templates.ts (one entry)
  - src/state/trial.ts
  - src/screens/Debug.svelte
  - tests/engine/rounding.test.ts and tests/engine/schemes.test.ts, covering R19 cases 2, 5, 6 and 8
- Change: src/screens/Today.svelte, src/screens/SetRow.svelte, src/screens/Summary.svelte, src/App.svelte, src/state/store.ts
- Delete: src/state/fake.ts

**Acceptance test (you, at the gym, over your next 8 sessions):**
1. Before session 1, check every row of the first session against your spreadsheet. They should all match.
2. Log every barbell work set in the app, and nowhere else.
3. Count your taps by hand for one full session. The budget is 15 or fewer, counting every touch, including keypad digits.
4. After 8 sessions, Debug should show 7 or more sessions with every barbell work set confirmed, with nothing tracked on paper or in the spreadsheet.

**Gate:** if step 4 fails, spend one session fixing whatever you say got in the way, then run one more week. If it fails again, stop building. The product's core bet is a record built from logging in the gym, and that bet doesn't hold for its first user. Keep v1.

**Deliberately broken:**
- only one template, with TMs edited in a file
- no increments, because the trial stays inside one cycle
- no setup, no Record screen, no block transitions, no set editing
- default plates only

### M3. Engine checked against the books (3 sessions, during M2's training weeks)

**De-risks:** A2. It also turns the ambiguities listed below (P2, P3, P5) into tested decisions.

**Buildable at the end:** the full v1 rules engine as pure functions, built on a branch and merged only after the M2 gate, so the trial's code doesn't change under you. It covers:
- R1: load steps from the smallest plate, and plate counts
- R2: rep-entry limits for the typo guard
- R3, R4: the full block, Skip, and a different session this week
- R5–R8: Jokers and both 7th Weeks
- R9: increments and the three holds
- R15
- R18: all four templates

The Debug screen gains **Block preview**: pick a Leader, an Anchor and four TMs, and it lists all 44 sessions with their loads.

**Files:**
- Create:
  - src/engine/setup.ts, src/engine/progression.ts
  - tests/engine/setup.test.ts, e1rm.test.ts, queue.test.ts, progression.test.ts, record.test.ts, templates.test.ts
  - tests/golden/README.md, plus the 56 golden CSVs: 4 templates × 3 wave weeks × 4 TMs, plus 2 7th Weeks × 4 TMs
- Change:
  - src/engine/rounding.ts, schemes.ts, queue.ts, record.ts, templates.ts, types.ts
  - tests/engine/rounding.test.ts, tests/engine/schemes.test.ts
  - src/screens/Debug.svelte

**Acceptance test:**
1. The test run is green. R19 cases 1–18 and 20 pass, and case 19 is marked v1.1 and skipped.
2. All 56 golden tables match row for row.
3. A sequence test passes for each of the 6 Leader→Anchor pairings: 2 Leaders × 3 Anchors.
4. In Block preview, check Forever BBB → PR Set + Jokers at Squat TM 310: spot-check 5 random rows against your spreadsheet and 3 against the books' printed examples.

**Deliberately broken:**
- Today still runs on the trial's file.
- There's no setup.
- Increments and holds work in the engine but nothing shows them.

### M4. Setup to Today (2 sessions)

**De-risks:** A4. It's also the first time anyone but you can start the app, and the first time real data goes through a migration.

**Buildable at the end:**
- First launch opens the catalog of the four reference templates, then the template detail, then **Your numbers**, then **Schedule & equipment**, then Today. Your numbers shows live e1RM → TM and the **Use 10 reps** offer; Schedule & equipment has the bar, the plates and the plate counts.
- Today is driven by the M3 engine from the stored block.
- Your numbers and Schedule & equipment reopen from Today's menu.
- Changing a TM recomputes every set not yet confirmed.
- Your trial history is migrated, not wiped.

**Files:**
- Create:
  - src/screens/Catalog.svelte, TemplateDetail.svelte, Numbers.svelte, Schedule.svelte
  - src/screens/Menu.svelte, with only Your numbers, Schedule & equipment and Debug for now
  - src/state/migrate.ts
  - tests/state/migrate.test.ts
  - tests/fixtures/trial.json, your M2 data pasted from **Copy data**
- Change: src/App.svelte, src/state/store.ts, src/screens/Today.svelte
- Delete: src/state/trial.ts

**Acceptance test:**
1. Someone who has never seen the app installs it on a fresh device (your iPad, or their phone). Stopwatch from first open to Today: 60 seconds or less.
2. Squat 315 × 5 shows "e1RM 367 → TM 310". Squat 225 × 12 offers **Use 10 reps**, and taking it gives TM 250.
3. On your phone after the deploy, Debug still shows your 8 trial sessions. You set up your real block, and Today shows Leader 1 · Week 1 with loads matching your sheet.
4. Change a TM mid-session: the unconfirmed sets change and the confirmed ones don't.

**Deliberately broken:**
- There's no Record screen.
- Increments apply but no notice shows them.
- The end of Leader 2 shows a placeholder instead of the Anchor choice. **M5 must ship before week 6 of your real block.**
- There's no set editing, no typo guard and no "different session".

### M5. Record, block boundaries and edge-case controls (3 sessions)

**De-risks:** A5. The record and PR badges become visible, and the block's whole life is shown to work before you hit it in real training.

**Buildable at the end:**
- the Record screen: best e1RM, current TM and rep PRs by weight
- PR badges in the summary, following P5 below
- editing or deleting any set from the summary, plus the typo guard (over 20 reps asks to confirm; over 50 is rejected)
- the new-cycle notice and the hold notices
- the Anchor and next-Leader cards
- Today's menu: Do a different session this week, Skip, End session, End after main work
- Debug fill helpers: **Fill rest of cycle as prescribed** and **Fill with one miss**, so block boundaries can be tested without six weeks of lifting

**Files:**
- Create: src/screens/Record.svelte, src/screens/BoundaryCard.svelte
- Change:
  - src/screens/Today.svelte, Menu.svelte, Summary.svelte, SetRow.svelte, Debug.svelte
  - src/state/store.ts
  - src/engine/record.ts, plus tests/engine/record.test.ts for the badge rule

**Acceptance test.** Steps 1–5 run on a test install (the iPad), never on your real data.
1. Fill Leader 1. The Leader 2 notice lists each increment.
2. Fill Leader 1 with one squat miss. The notice says "Squat held at …".
3. Fill to the end of Leader 2. The Anchor card shows PR Set + Jokers preselected after Forever BBB.
4. Fill through the TM Test with a failed squat. Squat holds.
5. Edit a set's reps in the summary. The Record screen and the next reps-to-beat both change.
6. On your phone, the Record screen shows your trial and block sets.

**Deliberately broken:** no backup feature (Q7), and everything marked v1.1 in SPEC.md.

### M6. One real user who isn't you (1 session)

**De-risks:** the rest of A3 (a reboot, and restoring onto another device), plus "someone other than the author can use it".

**Buildable at the end:**
- Debug gets **Paste data**, a restore that replaces everything after a confirm, alongside Copy data.
- Debug shows the app version and whether storage is persistent.
- **Reset** removes only the terminus2 key.
- README has three install lines for a tester.

**Files:** change src/screens/Debug.svelte, src/state/store.ts, README.md, index.html and CLAUDE.md.

**Acceptance test:**
1. A second lifter, given only the link and the README lines, installs the app, sets up in 60 seconds or less (this counts toward success criterion 2) and logs one real session.
2. Your iPhone restarts with every set intact.
3. Copy data from your phone, then Paste data on the iPad. Debug's counts are identical.

**Deliberately broken:** no backup feature for users. Copy and paste are a developer escape hatch; see P13. Success criterion 2 still needs two more testers, and all of v1.1 remains unbuilt.

---

## Data & state decisions

1. **One document, one key.**
   - All state is one JSON document in localStorage under a terminus2 key, carrying a schema version number.
   - The key is namespaced because v1 also lives on your github.io origin, and every repo there shares one origin's storage.
   - Nothing in v2 ever reads, writes or clears v1's keys.
2. **Write the whole document on every confirm, edit, skip or setup change.** It's a few kilobytes, so there's no debounce, no queue and no partial writes. It's read once at launch.
3. **Store facts only:**
   - settings, including plates and counts
   - each lift's current TM
   - the TM-change log, including holds with their reason and date
   - blocks: Leader, Anchor and TM %
   - each block's session skeleton, written when the block is created: lift, cycle kind, wave week and status
   - logged sets
4. **Never store loads for sessions not yet done.**
   - Today computes them from the current TM every time it draws, so TM edits and holds flow through without any recompute code.
   - Logged sets store the load that was actually lifted, so history never shifts when a rule changes.
5. **Derive everything else on read:** rep PRs, best e1RM and reps-to-beat. With a few thousand sets, recomputing on every draw is instant.
6. **Hold and increment decisions are computed once, at the cycle start, and written to the TM-change log.** They're events with dates. Recomputing them later would rewrite history.
7. **Percentages are whole numbers** (95, not 0.95). A load is computed as TM × percent ÷ 100, then rounded, so 95% of 150 is exactly 142.5 and "halves round up" is deterministic.
8. **The logged-set shape is frozen in M1.** It matches SPEC.md's Set entity: kind, percent, load, prescribed reps, performed reps (empty means not done) and confirm time. M2's trial log then survives into M4 with at most one migration.
9. **IDs come from the browser's built-in random ID generator, and times are device-local ISO strings.** There's no time-zone logic; dates only label completed sessions and notices.
10. **Request persistent storage on every launch and show the result in Debug.** WebKit grants it by heuristics, one of which is running as a Home Screen app.
11. **Defaults:** a 45 lb bar, with plates of 45, 35, 25, 10, 5 and 2.5 lb and no limit on counts.
12. **No per-lift TM % override in v1** (see P6). Every lift uses the block's TM %.
13. **Copy data (M2) and Paste data (M6) on the Debug screen are a developer tool**, not SPEC's v1.1 backup feature. See P13.

---

## Testing approach

- **The engine gets the tests.**
  - Every file in engine/ has a matching test file.
  - R19's 20 worked cases are named tests: case 19 is marked v1.1 and skipped until then.
  - Holds, increments and queue order get event-sequence tests: "given these logged sessions, the next cycle starts with these TMs and these reasons".
  - A rule change in SPEC.md means a failing test first, then the fix. This is in CLAUDE.md.
- **Golden tables are the accuracy check.**
  - 56 CSVs exported from your Google Sheet: 4 templates × 3 wave weeks × TMs 100/225/300/405, plus both 7th Weeks at the 4 TMs.
  - Before trusting a failure, make sure the sheet rounds the way R1 does (see Risks).
  - tests/golden/README.md records the sheet, the tab and the export date.
- **The UI gets no automated tests:** no component tests, no end-to-end browser suite, no snapshots, no property-based tests. The things most likely to fail (how tapping feels, iOS storage, install) only show up on a real iPhone, so each milestone's human acceptance test is the UI test.
- **One migration test.** Your real trial export (tests/fixtures/trial.json) must load through migrate.ts without loss. That's the only data you can't recreate.
- **The deploy Action runs the tests first**, and a red test blocks the deploy. That's all the CI there is.
- **Test installs are separate from real data.** Fill helpers and resets run on the iPad or in a Safari private tab, never on your phone's Home Screen copy.

---

## Risks

| # | Risk | Mitigation | Where |
| --- | --- | --- | --- |
| 1 | You stop logging mid-session; the spec's riskiest assumption is wrong. | The M2 gate, with a stated kill rule, before any fun UI. | M2 |
| 2 | iOS clears the app's storage, and v1 has no backup (Q7). | Home Screen apps aren't under Safari's 7-day storage cap, but storage can still be evicted under pressure. Request persistent storage, keep Copy data from M2 onward, and answer Q7 before giving the app to anyone else. | M1, M2, M6 |
| 3 | Your spreadsheet rounds differently from R1 (the 2nd Ed. sheet rounds up), so every half-way load "fails". | Make the sheet use R1's rule before exporting, or record the known differences in tests/golden/README.md. Don't loosen the tests. | M3 |
| 4 | Neither v1 Leader has PR sets, so the reps-to-beat hook doesn't appear until week 8 of each block (P4). | Run the M2 trial on a template with PR sets if you can, and decide P4 before M5. | M2, M5 |
| 5 | The edge-case work in SPEC.md has added about six controls to v1 after the cut to three capabilities. | Build them last (M5), and cut them first (Cut list). | M5 |
| 6 | Claude Code puts arithmetic in Svelte files, and the engine tests stop covering what the screen shows. | The CLAUDE.md rule that nothing in engine/ imports UI, plus reviewing diffs for percentages or rounding in .svelte files. | All |
| 7 | v2 and v1 share a github.io origin, and a "reset" wipes v1. | One namespaced key; never clear all storage; M1's acceptance step 5. | M1, M6 |
| 8 | There's no signal at the gym, and the app has been killed between sets, so it won't load. | If it happens during the trial, add vite-plugin-pwa with defaults (one session). | M2 |
| 9 | Training gaps stretch the 8-session trial past 2 weeks. | The gate counts sessions, not days. | M2 |
| 10 | Template names and short book quotes on a public URL (the brief's trademark risk). | Acceptable for one tester. Revisit before sharing the link more widely. | M6 |

---

## Cut list if you run out of steam

Cut from the top. Each line saves roughly a quarter to half a session.

1. **Plate counts** (R1 edge case): assume unlimited plates and keep only the load-step rule.
2. **The typo guard** (the over-20 and over-50 checks): editing and deleting sets covers typos.
3. **"Do a different session this week"**: lift in queue order.
4. **Schedule & equipment screen**: hard-code a 45 lb bar and standard plates, and drop the days-per-week question, which does nothing in v1 (P7).
5. **Two of the four templates**: ship only the Leader/Anchor pair you run (Q2 option c).
6. **The Record screen**: keep the summary's PR badges and reps-to-beat; the list can wait.
7. **The block-boundary cards**: auto-pick the recommended Anchor, and repeat the same Leader.

**Never cut:** one-tap logging, saving on every tap, correct loads, reps-to-beat, and Copy data.

---

## Where you'll be tempted to over-engineer

1. **A template language.** The catalog will invite a generic scheme interpreter that can express every template in Forever, with validation for each.
   - **Do this instead:** four plain data entries in templates.ts with only the fields R18 lists, plus one small named function for each scheme in schemes.ts.
   - When Q2 adds a fifth template, add its fields then.
2. **A storage architecture.** The temptation: IndexedDB, a repository layer, event sourcing, sync-ready IDs, a migration framework "for later".
   - **Do this instead:** one JSON document, one version number, and one hand-written function per migration, written the day it's needed.
   - Sync is a v1.x question (Q4). Nothing about it belongs in v1.
3. **A calendar.** A shifting schedule and "4 or 3 days a week" invite dates, recurrence rules or a state-machine library.
   - **Do this instead:** a list. The next session is the first one not done, and the only dates are completion times.
   - The queue model in R4 exists so this code can stay small.

---

## Spec problems: ambiguous or unimplementable as written

| # | Where in SPEC.md | Problem | What this plan assumes | Needs your call? |
| --- | --- | --- | --- | --- |
| P1 | R4, block order | "The first block after setup skips the TM Test that would normally come first." No TM Test comes first in the stated order, so the sentence has no effect. | Ignore it. Every block ends with a TM Test, and none starts with one. | No |
| P2 | R9 edge cases | The hold window "since its last increment" never resets for a held lift. One squat miss in Leader 1 would hold squat at Leader 2, at the Anchor, and in every block after that, forever. | The window is the cycle that just ended, plus any 7th Week between it and the new cycle. | Confirm |
| P3 | R8 vs R9 | At the end of a block, a TM Test pass says "increment", but a miss during the Anchor says "hold". | The TM Test result wins, because it's the newer and more direct test. | Confirm |
| P4 | MVP 3, R15, R18 | Both v1 Leaders are 5's PRO, so there are **no PR sets for the first 6–7 weeks of every block**. MVP 3's done-when ("the next PR set shows reps-to-beat") can't be observed until the Anchor. Separately, R15's "first PR set ever: show only the prescribed reps" conflicts with a best e1RM that already exists from Leader sets. | Show reps-to-beat whenever any best e1RM exists. Run the M2 trial on a template with PR sets if your training allows. | **Yes**: which template is the trial, and is a hook-free Leader phase acceptable? |
| P5 | R15 rep PRs | A first-ever set at a new load is technically a rep PR. With TMs rising every cycle, almost every session earns badges, so the badges mean nothing. | Badge only when beating an existing record at that exact load, or setting a new best e1RM. | Confirm |
| P6 | R3, R8 edge case, data model | A per-lift TM % override (75–90%) is in the rules, but no v1 screen can set it: Program and Settings are v1.1, and Your numbers has no field for it. | No override in v1. R8's override edge case can't occur until v1.1. | No |
| P7 | R4, First 60 seconds | Days per week changes nothing in v1. The queue order is the same at 4 or 3 days, and the conditioning counter that used it is text-only. Also, "this week" in "Do a different session this week" means the wave week, which at 3 days a week spans two calendar weeks. | Keep the question in setup, since the spec lists it, but treat it as a stored preference only. Label the menu item "Do a different session from this wave week". | **Yes**: drop the question from v1 setup to save about 5 seconds? |
| P8 | MVP 2, success criterion 1 | A "hand-built reference sheet" for full blocks would be about 1,000 sessions: 6 pairings × 4 TMs × 44 sessions, with TMs changing mid-block. Nobody will build that by hand. | 56 per-week golden tables from your spreadsheet, plus sequence tests for block order, plus 3 rows per template checked by hand against the books. | **Yes**: accept this as the meaning of the criterion |
| P9 | R3 edge case | "Changing a TM recomputes every session not yet done" doesn't say what happens to a session that's half logged. | Unconfirmed sets in it recompute; confirmed sets keep their logged load. | No |
| P10 | R8 Deload | "80% × 3 (open to 5)": it's unclear whether this is an open set with number entry and reps-to-beat. | It takes number entry, shows no reps-to-beat, and counts for the record. | No |
| P11 | MVP 3 done-when | "15 taps or fewer" doesn't define a tap. | Every touch counts, including keypad digits and Done. The walkthrough comes to 13. | No |
| P12 | Screens, Session summary | "Delete a set": a prescribed set can't disappear from a session. | Delete returns the set to "not done". | No |
| P13 | Q7, data decision 13 | The spec has no backup until v1.1, but this plan adds Copy data and Paste data to Debug. That's close to Q7 option (c) under another name. | Treat it as a developer tool for you and testers, not a feature, and don't mention it on any user-facing screen. | **Yes**: is this enough to settle Q7 for the test period? |

---

The first thing to build is **the M1 skeleton installed on your iPhone: a fake session you can tap through, force-quit and reopen**, because every later milestone runs on that tap, save, reopen loop on a real phone. That includes the M2 logging trial, which decides whether the product is worth building. It's also the one part of the plan that no amount of spec-writing can prove works.
