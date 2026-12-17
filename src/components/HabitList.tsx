import type { Habit } from "../types/habit";
import { HabitItem } from "./HabitItem";

export function HabitList({
  habits,
  today,
}: {
  habits: Habit[];
  today: string;
}) {
  if (habits.length === 0) {
    return <p>No habits yet</p>;
  }
  return (
    <ul>
      {habits.map((h) => (
        <HabitItem key={h.id} habit={h} today={today} />
      ))}
    </ul>
  );
}
