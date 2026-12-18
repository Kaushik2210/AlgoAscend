import { defineTopics } from "./define.ts";

export const dequeJumps = defineTopics([{
  id:"monotone-deque-jumps",stage:9,minutes:17,
  title:"Jump scores with a monotone deque",
  objective:"Turn a DP that scans the last k positions into a single pass and explain why each deletion is safe.",
  prerequisites:"One-dimensional DP, sliding windows and double-ended queues.",
  analogy:"A coupon with a higher value and a later expiration makes a weaker coupon useless. Keep the best valid coupon at the front.",
  explanation:"Let best[i] be the highest total on landing at i. You can jump from any index in [i−k, i−1], so add the largest score in that window to reward[i]. Store candidate indices in a deque. Discard expired indices from the front. Read the winner, compute the new score and remove weaker or equal scores from the back before inserting i.",
  invariant:"Indices increase and their scores strictly decrease from front to back. A newer index with at least the same score remains reachable for every future jump that could have used the older one. Removing the older index preserves every future maximum.",
  pseudocode:"best[0] = reward[0]\nq = deque([0])\nfor i from 1 to n−1:\n  while q.front < i−k: pop front\n  best[i] = reward[i] + best[q.front]\n  while q and best[q.back] ≤ best[i]: pop back\n  push i at back\nreturn best[n−1]",
  time:"O(n) because every index enters once and leaves at most once",
  space:"O(n) for the scores and index storage, with at most k + 1 active indices",
  trace:[
    ["Start at 0 · deque [0]","The rewards are 6, −5, −3, 4, −2, 2. Each jump covers one or two positions. Collect the starting 6 even if it is the only tile."],
    ["Land at 1 · deque [0, 1]","From 0 we get 6 − 5 = 1. Keep both options. The lower score at 1 will last one turn longer."],
    ["Land at 2 · deque [0, 2]","Jump directly from 0 for 6 − 3 = 3. Drop index 1 from the back because 2 scores more and expires later."],
    ["Land at 3 · deque [3]","Index 0 is now three steps away. Remove it from the front. Take 3 from index 2 and add 4 to reach 7. This new score dominates index 2."],
    ["Finish at 5 · score 9","Landing at 4 gives 7 − 2 = 5. For the final jump, index 3 is still in range and beats 4. Follow the From row back to recover 0 → 2 → 3 → 5."],
  ],
  misconception:"Comparing raw rewards discards the points earned along the way. Compare cumulative landing scores.",
  debug:"Try k = 1 with negative rewards. The only legal result is their sum, since no tile can be skipped.",
  fill:"Which comparison evicts an expired index while keeping a jump of exactly k positions legal?",
  edgeCases:["A single tile contributes its reward once.","With equal scores prefer the newer index.","The first and last rewards are mandatory even when negative."],
  revision:"Explain the two different reasons a candidate can disappear, one at each end of the deque.",
  further:"Keep only active index and score pairs to reduce auxiliary storage to O(k).",
  quiz:{question:"Why can an older equal score leave the back?",answers:["Equal scores must come from the same path","The newer score stays in range at least as long","The next tile must have a positive reward"],correct:1,feedback:"Any later jump that can still use the old index can also use the newer index for the same total."},
  practice:{
    title:"Cross the reward tiles",
    description:"Start on tile 0 and finish on tile n−1. Jump forward between 1 and k positions each time. Collect the signed reward on every visited tile, including both endpoints. Find the maximum possible total.",
    format:"Read n and k, followed by n integer rewards in order. Print the maximum total.",
    constraints:"1 ≤ k ≤ n ≤ 500. Each reward is between −1000000 and 1000000.",
    input:"6 2\n6 -5 -3 4 -2 2\n",output:"9\n",
    hints:["Write down the best total ending at each tile.","When a new total is at least as large as the last candidate, remove that candidate."],
  },
  code:{
    c:String.raw`#include <stdio.h>
int main(void) {
    int n, k, best[500], q[500], head = 0, tail = 0;
    if (scanf("%d%d", &n, &k) != 2) return 1;
    for (int i = 0; i < n; ++i) {
        int reward;
        if (scanf("%d", &reward) != 1) return 1;
        while (head < tail && q[head] < i - k) ++head;
        best[i] = reward + (i ? best[q[head]] : 0);
        while (head < tail && best[q[tail - 1]] <= best[i]) --tail;
        q[tail++] = i;
    }
    printf("%d\n", best[n - 1]);
    return 0;
}`,
    python:String.raw`from collections import deque
import sys

n, k, *reward = map(int, sys.stdin.read().split())
best = [reward[0]]
q = deque([0])
for i in range(1, n):
    while q[0] < i - k:
        q.popleft()
    best.append(reward[i] + best[q[0]])
    while q and best[q[-1]] <= best[i]:
        q.pop()
    q.append(i)
print(best[-1])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt();
        int[] best = new int[n];
        Deque<Integer> q = new ArrayDeque<>();
        best[0] = in.nextInt();
        q.addLast(0);
        for (int i = 1; i < n; ++i) {
            while (q.getFirst() < i - k) q.removeFirst();
            best[i] = in.nextInt() + best[q.getFirst()];
            while (!q.isEmpty() && best[q.getLast()] <= best[i]) q.removeLast();
            q.addLast(i);
        }
        System.out.println(best[n - 1]);
    }
}`,
  },
}]);
