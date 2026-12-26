import { defineTopics } from "./define.ts";

export const scrambledStrings = defineTopics([{
  id:"scrambled-strings",stage:14,minutes:30,
  title:"Coding mock: Scrambled strings",
  objective:"Recognize recursive rearrangements by matching two intervals of equal length.",
  prerequisites:"Substring indices, interval DP and Boolean transitions.",
  analogy:"Cut a strip of letters into two pieces. Each piece can be cut again. When rebuilding the strip, decide at every cut whether the two pieces trade places.",
  explanation:"Let ok[len][i][j] say whether len letters at source index i can become len letters at target index j. At length one compare letters. For a left piece of length k, try matching it to the target prefix of length k or to its suffix of length k. The right piece must match the complementary interval in the same arrangement.",
  invariant:"Every valid construction on a longer string has a first cut and one of two orders for its pieces. Both subproblems are shorter, so their answers are already known. Conversely, joining two successful transformations in the tested order constructs exactly the requested target interval.",
  pseudocode:"ok[1][i][j] = source[i] equals target[j]\nfor len from 2 to n:\n  for each valid pair i,j and split k:\n    r = len − k\n    keep = ok[k][i][j] and ok[r][i+k][j+k]\n    swap = ok[k][i][j+r] and ok[r][i+k][j]\n    accept if either order works for any k",
  time:"O(n⁴) for three state indices and one split loop",
  space:"O(n³) for the Boolean table",
  trace:[
    ["A → A · matching leaves","Transform ABC into CBA. The A at the start of the source can match the last A in the target. The table summarizes selected interval pairs. Y means possible and N means impossible."],
    ["BC → CB · swap the children","Keeping B then C cannot produce CB. Swapping works because B matches the final letter and C matches the first. The Any column records success."],
    ["ABC → CBA · keeping fails","No kept split works. A cannot match C, and AB cannot produce CB. Try the split A | BC in swapped order. Pin the last Any cell before continuing."],
    ["ABC → CBA · CB followed by A","Match A with the target suffix and BC with the prefix CB. Both earlier rows say yes. Swapping the two transformed pieces therefore produces CBA."],
  ],
  misconception:"Matching letter frequencies alone cannot certify a recursive transformation. A single first split must align both pieces, possibly after swapping them.",
  debug:"For a swapped split the target offset for the left piece is len−k. Test a split with unequal piece lengths to expose an incorrect k offset.",
  fill:"Why is it safe to fill every length before moving to longer intervals?",
  edgeCases:["One character must match exactly.","An unchanged string can keep every cut.","Repeated letters may allow more than one successful split."],
  revision:"Use the same source ABC with target BCA. Keep the letters inside BC in order and decide what to do at the outer cut.",
  further:"Record the first successful split and order in each state to reconstruct a transformation tree.",
  quiz:{question:"A piece of length five splits after two letters. In swapped order, where does the left piece begin relative to the target start?",answers:["Offset two","Offset three","Offset zero"],correct:1,feedback:"The three-letter right piece appears first, so the two-letter left piece starts at offset three."},
  practice:{
    title:"Scrambled strings",
    description:"A single character stays unchanged. For a longer string choose any split into two nonempty pieces, recursively transform each piece and concatenate the results in either order. Decide if the source can become the target.",
    format:"Read source and target on separate lines. Print YES if the transformation is possible, otherwise NO.",
    constraints:"Both strings have the same length from 1 through 20 and contain uppercase English letters.",
    input:"ABC\nCBA\n",output:"YES\n",
    hints:["Use two start indices and a shared length.","Test both orders at every split. Swapping puts the left piece at the far end of the target interval."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>
static int ok[21][20][20];
int main(void) {
    char a[21], b[21];
    if (scanf("%20s%20s",a,b) != 2) return 1;
    int n = (int)strlen(a);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) ok[1][i][j] = a[i] == b[j];
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i+len <= n; i++) {
            for (int j = 0; j+len <= n; j++) {
                for (int k = 1; k < len; k++) {
                    int r = len-k;
                    int keep = ok[k][i][j] && ok[r][i+k][j+k];
                    int swap = ok[k][i][j+r] && ok[r][i+k][j];
                    if (keep || swap) {
                        ok[len][i][j] = 1;
                        break;
                    }
                }
            }
        }
    }
    puts(ok[n][0][0] ? "YES" : "NO");
    return 0;
}`,
    python:String.raw`a, b = input().strip(), input().strip()
n = len(a)
ok = [[[False]*n for _ in range(n)] for _ in range(n+1)]
for i in range(n):
    for j in range(n):
        ok[1][i][j] = a[i] == b[j]
for length in range(2,n+1):
    for i in range(n-length+1):
        for j in range(n-length+1):
            for k in range(1,length):
                r = length-k
                keep = ok[k][i][j] and ok[r][i+k][j+k]
                swap = ok[k][i][j+r] and ok[r][i+k][j]
                if keep or swap:
                    ok[length][i][j] = True
                    break
print("YES" if ok[n][0][0] else "NO")`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String a = in.next(), b = in.next();
        int n = a.length();
        boolean[][][] ok = new boolean[n+1][n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) ok[1][i][j] = a.charAt(i) == b.charAt(j);
        for (int len = 2; len <= n; len++) {
            for (int i = 0; i+len <= n; i++) {
                for (int j = 0; j+len <= n; j++) {
                    for (int k = 1; k < len; k++) {
                        int r = len-k;
                        boolean keep = ok[k][i][j] && ok[r][i+k][j+k];
                        boolean swap = ok[k][i][j+r] && ok[r][i+k][j];
                        if (keep || swap) {
                            ok[len][i][j] = true;
                            break;
                        }
                    }
                }
            }
        }
        System.out.println(ok[n][0][0] ? "YES" : "NO");
    }
}`,
  },
}]);
