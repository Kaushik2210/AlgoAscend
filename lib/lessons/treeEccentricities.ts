import { defineTopics } from "./define.ts";

export const treeEccentricities = defineTopics([{
  id:"tree-eccentricities",stage:6,minutes:19,
  title:"Tree eccentricities from diameter endpoints",
  objective:"Find the distance from every vertex to its farthest destination in the tree, counting roads along the unique path.",
  prerequisites:"Breadth-first search, tree paths and the diameter of a tree.",
  analogy:"A courier station wants the worst delivery distance it could face. Two well-chosen destinations let every station estimate its longest trip exactly.",
  explanation:"The eccentricity of a vertex is its greatest distance to any vertex. Search from 0 to find a farthest vertex A. Search from A to find a farthest vertex B and save that distance array. Finally search from B. For each vertex, take the larger of its two saved distances. Pin vertex 4 to see why a branch outside the diameter still follows this rule.",
  invariant:"Root the tree at 0. A deepest vertex A is a diameter endpoint. Indeed, for any diameter x–y with branching ancestor p, choose the endpoint whose path below p avoids A’s branch. Its path to A meets A’s root path at p or higher, and A is at least as deep as the other endpoint. Thus its distance to A is at least the diameter. Now project any target onto the diameter A–B. Its distance off that path cannot exceed the distance from its attachment to either end, or the diameter could be extended. From any station, continuing along the diameter past that attachment to the farther side is therefore at least as long as visiting the target.",
  pseudocode:"A = farthest vertex in BFS(0)\na = BFS(A)\nB = vertex with maximum a[B]\nb = BFS(B)\nfor every v: answer[v] = max(a[v], b[v])",
  time:"O(n) for three scans of a tree with n−1 edges",
  space:"O(n) for adjacency lists, the queue and distance arrays",
  trace:[
    ["From 0 · choose endpoint 3","The longest trips from 0 reach 3 and 4 in three roads. Break ties by smaller ID, so A is 3. The highlighted path gives one end of a diameter."],
    ["From 3 · diameter length 3","BFS from 3 finds 0 at distance three. Vertex 4 is only two roads away via 2. Save these distances as the first row of answers to compare."],
    ["From 0 · compare vertex 4","The second endpoint is 0. Reuse the distances from the first step or run BFS again. Town 4 is three roads from 0 and two from 3."],
    ["Take maxima · 3, 2, 2, 3, 3","For town 4 choose three. The central towns 1 and 2 have maximum distance two. Either would minimize the worst delivery distance."],
  ],
  misconception:"Using just one endpoint gives that endpoint a distance of zero even though its farthest trip spans the entire diameter.",
  debug:"On a star every leaf has eccentricity two and the center has one, provided there are at least two leaves.",
  fill:"Why can no branch attached to a diameter be longer than its distance to the nearer endpoint?",
  edgeCases:["One vertex has eccentricity zero.","Tied farthest endpoints are valid.","The two middle vertices of an odd-length diameter share the minimum."],
  revision:"Use 4 in place of 3 as the first endpoint. Recompute both rows and check the final maxima.",
  further:"Output the tree radius and every center by finding the smallest eccentricity.",
  quiz:{question:"A town is four roads from A and six from B. What is its eccentricity?",answers:["4","6","10"],correct:1,feedback:"At least one of the diameter endpoints is farthest, so take the larger distance, six."},
  practice:{
    title:"Worst delivery distances",
    description:"Given an unweighted tree, find each town’s maximum distance in edges to any town, including itself.",
    format:"Read n and then n−1 undirected pairs u v. Print n space-separated eccentricities in order from town 0 to town n−1.",
    constraints:"1 ≤ n ≤ 500. Towns are numbered 0 through n−1. The graph is a tree.",
    input:"5\n0 1\n1 2\n2 3\n2 4\n",output:"3 2 2 3 3\n",
    hints:["A farthest vertex from an arbitrary start is a diameter endpoint.","Find distances from both endpoints and take a maximum at each town."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[500], to[1000], nextEdge[1000], n;
static void add(int u, int v, int e) {
    to[e] = v;
    nextEdge[e] = head[u];
    head[u] = e;
}
static int bfs(int start, int d[]) {
    int q[500], count = 1, far = 0;
    for (int i = 0; i < n; i++) d[i] = -1;
    d[start] = 0;
    q[0] = start;
    for (int i = 0; i < count; i++) {
        int u = q[i];
        for (int e = head[u]; e != -1; e = nextEdge[e]) {
            int v = to[e];
            if (d[v] >= 0) continue;
            d[v] = d[u]+1;
            q[count++] = v;
        }
    }
    for (int i = 1; i < n; i++) if (d[i] > d[far]) far = i;
    return far;
}
int main(void) {
    int a[500], b[500];
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 1; i < n; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        add(u, v, 2*i);
        add(v, u, 2*i+1);
    }
    int first = bfs(0, a);
    int second = bfs(first, a);
    bfs(second, b);
    for (int i = 0; i < n; i++)
        printf("%d%c", a[i] > b[i] ? a[i] : b[i], i+1 == n ? '\n' : ' ');
    return 0;
}`,
    python:String.raw`import sys

it = iter(map(int, sys.stdin.read().split()))
n = next(it)
adj = [[] for _ in range(n)]
for _ in range(n-1):
    u, v = next(it), next(it)
    adj[u].append(v)
    adj[v].append(u)

def bfs(start):
    d = [-1] * n
    d[start] = 0
    queue = [start]
    for u in queue:
        for v in adj[u]:
            if d[v] == -1:
                d[v] = d[u]+1
                queue.append(v)
    return d

initial = bfs(0)
a = bfs(initial.index(max(initial)))
b = bfs(a.index(max(a)))
print(*(max(x, y) for x, y in zip(a, b)))`,
    java:String.raw`import java.util.*;

public class Main {
    static int[] bfs(List<List<Integer>> adj, int start) {
        int[] d = new int[adj.size()];
        Arrays.fill(d, -1);
        Queue<Integer> q = new ArrayDeque<>();
        d[start] = 0;
        q.add(start);
        while (!q.isEmpty()) {
            int u = q.remove();
            for (int v : adj.get(u)) if (d[v] == -1) {
                d[v] = d[u]+1;
                q.add(v);
            }
        }
        return d;
    }
    static int far(int[] d) {
        int v = 0;
        for (int i = 1; i < d.length; i++) if (d[i] > d[v]) v = i;
        return v;
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int i = 1; i < n; i++) {
            int u = in.nextInt(), v = in.nextInt();
            adj.get(u).add(v);
            adj.get(v).add(u);
        }
        int[] a = bfs(adj, far(bfs(adj, 0)));
        int[] b = bfs(adj, far(a));
        StringJoiner out = new StringJoiner(" ");
        for (int i = 0; i < n; i++) out.add(String.valueOf(Math.max(a[i], b[i])));
        System.out.println(out);
    }
}`,
  },
}]);
