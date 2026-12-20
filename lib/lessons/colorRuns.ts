import { defineTopics } from "./define.ts";

export const colorRuns = defineTopics([{
  id:"exact-color-runs",stage:14,minutes:30,
  title:"Coding mock: Exactly k color runs",
  objective:"Minimize the price of painting a row when changing color starts a new run and exactly k runs are required.",
  prerequisites:"Prefix DP, impossible states and rolling arrays.",
  analogy:"Paint a fence in red and blue stripes. Extending the last stripe uses the same color. A new stripe begins only when the color changes.",
  explanation:"Track the least cost for each exact number of runs and ending color. To end in red, either extend an existing red run or switch from blue with one fewer run. Add the red price to the cheaper source. Apply the symmetric rule for blue. Compute both new costs before writing them and process counts downward to preserve the previous prefix.",
  invariant:"Every nonempty coloring ends in exactly one color. Removing its last panel either preserves the number of runs or removes one whole run. These are precisely the two sources considered by the transition. The first panel always starts one run. Taking the cheaper ending color at exactly k therefore gives the optimum.",
  pseudocode:"fill red and blue with infinity\nred[1], blue[1] = prices of panel 1\nfor each later panel with costs r, b:\n  for j from k down to 1:\n    nextR = r + min(red[j], blue[j−1])\n    nextB = b + min(blue[j], red[j−1])\n    replace both entries at j\nreturn min(red[k], blue[k])",
  time:"O(n × k) for two endings per run count",
  space:"O(k) auxiliary space for rolling costs",
  trace:[
    ["Panel 1 · red 1, blue 7","Columns count painted panels. R and B name the final color, and the number is the exact run count. Two runs are impossible with only one panel."],
    ["Panel 2 · red 1, blue 6","Two red panels cost two. For two runs ending blue, switch from the first red panel and pay 1 + 6 = 7. The reverse switch costs 7 + 1 = 8."],
    ["Panel 3 · red 2, blue 1","For two runs ending blue, continuing costs 7 + 1. Switching from two red panels costs just 2 + 1 = 3. The best single red run now costs four."],
    ["Panel 4 · red 6, blue 2","Stay blue for 3 + 2 = 5 or switch from a single red run for 4 + 2 = 6. Ending red with two runs costs 16. The optimum is red, red, blue, blue."],
  ],
  misconception:"Counting color changes as runs misses the first run. Exactly k runs means k−1 changes.",
  debug:"For k = 1 the only legal paintings are all red and all blue. An answer using both colors suggests an impossible zero-run state was initialized to zero.",
  fill:"Which previous color and run count can start a new red run numbered j?",
  edgeCases:["One panel always makes one run.","With k = n colors must alternate.","Zero-cost panels still contribute to runs."],
  revision:"Trace both ways of reaching the final two-run blue cell. Identify the panel where the winning painting switches.",
  further:"Record the winning predecessor for each state and reconstruct one optimal painting.",
  quiz:{question:"How many runs are in red, red, blue, red, red?",answers:["3","2","5"],correct:0,feedback:"The first red pair, the blue panel and the last red pair form three maximal blocks."},
  practice:{
    title:"Paint the fence in stripes",
    description:"Paint each panel either red or blue. A run is a maximal contiguous block of one color. Find the minimum total price for exactly k runs.",
    format:"Read n k and then n pairs of red and blue prices in order. Print the minimum price.",
    constraints:"1 ≤ k ≤ n ≤ 300. Each price is an integer from 0 to 1000000.",
    input:"4 2\n1 7\n1 6\n2 1\n6 2\n",output:"5\n",
    hints:["Remember the final color as well as the exact run count.","Switching costs a run. Scan counts downward and leave the zero-run entries unreachable."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int smaller(int a, int b) { return a < b ? a : b; }
int main(void) {
    int n, k, red[301], blue[301];
    if (scanf("%d%d", &n, &k) != 2) return 1;
    for (int j = 0; j <= k; j++) red[j] = blue[j] = 1000000000;
    if (scanf("%d%d", &red[1], &blue[1]) != 2) return 1;
    for (int i = 1; i < n; i++) {
        int r, b;
        if (scanf("%d%d", &r, &b) != 2) return 1;
        for (int j = k; j >= 1; j--) {
            int nr = r + smaller(red[j], blue[j-1]);
            int nb = b + smaller(blue[j], red[j-1]);
            red[j] = nr;
            blue[j] = nb;
        }
    }
    printf("%d\n", smaller(red[k], blue[k]));
    return 0;
}`,
    python:String.raw`import sys

it = (int(x) for line in sys.stdin for x in line.split())
n, k = next(it), next(it)
red = [float('inf')] * (k+1)
blue = [float('inf')] * (k+1)
red[1], blue[1] = next(it), next(it)
for _ in range(1, n):
    r, b = next(it), next(it)
    for j in range(k, 0, -1):
        nr = r + min(red[j], blue[j-1])
        nb = b + min(blue[j], red[j-1])
        red[j], blue[j] = nr, nb
print(min(red[k], blue[k]))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt();
        int[] red = new int[k+1], blue = new int[k+1];
        Arrays.fill(red, 1000000000);
        Arrays.fill(blue, 1000000000);
        red[1] = in.nextInt();
        blue[1] = in.nextInt();
        for (int i = 1; i < n; i++) {
            int r = in.nextInt(), b = in.nextInt();
            for (int j = k; j >= 1; j--) {
                int nr = r + Math.min(red[j], blue[j-1]);
                int nb = b + Math.min(blue[j], red[j-1]);
                red[j] = nr;
                blue[j] = nb;
            }
        }
        System.out.println(Math.min(red[k], blue[k]));
    }
}`,
  },
}]);
