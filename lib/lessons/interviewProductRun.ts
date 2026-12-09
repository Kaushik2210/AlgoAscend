import { defineTopics } from "./define.ts";

export const interviewProductRun = defineTopics([{
  id: "maximum-product-subarray-with-signs",
  stage: 14,
  title: "Interview drill: maximum product of a contiguous subarray",
  objective: "Keep both extremes when a sign change can reverse the order of candidates.",
  prerequisites: "Contiguous subarrays, max and min recurrences, and signed multiplication.",
  analogy: "A sequence of scaling steps can flip a large negative value into a large positive value when the next multiplier is negative.",
  explanation: "Maintain the largest and smallest products of all nonempty subarrays that end at the previous element. On reading x you can start at x or extend a previous subarray. Multiplying by x preserves the order when x is positive, reverses it when negative, and makes both extremes zero when x is zero. Compare x with both extended extremes. Track the largest ending product seen anywhere.",
  invariant: "After processing position i, high and low are the largest and smallest products ending exactly at i. Each ending subarray either starts at i or extends one ending at i−1, and multiplying by a fixed value needs only the old extremes. The global maximum includes all possible end positions.",
  pseudocode: "high = low = best = first value\nfor each later value x:\n  extendedHigh = high * x\n  extendedLow = low * x\n  high = max(x, extendedHigh, extendedLow)\n  low = min(x, extendedHigh, extendedLow)\n  best = max(best, high)\nreturn best",
  time: "O(n) for one scan",
  space: "O(1) for the DP state, excluding input buffering",
  trace: [
    ["Start with −2: high = −2, low = −2", "There is only one nonempty ending subarray."],
    ["Read 3: high = 3, low = −6", "Starting at 3 gives the largest ending product. Extending the previous subarray gives the smallest."],
    ["Read −4: high = 24, low = −12", "A negative multiplier turns the old low into the new high."],
    ["Read 0: high = 0, low = 0", "Every product ending at zero is zero. The best product anywhere remains 24."],
  ],
  misconception: "A maximum-only recurrence can discard the negative product that a later negative turns into the answer.",
  debug: "On [−2, 3, −4], expect 24. If you see 3, check whether you carried the previous low.",
  fill: "Why should both products be computed before either old extreme is overwritten?",
  edgeCases: ["A single negative element is the answer when it is the only element.", "Zero resets the ending states and may itself be optimal.", "Products may require a signed 64-bit integer."],
  revision: "State what each ending quantity represents before introducing the global best.",
  further: "Track a start index for each extreme to return the optimal interval as well as its product.",
  quiz: {
    question: "Which previous state can become the largest extended product when the next value is negative?",
    answers: ["The smallest ending product", "The global best product", "The longest ending subarray"],
    correct: 0,
    feedback: "Multiplication by a negative reverses order, making the old minimum the new maximum among extensions.",
  },
  practice: {
    title: "Find the strongest multiplier run",
    description: "Return the maximum product over all nonempty contiguous subarrays. Values may be negative or zero.",
    format: "Read n followed by n integers. Print the maximum product.",
    constraints: "1 ≤ n ≤ 50,000. Absolute values are at most 1,000,000,000. The product of every contiguous subarray fits in a signed 64-bit integer.",
    input: "4\n-2 3 -4 0\n",
    output: "24\n",
    hints: ["A candidate ending at the next position starts there or extends a candidate ending one position earlier.", "A negative number exchanges the order of the previous products.", "Initialize from the first input so the empty subarray cannot win."],
  },
  code: {
    c: `#include <stdio.h>

static long long max(long long a, long long b) { return a > b ? a : b; }
static long long min(long long a, long long b) { return a < b ? a : b; }

int main(void) {
    int n;
    long long high;
    if (scanf("%d%lld", &n, &high) != 2) return 0;
    long long low = high, best = high;
    for (int i = 1; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        long long extended_high = high * x, extended_low = low * x;
        high = max(x, max(extended_high, extended_low));
        low = min(x, min(extended_high, extended_low));
        best = max(best, high);
    }
    printf("%lld\\n", best);
    return 0;
}`,
    python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
high = low = best = next(tokens)
for _ in range(n - 1):
    x = next(tokens)
    extended_high, extended_low = high * x, low * x
    high = max(x, extended_high, extended_low)
    low = min(x, extended_high, extended_low)
    best = max(best, high)
print(best)`,
    java: `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int n = in.nextInt();
        long high = in.nextLong(), low = high, best = high;
        for (int i = 1; i < n; i++) {
            long x = in.nextLong();
            long extendedHigh = high * x, extendedLow = low * x;
            high = Math.max(x, Math.max(extendedHigh, extendedLow));
            low = Math.min(x, Math.min(extendedHigh, extendedLow));
            best = Math.max(best, high);
        }
        System.out.println(best);
    }
}`,
  },
}]);
