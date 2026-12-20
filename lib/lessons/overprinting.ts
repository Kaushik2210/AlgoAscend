import { defineTopics } from "./define.ts";

export const overprinting = defineTopics([{
  id:"interval-overprinting",stage:9,minutes:19,
  title:"Interval DP for overlapping print strokes",
  objective:"Minimize the turns needed to print a word when a later stroke can overwrite earlier letters.",
  prerequisites:"Interval DP and increasing subproblem length.",
  analogy:"Paint a whole sign with a base color and then cover parts of it. Two distant spots of the base color can share one pass.",
  explanation:"Let dp[i][j] be the fewest strokes for positions i through j. Printing i separately costs one plus dp[i+1][j]. For every later k with the same letter, extend the stroke that finishes k left through i. Print the gap i+1 through k−1 afterward. This costs dp[k][j] plus the cost of the gap. Empty gaps cost zero.",
  invariant:"Look at the stroke that finishes i. If it finishes no other position, deleting it leaves a valid plan for the suffix. Otherwise let k be the next position it finishes. The gap must be repainted later, and no later stroke finishing a gap position can cross k without changing it. The gap and suffix therefore need separate work. Extending the stroke for k and repainting the gap attains this bound.",
  pseudocode:"empty intervals cost 0\nfor i from n−1 down to 0:\n  dp[i][i] = 1\n  for j from i+1 to n−1:\n    best = 1 + dp[i+1][j]\n    for k from i+1 to j with s[k] == s[i]:\n      minimize best with dp[i+1][k−1] + dp[k][j]\n    dp[i][j] = best",
  time:"O(n³) for all intervals and possible partners",
  space:"O(n²) for the interval table",
  trace:[
    ["Target abca · single letters","The row marks the first position and the column marks the last. Each single letter needs one stroke."],
    ["Length two · all costs 2","Every adjacent pair has different letters. In particular, the middle gap bc needs two strokes."],
    ["Length three · both costs 3","Each three-letter interval has three distinct letters. Printing the first a separately and then bca would cost four."],
    ["Length four · three strokes","Print aaaa, overwrite position 2 to get abaa, then overwrite position 3 to get abca. The two a positions shared the first stroke."],
  ],
  misconception:"Counting runs in the final word ignores that a single earlier stroke can be split by later overwrites.",
  debug:"For aa the gap is empty. If it costs one, the algorithm will incorrectly require two turns.",
  fill:"When the first letter shares a stroke with k, which interval still has to be repainted?",
  edgeCases:["One repeated letter costs one turn.","Adjacent matching letters leave an empty gap.","Distinct letters each need a separate stroke."],
  revision:"Try aba and then ababa. Sketch the actual strokes before filling the table.",
  further:"Compress consecutive copies of a letter and prove that the optimum stays unchanged.",
  quiz:{question:"How many strokes suffice for aabaa?",answers:["2","3","5"],correct:0,feedback:"Print aaaaa and replace the middle letter with b. Two distinct letters also give a lower bound of two."},
  practice:{
    title:"Print the sign",
    description:"Start with a blank row as long as the target word. A stroke writes one chosen letter over any nonempty contiguous interval, replacing its contents. Find the minimum strokes needed to produce the target.",
    format:"Read one lowercase English word. Print the minimum number of strokes.",
    constraints:"1 ≤ word length ≤ 100.",
    input:"abca\n",output:"3\n",
    hints:["First allow one separate stroke for the left endpoint.","Try sharing with each matching later endpoint. Add the cost of repainting just the gap."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>
static int dp[100][100];
int main(void) {
    char s[101];
    if (scanf("%100s", s) != 1) return 1;
    int n = (int)strlen(s);
    for (int i = n-1; i >= 0; i--) {
        dp[i][i] = 1;
        for (int j = i+1; j < n; j++) {
            int best = 1 + dp[i+1][j];
            for (int k = i+1; k <= j; k++) if (s[k] == s[i]) {
                int turns = dp[i+1][k-1] + dp[k][j];
                if (turns < best) best = turns;
            }
            dp[i][j] = best;
        }
    }
    printf("%d\n", dp[0][n-1]);
    return 0;
}`,
    python:String.raw`s = input().strip()
n = len(s)
dp = [[0] * n for _ in range(n)]
for i in reversed(range(n)):
    dp[i][i] = 1
    for j in range(i+1, n):
        best = 1 + dp[i+1][j]
        for k in range(i+1, j+1):
            if s[k] == s[i]:
                best = min(best, dp[i+1][k-1] + dp[k][j])
        dp[i][j] = best
print(dp[0][-1])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String s = new Scanner(System.in).next();
        int n = s.length();
        int[][] dp = new int[n][n];
        for (int i = n-1; i >= 0; i--) {
            dp[i][i] = 1;
            for (int j = i+1; j < n; j++) {
                int best = 1 + dp[i+1][j];
                for (int k = i+1; k <= j; k++)
                    if (s.charAt(k) == s.charAt(i))
                        best = Math.min(best, dp[i+1][k-1] + dp[k][j]);
                dp[i][j] = best;
            }
        }
        System.out.println(dp[0][n-1]);
    }
}`,
  },
}]);
