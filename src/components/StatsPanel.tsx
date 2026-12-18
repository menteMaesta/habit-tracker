import { Fragment } from "react";
import type { Habit } from "../types/habit";

interface StatProps {
  label: string;
  value: number;
}

export function Stat({ label, value }: StatProps) {
  return (
    <Fragment>
      <dt>{label}</dt>
      <dd>{value ?? "none"}</dd>
    </Fragment>
  );
}

export function StatsPanel({ habits }: { habits: Habit[] }) {
  const done = habits.filter((h) => h.completedDates.length > 0);
  return (
    <dl className="stats">
      {done.length > 0 && <Stat label="Done" value={done.length} />}
      {habits
        .toSorted((a, b) => a.name.localeCompare(b.name))
        .map((h) => (
          <Stat key={h.id} label={h.name} value={h.completedDates.length} />
        ))}
    </dl>
  );
}
