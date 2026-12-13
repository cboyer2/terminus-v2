// R4: sessions are a queue. One cycle only until M3.
import type { LiftName, Session, WaveWeek } from "./types";

const LIFT_ORDER: LiftName[] = ["Squat", "Bench Press", "Deadlift", "Press"];
const WAVE_WEEKS: WaveWeek[] = [1, 2, 3];

/** Takes its 12 ids from outside, so the engine stays pure. */
export function oneCycle(ids: string[]): Session[] {
  return WAVE_WEEKS.flatMap((waveWeek) => LIFT_ORDER.map((lift) => ({ waveWeek, lift }))).map(
    (slot, i) => ({ id: ids[i], ...slot, status: "planned", completedAt: null }),
  );
}

export function nextSession(sessions: Session[]): Session | undefined {
  return sessions.find((s) => s.status === "planned" || s.status === "in progress");
}

/** Only a session with nothing logged can be skipped; after that, Finish covers it. */
export function skipSession(sessions: Session[], id: string): Session[] {
  return sessions.map((s) =>
    s.id === id && s.status === "planned" ? { ...s, status: "skipped" } : s,
  );
}
