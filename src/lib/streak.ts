import type { Habit } from "../types/habit";

export const addDays = (date: string, n: number): string => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

// how many consecutive days the habit was completed counting back from today
function dayStreak(habit: Habit, today: string): number {
  const done = new Set(habit.completedDates);
  let day = done.has(today) ? today : addDays(today, -1);
  let count = 0;

  while (done.has(day)) {
    count++;
    day = addDays(day, -1);
  }
  return count;
}

export function streak(habit: Habit, today: string): number {
  switch (habit.frequency) {
    case "daily":
      return dayStreak(habit, today);
    case "weekly":
      return weekStreak(habit, today);
  }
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

function weekDoneChecker(habit: Habit, today: string, w: number): boolean {
  let start = 7 * w;
  const end = 7 * (w + 1) - 1;

  while (start <= end) {
    if (habit.completedDates.includes(addDays(today, -start))) {
      return true;
    }
    start++;
  }
  return false;
}

export function weekStreak(habit: Habit, today: string): number {
  let w = weekDoneChecker(habit, today, 0) ? 0 : 1;
  let count = 0;

  while (weekDoneChecker(habit, today, w)) {
    count++;
    w++;
  }
  return count;
}

function getGap(a: string, b: string): number {
  const aDay = new Date(`${a}T00:00:00Z`);
  const bDay = new Date(`${b}T00:00:00Z`);

  const time = bDay.getTime() - aDay.getTime();
  return time / 86400000;
}

export function longestGap(habit: Habit): number {
  const dates = [...new Set(habit.completedDates)].toSorted();
  if (dates.length < 2) return 0;

  let maxGap = 0;
  for (let i = 0; i < dates.length - 1; i++) {
    maxGap = Math.max(maxGap, getGap(dates[i], dates[i + 1]));
  }

  return maxGap;
}
