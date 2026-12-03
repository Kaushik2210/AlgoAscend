import { defineTopics } from "./define.ts";

export const bottleneckPaths = defineTopics([
  {
    "id": "bottleneck-path-threshold-connectivity",
    "stage": 6,
    "title": "Bottleneck paths by threshold connectivity",
    "objective": "Find a route that minimizes its largest edge cost.",
    "prerequisites": "Undirected graphs, disjoint-set union, and sorting.",
    "analogy": "Choose a vehicle that can climb the steepest segment on a route. Two manageable hills can be better than one very steep road.",
    "explanation": "For a candidate threshold T, discard every road whose difficulty exceeds T. A path with bottleneck at most T exists exactly when the endpoints are connected in the remaining graph. Sort edges by difficulty and add them using disjoint-set union. The first weight at which the endpoints share a representative is the minimum feasible threshold. Multiple edges may share the same weight. Connecting partway through such a group already proves that weight sufficient.",
    "invariant": "The disjoint-set components equal the connected components of the edges processed so far.",
    "pseudocode": "if source is target: return 0\nsort edges by weight\nfor (u,v,weight) in sorted order:\n  union u and v\n  if source and target are connected: return weight\nreturn -1",
    "time": "O(n + m log(m + 1) + m α(n)) with union by size and path compression",
    "space": "O(n + m) for edge records and disjoint-set storage",
    "trace": [
      [
        "Roads 0—1 difficulty 4, 1—3 difficulty 4, 0—3 difficulty 7, 0—2 difficulty 2, 2—3 difficulty 9",
        "A path is judged by its largest edge."
      ],
      [
        "At threshold 2, add 0—2",
        "The destination 3 remains in a separate component."
      ],
      [
        "At threshold 4, add 0—1 and 1—3",
        "The endpoints first connect. The answer is 4 even though the two edge difficulties sum to 8."
      ]
    ],
    "misconception": "Minimizing the sum of difficulties can choose a worse bottleneck.",
    "debug": "Use a direct edge of weight 7 competing with two edges of weight 4 each.",
    "fill": "What does a shared disjoint-set representative mean after processing an edge?",
    "edgeCases": [
      "One vertex has an empty route of difficulty zero.",
      "Disconnected endpoints return −1.",
      "Parallel edges and zero-weight edges are allowed."
    ],
    "revision": "Why does increasing the threshold never break an existing route?",
    "further": "Build a minimum spanning forest and use binary lifting to answer many bottleneck queries.",
    "quiz": {
      "question": "A direct road has difficulty 7. An alternate route uses difficulties 4 and 4. What is the optimal bottleneck?",
      "answers": [
        "4",
        "7",
        "8"
      ],
      "correct": 0,
      "feedback": "The alternate route never exceeds 4. The sum has no effect on the bottleneck."
    },
    "practice": {
      "title": "Find the easiest hardest hill",
      "description": "Connect junction 0 to junction n − 1 while minimizing the greatest difficulty of any used road.",
      "format": "Read n m, then m undirected edges u v weight. Print the minimum bottleneck, or −1 if no route exists. For n = 1 print 0.",
      "constraints": "1 ≤ n ≤ 2000, 0 ≤ m ≤ 5000, 0 ≤ weight ≤ 10⁹.",
      "input": "4 5\n0 1 4\n1 3 4\n0 3 7\n0 2 2\n2 3 9\n",
      "output": "4\n",
      "hints": [
        "Instead of adding weights along a path, allow only edges up to a candidate weight.",
        "Sort edges and stop when the two junctions first share a DSU representative."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int u, v, weight; } Edge;
static int parent[2000], size[2000];

static int compare(const void *left, const void *right) {
    int a = ((const Edge *)left)->weight, b = ((const Edge *)right)->weight;
    return (a > b) - (a < b);
}

static int root(int vertex) {
    while (parent[vertex] != vertex) {
        parent[vertex] = parent[parent[vertex]];
        vertex = parent[vertex];
    }
    return vertex;
}

int main(void) {
    int n, m;
    Edge edges[5000];
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d%d%d", &edges[i].u, &edges[i].v, &edges[i].weight);
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    qsort(edges, m, sizeof(edges[0]), compare);
    int answer = n == 1 ? 0 : -1;
    for (int i = 0; i < m && answer == -1; i++) {
        int a = root(edges[i].u), b = root(edges[i].v);
        if (a != b) {
            if (size[a] < size[b]) {
                int swap = a;
                a = b;
                b = swap;
            }
            parent[b] = a;
            size[a] += size[b];
        }
        if (root(0) == root(n - 1)) answer = edges[i].weight;
    }
    printf("%d\\n", answer);
    return 0;
}`,
      python: `n, m = map(int, input().split())
edges = [tuple(map(int, input().split())) for _ in range(m)]
edges.sort(key=lambda edge: edge[2])
parent = list(range(n))
size = [1] * n

def root(vertex):
    while parent[vertex] != vertex:
        parent[vertex] = parent[parent[vertex]]
        vertex = parent[vertex]
    return vertex

answer = 0 if n == 1 else -1
if n > 1:
    for u, v, weight in edges:
        a, b = root(u), root(v)
        if a != b:
            if size[a] < size[b]:
                a, b = b, a
            parent[b] = a
            size[a] += size[b]
        if root(0) == root(n - 1):
            answer = weight
            break
print(answer)`,
      java: `import java.util.Arrays;
import java.util.Comparator;
import java.util.Scanner;

public class Main {
    record Edge(int u, int v, int weight) {}

    static int root(int[] parent, int vertex) {
        while (parent[vertex] != vertex) {
            parent[vertex] = parent[parent[vertex]];
            vertex = parent[vertex];
        }
        return vertex;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        Edge[] edges = new Edge[m];
        for (int i = 0; i < m; i++) edges[i] = new Edge(in.nextInt(), in.nextInt(), in.nextInt());
        Arrays.sort(edges, Comparator.comparingInt(Edge::weight));
        int[] parent = new int[n], size = new int[n];
        Arrays.fill(size, 1);
        for (int i = 0; i < n; i++) parent[i] = i;
        int answer = n == 1 ? 0 : -1;
        for (Edge edge : edges) {
            if (answer != -1) break;
            int a = root(parent, edge.u()), b = root(parent, edge.v());
            if (a != b) {
                if (size[a] < size[b]) {
                    int swap = a;
                    a = b;
                    b = swap;
                }
                parent[b] = a;
                size[a] += size[b];
            }
            if (root(parent, 0) == root(parent, n - 1)) answer = edge.weight();
        }
        System.out.println(answer);
    }
}`,
    },
  },
]);
