import type { Habit, NewHabit } from "../types/habit";

export function createHabit(input: NewHabit): Habit {
  return { ...input, id: crypto.randomUUID(), completedDates: [] };
}

export function addHabit(habits: Habit[], habit: Habit): Habit[] {
  return [...habits, habit];
}

export function removeHabit(habits: Habit[], id: string): Habit[] {
  return habits.filter((h) => h.id !== id);
}

export function renameHabit(
  habits: Habit[],
  id: string,
  name: string,
): Habit[] {
  return habits.map((h) => {
    if (id === h.id) {
      return { ...h, name };
    }
    return h;
  });
}

export function toggleDate(habits: Habit[], id: string, date: string): Habit[] {
  return habits.map((h) => {
    const done = h.completedDates.includes(date);
    if (id === h.id) {
      return {
        ...h,
        completedDates: done
          ? h.completedDates.filter((d) => d != date)
          : [...h.completedDates, date],
      };
    }
    return h;
  });
}

export function setReminder(
  habits: Habit[],
  id: string,
  time: string | undefined,
): Habit[] {
  return habits.map((h) => {
    if (id !== h.id) return h;

    return time === undefined
      ? {
          id: h.id,
          name: h.name,
          completedDates: h.completedDates,
          frequency: h.frequency,
        }
      : { ...h, reminder: { time } };
  });
}

export function getHabitName(habits: Habit[], id: string): string {
  return habits.find((h) => h.id === id)?.name ?? "Unknown habit";
}

export function sortByName(habits: Habit[]): Habit[] {
  return habits.toSorted((a, b) => {
    return a.name.localeCompare(b.name);
  });
}
