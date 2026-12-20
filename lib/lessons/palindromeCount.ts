import { defineTopics } from "./define.ts";

export const palindromeCount = defineTopics([{
  id:"palindromic-index-sets",stage:9,minutes:19,
  title:"Count palindromic subsequences by position",
  objective:"Use overlapping intervals to count every nonempty selection of positions spelling a palindrome.",
  prerequisites:"Subsequences, interval DP and inclusion–exclusion.",
  analogy:"You can circle either copy of b in abba. Both choices read b, yet the circles land in different places.",
  explanation:"Let dp[i][j] count selections inside the inclusive interval. Add the answers that skip the left end and skip the right end. Both count every selection entirely inside, so subtract the inside once. Matching endpoints also let us wrap each inside palindrome and the empty selection. The inside counts cancel, leaving the sum of the two shorter answers plus one.",
  invariant:"Selections omitting at least one end form a union with intersection dp[i+1][j−1]. Those using both ends are disjoint from that union and exist only for equal letters. Removing the matching pair uniquely recovers the inside selection. These cases exhaust all nonempty palindromes.",
  pseudocode:"set dp[i][i] = 1 and empty intervals to 0\nfor width from 2 to n:\n  for each interval [i,j] of this width:\n    total = dp[i+1][j] + dp[i][j−1]\n    if s[i] == s[j]: add 1\n    else: subtract dp[i+1][j−1]\n    dp[i][j] = total\nreturn dp[0][n−1]",
  time:"O(n²) with constant work per interval",
  space:"O(n²) for the interval counts",
  trace:[
    ["abba · four singletons","Read down the diagonal. Each position alone makes one palindrome. The two b positions are separate choices."],
    ["Length 2 · 2, 3, 2","The unequal pair ab gives two singletons. The equal pair bb also admits both letters together, for three choices. The last pair ba gives two."],
    ["Length 3 · 4 and 4","For abb add 2 and 3, then subtract the shared singleton b. The same argument gives four for bba. The shared interval of these two length-three answers is bb."],
    ["Length 4 · 9 selections","Add the two fours and subtract the three choices in bb. The outer a letters can wrap either b, both, or neither. That adds four, giving 8 − 3 + 4 = 9."],
  ],
  misconception:"Merging identical strings loses valid index choices. The two ways to spell aba in abba both count.",
  debug:"For identical letters every nonempty subset qualifies. Check that four identical letters produce 15.",
  fill:"Why is the empty interval worth zero even though two matching endpoints may enclose nothing?",
  edgeCases:["One character contributes one.","With all letters distinct only singletons count.","Use 64-bit integers for long repeated runs."],
  revision:"List all nine index sets for abba and mark the four that use both endpoints.",
  further:"Store one row and preserve the overwritten diagonal in a temporary variable.",
  quiz:{question:"How many nonempty palindromic selections does aaa have?",answers:["3","6","7"],correct:2,feedback:"There are three singletons, three pairs and one triple. All seven read the same in either direction."},
  practice:{
    title:"Circle mirrored letters",
    description:"Count nonempty increasing sequences of positions whose letters form a palindrome. Two choices are different whenever their positions differ.",
    format:"Read one lowercase English string. Print the exact count.",
    constraints:"1 ≤ length ≤ 60. The answer fits in a signed 64-bit integer.",
    input:"abba\n",output:"9\n",
    hints:["Compare selections that omit the first or the last character.","When the ends match, wrapping the inside cancels the overlap and adds the endpoint pair."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>
int main(void) {
    char s[61];
    long long dp[60][60] = {0};
    if (scanf("%60s", s) != 1) return 1;
    int n = (int)strlen(s);
    for (int i = 0; i < n; i++) dp[i][i] = 1;
    for (int w = 2; w <= n; w++) {
        for (int i = 0; i+w <= n; i++) {
            int j = i+w-1;
            long long total = dp[i+1][j] + dp[i][j-1];
            dp[i][j] = total + (s[i] == s[j] ? 1 : -dp[i+1][j-1]);
        }
    }
    printf("%lld\n", dp[0][n-1]);
    return 0;
}`,
    python:String.raw`s = input().strip()
n = len(s)
dp = [[0] * n for _ in s]
for i in range(n):
    dp[i][i] = 1
for width in range(2, n+1):
    for i in range(n-width+1):
        j = i+width-1
        total = dp[i+1][j] + dp[i][j-1]
        dp[i][j] = total + (1 if s[i] == s[j] else -dp[i+1][j-1])
print(dp[0][n-1])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String s = new Scanner(System.in).next();
        int n = s.length();
        long[][] dp = new long[n][n];
        for (int i = 0; i < n; i++) dp[i][i] = 1;
        for (int w = 2; w <= n; w++) {
            for (int i = 0; i+w <= n; i++) {
                int j = i+w-1;
                long total = dp[i+1][j] + dp[i][j-1];
                dp[i][j] = total + (s.charAt(i) == s.charAt(j) ? 1 : -dp[i+1][j-1]);
            }
        }
        System.out.println(dp[0][n-1]);
    }
}`,
  },
}]);
