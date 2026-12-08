import { debounce, createReminderScheduler } from "./lib";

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
setTimeout(() => console.log("after:", r.pending()), 100);
