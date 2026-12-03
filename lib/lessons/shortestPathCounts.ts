import { defineTopics } from "./define.ts";

export const shortestPathCounts = defineTopics([
  {
    "id": "counting-unweighted-shortest-paths",
    "stage": 6,
    "title": "Counting shortest paths with BFS layers",
    "objective": "Calculate both the shortest distance and the number of shortest routes in a directed network.",
    "prerequisites": "Breadth-first search, adjacency lists, and modular arithmetic.",
    "analogy": "Every station forwards the number of earliest incoming routes to the next time slot.",
    "explanation": "Set the source distance to zero and its route count to one. When an edge first discovers a vertex, give it the next-layer distance and enqueue it. Whenever an edge connects the current layer to a vertex exactly one layer farther from the source, add the current route count to that vertex's count. A route is counted according to its last edge. The modulo keeps the count within fixed-width integers even when the exact number is exponential.",
    "invariant": "When a vertex leaves the queue, BFS has already visited every reachable vertex in the previous distance layer. All shortest-route contributions to the popped vertex have arrived.",
    "pseudocode": "dist[source] = 0; ways[source] = 1\nenqueue source\nfor u popped from the queue:\n  for edge u→v:\n    if v is unseen: set dist[v] and enqueue it\n    if dist[v] == dist[u] + 1: add ways[u] to ways[v]",
    "time": "O(n + m) for vertices and directed edges",
    "space": "O(n + m) for the adjacency lists, queue, distances, and counts",
    "trace": [
      [
        "Edges 0→1, 0→2, 1→3, 2→3, 3→4",
        "Start with one empty path to vertex 0."
      ],
      [
        "Layer 1 contains 1 and 2",
        "Each was reached by one shortest route."
      ],
      [
        "Process both parents of vertex 3",
        "The first parent discovers it. The other parent adds a second route of the same length."
      ],
      [
        "Visit vertex 4",
        "Both shortest paths through vertex 3 extend one edge, so the count remains two."
      ]
    ],
    "misconception": "Ignoring every already-seen neighbor drops alternative shortest paths.",
    "debug": "Use a diamond whose merge is followed by one more edge. The final destination should inherit both ways.",
    "fill": "When is an edge eligible to contribute to the destination’s route count?",
    "edgeCases": [
      "The route from a vertex to itself has length zero and count one.",
      "An unreachable target reports distance −1 and zero routes.",
      "Cycles and edges within the same layer do not contribute."
    ],
    "revision": "Why is it safe to enqueue a vertex once while adding to its count multiple times?",
    "further": "Recover one route alongside the count by saving the first predecessor.",
    "quiz": {
      "question": "Vertex v was already discovered at distance 3. An edge from a vertex at distance 2 reaches v. What should happen?",
      "answers": [
        "Add the predecessor’s number of ways",
        "Replace the existing number of ways",
        "Ignore the edge because v was discovered"
      ],
      "correct": 0,
      "feedback": "This predecessor creates more paths of length 3, the same best distance."
    },
    "practice": {
      "title": "Count fastest relay routes",
      "description": "Report the shortest hop count and how many distinct routes attain it from relay 0 to relay n − 1.",
      "format": "Read n m, then m directed edges u v. Print distance and route count modulo 1,000,000,007. Print −1 0 if unreachable.",
      "constraints": "1 ≤ n ≤ 500, 0 ≤ m ≤ 3000, vertices are zero-based and directed edges are distinct.",
      "input": "5 5\n0 1\n0 2\n1 3\n2 3\n3 4\n",
      "output": "3 2\n",
      "hints": [
        "A vertex earns a count from every predecessor that is one BFS layer closer.",
        "Initialize the source count to one before beginning the queue traversal."
      ]
    },
    code: {
      c: `#include <stdio.h>

int main(void) {
    int n, m, head[500], edge[3000], next[3000];
    int dist[500], ways[500] = {0}, queue[500];
    const int mod = 1000000007;
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) head[i] = dist[i] = -1;
    for (int i = 0; i < m; i++) {
        int u;
        scanf("%d%d", &u, &edge[i]);
        next[i] = head[u];
        head[u] = i;
    }
    int front = 0, back = 0;
    dist[0] = 0;
    ways[0] = 1;
    queue[back++] = 0;
    while (front < back) {
        int u = queue[front++];
        for (int e = head[u]; e != -1; e = next[e]) {
            int v = edge[e];
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                queue[back++] = v;
            }
            if (dist[v] == dist[u] + 1) ways[v] = (ways[v] + ways[u]) % mod;
        }
    }
    printf("%d %d\\n", dist[n - 1], ways[n - 1]);
    return 0;
}
`,
      python: `from collections import deque

n, m = map(int, input().split())
graph = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    graph[u].append(v)
dist = [-1] * n
ways = [0] * n
dist[0], ways[0] = 0, 1
queue = deque([0])
while queue:
    u = queue.popleft()
    for v in graph[u]:
        if dist[v] == -1:
            dist[v] = dist[u] + 1
            queue.append(v)
        if dist[v] == dist[u] + 1:
            ways[v] = (ways[v] + ways[u]) % 1_000_000_007
print(dist[-1], ways[-1])
`,
      java: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[] head = new int[n], edge = new int[m], next = new int[m];
        int[] dist = new int[n], ways = new int[n], queue = new int[n];
        Arrays.fill(head, -1);
        Arrays.fill(dist, -1);
        for (int i = 0; i < m; i++) {
            int u = in.nextInt();
            edge[i] = in.nextInt();
            next[i] = head[u];
            head[u] = i;
        }
        int front = 0, back = 0;
        dist[0] = 0;
        ways[0] = 1;
        queue[back++] = 0;
        while (front < back) {
            int u = queue[front++];
            for (int e = head[u]; e != -1; e = next[e]) {
                int v = edge[e];
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    queue[back++] = v;
                }
                if (dist[v] == dist[u] + 1) ways[v] = (ways[v] + ways[u]) % 1_000_000_007;
            }
        }
        System.out.println(dist[n - 1] + " " + ways[n - 1]);
    }
}
`,
    },
  },
]);
