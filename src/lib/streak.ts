import type { Habit } from "../types/habit";

const addDays = (date: string, n: number): string => {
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
