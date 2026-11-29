import { defineTopics } from "./define.ts";

export const mergeSortInversions = defineTopics([
  {
    "id": "merge-sort-inversions",
    "stage": 4,
    "title": "Merge sort and inversion counting",
    "objective": "Count out-of-order index pairs while sorting in O(n log n) time.",
    "prerequisites": "Recursion, sorted sequences, and index intervals.",
    "analogy": "Sort two stacks of cards separately. If the top card of the right stack is smaller than the top card on the left, it is smaller than everything remaining on the left.",
    "explanation": "An inversion is a pair i<j with a[i]>a[j]. Recursively count pairs entirely inside either half. During the merge, when a right value is strictly smaller than the current left value, it forms an inversion with every unmerged left value. Taking equal values from the left preserves stable order and avoids counting equality.",
    "invariant": "Each recursive call returns the exact inversion count for its interval and leaves the interval sorted. Every original pair lies in one half or crosses the split, so the two recursive counts and the merge count cover disjoint cases.",
    "pseudocode": "sort_count(l,r): use zero when length is at most one\nsplit at mid and count both halves recursively\nmerge by repeatedly taking the smaller front value\nwhen taking a strictly smaller right value, add the number of left entries that remain\nreturn the sum of recursive and cross counts",
    "time": "Θ(n log(n+1)) for nonempty input, with recurrence T(n)=2T(n/2)+Θ(n) on powers of two",
    "space": "O(n) for one reusable merge buffer and O(log(n+1)) call depth",
    "trace": [
      [
        "Input [3,1,2,1]",
        "Split into [3,1] and [2,1]. Each half contributes one inversion."
      ],
      [
        "Merge sorted halves [1,3] and [1,2]",
        "Take the left 1 before the equal right 1."
      ],
      [
        "Take the right 1, then 2",
        "Each is smaller than remaining left value 3. Add two cross inversions."
      ],
      [
        "Total 4",
        "The sorted output is [1,1,2,3] and the recursion counted each inversion once."
      ]
    ],
    "misconception": "When one right value wins a merge step, it may contribute several inversions. Count the remaining left suffix, including its front.",
    "debug": "Use equal-valued input and a strictly decreasing input of length four.",
    "fill": "If left index i is in the half-open range [l,mid), how many unmerged left values remain?",
    "edgeCases": [
      "An empty array has zero inversions.",
      "Equal values do not count.",
      "A descending array of n distinct values has n(n−1)/2 inversions."
    ],
    "revision": "Why does each merge level do total linear work even as the number of calls doubles?",
    "further": "Use coordinate compression and a Fenwick tree to count inversions from left to right.",
    "quiz": {
      "question": "The left half has three remaining values, all greater than the next right value. How many inversions does that right value contribute now?",
      "answers": [
        "One",
        "Two",
        "Three"
      ],
      "correct": 2,
      "feedback": "It forms one pair with each of the three remaining left values."
    },
    "practice": {
      "title": "Measure how far a log is out of order",
      "description": "Count index pairs whose earlier value is strictly larger than the later value.",
      "format": "Read n and n signed values. Print the inversion count.",
      "constraints": "0 ≤ n ≤ 600 and |value| ≤ 10⁶.",
      "input": "4\n3 1 2 1\n",
      "output": "4\n",
      "hints": [
        "Count cross-half inversions while merging.",
        "Take equal values from the left."
      ]
    },
    code: {
      c: `#include <stdio.h>
static int values[600], merged[600];
static long long count(int left, int right) {
    if (right - left <= 1) return 0;
    int mid = (left + right) / 2, i = left, j = mid, out = left;
    long long total = count(left, mid) + count(mid, right);
    while (i < mid && j < right) {
        if (values[i] <= values[j]) merged[out++] = values[i++];
        else { merged[out++] = values[j++]; total += mid - i; }
    }
    while (i < mid) merged[out++] = values[i++];
    while (j < right) merged[out++] = values[j++];
    for (int k = left; k < right; k++) values[k] = merged[k];
    return total;
}
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &values[i]);
    printf("%lld\\n", count(0, n));
    return 0;
}`,
      python: `import sys
n, *values = map(int, sys.stdin.read().split())
merged = [0] * n

def count(left, right):
    if right - left <= 1:
        return 0
    mid = (left + right) // 2
    total = count(left, mid) + count(mid, right)
    i, j, out = left, mid, left
    while i < mid and j < right:
        if values[i] <= values[j]:
            merged[out] = values[i]
            i += 1
        else:
            merged[out] = values[j]
            j += 1
            total += mid - i
        out += 1
    for index in range(i, mid):
        merged[out] = values[index]
        out += 1
    for index in range(j, right):
        merged[out] = values[index]
        out += 1
    values[left:right] = merged[left:right]
    return total

print(count(0, n))`,
      java: `import java.util.Scanner;
class Main {
    static int[] values, merged;
    static long count(int left, int right) {
        if (right - left <= 1) return 0;
        int mid = (left + right) / 2, i = left, j = mid, out = left;
        long total = count(left, mid) + count(mid, right);
        while (i < mid && j < right) {
            if (values[i] <= values[j]) merged[out++] = values[i++];
            else { merged[out++] = values[j++]; total += mid - i; }
        }
        while (i < mid) merged[out++] = values[i++];
        while (j < right) merged[out++] = values[j++];
        System.arraycopy(merged, left, values, left, right - left);
        return total;
    }
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt();
        values = new int[n]; merged = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        System.out.println(count(0, n));
    }
}`,
    },
  }
]);
