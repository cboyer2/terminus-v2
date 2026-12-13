// R5, R7 and R11: what one session prescribes.
import { prescribedLoad } from "./rounding";
import type { PrescribedSet, SetKind, Template, WaveWeek } from "./types";

// R5, already in 3/5/1 order: weeks 1 and 2 are swapped from the 5/3/1 table.
const MAIN_PERCENTS: Record<Template["weekOrder"], Record<WaveWeek, number[]>> = {
  "3/5/1": { 1: [70, 80, 90], 2: [65, 75, 85], 3: [75, 85, 95] },
};

function prescribe(
  kind: SetKind,
  setNumber: number,
  trainingMaxLb: number,
  percent: number,
  prescribedReps: number,
): PrescribedSet {
  return {
    kind,
    setNumber,
    percent,
    loadLb: prescribedLoad(trainingMaxLb, percent),
    prescribedReps,
    openEnded: false,
  };
}

/** R11. Rows that round to the same load merge, keeping the most reps. Never logged. */
export function barbellWarmup(trainingMaxLb: number): PrescribedSet[] {
  const rows: PrescribedSet[] = [];
  for (const [percent, reps] of [
    [40, 5],
    [50, 5],
    [60, 3],
  ]) {
    const row = prescribe("warm-up", rows.length + 1, trainingMaxLb, percent, reps);
    const same = rows.find((r) => r.loadLb === row.loadLb);
    if (same) same.prescribedReps = Math.max(same.prescribedReps, reps);
    else rows.push(row);
  }
  return rows;
}

/** R5: 5 reps on every main set, no open-ended set. */
function fivesPro(trainingMaxLb: number, percents: number[]): PrescribedSet[] {
  return percents.map((percent, i) => prescribe("main", i + 1, trainingMaxLb, percent, 5));
}

/** R7: 5 x 10 at the week's first-set percentage. */
function bbbFsl(trainingMaxLb: number, percents: number[]): PrescribedSet[] {
  return [1, 2, 3, 4, 5].map((n) => prescribe("supplemental", n, trainingMaxLb, percents[0], 10));
}

/** The barbell work sets: the ones that get logged. */
export function workSets(
  template: Template,
  trainingMaxLb: number,
  waveWeek: WaveWeek,
): PrescribedSet[] {
  const percents = MAIN_PERCENTS[template.weekOrder][waveWeek];
  return [...fivesPro(trainingMaxLb, percents), ...bbbFsl(trainingMaxLb, percents)];
}
