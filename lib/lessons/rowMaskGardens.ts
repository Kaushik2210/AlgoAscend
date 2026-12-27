import { defineTopics } from "./define.ts";

export const rowMaskGardens = defineTopics([{
  id:"row-mask-gardens",stage:9,minutes:19,
  title:"Row-mask DP for separated plantings",
  objective:"Count ways to plant a narrow grid with obstacles and no side-by-side plants.",
  prerequisites:"Bit masks, rolling DP and counting modulo a prime.",
  analogy:"Lay a stencil over each garden row. Check that it misses the rocks, then compare it with the previous stencil to avoid stacking two plants in one column.",
  explanation:"Use a bit for each column, with the leftmost garden column at bit zero. A set bit places a plant. Remove masks with neighboring set bits using mask & (mask << 1). For each row also reject masks hitting rocks. A previous mask p may precede mask s exactly when p & s is zero. Add its count into the new row.",
  invariant:"Valid masks enforce all constraints within a row. Once earlier rows are valid, the only remaining conflict is a shared column with the immediately previous row. Each planting has exactly one sequence of row masks, so summing over compatible predecessors counts every layout once.",
  pseudocode:"valid = masks with no adjacent ones\ndp[0] = 1\nfor each row:\n  start a zero row next\n  for s in valid avoiding blocked cells:\n    for p in valid with (s & p) == 0:\n      next[s] += dp[p] modulo M\n  dp = next\nreturn sum(dp) modulo M",
  time:"O(nV² + nm + 2ᵐ) for n rows, m columns and V legal horizontal masks",
  space:"O(2ᵐ) for the mask list and two count rows",
  trace:[
    ["Before planting · only 00","The grid rows are #., .. and .#. The legal masks are 00 for empty, 01 for left and 10 for right. Both plants together would touch. Start with one empty history."],
    ["Row 1 · left blocked","The rock on the left forbids 01. Leave the row empty or place one plant on the right. Both choices extend the empty history."],
    ["Row 2 · both cells open","An empty row can follow either first row. A left plant can also follow either one, since diagonal neighbors are allowed. A right plant can follow only the empty row. The counts are 2, 2 and 1."],
    ["Row 3 · eight layouts","The last row has a rock on the right. Leaving it empty preserves all five histories. Planting left allows the two histories ending empty and the one ending right. Add five and three."],
  ],
  misconception:"Summing only the last empty mask misses layouts with a plant on the final row. Every legal final mask is a complete solution.",
  debug:"A single open row of width two has three layouts including the empty one. For an entirely blocked garden the empty layout is the only one.",
  fill:"Why can the DP forget all rows above the immediately preceding one?",
  edgeCases:["Diagonal plants are allowed.","A blocked row forces mask zero.","An empty planting counts once."],
  revision:"Remove the last rock. Use the second row to calculate how many additional layouts now end in 10.",
  further:"Precompute the compatible predecessor list for each mask and compare the number of transitions examined.",
  quiz:{question:"A row ends with mask 101. Which next mask avoids vertical and horizontal contact?",answers:["011","010","100"],correct:1,feedback:"Only the middle column is free in the previous row, so 010 fits."},
  practice:{
    title:"Separate the seedlings",
    description:"Each open cell can contain at most one plant. Count all plantings in which no two plants share an edge. Diagonal contact is allowed. Include the empty planting.",
    format:"Read n m, then n strings of width m. A dot marks an open cell and # marks a rock. Print the count modulo 1000000007.",
    constraints:"1 ≤ n ≤ 100 and 1 ≤ m ≤ 8.",
    input:"3 2\n#.\n..\n.#\n",output:"8\n",
    hints:["Enumerate masks with no adjacent ones.","Reject a mask if it shares a set bit with the blocked cells or the previous row."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define MOD 1000000007
int main(void) {
    int n, m, valid[256], count = 0, dp[256] = {1};
    if (scanf("%d%d",&n,&m) != 2) return 1;
    for (int s = 0; s < (1<<m); s++)
        if (!(s & (s<<1))) valid[count++] = s;
    while (n--) {
        char row[9];
        int blocked = 0, next[256] = {0};
        if (scanf("%8s",row) != 1) return 1;
        for (int j = 0; j < m; j++) if (row[j] == '#') blocked |= 1<<j;
        for (int i = 0; i < count; i++) {
            int s = valid[i];
            if (s & blocked) continue;
            for (int j = 0; j < count; j++) {
                int p = valid[j];
                if (!(s & p)) next[s] = (next[s]+dp[p])%MOD;
            }
        }
        for (int i = 0; i < count; i++) dp[valid[i]] = next[valid[i]];
    }
    int ans = 0;
    for (int i = 0; i < count; i++) ans = (ans+dp[valid[i]])%MOD;
    printf("%d\n",ans);
    return 0;
}`,
    python:String.raw`n, m = map(int,input().split())
mod = 1000000007
valid = [s for s in range(1<<m) if not s & (s<<1)]
dp = [0]*(1<<m)
dp[0] = 1
for _ in range(n):
    row = input().strip()
    blocked = sum(1<<j for j,x in enumerate(row) if x == '#')
    nxt = [0]*(1<<m)
    for s in valid:
        if not s & blocked:
            nxt[s] = sum(dp[p] for p in valid if not s & p) % mod
    dp = nxt
print(sum(dp) % mod)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), mod = 1000000007;
        List<Integer> valid = new ArrayList<>();
        for (int s = 0; s < (1<<m); s++)
            if ((s & (s<<1)) == 0) valid.add(s);
        int[] dp = new int[1<<m];
        dp[0] = 1;
        while (n-- > 0) {
            String row = in.next();
            int blocked = 0;
            for (int j = 0; j < m; j++)
                if (row.charAt(j) == '#') blocked |= 1<<j;
            int[] next = new int[1<<m];
            for (int s : valid) {
                if ((s & blocked) != 0) continue;
                for (int p : valid)
                    if ((s & p) == 0) next[s] = (next[s]+dp[p])%mod;
            }
            dp = next;
        }
        int ans = 0;
        for (int v : dp) ans = (ans+v)%mod;
        System.out.println(ans);
    }
}`,
  },
}]);
