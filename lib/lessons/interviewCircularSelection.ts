import { defineTopics } from "./define.ts";

export const interviewCircularSelection = defineTopics([{
  id: "circular-non-adjacent-selection",
  stage: 14,
  title: "Interview drill: maximum non-adjacent sum on a circle",
  objective: "Remove a wraparound dependency by covering every feasible selection with two linear DP cases.",
  prerequisites: "Linear dynamic programming and max recurrences.",
  analogy: "Choose inspection stops on a circular route. Taking a stop rules out both its neighbors, including across the route's starting point.",
  explanation: "When n ≥ 2, the first and last values are adjacent. Solve two linear subproblems: exclude the last value, then exclude the first. Within either range, the best sum through a position is the max of skipping it and taking it plus the best sum through two positions earlier. Return the larger result. For one value, compare that value with the empty selection.",
  invariant: "After processing a position in a linear range, prev is the best sum through that position and prev2 is the best sum through the previous position. The two ranges cover every legal circular selection because any such selection excludes at least one endpoint. Each range permits only legal circular selections.",
  pseudocode: "if n == 1: return max(0, a[0])\nlinear(lo, hi):  // hi is excluded\n  prev2 = prev = 0\n  for i from lo to hi - 1:\n    next = max(prev, prev2 + a[i])\n    prev2 = prev\n    prev = next\n  return prev\nreturn max(linear(0, n - 1), linear(1, n))",
  time: "O(n) for two linear passes",
  space: "O(1) auxiliary space given the input array",
  trace: [
    ["Circle: [8, 2, 3, 8]", "The two 8s sit at adjacent endpoints, even though they are separated in the array."],
    ["Exclude the last: prefix bests 8, 8, 11", "Choose index 0 and index 2 in [8, 2, 3]."],
    ["Exclude the first: prefix bests 2, 3, 10", "Choose the 2 and the last 8 in [2, 3, 8]."],
    ["Return 11", "Choose the better case. The unrestricted linear total of 16 would select both adjacent endpoints."],
  ],
  misconception: "Running linear DP over the whole array overlooks the edge between the first and last items.",
  debug: "On [7, 7], the answer is 7. If it is 14, check the ranges being passed to the helper.",
  fill: "Why do the two cases also cover selections that exclude both endpoints?",
  edgeCases: ["One item may be taken if positive.", "An all-negative array has answer 0.", "A valid total can exceed the range of a signed 32-bit integer."],
  revision: "Explain why the two cases cover all solutions, then derive the recurrence for one case.",
  further: "Store each prefix's take-or-skip choice to reconstruct one optimal selection.",
  quiz: {
    question: "What is the maximum legal sum for the circular array [8, 2, 3, 8]?",
    answers: ["10", "11", "16"],
    correct: 1,
    feedback: "Take the first 8 and the 3. The two endpoint values cannot both be taken.",
  },
  practice: {
    title: "Choose stops on the ring",
    description: "Choose any subset of positions to maximize the sum. Consecutive positions cannot both be chosen, and the first and last positions are adjacent when n ≥ 2. Choosing no positions is allowed.",
    format: "Read n followed by n integer values. Print the maximum sum.",
    constraints: "1 ≤ n ≤ 50,000. Each value is between −1,000,000,000 and 1,000,000,000.",
    input: "4\n8 2 3 8\n",
    output: "11\n",
    hints: ["An optimal solution cannot contain both endpoints.", "Solve the two linear ranges obtained by omitting one endpoint at a time.", "Keep the best sums from one and two positions earlier. Use a 64-bit total in C and Java."],
  },
  code: {
    c: `#include <stdio.h>

static int a[50000];

static long long linear(int lo, int hi) {
    long long prev2 = 0, prev = 0;
    for (int i = lo; i < hi; i++) {
        long long take = prev2 + a[i];
        prev2 = prev;
        if (take > prev) prev = take;
    }
    return prev;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    if (n == 1) {
        printf("%d\\n", a[0] > 0 ? a[0] : 0);
    } else {
        long long left = linear(0, n - 1), right = linear(1, n);
        printf("%lld\\n", left > right ? left : right);
    }
    return 0;
}`,
    python: `import sys

def linear(a, lo, hi):
    prev2 = prev = 0
    for i in range(lo, hi):
        prev2, prev = prev, max(prev, prev2 + a[i])
    return prev

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
a = [next(tokens) for _ in range(n)]
print(max(0, a[0]) if n == 1 else max(linear(a, 0, n - 1), linear(a, 1, n)))`,
    java: `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    static long linear(int[] a, int lo, int hi) {
        long prev2 = 0, prev = 0;
        for (int i = lo; i < hi; i++) {
            long next = Math.max(prev, prev2 + a[i]);
            prev2 = prev;
            prev = next;
        }
        return prev;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long best = n == 1 ? Math.max(0, a[0]) :
            Math.max(linear(a, 0, n - 1), linear(a, 1, n));
        System.out.println(best);
    }
}`,
  },
}]);
