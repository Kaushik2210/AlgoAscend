import { defineTopics } from "./define.ts";

export const rotatingDial = defineTopics([{
  id:"rotating-dial",stage:14,minutes:30,
  title:"Coding mock: Spell on a rotating dial",
  objective:"Choose among repeated letters on a circular dial to minimize rotations and button presses.",
  prerequisites:"Rolling DP rows and circular distances.",
  analogy:"Imagine a label maker with duplicate keys around its rim. A slightly longer first turn can put the next key within easy reach.",
  explanation:"Store the minimum cost of spelling the current prefix with each dial position aligned. Initially only position zero is reachable for free. For each requested letter, try every position j with that letter. Coming from i costs the shorter circular distance plus one press. Keep the cheapest arrival at each j.",
  invariant:"Two ways to spell the same prefix and end at the same position have identical future choices. Keep only the cheaper one. Different occurrences of the same letter can have different continuation costs, so retain each position separately. Every valid spelling has a predecessor in the previous row.",
  pseudocode:"dp[0] = 0, all other costs = infinity\nfor each requested letter:\n  reset next to infinity\n  for each matching j and previous position i:\n    gap = abs(i−j)\n    relax next[j] with dp[i] + min(gap,n−gap) + 1\n  dp = next\nreturn minimum finite cost or −1",
  time:"O(mn²) for m requested letters and n dial positions",
  space:"O(n) auxiliary space for the two rolling rows",
  trace:[
    ["Start · A at 0","The ring is ABXXXCBX. Only A at 0, B at 1, B at 6 and C at 5 can be requested by BCA. The table omits unused positions, but rotations still cross them."],
    ["Press B · two options","Turn one step to 1 and press for a total of two. Or wrap backward two steps to 6 and press for three. Keep both choices."],
    ["Press C · the farther B wins","From 1 the four rotations and a press bring the total to seven. From 6 one rotation and a press bring it to five. Pin C at 5 to see the cheaper arrival."],
    ["Press A · finish at nine","From 5, turn three steps through 6 and 7 to 0. Add one press to five plus three. Starting with the nearest B would have cost eleven."],
  ],
  misconception:"Keeping just the cheapest cost for each letter loses where the dial stopped. The next rotation can reverse which choice wins.",
  debug:"Repeated presses still cost one each. Test a target with no matching position and return −1 if the final row is unreachable.",
  fill:"What information about a prefix determines the cost of typing the next letter?",
  edgeCases:["A single key never requires a rotation.","You can rotate across position zero.","Missing letters make the entire word impossible."],
  revision:"Spell BAB instead of BCA. Does the closer first B now win?",
  further:"Speed up a row by duplicating the ring and propagating costs in both directions.",
  quiz:{question:"An eight-position dial is at 7. What is the cost to press the key at 1?",answers:["2","3","7"],correct:1,feedback:"Turn through 0 to 1 in two moves, then pay for one press."},
  practice:{
    title:"Spell on a rotating dial",
    description:"A circular dial starts aligned at index 0. A step in either direction costs one. Pressing the aligned letter costs one and keeps that position aligned. Find the minimum cost to spell the target exactly.",
    format:"Read the dial string on the first line and the target on the second. Print the minimum total cost or −1 if impossible.",
    constraints:"Both strings contain 1 to 100 uppercase English letters. Positions follow the dial string in circular order.",
    input:"ABXXXCBX\nBCA\n",output:"9\n",
    hints:["A DP state needs the position after pressing, even if several keys have the same letter.","For gap g on a dial of length n use min(g,n−g) plus one."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define INF 1000000
int main(void) {
    char dial[101], word[101];
    int dp[100] = {0}, next[100];
    if (scanf("%100s%100s",dial,word) != 2) return 1;
    int n = (int)strlen(dial);
    for (int i = 1; i < n; i++) dp[i] = INF;
    for (int k = 0; word[k]; k++) {
        for (int j = 0; j < n; j++) {
            next[j] = INF;
            if (dial[j] != word[k]) continue;
            for (int i = 0; i < n; i++) {
                int gap = abs(i-j);
                int cost = dp[i]+(gap < n-gap ? gap : n-gap)+1;
                if (cost < next[j]) next[j] = cost;
            }
        }
        for (int i = 0; i < n; i++) dp[i] = next[i];
    }
    int ans = INF;
    for (int i = 0; i < n; i++) if (dp[i] < ans) ans = dp[i];
    printf("%d\n",ans == INF ? -1 : ans);
    return 0;
}`,
    python:String.raw`dial, word = input().strip(), input().strip()
n = len(dial)
inf = float('inf')
dp = [0] + [inf]*(n-1)
for letter in word:
    row = [inf]*n
    for j, key in enumerate(dial):
        if key != letter:
            continue
        for i, cost in enumerate(dp):
            gap = abs(i-j)
            row[j] = min(row[j], cost + min(gap,n-gap) + 1)
    dp = row
answer = min(dp)
print(-1 if answer == inf else answer)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String dial = in.next(), word = in.next();
        int n = dial.length(), inf = 1000000;
        int[] dp = new int[n];
        Arrays.fill(dp,inf);
        dp[0] = 0;
        for (char letter : word.toCharArray()) {
            int[] row = new int[n];
            Arrays.fill(row,inf);
            for (int j = 0; j < n; j++) {
                if (dial.charAt(j) != letter) continue;
                for (int i = 0; i < n; i++) {
                    int gap = Math.abs(i-j);
                    row[j] = Math.min(row[j],dp[i]+Math.min(gap,n-gap)+1);
                }
            }
            dp = row;
        }
        int ans = Arrays.stream(dp).min().getAsInt();
        System.out.println(ans == inf ? -1 : ans);
    }
}`,
  },
}]);
