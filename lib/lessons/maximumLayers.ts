import { defineTopics } from "./define.ts";

export const maximumLayers = defineTopics([{
  id:"maximum-layers",stage:14,minutes:30,
  title:"Coding mock: Maximize graph layers",
  objective:"Assign consecutive groups to vertices so every edge spans exactly one group, maximizing the number used.",
  prerequisites:"Breadth-first search, bipartite graphs and connected components.",
  analogy:"Organize teams into numbered rehearsal rooms. Linked teams must work next door to each other. Independent teams can occupy a separate block of rooms.",
  explanation:"Start a BFS from every vertex. Give each reachable vertex its distance plus one as a layer. Reject a same-layer edge. For each connected component, keep the largest number of layers seen from any start. Add those component maxima because separate components can use consecutive disjoint blocks.",
  invariant:"A valid labeling alternates parity across each edge, so an odd cycle is impossible. In a bipartite component, adjacent BFS distances differ by at most one and have different parity, so the difference is exactly one. Two vertices at the extreme labels require a path at least as long as their label gap. The diameter therefore bounds the gap, and BFS from a diameter endpoint attains it.",
  pseudocode:"for each possible root:\n  BFS the component, recording distances\n  reject any edge joining equal distances\n  key = smallest vertex in this component\n  best[key] = max(best[key], 1 + greatest distance)\nreturn sum(best)",
  time:"O(n(n + m)) for one BFS per vertex",
  space:"O(n + m) for adjacency lists, distances and the queue",
  trace:[
    ["Start at 0 · three layers","The edges are 0–1, 0–2, 0–3 and 3–4. Root 0 gives distances zero, one and two. Each road connects adjacent layers."],
    ["Move the start to 1","Vertex 1 now occupies layer one. Its only neighbor, 0, takes layer two. Pin 0 to compare its new label with the first attempt."],
    ["Grow the third layer","Vertices 2 and 3 both touch 0. They can share layer three because they have no edge between them. Vertex 4 is still waiting."],
    ["Last layer · four rooms","Place 4 in layer four. The path 1–0–3–4 spans three edges, the largest distance in this tree. Four occupied layers attain the bound."],
  ],
  misconception:"A single BFS confirms feasibility but can underestimate the best layer count. A central root can have a smaller maximum distance.",
  debug:"Count an isolated vertex as one group. Store only the best result per component so alternate roots never double count it.",
  fill:"Why does an edge between equal BFS distances certify that no valid assignment exists?",
  edgeCases:["An odd cycle makes the whole assignment impossible.","Even cycles are feasible.","Independent components can be placed in disjoint blocks."],
  revision:"Add an edge from 2 to 3. Trace the parity conflict it creates.",
  further:"Specialize to forests by finding the two diameter endpoints of each tree.",
  quiz:{question:"One component has diameter three. An isolated vertex forms another. How many groups can a bipartite graph with these components use?",answers:["3","4","5"],correct:2,feedback:"The first component can occupy four groups and the isolated vertex contributes one."},
  practice:{
    title:"Maximize graph layers",
    description:"Assign every vertex to a group from 1 through g, using every group. Endpoints of every undirected edge must have group numbers differing by exactly one. Maximize g.",
    format:"Read n m followed by m undirected edges u v. Print the maximum g or −1 if no assignment exists.",
    constraints:"1 ≤ n ≤ 200, 0 ≤ m ≤ 1000. Vertices are numbered 0 through n−1. There are no loops or repeated edges.",
    input:"5 4\n0 1\n0 2\n0 3\n3 4\n",output:"4\n",
    hints:["A valid labeling gives a two-coloring by parity.","Try every root. Use the smallest vertex reached to identify the component across searches."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[200], to[2000], link[2000], best[200];
static void add(int a, int b, int i) {
    link[i] = head[a];
    head[a] = i;
    to[i] = b;
}
int main(void) {
    int n, m, layer[200], q[200];
    if (scanf("%d%d",&n,&m) != 2) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int a, b;
        if (scanf("%d%d",&a,&b) != 2) return 1;
        add(a,b,2*i);
        add(b,a,2*i+1);
    }
    for (int s = 0; s < n; s++) {
        for (int i = 0; i < n; i++) layer[i] = 0;
        int size = 1, key = s;
        q[0] = s;
        layer[s] = 1;
        for (int i = 0; i < size; i++) {
            int u = q[i];
            if (u < key) key = u;
            for (int e = head[u]; e >= 0; e = link[e]) {
                int v = to[e];
                if (layer[v] == layer[u]) { puts("-1"); return 0; }
                if (layer[v]) continue;
                layer[v] = layer[u]+1;
                q[size++] = v;
            }
        }
        int last = layer[q[size-1]];
        if (last > best[key]) best[key] = last;
    }
    int answer = 0;
    for (int i = 0; i < n; i++) answer += best[i];
    printf("%d\n",answer);
    return 0;
}`,
    python:String.raw`n, m = map(int, input().split())
adj = [[] for _ in range(n)]
for _ in range(m):
    a, b = map(int, input().split())
    adj[a].append(b)
    adj[b].append(a)
best = [0]*n
for s in range(n):
    layer = [0]*n
    layer[s] = 1
    queue = [s]
    for u in queue:
        for v in adj[u]:
            if layer[v] == layer[u]:
                print(-1)
                raise SystemExit
            if not layer[v]:
                layer[v] = layer[u]+1
                queue.append(v)
    key = min(queue)
    best[key] = max(best[key],layer[queue[-1]])
print(sum(best))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        while (m-- > 0) {
            int a = in.nextInt(), b = in.nextInt();
            adj.get(a).add(b);
            adj.get(b).add(a);
        }
        int[] best = new int[n];
        for (int s = 0; s < n; s++) {
            int[] layer = new int[n], q = new int[n];
            int size = 1, key = s;
            q[0] = s;
            layer[s] = 1;
            for (int i = 0; i < size; i++) {
                int u = q[i];
                key = Math.min(key,u);
                for (int v : adj.get(u)) {
                    if (layer[v] == layer[u]) { System.out.println(-1); return; }
                    if (layer[v] != 0) continue;
                    layer[v] = layer[u]+1;
                    q[size++] = v;
                }
            }
            best[key] = Math.max(best[key],layer[q[size-1]]);
        }
        System.out.println(Arrays.stream(best).sum());
    }
}`,
  },
}]);
