import { defineTopics } from "./define.ts";

export const burstBalloons = defineTopics([{
  id:"burst-balloons",stage:14,minutes:30,
  title:"Coding mock: Burst balloons",
  objective:"Choose the last removal in an interval to make the rewards on its left and right independent.",
  prerequisites:"Interval DP, neighboring elements and maximum over choices.",
  analogy:"Imagine leaving a divider on a shelf while clearing everything on either side. As long as it stays, work on one side cannot change the nearest neighbor on the other.",
  explanation:"Pad the row with permanent balloons of value 1. Let best[l][r] be the maximum reward for clearing positions l through r while their outside neighbors remain. Try k as the last balloon in that interval. It separates the two sides until both are empty. Its final neighbors are then exactly l−1 and r+1. Add that final product to the optimal scores for the two shorter intervals.",
  invariant:"Every removal order has a last balloon k. Earlier removals to its left and right cannot change each other’s rewards because k remains between them. Clearing each side optimally and then removing k realizes the candidate. Maximizing over k covers every order.",
  pseudocode:"pad values with 1 on both sides\nempty intervals earn 0\nfor [l, r] by increasing length:\n  for k from l to r:\n    last = a[l−1] × a[k] × a[r+1]\n    maximize best[l][r] with best[l][k−1] + last + best[k+1][r]\nreturn best[1][n]",
  time:"O(n³) for O(n²) intervals with at most n choices each",
  space:"O(n²) for interval scores",
  trace:[
    ["One balloon · 3, 15, 5","Label the row A = 3, B = 1 and C = 5. A single removal keeps both outside neighbors. Removing B between A and C earns 3 × 1 × 5 = 15."],
    ["Clear A and B · 30","Keep C in place. Removing B first earns 15. Now A touches the left boundary and C, earning 1 × 3 × 5 = 15. Removing A first would give just 3 + 5."],
    ["Clear B and C · 30","Keep A in place for this separate subproblem. Removing B first again earns 15. C now touches A and the right boundary, earning 3 × 5 × 1 = 15."],
    ["Clear all three · 35","Finish with C. Clearing A and B earns 30 while C stays, then C alone earns 5. Finishing with A earns 33 and finishing with B earns 9."],
  ],
  misconception:"Removing the first balloon joins its two neighbors. Treating the remaining sides as independent then loses the new interaction.",
  debug:"For two balloons valued 3 and 7 the first product is 21 either way. Keep 7 for the last reward to get 28.",
  fill:"Which two positions are guaranteed to surround the final balloon in interval [l, r]?",
  edgeCases:["An empty side contributes zero.","A balloon of value zero may be worth removing early.","A single balloon earns its own value."],
  revision:"Trace the physical row after every removal and compare the score to the interval recurrence.",
  further:"Store the final choice for every interval, then output a removal order by visiting both children before that choice.",
  quiz:{question:"Why can the two sides of the last balloon be solved separately?",answers:["All removals pay the same amount","The last balloon keeps the sides apart","The largest balloon is always last"],correct:1,feedback:"The chosen balloon remains present while both sides are cleared, so their changing neighbors never cross it."},
  practice:{
    title:"Maximize the removal reward",
    description:"Remove all balloons in any order. Each removal earns the product of the balloon’s value and the current nearest surviving values to its left and right. Use 1 for a missing neighbor. Find the maximum total reward.",
    format:"Read n and then n integer values in row order. Print the maximum reward.",
    constraints:"1 ≤ n ≤ 70 and 0 ≤ values ≤ 100.",
    input:"3\n3 1 5\n",output:"35\n",
    hints:["Try choosing the balloon removed last instead of the first.","Add permanent boundary values of 1 and fill the table from short intervals to long ones."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int best[72][72];
int main(void) {
    int n, a[72];
    if (scanf("%d", &n) != 1) return 1;
    a[0] = a[n+1] = 1;
    for (int i = 1; i <= n; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    for (int len = 1; len <= n; len++) {
        for (int l = 1; l + len - 1 <= n; l++) {
            int r = l + len - 1;
            for (int k = l; k <= r; k++) {
                int last = a[l-1] * a[k] * a[r+1];
                int score = best[l][k-1] + last + best[k+1][r];
                if (score > best[l][r]) best[l][r] = score;
            }
        }
    }
    printf("%d\n", best[1][n]);
    return 0;
}`,
    python:String.raw`import sys

n, *values = map(int, sys.stdin.read().split())
a = [1] + values + [1]
best = [[0] * (n + 2) for _ in range(n + 2)]
for length in range(1, n + 1):
    for l in range(1, n - length + 2):
        r = l + length - 1
        for k in range(l, r + 1):
            last = a[l-1] * a[k] * a[r+1]
            score = best[l][k-1] + last + best[k+1][r]
            best[l][r] = max(best[l][r], score)
print(best[1][n])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n+2];
        a[0] = a[n+1] = 1;
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        int[][] best = new int[n+2][n+2];
        for (int len = 1; len <= n; len++) {
            for (int l = 1; l + len - 1 <= n; l++) {
                int r = l + len - 1;
                for (int k = l; k <= r; k++) {
                    int last = a[l-1] * a[k] * a[r+1];
                    int score = best[l][k-1] + last + best[k+1][r];
                    best[l][r] = Math.max(best[l][r], score);
                }
            }
        }
        System.out.println(best[1][n]);
    }
}`,
  },
}]);
