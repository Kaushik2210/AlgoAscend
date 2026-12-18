import { defineTopics } from "./define.ts";

export const graphDominators = defineTopics([{
  id:"graph-dominators",stage:6,minutes:22,
  title:"Graph dominators and unavoidable checkpoints",
  objective:"Find the vertices every directed path from the entry to a target must visit, even when the graph has cycles.",
  prerequisites:"Directed graphs, bit masks, intersection and iterative relaxation.",
  analogy:"A station is mandatory if every journey from the entrance to your destination passes through it. A fork lets you skip a station on one branch, but both branches may lead to the same gate.",
  explanation:"A vertex x dominates v if every path from 0 to v contains x. Store candidate sets as bit masks. The entry has just itself. Initially allow every candidate elsewhere. For each other vertex, intersect its predecessors’ sets and add the vertex itself. Read the previous round throughout a pass. Stop when the sets stabilize.",
  invariant:"After r rounds the candidates at v are precisely the vertices on every entry-to-v walk of length at most r. With no such walk all candidates remain possible. Extending a walk by its last edge explains the intersection. A walk avoiding a candidate can be shortened to a simple path avoiding it, so n−1 rounds suffice.",
  pseudocode:"D[0] = {0}, all other D[v] = all vertices\nrepeat at most n−1 times:\n  next[0] = {0}\n  for each v other than 0:\n    next[v] = {v} union intersection of D[u] over all u → v\n  stop if unchanged, else D = next\nprint members of D[n−1] in order",
  time:"O(n × (n + m)) using one machine word per set for the given bounds",
  space:"O(n + m) for two rounds of masks and the incoming edges",
  trace:[
    ["Round 0 · candidate counts [1, 5, 5, 5, 5]","Begin at 0. Each other vertex starts with all five candidates. The edge from 4 back to 3 creates a cycle, so a topological pass is unavailable."],
    ["Round 1 · set at 1 is {0, 1}","Vertex 2 similarly has {0, 2}. The predecessors of 3 are 1, 2 and 4. Their sets were still full in round 0, so 3 has all five candidates for now."],
    ["Round 2 · set at 3 is {0, 3}","Intersect {0, 1}, {0, 2} and the full set at 4. Only 0 is shared. Add 3 itself. Either branch can be skipped, but the merge cannot."],
    ["Round 3 · set at 4 is {0, 3, 4}","Vertex 4 has a single incoming edge from 3. Take its previous set and include 4. A further round changes nothing. The back edge cannot make either branch mandatory."],
  ],
  misconception:"Taking a union keeps checkpoints found on only one route. A mandatory checkpoint must survive every incoming alternative.",
  debug:"Add a direct edge from 0 to the target. Its only dominators should now be 0 and the target itself.",
  fill:"Why must the entry keep its singleton set even if a back edge reaches it?",
  edgeCases:["The entry and destination both count.","Parallel incoming edges repeat the same intersection.","A self-loop cannot force a new checkpoint."],
  revision:"For every rejected checkpoint, exhibit one path from 0 to the destination that avoids it.",
  further:"Use the final sets to find each vertex’s closest strict dominator and construct the dominator tree.",
  quiz:{question:"Paths 0 → 1 → 3 and 0 → 2 → 3 are the only two routes. Which vertices dominate 3?",answers:["0 and 3","1 and 2","All four"],correct:0,feedback:"Each branch offers a way to avoid the other. Both routes still contain the entry and destination."},
  practice:{
    title:"List the mandatory checkpoints",
    description:"Every vertex of a directed graph is reachable from 0. Print all vertices that occur on every path from 0 to n−1, including both endpoints.",
    format:"Read n m followed by m directed pairs u v. Print the mandatory vertex IDs in increasing numeric order separated by spaces.",
    constraints:"1 ≤ n ≤ 24, 0 ≤ m ≤ 300, 0 ≤ u,v < n. Loops and repeated edges are allowed.",
    input:"5 6\n0 1\n0 2\n1 3\n2 3\n3 4\n4 3\n",output:"0 3 4\n",
    hints:["Think about the last edge of every possible path to a vertex.","Use bitwise AND over predecessor masks, then set the vertex’s own bit."],
  },
  code:{
    c:String.raw`#include <stdio.h>
int main(void) {
    int n, m, u[300], v[300], dom[24], next[24];
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < m; i++)
        if (scanf("%d%d", &u[i], &v[i]) != 2) return 1;
    int full = (1 << n) - 1;
    dom[0] = 1;
    for (int i = 1; i < n; i++) dom[i] = full;
    for (int pass = 1; pass < n; pass++) {
        for (int i = 1; i < n; i++) next[i] = full;
        for (int e = 0; e < m; e++)
            if (v[e] != 0) next[v[e]] &= dom[u[e]];
        int changed = 0;
        for (int i = 1; i < n; i++) {
            next[i] |= 1 << i;
            if (dom[i] != next[i]) changed = 1;
            dom[i] = next[i];
        }
        if (!changed) break;
    }
    for (int i = 0; i < n; i++)
        if (dom[n-1] & (1 << i)) printf("%s%d", i ? " " : "", i);
    putchar('\n');
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
pred = [[] for _ in range(n)]
for _ in range(m):
    u, v = next(data), next(data)
    pred[v].append(u)
full = (1 << n) - 1
dom = [1] + [full] * (n - 1)
for _ in range(n - 1):
    new = [1] + [full] * (n - 1)
    for v in range(1, n):
        for u in pred[v]:
            new[v] &= dom[u]
        new[v] |= 1 << v
    if new == dom:
        break
    dom = new
print(*(i for i in range(n) if dom[-1] & (1 << i)))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) { u[i] = in.nextInt(); v[i] = in.nextInt(); }
        int full = (1 << n) - 1;
        int[] dom = new int[n];
        Arrays.fill(dom, full);
        dom[0] = 1;
        for (int pass = 1; pass < n; pass++) {
            int[] next = new int[n];
            Arrays.fill(next, full);
            next[0] = 1;
            for (int e = 0; e < m; e++)
                if (v[e] != 0) next[v[e]] &= dom[u[e]];
            for (int i = 1; i < n; i++) next[i] |= 1 << i;
            if (Arrays.equals(next, dom)) break;
            dom = next;
        }
        StringJoiner result = new StringJoiner(" ");
        for (int i = 0; i < n; i++)
            if ((dom[n-1] & (1 << i)) != 0) result.add(Integer.toString(i));
        System.out.println(result);
    }
}`,
  },
}]);
