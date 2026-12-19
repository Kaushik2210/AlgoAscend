import { defineTopics } from "./define.ts";

export const disjointSegments = defineTopics([{
  id:"disjoint-segment-sum",stage:14,minutes:30,
  title:"Coding mock: Exactly k disjoint segments",
  objective:"Maximize the sum of exactly k nonempty subarrays by separating a segment ending here from the best result anywhere so far.",
  prerequisites:"Maximum subarray, rolling DP and impossible states.",
  analogy:"An editor must choose exactly k clips from a timeline. A clip can continue through the next frame only if it reached the previous one. A new clip can start after any earlier selection.",
  explanation:"After each item, end[j] is the best sum using exactly j segments with the last one ending at this item. Best[j] allows the last segment to end anywhere in the prefix. To use a new value x, either extend the previous end[j] or start a segment after the previous best[j−1]. Add x to the better choice. Best[j] can also skip x. Update j downward so the same item cannot start multiple segments.",
  invariant:"A last segment ending here either starts here or also includes the previous item. The former follows any valid j−1 segments from the earlier prefix. The latter follows a valid j-segment selection ending at the previous item. These cases exhaust all valid endings. The best prefix solution either uses this ending or skips the item.",
  pseudocode:"best[0] = 0, other entries and all end entries = −infinity\nfor each value x at position i starting at 1:\n  for j from min(i,k) down to 1:\n    end[j] = x + max(end[j], best[j−1])\n    best[j] = max(best[j], end[j])\nreturn best[k]",
  time:"O(n × k) for n values and k required segments",
  space:"O(k) auxiliary space for two rolling arrays",
  trace:[
    ["Read 4 · one segment","Choose exactly two segments from 4, −5, 3, 2, −1, 4. End 1 and Best 1 both start at 4. A second nonempty segment is impossible so far."],
    ["Read −5 · two segments cost a loss","Using two segments after two positions forces [4] and [−5]. Their sum is −1. A single segment can skip the loss and keep 4."],
    ["Read 3 and 2 · best two = 9","Start a second segment at 3 after the earlier 4. The sum becomes 7. Extend it by 2 for a total of 9, leaving the −5 outside both segments."],
    ["Read −1 · End 2 is 8, Best 2 is 9","Keeping the second segment open costs one point. The prefix best can skip this item and keep 9, but then that segment no longer touches the next position."],
    ["Read 4 · best two = 12","Extend the ending total of 8 to get 12. Starting a fresh second segment would yield only 5 + 4. Choose [4] and [3, 2, −1, 4]."],
  ],
  misconception:"Initializing every count to zero silently permits empty segments. That gives invalid answers when the input contains losses.",
  debug:"For −4, −2, −7, −1 and k = 2, the answer is −3. Zero would mean taking no segments.",
  fill:"Why can the old prefix best start a new segment but not necessarily extend the previous segment?",
  edgeCases:["All-negative inputs still require exactly k segments.","Adjacent segments may share a boundary but never a position.","With k = n every value is selected."],
  revision:"Trace the last two steps and explain why extending the earlier best of 9 would skip a required position.",
  further:"Keep the predecessor choice for each ending state to reconstruct all selected ranges.",
  quiz:{question:"With values 5, −2, 6 and exactly three segments, what is the maximum sum?",answers:["11","9","6"],correct:1,feedback:"All three positions must be used as singleton segments. Their sum is 9."},
  practice:{
    title:"Select exactly k clips",
    description:"Choose exactly k nonempty contiguous segments of the input. They cannot overlap, but they may be adjacent. Maximize the sum of the selected elements. Every position can be used at most once.",
    format:"Read n k and then n signed integers in order. Print the maximum sum.",
    constraints:"1 ≤ n ≤ 500, 1 ≤ k ≤ min(n, 50). Values range from −1000000 to 1000000.",
    input:"6 2\n4 -5 3 2 -1 4\n",output:"12\n",
    hints:["Track both the best selection ending at the current item and the best selection anywhere in the prefix.","Update counts downward. Only a selection ending at the immediately previous position can extend."],
  },
  code:{
    c:String.raw`#include <stdio.h>
int main(void) {
    int n, k, best[51], end[51];
    if (scanf("%d%d", &n, &k) != 2) return 1;
    best[0] = 0;
    for (int j = 1; j <= k; j++) best[j] = end[j] = -1000000000;
    for (int i = 1; i <= n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 1;
        for (int j = i < k ? i : k; j >= 1; j--) {
            int prev = end[j] > best[j-1] ? end[j] : best[j-1];
            end[j] = x + prev;
            if (end[j] > best[j]) best[j] = end[j];
        }
    }
    printf("%d\n", best[k]);
    return 0;
}`,
    python:String.raw`import sys

data = (int(x) for line in sys.stdin for x in line.split())
n, k = next(data), next(data)
best = [0] + [float('-inf')] * k
end = [float('-inf')] * (k + 1)
for i in range(1, n + 1):
    x = next(data)
    for j in range(min(i, k), 0, -1):
        end[j] = x + max(end[j], best[j-1])
        best[j] = max(best[j], end[j])
print(best[k])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt();
        int[] best = new int[k+1], end = new int[k+1];
        Arrays.fill(best, -1000000000);
        Arrays.fill(end, -1000000000);
        best[0] = 0;
        for (int i = 1; i <= n; i++) {
            int x = in.nextInt();
            for (int j = Math.min(i, k); j >= 1; j--) {
                end[j] = x + Math.max(end[j], best[j-1]);
                best[j] = Math.max(best[j], end[j]);
            }
        }
        System.out.println(best[k]);
    }
}`,
  },
}]);
