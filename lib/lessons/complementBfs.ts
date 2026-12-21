import { defineTopics } from "./define.ts";

export const complementBfs = defineTopics([{
  id:"complement-bfs",stage:6,minutes:19,
  title:"BFS on the complement graph",
  objective:"Find shortest paths when the input lists forbidden links and every other pair is connected.",
  prerequisites:"Breadth-first search, adjacency lists and linear running time.",
  analogy:"A rail pass permits every direct trip except a short list of closures. You can discover new cities by crossing the closed destinations off a list of places you have yet to visit.",
  explanation:"Store only the forbidden pairs. Keep a list of unseen vertices. When processing u, stamp each forbidden neighbor with u. Scan the unseen list. Vertices stamped u stay for later. Every other vertex is a legal neighbor, so assign distance d[u]+1 and queue it. Use the vertex ID as the stamp so old marks expire without clearing the array.",
  invariant:"At the start of each scan, the unseen list contains exactly the undiscovered vertices. Removing all allowed neighbors performs the same discoveries as ordinary BFS. Each successful check removes one vertex forever. Each failed check corresponds to a forbidden edge incident to the vertex being processed, so there are at most 2m failed checks in total.",
  pseudocode:"unseen = vertices 1 through n−1\nstamp = all −1, distance[0] = 0\nqueue 0\nwhile queue has work:\n  pop u and stamp its forbidden neighbors with u\n  keep only vertices stamped u in unseen\n  queue every removed v with distance[u] + 1\nreturn distances",
  time:"O(n + m) for n vertices and m forbidden pairs",
  space:"O(n + m) without materializing the allowed edges",
  trace:[
    ["Exclusions · 0–1, 0–3, 2–3","Dashed links are closed. Every other pair is open. Start at 0 with unseen vertices 1, 2 and 3."],
    ["Scan from 0 · discover 2","Stamp 1 and 3 with 0. Only vertex 2 is unstamped, so it receives distance one. Keep 1 and 3 for another scan."],
    ["Scan from 2 · discover 1","Stamp 3 with 2. The old stamp on 1 is 0, so it no longer blocks travel. Reach 1 in two moves. Only vertex 3 is unseen."],
    ["Scan from 1 · discover 3","The road 1–3 is open. Reach 3 in three moves along 0, 2, 1, 3. Each successful check removed a different vertex from the unseen list."],
  ],
  misconception:"A closure from one city says nothing about another city’s connections. A permanent blocked flag would incorrectly hide vertex 1.",
  debug:"Initialize stamps to −1. Starting at vertex 0 with zero-filled marks makes every unseen vertex appear blocked.",
  fill:"Why can each failed inspection of an unseen vertex be charged to a forbidden link?",
  edgeCases:["No closures means every other town is one move away.","A fully isolated start leaves all others unreachable.","The source is never in the unseen list."],
  revision:"Reopen 0–3 in the example and recompute both BFS layers.",
  further:"Store predecessors during discovery and reconstruct a shortest trip using only allowed pairs.",
  quiz:{question:"Vertex 5 still carries stamp 2. You are scanning from 7 and 5 remains unseen. What happens?",answers:["Queue 5","Skip 5","Erase every stamp"],correct:0,feedback:"Only a stamp of 7 would indicate a closure from the current vertex."},
  practice:{
    title:"Navigate the closures",
    description:"All pairs of distinct towns have a direct undirected connection except for the listed closures. Find the shortest distance from town 0 to every town, measured in connections.",
    format:"Read n m and m distinct forbidden pairs u v. Print n space-separated distances in ID order. Use −1 for unreachable towns.",
    constraints:"1 ≤ n ≤ 1000, 0 ≤ m ≤ 2000. Towns are numbered from 0 to n−1. Each forbidden pair has different endpoints.",
    input:"4 3\n0 1\n0 3\n2 3\n",output:"0 2 1 3\n",
    hints:["Only inspect towns that have yet to enter the queue.","Mark forbidden neighbors with the current source ID. Compact the unseen list as you scan it."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[1000], to[4000], linkTo[4000];
static void add(int u, int v, int e) {
    to[e] = v;
    linkTo[e] = head[u];
    head[u] = e;
}
int main(void) {
    int n, m, stamp[1000], d[1000], unseen[1000], q[1000];
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) head[i] = stamp[i] = d[i] = -1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        add(u, v, 2*i);
        add(v, u, 2*i+1);
    }
    int left = n-1, count = 1;
    for (int i = 0; i < left; i++) unseen[i] = i+1;
    q[0] = d[0] = 0;
    for (int i = 0; i < count; i++) {
        int u = q[i], kept = 0;
        for (int e = head[u]; e != -1; e = linkTo[e]) stamp[to[e]] = u;
        for (int j = 0; j < left; j++) {
            int v = unseen[j];
            if (stamp[v] == u) unseen[kept++] = v;
            else {
                d[v] = d[u]+1;
                q[count++] = v;
            }
        }
        left = kept;
    }
    for (int i = 0; i < n; i++) printf("%d%c", d[i], i+1 == n ? '\n' : ' ');
    return 0;
}`,
    python:String.raw`import sys

it = iter(map(int, sys.stdin.read().split()))
n, m = next(it), next(it)
closed = [[] for _ in range(n)]
for _ in range(m):
    u, v = next(it), next(it)
    closed[u].append(v)
    closed[v].append(u)
stamp = [-1] * n
d = [0] + [-1] * (n-1)
unseen = list(range(1, n))
queue = [0]
for u in queue:
    for v in closed[u]:
        stamp[v] = u
    kept = []
    for v in unseen:
        if stamp[v] == u:
            kept.append(v)
        else:
            d[v] = d[u]+1
            queue.append(v)
    unseen = kept
print(*d)`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<Integer>> closed = new ArrayList<>();
        for (int i = 0; i < n; i++) closed.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            closed.get(u).add(v);
            closed.get(v).add(u);
        }
        int[] d = new int[n], stamp = new int[n];
        Arrays.fill(d, -1);
        Arrays.fill(stamp, -1);
        List<Integer> unseen = new ArrayList<>();
        for (int v = 1; v < n; v++) unseen.add(v);
        Queue<Integer> q = new ArrayDeque<>();
        q.add(0);
        d[0] = 0;
        while (!q.isEmpty()) {
            int u = q.remove();
            for (int v : closed.get(u)) stamp[v] = u;
            List<Integer> kept = new ArrayList<>();
            for (int v : unseen) {
                if (stamp[v] == u) kept.add(v);
                else {
                    d[v] = d[u]+1;
                    q.add(v);
                }
            }
            unseen = kept;
        }
        StringJoiner out = new StringJoiner(" ");
        for (int x : d) out.add(String.valueOf(x));
        System.out.println(out);
    }
}`,
  },
}]);
