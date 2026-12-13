// R1: prescribed loads and plate math. Default bar and plates only until M3.

const BAR_LB = 45;
const PLATES_LB = [45, 35, 25, 10, 5, 2.5];
const LOAD_STEP_LB = 2 * 2.5;

/** TM x percent / 100, rounded once to the nearest buildable load. Halves round up. */
export function prescribedLoad(trainingMaxLb: number, percent: number): number {
  const exact = (trainingMaxLb * percent) / 100;
  const steps = Math.round((exact - BAR_LB) / LOAD_STEP_LB);
  return Math.max(BAR_LB, BAR_LB + steps * LOAD_STEP_LB);
}

/** Largest first. */
export function platesPerSide(loadLb: number): number[] {
  let remaining = (loadLb - BAR_LB) / 2;
  const plates: number[] = [];
  for (const plate of PLATES_LB) {
    while (remaining >= plate) {
      plates.push(plate);
      remaining -= plate;
    }
  }
  return plates;
}

export function loadText(loadLb: number): string {
  return loadLb === BAR_LB ? "Bar" : `${loadLb} lb`;
}
