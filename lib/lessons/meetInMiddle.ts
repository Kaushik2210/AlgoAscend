import { defineTopics } from "./define.ts";

export const meetInMiddle = defineTopics([
  {
    "id": "meet-in-the-middle",
    "stage": 4,
    "title": "Meet in the middle for subset sums",
    "objective": "Count exact subset sums by pairing two smaller enumerations.",
    "prerequisites": "Subsets, sorting, and binary search bounds.",
    "analogy": "Split a long order into two baskets. Record possible totals for each basket, then pair totals that add up to the requested amount.",
    "explanation": "Split the input by index. Enumerate every subset sum of each half, including zero for its empty subset. Sort the right sums. For each left sum x, count all right sums equal to target−x with the difference between upper and lower bounds. Repeated sums are preserved because different index subsets count separately.",
    "invariant": "Every subset of the full array has exactly one left-half choice and one right-half choice. A pair qualifies exactly when their sums add to the target.",
    "pseudocode": "left = all subset sums of first half\nright = sorted subset sums of second half\nanswer = 0\nfor each sum x in left:\n  answer += upper_bound(right,target−x) − lower_bound(right,target−x)\nprint answer",
    "time": "O(n × 2^ceil(n/2)) using comparison sorting and binary searches",
    "space": "O(2^ceil(n/2)) for the half-sum lists",
    "trace": [
      [
        "Values [1,2,2], target 3",
        "Split into [1] and [2,2]."
      ],
      [
        "Left sums [0,1]",
        "Both left choices use different sets of indices."
      ],
      [
        "Right sums [0,2,2,4]",
        "The total two is produced by either one of its two positions."
      ],
      [
        "Left sum 1 pairs with two right sums of 2",
        "The answer is two distinct index subsets."
      ]
    ],
    "misconception": "Treating sums as a set drops multiplicity and can undercount when equal values or zeros are present.",
    "debug": "Use three zeros with target zero. All eight subsets qualify.",
    "fill": "For left sum x, which complement should be searched for?",
    "edgeCases": [
      "The empty subset is included.",
      "Negative values need no special cases.",
      "Binary search returns zero matches if the complement is absent."
    ],
    "revision": "Why does dividing the input in half substantially reduce the exponential work?",
    "further": "Sort both lists and replace repeated binary searches with a two-pointer sweep that groups equal totals.",
    "quiz": {
      "question": "The two halves produce left sum 4 and target is 10. Which right total is needed?",
      "answers": [
        "4",
        "6",
        "14"
      ],
      "correct": 1,
      "feedback": "A valid pair adds to ten, so the complement is ten minus four."
    },
    "practice": {
      "title": "Count exact load combinations",
      "description": "Count index subsets with sum equal to the given target.",
      "format": "Read n target, then n signed values. Print the number of qualifying subsets, including the empty subset when applicable.",
      "constraints": "0 ≤ n ≤ 30, |value| ≤ 10⁶, and |target| ≤ 3×10⁷.",
      "input": "3 3\n1 2 2\n",
      "output": "2\n",
      "hints": [
        "Build sums by keeping every old sum and adding one new copy offset by the next value.",
        "The difference between two search bounds counts repeated complements."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <stdlib.h>
static int values[30], left_sums[32768], right_sums[32768];
static int build(int *sums, const int *data, int n) {
    int size = 1;
    sums[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < size; j++) sums[size + j] = sums[j] + data[i];
        size *= 2;
    }
    return size;
}
static int compare(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}
static int bound(int size, int key, int upper) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2, value = right_sums[mid];
        if (value < key || (upper && value == key)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
int main(void) {
    int n, target;
    if (scanf("%d%d", &n, &target) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &values[i]);
    int left_count = build(left_sums, values, n / 2);
    int right_count = build(right_sums, values + n / 2, n - n / 2);
    qsort(right_sums, (size_t)right_count, sizeof(int), compare);
    long long total = 0;
    for (int i = 0; i < left_count; i++) {
        int wanted = target - left_sums[i];
        total += bound(right_count, wanted, 1) - bound(right_count, wanted, 0);
    }
    printf("%lld\\n", total);
    return 0;
}`,
      python: `from bisect import bisect_left, bisect_right
import sys
n, target, *values = map(int, sys.stdin.read().split())

def sums(part):
    result = [0]
    for value in part:
        result += [partial + value for partial in result]
    return result

left = sums(values[:n // 2])
right = sorted(sums(values[n // 2:]))
print(sum(bisect_right(right, target - x) - bisect_left(right, target - x) for x in left))`,
      java: `import java.util.Arrays;
import java.util.Scanner;
class Main {
    static int[] sums(int[] values, int from, int end) {
        int[] result = new int[1 << (end - from)];
        int size = 1;
        for (int i = from; i < end; i++) {
            for (int j = 0; j < size; j++) result[size + j] = result[j] + values[i];
            size *= 2;
        }
        return result;
    }
    static int bound(int[] values, int key, boolean upper) {
        int lo = 0, hi = values.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2, value = values[mid];
            if (value < key || (upper && value == key)) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt(), target = in.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        int[] left = sums(values, 0, n / 2), right = sums(values, n / 2, n);
        Arrays.sort(right);
        long answer = 0;
        for (int x : left) answer += bound(right, target - x, true) - bound(right, target - x, false);
        System.out.println(answer);
    }
}`,
    },
  }
]);
