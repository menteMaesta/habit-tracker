import type { Habit } from "../types/habit";
import { streak } from "../lib/index";
import { FrequencyBadge } from "./FrequencyBadge";

export function HabitItem({ habit, today }: { habit: Habit; today: string }) {
  const consecutive = streak(habit, today);
  const doneToday = habit.completedDates.includes(today);
  return (
    <li>
      <span>
        {habit.name} <FrequencyBadge frequency={habit.frequency} />
      </span>
      {consecutive > 0 && <span> 🔥 {consecutive} </span>}
      {doneToday ? <span>✓ done today </span> : <span>not done today </span>}
      {habit.reminder && <span>⏰{habit.reminder.time}</span>}
    </li>
  );
}
