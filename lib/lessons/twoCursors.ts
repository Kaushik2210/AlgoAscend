import { defineTopics } from "./define.ts";

export const twoCursors = defineTopics([{
  id:"two-cursors",stage:14,minutes:30,
  title:"Coding mock: Type with two cursors",
  objective:"Minimize total movement by remembering where the idle cursor waits after each press.",
  prerequisites:"Prefix DP, absolute distance and rolling arrays.",
  analogy:"Imagine typing a PIN with two fingers on a ruler. The last key tells you where one finger is. You only need to record the position of the other one.",
  explanation:"Label the cursor that just typed as active. Its location is the last digit of the prefix. Store the cheapest cost for each of the ten possible idle positions. To type the next digit, move the active cursor and keep the idle position, or move the idle cursor and leave the old active cursor behind. Before the first press, call 0 active and 9 idle.",
  invariant:"Every way to type a longer prefix ends with one of those two choices. For a fixed prefix and idle position, both cursor locations are known. Every future sequence of moves costs the same from those locations, so we may discard any more expensive history.",
  pseudocode:"last = 0, cost[9] = 0, all other costs infinite\nfor digit x:\n  reset next to infinity\n  for each reachable idle position p:\n    minimize next[p] with cost[p] + |last - x|\n    minimize next[last] with cost[p] + |p - x|\n  cost = next, last = x\nreturn minimum cost",
  time:"O(10n) for n digits and ten idle positions",
  space:"O(10) auxiliary space for two cost arrays",
  trace:[
    ["Type 1 · choose a cursor","Start on 0 and 9. Moving from 0 costs one and leaves 9 idle. Starting from 9 costs eight and leaves 0 idle. The table shows all possible idle positions for this example. A dash marks an impossible state."],
    ["Type 8 · park on 1","From the cheaper prefix, 9 moves one step to 8. The cursor on 1 now waits. The total is two. Keeping 9 idle instead would cost eight so far."],
    ["Type 1 · switch for free","The idle cursor is already on 1. Use it and leave the other cursor on 8. The cost stays at two. Select the cell in row 181, column 8 to see how it contributes to the final step."],
    ["Type 9 · take the last step","Move the cursor on 8 one step to 9, leaving 1 idle. The total is three. Keeping 8 idle would require moving from 1 to 9, for a total of ten."],
  ],
  misconception:"Moving the closest cursor can waste a useful position. For 450, using the left cursor for 4 and 5 costs five, then returning it to 0 costs another five. Using the right cursor for 4 and 5 costs six in total and leaves 0 ready.",
  debug:"Several histories can leave the same idle digit. Take the minimum on both transitions and reset the next row before each press.",
  fill:"If the idle cursor types the next digit, which position becomes idle?",
  edgeCases:["Leading zeros are presses.","Repeated digits can cost zero.","The cursors may occupy the same position."],
  revision:"Trace 1810. Which cursor should type the last digit, and what is the new minimum?",
  further:"Recover a sequence of cursor choices by saving the winning predecessor of each state.",
  quiz:{question:"After typing 27 the idle cursor is on 2. If it types 5, which position becomes idle?",answers:["2","5","7"],correct:2,feedback:"The active cursor was on the last digit, 7. It stays there when the other cursor moves to 5."},
  practice:{
    title:"Type with two cursors",
    description:"Digits 0 through 9 lie in order on a straight line without wraparound. Two cursors start at 0 and 9. For each digit in order, move either cursor to it and press. Movement costs the absolute difference between positions. Presses are free. Cursors may cross or share a digit. Minimize the total movement.",
    format:"Read one string of decimal digits, preserving leading zeros. Print the minimum total movement.",
    constraints:"The string has 1 to 1000 digits.",
    input:"1819\n",output:"3\n",
    hints:["The cursor that just typed is on the last digit.","Switching cursors leaves the previous digit idle. Minimize over all previous idle positions."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <stdlib.h>
#define INF 1000000
int main(void) {
    char digits[1001];
    if (scanf("%1000s", digits) != 1) return 1;
    int cost[10], last = 0;
    for (int p = 0; p < 10; p++) cost[p] = INF;
    cost[9] = 0;
    for (int i = 0; digits[i]; i++) {
        int x = digits[i] - '0', next[10];
        for (int p = 0; p < 10; p++) next[p] = INF;
        for (int p = 0; p < 10; p++) {
            int keep = cost[p] + abs(last - x);
            int swap = cost[p] + abs(p - x);
            if (keep < next[p]) next[p] = keep;
            if (swap < next[last]) next[last] = swap;
        }
        for (int p = 0; p < 10; p++) cost[p] = next[p];
        last = x;
    }
    int best = cost[0];
    for (int p = 1; p < 10; p++) if (cost[p] < best) best = cost[p];
    printf("%d\n", best);
    return 0;
}`,
    python:String.raw`digits = input().strip()
cost = [float('inf')] * 10
cost[9] = 0
last = 0
for x in map(int, digits):
    nxt = [float('inf')] * 10
    for p, value in enumerate(cost):
        nxt[p] = min(nxt[p], value + abs(last - x))
        nxt[last] = min(nxt[last], value + abs(p - x))
    cost, last = nxt, x
print(min(cost))`,
    java:String.raw`import java.util.*;
class Main {
    public static void main(String[] args) {
        String digits = new Scanner(System.in).next();
        int[] cost = new int[10];
        Arrays.fill(cost, 1000000);
        cost[9] = 0;
        int last = 0;
        for (int i = 0; i < digits.length(); i++) {
            int x = digits.charAt(i) - '0';
            int[] next = new int[10];
            Arrays.fill(next, 1000000);
            for (int p = 0; p < 10; p++) {
                next[p] = Math.min(next[p], cost[p] + Math.abs(last - x));
                next[last] = Math.min(next[last], cost[p] + Math.abs(p - x));
            }
            cost = next;
            last = x;
        }
        System.out.println(Arrays.stream(cost).min().getAsInt());
    }
}`,
  },
}]);
