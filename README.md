# Terminus v2

A 5/3/1 training app. `SPEC.md` says what it does; `PLAN.md` says what gets
built when. Right now it is milestone M2: a gym trial of one template, BBB FSL,
with the training maxes set in `src/state/trial.ts`.

## Run it

```bash
npm install
npm run dev     # local server
npm test        # Vitest
npm run check   # types
npm run build   # production build in dist/
```

## Deploy

Pushing to `main` runs the tests, builds, and publishes to
https://cboyer2.github.io/terminus-v2/. A failed test blocks the deploy.

## Install on an iPhone

1. Open https://cboyer2.github.io/terminus-v2/ in Safari.
2. Tap Share, then **Add to Home Screen**.
3. Open **Terminus v2** from the Home Screen, not from Safari.
