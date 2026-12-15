import { createHabitStore, HttpError } from "../src/lib/index";

const habitStore = createHabitStore();

const success = await habitStore.load("http://localhost:5173/habits.json");
if (!success) {
  console.log("Failure");
}
habitStore.subscribe(() => console.log("Changed"));
// will show count: 3, dailyNames:['Run','Read'], totalCompletions:3
console.log("stats", habitStore.stats());

const prevArr = habitStore.getHabits();
habitStore.toggle("nope", "2026-12-07"); // will be unchanged and I won't see a "Changed" log
console.log(
  `Is equal to previous array? ${prevArr === habitStore.getHabits()}`, //it will be equal to prev array
);

//load habits.json and toggle h2.
habitStore.toggle("h2", "2026-12-08");
console.log(
  `h1 is the same object: ${prevArr[0] === habitStore.getHabits()[0]}\nold h2 object ${prevArr[1].completedDates}\nNew h2 object ${habitStore.getHabits()[1]}`,
); // yes h1 should be the same object as the new h1. The old h2 should still retain the date while the new one should no longer have it.

//call load(habits.json) and load(habits-broken.json) without awaiting the first
// prediction: the first load will be cancelled by the second load
// then habits-broken will load 1 habit and 3 failures
const load1 = habitStore.load("http://localhost:5173/habits.json");
const load2 = habitStore.load("http://localhost:5173/habits-broken.json");
console.log("C3", await load1, await load2, habitStore.getHabits().length);

const beforeNope = habitStore.getHabits();
try {
  await habitStore.load("http://localhost:5173/nope.json"); // will fail with 404
} catch (error) {
  console.log(
    `C4 instance of HttpError?:${error instanceof HttpError} habits are the same as before calling nope.json ${beforeNope === habitStore.getHabits()}`,
  );
}

//C5
let a = 0;
let b = 0;
const aUnsubscribe = habitStore.subscribe(() => {
  a++;
  aUnsubscribe();
});
habitStore.subscribe(() => b++);
habitStore.toggle("h1", "2026-03-04");
habitStore.toggle("h1", "2026-12-01");
console.log(`C5 a: ${a}. b: ${b}`); // will show a: 1 and b: 2
