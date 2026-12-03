import { defineTopics } from "./define.ts";

export const weightedIntervalDp = defineTopics([
  {
    "id": "weighted-interval-scheduling-dp",
    "stage": 9,
    "title": "Weighted interval scheduling with dynamic programming",
    "objective": "Choose compatible jobs with maximum total value.",
    "prerequisites": "Half-open intervals, binary search, and prefix DP states.",
    "analogy": "A studio can run one recording at a time. The schedule with the most sessions can earn less than one especially valuable booking.",
    "explanation": "Sort jobs by end time and let best[i] be the greatest reward from the first i jobs. For the last job in that prefix, either skip it and keep best[i − 1], or take it and add its reward to the best prefix ending no later than its start. Use binary search on the preceding end times to find the number of compatible earlier jobs. Half-open intervals let a job start as soon as another ends.",
    "invariant": "When best[i] is filled, both prefixes it may read already hold optimal rewards. Taking and skipping the final job account for all feasible solutions for that prefix.",
    "pseudocode": "sort by ending time\nbest[0] = 0\nfor job i in finish-time order:\n  p = number of earlier jobs ending at or before start[i]\n  best[i + 1] = max(best[i], reward[i] + best[p])",
    "time": "O(n log n) for sorting and one binary search per job",
    "space": "O(n) for sorted jobs and the DP table",
    "trace": [
      [
        "Jobs [0,2) for 4, [2,4) for 4, [0,4) for 10, [4,6) for 3",
        "The first two can be combined, but the long job pays more than both."
      ],
      [
        "Finish time 2 gives best = 4",
        "Choose the only job that has finished by time 2."
      ],
      [
        "Finish time 4 gives best = 10",
        "A pair of short jobs pays 8. The long job pays 10, regardless of the order of the tied ends."
      ],
      [
        "Finish time 6 gives best = 13",
        "Add 3 to the best reward from jobs that end at or before 4."
      ]
    ],
    "misconception": "Using earliest finish as the final selection rule ignores large rewards.",
    "debug": "Use one high-reward job that blocks two low-reward compatible jobs.",
    "fill": "Which previously computed DP prefix may be combined with taking the current job?",
    "edgeCases": [
      "Return zero when the schedule is empty.",
      "Skipping every negative-reward job is valid.",
      "The total reward may require 64 bits."
    ],
    "revision": "Why does binary search return a prefix length even when several jobs share an end time?",
    "further": "Store the winning take or skip decision for each state and reconstruct an optimal schedule.",
    "quiz": {
      "question": "A job starts at 4 and pays 7. Earlier end times are [2, 4, 6], and best[2] is 9. What is the take value?",
      "answers": [
        "7",
        "9",
        "16"
      ],
      "correct": 2,
      "feedback": "Two earlier jobs end at or before 4, so this branch uses 7 + best[2]."
    },
    "practice": {
      "title": "Maximize studio booking revenue",
      "description": "Choose nonoverlapping bookings to maximize their total reward.",
      "format": "Read n, then n triples start end reward. Bookings are half-open. You may choose no jobs. Print the maximum reward.",
      "constraints": "0 ≤ n ≤ 5000, −10⁹ ≤ start < end ≤ 10⁹, absolute reward ≤ 10⁹.",
      "input": "4\n0 2 4\n2 4 4\n0 4 10\n4 6 3\n",
      "output": "13\n",
      "hints": [
        "Sort by finish time and split on whether the last job is taken.",
        "The compatible prefix includes end times equal to the current start."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int start, end, reward; } Job;

static int compare(const void *left, const void *right) {
    int a = ((const Job *)left)->end, b = ((const Job *)right)->end;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    Job jobs[5000];
    long long best[5001] = {0};
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d%d%d", &jobs[i].start, &jobs[i].end, &jobs[i].reward);
    qsort(jobs, n, sizeof(jobs[0]), compare);
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = i;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (jobs[mid].end <= jobs[i].start) lo = mid + 1;
            else hi = mid;
        }
        long long take = best[lo] + jobs[i].reward;
        best[i + 1] = take > best[i] ? take : best[i];
    }
    printf("%lld\\n", best[n]);
    return 0;
}
`,
      python: `from bisect import bisect_right

n = int(input())
jobs = [tuple(map(int, input().split())) for _ in range(n)]
jobs.sort(key=lambda job: job[1])
ends = [end for _, end, _ in jobs]
best = [0] * (n + 1)
for i, (start, _, reward) in enumerate(jobs):
    compatible = bisect_right(ends, start, 0, i)
    best[i + 1] = max(best[i], best[compatible] + reward)
print(best[n])
`,
      java: `import java.util.Arrays;
import java.util.Comparator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[][] jobs = new int[n][3];
        for (int[] job : jobs) {
            for (int j = 0; j < 3; j++) job[j] = in.nextInt();
        }
        Arrays.sort(jobs, Comparator.comparingInt(job -> job[1]));
        long[] best = new long[n + 1];
        for (int i = 0; i < n; i++) {
            int lo = 0, hi = i;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (jobs[mid][1] <= jobs[i][0]) lo = mid + 1;
                else hi = mid;
            }
            best[i + 1] = Math.max(best[i], best[lo] + jobs[i][2]);
        }
        System.out.println(best[n]);
    }
}
`,
    },
  },
]);
