import { createHabitStore } from "../src/lib/index";
import type { Habit } from "../src/lib/index";

const habitStore = createHabitStore();

const onChange = (h: Habit[]) => console.log("Changed", h);
habitStore.subscribe(onChange);

const success = await habitStore.load("http://localhost:5173/habits.json");
if (!success) {
  console.log("Failure");
}
console.log("stats", habitStore.stats());
habitStore.toggle(habitStore.getHabits()[0].id, "2026-12-07");
console.log("CUrrent habits:", habitStore.getHabits());
