# Project

Fitness app: Terminus v2, a 5/3/1 training app. SPEC.md is the source of truth for behavior; PLAN.md for order.
Stack: Svelte, Vite and TypeScript, with data in localStorage and hosting on GitHub Pages (see PLAN.md, Stack & dependencies).

## Planning rules
- Read SPEC.md and PLAN.md before proposing any change.
- Enter plan mode for anything touching more than one file.
- Every plan: the change, the files, the acceptance test, and what it does
  NOT cover. If a plan has no "does not cover" line, it's incomplete.
- Never invent product behavior. If SPEC.md is silent, stop and ask.
  SPEC.md's Open questions (Q1–Q11) and the PLAN.md spec problems marked
  "Needs your call" are undecided: don't implement any option for them
  until the answer is written into SPEC.md.
- Prefer the boring implementation. No abstractions until a third use exists.
- Do not touch SPEC.md's decisions log unilaterally — propose, don't edit.

## Conventions
- Units: lb, miles, minutes. Store pounds internally, as SPEC.md's data
  model does; kilograms are SPEC.md Q3 and still undecided.
- Percentages are whole numbers (95, not 0.95). A load is TM × percent ÷ 100,
  then rounded once, by R1.
- No feature work while a milestone in PLAN.md is unverified. The one
  exception is work PLAN.md schedules in parallel: M3's engine work, on its
  own branch, during M2's trial.

## Code rules (from PLAN.md, M1)
- SPEC.md's rule numbers (R1–R19) are the shared vocabulary. Name them in
  plans, tests and commit messages.
- Nothing in src/engine/ imports Svelte or storage, or reads the clock.
  Arithmetic on loads, percentages or reps lives in src/engine/, never in a
  .svelte file.
- A rule change gets a failing test first, then the fix.
- All state is one JSON document under the terminus2 key. Never clear all of
  localStorage: Terminus v1 shares the same github.io origin.
- No new dependency without asking.
- Run the tests before saying a change is done.
- Ask before running commands that change state: installs, git push (it
  deploys), deleting files.
