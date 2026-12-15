import type { Habit } from "../types/habit";
import { loadHabits } from "./api";
import { sortByName } from "./habits";

export function createHabitStore() {
  let habits: Habit[] = [];
  const listenerSet = new Set<(habits: Habit[]) => void>();
  let controller: AbortController | undefined = undefined;

  const notify = () => {
    listenerSet.forEach((listener) => {
      listener(habits);
    });
  };

  return {
    getHabits: (): Habit[] => habits,
    subscribe: (listener: (habits: Habit[]) => void): (() => void) => {
      const unsubscribe = () => {
        listenerSet.delete(listener);
      };
      listenerSet.add(listener);
      return unsubscribe;
    },
    toggle: (id: string, date: string): void => {
      const index = habits.findIndex((h) => h.id === id);
      if (index === -1) return;
      habits = habits.map((h) => {
        if (h.id === id) {
          return {
            ...h,
            completedDates: h.completedDates.includes(date)
              ? h.completedDates.filter((d) => d !== date)
              : [...h.completedDates, date],
          };
        }
        return h;
      });
      notify();
    },
    load: async (url: string): Promise<boolean> => {
      //abort previous run if any
      controller?.abort();

      const newCrl = new AbortController();
      controller = newCrl;

      try {
        const req = await loadHabits(url, controller.signal);
        if (controller.signal !== newCrl.signal) return false;
        habits = req.habits;
        notify();
        return true;
      } catch (e) {
        if (newCrl.signal.aborted) {
          return false;
        }
        throw e;
      }
    },
    stats: (): {
      count: number;
      dailyNames: string[];
      totalCompletions: number;
    } => {
      return {
        count: habits.length,
        dailyNames: sortByName(
          habits.filter((h) => h.frequency === "daily"),
        ).map((h) => h.name),
        totalCompletions: habits.reduce(
          (prev, curr) => curr.completedDates.length + prev,
          0,
        ),
      };
    },
  };
}
