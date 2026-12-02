export type Frecuency = "daily" | "weekly";

export interface Habit {
  id: string;
  name: string;
  frequency: Frecuency;
  completedDates: string[];
  reminder?: { time: string };
}

export type NewHabit = Omit<Habit, "id" | "completedDates">;
