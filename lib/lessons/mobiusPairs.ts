import { defineTopics } from "./define.ts";

export const mobiusPairs = defineTopics([
  {
    "id": "mobius-inversion-coprime-pairs",
    "stage": 10,
    "title": "Counting coprime pairs with Möbius inversion",
    "objective": "Count unordered pairs with greatest common divisor one without testing each pair.",
    "prerequisites": "GCD, divisibility, inclusion-exclusion, and choosing two elements.",
    "analogy": "Count every pair first. Add or subtract corrections for shared divisors until only pairs with no shared factor survive.",
    "explanation": "For each d, exactly floor(n/d) numbers are divisible by d, so choose two of them. Multiply that count by the Möbius value μ(d) and sum over d. Any pair with gcd g now contributes the sum of μ(d) over divisors of g. That sum is one when g = 1 and zero otherwise. Generate μ by setting μ(1) = 1 and subtracting each finalized value from its proper multiples. By the time a number is processed, every proper divisor has updated it.",
    "invariant": "After all smaller divisors have been processed, the computed value μ(d) makes the sum over divisors of d equal to zero whenever d exceeds one.",
    "pseudocode": "mu[1] = 1\nfor d in 1..n:\n  for proper multiple m of d: mu[m] -= mu[d]\nanswer = sum over d of mu[d] * choose(floor(n/d), 2)",
    "time": "O(n log n) from the sum of multiple counts",
    "space": "O(n) for the Möbius table",
    "trace": [
      [
        "n = 4 gives six unordered pairs",
        "Start with the d = 1 contribution of +6."
      ],
      [
        "d = 2 contributes −1",
        "The two multiples 2 and 4 create one pair with a shared factor."
      ],
      [
        "d = 3 and d = 4 contribute zero",
        "Neither has two multiples up to 4. The final count is 5."
      ]
    ],
    "misconception": "Subtracting pairs for each prime without accounting for their overlaps can remove the same pair twice.",
    "debug": "At n = 12, the pair (6,12) is initially counted, then subtracted for 2 and 3 and added back for 6. Its net contribution is zero.",
    "fill": "How many unordered pairs can be made from k multiples of a divisor?",
    "edgeCases": [
      "With n = 1 there is no pair of distinct numbers.",
      "Use 64-bit arithmetic for combinations and the answer.",
      "A divisor whose square divides a candidate can lead to a zero Möbius value."
    ],
    "revision": "Why does the contribution depend only on the gcd of a pair?",
    "further": "Replace floor(n/d) with a frequency sum over multiples to count coprime pairs in an arbitrary multiset.",
    "quiz": {
      "question": "What is the total contribution of a pair with gcd 6 across divisors 1, 2, 3, and 6?",
      "answers": [
        "−1",
        "0",
        "1"
      ],
      "correct": 1,
      "feedback": "The corresponding weights are 1, −1, −1, and 1. They sum to zero."
    },
    "practice": {
      "title": "Count coprime pairs in a numbered set",
      "description": "Among the numbers 1 through n, count pairs a < b whose greatest common divisor is one.",
      "format": "Read n. Print the number of unordered coprime pairs.",
      "constraints": "1 ≤ n ≤ 100000.",
      "input": "4\n",
      "output": "5\n",
      "hints": [
        "Count pairs whose two members are both divisible by d using combinations.",
        "For each pair, sum contributions over divisors of its gcd."
      ]
    },
    code: {
      c: `#include <stdio.h>

int main(void) {
    int n;
    static int mobius[100001];
    if (scanf("%d", &n) != 1) return 0;
    mobius[1] = 1;
    long long answer = 0;
    for (int divisor = 1; divisor <= n; divisor++) {
        if (mobius[divisor] == 0) continue;
        long long count = n / divisor;
        answer += mobius[divisor] * (count * (count - 1) / 2);
        for (int multiple = divisor * 2; multiple <= n; multiple += divisor) {
            mobius[multiple] -= mobius[divisor];
        }
    }
    printf("%lld\\n", answer);
    return 0;
}
`,
      python: `n = int(input())
mobius = [0] * (n + 1)
mobius[1] = 1
answer = 0
for divisor in range(1, n + 1):
    weight = mobius[divisor]
    if weight == 0:
        continue
    count = n // divisor
    answer += weight * (count * (count - 1) // 2)
    for multiple in range(2 * divisor, n + 1, divisor):
        mobius[multiple] -= weight
print(answer)
`,
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] mobius = new int[n + 1];
        mobius[1] = 1;
        long answer = 0;
        for (int divisor = 1; divisor <= n; divisor++) {
            int weight = mobius[divisor];
            if (weight == 0) continue;
            long count = n / divisor;
            answer += weight * (count * (count - 1) / 2);
            for (int multiple = 2 * divisor; multiple <= n; multiple += divisor) {
                mobius[multiple] -= weight;
            }
        }
        System.out.println(answer);
    }
}
`,
    },
  },
]);
