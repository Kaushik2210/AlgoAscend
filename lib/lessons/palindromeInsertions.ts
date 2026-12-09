import { defineTopics } from "./define.ts";

export const palindromeInsertions = defineTopics([{
  id: "palindrome-insertions-interval-dp",
  stage: 9,
  title: "Minimum palindrome insertions with interval DP",
  objective: "Derive endpoint transitions and preserve the overwritten diagonal in a one-row DP.",
  prerequisites: "Palindromes, substring intervals, and rolling-array DP.",
  analogy: "Repair a line of beads by inserting matching beads so the finished pattern reads the same from both ends.",
  explanation: "Let cost(l, r) be the fewest insertions for the substring. If the endpoints match, use them as the outer pair and solve the inside. If they differ, match either endpoint with an inserted copy across the interval and pay one insertion plus the cheaper remaining interval. Store one row by processing l from right to left and r from left to right.",
  invariant: "Just before updating dp[r], dp[r] holds cost(l+1, r), dp[r−1] holds cost(l, r−1), and diagonal holds cost(l+1, r−1). In a shortest repaired palindrome the outer pair uses at least one original letter, since a pair of inserted letters could be removed. Removing that pair always leaves a palindrome containing the inner substring. For equal endpoints this lower bound is attained by wrapping the repaired inside with both originals. For unequal endpoints exactly one of the pair is inserted, leaving the interval that excludes the matched original endpoint.",
  pseudocode: "dp = zeros\nfor l from n−2 down to 0:\n  diagonal = 0\n  for r from l+1 to n−1:\n    below = dp[r]\n    if s[l] == s[r]: dp[r] = diagonal\n    else: dp[r] = 1 + min(below, dp[r−1])\n    diagonal = below\nreturn dp[n−1]",
  time: "O(n²) for all substrings",
  space: "O(n) for the rolling row",
  trace: [
    ["String abca, adjacent pair ca costs 1", "Insert an a before c or a c after a. A pair of unequal letters always needs one insertion."],
    ["Interval bca costs 2", "Its endpoints differ and both candidate length-two substrings cost one."],
    ["Interval bc costs 1", "This is the diagonal value needed for the full interval."],
    ["Interval abca costs 1", "The two a endpoints already match. Insert b after c to get abcba."],
  ],
  misconception: "Once dp[r−1] is updated it belongs to the current row. Save the old value as the next diagonal before overwriting it.",
  debug: "Use aa and ab to probe the empty interior and unequal-pair cases.",
  fill: "Why does swapping the direction of the inner loop make dp[r−1] refer to the wrong row?",
  edgeCases: ["A single character needs zero insertions.", "An existing palindrome needs zero insertions.", "If every character differs, the answer is n−1."],
  revision: "Identify the three predecessor cells before compressing the table.",
  further: "Keep the two-dimensional table to reconstruct an optimal repaired palindrome.",
  quiz: {
    question: "Which stored value is used when s[l] equals s[r]?",
    answers: ["The old diagonal cost(l+1, r−1)", "The current left neighbor cost(l, r−1)", "The previous row at r plus one"],
    correct: 0,
    feedback: "The matching outer characters already form a pair. Only the inner substring needs repair.",
  },
  practice: {
    title: "Repair the bead pattern",
    description: "Find the fewest single-letter insertions that turn the given string into a palindrome. You may insert a letter anywhere. Keep every original letter in its original relative order.",
    format: "Read one lowercase ASCII string and print an integer.",
    constraints: "1 ≤ length ≤ 1,600.",
    input: "abca\n",
    output: "1\n",
    hints: ["Start with the answer for an empty or single-letter interval.", "If the endpoints mismatch, try inserting a copy of either one.", "In a rolling row, save the previous-row entry before each overwrite."],
  },
  code: {
    c: `#include <stdio.h>
#include <string.h>

enum { LIMIT = 1600 };
static char s[LIMIT + 1];
static int dp[LIMIT];

int main(void) {
    if (scanf("%1600s", s) != 1) return 0;
    int n = (int)strlen(s);
    for (int l = n - 2; l >= 0; l--) {
        int diagonal = 0;
        for (int r = l + 1; r < n; r++) {
            int below = dp[r], left = dp[r - 1];
            dp[r] = s[l] == s[r] ? diagonal : 1 + (below < left ? below : left);
            diagonal = below;
        }
    }
    printf("%d\\n", dp[n - 1]);
    return 0;
}`,
    python: `import sys

s = sys.stdin.buffer.readline().strip()
n = len(s)
dp = [0] * n
for left in range(n - 2, -1, -1):
    diagonal = 0
    for right in range(left + 1, n):
        below = dp[right]
        dp[right] = diagonal if s[left] == s[right] else 1 + min(below, dp[right - 1])
        diagonal = below
print(dp[-1])`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String s = new Scanner(System.in).next();
        int n = s.length();
        int[] dp = new int[n];
        for (int l = n - 2; l >= 0; l--) {
            int diagonal = 0;
            for (int r = l + 1; r < n; r++) {
                int below = dp[r];
                dp[r] = s.charAt(l) == s.charAt(r) ? diagonal : 1 + Math.min(below, dp[r - 1]);
                diagonal = below;
            }
        }
        System.out.println(dp[n - 1]);
    }
}`,
  },
}]);
