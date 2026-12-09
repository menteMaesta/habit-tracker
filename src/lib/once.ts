export function once<A extends unknown[], R>(
  fn: (...args: A) => R,
): (...args: A) => R {
  let ran = false;
  let result: R;
  const f = (...args: A) => {
    if (ran) return result;
    ran = true;
    result = fn(...args);
    return result;
  };
  return f;
}
