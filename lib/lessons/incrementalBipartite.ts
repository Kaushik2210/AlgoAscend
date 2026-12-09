import { defineTopics } from "./define.ts";

export const incrementalBipartite = defineTopics([{
  id: "incremental-bipartiteness-with-parity-dsu",
  stage: 6,
  title: "Incremental bipartiteness with parity DSU",
  objective: "Detect the first edge that makes an undirected graph impossible to two-color.",
  prerequisites: "Bipartite coloring, disjoint-set union, and XOR.",
  analogy: "Each matchup requires its two players to wear opposite colors. A whole connected group can swap jerseys without breaking any existing matchup.",
  explanation: "Store the XOR of a vertex's color and its parent's color. Finding a root also computes the vertex's parity relative to that root. If an edge connects vertices in the same component, their two root parities must differ. If the roots differ, their relative colors are free. Join them with root-to-root parity parity[u] XOR parity[v] XOR 1 to enforce the new edge.",
  invariant: "Every accepted edge connects vertices of opposite colors under the relative assignments within its component. Path compression preserves the XOR to the root by accumulating the old parent-to-root XOR. A same-root edge with equal parities cannot be satisfied by flipping the component because flipping both endpoints leaves their XOR unchanged.",
  pseudocode: "for each edge (u, v), in order:\n  ru, pu = find root and parity of u\n  rv, pv = find root and parity of v\n  if ru == rv and pu == pv: return edge number\n  if ru != rv: attach the smaller root with parity pu XOR pv XOR 1\nreturn 0",
  time: "O(n + m α(n)) amortized with union by size and path compression",
  space: "O(n) for DSU state, excluding input buffering",
  trace: [
    ["Edge 1: 1–2", "Join the first pair. Their relative parity is 1."],
    ["Edge 2: 2–3", "Now 1 and 3 have the same parity because the path between them has length two."],
    ["Edge 3: 3–4", "Vertex 4 has opposite parity to vertex 1."],
    ["Edges 4 and 5: 4–1, then 1–3", "The first edge closes an even cycle and is consistent. The second closes a triangle and is the first conflict."],
  ],
  misconception: "An edge inside a component can be valid. Ordinary connectivity alone cannot distinguish an even cycle from an odd one.",
  debug: "Build two separate edges, join their components, and then add an edge that closes an even cycle. This checks the parity set during the merge.",
  fill: "Why is the same XOR expression valid if union by size reverses the direction of attachment?",
  edgeCases: ["A self-loop conflicts immediately.", "Adding a parallel edge with the same endpoints repeats an existing constraint.", "A contradiction in a disconnected component still counts."],
  revision: "Compute parity to the root before comparing endpoints or merging components.",
  further: "For deletions offline, investigate rollback DSU over intervals of edge activity.",
  quiz: {
    question: "If u and v already share a root and have equal parity, what happens when you add u–v?",
    answers: ["It creates a conflict", "It merges two components", "It is always consistent"],
    correct: 0,
    feedback: "The current constraints force equal colors, while the new edge requires different colors.",
  },
  practice: {
    title: "Find the first jersey conflict",
    description: "Add the edges of an initially empty undirected graph in the given order. Find the first addition after which the whole graph is no longer bipartite.",
    format: "Read n and m, followed by m pairs of one-based vertex IDs. Print the one-based index of the first conflicting addition, or 0 if all additions are consistent.",
    constraints: "1 ≤ n ≤ 50,000 and 0 ≤ m ≤ 50,000. Self-loops and repeated edges are allowed.",
    input: "4 5\n1 2\n2 3\n3 4\n4 1\n1 3\n",
    output: "5\n",
    hints: ["Keep each vertex's color difference from its parent.", "When compressing through a parent, XOR in that parent's difference from the root.", "The new edge requires pu XOR rootDifference XOR pv to equal 1."],
  },
  code: {
    c: `#include <stdio.h>

enum { LIMIT = 50000 };
static int parent[LIMIT + 1], size[LIMIT + 1], parity[LIMIT + 1];

static int root(int v) {
    if (parent[v] == v) return v;
    int old_parent = parent[v];
    parent[v] = root(old_parent);
    parity[v] ^= parity[old_parent];
    return parent[v];
}

int main(void) {
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int v = 1; v <= n; v++) {
        parent[v] = v;
        size[v] = 1;
    }
    for (int i = 1; i <= m; i++) {
        int u, v;
        scanf("%d%d", &u, &v);
        int a = root(u), b = root(v);
        int difference = parity[u] ^ parity[v] ^ 1;
        if (a == b) {
            if (difference != 0) {
                printf("%d\\n", i);
                return 0;
            }
        } else {
            if (size[a] < size[b]) {
                int temp = a;
                a = b;
                b = temp;
            }
            parent[b] = a;
            parity[b] = difference;
            size[a] += size[b];
        }
    }
    puts("0");
    return 0;
}`,
    python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(tokens), next(tokens)
parent = list(range(n + 1))
size = [1] * (n + 1)
parity = [0] * (n + 1)

def root(v):
    if parent[v] != v:
        old_parent = parent[v]
        parent[v] = root(old_parent)
        parity[v] ^= parity[old_parent]
    return parent[v]

for i in range(1, m + 1):
    u, v = next(tokens), next(tokens)
    a, b = root(u), root(v)
    difference = parity[u] ^ parity[v] ^ 1
    if a == b:
        if difference:
            print(i)
            break
    else:
        if size[a] < size[b]:
            a, b = b, a
        parent[b] = a
        parity[b] = difference
        size[a] += size[b]
else:
    print(0)`,
    java: `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    static int[] parent, size, parity;

    static int root(int v) {
        if (parent[v] == v) return v;
        int oldParent = parent[v];
        parent[v] = root(oldParent);
        parity[v] ^= parity[oldParent];
        return parent[v];
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int n = in.nextInt(), m = in.nextInt();
        parent = new int[n + 1];
        size = new int[n + 1];
        parity = new int[n + 1];
        for (int v = 1; v <= n; v++) {
            parent[v] = v;
            size[v] = 1;
        }
        for (int i = 1; i <= m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            int a = root(u), b = root(v);
            int difference = parity[u] ^ parity[v] ^ 1;
            if (a == b) {
                if (difference != 0) {
                    System.out.println(i);
                    return;
                }
            } else {
                if (size[a] < size[b]) {
                    int temp = a;
                    a = b;
                    b = temp;
                }
                parent[b] = a;
                parity[b] = difference;
                size[a] += size[b];
            }
        }
        System.out.println(0);
    }
}`,
  },
}]);
