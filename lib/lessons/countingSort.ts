import { defineTopics } from "./define.ts";

export const countingSort = defineTopics([
  {
    "id": "stable-counting-sort",
    "stage": 4,
    "title": "Stable counting sort for records",
    "objective": "Sort records with small integer keys while preserving the order of equal keys.",
    "prerequisites": "Arrays, frequency counts, and prefix sums.",
    "analogy": "Reserve a row of seats for each class year. Hand out seats from left to right as students arrive.",
    "explanation": "Count records by key, then take exclusive prefix sums of those counts. The number of records with smaller keys is the start of a key's output block. Read the original records from left to right and place each payload in its block's next free slot. Advancing that slot preserves the input order among records with identical keys.",
    "invariant": "Each block has the right size. Its occupied prefix contains exactly the payloads of that key already scanned, in their original order.",
    "pseudocode": "count each key\nconvert counts to exclusive prefix starts\nfor (key, payload) in input order:\n  output[next[key]] = payload\n  next[key] += 1",
    "time": "O(n + k) for n records and k possible keys",
    "space": "O(n + k) for output, input records, and block positions",
    "trace": [
      [
        "Input (2,41), (0,17), (2,30), (1,22)",
        "The key controls placement. Payloads let you see whether equal keys retain their order."
      ],
      [
        "Counts [1, 1, 2]",
        "Keys 0 and 1 reserve one slot each. Key 2 reserves two slots."
      ],
      [
        "Block starts [0, 1, 2]",
        "Two smaller-key records come before key 2."
      ],
      [
        "Output 17, 22, 41, 30",
        "The payload 41 still comes before 30 because their keys match."
      ]
    ],
    "misconception": "Reconstructing the output from counts alone loses the payloads and their order.",
    "debug": "Use equal keys with descending payloads to detect an accidental secondary sort.",
    "fill": "What does next[key] hold immediately before placing a record?",
    "edgeCases": [
      "An empty input prints a blank line.",
      "A missing key reserves a block of size zero.",
      "The maximum key is included."
    ],
    "revision": "How would the traversal direction change if you started at the end of each block?",
    "further": "Use this stable block placement as the inner pass of radix sort.",
    "quiz": {
      "question": "How many slots come before the block for key 2 with counts [2, 3, 5]?",
      "answers": [
        "3",
        "5",
        "10"
      ],
      "correct": 1,
      "feedback": "The block starts after the two key-0 records and the three key-1 records."
    },
    "practice": {
      "title": "Arrange museum tickets by time slot",
      "description": "Group tickets in ascending time-slot order and keep the arrival order within each slot.",
      "format": "Read n and maximum key k, then n pairs key payload. Print payloads on one line, separated by spaces.",
      "constraints": "0 ≤ n ≤ 5000, 0 ≤ key ≤ k ≤ 1000, absolute payload ≤ 10⁹.",
      "input": "4 2\n2 41\n0 17\n2 30\n1 22\n",
      "output": "17 22 41 30\n",
      "hints": [
        "Count tickets with every key, including keys absent from the input.",
        "The first position for a key equals the total count of strictly smaller keys."
      ]
    },
    code: {
      c: `#include <stdio.h>

int main(void) {
    int n, k, key[5000], payload[5000], out[5000], next[1001] = {0};
    if (scanf("%d%d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d%d", &key[i], &payload[i]);
        next[key[i]]++;
    }
    int position = 0;
    for (int slot = 0; slot <= k; slot++) {
        int count = next[slot];
        next[slot] = position;
        position += count;
    }
    for (int i = 0; i < n; i++) out[next[key[i]]++] = payload[i];
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", out[i]);
    puts("");
    return 0;
}
`,
      python: `n, k = map(int, input().split())
records = [tuple(map(int, input().split())) for _ in range(n)]
positions = [0] * (k + 1)
for key, _ in records:
    positions[key] += 1
start = 0
for key, count in enumerate(positions):
    positions[key] = start
    start += count
out = [0] * n
for key, payload in records:
    out[positions[key]] = payload
    positions[key] += 1
print(*out)
`,
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt();
        int[] keys = new int[n], payloads = new int[n], out = new int[n], next = new int[k + 1];
        for (int i = 0; i < n; i++) {
            keys[i] = in.nextInt();
            payloads[i] = in.nextInt();
            next[keys[i]]++;
        }
        int position = 0;
        for (int key = 0; key <= k; key++) {
            int count = next[key];
            next[key] = position;
            position += count;
        }
        for (int i = 0; i < n; i++) out[next[keys[i]]++] = payloads[i];
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) line.append(' ');
            line.append(out[i]);
        }
        System.out.println(line);
    }
}
`,
    },
  },
]);
