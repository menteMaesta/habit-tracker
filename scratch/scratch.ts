import { debounce, createReminderScheduler, msUntil } from "../src/lib";

function makeCounter(): {
  increment: () => void;
  getCount: () => number;
} {
  let count = 0;
  return {
    increment: () => count++,
    getCount: () => count,
  };
}

const log = debounce((s: string) => console.log("debounced:", s), 50);
log("a");
log("b");
log("c");

const quiet = debounce(() => console.log("SHOULD NOT PRINT"), 50);
quiet();
quiet.cancel();

const r = createReminderScheduler();
r.schedule("read", 30, () => console.log("fired: read"));
r.schedule("read", 60, () => console.log("fired: read v2"));
r.schedule("run", 40, () => console.log("fired: run"));
console.log(r.cancel("run"), r.cancel("nope"));
console.log(r.pending());

const now = new Date();
now.setHours(9, 0, 30, 0);

console.log(msUntil("09:30", now));
console.log(msUntil("09:00", now));
now.setHours(9, 0, 0, 0);
console.log(msUntil("08:00", now));
now.setHours(21, 0, 0, 0);
console.log(msUntil("20:00", now));
const decDate = new Date("2026-12-31T21:00:00");
console.log(msUntil("20:00", decDate));

setTimeout(() => console.log("after:", r.pending()), 100);
const countA = makeCounter();
countA.increment();
countA.increment();
const countB = makeCounter();
countB.increment();
console.log(
  `increment A ${countA.getCount()} increment B: ${countB.getCount()}`,
);
