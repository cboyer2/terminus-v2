// M2 only: what the gym trial runs. Replaced by setup in M4.
import { BBB_FSL } from "../engine/templates";
import type { LiftName } from "../engine/types";

export const TRIAL_TEMPLATE = BBB_FSL;

// The trial starts at week 1 and stays inside one cycle, so these never change.
export const TRIAL_TRAINING_MAXES: Record<LiftName, number> = {
  Squat: 245,
  "Bench Press": 165,
  Deadlift: 300,
  Press: 100,
};
