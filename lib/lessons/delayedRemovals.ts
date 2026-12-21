import { defineTopics } from "./define.ts";

export const delayedRemovals = defineTopics([{
  id:"delayed-removals",stage:9,minutes:19,
  title:"Interval DP with delayed removals",
  objective:"Decide when to save matching tiles for a later, larger scoring group.",
  prerequisites:"Interval DP, memoization and recursive subproblems.",
  analogy:"A bonus grows with the square of a group’s size. Moving a separator out of the way can turn two small rewards into one large one.",
  explanation:"Let F(l,r,k) solve the substring from l to r with k extra copies of its last color attached to the right. Fold adjacent matching suffix tiles into k. Either score the group now and solve the prefix, or clear a gap to an earlier matching tile i. In the second case the group joins i, so carry k + 1 copies into F(l,i,k+1).",
  invariant:"An adjacent run can stay together in an optimal plan. If its copies leave in different moves, moving them together to the larger scoring group only helps because the reward is quadratic. Keeping the run until that move preserves the separator it already formed. The final group therefore leaves alone or first joins an earlier equal tile. That join requires clearing the entire gap, whose moves can be scored independently.",
  pseudocode:"F(l,r,k) = 0 if l > r\nfold the matching suffix into k\nbest = F(l,r−1,0) + (k+1)²\nfor each i < r with the same color:\n  clear = F(i+1,r−1,0)\n  best = max(best, clear + F(l,i,k+1))\nreturn and memoize best",
  time:"O(n⁴) upper bound for O(n³) states with a linear scan each",
  space:"O(n³) for memoized scores and O(n) call depth",
  trace:[
    ["ABAA · score the end now for six total","The last two tiles match. Fold them into one A with one carried copy. Taking AA earns four, and clearing the remaining AB earns two more. Enter six under End."],
    ["Clear B · earn one","To connect the final pair to the first A, remove the separator B. It scores one point. The first A is now beside both saved tiles."],
    ["A + 2 · earn nine together","The subproblem for the leftmost A has two extra copies attached. Score all three for nine. The gap reward remains separate."],
    ["Join wins · ten points","Combine one from the gap with nine from AAA. Ten beats the immediate plan of six. Pin Best on the All row to compare both strategies."],
  ],
  misconception:"An interval alone cannot determine its reward. A lone A scores one on its own and nine when two matching copies are carried in.",
  debug:"Reset the carry to zero in the gap. Only the matching left interval inherits the saved group.",
  fill:"Why must every tile between the two matching endpoints be removed before their groups can join?",
  edgeCases:["An empty interval scores zero.","A uniform run of n tiles scores n².","With all different colors every move scores one."],
  revision:"Replace B by BB. Calculate the End and Join scores for ABBAA.",
  further:"Store the winning split in each state and reconstruct a sequence of removals.",
  quiz:{question:"The rightmost tile already has two carried copies. How many copies move to an earlier matching tile?",answers:["1","2","3"],correct:2,feedback:"Pass the current tile plus both carried copies. The earlier tile is already in the receiving interval."},
  practice:{
    title:"Save a matching group",
    description:"Remove any nonempty contiguous group of identical letters, earning its length squared. The remaining parts close up. Find the greatest total score after removing all letters.",
    format:"Read one string of uppercase English letters. Print the maximum integer score.",
    constraints:"1 ≤ string length ≤ 60.",
    input:"ABAA\n",output:"10\n",
    hints:["Record the number of equal tiles attached to the right boundary.","Try every earlier match as a place to keep the group. Clear the gap with zero carry."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>
static int memo[60][60][60];
static char s[61];
static int best(int l, int r, int k) {
    if (l > r) return 0;
    while (l < r && s[r-1] == s[r]) { r--; k++; }
    if (memo[l][r][k]) return memo[l][r][k];
    int ans = best(l,r-1,0)+(k+1)*(k+1);
    for (int i = l; i < r; i++) if (s[i] == s[r]) {
        int join = best(i+1,r-1,0)+best(l,i,k+1);
        if (join > ans) ans = join;
    }
    return memo[l][r][k] = ans;
}
int main(void) {
    if (scanf("%60s",s) != 1) return 1;
    printf("%d\n",best(0,(int)strlen(s)-1,0));
    return 0;
}`,
    python:String.raw`from functools import lru_cache

s = input().strip()

@lru_cache(None)
def best(l, r, k):
    if l > r:
        return 0
    while l < r and s[r-1] == s[r]:
        r -= 1
        k += 1
    ans = best(l,r-1,0) + (k+1)**2
    for i in range(l,r):
        if s[i] == s[r]:
            ans = max(ans, best(i+1,r-1,0) + best(l,i,k+1))
    return ans

print(best(0,len(s)-1,0))`,
    java:String.raw`import java.util.Scanner;

public class Main {
    static String s;
    static int[][][] memo;
    static int best(int l, int r, int k) {
        if (l > r) return 0;
        while (l < r && s.charAt(r-1) == s.charAt(r)) { r--; k++; }
        if (memo[l][r][k] != 0) return memo[l][r][k];
        int ans = best(l,r-1,0)+(k+1)*(k+1);
        for (int i = l; i < r; i++) if (s.charAt(i) == s.charAt(r)) {
            int join = best(i+1,r-1,0)+best(l,i,k+1);
            ans = Math.max(ans,join);
        }
        return memo[l][r][k] = ans;
    }
    public static void main(String[] args) {
        s = new Scanner(System.in).next();
        int n = s.length();
        memo = new int[n][n][n];
        System.out.println(best(0,n-1,0));
    }
}`,
  },
}]);
