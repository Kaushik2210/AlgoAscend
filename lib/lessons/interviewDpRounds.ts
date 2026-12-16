import { defineTopics } from "./define.ts";

export const interviewDpRounds = defineTopics([{
  id: "minimum-cut-order-cost",
  stage: 14,
  minutes: 30,
  title: "Coding mock: cheapest cutting order",
  objective: "Choose the first cut in each interval and combine the optimal costs of its two pieces.",
  prerequisites: "Sorting, interval DP and 64-bit integer sums.",
  analogy: "A shop charges by the length of the board on the saw. Making one cut early changes the prices of every cut that follows.",
  explanation: "Sort the marks and add the two ends of the board. Let dp[i][j] be the minimum extra cost to make all cuts strictly between marks i and j. Adjacent marks need no work. For each wider interval, try every possible first cut k. Pay the whole interval length once and add the costs of the independent left and right pieces. Fill intervals by increasing index gap.",
  invariant: "Every nonempty cutting order has a first cut. After it, work on one piece cannot change the cost of work on the other. Both pieces span fewer marks, so their optimal costs are available when we minimize over the first cut.",
  pseudocode: "p = sorted marks with endpoints 0 and L\ndp[i][i+1] = 0\nfor gap from 2 to k + 1:\n  for each i with j = i + gap in bounds:\n    dp[i][j] = p[j] − p[i] + min over i < t < j of\n               (dp[i][t] + dp[t][j])\nreturn dp[0][k+1]",
  time: "O(k³) for O(k²) intervals and up to k choices per interval",
  space: "O(k²) for the interval cost table",
  trace: [
    ["Marks [0, 2, 4, 7, 10]", "Sort the three cuts and include both ends. Each pair of neighboring marks encloses no cut, so its cost is zero."],
    ["One cut per piece · 4, 5, 6", "The intervals [0, 4], [2, 7] and [4, 10] each contain exactly one cut. Pay their lengths."],
    ["Two cuts · [0, 7] costs 11 and [2, 10] costs 13", "On [0, 7], cutting at 2 first leaves a piece costing 5. Cutting at 4 first leaves one costing 4. Pay 7 plus the smaller amount."],
    ["First cut 2 → 23, 4 → 20, 7 → 21", "Cut at 4 first for 10. Then cut at 2 on the left piece for 4 and at 7 on the right for 6. The total is 20."],
  ],
  misconception: "Processing the marks from left to right commits to one cutting order. Sorting only defines the interval boundaries.",
  debug: "With length 10 and marks 8 and 9, cutting at 8 first costs 12 overall. Check that adjacent entries start at zero.",
  fill: "Why does the transition add the current length once even when both pieces still need cuts?",
  edgeCases: ["With no interior marks the answer is zero.", "The marks may arrive out of order.", "The total can exceed a signed 32-bit integer."],
  revision: "Draw the first split, identify the two independent subproblems and state the order of evaluation.",
  further: "Save the best split in every interval and reconstruct one optimal cutting order.",
  quiz: {
    question: "On a board of length 10 with marks 2, 4 and 7, which two subproblem costs follow a first cut at 4?",
    answers: ["4 and 6", "2 and 7", "11 and 13"],
    correct: 0,
    feedback: "The left piece has length 4 and one remaining cut. The right piece has length 6 and one remaining cut.",
  },
  practice: {
    title: "Minimize the cutting bill",
    description: "Cut a board of length L at all k specified integer positions, in any order. Each cut costs the length of the piece being cut at that moment. Find the smallest possible total cost.",
    format: "Read L and k, followed by k distinct cut positions in any order. Print the minimum total cost as an integer.",
    constraints: "1 ≤ L ≤ 10⁹, 0 ≤ k ≤ 100. Every position is strictly between 0 and L.",
    input: "10 3\n7 2 4\n",
    output: "20\n",
    hints: ["What is the cost of an interval with no interior cuts?", "Try every first cut in an interval. The rest of the work separates into two smaller intervals."],
  },
  code: {
    c: String.raw`#include <stdio.h>
#include <limits.h>

static long long dp[102][102];

int main(void) {
    int length, k, p[102] = {0};
    if (scanf("%d%d", &length, &k) != 2) return 1;
    for (int i = 1; i <= k; i++) {
        int x, j = i;
        if (scanf("%d", &x) != 1) return 1;
        while (j > 1 && p[j - 1] > x) {
            p[j] = p[j - 1];
            j--;
        }
        p[j] = x;
    }
    p[k + 1] = length;
    for (int gap = 2; gap <= k + 1; gap++) {
        for (int i = 0; i + gap <= k + 1; i++) {
            int j = i + gap;
            long long best = LLONG_MAX;
            for (int t = i + 1; t < j; t++) {
                long long rest = dp[i][t] + dp[t][j];
                if (rest < best) best = rest;
            }
            dp[i][j] = best + (p[j] - p[i]);
        }
    }
    printf("%lld\n", dp[0][k + 1]);
    return 0;
}`,
    python: String.raw`import sys

length, k, *cuts = map(int, sys.stdin.buffer.read().split())
p = [0] + sorted(cuts) + [length]
dp = [[0] * (k + 2) for _ in p]
for gap in range(2, k + 2):
    for i in range(k + 2 - gap):
        j = i + gap
        best = min(dp[i][t] + dp[t][j] for t in range(i + 1, j))
        dp[i][j] = best + p[j] - p[i]
print(dp[0][k + 1])`,
    java: String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int length = in.nextInt(), k = in.nextInt();
        int[] p = new int[k + 2];
        for (int i = 1; i <= k; i++) p[i] = in.nextInt();
        p[k + 1] = length;
        Arrays.sort(p);
        long[][] dp = new long[k + 2][k + 2];
        for (int gap = 2; gap <= k + 1; gap++) {
            for (int i = 0; i + gap <= k + 1; i++) {
                int j = i + gap;
                long best = Long.MAX_VALUE;
                for (int t = i + 1; t < j; t++)
                    best = Math.min(best, dp[i][t] + dp[t][j]);
                dp[i][j] = best + p[j] - p[i];
            }
        }
        System.out.println(dp[0][k + 1]);
    }
}`,
  },
}, {
  id: "two-courier-grid",
  stage: 14,
  minutes: 30,
  title: "Coding mock: two couriers on a grid",
  objective: "Track a pair of columns per row to maximize rewards without double counting.",
  prerequisites: "Grid DP, unreachable states and rolling arrays.",
  analogy: "Two couriers collect parcels from the same building floor by floor. If both reach the same door, there is still only one parcel to collect.",
  explanation: "Both couriers advance one row per move. Their current row is therefore shared. Store the best reward for each ordered pair of columns (a, b) on that row. For every reachable pair, try the at most nine move combinations. Add the new rewards once per distinct cell and keep the best total for each destination pair. Discard the previous layer only after the row is complete.",
  invariant: "All paths to a given pair on one row have exactly the same future moves. Earlier rows can never be revisited. Keeping the greatest total at that pair therefore preserves an optimal continuation, and enumerating all legal moves reaches every valid next pair.",
  pseudocode: "initialize only (0, columns − 1) with the top rewards\nfor each following row:\n  mark every next pair unreachable\n  for every reachable (a, b):\n    for every allowed next pair (x, y):\n      gain = row[x] + (row[y] if x differs from y else 0)\n      next[x,y] = max(next[x,y], current[a,b] + gain)\n  current = next\nreturn the maximum final score",
  time: "O(r × c²) for r rows and at most nine moves from each pair",
  space: "O(c²) auxiliary space for two score layers and the current row",
  trace: [
    ["Row 0 [2, 0, 3] · (0, 2) scores 5", "Start in the two outer columns. Other pairs are unreachable even when a cell contains zero."],
    ["Row 1 [1, 9, 2] · (1, 1) scores 14", "Both couriers can reach the middle 9. Sharing it adds 9 once to the opening 5."],
    ["Row 1 · best predecessor for (0, 2) is (1, 2)", "For the desired bottom corners, the four possible predecessor scores are 15, 8, 14 and 16. Collecting 9 and 2 separately gives the maximum."],
    ["Row 2 [7, 0, 6] · (0, 2) scores 29", "Move left from column 1 and stay at column 2. Add 7 and 6 to 16. No other final pair scores higher."],
  ],
  misconception: "Optimizing the two routes independently may claim the same reward twice. Unreachable pairs must also be kept separate from real scores of zero.",
  debug: "Run a single-column grid and compare the result with the sum of the column. A doubled total points to the collision rule.",
  fill: "Why can both couriers share a single row index, and what information would be lost by keeping only one column?",
  edgeCases: ["A one-column board always counts each cell once.", "A one-row board allows no moves.", "Zero can be a reachable score, so use a distinct sentinel."],
  revision: "State the two column indices, the nine possible moves and the rule for a shared destination.",
  further: "If the couriers are interchangeable, can a canonical order for the column pair reduce the number of states?",
  quiz: {
    question: "Two couriers with a combined score of 12 both reach the same cell worth 5. What total enters the new state?",
    answers: ["22", "17", "12"],
    correct: 1,
    feedback: "A shared destination contributes only once, so the new total is 12 + 5.",
  },
  practice: {
    title: "Collect the maximum shared reward",
    description: "Two couriers start in the leftmost and rightmost cells of the top row. Each moves down exactly one row per turn, changing column by −1, 0 or 1 without leaving the board. Collect both visited rewards on every row, including the first and last. A shared cell pays only once. Maximize the total on reaching the bottom.",
    format: "Read r and c, then r rows of c integers. Print the greatest total reward.",
    constraints: "1 ≤ r, c ≤ 25. Each reward is between 0 and 10⁶ inclusive. Couriers may meet or cross.",
    input: "3 3\n2 0 3\n1 9 2\n7 0 6\n",
    output: "29\n",
    hints: ["Both couriers reach row i at exactly the same time.", "Try a table indexed by both columns. Skip unreachable entries and add a shared cell just once."],
  },
  code: {
    c: String.raw`#include <stdio.h>

int main(void) {
    int r, c, row[25], dp[2][25][25];
    if (scanf("%d%d", &r, &c) != 2) return 1;
    for (int i = 0; i < r; i++) {
        int now = i % 2, prev = 1 - now;
        for (int a = 0; a < c; a++) {
            if (scanf("%d", &row[a]) != 1) return 1;
            for (int b = 0; b < c; b++) dp[now][a][b] = -1;
        }
        if (i == 0) {
            dp[now][0][c - 1] = row[0] + (c == 1 ? 0 : row[c - 1]);
            continue;
        }
        for (int a = 0; a < c; a++) {
            for (int b = 0; b < c; b++) {
                int score = dp[prev][a][b];
                if (score < 0) continue;
                for (int x = a - 1; x <= a + 1; x++) {
                    if (x < 0 || x >= c) continue;
                    for (int y = b - 1; y <= b + 1; y++) {
                        if (y < 0 || y >= c) continue;
                        int total = score + row[x] + (x == y ? 0 : row[y]);
                        if (total > dp[now][x][y]) dp[now][x][y] = total;
                    }
                }
            }
        }
    }
    int best = 0;
    for (int a = 0; a < c; a++)
        for (int b = 0; b < c; b++)
            if (dp[(r-1)%2][a][b] > best) best = dp[(r-1)%2][a][b];
    printf("%d\n", best);
    return 0;
}`,
    python: String.raw`import sys

data = (int(x) for line in sys.stdin for x in line.split())
r, c = next(data), next(data)
row = [next(data) for _ in range(c)]
dp = {(0, c - 1): row[0] + (row[-1] if c > 1 else 0)}
for _ in range(1, r):
    row = [next(data) for _ in range(c)]
    current = {}
    for (a, b), score in dp.items():
        for x in range(max(0, a - 1), min(c, a + 2)):
            for y in range(max(0, b - 1), min(c, b + 2)):
                total = score + row[x] + (row[y] if x != y else 0)
                current[x, y] = max(current.get((x, y), -1), total)
    dp = current
print(max(dp.values()))`,
    java: String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int r = in.nextInt(), c = in.nextInt();
        int[] row = new int[c];
        int[][] dp = new int[c][c];
        for (int i = 0; i < r; i++) {
            int[][] current = new int[c][c];
            for (int a = 0; a < c; a++) {
                row[a] = in.nextInt();
                Arrays.fill(current[a], -1);
            }
            if (i == 0) {
                current[0][c - 1] = row[0] + (c == 1 ? 0 : row[c - 1]);
            } else {
                for (int a = 0; a < c; a++) {
                    for (int b = 0; b < c; b++) {
                        if (dp[a][b] < 0) continue;
                        for (int x = Math.max(0, a - 1); x <= Math.min(c - 1, a + 1); x++) {
                            for (int y = Math.max(0, b - 1); y <= Math.min(c - 1, b + 1); y++) {
                                int gain = row[x] + (x == y ? 0 : row[y]);
                                current[x][y] = Math.max(current[x][y], dp[a][b] + gain);
                            }
                        }
                    }
                }
            }
            dp = current;
        }
        int best = 0;
        for (int[] layer : dp)
            for (int score : layer) best = Math.max(best, score);
        System.out.println(best);
    }
}`,
  },
}]);
