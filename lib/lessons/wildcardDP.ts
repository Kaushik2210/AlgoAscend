import { defineTopics } from "./define.ts";

export const wildcardDP = defineTopics([{
  id:"wildcard-prefix-dp",stage:9,minutes:18,
  title:"Wildcard matching with prefix DP",
  objective:"Decide whether an entire string matches a pattern by giving each star two precise transitions.",
  prerequisites:"String prefixes, Boolean logic and two-dimensional DP.",
  analogy:"A star is a stretchable gap between printed letters. It can disappear or stretch over another character while the same gap remains open.",
  explanation:"Let dp[i][j] mean the first i text letters match the first j pattern symbols. A literal or question mark consumes one compatible letter and follows the diagonal. A star may take nothing, reading the cell to the left. If it takes at least one letter, remove the last such letter and keep the star available, reading the cell above. Either option suffices.",
  invariant:"The final pattern symbol determines all possible matches. A star consumes either zero letters or a nonempty suffix, while other symbols consume exactly one. Both prefixes shrink or one shrinks on every transition. The empty pattern matches only the empty text.",
  pseudocode:"dp[0][0] = true\nfor each leading star j: dp[0][j] = true\nfor i = 1..n, j = 1..m:\n  if pattern[j−1] is *: take left OR above\n  else: take diagonal AND compatible last letters\nreturn dp[n][m]",
  time:"O(n × m) for text length n and pattern length m",
  space:"O(n × m) for the full prefix table",
  trace:[
    ["Empty text · [1, 0, 0, 0]","Match abac against a*c. Rows are text prefixes and columns are pattern prefixes. A 1 means a full prefix match. The initial a cannot match empty text."],
    ["Read a · [0, 1, 1, 0]","The literal a matches diagonally. Move right to a* without consuming anything else. The star can be empty."],
    ["Read ab · [0, 0, 1, 0]","The star now consumes b. The match for a* comes from the row above. The pattern ending in c still fails."],
    ["Read aba · [0, 0, 1, 0]","The same star absorbs another letter. One more character remains in the text. Decide which cell can supply the last literal c."],
    ["Read abac · [0, 0, 1, 1]","The final c matches the text’s c. Look diagonally at aba against a*. That cell is true, so the entire pattern matches with the star covering ba."],
  ],
  misconception:"Moving diagonally for every star forces it to match exactly one character, duplicating the question mark.",
  debug:"Try a*c on ac and abbc. Both must match. These exercise the left transition and repeated transitions from above.",
  fill:"Which prefixes of the pattern can match the empty text?",
  edgeCases:["Leading stars can all be empty.","A question mark needs exactly one letter.","Matching a substring alone is insufficient."],
  revision:"Describe the last character handled by each transition without looking at the recurrence.",
  further:"Compress the table to one row while saving the previous diagonal before overwriting it.",
  quiz:{question:"Which pattern matches both ac and abbc?",answers:["a?c","a*c","a??c"],correct:1,feedback:"Only the star can cover zero letters in ac and two in abbc."},
  practice:{
    title:"Match the complete filename",
    description:"A question mark matches exactly one lowercase letter. A star matches any sequence of letters, including an empty sequence. Every other symbol is literal. Decide whether the pattern matches the whole text.",
    format:"Read the text and then the pattern. Print YES for a match and NO otherwise.",
    constraints:"Both lengths are 1 to 200. Text uses lowercase English letters. Patterns may also contain ? and *.",
    input:"abac\na*c\n",output:"YES\n",
    hints:["Use an extra row and column for empty prefixes.","Treat a star as either empty or consuming the last letter while staying available."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>
static int dp[201][201];
int main(void) {
    char s[201], p[201];
    if (scanf("%200s%200s", s, p) != 2) return 1;
    int n = (int)strlen(s), m = (int)strlen(p);
    dp[0][0] = 1;
    for (int j = 1; j <= m && p[j-1] == '*'; ++j) dp[0][j] = 1;
    for (int i = 1; i <= n; ++i) {
        for (int j = 1; j <= m; ++j) {
            char ch = p[j-1];
            if (ch == '*') dp[i][j] = dp[i][j-1] || dp[i-1][j];
            else dp[i][j] = dp[i-1][j-1] && (ch == '?' || ch == s[i-1]);
        }
    }
    puts(dp[n][m] ? "YES" : "NO");
    return 0;
}`,
    python:String.raw`import sys

text, pattern = sys.stdin.read().split()
n, m = len(text), len(pattern)
dp = [[False] * (m + 1) for _ in range(n + 1)]
dp[0][0] = True
for j, ch in enumerate(pattern, 1):
    dp[0][j] = ch == '*' and dp[0][j-1]
for i, letter in enumerate(text, 1):
    for j, ch in enumerate(pattern, 1):
        if ch == '*':
            dp[i][j] = dp[i][j-1] or dp[i-1][j]
        else:
            dp[i][j] = dp[i-1][j-1] and ch in ('?', letter)
print("YES" if dp[n][m] else "NO")`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String s = in.next(), p = in.next();
        int n = s.length(), m = p.length();
        boolean[][] dp = new boolean[n+1][m+1];
        dp[0][0] = true;
        for (int j = 1; j <= m && p.charAt(j-1) == '*'; j++) dp[0][j] = true;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                char ch = p.charAt(j-1);
                if (ch == '*') dp[i][j] = dp[i][j-1] || dp[i-1][j];
                else dp[i][j] = dp[i-1][j-1] && (ch == '?' || ch == s.charAt(i-1));
            }
        }
        System.out.println(dp[n][m] ? "YES" : "NO");
    }
}`,
  },
}]);
