import { expect, test } from "vitest";

import { nextSession, oneCycle, skipSession } from "../../src/engine/queue";
import type { Session } from "../../src/engine/types";

const cycle = (): Session[] => oneCycle(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]);

test("R4: a cycle is 12 sessions, one per lift in each wave week", () => {
  expect(cycle().map((s) => `${s.waveWeek} ${s.lift}`)).toEqual(
    [1, 2, 3].flatMap((week) =>
      ["Squat", "Bench Press", "Deadlift", "Press"].map((lift) => `${week} ${lift}`),
    ),
  );
});

test("R4: the next session is the first one not yet done, including one in progress", () => {
  const sessions = cycle();
  expect(nextSession(sessions)?.id).toBe("1");
  sessions[0].status = "in progress";
  expect(nextSession(sessions)?.id).toBe("1");
  sessions[0].status = "done";
  expect(nextSession(sessions)?.id).toBe("2");
});

test("R4: Skip moves on and is not made up", () => {
  const skipped = skipSession(cycle(), "1");
  expect(skipped[0].status).toBe("skipped");
  expect(nextSession(skipped)?.id).toBe("2");
});

test("a session with logged sets can't be skipped", () => {
  const sessions = cycle();
  sessions[0].status = "in progress";
  expect(skipSession(sessions, "1")).toEqual(sessions);
});

test("nothing is next after the last session", () => {
  expect(nextSession(cycle().map((s) => ({ ...s, status: "done" })))).toBeUndefined();
});
