import { defineTopics } from "./define.ts";

export const recursiveProofs = defineTopics([
  {
    "id": "recurrence-space-proof",
    "stage": 2,
    "title": "Recurrences, stack space, and recursive proofs",
    "objective": "Prove a divide-and-conquer routine and distinguish its total calls from its live stack frames.",
    "prerequisites": "Recursion, binary trees, and asymptotic notation.",
    "analogy": "Split a team into two groups and call each group in turn. The calls outstanding at any instant form one chain, even though many groups are contacted overall.",
    "explanation": "For a nonempty array, recursively split a half-open interval into two balanced halves until it contains one item. The total number of calls satisfies C(1)=1 and C(n)=1+C(⌊n/2⌋)+C(⌈n/2⌉). The maximum depth satisfies D(1)=1 and D(n)=1+max(D(left),D(right)). Prove the sum by induction: the singleton case returns its value, and disjoint child intervals cover the parent with no overlap.",
    "invariant": "Each invocation returns the exact sum of its interval, its subtree's call count, and the greatest simultaneous depth measured from that invocation.",
    "pseudocode": "visit(l,r):\n  if r−l=1: return (value[l],1,1)\n  split at mid and visit both halves\n  return (sum of child sums, 1+sum of child calls, 1+max child depth)",
    "time": "Θ(n) because the full recursion tree has n leaves and n−1 internal calls",
    "space": "O(log(n+1)) auxiliary stack space, plus O(n) to hold the input array",
    "trace": [
      [
        "Values [2,4,6,8]",
        "The root call covers all four positions."
      ],
      [
        "Split into two length-two calls",
        "The left call completes before the right call starts."
      ],
      [
        "Each length-two result uses three calls and depth two",
        "There is one call for the pair and one call per singleton."
      ],
      [
        "Root result: sum 20, calls 7, depth 3",
        "Depth counts one live path. Calls count the entire tree."
      ]
    ],
    "misconception": "Two recursive calls do not always double live stack usage. Sequential child computations time-share the stack.",
    "debug": "Use a length-three input to check that halves with unequal lengths give the maximum child depth.",
    "fill": "When computing live depth, combine child depths by sum or maximum?",
    "edgeCases": [
      "A singleton uses one call and depth one.",
      "Odd lengths split into unequal nonempty halves.",
      "Signed values affect the sum but not call counts."
    ],
    "revision": "How does using index ranges differ in space cost from copying each subarray?",
    "further": "Derive 2n−1 for total calls using strong induction.",
    "quiz": {
      "question": "The two child calls run in sequence with depths two and three. What is the parent call's depth?",
      "answers": [
        "4",
        "5",
        "6"
      ],
      "correct": 0,
      "feedback": "The largest child depth is three. Add one for the parent frame."
    },
    "practice": {
      "title": "Measure a recursive sum",
      "description": "Recursively sum an array by splitting it into balanced index intervals. Report the sum, total calls, and maximum active calls.",
      "format": "Read n and n signed integers. Print sum, calls, and depth separated by spaces.",
      "constraints": "1 ≤ n ≤ 400 and |value| ≤ 10⁶.",
      "input": "4\n2 4 6 8\n",
      "output": "20 7 3\n",
      "hints": [
        "Return three measurements from each recursive call.",
        "Use a maximum when merging live depths."
      ]
    },
    code: {
      c: `#include <stdio.h>
typedef struct { int sum, calls, depth; } Result;
static int a[400];
static Result visit(int left, int right) {
    if (right-left == 1) { Result leaf = {a[left], 1, 1}; return leaf; }
    int mid = (left+right)/2;
    Result x = visit(left, mid), y = visit(mid, right);
    Result combined = {x.sum+y.sum, 1+x.calls+y.calls, 1+(x.depth>y.depth ? x.depth : y.depth)};
    return combined;
}
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i=0; i<n; i++) scanf("%d", &a[i]);
    Result answer = visit(0, n);
    printf("%d %d %d\\n", answer.sum, answer.calls, answer.depth);
    return 0;
}`,
      python: `import sys
n, *values = map(int, sys.stdin.read().split())

def visit(left, right):
    if right - left == 1:
        return values[left], 1, 1
    middle = (left + right) // 2
    a, b, c = visit(left, middle)
    x, y, z = visit(middle, right)
    return a + x, 1 + b + y, 1 + max(c, z)

print(*visit(0, n))`,
      java: `import java.util.Scanner;
class Main {
    record Result(int sum, int calls, int depth) {}
    static Result visit(int[] values, int left, int right) {
        if (right-left == 1) return new Result(values[left], 1, 1);
        int mid = (left+right)/2;
        Result a = visit(values, left, mid), b = visit(values, mid, right);
        return new Result(a.sum()+b.sum(), 1+a.calls()+b.calls(), 1+Math.max(a.depth(), b.depth()));
    }
    public static void main(String[] args) {
        var input = new Scanner(System.in);
        int n = input.nextInt();
        int[] values = new int[n];
        for (int i=0; i<n; i++) values[i] = input.nextInt();
        Result r = visit(values, 0, n);
        System.out.println(r.sum()+" "+r.calls()+" "+r.depth());
    }
}`,
    },
  }
]);
