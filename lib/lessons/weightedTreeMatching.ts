import { defineTopics } from "./define.ts";

export const weightedTreeMatching = defineTopics([
  {
    "id": "maximum-weight-matching-on-a-tree",
    "stage": 9,
    "title": "Maximum-weight matching on a tree",
    "objective": "Use two states per vertex to choose weighted edges with disjoint endpoints.",
    "prerequisites": "Rooted trees, postorder traversal, and tree DP.",
    "analogy": "Assign repair jobs to roads. Each station can service at most one incident road, and each road has its own payoff.",
    "explanation": "For each vertex keep a blocked state where it matches no child and a free state where it may match one child. In the blocked state every child is free, so sum the children's free values. For the free state compare that baseline with matching one child. The gain for child v is edgeWeight + blocked[v] − free[v]. The implementation stores free[u] − blocked[u] as gain[u], so a candidate simplifies to edgeWeight − gain[v].",
    "invariant": "With no chosen child edge the subtrees are independent. If u chooses a child v, that child cannot choose an edge to its own children, while all other children remain free. Trying each single gain and zero covers every feasible decision at u.",
    "pseudocode": "process vertices from largest ID down to 1\nblocked[u] = sum of free[v] for children v\nfree[u] = blocked[u] + max(0, largest child gain)\nreturn free[1]",
    "time": "O(n) with parent IDs smaller than child IDs",
    "space": "O(n) for parent data and the accumulated states",
    "trace": [
      [
        "Edges 1–2 weight 5, 1–3 weight 4, 2–4 weight 9, 2–5 weight 2",
        "Leaves have both states equal to zero."
      ],
      [
        "Vertex 2: blocked = 0, free = 9",
        "Match edge 2–4 when vertex 2 is free."
      ],
      [
        "Vertex 1: baseline 9, gains −4 via 2 and +4 via 3",
        "Taking 1–2 would discard the weight-9 match under 2. Taking 1–3 leaves that match intact."
      ],
      [
        "Maximum weight 13",
        "Use edges 1–3 and 2–4. They share no vertex."
      ]
    ],
    "misconception": "Sum only one positive gain at a vertex. Multiple child edges would share that vertex.",
    "debug": "A star with weights 3 and 7 has answer 7, rather than their sum.",
    "fill": "Why do we subtract free[v] when considering u–v?",
    "edgeCases": [
      "One vertex has answer zero.",
      "All-negative weights allow the empty matching.",
      "The sum may exceed 32-bit range."
    ],
    "revision": "Start with independent subtree answers, then account for the one child whose state changes.",
    "further": "Record which child attains each positive gain to recover the chosen edges.",
    "quiz": {
      "question": "Which child gives the best extra gain at vertex 1 in the trace?",
      "answers": [
        "Vertex 2",
        "Vertex 3",
        "Both children together"
      ],
      "correct": 1,
      "feedback": "Matching 1–3 adds four and preserves the weight-nine edge in the other subtree."
    },
    "practice": {
      "title": "Choose independent road repairs",
      "description": "Select tree edges with no shared vertices to maximize total weight. Selecting no edges is allowed.",
      "format": "Read n. For each vertex 2 through n, read its parent ID and the weight of the connecting edge. Print the maximum total weight.",
      "constraints": "1 ≤ n ≤ 50,000. Every parent ID is smaller than its child ID. Each edge weight is in [−10⁹, 10⁹].",
      "input": "5\n1 5\n1 4\n2 9\n2 2\n",
      "output": "13\n",
      "hints": [
        "When a vertex is matched to its parent, none of its child edges can be selected.",
        "First compute the sum when all children are free.",
        "Choosing an edge changes only the selected child's state."
      ]
    },
    "code": {
      "c": `#include <stdio.h>

enum { N = 50000 };
static int parent[N + 1], weight[N + 1];
static long long blocked[N + 1], gain[N + 1];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int u = 2; u <= n; u++) scanf("%d%d", &parent[u], &weight[u]);
    for (int u = n; u > 1; u--) {
        int p = parent[u];
        blocked[p] += blocked[u] + gain[u];
        long long candidate = (long long)weight[u] - gain[u];
        if (candidate > gain[p]) gain[p] = candidate;
    }
    printf("%lld\\n", blocked[1] + gain[1]);
    return 0;
}`,
      "python": `import sys

it = iter(map(int, sys.stdin.buffer.read().split()))
n = next(it)
edges = [None, None] + [(next(it), next(it)) for _ in range(n - 1)]
blocked, gain = [0] * (n + 1), [0] * (n + 1)
for u in range(n, 1, -1):
    p, weight = edges[u]
    blocked[p] += blocked[u] + gain[u]
    gain[p] = max(gain[p], weight - gain[u])
print(blocked[1] + gain[1])`,
      "java": `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int n = in.nextInt();
        int[] parent = new int[n + 1], weight = new int[n + 1];
        for (int u = 2; u <= n; u++) {
            parent[u] = in.nextInt();
            weight[u] = in.nextInt();
        }
        long[] blocked = new long[n + 1], gain = new long[n + 1];
        for (int u = n; u > 1; u--) {
            int p = parent[u];
            blocked[p] += blocked[u] + gain[u];
            gain[p] = Math.max(gain[p], weight[u] - gain[u]);
        }
        System.out.println(blocked[1] + gain[1]);
    }
}`
    }
  }
]);
