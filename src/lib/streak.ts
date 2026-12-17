import type { Habit } from "../types/habit";

export const addDays = (date: string, n: number): string => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

// how many consecutive days the habit was completed counting back from today
export function streak(habit: Habit, today: string): number {
  const done = new Set(habit.completedDates);
  let day = done.has(today) ? today : addDays(today, -1);
  let count = 0;

  while (done.has(day)) {
    count++;
    day = addDays(day, -1);
  }
  return count;
}

export function longestStreak(habit: Habit): number {
  // iterate over all set for completedDates and send as today those until end only saving the max
  // let biggest = 0;
  // habit.completedDates.forEach((d) => {
  //   biggest = Math.max(biggest, streak(habit, d));
  // });
  // return biggest;
  const done = new Set(habit.completedDates);
  let best = 0;

  for (const d of done) {
    if (done.has(addDays(d, -1))) continue;
    let len = 1;
    while (done.has(addDays(d, len))) len++;
    best = Math.max(best, len);
  }
  return best;
}
