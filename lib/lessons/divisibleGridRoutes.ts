import { defineTopics } from "./define.ts";

export const divisibleGridRoutes = defineTopics([{
  id:"divisible-grid-routes",stage:14,minutes:30,
  title:"Coding mock: Divisible grid routes",
  objective:"Count routes with a total divisible by k by storing counts for each possible remainder.",
  prerequisites:"Grid DP, modular arithmetic and rolling rows.",
  analogy:"Give each traveler a counter that wraps to zero after k points. Travelers at the same cell with the same counter can be counted together.",
  explanation:"Walk right or down. At each cell keep a vector of k counts indexed by the running sum modulo k. Add the vectors from above and left, then shift every remainder by the cell value modulo k. Use one virtual path with sum zero just before the starting cell. Keep counts modulo 1,000,000,007.",
  invariant:"Every route into a nonstarting cell comes from exactly one of its two predecessors. The current value adds the same offset to each incoming remainder, and any two paths with equal remainder behave identically on every continuation. Only the remainder-zero count at the destination qualifies.",
  pseudocode:"seed one incoming path of remainder zero at the start\nfor each cell (i,j) in row order:\n  for each old remainder r:\n    new = (r + value) modulo k\n    next[new] = (above[r] + left[r]) modulo M\n  replace the column vector with next\nreturn last column at remainder zero",
  time:"O(nmk) for n rows, m columns and k possible remainders",
  space:"O(mk) for one row of vectors",
  trace:[
    ["Top row · sums 1, 3, 5","Use k = 3. The grid rows are 1, 2, 2 and 3, 1, 2. Each table row names a grid cell by its zero-based row and column. Moving right along the top gives sums 1, 3 and 5. Follow the highlighted counts across remainder columns 1, 0 and 2."],
    ["Bottom left · sum four","The move down from the starting 1 adds three, giving four. Place one path in remainder one. Compare that count with the path to the top middle, which has remainder zero."],
    ["Bottom middle · two paths","Add its value one to the top-middle and bottom-left sums. The two totals are four and five, with remainders one and two. The last cell will receive these and the top-right path."],
    ["Destination · one divisible route","Adding two sends remainder one to zero and remainder two to one. The three route sums are six, seven and seven. Only the first qualifies. Pin the bottom-left table entry of the final row to inspect its count."],
  ],
  misconception:"Reducing the number of paths modulo k would discard valid counts. Use k for the path sums and 1,000,000,007 for the counts.",
  debug:"Include the start and destination exactly once. Build a fresh vector before replacing the old one, so shifted remainders cannot be reused in the same cell.",
  fill:"Why is a route with sum four equivalent to one with sum seven at the same cell when k is three?",
  edgeCases:["With k = 1 every route qualifies.","A single cell is both endpoints.","Zero-valued cells leave the remainder unchanged."],
  revision:"Change the final value from two to one. How many incoming paths now end at remainder zero?",
  further:"Support obstacles by replacing the vector at each blocked cell with all zeros.",
  quiz:{question:"The incoming path has remainder four modulo five. The next cell adds eight. Which index receives the path?",answers:["2","3","4"],correct:0,feedback:"Four plus eight is twelve. Dividing by five leaves two."},
  practice:{
    title:"Divisible grid routes",
    description:"Move from the top-left to the bottom-right of a grid using only right and down steps. Count paths whose visited values, including both endpoints, sum to a multiple of k.",
    format:"Read n m k followed by n rows of m integers. Print the count modulo 1000000007.",
    constraints:"1 ≤ n,m ≤ 100, 1 ≤ k ≤ 30. Values are integers from 0 to 100.",
    input:"2 3 3\n1 2 2\n3 1 2\n",output:"1\n",
    hints:["A cell needs one count per remainder.","Before overwriting a column, read its previous row and the already updated column to the left."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#define MOD 1000000007
static int dp[100][30];
int main(void) {
    int n, m, k;
    if (scanf("%d%d%d",&n,&m,&k) != 3) return 1;
    dp[0][0] = 1;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            int x, next[30];
            if (scanf("%d",&x) != 1) return 1;
            for (int r = 0; r < k; r++) {
                int left = j ? dp[j-1][r] : 0;
                next[(r+x)%k] = (dp[j][r]+left)%MOD;
            }
            for (int r = 0; r < k; r++) dp[j][r] = next[r];
        }
    }
    printf("%d\n",dp[m-1][0]);
    return 0;
}`,
    python:String.raw`n, m, k = map(int,input().split())
mod = 1000000007
dp = [[0]*k for _ in range(m)]
dp[0][0] = 1
for _ in range(n):
    for j,x in enumerate(map(int,input().split())):
        nxt = [0]*k
        for r in range(k):
            left = dp[j-1][r] if j else 0
            nxt[(r+x)%k] = (dp[j][r]+left) % mod
        dp[j] = nxt
print(dp[-1][0])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] dp = new int[m][k];
        dp[0][0] = 1;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                int x = in.nextInt();
                int[] next = new int[k];
                for (int r = 0; r < k; r++) {
                    int left = j == 0 ? 0 : dp[j-1][r];
                    next[(r+x)%k] = (dp[j][r]+left)%1000000007;
                }
                dp[j] = next;
            }
        }
        System.out.println(dp[m-1][0]);
    }
}`,
  },
}]);
