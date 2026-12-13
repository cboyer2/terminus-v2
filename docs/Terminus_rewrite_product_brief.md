# Terminus rewrite: product brief

Dec 13, 2026

Terminus v2 is a ground-up rewrite: a Today-first web app that turns a chosen 5/3/1 template into exact weights for today's whole session and keeps a record of every top set.

## Who it's for

v1 is for lifters already running a percentage-based program, 5/3/1 or something like it, who know which template they want and just want it set up fast. The owner is the first user.

Later: lifters who have never heard of Wendler and need the app to help them pick a template.

## The job

The app turns a chosen template into exact, plate-ready numbers for every part of today's session, then keeps a record of what you lifted. A notes app can store the template tables. It cannot:

- work out today's weights from your training max
- know you are in week 2 of your second Leader, and what comes next
- apply the book's fixed rules: +5 lb on press and bench, +10 lb on squat and deadlift, and the 7th Week test
- turn months of logged top sets into rep PRs and an estimated-max trend per lift

The record is for looking, not deciding. The app applies Wendler's rules as written and never adjusts your program on its own.

## First 60 seconds

A new user should be looking at today's weights within a minute of first opening the app.

1. Pick a template from the catalog.
2. Enter four numbers, one per main lift: a 1RM or a recent rep max such as 225 × 8. The app estimates the max and sets the training max at that template's percentage.
3. Pick training days.
4. Land on Today: warm-up, jumps/throws, main sets with plate math, supplemental sets, assistance targets, conditioning.

Units and bar weight start at sensible defaults and can be changed later.

## Out of scope for v1

In scope: everything in a training session, from warm-up and jumps through main, supplemental and assistance work to conditioning. Deliberately not built in v1:

- A quiz or picker that chooses a template for the user
- Importing past training from other apps or spreadsheets
- Adaptive coaching: no automatic training-max changes beyond the book's fixed rules
- Nutrition and sleep logging
- A custom template builder; the catalog is curated data
- Social features, sharing and leaderboards

## Product shapes

Recommendation: build the Gym clipboard, ship an export file from day one, and add the block timeline as a second tab once the session flow is solid.

| Shape | Home screen | Where data lives | Strengths | Costs |
| --- | --- | --- | --- | --- |
| **1. Gym clipboard** (recommended) | Today's session; log a normal set in one tap, type reps on PR sets | On the device, with an export/import file | Builds on the current Svelte web app; no backend; fastest path to Today; static hosting, so more users cost nothing | No iPhone↔iPad sync; losing the phone without an export loses the record |
| **2. Block planner** | The current block: Leaders, 7th Weeks and Anchors on a timeline; Today is one tap down; record shows planned vs actual | On the device | Makes Forever's 2-Leader/1-Anchor structure visible; suits lifters who think in cycles | Longer setup that works against the 60-second goal; many more screens to build |
| **3. Synced training log** | Same as shape 1 | Supabase, with sign-in and sync | Record survives a new phone; iPhone and iPad stay in step; ready for other users | Logins, server upkeep, privacy duties, slower to ship; reintroduces the backend dropped from Terminus in Oct 2026 |

The Gym clipboard is the only shape that serves all three findings at once: a deep catalog with fast setup, a record rather than a coach, and today's weights within a minute. Revisit sync when the iPhone/iPad gap starts to hurt or a second person uses the app.

## Risks and open questions

**Risks**

- **A crowded Today screen.** Covering the whole session can bury the main sets. Each section should collapse once it's done.
- **Catalog data entry.** Every template carries set/rep schemes, supplemental work, assistance totals and conditioning limits. Start with the 5–6 templates the owner would run in the next year and add the rest as data.
- **Losing the record.** Data that lives on one device is only as safe as its last export.
- **Public release.** The shipping name still needs trademark clearance, and Wendler's text should not be copied into the app.

**Open questions**

- [ ] Confirm that nutrition and sleep stay out of v1 ("cover everything" was read as everything in the session)
- [ ] Which 5–6 templates ship first?
- [ ] What triggers the move to sync: the iPhone/iPad gap, a second user, or a native rewrite?
