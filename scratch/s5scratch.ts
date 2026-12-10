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
  const res = await fetch("http://localhost:5173/nope.json");
  console.log("ok", res.status);
} catch {
  console.log("caught");
}
