import type { Habit } from "../types/habit";
import { streak } from "../lib/index";
import { FrequencyBadge } from "./FrequencyBadge";
import { WeekStrip } from "./WeekStrip";

export function HabitItem({
  habit,
  today,
  onDelete,
  onToggle,
}: {
  habit: Habit;
  today: string;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}) {
  const consecutive = streak(habit, today);
  const unit = `${
    habit.frequency === "daily" ? "day" : "week"
  }${consecutive > 1 ? "s" : ""}`;
  const doneToday = habit.completedDates.includes(today);
  const toggleText = doneToday ? "Undo" : "Mark done";

  return (
    <li className="habit-item">
      <p className="habit-title">
        {habit.name} <FrequencyBadge frequency={habit.frequency} />
      </p>
      {consecutive > 0 && (
        <span>
          🔥 {consecutive} {unit}
        </span>
      )}
      {doneToday ? <span> ✓ done today </span> : <span> not done today </span>}
      {habit.reminder && <span>⏰{habit.reminder.time}</span>}
      <button onClick={() => onToggle(habit.id)}>{toggleText}</button>
      <button
        onClick={() => onDelete(habit.id)}
        aria-label={`Delete ${habit.name}`}
      >
        x
      </button>
      <WeekStrip today={today} habit={habit} />
    </li>
  );
}
