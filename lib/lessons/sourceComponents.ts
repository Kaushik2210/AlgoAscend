import { defineTopics } from "./define.ts";

export const sourceComponents = defineTopics([
  {
    "id": "minimum-seeds-with-scc-condensation",
    "stage": 6,
    "title": "Minimum reachability seeds with SCC condensation",
    "objective": "Find the fewest starting vertices needed to reach an entire directed graph.",
    "prerequisites": "Depth-first search and strongly connected components.",
    "analogy": "Place a message in each district that receives no message from another district. Roads inside a district let any resident relay it to all others.",
    "explanation": "Collapse strongly connected components into a DAG. Scan the original edges and mark each component that receives an edge from a different component. The answer is the number of unmarked components. Use Kosaraju to label components before scanning the edges.",
    "invariant": "A source component cannot be reached from outside, so it needs at least one seed. Every component of the condensation DAG can be reached from a source. Within each component, any vertex can reach the tail of an outgoing edge, so one vertex per source suffices.",
    "pseudocode": "label components with Kosaraju\nfor each edge u → v:\n  if component[u] != component[v]: mark component[v]\nreturn the number of unmarked components",
    "time": "O(n + m)",
    "space": "O(n + m) for the graph, its reverse, and traversal state",
    "trace": [
      [
        "1 ↔ 2, 2 → 3, 4 → 3, and vertex 5 isolated",
        "Vertices 1 and 2 share a component. All remaining components are singletons."
      ],
      [
        "Only the component containing 3 receives a cross-component edge",
        "Internal edges of {1, 2} do not affect its status as a source."
      ],
      [
        "Choose seeds 1, 4, and 5",
        "Three seeds are necessary and their reach covers all five vertices."
      ]
    ],
    "misconception": "Counting vertices of in-degree zero misses a source component whose vertices all have internal incoming edges.",
    "debug": "A directed ring has answer one even though every vertex has an incoming edge.",
    "fill": "Why is it enough to track whether an incoming edge exists?",
    "edgeCases": [
      "An edgeless graph needs one seed per vertex.",
      "Self-loops stay inside a component.",
      "Parallel edges do not change the source count."
    ],
    "revision": "Check edges between component labels, then count source components.",
    "further": "Return the smallest vertex ID in each source component to produce one concrete seed set.",
    "quiz": {
      "question": "How many seeds does the trace require?",
      "answers": [
        "1",
        "2",
        "3"
      ],
      "correct": 2,
      "feedback": "The source components are {1, 2}, {4}, and {5}."
    },
    "practice": {
      "title": "Seed the broadcast network",
      "description": "Choose the minimum number of vertices from which all vertices are reachable. A starting vertex reaches itself.",
      "format": "Read n and m, then m directed edges with one-based endpoints. Print the minimum number of seeds.",
      "constraints": "1 ≤ n ≤ 500 and 0 ≤ m ≤ 10,000. Parallel edges and self-loops are allowed.",
      "input": "5 4\n1 2\n2 1\n2 3\n4 3\n",
      "output": "3\n",
      "hints": [
        "Find strongly connected components first.",
        "Ignore edges whose endpoints share a component.",
        "Each source component needs one start."
      ]
    },
    "code": {
      "c": `#include <stdio.h>
enum { N = 500, M = 10000 };
static int head[2][N], next[2][M], from[M], to[M];
static int seen[N], order[N], length, component[N], incoming[N];

static void visit(int u, int pass, int label) {
    if (pass == 0) seen[u] = 1;
    else component[u] = label;
    for (int edge = head[pass][u]; edge != -1; edge = next[pass][edge]) {
        int v = pass == 0 ? to[edge] : from[edge];
        if (pass == 0 ? !seen[v] : component[v] == -1) visit(v, pass, label);
    }
    if (pass == 0) order[length++] = u;
}

int main(void) {
    int n, m, count = 0;
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int u = 0; u < n; u++) head[0][u] = head[1][u] = component[u] = -1;
    for (int e = 0; e < m; e++) {
        int u, v;
        scanf("%d%d", &u, &v);
        from[e] = --u;
        to[e] = --v;
        next[0][e] = head[0][u];
        head[0][u] = e;
        next[1][e] = head[1][v];
        head[1][v] = e;
    }
    for (int u = 0; u < n; u++) if (!seen[u]) visit(u, 0, -1);
    while (length) {
        int u = order[--length];
        if (component[u] == -1) visit(u, 1, count++);
    }
    for (int e = 0; e < m; e++)
        if (component[from[e]] != component[to[e]]) incoming[component[to[e]]] = 1;
    int answer = 0;
    for (int i = 0; i < count; i++) answer += !incoming[i];
    printf("%d\\n", answer);
    return 0;
}`,
      "python": `import sys

it = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(it), next(it)
graph = [[] for _ in range(n)]
reverse = [[] for _ in range(n)]
for _ in range(m):
    u, v = next(it) - 1, next(it) - 1
    graph[u].append(v)
    reverse[v].append(u)

seen, order = [False] * n, []
def finish(u):
    seen[u] = True
    for v in graph[u]:
        if not seen[v]:
            finish(v)
    order.append(u)

component = [-1] * n
def mark(u, label):
    component[u] = label
    for v in reverse[u]:
        if component[v] == -1:
            mark(v, label)

for u in range(n):
    if not seen[u]:
        finish(u)
count = 0
for u in reversed(order):
    if component[u] == -1:
        mark(u, count)
        count += 1
incoming = [False] * count
for u, row in enumerate(graph):
    for v in row:
        if component[u] != component[v]:
            incoming[component[v]] = True
print(incoming.count(False))`,
      "java": `import java.util.*;

public class Main {
    static void finish(int u, List<List<Integer>> graph, boolean[] seen, List<Integer> order) {
        seen[u] = true;
        for (int v : graph.get(u)) if (!seen[v]) finish(v, graph, seen, order);
        order.add(u);
    }

    static void mark(int u, List<List<Integer>> reverse, int[] component, int label) {
        component[u] = label;
        for (int v : reverse.get(u)) if (component[v] == -1) mark(v, reverse, component, label);
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<Integer>> graph = new ArrayList<>(), reverse = new ArrayList<>();
        for (int u = 0; u < n; u++) {
            graph.add(new ArrayList<>());
            reverse.add(new ArrayList<>());
        }
        for (int e = 0; e < m; e++) {
            int u = in.nextInt() - 1, v = in.nextInt() - 1;
            graph.get(u).add(v);
            reverse.get(v).add(u);
        }
        List<Integer> order = new ArrayList<>();
        boolean[] seen = new boolean[n];
        for (int u = 0; u < n; u++) if (!seen[u]) finish(u, graph, seen, order);
        int[] component = new int[n];
        Arrays.fill(component, -1);
        int count = 0;
        for (int i = n - 1; i >= 0; i--) {
            int u = order.get(i);
            if (component[u] == -1) mark(u, reverse, component, count++);
        }
        boolean[] incoming = new boolean[count];
        for (int u = 0; u < n; u++)
            for (int v : graph.get(u))
                if (component[u] != component[v]) incoming[component[v]] = true;
        int answer = 0;
        for (boolean hasIncoming : incoming) if (!hasIncoming) answer++;
        System.out.println(answer);
    }
}`
    }
  }
]);
