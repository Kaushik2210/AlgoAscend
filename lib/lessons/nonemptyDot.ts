import { defineTopics } from "./define.ts";

export const nonemptyDot = defineTopics([{
  id:"nonempty-dot-product",stage:14,minutes:30,
  title:"Coding mock: Maximum nonempty dot product",
  objective:"Pair two subsequences in order to maximize their dot product, even when every valid answer is negative.",
  prerequisites:"Prefix DP, subsequences and impossible states.",
  analogy:"Choose readings from two timelines and pair them in chronological order. You may skip readings, but the report must contain at least one pair.",
  explanation:"Use dp[i][j] for the best nonempty result from the first i and j values. Skip the last value on either side, or pair both last values. A new pair can stand alone or extend a positive diagonal score. Initialize empty prefixes to negative infinity. The zero in max(0, diagonal) is safe because a real pair is added immediately.",
  invariant:"If both last elements are selected, they must pair with each other because order is preserved. All earlier pairs lie in the diagonal prefix. If either last element is absent, one of the skip states contains the selection. Every candidate includes a real pair, so the maximum remains valid even when all products are negative.",
  pseudocode:"initialize row 0 and column 0 to negative infinity\nfor each i from 1 to n:\n  for each j from 1 to m:\n    pair = a[i−1] × b[j−1] + max(0, dp[i−1][j−1])\n    dp[i][j] = max(pair, dp[i−1][j], dp[i][j−1])\nreturn dp[n][m]",
  time:"O(n × m) for all prefix pairs",
  space:"O(n × m) for the score table",
  trace:[
    ["Pair 2 with 3 · score 6","Rows end at values of the first sequence, columns at values of the second. The first pair earns six. Skipping the only value from either side would leave no pair."],
    ["First row · keep six","Pairing 2 with 0 gives zero, and pairing 2 with −6 gives −12. In both longer prefixes we may keep the original pair instead."],
    ["Add 1 · diagonal stays six","The pair 1 and 0 can extend six without changing it. Pairing 1 with −6 would lose six, so skip that pair. The best score using both two-element prefixes is six."],
    ["Pair −2 with −6 · score 18","The last pair earns 12. Extend the diagonal six for 18. One winning choice is [2, −2] paired with [3, −6]. The middle values can both be skipped."],
  ],
  misconception:"Giving empty prefixes a score of zero lets the skip transitions win with no pairs when all legal products are negative.",
  debug:"For [−4, −1] and [2, 7], the best answer is −2 from one pair. A zero answer reveals a leaked empty selection.",
  fill:"Why can a zero compete with the diagonal only inside the transition that creates a new pair?",
  edgeCases:["An actual zero product is a legal selection.","The sequences can differ in length.","A single pair may beat every longer alignment."],
  revision:"Replace the last −6 with 6. Trace which pair now supplies the best diagonal extension.",
  further:"Keep only the previous and current rows, then orient the shorter sequence along the columns.",
  quiz:{question:"All products are negative. Which is always optimal?",answers:["Skip both sequences","Take the least negative pair","Use every value"],correct:1,feedback:"Adding another negative product only lowers the score. At least one pair is required."},
  practice:{
    title:"Pair the timelines",
    description:"Choose nonempty subsequences of equal length from two integer sequences. Preserve order on both sides. Multiply corresponding chosen elements and sum their products. Print the maximum possible sum.",
    format:"Read n m, then n integers for the first sequence and m for the second. Print one integer.",
    constraints:"1 ≤ n,m ≤ 200. Each integer is between −1000 and 1000.",
    input:"3 3\n2 1 -2\n3 0 -6\n",output:"18\n",
    hints:["Use the last two values together or skip one of them.","Allow a fresh pair at any cell. Forbid empty prefixes from winning a skip transition."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int dp[201][201];
static int larger(int x, int y) { return x > y ? x : y; }
int main(void) {
    int n, m, a[200], b[200];
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 1;
    for (int j = 0; j < m; j++) if (scanf("%d", &b[j]) != 1) return 1;
    for (int i = 0; i <= n; i++) dp[i][0] = -1000000000;
    for (int j = 0; j <= m; j++) dp[0][j] = -1000000000;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            int pair = a[i-1]*b[j-1] + larger(0, dp[i-1][j-1]);
            dp[i][j] = larger(pair, larger(dp[i-1][j], dp[i][j-1]));
        }
    }
    printf("%d\n", dp[n][m]);
    return 0;
}`,
    python:String.raw`import sys

it = iter(map(int, sys.stdin.read().split()))
n, m = next(it), next(it)
a = [next(it) for _ in range(n)]
b = [next(it) for _ in range(m)]
dp = [[float('-inf')] * (m+1) for _ in range(n+1)]
for i, x in enumerate(a, 1):
    for j, y in enumerate(b, 1):
        pair = x*y + max(0, dp[i-1][j-1])
        dp[i][j] = max(pair, dp[i-1][j], dp[i][j-1])
print(dp[n][m])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        int[][] dp = new int[n+1][m+1];
        Arrays.fill(dp[0], Integer.MIN_VALUE);
        for (int i = 1; i <= n; i++) {
            dp[i][0] = Integer.MIN_VALUE;
            for (int j = 1; j <= m; j++) {
                int pair = a[i-1]*b[j-1] + Math.max(0, dp[i-1][j-1]);
                dp[i][j] = Math.max(pair, Math.max(dp[i-1][j], dp[i][j-1]));
            }
        }
        System.out.println(dp[n][m]);
    }
}`,
  },
}]);
