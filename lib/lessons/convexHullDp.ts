import { defineTopics } from "./define.ts";

export const convexHullDp = defineTopics([
  {
    "id": "convex-hull-trick",
    "stage": 9,
    "title": "Convex hull trick with monotone lines",
    "objective": "Turn a quadratic transition into a minimum over lines and maintain the useful candidates.",
    "prerequisites": "Line slopes, algebraic expansion, and deques.",
    "analogy": "Each earlier checkpoint offers a price line. As destinations move right, some plans become permanently more expensive.",
    "explanation": "For increasing heights h, the jump recurrence is dp[i]=min over j<i of dp[j]+(h[i]−h[j])²+C. Expand the square. A previous j supplies a line with slope −2h[j] and intercept dp[j]+h[j]², evaluated at x=h[i]. The slopes decrease and the query points increase. Pop a front line once the next line is no worse at the current x. Discard a middle line at the back if its intersection with the previous line is at or after its intersection with the incoming line.",
    "invariant": "Retained lines have decreasing slopes and strictly ordered switch points. No discarded line can produce a smaller result at a future query point.",
    "pseudocode": "insert line from checkpoint zero\nfor each later height x:\n  remove head while the next line has no larger value at x\n  cost = head(x) + x² + C\n  create line (−2x,cost+x²)\n  use cross-products to remove redundant tail lines, then append",
    "time": "O(n) with monotone slopes and query coordinates because each line enters once and leaves at most once",
    "space": "O(n) for candidate lines",
    "trace": [
      [
        "Heights [0,2,5], fee 3",
        "Checkpoint zero supplies slope 0 and intercept 0."
      ],
      [
        "At x=2, dp[1]=7",
        "The new line has slope −4 and intercept 11."
      ],
      [
        "At x=5, new line evaluates to −9",
        "It beats the first line at this coordinate and stays better afterward."
      ],
      [
        "dp[2]=−9+25+3=19",
        "The cheapest jumps are 0→2→5. Jumping directly costs 28."
      ]
    ],
    "misconception": "Popping the front is safe only for queries that never move backward. Other query orders need a different hull structure.",
    "debug": "Check zero fee, a large fee that favors direct jumps, and a single checkpoint.",
    "fill": "Which part of the expanded square depends only on the destination?",
    "edgeCases": [
      "Strictly increasing heights make slopes distinct.",
      "Common switch points can discard the middle line.",
      "Use exact integer cross-products to avoid rounding intersections."
    ],
    "revision": "Why does every new line have a smaller slope than the previous inserted line?",
    "further": "Use a Li Chao tree when the query points arrive in an arbitrary order.",
    "quiz": {
      "question": "A previous checkpoint has height 4. Which slope does its line use?",
      "answers": [
        "−8",
        "−4",
        "16"
      ],
      "correct": 0,
      "feedback": "The cross term is −2h[j]×x, giving slope −8."
    },
    "practice": {
      "title": "Minimize quadratic relay jumps",
      "description": "Start at the first checkpoint. A forward jump from height a to height b costs (b−a)² plus a fixed fee. Reach the last checkpoint with minimum total cost.",
      "format": "Read n fee, then n increasing heights. Print the minimum cost.",
      "constraints": "1 ≤ n ≤ 500, 0 ≤ fee ≤ 10⁴, and 0 ≤ height ≤ 10⁴ with strictly increasing heights.",
      "input": "3 3\n0 2 5\n",
      "output": "19\n",
      "hints": [
        "Expand the square and group terms by their dependence on the source and destination.",
        "Use the monotone order to query the hull from its front."
      ]
    },
    code: {
      c: `#include <stdio.h>
typedef struct { long long m, b; } Line;
static long long eval(Line line, long long x) { return line.m * x + line.b; }
static int redundant(Line a, Line b, Line c) {
    return (b.b - a.b) * (b.m - c.m) >= (c.b - b.b) * (a.m - b.m);
}
int main(void) {
    int n, head = 0, end = 1;
    long long fee, x, cost = 0;
    Line hull[500];
    if (scanf("%d%lld%lld", &n, &fee, &x) != 3) return 0;
    hull[0].m = -2 * x; hull[0].b = x * x;
    for (int i = 1; i < n; i++) {
        scanf("%lld", &x);
        while (head + 1 < end && eval(hull[head + 1], x) <= eval(hull[head], x)) head++;
        cost = eval(hull[head], x) + x * x + fee;
        Line line = {-2 * x, cost + x * x};
        while (end - head >= 2 && redundant(hull[end - 2], hull[end - 1], line)) end--;
        hull[end++] = line;
    }
    printf("%lld\\n", cost);
    return 0;
}`,
      python: `from collections import deque
n, fee = map(int, input().split())
heights = list(map(int, input().split()))

def value(line, x):
    return line[0] * x + line[1]

def redundant(a, b, c):
    return (b[1] - a[1]) * (b[0] - c[0]) >= (c[1] - b[1]) * (a[0] - b[0])

first = heights[0]
hull = deque([(-2 * first, first * first)])
cost = 0
for x in heights[1:]:
    while len(hull) >= 2 and value(hull[1], x) <= value(hull[0], x):
        hull.popleft()
    cost = value(hull[0], x) + x * x + fee
    line = (-2 * x, cost + x * x)
    while len(hull) >= 2 and redundant(hull[-2], hull[-1], line):
        hull.pop()
    hull.append(line)
print(cost)`,
      java: `import java.util.Scanner;
class Main {
    record Line(long m, long b) {
        long at(long x) { return m * x + b; }
    }
    static boolean redundant(Line a, Line b, Line c) {
        return (b.b() - a.b()) * (b.m() - c.m()) >= (c.b() - b.b()) * (a.m() - b.m());
    }
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt(), head = 0, end = 1;
        long fee = in.nextLong(), x = in.nextLong(), cost = 0;
        Line[] hull = new Line[n];
        hull[0] = new Line(-2 * x, x * x);
        for (int i = 1; i < n; i++) {
            x = in.nextLong();
            while (head + 1 < end && hull[head + 1].at(x) <= hull[head].at(x)) head++;
            cost = hull[head].at(x) + x * x + fee;
            Line line = new Line(-2 * x, cost + x * x);
            while (end - head >= 2 && redundant(hull[end - 2], hull[end - 1], line)) end--;
            hull[end++] = line;
        }
        System.out.println(cost);
    }
}`,
    },
  }
]);
