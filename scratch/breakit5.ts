import { getJson, sleep, isHabit } from "../src/lib";
import type { Habit } from "../src/lib";

const B = "http://localhost:5173/";

// Five bugs. Each one maps to today's lesson.

// 1 + 2: It's using forEach with async which in itself is a bug because forEach doesn't wait for promises
// getJson doesn't warrantee that it'll return an array neither an array of habits
// I'll fix it now
// async function loadAll(urls: string[]): Promise<Habit[]> {
//   const out: Habit[] = [];
//   urls.forEach(async (url) => {
//     const json = await getJson(url);
//     out.push(...(json as Habit[]));
//   });
//   return out;
// }
async function loadAll(urls: string[]): Promise<Habit[]> {
  const results = await Promise.all(urls.map((u) => getJson(u)));
  return results.flatMap((json) => {
    if (!Array.isArray(json)) throw new Error("Not an array");
    return json.filter(isHabit);
  });
}

// 3: fn() is a promise but it's not being awaited so it'll never trigger the catch. It always returns fn()
// async function withRetry<T>(fn: () => Promise<T>, tries = 3): Promise<T> {
//   for (let i = 0; i < tries; i++) {
//     try {
//       return fn();
//     } catch {
//       await sleep(100);
//     }
//   }
//   throw new Error("gave up");
// }
async function withRetry<T>(fn: () => Promise<T>, tries = 3): Promise<T> {
  for (let i = 0; i < tries; i++) {
    try {
      return await fn();
    } catch {
      await sleep(100);
    }
  }
  throw new Error("gave up");
}

// 4: the return type is not helpful, we can say it returns Promise<Habit[]>
// then we can call loadAll who already verifies that the results are arrays and makes them Habit[]
// async function loadTwo(): Promise<[unknown, unknown]> {
//   const a = await getJson(B + "habits.json");
//   const b = await getJson(B + "habits-broken.json");
//   return [a, b];
// }
async function loadTwo(): Promise<Habit[]> {
  const urls = [B + "habits.json", B + "habits-broken.json"];
  return await loadAll(urls);
}

// 5: The functions attatched to 'abort' event listener are two different references.
// It's better to use a named function
// async function cancellable(signal: AbortSignal) {
//   signal.addEventListener("abort", () => console.log("cleanup"));
//   await sleep(50, signal);
//   signal.removeEventListener("abort", () => console.log("cleanup"));
// }
async function cancellable(signal: AbortSignal) {
  const cleanup = () => console.log("cleanup");
  signal.addEventListener("abort", cleanup);
  await sleep(50, signal);
  signal.removeEventListener("abort", cleanup);
}

// ---- runner ----
console.log(
  "P1 loadAll length:",
  (await loadAll([B + "habits.json", B + "habits-broken.json"])).length,
);

let attempts = 0;
await withRetry(() => {
  attempts++;
  return getJson(B + "nope.json");
}).catch((e) => console.log("P2 attempts:", attempts, (e as Error).message));

console.log("P3 loadTwo:", (await loadTwo()).length);

const c = new AbortController();
await cancellable(c.signal);
c.abort();
console.log("P4 done");
