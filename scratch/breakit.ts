import { createReminderScheduler } from "../src/lib";

// Case 1
const s = createReminderScheduler();
s.schedule("a", 20, () => console.log("fired a"));
s.schedule("b", 20, () => console.log("fired b"));
s.cancelAll();
console.log("after cancelAll:", s.pending());

// Case 2: a daily reminder that re-schedules itself when it fires
const t = createReminderScheduler();
let n = 0;
t.schedule("daily", 10, function tick() {
  n++;
  if (n < 3) t.schedule("daily", 10, tick);
});
setTimeout(() => console.log("cancel daily:", t.cancel("daily")), 15);
setTimeout(() => console.log("n =", n), 100);
