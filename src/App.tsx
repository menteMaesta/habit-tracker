import "./App.css";
import { useState, useEffect } from "react";
import type { Habit } from "./lib";
import {
  createHabit,
  totalCompletions,
  countByFrequency,
  loadHabits,
  toggleDate,
  removeHabit,
} from "./lib";
import { Card } from "./components/Card";
import { HabitList } from "./components/HabitList";
import { StatsPanel } from "./components/StatsPanel";
import { AddHabitForm } from "./components/AddHabitForm";

const today = new Date().toLocaleDateString("en-CA");

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [skipped, setSkip] = useState(0);
  const [loading, setLoading] = useState(true);
  const [url, setUrl] = useState("habits.json");
  const [failure, setFailure] = useState("");
  const [attempt, setAttempt] = useState(0);
  const frequencyCounts = countByFrequency(habits);

  useEffect(() => {
    const ctrl = new AbortController();
    async function run() {
      try {
        const r = await loadHabits(
          `${import.meta.env.BASE_URL}${url}`,
          ctrl.signal,
        );
        if (ctrl.signal.aborted) return;
        setHabits(r.habits);
        setSkip(r.rejected);
        setLoading(false);
      } catch (e) {
        if (ctrl.signal.aborted) return;
        setFailure(e instanceof Error ? e.message : "Unknown error");
        setLoading(false);
      }
    }
    void run();
    return () => {
      ctrl.abort();
    };
  }, [url, attempt]);
  const reset = () => {
    setHabits([]);
    setSkip(0);
    setFailure("");
    setLoading(true);
  };
  const onRetry = () => {
    reset();
    setAttempt((prev) => prev + 1);
  };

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
        <div>
          <label htmlFor="urlSelect">Select url</label>
          <select
            id="urlSelect"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              reset();
            }}
          >
            <option value="habits.json">/habits.json</option>
            <option value="habits-broken.json">/habits-broken.json</option>
            <option value="not-an-array.json">/not-an-array.json</option>
            <option value="missing.json">/missing.json</option>
          </select>
        </div>
        <span>{`${habits.filter((h) => h.completedDates.includes(today)).length} of ${habits.length} done today`}</span>
        <button
          onClick={onAllDone}
          disabled={!habits.some((h) => !h.completedDates.includes(today))}
        >
          Mark all done
        </button>
        {failure.length > 0 ? (
          <div>
            <p>{failure}</p>
            <button onClick={onRetry}>Retry</button>
          </div>
        ) : loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <HabitList
              habits={habits}
              today={today}
              onDelete={onDelete}
              onToggle={onToggle}
            />
            {skipped > 0 && <p>{skipped} habits skipped</p>}
          </>
        )}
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
