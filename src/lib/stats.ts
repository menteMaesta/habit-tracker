import type { Habit, Frequency } from "../types/habit";

export function completedOn(habits: Habit[], date: string): Habit[] {
  return habits.filter((h) => h.completedDates.includes(date));
}

export function habitNames(habits: Habit[]): string[] {
  return habits.map((h) => h.name);
}

export function totalCompletions(habits: Habit[]): number {
  return habits.reduce((prev, curr) => curr.completedDates.length + prev, 0);
}

export function countByFrequency(habits: Habit[]): Record<Frequency, number> {
  return habits.reduce(
    (acc, h) => ({
      ...acc,
      [h.frequency]: acc[h.frequency] + 1,
    }),
    { daily: 0, weekly: 0 } as Record<Frequency, number>,
  );
}

export function isAnyDoneOn(habits: Habit[], date: string): boolean {
  return habits.some((h) => h.completedDates.includes(date));
}

export function sortByMostCompleted(habits: Habit[]): Habit[] {
  return habits.toSorted(
    (a, b) =>
      b.completedDates.length - a.completedDates.length ||
      a.name.localeCompare(b.name),
  );
}
