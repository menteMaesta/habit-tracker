import type { Habit } from "./index";

export function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timeout = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timeout);
      reject(signal!.reason);
    }
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`HTTP ${status}`);
    this.status = status;
    this.name = "HttpError";
  }
}

export async function getJson(
  url: string,
  opts?: { signal?: AbortSignal; timeoutMs?: number },
): Promise<unknown> {
  const signalArr = [
    AbortSignal.timeout(opts?.timeoutMs ?? 5000),
    opts?.signal,
  ];
  const res = await fetch(url, {
    signal: AbortSignal.any(signalArr.filter((s) => s !== undefined)),
  });
  if (!res.ok) throw new HttpError(res.status);
  return res.json();
}

export function isHabit(x: unknown): x is Habit {
  if (typeof x !== "object" || x === null) return false;

  const casted = x as Habit;
  return (
    typeof casted.id === "string" &&
    typeof casted.name === "string" &&
    (casted.frequency === "daily" || casted.frequency === "weekly") &&
    Array.isArray(casted.completedDates) &&
    casted.completedDates.every((d) => typeof d === "string")
  );
}

export async function loadHabits(
  url: string,
  signal?: AbortSignal,
  timeout?: number,
): Promise<{
  habits: Habit[];
  rejected: number;
}> {
  const json = await getJson(url, { signal, timeoutMs: timeout });
  if (!Array.isArray(json)) throw new Error("Bad format");
  const habits: Habit[] = json.filter(isHabit);

  return { habits, rejected: json.length - habits.length };
}

export async function loadMany(urls: string[]) {
  const res = await Promise.allSettled(urls.map((url) => loadHabits(url)));
  const habits = res.flatMap((r) =>
    r.status === "fulfilled" ? r.value.habits : [],
  );
  const failed = urls.filter((_, i) => res[i].status === "rejected");
  return { habits, failed };
}
