import { defineTopics } from "./define.ts";

export const treePickup = defineTopics([{
  id:"tree-pickup",stage:14,minutes:30,
  title:"Coding mock: Collect from a distance",
  objective:"Find a shortest closed walk in a tree when visiting a town collects every parcel within r edges.",
  prerequisites:"Tree degrees, queues and leaf removal.",
  analogy:"A courier can collect from nearby lockers without walking all the way to each one. An empty side street can disappear immediately, while a street with a locker may still matter.",
  explanation:"First remove empty leaves repeatedly. What remains connects the parcel towns. Now remove exactly r layers of leaves, stopping early if none remain. Process a whole layer before touching newly exposed leaves. Each surviving edge must be walked once each way. If no edge survives, a single well-chosen stop suffices.",
  invariant:"After trimming empty branches every leaf carries a parcel. For each edge surviving r rounds, both sides extend at least r more edges from their respective endpoints to a parcel. A walk confined to one side would be too far from the opposite parcel. A closed walk must therefore cross that edge twice. Touring the surviving tree reaches every trimmed parcel within r. If it collapses, a center of the parcel tree covers all parcels.",
  pseudocode:"queue leaves without parcels\ntrim them, adding newly empty leaves\nqueue all remaining leaves\nrepeat at most r times:\n  remove only the current queue layer\n  queue the newly exposed leaves for later\nreturn sum of remaining degrees",
  time:"O(n) because every town and road is processed a constant number of times",
  space:"O(n) for the tree, degrees and queue",
  trace:[
    ["Six roads · parcels at 0 and 5","The courier can collect from two roads away. Town 6 is an empty leaf. Pin town 1 to see when its last road disappears. The labels show remaining degrees."],
    ["Trim the empty branch","Remove road 2–6. The remaining path connects both parcels. Stop this first phase because the only remaining leaves carry parcels."],
    ["First layer · remove 0 and 5","One round removes the two outer roads. Towns 1 and 4 become leaves, but must wait for the second round. Three roads remain."],
    ["Second layer · tour 2–3–2","Peel 1 and 4. Town 2 covers parcel 0, and town 3 covers parcel 5. Cross the remaining road and come back for a total of two traversals."],
  ],
  misconception:"Draining the entire queue in a single round can remove several layers at once. Freeze the queue boundary for each round.",
  debug:"Skip queued vertices whose degree already reached zero. This prevents the last road from being removed twice.",
  fill:"Why must a trip that returns home cross each necessary tree edge at least twice?",
  edgeCases:["No parcels means zero travel.","With radius zero the walk visits every parcel town.","One stop suffices if the radius covers all parcels from a center."],
  revision:"Change the radius from two to one in the example. Count the remaining roads and double the count.",
  further:"Find a valid starting town when no edge survives by locating a center of the parcel tree before peeling.",
  quiz:{question:"After pruning and all radius rounds, three roads remain. How many road traversals are required?",answers:["3","6","9"],correct:1,feedback:"There is no alternate way back across a tree cut. Each road is used twice."},
  practice:{
    title:"Collect from a distance",
    description:"Choose any starting town in a tree and return there after collecting all parcels. At each visited town, including the start, collect every parcel within r edges. Minimize the total number of roads traversed, counting repeats.",
    format:"Read n r, then n flags in town order where 1 means a parcel and 0 means none, followed by n−1 undirected roads u v. Print the minimum travel distance.",
    constraints:"1 ≤ n ≤ 500, 0 ≤ r ≤ n. Towns are numbered 0 through n−1. The roads form a tree.",
    input:"7 2\n1 0 0 0 0 1 0\n0 1\n1 2\n2 3\n3 4\n4 5\n2 6\n",output:"2\n",
    hints:["Trim empty leaf branches before using any of the radius.","Remove r simultaneous leaf layers, then add up the remaining degrees."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[500], to[1000], link[1000], degree[500], parcel[500];
static int q[500], front, end;
static void add(int u, int v, int e) {
    link[e] = head[u];
    head[u] = e;
    to[e] = v;
    degree[u]++;
}
static void trim(int stop, int emptyOnly) {
    while (front < stop) {
        int u = q[front++];
        if (!degree[u]) continue;
        degree[u] = 0;
        for (int e = head[u]; e >= 0; e = link[e]) {
            int v = to[e];
            if (!degree[v]) continue;
            if (--degree[v] == 1 && (!emptyOnly || !parcel[v])) q[end++] = v;
        }
    }
}
int main(void) {
    int n, r;
    if (scanf("%d%d",&n,&r) != 2) return 1;
    for (int i = 0; i < n; i++) {
        head[i] = -1;
        if (scanf("%d",&parcel[i]) != 1) return 1;
    }
    for (int i = 0; i < n-1; i++) {
        int u, v;
        if (scanf("%d%d",&u,&v) != 2) return 1;
        add(u,v,2*i);
        add(v,u,2*i+1);
    }
    for (int i = 0; i < n; i++)
        if (degree[i] == 1 && !parcel[i]) q[end++] = i;
    while (front < end) trim(end,1);
    front = end = 0;
    for (int i = 0; i < n; i++) if (degree[i] == 1) q[end++] = i;
    while (r-- && front < end) trim(end,0);
    int total = 0;
    for (int i = 0; i < n; i++) total += degree[i];
    printf("%d\n",total);
    return 0;
}`,
    python:String.raw`from collections import deque

n, r = map(int,input().split())
parcel = list(map(int,input().split()))
adj = [[] for _ in range(n)]
for _ in range(n-1):
    u, v = map(int,input().split())
    adj[u].append(v)
    adj[v].append(u)
degree = list(map(len,adj))

def trim(q, empty_only):
    for _ in range(len(q)):
        u = q.popleft()
        if not degree[u]:
            continue
        degree[u] = 0
        for v in adj[u]:
            if degree[v]:
                degree[v] -= 1
                if degree[v] == 1 and (not empty_only or not parcel[v]):
                    q.append(v)

q = deque(i for i in range(n) if degree[i] == 1 and not parcel[i])
while q:
    trim(q,True)
q = deque(i for i in range(n) if degree[i] == 1)
for _ in range(r):
    if not q:
        break
    trim(q,False)
print(sum(degree))`,
    java:String.raw`import java.util.*;

public class Main {
    static List<List<Integer>> adj = new ArrayList<>();
    static int[] degree, parcel;
    static void trim(Queue<Integer> q, boolean emptyOnly) {
        int count = q.size();
        while (count-- > 0) {
            int u = q.remove();
            if (degree[u] == 0) continue;
            degree[u] = 0;
            for (int v : adj.get(u)) {
                if (degree[v] == 0) continue;
                if (--degree[v] == 1 && (!emptyOnly || parcel[v] == 0)) q.add(v);
            }
        }
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), r = in.nextInt();
        degree = new int[n];
        parcel = new int[n];
        for (int i = 0; i < n; i++) {
            parcel[i] = in.nextInt();
            adj.add(new ArrayList<>());
        }
        for (int i = 1; i < n; i++) {
            int u = in.nextInt(), v = in.nextInt();
            adj.get(u).add(v);
            adj.get(v).add(u);
            degree[u]++;
            degree[v]++;
        }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++)
            if (degree[i] == 1 && parcel[i] == 0) q.add(i);
        while (!q.isEmpty()) trim(q,true);
        for (int i = 0; i < n; i++) if (degree[i] == 1) q.add(i);
        while (r-- > 0 && !q.isEmpty()) trim(q,false);
        System.out.println(Arrays.stream(degree).sum());
    }
}`,
  },
}]);
