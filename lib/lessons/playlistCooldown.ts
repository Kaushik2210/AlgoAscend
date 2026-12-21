import { defineTopics } from "./define.ts";

export const playlistCooldown = defineTopics([{
  id:"playlist-cooldown",stage:9,minutes:19,
  title:"Playlist counting with a cooldown",
  objective:"Count playlists that use every song while keeping the last k tracks off limits.",
  prerequisites:"Counting DP, the multiplication rule and modular arithmetic.",
  analogy:"A DJ keeps the last k songs on a shelf. The rest of the catalog splits into songs already played and songs the audience has yet to hear.",
  explanation:"Let dp[t][j] count valid playlists of length t using exactly j different songs. To end with a new song, start with j−1 distinct songs and choose one of n−j+1 unused tracks. To end with a replay, start with j distinct songs and choose from max(0,j−k) available old tracks. Reduce the sum modulo 1,000,000,007.",
  invariant:"The most recent min(t,k) songs of a valid prefix are all distinct. If fewer than k tracks have played, none can repeat yet. Otherwise exactly k used tracks are blocked. Thus every prefix with the same length and distinct count offers the same number of each kind of extension. Every finished list has exactly one final choice.",
  pseudocode:"prev[0] = 1, other entries = 0\nrepeat length times:\n  row[0] = 0\n  for j from 1 through n:\n    fresh = prev[j−1] × (n−j+1)\n    replay = prev[j] × max(0,j−k)\n    row[j] = (fresh + replay) modulo M\n  swap rows\nreturn prev[n]",
  time:"O(length × n) with two transitions per cell",
  space:"O(n) for two rows",
  trace:[
    ["Three songs · cooldown one","Columns count distinct songs. The empty list has one arrangement. The first slot has three choices. Only the last song is blocked on the next turn."],
    ["Two slots · six lists","Choose any first song, then either of the other two. All six lists have exactly two distinct songs."],
    ["Three slots · six in each bucket","After AB, either replay A to get ABA or introduce C to get ABC. Each of the six prefixes contributes one way to each bucket."],
    ["Four slots · 18 complete lists","Six two-song prefixes each have one missing track. Six three-song prefixes each allow two replays. The answer is 6 × 1 + 6 × 2 = 18. The six unfinished lists stay outside the answer."],
  ],
  misconception:"After all songs appear, a replay can use any old song except the k most recent. Multiplying by n ignores the cooldown.",
  debug:"With two songs and cooldown one, every list of length at least two must alternate. Only the choice of the first track remains.",
  fill:"Why does a first appearance come from the column immediately to the left?",
  edgeCases:["At k = 0 immediate replays are allowed.","A playlist shorter than the catalog cannot cover it.","When length equals n each song appears once."],
  revision:"List every valid four-song sequence starting with AB that includes C and compare with the two final transitions.",
  further:"Count playlists that use exactly j songs by returning a different column of the same table.",
  quiz:{question:"You have played five distinct songs and the last two are blocked. How many choices are replays?",answers:["2","3","5"],correct:1,feedback:"The two recently played tracks are distinct. Subtract them from the five used songs."},
  practice:{
    title:"Program the radio hour",
    description:"Build a playlist of L positions using all n distinct songs at least once. A song may not appear among the preceding k positions when it plays. Count valid orders modulo 1000000007.",
    format:"Read n L k. Print the count modulo 1000000007.",
    constraints:"1 ≤ n,L ≤ 100 and 0 ≤ k < n.",
    input:"3 4 1\n",output:"18\n",
    hints:["Track the number of distinct songs in the prefix.","Separate a first appearance from an eligible replay. Only the former increases the distinct count."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define MOD 1000000007
int main(void) {
    int n, length, k;
    long long dp[2][101] = {0};
    if (scanf("%d%d%d", &n, &length, &k) != 3) return 1;
    dp[0][0] = 1;
    for (int t = 1; t <= length; t++) {
        long long *prev = dp[(t-1)%2], *row = dp[t%2];
        row[0] = 0;
        for (int j = 1; j <= n; j++) {
            long long fresh = prev[j-1]*(n-j+1);
            long long replay = prev[j]*(j > k ? j-k : 0);
            row[j] = (fresh + replay) % MOD;
        }
    }
    printf("%lld\n", dp[length%2][n]);
    return 0;
}`,
    python:String.raw`n, length, k = map(int, input().split())
prev = [1] + [0] * n
for _ in range(length):
    row = [0] * (n+1)
    for j in range(1, n+1):
        fresh = prev[j-1] * (n-j+1)
        replay = prev[j] * max(0, j-k)
        row[j] = (fresh + replay) % 1000000007
    prev = row
print(prev[n])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), length = in.nextInt(), k = in.nextInt();
        long[] prev = new long[n+1], row = new long[n+1];
        prev[0] = 1;
        for (int t = 1; t <= length; t++) {
            row[0] = 0;
            for (int j = 1; j <= n; j++) {
                long fresh = prev[j-1]*(n-j+1);
                long replay = prev[j]*Math.max(0, j-k);
                row[j] = (fresh + replay) % 1000000007;
            }
            long[] tmp = prev;
            prev = row;
            row = tmp;
        }
        System.out.println(prev[n]);
    }
}`,
  },
}]);
