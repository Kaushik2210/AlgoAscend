import { defineTopics } from "./define.ts";

export const interviewRowSortedRank = defineTopics([
  {
    "id": "kth-value-in-row-sorted-grids",
    "stage": 14,
    "minutes": 30,
    "title": "Coding mock: kth value in a row-sorted grid",
    "objective": "Binary search a value threshold using upper bounds within rows.",
    "prerequisites": "Binary search and duplicates in sorted arrays.",
    "analogy": "Ask each sorted shelf how many price tags are at most a proposed price. Stop at the first price with enough tags.",
    "explanation": "For a candidate x, count values at most x by finding an upper bound in every row. This count never decreases as x grows. Binary search for the smallest x whose count is at least k. Columns can be in any order.",
    "invariant": "The kth value is the first threshold with at least k grid entries at or below it. Duplicates contribute separately, so the count can jump past k. Each iteration keeps the smallest qualifying threshold in the search interval.",
    "pseudocode": "lo = smallest row start, hi = largest row end\nwhile lo < hi:\n  mid = lo + floor((hi−lo)/2)\n  count = sum(upper_bound(row, mid))\n  if count >= k: hi = mid\n  else: lo = mid + 1\nreturn lo",
    "time": "O(r × c + r log(c + 1) log(U + 1)) for U distinct integer thresholds in the search interval",
    "space": "O(r × c) to store the grid, excluding input buffering",
    "trace": [
      [
        "Rows [−4, 2, 9] and [−1, 2, 2], k = 4",
        "Columns need not be sorted."
      ],
      [
        "Threshold 1 counts 2 values",
        "Only −4 and −1 qualify."
      ],
      [
        "Threshold 2 counts 5 values",
        "The count jumps over 4, making 2 the smallest qualifying threshold."
      ]
    ],
    "misconception": "Searching for a threshold with count exactly k can fail when repeated values straddle rank k.",
    "debug": "Use two all-equal rows and a middle rank. Every rank should return their common value.",
    "fill": "Why do we count values equal to the threshold?",
    "edgeCases": [
      "A grid may have one row or one column.",
      "The first and last ranks return the global minimum and maximum.",
      "A range covering negative and positive extremes needs a wide midpoint calculation."
    ],
    "revision": "During the mock, state the monotone predicate before writing either binary search.",
    "further": "Compare heap merging when k is small compared with the total number of values.",
    "quiz": {
      "question": "What is the fourth smallest value in the trace?",
      "answers": [
        "−1",
        "2",
        "9"
      ],
      "correct": 1,
      "feedback": "Exactly two values are below 2, and three more are equal to 2."
    },
    "practice": {
      "title": "Find a ranked shelf price",
      "description": "Find the kth smallest value across a matrix whose rows are sorted in nondecreasing order. Count duplicates separately. Columns have no sorting guarantee.",
      "format": "Read rows, columns and k, then the matrix. Print the kth value.",
      "constraints": "1 ≤ rows, columns ≤ 200, 1 ≤ k ≤ rows × columns, and values are in [−2×10⁹, 2×10⁹].",
      "input": "2 3 4\n-4 2 9\n-1 2 2\n",
      "output": "2\n",
      "hints": [
        "Search possible values rather than positions.",
        "Use an upper bound to count entries at most a value.",
        "Look for the first threshold whose count reaches or exceeds k."
      ]
    },
    "code": {
      "c": `#include <stdio.h>

static int grid[200][200];

static int upper_bound(const int *row, int length, long long value) {
    int lo = 0, hi = length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (row[mid] <= value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    int rows, cols, k;
    if (scanf("%d%d%d", &rows, &cols, &k) != 3) return 0;
    long long lo = 2000000000LL, hi = -2000000000LL;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) scanf("%d", &grid[r][c]);
        if (grid[r][0] < lo) lo = grid[r][0];
        if (grid[r][cols - 1] > hi) hi = grid[r][cols - 1];
    }
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        int count = 0;
        for (int r = 0; r < rows; r++) count += upper_bound(grid[r], cols, mid);
        if (count >= k) hi = mid;
        else lo = mid + 1;
    }
    printf("%lld\\n", lo);
    return 0;
}`,
      "python": `import sys
from bisect import bisect_right

it = iter(map(int, sys.stdin.buffer.read().split()))
rows, cols, k = next(it), next(it), next(it)
grid = [[next(it) for _ in range(cols)] for _ in range(rows)]
lo, hi = min(r[0] for r in grid), max(r[-1] for r in grid)
while lo < hi:
    mid = (lo + hi) // 2
    if sum(bisect_right(row, mid) for row in grid) >= k:
        hi = mid
    else:
        lo = mid + 1
print(lo)`,
      "java": `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    static int upperBound(int[] row, long value) {
        int lo = 0, hi = row.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (row[mid] <= value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int rows = in.nextInt(), cols = in.nextInt(), k = in.nextInt();
        int[][] grid = new int[rows][cols];
        long lo = Long.MAX_VALUE, hi = Long.MIN_VALUE;
        for (int[] row : grid) {
            for (int c = 0; c < cols; c++) row[c] = in.nextInt();
            lo = Math.min(lo, row[0]);
            hi = Math.max(hi, row[cols - 1]);
        }
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            int count = 0;
            for (int[] row : grid) count += upperBound(row, mid);
            if (count >= k) hi = mid;
            else lo = mid + 1;
        }
        System.out.println(lo);
    }
}`
    }
  }
]);
