import "./App.css";
import { useState } from "react";
import type { Habit } from "./lib";
import {
  createHabit,
  totalCompletions,
  countByFrequency,
  deepFreeze,
  addDays,
  toggleDate,
  removeHabit,
} from "./lib";
import { Card } from "./components/Card";
import { HabitList } from "./components/HabitList";
import { StatsPanel } from "./components/StatsPanel";
import { AddHabitForm } from "./components/AddHabitForm";

const today = new Date().toLocaleDateString("en-CA");
const daysAgo = (n: number) => addDays(today, -n);
const initialHabits: Habit[] = deepFreeze([
  {
    ...createHabit({ name: "Asterisk", frequency: "daily" }),
    completedDates: [today],
  },
  {
    ...createHabit({ name: "Tsterisk", frequency: "weekly" }),
    completedDates: [daysAgo(1), daysAgo(2), today],
  },
  {
    ...createHabit({ name: "Osterisk", frequency: "daily" }),
    completedDates: [
      today,
      daysAgo(1),
      daysAgo(2),
      daysAgo(3),
      daysAgo(6),
      daysAgo(8),
      daysAgo(9),
      daysAgo(10),
      daysAgo(11),
    ],
  },
  {
    ...createHabit({
      name: "Wsterisk",
      frequency: "weekly",
      reminder: { time: "12:30" },
    }),
  },
]);

function App() {
  const [habits, setHabits] = useState(initialHabits);
  const frequencyCounts = countByFrequency(habits);

  const onToggle = (id: string) => {
    setHabits((prev) => toggleDate(prev, id, today));
  };
  const onDelete = (id: string) => {
    setHabits((prev) => removeHabit(prev, id));
  };
  const onAllDone = () => {
    const unfinished = habits.filter((h) => !h.completedDates.includes(today));
    unfinished.forEach((h) => onToggle(h.id));
  };

  return (
    <div className="board">
      <h1>Habit Tracker</h1>
      <Card title="Today">
        <span>{`${habits.filter((h) => h.completedDates.includes(today)).length} of ${habits.length} done today`}</span>
        <button
          onClick={onAllDone}
          disabled={!habits.some((h) => !h.completedDates.includes(today))}
        >
          Mark all done
        </button>
        <HabitList
          habits={habits}
          today={today}
          onDelete={onDelete}
          onToggle={onToggle}
        />
        <AddHabitForm
          onAdd={(n) => {
            setHabits((prev) => [...prev, createHabit(n)]);
          }}
        />
      </Card>
      <Card title="Stats">
        <StatsPanel habits={habits} />
        {`Total compleitions: ${totalCompletions(habits)} `}
        {`Daily counts: ${frequencyCounts["daily"]} `}
        {`Weekly counts: ${frequencyCounts["weekly"]}`}
      </Card>
    </div>
  );
}

export default App;
