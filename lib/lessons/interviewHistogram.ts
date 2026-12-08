import { defineTopics } from "./define.ts";

export const interviewHistogram = defineTopics([{
  id: "histogram-largest-rectangle",
  stage: 14,
  title: "Interview drill: largest rectangle in a histogram",
  objective: "Finalize each rectangle when a shorter bar reveals its right boundary.",
  prerequisites: "Arrays, stacks, and amortized analysis.",
  analogy: "Fit a rectangular panel under a skyline without crossing any roof.",
  explanation: "Scan the bars with a stack of heights and the earliest indices where they can start. A shorter bar ends every taller candidate on top. For each candidate popped, multiply its height by the distance from its saved start to the current index. Carry that start leftward for the new shorter bar. Equal heights share the earliest start. A virtual zero bar at the end closes the remaining positive rectangles.",
  invariant: "Heights on the stack increase strictly. Each stored start is the earliest index in the scanned suffix from which that height fits.",
  pseudocode: "best = 0\nfor i from 0 through n, with h[n] = 0:\n  start = i\n  while top.height > h[i]:\n    height, start = pop()\n    best = max(best, height * (i - start))\n  if h[i] > 0 and (stack is empty or top.height < h[i]):\n    push (h[i], start)\nprint best",
  time: "O(n) time because each entry is pushed and popped at most once",
  space: "O(n) in the worst case for the stack",
  trace: [
    ["Bars [2, 1, 5, 6, 2, 3]", "The height-one bar closes the first rectangle at width one."],
    ["At index 4, height 2 closes heights 6 and 5", "Height six spans one bar. Height five spans bars at indices two and three, giving area ten."],
    ["Height 2 inherits start index 2", "The lower height fits across both taller bars."],
    ["Virtual zero at index 6", "Close the remaining candidates. The widest height-two rectangle has area eight, so ten is still best."],
  ],
  misconception: "The current shorter bar is outside the rectangle being closed. Its index is the exclusive right boundary.",
  debug: "If increasing heights give an answer that is too small, check that the last iteration closes remaining heights.",
  fill: "Why can equal heights keep just the earlier start?",
  edgeCases: ["Zero-height bars split positive rectangles.", "All equal bars form one rectangle spanning the row.", "Use a 64-bit area because multiplying height by width can exceed a signed 32-bit integer."],
  revision: "Explain why each bar contributes at most one push and one pop, even though there is a loop inside the scan.",
  further: "For a binary grid, treat each row as the base of a histogram of consecutive ones above it.",
  quiz: {
    question: "For heights [4, 4, 1], what area closes when the scan reaches height 1?",
    answers: ["4", "8", "12"],
    correct: 1,
    feedback: "Both bars of height four fit in a width-two rectangle. The bar of height one is outside it.",
  },
  practice: {
    title: "Find the largest rectangular panel under a skyline",
    description: "Given a row of unit-width bars, find the largest rectangle that covers consecutive bars and lies beneath their heights.",
    format: "Read n and then n nonnegative heights. Print the maximum area.",
    constraints: "1 ≤ n ≤ 5000 and 0 ≤ each height ≤ 10⁹.",
    input: "6\n2 1 5 6 2 3\n",
    output: "10\n",
    hints: ["Store each candidate height together with the earliest index it can occupy.", "When a shorter bar arrives, the popped rectangle ends just before it. Finish by scanning a virtual zero."],
  },
  code: {
    c: String.raw`#include <stdio.h>

int main(void) {
    int n, heights[5000], starts[5000], size = 0;
    long long best = 0;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i <= n; i++) {
        int height = 0, start = i;
        if (i < n) scanf("%d", &height);
        while (size && heights[size - 1] > height) {
            size--;
            start = starts[size];
            long long area = (long long)heights[size] * (i - start);
            if (area > best) best = area;
        }
        if (height > 0 && (!size || heights[size - 1] < height)) {
            heights[size] = height;
            starts[size++] = start;
        }
    }
    printf("%lld\n", best);
    return 0;
}`,
    python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
stack = []
best = 0
for i in range(n + 1):
    height = next(tokens) if i < n else 0
    start = i
    while stack and stack[-1][0] > height:
        previous, start = stack.pop()
        best = max(best, previous * (i - start))
    if height > 0 and (not stack or stack[-1][0] < height):
        stack.append((height, start))
print(best)`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), size = 0;
        int[] heights = new int[n], starts = new int[n];
        long best = 0;
        for (int i = 0; i <= n; i++) {
            int height = i < n ? in.nextInt() : 0;
            int start = i;
            while (size > 0 && heights[size - 1] > height) {
                size--;
                start = starts[size];
                best = Math.max(best, (long) heights[size] * (i - start));
            }
            if (height > 0 && (size == 0 || heights[size - 1] < height)) {
                heights[size] = height;
                starts[size++] = start;
            }
        }
        System.out.println(best);
    }
}`,
  },
}]);
