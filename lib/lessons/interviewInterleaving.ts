import { defineTopics } from "./define.ts";

export const interviewInterleaving = defineTopics([{
  id: "interleaving-two-event-streams",
  stage: 14,
  minutes: 30,
  title: "Coding mock: validate an interleaved event stream",
  objective: "Track two consumed prefixes and explain why a greedy choice fails when symbols repeat.",
  prerequisites: "String indexing, Boolean DP, and rolling arrays.",
  analogy: "Two recorders preserve their own local event order. Verify whether a combined log could have been formed by mixing events from the two recorders.",
  explanation: "State (i, j) is true if the first i events of A and first j of B can form the first i+j events of the combined stream. For the last event, try both source streams whenever their most recently consumed symbol matches. Start with (0, 0) true and reject a length mismatch before the DP.",
  invariant: "While scanning a row with j increasing, dp[j] before its update refers to (i−1, j) and dp[j−1] refers to (i, j−1). Those are the only two possible predecessors. Row zero is built by matching a prefix using B alone.",
  pseudocode: "reject if len(C) != len(A) + len(B)\ndp[0] = true\ninitialize row zero using B alone\nfor i from 1 through len(A):\n  update dp[0] using A alone\n  for j from 1 through len(B):\n    dp[j] = (dp[j] and A[i−1] == C[i+j−1])\n         or (dp[j−1] and B[j−1] == C[i+j−1])\nreturn dp[len(B)]",
  time: "O((a + 1)(b + 1))",
  space: "O(b) auxiliary space for the rolling row",
  trace: [
    ["A = ab, B = ac, combined = acab", "Either source can supply the first a."],
    ["Try A first: prefix ac fails", "If A supplied a, the next options are b from A or a from B. Neither matches c."],
    ["Try B first: prefix ac succeeds", "B supplies both initial events, leaving ab available from A."],
    ["Consume ab from A", "Both streams are exhausted and their original orders are preserved."],
  ],
  misconception: "Choosing the first matching source greedily can get stuck even when the other matching source would finish.",
  debug: "Use ab, ac, acab to catch a fixed preference for A when both streams match the next event.",
  fill: "Why does a right-to-left scan of the rolling row read the wrong value for the B transition?",
  edgeCases: ["Reject a length mismatch even if the shorter combined prefix matches.", "Repeated symbols can offer both transitions.", "An impossible prefix cannot later become valid along the same choices."],
  revision: "During the mock, derive the two-source transition and walk through a repeated-symbol counterexample before optimizing space.",
  further: "Keep the full table and backtrack to return one possible source sequence.",
  quiz: {
    question: "For A = ab, B = ac, and combined = acab, which source must supply the first a?",
    answers: ["A", "B", "Either source works"],
    correct: 1,
    feedback: "Only B can supply c immediately after the first a.",
  },
  practice: {
    title: "Check the combined event log",
    description: "Decide whether all events from two streams can form the combined stream while preserving each stream's original order.",
    format: "Read three lowercase ASCII words A, B, and C. Print YES for a valid interleaving or NO otherwise.",
    constraints: "1 ≤ len(A), len(B) ≤ 1,000 and 1 ≤ len(C) ≤ 2,000.",
    input: "ab\nac\nacab\n",
    output: "YES\n",
    hints: ["Your state needs the number of consumed events from each source.", "Match the next combined position against both possible sources.", "When rolling the table, scan across B from left to right."],
  },
  code: {
    c: `#include <stdio.h>
#include <string.h>

static char a[1001], b[1001], c[2001];
static int dp[1001];

int main(void) {
    if (scanf("%1000s%1000s%2000s", a, b, c) != 3) return 0;
    size_t n = strlen(a), m = strlen(b);
    if (strlen(c) != n + m) {
        puts("NO");
        return 0;
    }
    dp[0] = 1;
    for (size_t j = 1; j <= m; j++) dp[j] = dp[j - 1] && b[j - 1] == c[j - 1];
    for (size_t i = 1; i <= n; i++) {
        dp[0] = dp[0] && a[i - 1] == c[i - 1];
        for (size_t j = 1; j <= m; j++) {
            char next = c[i + j - 1];
            dp[j] = (dp[j] && a[i - 1] == next) || (dp[j - 1] && b[j - 1] == next);
        }
    }
    puts(dp[m] ? "YES" : "NO");
    return 0;
}`,
    python: `import sys

def valid(a, b, c):
    n, m = len(a), len(b)
    if len(c) != n + m:
        return False
    dp = [True] + [False] * m
    for j in range(1, m + 1):
        dp[j] = dp[j - 1] and b[j - 1] == c[j - 1]
    for i in range(1, n + 1):
        dp[0] = dp[0] and a[i - 1] == c[i - 1]
        for j in range(1, m + 1):
            event = c[i + j - 1]
            dp[j] = (dp[j] and a[i - 1] == event) or (dp[j - 1] and b[j - 1] == event)
    return dp[m]

print("YES" if valid(*sys.stdin.buffer.read().split()) else "NO")`,
    java: `import java.util.Scanner;

public class Main {
    static boolean valid(String a, String b, String c) {
        int n = a.length(), m = b.length();
        if (c.length() != n + m) return false;
        boolean[] dp = new boolean[m + 1];
        dp[0] = true;
        for (int j = 1; j <= m; j++) dp[j] = dp[j - 1] && b.charAt(j - 1) == c.charAt(j - 1);
        for (int i = 1; i <= n; i++) {
            dp[0] = dp[0] && a.charAt(i - 1) == c.charAt(i - 1);
            for (int j = 1; j <= m; j++) {
                char event = c.charAt(i + j - 1);
                dp[j] = (dp[j] && a.charAt(i - 1) == event) || (dp[j - 1] && b.charAt(j - 1) == event);
            }
        }
        return dp[m];
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.println(valid(in.next(), in.next(), in.next()) ? "YES" : "NO");
    }
}`,
  },
}]);
