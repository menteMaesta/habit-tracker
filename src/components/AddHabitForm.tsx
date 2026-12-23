import { useState } from "react";
import type { Frequency, NewHabit } from "../types/habit";

export function AddHabitForm({ onAdd }: { onAdd: (n: NewHabit) => void }) {
  const [name, setName] = useState("");
  const [freq, setFreq] = useState<Frequency>("daily");
  const onSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const title = name.trim();
    if (title.length <= 0) return;
    onAdd({ name: title, frequency: freq });
    setFreq("daily");
    setName("");
  };

  return (
    <form onSubmit={onSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <select
        name="frequency"
        value={freq}
        onChange={(e) => {
          if (e.target.value !== "daily" && e.target.value !== "weekly") return;
          setFreq(e.target.value);
        }}
      >
        <option value={"daily"}>Daily</option>
        <option value={"weekly"}>Weekly</option>
      </select>
      <input type="submit" value="save" disabled={name.trim().length <= 0} />
    </form>
  );
}
