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

function App() {
  let habits: Habit[] = deepFreeze([
    createHabit({ name: "Asterisk", frequency: "daily" }),
    createHabit({ name: "Zsterisk", frequency: "daily" }),
    createHabit({ name: "Tsterisk", frequency: "daily" }),
    createHabit({ name: "Osterisk", frequency: "daily" }),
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
