import { defineTopics } from "./define.ts";

export const endMultipliers = defineTopics([{
  id:"end-multipliers",stage:14,minutes:30,
  title:"Coding mock: Multiply from either end",
  objective:"Maximize a score over exactly m endpoint picks by tracking how many choices came from the left.",
  prerequisites:"Rolling DP rows, signed arithmetic and array indices.",
  analogy:"Each round offers a different scoring rule. Saving a big number for a later multiplier may pay more than using it immediately.",
  explanation:"After t picks, let dp[l] be the best score with l left picks. The other t−l picks came from the right. The exposed indices are l and n−1−(t−l). Multiply either value by the next factor and update the row for t + 1. The left choice increases l, while the right choice keeps it fixed.",
  invariant:"Two histories with the same t and l leave the same interval and future multipliers. Keeping the higher score loses no continuation, even with negative factors, because future products are added to that score. Every valid history ends with one of the two transitions.",
  pseudocode:"dp[0] = 0\nfor t from 0 through m−1:\n  reset next to negative infinity\n  for l from 0 through t:\n    r = n−1−(t−l)\n    maximize next[l] with dp[l] + factor[t] × a[r]\n    maximize next[l+1] with dp[l] + factor[t] × a[l]\n  dp = next\nreturn max(dp)",
  time:"O(n + m²) including reading the original array",
  space:"O(m) auxiliary space for the DP rows and O(n + m) including input",
  trace:[
    ["Start · no picks, score zero","The array is [−2, 5, 1, 3] and the multipliers are [2, −3, 4]. Columns count left picks. Row zero has exactly one reachable cell."],
    ["Multiply by 2 · 6 or −4","Take 3 on the right for six, or −2 on the left for negative four. Use the column to recover the remaining endpoints."],
    ["Multiply by −3 · 3, 12, −19","With one left pick, right then left gives 6 + 6 = 12. Left then right gives −4 − 9 = −13. Keep twelve. The remaining values in that state are 5 and 1."],
    ["Multiply by 4 · best 32","From twelve, take 5 on the left for twenty more. Two left picks can also come from −19 by taking 3 on the right, yielding −7. The better total is 32."],
  ],
  misconception:"Resetting a new row to zero invents free ways to skip negative picks. The rules require exactly m products.",
  debug:"Use 64-bit products. At step t the reachable left counts are exactly 0 through t.",
  fill:"Given t picks and l left picks, how do you recover the current right index?",
  edgeCases:["All final scores may be negative.","An early zero multiplier still consumes an endpoint.","When m equals n, the last two choices refer to the same element."],
  revision:"Change the second factor from −3 to 3. Recompute the two paths into the one-left column.",
  further:"Store the chosen predecessor of each state and reconstruct an optimal sequence of L and R decisions.",
  quiz:{question:"With n = 8, four picks and one left pick, what is the exposed right index, starting at zero?",answers:["3","4","6"],correct:1,feedback:"Three right picks have removed indices 7, 6 and 5, leaving index 4."},
  practice:{
    title:"Multiply from either end",
    description:"Use the multipliers in their given order. For each one remove either the first or last remaining value and add its product with that multiplier. Maximize the score after exactly m picks.",
    format:"Read n m, then n array values and m multipliers. Print the maximum total as a signed integer.",
    constraints:"1 ≤ m ≤ n ≤ 500. All values and multipliers are integers between −1000000 and 1000000 inclusive.",
    input:"4 3\n-2 5 1 3\n2 -3 4\n",output:"32\n",
    hints:["You can derive the number of right picks from the round and left count.","Use a fresh row with a sentinel below any possible total. Do the multiplication in a wide type."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <limits.h>
int main(void) {
    int n, m;
    long long a[500], dp[501] = {0}, next[501];
    if (scanf("%d%d",&n,&m) != 2) return 1;
    for (int i = 0; i < n; i++) if (scanf("%lld",&a[i]) != 1) return 1;
    for (int t = 0; t < m; t++) {
        long long factor;
        if (scanf("%lld",&factor) != 1) return 1;
        for (int l = 0; l <= t+1; l++) next[l] = LLONG_MIN;
        for (int l = 0; l <= t; l++) {
            int r = n-1-(t-l);
            long long right = dp[l]+factor*a[r], left = dp[l]+factor*a[l];
            if (right > next[l]) next[l] = right;
            if (left > next[l+1]) next[l+1] = left;
        }
        for (int l = 0; l <= t+1; l++) dp[l] = next[l];
    }
    long long best = dp[0];
    for (int l = 1; l <= m; l++) if (dp[l] > best) best = dp[l];
    printf("%lld\n",best);
    return 0;
}`,
    python:String.raw`import sys

it = (int(x) for line in sys.stdin for x in line.split())
n, m = next(it), next(it)
a = [next(it) for _ in range(n)]
dp = [0]
for t in range(m):
    factor = next(it)
    row = [float('-inf')]*(t+2)
    for l, score in enumerate(dp):
        r = n-1-(t-l)
        row[l] = max(row[l], score+factor*a[r])
        row[l+1] = max(row[l+1], score+factor*a[l])
    dp = row
print(max(dp))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], dp = {0};
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int t = 0; t < m; t++) {
            long factor = in.nextLong();
            long[] row = new long[t+2];
            Arrays.fill(row,Long.MIN_VALUE);
            for (int l = 0; l <= t; l++) {
                int r = n-1-(t-l);
                row[l] = Math.max(row[l],dp[l]+factor*a[r]);
                row[l+1] = Math.max(row[l+1],dp[l]+factor*a[l]);
            }
            dp = row;
        }
        System.out.println(Arrays.stream(dp).max().getAsLong());
    }
}`,
  },
}]);
