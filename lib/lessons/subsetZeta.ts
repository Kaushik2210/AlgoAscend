import { defineTopics } from "./define.ts";

export const subsetZeta = defineTopics([
  {
    "id": "sum-over-subsets-zeta-transform",
    "stage": 13,
    "title": "Sum over subsets with the fast zeta transform",
    "objective": "Precompute the sum of weights of all submasks for every feature mask.",
    "prerequisites": "Bitmasks, subset notation, and dynamic programming.",
    "analogy": "A tool pack can take on any ticket whose required tools are inside it. Its total value includes the payouts for all those compatible tickets.",
    "explanation": "Begin with the individual weight of each exact mask. Process one bit at a time. For each mask containing that bit, add the current value for the mask with that bit cleared. In a finished entry, each included weight corresponds to a unique choice of which bits were removed. Using bit passes outside mask iteration keeps every contribution from being counted more than once.",
    "invariant": "After a bit pass, a mask's total includes all choices to remove any of the processed bits, while unprocessed bits still agree with the original mask.",
    "pseudocode": "copy the exact-mask weights\nfor each bit:\n  for each mask that contains the bit:\n    total[mask] += total[mask with bit cleared]\nanswer queries from total",
    "time": "O(b·2^b + q) for b bits and q queries",
    "space": "O(2^b) for the transform table",
    "trace": [
      [
        "Weights [5, 2, 1, 4] for masks 00, 01, 10, 11",
        "Copy them into the total table."
      ],
      [
        "Process the low bit",
        "01 gains 5 and becomes 7. 11 gains 1 and becomes 5."
      ],
      [
        "Process the high bit",
        "10 becomes 6. 11 gains the updated 01 value of 7, making 12."
      ],
      [
        "Read total[11] = 12",
        "All four submasks contribute exactly once."
      ]
    ],
    "misconception": "Putting masks in the outer loop and adding all immediate submasks can count the same weight through several different removal orders.",
    "debug": "Use four weights with the only nonzero weight at mask zero. Every result should equal that one weight.",
    "fill": "Why does the source entry remain unchanged during the current bit pass?",
    "edgeCases": [
      "The empty mask contributes to every query.",
      "Zero bits still gives one valid mask.",
      "Negative weights are included normally."
    ],
    "revision": "How does the invariant distinguish processed bits from the ones still to come?",
    "further": "Reverse the transform with subtraction to recover the original weights.",
    "quiz": {
      "question": "Which weight is excluded from the query for mask 101?",
      "answers": [
        "001",
        "100",
        "011"
      ],
      "correct": 2,
      "feedback": "011 requires the middle bit, which is missing from 101."
    },
    "practice": {
      "title": "Total jobs supported by each toolkit",
      "description": "Each job type has an exact required-tool mask and a signed payout. For each kit, add the payouts of the types whose masks are subsets of it.",
      "format": "Read b q, then 2^b signed weights for masks in numeric order, then q query masks. Print one sum per query.",
      "constraints": "0 ≤ b ≤ 9, 0 ≤ q ≤ 100, absolute weight ≤ 10⁶.",
      "input": "2 4\n5 2 1 4\n0\n1\n2\n3\n",
      "output": "5\n7\n6\n12\n",
      "hints": [
        "Within a pass, update only masks that have the chosen bit set.",
        "Combine each updated mask with its partner that has the chosen bit cleared."
      ]
    },
    code: {
      c: `#include <stdio.h>

int main(void) {
    int bits, q, total[512];
    if (scanf("%d%d", &bits, &q) != 2) return 0;
    int size = 1 << bits;
    for (int mask = 0; mask < size; mask++) scanf("%d", &total[mask]);
    for (int bit = 1; bit < size; bit <<= 1) {
        for (int mask = 0; mask < size; mask++) {
            if (mask & bit) total[mask] += total[mask ^ bit];
        }
    }
    for (int i = 0; i < q; i++) {
        int mask;
        scanf("%d", &mask);
        printf("%d\\n", total[mask]);
    }
    return 0;
}
`,
      python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
bits, q = next(tokens), next(tokens)
size = 1 << bits
total = [next(tokens) for _ in range(size)]
for i in range(bits):
    bit = 1 << i
    for mask in range(size):
        if mask & bit:
            total[mask] += total[mask ^ bit]
for _ in range(q):
    print(total[next(tokens)])
`,
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int bits = in.nextInt(), q = in.nextInt(), size = 1 << bits;
        int[] total = new int[size];
        for (int mask = 0; mask < size; mask++) total[mask] = in.nextInt();
        for (int bit = 1; bit < size; bit <<= 1) {
            for (int mask = 0; mask < size; mask++) {
                if ((mask & bit) != 0) total[mask] += total[mask ^ bit];
            }
        }
        for (int i = 0; i < q; i++) System.out.println(total[in.nextInt()]);
    }
}
`,
    },
  },
]);
