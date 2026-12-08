import "./App.css";
import { useMemo } from "react";
import type { Habit } from "./lib";
import {
  sortByName,
  createHabit,
  addHabit,
  removeHabit,
  renameHabit,
  toggleDate,
  setReminder,
  getHabitName,
} from "./lib";
import { deepFreeze } from "./lib/deepFreeze";
import {
  countByFrequency,
  habitNames,
  isAnyDoneOn,
  sortByMostCompleted,
  totalCompletions,
} from "./lib/stats";
import { longestStreak, streak } from "./lib/streak";
import { debounce } from "./lib/debounce";

function App() {
  let habits: Habit[] = deepFreeze([
    createHabit({ name: "Asterisk", frequency: "daily" }),
    createHabit({ name: "Zsterisk", frequency: "daily" }),
    createHabit({ name: "Tsterisk", frequency: "weekly" }),
    createHabit({ name: "Osterisk", frequency: "daily" }),
    createHabit({ name: "Osterisk", frequency: "weekly" }),
  ]);
  habits = addHabit(
    habits,
    createHabit({ name: "Mosterisk", frequency: "daily" }),
  );
  console.log("add habit", habits);
  habits = removeHabit(habits, habits[0].id);
  console.log("remove habit", habits);
  habits = renameHabit(habits, habits[0].id, "New name");
  console.log("rename habit", habits);
  habits = toggleDate(habits, habits[0].id, "20-30-2029");
  console.log("toggle date", habits);
  habits = setReminder(habits, habits[0].id, "10:30");
  console.log("set reminder", habits);
  console.log("habit name", getHabitName(habits, habits[0].id));
  console.log("sort by name", sortByName(habits));
  console.log("habit names", habitNames(habits));

  habits = toggleDate(habits, habits[1].id, "20-30-2029");
  habits = toggleDate(habits, habits[2].id, "20-30-2029");
  habits = toggleDate(habits, habits[0].id, "21-30-2029");
  habits = toggleDate(habits, habits[0].id, "22-30-2029");
  habits = toggleDate(habits, habits[4].id, "21-30-2029");
  habits = toggleDate(habits, habits[4].id, "22-30-2029");
  console.log("count by freq:", countByFrequency(habits));
  console.log("any done on:", isAnyDoneOn(habits, "20-30-2029"));
  console.log("most completed", sortByMostCompleted(habits));
  console.log("total completions", totalCompletions(habits));
  const testHabit = createHabit({ name: "Test habit", frequency: "daily" });
  testHabit.completedDates = [
    "2026-12-02",
    "2026-12-02",
    "2026-12-04",
    "2026-12-03",
    "2026-12-05",
    "2026-12-08",
    "2026-12-06",
    "2026-12-09",
    "2026-12-07",
    "2026-12-10",
    "2026-12-20",
    "2026-12-25",
    "2026-12-23",
    "2026-12-21",
    "2026-12-22",
    "2026-12-24",
  ];
  console.log("streak", streak(testHabit, "2026-12-04"));
  console.log("longest streak", longestStreak(testHabit));
  const testFn = (i: number) => {
    console.log("Test fn", i);
  };
  const debouncedTest = useMemo(() => debounce(testFn, 1000), []);

  return (
    <div>
      <h1>Habit Tracker</h1>
      <ul>Brush theeth</ul>
      <ul>Make breakfast</ul>
      <ul>Turn off lights</ul>
      <button
        onClick={() => {
          for (let i = 0; i < 4; i++) {
            debouncedTest(i);
          }
        }}
      >
        Click me to see debounce
      </button>
    </div>
  );
}

export default App;
