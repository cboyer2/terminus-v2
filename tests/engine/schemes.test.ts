import { describe, expect, test } from "vitest";

import { barbellWarmup, workSets } from "../../src/engine/schemes";
import { BBB_FSL } from "../../src/engine/templates";
import type { PrescribedSet } from "../../src/engine/types";

const short = (sets: PrescribedSet[]) => sets.map((s) => `${s.loadLb}x${s.prescribedReps}`);
const main = (tm: number, week: 1 | 2 | 3) =>
  short(workSets(BBB_FSL, tm, week).filter((s) => s.kind === "main"));
const supplemental = (tm: number, week: 1 | 2 | 3) =>
  short(workSets(BBB_FSL, tm, week).filter((s) => s.kind === "supplemental"));
const five = (set: string) => [set, set, set, set, set];

test("R19 case 2: warm-up and 5's PRO main sets at Squat TM 310, week 1 of 3/5/1", () => {
  // Its BBB sets belong to Forever BBB, which arrives in M3.
  expect(short(barbellWarmup(310))).toEqual(["125x5", "155x5", "185x3"]);
  expect(main(310, 1)).toEqual(["215x5", "250x5", "280x5"]);
});

test("R19 case 21: BBB FSL week 1 at Squat TM 245", () => {
  expect(short(barbellWarmup(245))).toEqual(["100x5", "125x5", "145x3"]);
  expect(main(245, 1)).toEqual(["170x5", "195x5", "220x5"]);
  expect(supplemental(245, 1)).toEqual(five("170x10"));
});

test("R19 case 9: warm-up rows that round to the same load merge into one", () => {
  expect(short(barbellWarmup(75))).toEqual(["45x5"]);
});

// Worked by hand in the M2 plan, not copied from the code's output.
describe("the trial's loads", () => {
  test.each([
    ["Bench Press", 165, ["65x5", "85x5", "100x3"]],
    ["Deadlift", 300, ["120x5", "150x5", "180x3"]],
    ["Press", 100, ["45x5", "50x5", "60x3"]],
  ])("%s warm-up", (_lift, tm, expected) => {
    expect(short(barbellWarmup(tm))).toEqual(expected);
  });

  test.each([
    ["Bench Press", 165, 1, ["115x5", "130x5", "150x5"], "115x10"],
    ["Deadlift", 300, 1, ["210x5", "240x5", "270x5"], "210x10"],
    ["Press", 100, 1, ["70x5", "80x5", "90x5"], "70x10"],
    ["Squat", 245, 2, ["160x5", "185x5", "210x5"], "160x10"],
    ["Bench Press", 165, 2, ["105x5", "125x5", "140x5"], "105x10"],
    ["Deadlift", 300, 2, ["195x5", "225x5", "255x5"], "195x10"],
    ["Press", 100, 2, ["65x5", "75x5", "85x5"], "65x10"],
    ["Deadlift", 300, 3, ["225x5", "255x5", "285x5"], "225x10"],
  ] as const)("%s at TM %i, week %i", (_lift, tm, week, mainSets, bbb) => {
    expect(main(tm, week)).toEqual(mainSets);
    expect(supplemental(tm, week)).toEqual(five(bbb));
  });
});

test("sets are numbered within their kind, with whole percents and no open sets", () => {
  const sets = workSets(BBB_FSL, 245, 1);
  expect(sets.map((s) => s.kind + s.setNumber).join(" ")).toBe(
    "main1 main2 main3 supplemental1 supplemental2 supplemental3 supplemental4 supplemental5",
  );
  expect(sets.map((s) => s.percent)).toEqual([70, 80, 90, 70, 70, 70, 70, 70]);
  expect(sets.some((s) => s.openEnded)).toBe(false);
});
