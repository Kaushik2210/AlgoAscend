import { defineTopics } from "./define.ts";

export const intervalPartition = defineTopics([
  {
    "id": "minimum-rooms-interval-partitioning",
    "stage": 8,
    "title": "Interval partitioning and minimum rooms",
    "objective": "Find the fewest rooms that can host every request.",
    "prerequisites": "Sorting, half-open intervals, and sweep-line events.",
    "analogy": "A classroom is available again at the moment its session ends. Track how many doors must be open at once.",
    "explanation": "The largest number of simultaneous reservations gives a lower bound on the rooms needed. That bound is achievable by reusing any room freed before the next start, opening another only when every existing room is occupied. To count rooms without building an assignment, sort start times and end times separately and merge the two timelines. A tied end is processed before a start because intervals are half-open.",
    "invariant": "After each event, the active counter equals the number of reservations whose start has been processed and whose end is still pending.",
    "pseudocode": "sort all starts and all ends\nwhile starts remain:\n  if next end <= next start: active -= 1; advance end\n  else: active += 1; update peak; advance start\nreturn peak",
    "time": "O(n log n) for sorting, followed by an O(n) sweep",
    "space": "O(n) for the two sorted timelines",
    "trace": [
      [
        "Bookings [1,4), [2,5), [4,7)",
        "Sort starts [1,2,4] and ends [4,5,7]."
      ],
      [
        "At time 2, two rooms are busy",
        "Both the first and second bookings are active."
      ],
      [
        "At time 4, finish [1,4) first",
        "The third booking can reuse its room immediately. The peak remains 2."
      ]
    ],
    "misconception": "Counting a start before a tied end temporarily allocates a room that can already be reused.",
    "debug": "A chain of touching reservations should need one room.",
    "fill": "Which of two equal event times comes first for half-open reservations?",
    "edgeCases": [
      "The empty schedule needs zero rooms.",
      "Identical nonempty intervals all overlap.",
      "Negative times sort normally."
    ],
    "revision": "Why does opening another room prove a matching lower bound at that instant?",
    "further": "Use a min-heap of room release times and carry room IDs to produce a complete assignment.",
    "quiz": {
      "question": "How many rooms are needed for [0,3), [1,3), and [3,6)?",
      "answers": [
        "1",
        "2",
        "3"
      ],
      "correct": 1,
      "feedback": "The first two reservations overlap. Both release their rooms before the third begins."
    },
    "practice": {
      "title": "Find the minimum workshop room count",
      "description": "Determine how many rooms are needed to hold every booking.",
      "format": "Read n, then n pairs start end. Each reservation is [start, end). Print the minimum rooms.",
      "constraints": "0 ≤ n ≤ 5000, −10⁹ ≤ start < end ≤ 10⁹.",
      "input": "3\n1 4\n2 5\n4 7\n",
      "output": "2\n",
      "hints": [
        "Only the active count is needed, so sort the two types of times separately.",
        "Handle tied end times first."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <stdlib.h>

static int compare(const void *left, const void *right) {
    int a = *(const int *)left, b = *(const int *)right;
    return (a > b) - (a < b);
}

int main(void) {
    int n, starts[5000], ends[5000];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d%d", &starts[i], &ends[i]);
    qsort(starts, n, sizeof(starts[0]), compare);
    qsort(ends, n, sizeof(ends[0]), compare);
    int active = 0, peak = 0, end = 0;
    for (int i = 0; i < n; i++) {
        while (end < n && ends[end] <= starts[i]) {
            active--;
            end++;
        }
        active++;
        if (active > peak) peak = active;
    }
    printf("%d\\n", peak);
    return 0;
}
`,
      python: `n = int(input())
starts, ends = [], []
for _ in range(n):
    start, end = map(int, input().split())
    starts.append(start)
    ends.append(end)
starts.sort()
ends.sort()
active = peak = end = 0
for start in starts:
    while end < n and ends[end] <= start:
        active -= 1
        end += 1
    active += 1
    peak = max(peak, active)
print(peak)
`,
      java: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = in.nextInt();
            ends[i] = in.nextInt();
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int active = 0, peak = 0, end = 0;
        for (int start : starts) {
            while (end < n && ends[end] <= start) {
                active--;
                end++;
            }
            peak = Math.max(peak, ++active);
        }
        System.out.println(peak);
    }
}
`,
    },
  },
]);
