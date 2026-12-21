import { defineTopics } from "./define.ts";

export const equalTowers = defineTopics([{
  id:"equal-towers",stage:14,minutes:30,
  title:"Coding mock: Build equal towers",
  objective:"Maximize a shared height by recording the best shorter tower for every possible height difference.",
  prerequisites:"Knapsack DP, rolling arrays and state compression.",
  analogy:"A builder can leave each block on the ground or put it on either tower. A block taller than the current gap makes the towers trade places.",
  explanation:"Let best[d] be the tallest shorter tower achievable with gap d. For a block of height x, skip it, add it to the taller tower, or add it to the shorter one. The last choice changes the gap to |d−x| and increases the smaller height by min(d,x). Read from the previous row so each block is used once.",
  invariant:"At a fixed gap, increasing the smaller height raises both towers equally. Every future choice changes the gap independently of the baseline height, so a lower pair at that gap can never do better. For the shorter-side move the new heights are h+x and h+d. Their minimum is h+min(x,d), even if their order flips.",
  pseudocode:"best[0] = 0, all other gaps unreachable\nfor each block x:\n  next = copy of best\n  for each reachable (gap d, shorter height h):\n    maximize next[d+x] with h\n    maximize next[abs(d−x)] with h + min(d,x)\n  best = next\nreturn best[0]",
  time:"O(n × S) for total block height S",
  space:"O(S) for old and new gap rows",
  trace:[
    ["Block 2 · gaps 0 and 2","Columns are height differences. Cells show the best shorter height. Skip 2 for two empty towers, or place it on one side for heights 0 and 2. Both shorter heights are zero."],
    ["Block 3 · the towers swap","Add 3 to the shorter side of heights 0 and 2. The new heights are 3 and 2. The gap becomes one and the shorter height increases by two. Placing 3 on the taller side instead gives gap five."],
    ["Try block 5 · heights 7 and 3","Start from heights 2 and 3. Adding 5 to the shorter side gives 7 and 3. The highlighted cell records the new shorter height of 3 at gap 4. Now look back at the +3 row for a gap the same block could close exactly. Only gaps zero through five are shown."],
    ["Close the gap · height 5","Put 2 and 3 on one side and 5 on the other. The shorter height rises from zero to five. All ten units are used, so two equal towers cannot stand any higher."],
  ],
  misconception:"Adding x to the shorter tower can increase the smaller height by less than x. Once the gap closes, the other tower becomes the limit.",
  debug:"With blocks 2 and 3 alone, there is no positive tie. A nonzero answer suggests that a block was used twice in its own update.",
  fill:"At gap d, why does retaining just the greatest shorter height preserve every future optimum?",
  edgeCases:["Leaving both towers empty is legal.","Some blocks may be skipped.","Identical heights still represent separate blocks."],
  revision:"Add a block of height 9 to the example. Find the best tie and identify any unused block.",
  further:"Store one predecessor for each improved gap and recover the two groups of blocks.",
  quiz:{question:"The towers stand at 4 and 7. Add 5 to the shorter side. What are the new gap and shorter height?",answers:["2 and 7","2 and 9","8 and 4"],correct:0,feedback:"The new heights are 9 and 7. The former taller tower now determines the smaller height."},
  practice:{
    title:"Balance the platforms",
    description:"Use each block at most once. Put it on the left tower, put it on the right tower or leave it unused. Maximize the common height of two equal towers. Print the height of one tower. Empty towers have height zero.",
    format:"Read n and then n positive integer block heights. Print the greatest common height achievable.",
    constraints:"1 ≤ n ≤ 50. Each height is between 1 and 100.",
    input:"3\n2 3 5\n",output:"5\n",
    hints:["A pair of towers can be represented by its absolute gap and the smaller height.","For each gap, keep only the best smaller height. Use a copy so one block cannot land on both towers."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <stdlib.h>
static int best[5001], nextRow[5001];
int main(void) {
    int n, total = 0;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 1;
        for (int d = 0; d <= total+x; d++)
            nextRow[d] = d <= total ? best[d] : -1;
        for (int d = 0; d <= total; d++) {
            int h = best[d];
            if (h < 0) continue;
            if (h > nextRow[d+x]) nextRow[d+x] = h;
            int gap = abs(d-x);
            int shorter = h + (d < x ? d : x);
            if (shorter > nextRow[gap]) nextRow[gap] = shorter;
        }
        total += x;
        for (int d = 0; d <= total; d++) best[d] = nextRow[d];
    }
    printf("%d\n", best[0]);
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
n = next(data)
best = [0]
for x in data:
    row = best + [-1] * x
    for d, h in enumerate(best):
        if h < 0:
            continue
        row[d+x] = max(row[d+x], h)
        gap = abs(d-x)
        row[gap] = max(row[gap], h + min(d, x))
    best = row
print(best[0])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] best = {0};
        for (int i = 0; i < n; i++) {
            int x = in.nextInt();
            int[] row = Arrays.copyOf(best, best.length+x);
            Arrays.fill(row, best.length, row.length, -1);
            for (int d = 0; d < best.length; d++) {
                int h = best[d];
                if (h < 0) continue;
                row[d+x] = Math.max(row[d+x], h);
                int gap = Math.abs(d-x);
                row[gap] = Math.max(row[gap], h + Math.min(d, x));
            }
            best = row;
        }
        System.out.println(best[0]);
    }
}`,
  },
}]);
