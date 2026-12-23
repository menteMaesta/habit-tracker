import type { Habit } from "../types/habit";
import { addDays } from "../lib/index";

export function WeekStrip({ habit, today }: { habit: Habit; today: string }) {
  const weekArr = [6, 5, 4, 3, 2, 1, 0].map((d) => addDays(today, -d));
  const doneWeek = weekArr.reduce(
    (prev, curr) => (habit.completedDates.includes(curr) ? 1 : 0) + prev,
    0,
  );
  return (
    <>
      {doneWeek > 0 && <p>{doneWeek}/7 this week</p>}
      <ul>
        {weekArr.map((d) => {
          return (
            <li title={d} className={d === today ? "today" : undefined} key={d}>
              {habit.completedDates.includes(d) ? "✓" : "·"} {d}
            </li>
          );
        })}
      </ul>
    </>
  );
}
