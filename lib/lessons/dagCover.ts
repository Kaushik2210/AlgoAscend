import { defineTopics } from "./define.ts";

export const dagCover = defineTopics([{
  id:"dag-path-cover",stage:6,minutes:19,
  title:"Minimum path cover in a DAG",
  objective:"Turn a smallest collection of disjoint directed paths into a maximum bipartite matching.",
  prerequisites:"Directed acyclic graphs, augmenting paths and bipartite matching.",
  analogy:"A courier can pass a parcel directly from one task to the next. Each task can accept one handoff and make one more. Every successful handoff saves one separate trip.",
  explanation:"Give each vertex an outgoing slot on the left and an incoming slot on the right. Add a link from left u to right v for every actual arc u → v. A matching chooses at most one successor and one predecessor per vertex. Start a search from each outgoing slot. When an incoming slot is occupied, try moving its previous owner to another slot. Count successful searches.",
  invariant:"Matched links form disjoint paths because each vertex has at most one incoming and one outgoing link, and the DAG cannot contain a cycle. A path with k vertices uses k−1 links. Conversely, the links of any valid path cover form a matching. Maximizing the number of links therefore minimizes the path count.",
  pseudocode:"owner[v] = empty for every incoming slot\nfor each outgoing slot u:\n  clear seen incoming slots\n  try each unseen neighbor v:\n    if v is free or its owner can move:\n      assign v to u and report success\nreturn n − number of successes",
  time:"O(n³) worst case using a dense adjacency matrix and n augmenting searches",
  space:"O(n²) for the matrix plus O(n) search state",
  trace:[
    ["Four tasks · four paths","Start with the singletons 0, 1, 2 and 3. Task 0 may hand off to 2 or 3. Task 1 can only hand off to 2."],
    ["Choose 0 → 2 · three paths","Incoming slot 2 belongs to task 0. Task 1 cannot claim that same slot while 0 uses it."],
    ["Move 0 → 3 · three paths","Follow the old owner of 2 back to task 0. Its alternative slot 3 is free. Move 0 there, releasing 2 for the pending search."],
    ["Add 1 → 2 · two paths","The paths are 0 → 3 and 1 → 2. Only tasks 0 and 1 have outgoing choices, so two links are the most possible. Four vertices minus two links gives two paths."],
  ],
  misconception:"Freezing the first match can leave a usable incoming slot unclaimed. An augmenting search can reroute earlier choices.",
  debug:"Try the chain 0 → 1 → 2. Task 1 must be allowed to receive and send a handoff in the same cover.",
  fill:"Why does a vertex need a separate slot for each direction?",
  edgeCases:["Each isolated vertex needs one path.","A single chain needs one path.","The acyclic input guarantee is essential."],
  revision:"Convert a path cover into matched links and then reconstruct the paths from the vertices with no predecessor.",
  further:"Keep the matched successor of every task and print each path in order.",
  quiz:{question:"Eight tasks have a maximum matching of five links. How many paths are necessary?",answers:["3","5","8"],correct:0,feedback:"Every selected link joins two pieces. Five links reduce eight singletons to three paths."},
  practice:{
    title:"Fewest handoff chains",
    description:"Partition every vertex of a directed acyclic graph into as few vertex-disjoint directed paths as possible. A single vertex is a path. Consecutive vertices must have a direct input edge.",
    format:"Read n m followed by m directed pairs u v. Print the minimum number of paths.",
    constraints:"1 ≤ n ≤ 100, 0 ≤ m ≤ 500, 0 ≤ u,v < n. The graph has no directed cycle.",
    input:"4 3\n0 2\n0 3\n1 2\n",output:"2\n",
    hints:["Think of assigning one successor and one predecessor independently.","Use an augmenting search to maximize direct links. Each link removes one path."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int n, edge[100][100], owner[100], seen[100];
static int assign(int u) {
    for (int v = 0; v < n; ++v) {
        if (!edge[u][v] || seen[v]) continue;
        seen[v] = 1;
        if (owner[v] == -1 || assign(owner[v])) {
            owner[v] = u;
            return 1;
        }
    }
    return 0;
}
int main(void) {
    int m;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        edge[u][v] = 1;
    }
    for (int v = 0; v < n; v++) owner[v] = -1;
    int paths = n;
    for (int u = 0; u < n; u++) {
        for (int v = 0; v < n; v++) seen[v] = 0;
        paths -= assign(u);
    }
    printf("%d\n", paths);
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
edge = [[False] * n for _ in range(n)]
for _ in range(m):
    u, v = next(data), next(data)
    edge[u][v] = True
owner = [-1] * n

def assign(u, seen):
    for v in range(n):
        if not edge[u][v] or seen[v]:
            continue
        seen[v] = True
        if owner[v] == -1 or assign(owner[v], seen):
            owner[v] = u
            return True
    return False

paths = n
for u in range(n):
    if assign(u, [False] * n):
        paths -= 1
print(paths)`,
    java:String.raw`import java.util.*;

public class Main {
    static boolean[][] edge;
    static int[] owner;
    static boolean assign(int u, boolean[] seen) {
        for (int v = 0; v < owner.length; v++) {
            if (!edge[u][v] || seen[v]) continue;
            seen[v] = true;
            if (owner[v] == -1 || assign(owner[v], seen)) {
                owner[v] = u;
                return true;
            }
        }
        return false;
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        edge = new boolean[n][n];
        for (int i = 0; i < m; i++) {
            int u = in.nextInt(), v = in.nextInt();
            edge[u][v] = true;
        }
        owner = new int[n];
        Arrays.fill(owner, -1);
        int paths = n;
        for (int u = 0; u < n; u++)
            if (assign(u, new boolean[n])) paths--;
        System.out.println(paths);
    }
}`,
  },
}]);
