import { defineTopics } from "./define.ts";

export const dagBitsets = defineTopics([
  {
    "id": "dag-bitset-reachability",
    "stage": 13,
    "title": "Bit-parallel reachability on a DAG",
    "objective": "Answer many graph reachability queries by propagating packed bitsets.",
    "prerequisites": "Topological order, graph dynamic programming, and bitwise OR.",
    "analogy": "Each vertex keeps a compact checklist of destinations. Merge the checklist from each outgoing neighbor into the current one.",
    "explanation": "Give each vertex a bitset holding itself. Process vertices in reverse topological order. The reachable set of u is the union of u and every successor’s reachable set. With bitsets, one OR combines a machine word of flags at once. Query a single bit after preprocessing. The exercise uses topologically numbered vertices and defines reaching oneself via an empty path.",
    "invariant": "When processing u, every outgoing neighbor already stores its exact reachable set. Taking their union includes exactly the destinations of paths whose first edge leaves u.",
    "pseudocode": "initialize each mask with its own vertex bit\nfor u in reverse topological order:\n  for each edge u→v: mask[u] |= mask[v]\nfor query u,v: check bit v in mask[u]",
    "time": "O(n+m+q) for this one-word version. For larger n, a packed bitset adds O(ceil(n/w)) word work per edge",
    "space": "O(n+m) for one machine word per vertex and edge lists",
    "trace": [
      [
        "Edges 0→1, 0→2, 1→3, 2→3",
        "Start with each vertex’s own bit."
      ],
      [
        "Process 3 first",
        "Its set is {3} because it has no successors."
      ],
      [
        "Process 2 and 1",
        "They each add vertex 3 to their own sets."
      ],
      [
        "Process 0",
        "Union both neighbor sets to get {0,1,2,3}. The duplicate destination 3 costs one bit."
      ]
    ],
    "misconception": "Propagating masks in forward order can merge incomplete neighbor sets.",
    "debug": "Use a long chain. Its first vertex needs information from the final vertex.",
    "fill": "Which bit operation combines two reachability sets?",
    "edgeCases": [
      "A vertex reaches itself.",
      "Parallel edges are harmless because OR is idempotent.",
      "The bit at index 63 is valid in a 64-bit word."
    ],
    "revision": "Why can a strongly connected component graph be used to extend this idea to cyclic input?",
    "further": "Use multiple machine words for larger graphs and compare with running BFS for every query.",
    "quiz": {
      "question": "Which vertex gets processed first in a reverse-topological reachability sweep?",
      "answers": [
        "A source",
        "A sink",
        "The highest-degree vertex"
      ],
      "correct": 1,
      "feedback": "A sink has no later dependencies to merge. Its mask can be finalized immediately."
    },
    "practice": {
      "title": "Answer reachability in a forward network",
      "description": "Answer whether each destination can be reached along directed edges in a topologically numbered graph.",
      "format": "Read n m q, then m edges u v with u<v, then q query pairs a b. Print YES or NO for each query. Zero-edge paths count.",
      "constraints": "1 ≤ n ≤ 64, 0 ≤ m,q ≤ 300. Vertices are zero-based.",
      "input": "4 4 4\n0 1\n0 2\n1 3\n2 3\n0 3\n1 2\n3 0\n2 2\n",
      "output": "YES\nNO\nNO\nYES\n",
      "hints": [
        "Traverse vertex indices backward.",
        "Set each vertex’s own bit before merging successor masks."
      ]
    },
    code: {
      c: `#include <stdint.h>
#include <stdio.h>
int main(void){
    int n,m,q;
    uint64_t mask[64];
    int head[64], next[300], end[300];
    if(scanf("%d%d%d",&n,&m,&q)!=3) return 0;
    for(int i=0;i<n;i++){head[i]=-1;mask[i]=UINT64_C(1)<<i;}
    for(int i=0;i<m;i++){int u;scanf("%d%d",&u,&end[i]);next[i]=head[u];head[u]=i;}
    for(int i=n-1;i>=0;i--) for(int e=head[i];e!=-1;e=next[e]) mask[i]|=mask[end[e]];
    while(q--){
        int u,v;scanf("%d%d",&u,&v);
        puts((mask[u]>>v)&1?"YES":"NO");
    }
    return 0;
}`,
      python: `n, m, q = map(int, input().split())
graph = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    graph[u].append(v)
mask = [1 << v for v in range(n)]
for u in range(n - 1, -1, -1):
    for v in graph[u]:
        mask[u] |= mask[v]
for _ in range(q):
    u, v = map(int, input().split())
    print("YES" if (mask[u] >> v) & 1 else "NO")`,
      java: `import java.util.ArrayList;
import java.util.Scanner;
class Main {
    public static void main(String[] args){
        var in=new Scanner(System.in);
        int n=in.nextInt(),m=in.nextInt(),q=in.nextInt();
        var graph=new ArrayList<ArrayList<Integer>>();
        long[] mask=new long[n];
        for(int i=0;i<n;i++){graph.add(new ArrayList<>());mask[i]=1L<<i;}
        for(int i=0;i<m;i++) graph.get(in.nextInt()).add(in.nextInt());
        for(int u=n-1;u>=0;u--) for(int v:graph.get(u)) mask[u]|=mask[v];
        for(int i=0;i<q;i++){
            int u=in.nextInt(),v=in.nextInt();
            System.out.println(((mask[u]>>>v)&1)!=0?"YES":"NO");
        }
    }
}`,
    },
  }
]);
