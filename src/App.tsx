import "./App.css";
import type { Habit } from "./lib";
import {
  createHabit,
  totalCompletions,
  countByFrequency,
  deepFreeze,
  addDays,
} from "./lib";
import { Card } from "./components/Card";
import { HabitList } from "./components/HabitList";
import { StatsPanel } from "./components/StatsPanel";

const today = new Date().toLocaleDateString("en-CA");
const daysAgo = (n: number) => addDays(today, -n);
const habits: Habit[] = deepFreeze([
  createHabit({ name: "Asterisk", frequency: "daily" }),
  {
    ...createHabit({ name: "Tsterisk", frequency: "weekly" }),
    completedDates: [daysAgo(1), daysAgo(2)],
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
  createHabit({
    name: "Wsterisk",
    frequency: "weekly",
    reminder: { time: "12:30" },
  }),
]);

function App() {
  const frequencyCounts = countByFrequency(habits);

  return (
    <div>
      <h1>Habit Tracker</h1>
      <Card title="Today">
        <HabitList habits={habits} today={today} />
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
