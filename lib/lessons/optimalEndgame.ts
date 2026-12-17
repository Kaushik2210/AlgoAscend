import { defineTopics } from "./define.ts";

export const optimalEndgame = defineTopics([{
  id:"optimal-endgame-dp", stage:9, minutes:16,
  title:"Optimal play with interval DP",
  objective:"Compute the winning margin in a two-player game by storing each position from the next player’s perspective.",
  prerequisites:"Interval DP and the idea of optimal play.",
  analogy:"Imagine handing the board to your opponent after each move. The advantage written on the board now belongs to them.",
  explanation:"Players alternate taking either end of a row of cards. Define dp[i][j] as the maximum score difference the player about to move can guarantee on cards i through j. Taking the left end earns a[i] immediately. The other player can then secure dp[i+1][j], so subtract it. Compare with taking the right end. A single remaining card must be taken even if it is negative.",
  invariant:"Every legal first move removes exactly one end. On the shorter interval the opponent plays optimally and their advantage is measured with the opposite sign. By induction on length, maximizing the two signed differences yields the best guaranteed margin.",
  pseudocode:"dp[i][i] = a[i]\nfor length from 2 through n:\n  for every interval [i, j] of this length:\n    left = a[i] − dp[i+1][j]\n    right = a[j] − dp[i][j−1]\n    dp[i][j] = max(left, right)\nreturn dp[0][n−1]",
  time:"O(n²) for two choices per interval",
  space:"O(n²) to retain every margin for review",
  trace:[
    ["[8, 15, 3, 7] · diagonal 8, 15, 3, 7","With one card left, whoever moves gets its value. Row and column numbers are zero-based card positions."],
    ["Pairs · 7, 12, 4","With [8, 15], take 15 and leave 8. Your margin is 7. The other pairs give 15 − 3 and 7 − 3."],
    ["Triples · −4 and 11","On [8, 15, 3] both choices lose by 4. On [15, 3, 7], taking 15 leaves a pair worth 4 to the opponent."],
    ["Left gives 8 − 11 = −3 · right gives 7 − (−4) = 11","Choose 7. The opponent faces a losing position. The final totals are 22 and 11, so print the margin 11."],
  ],
  misconception:"Choosing the larger end immediately can expose a valuable card. Adding the next margin also credits your opponent’s advantage to you.",
  debug:"Try two negative cards. The better choice leaves the more negative card to the opponent. A zero initial maximum would allow an illegal pass on some intervals.",
  fill:"Why can one table describe both players without a separate turn dimension?",
  edgeCases:["A single negative card forces a negative result.", "Identical totals give a margin of zero.", "Use a signed 64-bit total when values are large."],
  revision:"Write the two choices from the current player’s perspective. Explain the minus sign before each child state.",
  further:"Keep only a single diagonal and update it from left to right. Identify which two old values each new interval needs.",
  quiz:{question:"You take 7 and leave an interval with margin −4 for the next player. What margin do you secure?",answers:["3","−11","11"],correct:2,feedback:"The opponent’s margin is −4. Subtracting it increases your lead to 11."},
  practice:{
    title:"Win the row of cards",
    description:"Two players alternate taking one card from either end of a row until it is empty. Each keeps the value of every card taken. Both maximize their own total. Print the first player’s total minus the second player’s total under optimal play.",
    format:"Read n, then n signed card values in order. Print one integer, the final margin.",
    constraints:"1 ≤ n ≤ 300 and −10⁹ ≤ each card value ≤ 10⁹. Passing is forbidden.",
    input:"4\n8 15 3 7\n",output:"11\n",
    hints:["Start with a single card and allow a negative score.","The value of the remaining interval belongs to your opponent. Subtract it from the card you take."],
  },
  code:{
    c:String.raw`#include <stdio.h>

static long long dp[300][300];

int main(void) {
    int n;
    long long a[300];
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%lld", &a[i]) != 1) return 1;
        dp[i][i] = a[i];
    }
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i + len <= n; i++) {
            int j = i + len - 1;
            long long left = a[i] - dp[i + 1][j];
            long long right = a[j] - dp[i][j - 1];
            dp[i][j] = left > right ? left : right;
        }
    }
    printf("%lld\n", dp[0][n - 1]);
    return 0;
}`,
    python:String.raw`import sys

n, *cards = map(int, sys.stdin.buffer.read().split())
dp = [[0] * n for _ in range(n)]
for i, card in enumerate(cards):
    dp[i][i] = card
for length in range(2, n + 1):
    for i in range(n - length + 1):
        j = i + length - 1
        left = cards[i] - dp[i + 1][j]
        right = cards[j] - dp[i][j - 1]
        dp[i][j] = max(left, right)
print(dp[0][n - 1])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long[] cards = new long[n];
        long[][] dp = new long[n][n];
        for (int i = 0; i < n; i++) {
            cards[i] = in.nextLong();
            dp[i][i] = cards[i];
        }
        for (int len = 2; len <= n; len++) {
            for (int i = 0; i + len <= n; i++) {
                int j = i + len - 1;
                long left = cards[i] - dp[i + 1][j];
                long right = cards[j] - dp[i][j - 1];
                dp[i][j] = Math.max(left, right);
            }
        }
        System.out.println(dp[0][n - 1]);
    }
}`,
  },
}]);
