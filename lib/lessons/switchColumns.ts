import { defineTopics } from "./define.ts";

export const switchColumns = defineTopics([{
  id:"switch-columns",stage:14,minutes:30,
  title:"Coding mock: Switch columns every row",
  objective:"Minimize a path cost with a forbidden repeat by tracking the two smallest previous entries at different columns.",
  prerequisites:"Grid DP, rolling arrays and minimum tracking.",
  analogy:"Choose one contractor each day. Yesterday’s contractor must rest. A shortlist of two different contractors always leaves a legal option, even if they quote the same price.",
  explanation:"Let dp[j] be the cheapest prefix ending at column j. The next row needs the smallest previous cost outside j. Scan the previous row once for its two lowest entries at different indices. Use the cheapest unless its index equals j, in which case use the runner-up. Both entries can have the same value.",
  invariant:"For a fixed ending column the remaining choices depend only on that column. Excluding a single previous index leaves the overall minimum available or removes it and leaves the minimum among all other indices. The two stored entries cover both cases, including ties.",
  pseudocode:"dp = first row\nfor every later row:\n  find smallest value, its index, and second entry in dp\n  for each column j:\n    base = second if j is the minimum index else smallest\n    dp[j] = row[j] + base\nreturn min(dp)",
  time:"O(nm) for n rows and m columns",
  space:"O(m) for the rolling costs",
  trace:[
    ["Row 1 · 2, 2, 7","The first prices are 2, 2 and 7. Keep both twos because their columns differ. A tie is useful when one of those columns is forbidden."],
    ["Row 2 · 3, 8, 4","Prices are 1, 6 and 2. Column A can use the two in B, and B can use the two in A. Both source cells matter."],
    ["Row 3 · 6, 6, 4","Prices are 2, 3 and 1. A must avoid the prior three at A and use four at C. B and C use three at A. The new cheapest prefix is at C."],
    ["Row 4 · 7, 5, 11","Prices are 3, 1 and 5. C must use a six from another column. B can take the previous four plus one, giving five overall. One optimal path is B → A → C → B."],
  ],
  misconception:"The second entry can equal the smallest. Looking for a strictly larger value throws away a valid tie at another column.",
  debug:"Collect both minima before overwriting any previous costs. Try a two-column grid where every move must alternate.",
  fill:"Why is a third candidate unnecessary when exactly one previous column is forbidden?",
  edgeCases:["A single row uses its minimum.","Negative prices are legal.","Two columns force alternating choices."],
  revision:"Set the second price of the first row to nine. Which second-row state must now pay more?",
  further:"Extend the idea to two forbidden previous columns by saving three distinct indices.",
  quiz:{question:"Previous costs are 3, 3 and 8. You must finish at the first column for a fee of 2. What is its new cost?",answers:["5","10","3"],correct:0,feedback:"The second column still offers three, so the total is five."},
  practice:{
    title:"Switch columns every row",
    description:"Choose exactly one cell in each row, from top to bottom. Consecutive choices must use different columns. You may jump any number of columns. Minimize the sum.",
    format:"Read n m followed by n rows of m integer costs. Print the minimum sum.",
    constraints:"1 ≤ n ≤ 150, 2 ≤ m ≤ 150. Costs range from −10000 through 10000.",
    input:"4 3\n2 2 7\n1 6 2\n2 3 1\n3 1 5\n",output:"5\n",
    hints:["Each new cell needs the cheapest previous entry outside its column.","Remember two entries at different positions. A tie for the lowest cost should fill both slots."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <limits.h>
int main(void) {
    int n, m, dp[150];
    if (scanf("%d%d",&n,&m) != 2) return 1;
    for (int j = 0; j < m; j++) if (scanf("%d",&dp[j]) != 1) return 1;
    for (int i = 1; i < n; i++) {
        int first = INT_MAX, second = INT_MAX, pos = -1;
        for (int j = 0; j < m; j++) {
            if (dp[j] < first) {
                second = first;
                first = dp[j];
                pos = j;
            } else if (dp[j] < second) second = dp[j];
        }
        for (int j = 0; j < m; j++) {
            int price;
            if (scanf("%d",&price) != 1) return 1;
            dp[j] = price+(j == pos ? second : first);
        }
    }
    int best = dp[0];
    for (int j = 1; j < m; j++) if (dp[j] < best) best = dp[j];
    printf("%d\n",best);
    return 0;
}`,
    python:String.raw`n, m = map(int, input().split())
dp = list(map(int, input().split()))
for _ in range(1,n):
    first = second = float('inf')
    pos = -1
    for j, value in enumerate(dp):
        if value < first:
            second, first, pos = first, value, j
        elif value < second:
            second = value
    row = map(int, input().split())
    dp = [price+(second if j == pos else first)
          for j, price in enumerate(row)]
print(min(dp))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[] dp = new int[m];
        for (int j = 0; j < m; j++) dp[j] = in.nextInt();
        for (int i = 1; i < n; i++) {
            int first = Integer.MAX_VALUE, second = Integer.MAX_VALUE, pos = -1;
            for (int j = 0; j < m; j++) {
                if (dp[j] < first) {
                    second = first;
                    first = dp[j];
                    pos = j;
                } else if (dp[j] < second) second = dp[j];
            }
            for (int j = 0; j < m; j++)
                dp[j] = in.nextInt()+(j == pos ? second : first);
        }
        System.out.println(Arrays.stream(dp).min().getAsInt());
    }
}`,
  },
}]);
