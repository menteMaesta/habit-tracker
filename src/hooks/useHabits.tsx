import { useState, useEffect } from "react";
import type { Habit, NewHabit } from "../lib";
import { loadHabits, toggleDate, removeHabit, createHabit } from "../lib";

export function useHabits() {
  const today = new Date().toLocaleDateString("en-CA");
  const [habits, setHabits] = useState<Habit[]>([]);
  const [skipped, setSkip] = useState(0);
  const [loading, setLoading] = useState(true);
  const [url, setUrl] = useState("habits.json");
  const [failure, setFailure] = useState("");
  const [attempt, setAttempt] = useState(0);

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

  const changeUrl = (
    e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>,
  ) => {
    setUrl(e.target.value);
    reset();
  };

  const reset = () => {
    setHabits([]);
    setSkip(0);
    setFailure("");
    setLoading(true);
  };
  const retry = () => {
    reset();
    setAttempt((prev) => prev + 1);
  };

  const toggle = (id: string) => {
    setHabits((prev) => toggleDate(prev, id, today));
  };
  const remove = (id: string) => {
    setHabits((prev) => removeHabit(prev, id));
  };
  const markAllDone = () => {
    const unfinished = habits.filter((h) => !h.completedDates.includes(today));
    unfinished.forEach((h) => toggle(h.id));
  };
  const add = (n: NewHabit) => {
    setHabits((prev) => [...prev, createHabit(n)]);
  };

  return {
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
  };
}
