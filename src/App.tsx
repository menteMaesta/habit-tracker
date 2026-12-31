import "./App.css";
import { useEffect } from "react";
import { totalCompletions, countByFrequency } from "./lib";
import { Card } from "./components/Card";
import { HabitList } from "./components/HabitList";
import { StatsPanel } from "./components/StatsPanel";
import { AddHabitForm } from "./components/AddHabitForm";
import { useHabits } from "./hooks/useHabits";

function App() {
  const {
    habits,
    loading,
    failure,
    skipped,
    url,
    changeUrl,
    retry,
    toggle,
    remove,
    add,
    markAllDone,
    today,
  } = useHabits();
  const frequencyCounts = countByFrequency(habits);
  const done = habits.filter((h) => h.completedDates.includes(today)).length;

  useEffect(() => {
    if (habits.length > 0) {
      document.title = `${done}/${habits.length} done · Habit Tracker`;
    } else {
      document.title = `Habit Tracker`;
    }
  }, [done, habits.length]);

  return (
    <div className="board">
      <h1>Habit Tracker</h1>
      <Card title="Today">
        <div>
          <label htmlFor="urlSelect">Select url</label>
          <select id="urlSelect" value={url} onChange={changeUrl}>
            <option value="habits.json">/habits.json</option>
            <option value="habits-broken.json">/habits-broken.json</option>
            <option value="not-an-array.json">/not-an-array.json</option>
            <option value="missing.json">/missing.json</option>
          </select>
        </div>
        <span>{`${done} of ${habits.length} done today`}</span>
        <button
          onClick={markAllDone}
          disabled={!habits.some((h) => !h.completedDates.includes(today))}
        >
          Mark all done
        </button>
        {failure.length > 0 ? (
          <div>
            <p>{failure}</p>
            <button onClick={retry}>Retry</button>
          </div>
        ) : loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <HabitList
              habits={habits}
              today={today}
              onDelete={remove}
              onToggle={toggle}
            />
            {skipped > 0 && <p>{skipped} habits skipped</p>}
          </>
        )}
        <AddHabitForm onAdd={add} />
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
