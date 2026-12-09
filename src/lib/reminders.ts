export function createReminderScheduler() {
  const scheduleMap: Map<string, ReturnType<typeof setTimeout>> = new Map();
  const schedule = (id: string, delayMs: number, onFire: () => void): void => {
    cancel(id);

    const timer: ReturnType<typeof setTimeout> = setTimeout(() => {
      cancel(id);
      onFire();
    }, delayMs);

    scheduleMap.set(id, timer);
  };

  const cancel = (id: string): boolean => {
    const timer = scheduleMap.get(id);
    if (timer === undefined) {
      return false;
    }
    clearTimeout(timer);
    scheduleMap.delete(id);

    return true;
  };

  const cancelAll = (): void => {
    for (const d of scheduleMap.keys()) {
      cancel(d);
    }
  };

  const pending = (): string[] => [...scheduleMap.keys()];

  return {
    schedule,
    cancel,
    cancelAll,
    pending,
  };
}

export function msUntil(time: string, now: Date): number {
  const times = time.split(":");
  const target = new Date(now);
  target.setHours(parseInt(times[0]), parseInt(times[1]), 0, 0);
  if (target < now) {
    target.setDate(target.getDate() + 1);
  }

  return target.getTime() - now.getTime();
}

export type ReminderScheduler = ReturnType<typeof createReminderScheduler>;
