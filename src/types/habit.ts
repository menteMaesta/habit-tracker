export type Frequency = "daily" | "weekly";

export interface Habit {
  id: string;
  name: string;
  frequency: Frequency;
  completedDates: string[];
  reminder?: { time: string };
}

export type NewHabit = Omit<Habit, "id" | "completedDates">;
