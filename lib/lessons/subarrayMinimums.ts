import { defineTopics } from "./define.ts";

export const subarrayMinimums = defineTopics([{
  id: "subarray-minimum-contributions",
  stage: 13,
  title: "Counting subarray minima with stack contributions",
  objective: "Sum the minima of all contiguous subarrays in linear time by counting each index's contribution.",
  prerequisites: "Monotonic stacks and the multiplication rule for independent choices.",
  analogy: "Assign each stretch of road to its lowest point. When several points tie, assign it to the last one.",
  explanation: "Assign each subarray to its rightmost minimum. For index i, find the nearest strictly smaller value on the left and the nearest smaller-or-equal value on the right. A subarray owned by i can start anywhere after the left boundary through i and end anywhere from i to just before the right boundary. Multiply those choice counts and the value at i. A single increasing stack discovers both boundaries when an index is popped.",
  invariant: "The stack holds increasing values whose next smaller-or-equal element has not appeared. When i is popped, the new stack top is its previous strictly smaller index and the current input index is its next smaller-or-equal index.",
  pseudocode: "for right from 0 through n:\n  while stack is nonempty and (right == n or a[top] >= a[right]):\n    i = pop()\n    left = top if stack nonempty, otherwise -1\n    total += a[i] * (i - left) * (right - i)\n  if right < n: push right\nprint total",
  time: "O(n) because every index is pushed and popped exactly once",
  space: "O(n) for input and stack",
  trace: [
    ["Read [3, 1, 1, 2]", "When the first one arrives, the three owns only its singleton."],
    ["Second 1 arrives: pop the first 1", "Its left boundary is −1 and its right boundary is 2, so it owns two subarrays ending at index one."],
    ["Flush remaining entries at right boundary 4", "The two contributes two. The second one owns six subarrays and contributes six. Total: 3 + 2 + 2 + 6 = 13."],
  ],
  misconception: "Using a strict comparison on both boundaries counts some equal minima twice. Using a weak comparison on both leaves some subarrays unassigned.",
  debug: "On [2, 2], the first index should own one subarray and the second index should own two.",
  fill: "Why is the number of permitted start positions i − left rather than i − left + 1?",
  edgeCases: ["A singleton contributes its value once.", "Equal values are assigned to the rightmost minimum.", "Negative readings can make the total negative, and the total requires a signed 64-bit integer."],
  revision: "Count start and end choices separately, then explain why each subarray gets exactly one owner.",
  further: "Compute maxima by reversing comparisons and use the two totals to sum the ranges of all subarrays.",
  quiz: {
    question: "Which index owns the whole array [2, 2] under the rightmost-minimum rule?",
    answers: ["Index 0", "Index 1", "Both indices"],
    correct: 1,
    feedback: "The two values tie, so the rightmost one owns the entire subarray.",
  },
  practice: {
    title: "Sum the weakest reading across all signal windows",
    description: "Find the minimum of each nonempty contiguous subarray and sum those minima.",
    format: "Read n and then n signed integers. Print the sum as an exact integer.",
    constraints: "1 ≤ n ≤ 5000 and |a[i]| ≤ 10⁹.",
    input: "4\n3 1 1 2\n",
    output: "13\n",
    hints: ["Give every subarray exactly one owner by resolving equal minima consistently.", "When an index leaves the stack, multiply the distance to its left boundary by the distance to its right boundary."],
  },
  code: {
    c: String.raw`#include <stdio.h>

int main(void) {
    int n, values[5000], stack[5000], size = 0;
    long long total = 0;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &values[i]);
    for (int right = 0; right <= n; right++) {
        while (size && (right == n || values[stack[size - 1]] >= values[right])) {
            int i = stack[--size];
            int left = size ? stack[size - 1] : -1;
            total += (long long)values[i] * (i - left) * (right - i);
        }
        if (right < n) stack[size++] = right;
    }
    printf("%lld\n", total);
    return 0;
}`,
    python: `import sys

n, *values = map(int, sys.stdin.buffer.read().split())
stack = []
total = 0
for right in range(n + 1):
    while stack and (right == n or values[stack[-1]] >= values[right]):
        i = stack.pop()
        left = stack[-1] if stack else -1
        total += values[i] * (i - left) * (right - i)
    if right < n:
        stack.append(right)
print(total)`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), size = 0;
        int[] values = new int[n], stack = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        long total = 0;
        for (int right = 0; right <= n; right++) {
            while (size > 0 && (right == n || values[stack[size - 1]] >= values[right])) {
                int i = stack[--size];
                int left = size > 0 ? stack[size - 1] : -1;
                total += (long) values[i] * (i - left) * (right - i);
            }
            if (right < n) stack[size++] = right;
        }
        System.out.println(total);
    }
}`,
  },
}]);
