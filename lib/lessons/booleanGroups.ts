import { defineTopics } from "./define.ts";

export const booleanGroups = defineTopics([{
  id:"boolean-parenthesization",stage:9,minutes:19,
  title:"Counting Boolean parenthesizations",
  objective:"Count fully grouped expressions that evaluate to true by tracking both possible outcomes of every interval.",
  prerequisites:"Truth tables, interval DP and the multiplication rule for counting.",
  analogy:"Two teams each report a yes or no answer. To count agreements you need both teams’ no counts as well as their yes counts.",
  explanation:"Index the operands, keeping their order fixed. Let ways[l][r][b] count groupings from l to r with result b. A single literal has one grouping. For larger intervals try each operator as the last one applied. Combine each possible left result with each right result. Multiply their counts and add that product to the resulting bit’s count.",
  invariant:"Every full grouping has one outermost operator. This splits the interval into two independent subexpressions, so the number of combinations for a fixed pair of bits is the product of the child counts. Different splits and bit pairs describe disjoint groupings.",
  pseudocode:"ways[i][i][literal i] = 1\nfor intervals [l,r] by increasing length:\n  for each split k between l and r:\n    for each pair of bits a,b:\n      result = apply(operator k, a, b)\n      ways[l][r][result] += ways[l][k][a] × ways[k+1][r][b]\nreturn ways[0][n−1][1]",
  time:"O(n³) for n operands, with four bit pairs per split",
  space:"O(n²) for the two counts stored per interval",
  trace:[
    ["A to D · 1 ^ 0 | 1 & 1","Read each cell as true count / false count. The four operands A, B, C and D are 1, 0, 1 and 1. A single 0 has counts 0/1."],
    ["Pairs · all 1/0","Evaluate each neighboring pair on its own. XOR gives 1 ^ 0 = 1, OR gives 0 | 1 = 1 and AND gives 1 & 1 = 1."],
    ["Triples · 1/1 and 2/0","For A through C, (1 ^ 0) | 1 is true while 1 ^ (0 | 1) is false. For B through D, both groupings are true."],
    ["Full expression · 2/3","XOR last gives two false results. OR last gives one true result. AND last preserves the first triple’s one true and one false. The five groupings therefore yield two true results."],
  ],
  misconception:"Counting only true outcomes loses combinations such as true XOR false, which create new true results.",
  debug:"For four operands every interval covering all four must have five groupings in total. Check that both counts sum to five.",
  fill:"Which left and right outcomes contribute to a true XOR result?",
  edgeCases:["A single digit already has a value.","Grouping never changes operand order.","Different groupings count separately even if they evaluate identically."],
  revision:"Explain when counts multiply across independent children and when they add across alternatives.",
  further:"Store a successful split and its child bits to reconstruct one true expression.",
  quiz:{question:"The left side is true in 2 ways and the right side is false in 3 ways. How many pairings does this combination give?",answers:["5","6","1"],correct:1,feedback:"Each of the two left choices can be combined with each of the three right choices."},
  practice:{
    title:"How many groupings succeed?",
    description:"A string alternates bits with binary operators. A bit of 1 means true and 0 means false. The symbols & | ^ mean AND, OR and XOR. Count full parenthesizations yielding 1, ignoring normal precedence and preserving the symbol order.",
    format:"Read one expression without spaces. Print the exact number of true groupings.",
    constraints:"1 to 18 operands, each 0 or 1. Operators occur only between operands.",
    input:"1^0|1&1\n",output:"2\n",
    hints:["Store a count for each result bit, even when you only need the true answer.","Choose the last operator. For each input bit pair, multiply the independent counts."],
  },
  code:{
    c:String.raw`#include <stdio.h>
#include <string.h>
static long long ways[18][18][2];
int main(void) {
    char s[36];
    if (scanf("%35s", s) != 1) return 1;
    int n = ((int)strlen(s) + 1) / 2;
    for (int i = 0; i < n; i++) ways[i][i][s[2*i]-'0'] = 1;
    for (int len = 2; len <= n; len++) {
        for (int l = 0; l + len <= n; l++) {
            int r = l + len - 1;
            for (int k = l; k < r; k++) {
                char op = s[2*k+1];
                for (int a = 0; a < 2; a++)
                    for (int b = 0; b < 2; b++) {
                        int v = op == '&' ? (a & b) : op == '|' ? (a | b) : (a ^ b);
                        ways[l][r][v] += ways[l][k][a] * ways[k+1][r][b];
                    }
            }
        }
    }
    printf("%lld\n", ways[0][n-1][1]);
    return 0;
}`,
    python:String.raw`from operator import and_, or_, xor

s = input().strip()
n = (len(s) + 1) // 2
ops = {'&': and_, '|': or_, '^': xor}
ways = [[[0, 0] for _ in range(n)] for _ in range(n)]
for i in range(n):
    ways[i][i][int(s[2*i])] = 1
for length in range(2, n + 1):
    for l in range(n - length + 1):
        r = l + length - 1
        for k in range(l, r):
            apply = ops[s[2*k+1]]
            for a in (0, 1):
                for b in (0, 1):
                    v = apply(a, b)
                    ways[l][r][v] += ways[l][k][a] * ways[k+1][r][b]
print(ways[0][-1][1])`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String s = new Scanner(System.in).next();
        int n = (s.length() + 1) / 2;
        long[][][] ways = new long[n][n][2];
        for (int i = 0; i < n; i++) ways[i][i][s.charAt(2*i)-'0'] = 1;
        for (int len = 2; len <= n; len++) {
            for (int l = 0; l + len <= n; l++) {
                int r = l + len - 1;
                for (int k = l; k < r; k++) {
                    char op = s.charAt(2*k+1);
                    for (int a = 0; a < 2; a++)
                        for (int b = 0; b < 2; b++) {
                            int v = op == '&' ? (a & b) : op == '|' ? (a | b) : (a ^ b);
                            ways[l][r][v] += ways[l][k][a] * ways[k+1][r][b];
                        }
                }
            }
        }
        System.out.println(ways[0][n-1][1]);
    }
}`,
  },
}]);
