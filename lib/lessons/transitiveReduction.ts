import { defineTopics } from "./define.ts";

export const transitiveReduction = defineTopics([{
  id: "dag-transitive-reduction",
  stage: 6,
  title: "Transitive reduction of a DAG",
  objective: "Remove redundant dependency edges while preserving which tasks precede which.",
  prerequisites: "Directed acyclic graphs, adjacency matrices, and the reachability variant of Floyd–Warshall.",
  analogy: "If mixing comes before baking and baking comes before serving, the instruction to mix before serving is already implied.",
  explanation: "Build a Boolean reachability matrix from a copy of the adjacency matrix. Use Warshall's algorithm to allow one more intermediate vertex per round. An original edge u → v is redundant if u has another immediate neighbor w that reaches v. Count the original edges with no such witness.",
  invariant: "After considering the first k intermediate vertices, reach[u][v] records exactly the paths whose internal vertices come from those k vertices. In a DAG, an alternate path to v beginning with u → w cannot use u → v. Every edge on that alternate path spans a smaller gap in a topological order than u → v, so replacing redundant edges recursively terminates at edges that must be kept.",
  pseudocode: "reach = copy(edges)\nfor k, then u, then v:\n  reach[u][v] |= reach[u][k] and reach[k][v]\nfor each edge u → v:\n  keep it if no w != v has edges[u][w] and reach[w][v]",
  time: "O(n³ + m) for closure and edge checks",
  space: "O(n²) for adjacency and reachability",
  trace: [
    ["Edges: 1 → 2, 2 → 3, 3 → 4, 1 → 4", "The graph states that task 1 must precede task 4 both directly and indirectly."],
    ["After considering vertex 2: 1 reaches 3", "The matrix now records the route from task 1 through task 2."],
    ["After considering vertex 3: 2 reaches 4", "The route from task 2 through task 3 provides a witness for the shortcut 1 → 4."],
    ["Keep 3 edges", "Edges 1 → 2, 2 → 3, and 3 → 4 still preserve every ordering constraint."],
  ],
  misconception: "An alternate path can be longer than two edges. Testing only immediate two-edge detours misses shortcuts.",
  debug: "Give the vertices reverse numeric labels. The algorithm must still count the same edges because labels need not be in topological order.",
  fill: "Why does the edge test need the original adjacency matrix as well as the closure?",
  edgeCases: ["An edgeless DAG needs zero edges.", "Disconnected components can be processed together.", "A DAG can have every edge necessary."],
  revision: "Keep original edges separate from inferred reachability and put the intermediate-vertex loop outermost.",
  further: "For larger DAGs, explore bitsets for reachability and scan each vertex's neighbors in topological order.",
  quiz: {
    question: "Given edges 1 → 2, 2 → 3, 3 → 4, and 1 → 4, which edge is redundant?",
    answers: ["1 → 2", "2 → 3", "1 → 4"],
    correct: 2,
    feedback: "Vertex 2 is an immediate neighbor of 1 and reaches 4 via vertex 3.",
  },
  practice: {
    title: "Trim the dependency graph",
    description: "Return the minimum number of edges needed to preserve all reachability pairs in the given DAG. You may remove edges only.",
    format: "Read n and m, followed by m directed edges with one-based endpoints. Print the number of remaining edges.",
    constraints: "1 ≤ n ≤ 180. The input is a DAG with no duplicate edges.",
    input: "4 4\n1 2\n2 3\n3 4\n1 4\n",
    output: "3\n",
    hints: ["First compute all reachable pairs on a copy of the adjacency matrix.", "For each u → v, look for a different immediate neighbor of u that reaches v.", "An alternate path in a DAG cannot come back to u, so it cannot rely on u → v."],
  },
  code: {
    c: `#include <stdio.h>
#include <string.h>

static unsigned char edge[180][180], reach[180][180];

int main(void) {
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d%d", &u, &v);
        edge[u - 1][v - 1] = 1;
    }
    memcpy(reach, edge, sizeof edge);
    for (int k = 0; k < n; k++)
        for (int u = 0; u < n; u++)
            if (reach[u][k])
                for (int v = 0; v < n; v++)
                    reach[u][v] |= reach[k][v];

    int kept = m;
    for (int u = 0; u < n; u++) {
        for (int v = 0; v < n; v++) {
            if (!edge[u][v]) continue;
            for (int w = 0; w < n; w++) {
                if (w != v && edge[u][w] && reach[w][v]) {
                    kept--;
                    break;
                }
            }
        }
    }
    printf("%d\\n", kept);
    return 0;
}`,
    python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(tokens), next(tokens)
neighbors = [[] for _ in range(n)]
reach = [bytearray(n) for _ in range(n)]
for _ in range(m):
    u, v = next(tokens) - 1, next(tokens) - 1
    neighbors[u].append(v)
    reach[u][v] = 1

for k, via in enumerate(reach):
    targets = [v for v, present in enumerate(via) if present]
    for row in reach:
        if row[k]:
            for v in targets:
                row[v] = 1

print(sum(
    not any(w != v and reach[w][v] for w in outgoing)
    for outgoing in neighbors for v in outgoing
))`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        boolean[][] edge = new boolean[n][n], reach = new boolean[n][n];
        for (int i = 0; i < m; i++) {
            int u = in.nextInt() - 1, v = in.nextInt() - 1;
            edge[u][v] = reach[u][v] = true;
        }
        for (int k = 0; k < n; k++)
            for (int u = 0; u < n; u++)
                if (reach[u][k])
                    for (int v = 0; v < n; v++)
                        reach[u][v] |= reach[k][v];

        int kept = m;
        for (int u = 0; u < n; u++) {
            for (int v = 0; v < n; v++) {
                if (!edge[u][v]) continue;
                for (int w = 0; w < n; w++) {
                    if (w != v && edge[u][w] && reach[w][v]) {
                        kept--;
                        break;
                    }
                }
            }
        }
        System.out.println(kept);
    }
}`,
  },
}]);
