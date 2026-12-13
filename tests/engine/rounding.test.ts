import { describe, expect, test } from "vitest";

import { loadText, platesPerSide, prescribedLoad } from "../../src/engine/rounding";

describe("R1 prescribed loads", () => {
  test("R19 case 5: 95% of 150 is 142.5, and halves round up to 145", () => {
    expect(prescribedLoad(150, 95)).toBe(145);
  });
  test("R1 example: 217 rounds to 215", () => {
    expect(prescribedLoad(310, 70)).toBe(215);
  });
  test("a load below the bar becomes the bar", () => {
    expect(prescribedLoad(75, 40)).toBe(45);
    expect(prescribedLoad(100, 40)).toBe(45);
  });
});

describe("R1 plates per side", () => {
  test("R19 case 8: 270 is 45, 45, 10, 10, 2.5", () => {
    expect(platesPerSide(270)).toEqual([45, 45, 10, 10, 2.5]);
  });
  test("SPEC.md walkthrough loads", () => {
    expect(platesPerSide(130)).toEqual([35, 5, 2.5]);
    expect(platesPerSide(190)).toEqual([45, 25, 2.5]);
    expect(platesPerSide(290)).toEqual([45, 45, 25, 5, 2.5]);
    expect(platesPerSide(305)).toEqual([45, 45, 35, 5]);
  });
  test("every load from the bar to 600 adds back up exactly", () => {
    for (let load = 45; load <= 600; load += 5) {
      expect(45 + 2 * platesPerSide(load).reduce((sum, plate) => sum + plate, 0)).toBe(load);
    }
  });
  test("the empty bar has no plates and reads Bar", () => {
    expect(platesPerSide(45)).toEqual([]);
    expect(loadText(45)).toBe("Bar");
    expect(loadText(50)).toBe("50 lb");
  });
});
