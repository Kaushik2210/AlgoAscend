import { defineTopics } from "./define.ts";

export const increasingSwapCost = defineTopics([{
  id:"increasing-swap-cost",stage:14,minutes:30,
  title:"Coding mock: Price the swaps",
  objective:"Make two sequences strictly increasing at minimum cost when each position has its own swap price.",
  prerequisites:"Prefix DP, strict comparisons and unreachable states.",
  analogy:"Two timelines arrive as pairs of timestamps. Each pair may have its labels reversed. You can correct a pair for a fee, but both timelines must advance every time.",
  explanation:"Keep two costs for a processed prefix. Keep means its last pair stayed in place. Swap means the last pair was flipped. When both original columns rise, consecutive pairs may have the same orientation. When the crossed comparisons rise, they may have different orientations. Check both conditions independently and add the current price only when the new pair is flipped.",
  invariant:"The last orientation fixes the two values that the next pair must beat. Earlier values cannot affect that comparison once the prefix is valid. Thus the cheapest prefix per orientation dominates all more expensive ones. The straight and crossed comparisons cover all four transitions.",
  pseudocode:"keep = 0, swap = first price\nfor each later pair (a,b) with price c:\n  nextKeep = nextSwap = infinity\n  if a > prevA and b > prevB:\n    consider keep for nextKeep and swap+c for nextSwap\n  if a > prevB and b > prevA:\n    consider swap for nextKeep and keep+c for nextSwap\n  replace both costs together\nreturn the cheaper finite ending or −1",
  time:"O(n) for two orientation tests per position",
  space:"O(1) auxiliary space with two costs and the previous input pair",
  trace:[
    ["Pair 1 · (1, 1) costs 5 to flip","Keeping the first pair costs zero. Flipping it costs five. The equal numbers make both orientations numerically identical, but the prices still differ."],
    ["Pair 2 · (3, 2) costs 6","Either orientation beats both previous ones. Use the free first pair. Keeping now costs zero and swapping now costs six."],
    ["Pair 3 · (5, 3) costs 7","Both columns rise from (3, 2). Crossing fails because 3 does not strictly exceed 3. Keep stays zero. Swap must extend the old swapped prefix for 6 + 7 = 13. The last pair will be (4, 7) with price one."],
    ["Pair 4 · switch for 1","Four cannot follow five. Flipping the last pair gives (7, 4), which beats (5, 3). Keeping it instead requires the earlier swapped prefix costing thirteen. The winning sequences are 1, 3, 5, 7 and 1, 2, 3, 4."],
  ],
  misconception:"Using else-if skips a valid transition when both straight and crossed comparisons succeed. They may have different prices.",
  debug:"Try (1, 5) followed by (5, 2). The first crossed comparison ties at five, so it fails strict increase. Neither orientation works.",
  fill:"Which previous cost can lead to a kept current pair when only the crossed comparisons pass?",
  edgeCases:["A single pair needs no swap.","Ties violate strict increase.","A free swap may be part of the cheapest solution."],
  revision:"Raise the last price to twenty. Find the cheaper prefix that now wins and name the swapped indices.",
  further:"Keep the winning predecessor in each column to reconstruct the paid swaps.",
  quiz:{question:"Only crossed comparisons pass. Keep costs 4, Swap costs 9 and the next fee is 2. What is the new Swap cost?",answers:["11","6","9"],correct:1,feedback:"The current swap must follow the previous keep. Pay four plus two."},
  practice:{
    title:"Repair two timelines",
    description:"Each row contains two values and a fee. You may exchange the two values of any row once for its fee. Make each column strictly increasing from top to bottom at minimum total cost.",
    format:"Read n followed by n rows a b fee. Print the minimum cost, or −1 if no valid arrangement exists.",
    constraints:"1 ≤ n ≤ 500. Values are integers from −1000000 to 1000000. Fees range from 0 to 1000000.",
    input:"4\n1 1 5\n3 2 6\n5 3 7\n4 7 1\n",output:"1\n",
    hints:["Only the last orientation matters to the next row.","Test straight and crossed comparisons independently. Use temporary variables for the new costs."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define INF 1000000000
static int smaller(int x, int y) { return x < y ? x : y; }
int main(void) {
    int n, x, y, keep = 0, swap;
    if (scanf("%d%d%d%d", &n, &x, &y, &swap) != 4) return 1;
    for (int i = 1; i < n; i++) {
        int a, b, price, k = INF, s = INF;
        if (scanf("%d%d%d", &a, &b, &price) != 3) return 1;
        if (a > x && b > y) {
            k = keep;
            s = smaller(s, swap+price);
        }
        if (a > y && b > x) {
            k = smaller(k, swap);
            s = smaller(s, keep+price);
        }
        keep = k;
        swap = s;
        x = a;
        y = b;
    }
    int answer = smaller(keep, swap);
    printf("%d\n", answer == INF ? -1 : answer);
    return 0;
}`,
    python:String.raw`import sys

it = (int(x) for line in sys.stdin for x in line.split())
n, x, y, swap = next(it), next(it), next(it), next(it)
keep = 0
for _ in range(1, n):
    a, b, price = next(it), next(it), next(it)
    k = s = float('inf')
    if a > x and b > y:
        k, s = keep, swap+price
    if a > y and b > x:
        k = min(k, swap)
        s = min(s, keep+price)
    keep, swap = k, s
    x, y = a, b
answer = min(keep, swap)
print(-1 if answer == float('inf') else answer)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), x = in.nextInt(), y = in.nextInt();
        int keep = 0, swap = in.nextInt(), inf = 1000000000;
        for (int i = 1; i < n; i++) {
            int a = in.nextInt(), b = in.nextInt(), price = in.nextInt();
            int k = inf, s = inf;
            if (a > x && b > y) {
                k = keep;
                s = Math.min(s, swap+price);
            }
            if (a > y && b > x) {
                k = Math.min(k, swap);
                s = Math.min(s, keep+price);
            }
            keep = k;
            swap = s;
            x = a;
            y = b;
        }
        int answer = Math.min(keep, swap);
        System.out.println(answer == inf ? -1 : answer);
    }
}`,
  },
}]);
