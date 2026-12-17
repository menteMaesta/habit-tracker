import type { Frequency } from "../types/habit";

export function FrequencyBadge({ frequency }: { frequency: Frequency }) {
  return <span className={`badge badge-${frequency}`}>{frequency}</span>;
}
