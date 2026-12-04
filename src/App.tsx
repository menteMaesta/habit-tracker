import "./App.css";
import type { Habit } from "./types/habit";
import {
  sortByName,
  createHabit,
  addHabit,
  removeHabit,
  renameHabit,
  toggleDate,
  setReminder,
  getHabitName,
} from "./lib/habits";
import { deepFreeze } from "./lib/deepFreeze";
import {
  countByFrequency,
  habitNames,
  isAnyDoneOn,
  sortByMostCompleted,
  totalCompletions,
} from "./lib/stats";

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

  return (
    <div>
      <h1>Habit Tracker</h1>
      <ul>Brush theeth</ul>
      <ul>Make breakfast</ul>
      <ul>Turn off lights</ul>
    </div>
  );
}

export default App;
