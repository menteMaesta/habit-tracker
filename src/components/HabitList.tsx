import type { Habit } from "../types/habit";
import { HabitItem } from "./HabitItem";

export function HabitList({
  habits,
  today,
  onDelete,
  onToggle,
}: {
  habits: Habit[];
  today: string;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}) {
  if (habits.length === 0) {
    return <p>No habits yet</p>;
  }
  return (
    <ul className="habit-list">
      {habits.map((h) => (
        <HabitItem
          key={h.id}
          habit={h}
          today={today}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
