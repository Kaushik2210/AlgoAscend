import { defineTopics } from "./define.ts";

export const radixSort = defineTopics([
  {
    "id": "least-significant-digit-radix-sort",
    "stage": 4,
    "title": "Radix sorting one digit at a time",
    "objective": "Use stable digit passes to sort nonnegative integers.",
    "prerequisites": "Decimal place values and stable counting sort.",
    "analogy": "First file packages by the last digit of their routing code. Refile by the next digit while keeping the order inside each bin.",
    "explanation": "Start with the ones digit and apply stable counting sort by the current digit. Advance to tens, hundreds, and so on. When two values tie on the current digit, stability preserves their existing order by the lower digits. After processing the highest occupied place, the entire numbers are in order. The reference uses a wide place-value counter to avoid overflow after the billions pass.",
    "invariant": "After processing a place p, the array is sorted by the digits from that place down to the ones place.",
    "pseudocode": "find the maximum value\nfor each decimal place from ones up to its highest digit:\n  stable counting sort by (value / place) mod 10",
    "time": "O(d(n + 10)) for d decimal places",
    "space": "O(n + 10) for the stable output buffer and digit counts",
    "trace": [
      [
        "Input 31, 14, 12, 3",
        "Three values have two digits. Treat 3 as 03."
      ],
      [
        "Ones pass gives 31, 12, 3, 14",
        "The current order follows ones digits 1, 2, 3, 4."
      ],
      [
        "Tens pass gives 3, 12, 14, 31",
        "12 keeps its lead over 14 in the tens-1 block."
      ]
    ],
    "misconception": "An unstable later pass can undo the order established by earlier digits.",
    "debug": "Trace 12 and 14. Their tens digits tie, so the tens pass must retain their ones-digit order.",
    "fill": "What is the digit at place 100 in the number 9472?",
    "edgeCases": [
      "Zero values can remain in their original slots when all values are zero.",
      "Repeated values must remain present.",
      "The place counter must handle the step beyond the largest value."
    ],
    "revision": "Why is an unstable digit sort enough to break least-significant-digit radix sort?",
    "further": "Try base 256 to process eight binary bits per pass.",
    "quiz": {
      "question": "After the ones pass [22, 14, 15], what order should the tens pass produce?",
      "answers": [
        "22, 14, 15",
        "15, 14, 22",
        "14, 15, 22"
      ],
      "correct": 2,
      "feedback": "14 and 15 have equal tens digits. The stable pass keeps them in their prior order."
    },
    "practice": {
      "title": "Sort parcel numbers by decimal digits",
      "description": "Print parcel numbers in ascending numeric order using stable decimal digit passes.",
      "format": "Read n, then n nonnegative integers. Print them sorted on one line.",
      "constraints": "0 ≤ n ≤ 5000, values are at most 10⁹.",
      "input": "4\n31 14 12 3\n",
      "output": "3 12 14 31\n",
      "hints": [
        "Extract the digit with (value / place) mod 10, using integer division.",
        "Use a fresh counting table per pass and preserve order within each digit."
      ]
    },
    code: {
      c: `#include <stdio.h>

int main(void) {
    int n, values[5000], output[5000], maximum = 0;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &values[i]);
        if (values[i] > maximum) maximum = values[i];
    }
    for (long long place = 1; place <= maximum; place *= 10) {
        int end[10] = {0};
        for (int i = 0; i < n; i++) end[(values[i] / place) % 10]++;
        for (int d = 1; d < 10; d++) end[d] += end[d - 1];
        for (int i = n - 1; i >= 0; i--) {
            int digit = (int)((values[i] / place) % 10);
            output[--end[digit]] = values[i];
        }
        for (int i = 0; i < n; i++) values[i] = output[i];
    }
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", values[i]);
    puts("");
    return 0;
}
`,
      python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
values = [next(tokens) for _ in range(n)]
maximum = max(values, default=0)
place = 1
while place <= maximum:
    buckets = [[] for _ in range(10)]
    for value in values:
        buckets[value // place % 10].append(value)
    values = [value for bucket in buckets for value in bucket]
    place *= 10
print(*values)
`,
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), maximum = 0;
        int[] values = new int[n], output = new int[n];
        for (int i = 0; i < n; i++) {
            values[i] = in.nextInt();
            maximum = Math.max(maximum, values[i]);
        }
        for (long place = 1; place <= maximum; place *= 10) {
            int[] end = new int[10];
            for (int value : values) end[(int)(value / place % 10)]++;
            for (int digit = 1; digit < 10; digit++) end[digit] += end[digit - 1];
            for (int i = n - 1; i >= 0; i--) {
                int digit = (int)(values[i] / place % 10);
                output[--end[digit]] = values[i];
            }
            int[] previous = values;
            values = output;
            output = previous;
        }
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) line.append(' ');
            line.append(values[i]);
        }
        System.out.println(line);
    }
}
`,
    },
  },
]);
