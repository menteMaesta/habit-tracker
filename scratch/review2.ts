import { createHabit, streak, addDays, longestGap } from "../src/lib";
import type { Frequency, Habit } from "../src/lib";

const today = "2026-12-18"; // fixed, so results never change

const make = (frequency: Frequency, ago: number[]): Habit => ({
  ...createHabit({ name: "test", frequency }),
  completedDates: ago.map((n) => addDays(today, -n)),
});

console.log("check 3:", streak(make("weekly", [9, 16]), today), "(expected 2)");
console.log("check 4:", streak(make("weekly", [0, 15]), today), "(expected 1)");
console.log("check 5:", streak(make("weekly", [6, 7]), today), "(expected 2)");
console.log(
  "check 7:",
  streak(make("daily", [0, 1, 2, 3, 6]), today),
  "(expected 4)",
);

console.log(longestGap(make("weekly", [9, 16])));
