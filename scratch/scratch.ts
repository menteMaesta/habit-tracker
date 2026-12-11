import { sleep, loadMany, loadHabits } from "../src/lib/index";

export {};

async function f() {
  console.log("a");
  await null;
  console.log("b");
}
console.log("1");
f();
console.log("2");

try {
  const res = await fetch("http://localhost:5173/no-file.json");
  console.log("ok", res.status);
} catch {
  console.log("caught");
}

const p = Promise.all([
  sleep(1000).then(() => 1),
  Promise.reject(new Error("x")),
  sleep(500),
]);
p.then(console.log, (e) => console.log("fail", e.message));

const habits = await loadHabits(
  "http://localhost:5173/habits.json",
  new AbortController().signal,
);
console.log(`Habits should return 3: ${JSON.stringify(habits)}`);

const habitsBroken = await loadHabits(
  "http://localhost:5173/habits-broken.json",
  new AbortController().signal,
);
console.log(
  `Habits broken should return 1 habit with 3 rejected: ${JSON.stringify(habitsBroken)}`,
);

try {
  await loadHabits(
    "http://localhost:5173/nope.json",
    new AbortController().signal,
  );
} catch (e) {
  console.log(`Nope should throw: ${e}`);
}

try {
  await loadHabits(
    "http://localhost:5173/not-an-array.json",
    new AbortController().signal,
  );
} catch (error) {
  console.log(`Not an array should throw too: ${error}`);
}

try {
  await loadHabits(
    "http://localhost:5173/habits.json",
    new AbortController().signal,
    1,
  );
} catch (error) {
  console.log(`Timeout 1 should throw: ${error}`);
}

const allLoads = await loadMany([
  "http://localhost:5173/habits.json",
  "http://localhost:5173/habits-broken.json",
  "http://localhost:5173/nope.json",
  "http://localhost:5173/not-an-array.json",
]);
console.log(
  `All loads should list 2 failures: habits: ${JSON.stringify(allLoads.habits)}, failed: ${JSON.stringify(allLoads.failed)}`,
);
