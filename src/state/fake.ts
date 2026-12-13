// M1 only: four fake sessions. Every number is made up. Deleted in M2.
import type { LiftName, PrescribedSet, Session } from "../engine/types";

export const FAKE_SESSIONS: Session[] = [
  { id: "fake-1", lift: "Squat", waveWeek: 1, status: "planned", completedAt: null },
  { id: "fake-2", lift: "Bench Press", waveWeek: 1, status: "planned", completedAt: null },
  { id: "fake-3", lift: "Deadlift", waveWeek: 1, status: "planned", completedAt: null },
  { id: "fake-4", lift: "Press", waveWeek: 1, status: "planned", completedAt: null },
];

// Three main loads, one PR load, one supplemental load.
const LOADS: Record<LiftName, [number, number, number, number, number]> = {
  Squat: [185, 225, 255, 290, 225],
  "Bench Press": [115, 135, 155, 175, 135],
  Deadlift: [225, 275, 315, 350, 275],
  Press: [75, 85, 95, 110, 85],
};

export function fakePrescription(lift: LiftName): PrescribedSet[] {
  const [first, second, third, pr, supplemental] = LOADS[lift];
  return [
    { kind: "main", setNumber: 1, percent: 60, loadLb: first, prescribedReps: 5, openEnded: false },
    { kind: "main", setNumber: 2, percent: 70, loadLb: second, prescribedReps: 3, openEnded: false },
    { kind: "main", setNumber: 3, percent: 80, loadLb: third, prescribedReps: 3, openEnded: false },
    { kind: "PR", setNumber: 1, percent: 90, loadLb: pr, prescribedReps: 3, openEnded: true },
    ...[1, 2, 3, 4, 5].map((setNumber): PrescribedSet => ({
      kind: "supplemental",
      setNumber,
      percent: 70,
      loadLb: supplemental,
      prescribedReps: 5,
      openEnded: false,
    })),
  ];
}
