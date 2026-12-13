// Domain types from SPEC.md section 6. Types only; each milestone adds the ones it uses.

export type LiftName = "Squat" | "Bench Press" | "Deadlift" | "Press";

export type SetKind =
  | "warm-up"
  | "main"
  | "PR"
  | "Joker"
  | "supplemental"
  | "7th-Week"
  | "TM-test";

/** What the program asks for. Not stored until the set is logged. */
export type PrescribedSet = {
  kind: SetKind;
  /** Counted within the kind, from 1, so optional Jokers (R6) never shift it. */
  setNumber: number;
  /** Whole percent of the training max: 95, not 0.95. */
  percent: number;
  loadLb: number;
  prescribedReps: number;
  openEnded: boolean;
};

/**
 * One set in the log. FROZEN in M1 (PLAN.md, data decision 8): the M2 trial log
 * has to survive into M4, so changing this shape needs a migration.
 */
export type LoggedSet = {
  sessionId: string;
  lift: LiftName;
  kind: SetKind;
  setNumber: number;
  percent: number;
  loadLb: number;
  prescribedReps: number;
  openEnded: boolean;
  /** null = not done, which is never a miss (R5). 0 = a failed first rep (R2). */
  performedReps: number | null;
  /** Device-local ISO string; null = not done. */
  confirmedAt: string | null;
};

export type WaveWeek = 1 | 2 | 3;

/** Only the R18 fields something reads today. Targets are display text (R11-R13). */
export type Template = {
  name: string;
  weekOrder: "3/5/1";
  main: "5's PRO";
  supplemental: "BBB FSL";
  assistance: string;
  jumps: string;
  conditioning: string;
};

export type Session = {
  id: string;
  lift: LiftName;
  waveWeek: WaveWeek;
  status: "planned" | "in progress" | "done" | "skipped";
  /** Device-local ISO string; null until the session is finished. */
  completedAt: string | null;
};
