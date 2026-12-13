// The one store, and the only file that touches storage.
//
// v1 shares this github.io origin, so this reads and writes the terminus2 key
// and nothing else. Never call localStorage.clear().
import { writable, get, type Readable } from "svelte/store";

import type { LoggedSet, PrescribedSet, Session } from "../engine/types";
import { FAKE_SESSIONS } from "./fake";

const KEY = "terminus2";
const VERSION = 1;

type AppState = {
  version: typeof VERSION;
  /** In queue order. */
  sessions: Session[];
  sets: LoggedSet[];
};

/** null means something is stored but can't be read. It is never overwritten. */
function load(): AppState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return { version: VERSION, sessions: FAKE_SESSIONS, sets: [] };
    const doc = JSON.parse(raw);
    const readable =
      doc?.version === VERSION && Array.isArray(doc.sessions) && Array.isArray(doc.sets);
    return readable ? doc : null;
  } catch {
    return null;
  }
}

const state = writable<AppState | null>(load());
export const appState: Readable<AppState | null> = state;

/** Writes the whole document first; the screen only changes if that worked. */
function save(next: AppState): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  state.set(next);
  return true;
}

function localIsoNow(): string {
  const now = new Date();
  const two = (n: number) => String(n).padStart(2, "0");
  const date = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
  return `${date}T${two(now.getHours())}:${two(now.getMinutes())}:${two(now.getSeconds())}`;
}

export function findSet(
  sets: LoggedSet[],
  sessionId: string,
  prescribed: PrescribedSet,
): LoggedSet | undefined {
  return sets.find(
    (s) =>
      s.sessionId === sessionId &&
      s.kind === prescribed.kind &&
      s.setNumber === prescribed.setNumber,
  );
}

/** Returns false if the write failed; the set then stays unconfirmed. */
export function confirmSet(session: Session, prescribed: PrescribedSet, reps: number): boolean {
  const current = get(state);
  if (!current) return false;
  if (findSet(current.sets, session.id, prescribed)) return true;
  return save({
    ...current,
    sessions: current.sessions.map((s) =>
      s.id === session.id ? { ...s, status: "in progress" } : s,
    ),
    sets: [
      ...current.sets,
      {
        sessionId: session.id,
        lift: session.lift,
        ...prescribed,
        performedReps: reps,
        confirmedAt: localIsoNow(),
      },
    ],
  });
}

/** Marks the session done and saves its unconfirmed sets as not done (R5). */
export function finishSession(session: Session, prescription: PrescribedSet[]): boolean {
  const current = get(state);
  if (!current) return false;
  const notDone = prescription
    .filter((p) => !findSet(current.sets, session.id, p))
    .map((p): LoggedSet => ({
      sessionId: session.id,
      lift: session.lift,
      ...p,
      performedReps: null,
      confirmedAt: null,
    }));
  return save({
    ...current,
    sessions: current.sessions.map((s) =>
      s.id === session.id ? { ...s, status: "done", completedAt: localIsoNow() } : s,
    ),
    sets: [...current.sets, ...notDone],
  });
}

/** Asked on every launch; the browser decides. M2's Debug screen shows the result. */
export function requestPersistentStorage(): void {
  navigator.storage?.persist?.().catch(() => {});
}
