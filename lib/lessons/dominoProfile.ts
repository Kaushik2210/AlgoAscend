import { defineTopics } from "./define.ts";

export const dominoProfile = defineTopics([{
  id: "domino-frontier-dp",
  stage: 9,
  title: "Frontier DP for domino tilings",
  objective: "Count grid fillings by remembering only the cells already occupied across a column boundary.",
  prerequisites: "Bitmasks, counting DP, and modular addition.",
  analogy: "As a tile installer advances one column at a time, only the tiles sticking into the next column affect the work ahead.",
  explanation: "An incoming mask marks cells covered by horizontal dominoes from the previous column. An outgoing mask marks where horizontal dominoes begin in this column. The masks must be disjoint. The cells left over must be filled vertically, which is possible in exactly one way if every consecutive run of uncovered cells has even length. Precompute all valid mask transitions, then accumulate counts one column at a time.",
  invariant: "Before processing column c, dp[mask] counts fillings of all earlier columns that cover exactly the marked cells of column c. Only the zero mask represents a completed board after the final column.",
  pseudocode: "for each incoming mask and outgoing mask:\n  if they are disjoint and all uncovered runs have even length: store transition\nstart with dp[0] = 1\nfor each column:\n  for each valid incoming → outgoing: next[outgoing] += dp[incoming] modulo M\n  replace dp with next\nprint dp[0]",
  time: "O(h · 4^h + w · T) for height h, width w, and T valid mask transitions",
  space: "O(2^h + T) for masks and transitions",
  trace: [
    ["Start with empty mask 00", "There is one way to reach the first column with no cells already covered."],
    ["After column 1: ways[00] = 1, ways[11] = 1", "Place one vertical domino or two horizontal dominoes projecting into the next column."],
    ["After column 2: ways[00] = 2, ways[11] = 1", "An incoming mask of 11 means both cells are filled, so its only outgoing mask is 00."],
    ["After column 3: ways[00] = 3", "Keep only the empty outgoing mask to exclude tiles that would extend past the board."],
  ],
  misconception: "An even number of uncovered cells is insufficient. Separate runs must each have even length.",
  debug: "If a 1 by 1 board counts as one tiling, check that the final mask must be zero.",
  fill: "Why does each valid pair of masks leave exactly one way to place vertical dominoes?",
  edgeCases: ["A board with zero columns has exactly one empty tiling.", "An odd number of cells cannot be tiled.", "A one-row board can only use horizontal dominoes."],
  revision: "Explain what a set bit means before and after processing a column.",
  further: "Extend the transition rule to allow fixed blocked cells in each column.",
  quiz: {
    question: "After the final column, should mask 01 contribute to the answer?",
    answers: ["Yes, if there is only one bit set", "No, a domino projects outside the board", "Yes, because the first column started empty"],
    correct: 1,
    feedback: "Only the empty mask means every placed domino lies entirely inside the board.",
  },
  practice: {
    title: "Count domino layouts for a narrow exhibition floor",
    description: "Cover a rectangular grid exactly once using 1 by 2 or 2 by 1 dominoes. Count distinct placements.",
    format: "Read height h and width w. Print the count modulo 1000000007.",
    constraints: "1 ≤ h ≤ 5 and 0 ≤ w ≤ 1000.",
    input: "2 3\n",
    output: "3\n",
    hints: ["Remember which cells of the current column are already covered from the left.", "After choosing which dominoes cross to the next column, the remaining vertical runs must all have even length."],
  },
  code: {
    c: String.raw`#include <stdio.h>
#include <string.h>

static int valid(int height, int occupied) {
    int run = 0;
    for (int row = 0; row < height; row++) {
        if (occupied & (1 << row)) {
            if (run % 2) return 0;
            run = 0;
        } else {
            run++;
        }
    }
    return run % 2 == 0;
}

int main(void) {
    const int mod = 1000000007;
    int height, width, to[32][32], count[32] = {0};
    int dp[32] = {1}, next[32];
    if (scanf("%d%d", &height, &width) != 2) return 0;
    int states = 1 << height;
    for (int in = 0; in < states; in++) {
        for (int out = 0; out < states; out++) {
            if (!(in & out) && valid(height, in | out)) to[in][count[in]++] = out;
        }
    }
    for (int col = 0; col < width; col++) {
        memset(next, 0, sizeof next);
        for (int in = 0; in < states; in++) {
            for (int j = 0; j < count[in]; j++) {
                int out = to[in][j];
                next[out] = (next[out] + dp[in]) % mod;
            }
        }
        memcpy(dp, next, sizeof dp);
    }
    printf("%d\n", dp[0]);
    return 0;
}`,
    python: `import sys

def valid(height, occupied):
    run = 0
    for row in range(height):
        if occupied & (1 << row):
            if run % 2:
                return False
            run = 0
        else:
            run += 1
    return run % 2 == 0

height, width = map(int, sys.stdin.buffer.read().split())
states = 1 << height
mod = 10**9 + 7
transitions = [
    [out for out in range(states) if not (incoming & out) and valid(height, incoming | out)]
    for incoming in range(states)
]
dp = [1] + [0] * (states - 1)
for _ in range(width):
    next_dp = [0] * states
    for incoming, ways in enumerate(dp):
        for out in transitions[incoming]:
            next_dp[out] = (next_dp[out] + ways) % mod
    dp = next_dp
print(dp[0])`,
    java: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    static boolean valid(int height, int occupied) {
        int run = 0;
        for (int row = 0; row < height; row++) {
            if ((occupied & (1 << row)) != 0) {
                if (run % 2 != 0) return false;
                run = 0;
            } else {
                run++;
            }
        }
        return run % 2 == 0;
    }
    public static void main(String[] args) {
        final int mod = 1000000007;
        Scanner scanner = new Scanner(System.in);
        int height = scanner.nextInt(), width = scanner.nextInt();
        int states = 1 << height;
        List<List<Integer>> transitions = new ArrayList<>();
        for (int in = 0; in < states; in++) {
            List<Integer> nextMasks = new ArrayList<>();
            for (int out = 0; out < states; out++) {
                if ((in & out) == 0 && valid(height, in | out)) nextMasks.add(out);
            }
            transitions.add(nextMasks);
        }
        int[] dp = new int[states];
        dp[0] = 1;
        for (int col = 0; col < width; col++) {
            int[] next = new int[states];
            for (int in = 0; in < states; in++) {
                for (int out : transitions.get(in)) next[out] = (next[out] + dp[in]) % mod;
            }
            dp = next;
        }
        System.out.println(dp[0]);
    }
}`,
  },
}]);
