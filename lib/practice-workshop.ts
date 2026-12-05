export type Candidate = "empty" | "nonempty";

export function compareSubarrays(values: number[], version: Candidate) {
  let expected = -Infinity;
  for (let left = 0; left < values.length; left++) {
    let total = 0;
    for (let right = left; right < values.length; right++) {
      total += values[right];
      expected = Math.max(expected, total);
    }
  }

  let ending = 0;
  let actual = version === "empty" ? 0 : -Infinity;
  for (const value of values) {
    ending = Math.max(value, ending + value);
    actual = Math.max(actual, ending);
  }
  return { expected, actual };
}

export function stressSubarrays(seed: number, candidate: Candidate) {
  let state = seed >>> 0;
  function random(maximum: number) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor(state / 4294967296 * maximum);
  }
  for (let checked = 1; checked <= 50; checked++) {
    const values = Array.from({ length: 1 + random(12) }, () => random(19) - 9);
    const result = compareSubarrays(values, candidate);
    if (result.actual !== result.expected) return { checked, counterexample: { values, ...result } };
  }
  return { checked:50, counterexample:null };
}
