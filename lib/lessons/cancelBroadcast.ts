import { defineTopics } from "./define.ts";

export const cancelBroadcast = defineTopics([{
  id:"cancel-broadcast",stage:14,minutes:30,
  title:"Coding mock: Cancel one broadcast",
  objective:"Choose one announcement to cancel by counting senders and listeners in each connected component.",
  prerequisites:"Connected components, queues and tie-breaking.",
  analogy:"Several people start the same announcement in separate phone trees. As long as one person starts it, everyone in that tree hears it.",
  explanation:"Find every connected component with BFS and record its size. Count how many initial senders lie in each component. Canceling a sender silences its entire component only if it is the unique sender there. Compare the number of people spared and break ties by smaller sender ID.",
  invariant:"Messages cross every edge of an undirected component and cannot leave it. A component receives the message exactly when its active sender count is positive. Canceling one announcement changes only that component’s count. The sender remains connected and may still receive and forward the message.",
  pseudocode:"label each component and save its size\ncount initial senders per component\nfor each sender u:\n  saved = size[component[u]] if its count is one, else zero\n  prefer larger saved, then smaller u\nreturn the selected sender",
  time:"O(n + m + k) for n listeners, m links and k senders",
  space:"O(n + m) for the graph, queue and component summaries",
  trace:[
    ["Initial senders · 0, 2 and 3","The top chain contains three listeners. The lower pair contains two. Initially one below a vertex means it starts a broadcast. Pin 3 to follow the lower group."],
    ["Label groups · sizes three and two","A search from 0 reaches 1 and 2. A new search from 3 reaches 4. The numbers now show the size of each listener’s group."],
    ["Count senders · two versus one","The larger chain has two senders. Canceling either leaves the other active, so even the canceled sender hears the announcement. The smaller pair has just one sender."],
    ["Cancel 3 · spare two listeners","Only 3 can silence an entire group. The top three still hear the message. The bottom two do not. The answer is sender ID 3."],
  ],
  misconception:"Canceling an announcement leaves the sender and all its links intact. It cannot split the component.",
  debug:"Try an unsorted sender list. If every group has multiple senders, all savings are zero and the smallest sender ID must win.",
  fill:"Why can a group with two or more senders never contribute positive savings?",
  edgeCases:["An isolated sender saves one listener.","The last sender in a group can silence everyone there.","Equal savings favor the smaller ID."],
  revision:"Remove 2 from the initial sender list. Which group now saves more listeners?",
  further:"Allow several cancellations. Each group then has a cost equal to its sender count and a value equal to its size.",
  quiz:{question:"A group has 12 listeners including two senders. How many listeners are spared if you cancel one of them?",answers:["0","1","12"],correct:0,feedback:"The second sender still reaches everyone in the connected group."},
  practice:{
    title:"Cancel one broadcast",
    description:"Each sender initially starts the same announcement. Everyone receiving it forwards it to all their neighbors. Cancel exactly one starting announcement to minimize the number of people who hear it, including active senders. The canceled person can still receive and forward it.",
    format:"Read n m k, then k distinct sender IDs and m undirected links u v. Print the chosen sender ID. Break ties by smaller ID.",
    constraints:"1 ≤ n ≤ 500, 0 ≤ m ≤ 1000 and 1 ≤ k ≤ n. People are numbered 0 through n−1. There are no repeated links or loops.",
    input:"5 3 3\n0 2 3\n0 1\n1 2\n3 4\n",output:"3\n",
    hints:["Compute connected components once.","Score each sender by the number of people who would hear nothing if that person did not start a broadcast."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[500], to[2000], link[2000], size[500], count[500];
static void add(int u, int v, int e) {
    link[e] = head[u];
    head[u] = e;
    to[e] = v;
}
int main(void) {
    int n, m, k, src[500], group[500], q[500];
    if (scanf("%d%d%d",&n,&m,&k) != 3) return 1;
    for (int i = 0; i < n; i++) head[i] = group[i] = -1;
    for (int i = 0; i < k; i++) if (scanf("%d",&src[i]) != 1) return 1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d",&u,&v) != 2) return 1;
        add(u,v,2*i);
        add(v,u,2*i+1);
    }
    for (int s = 0; s < n; s++) if (group[s] < 0) {
        int len = 1;
        q[0] = group[s] = s;
        for (int i = 0; i < len; i++)
            for (int e = head[q[i]]; e >= 0; e = link[e]) {
                int v = to[e];
                if (group[v] >= 0) continue;
                group[v] = s;
                q[len++] = v;
            }
        size[s] = len;
    }
    for (int i = 0; i < k; i++) count[group[src[i]]]++;
    int best = -1, answer = n;
    for (int i = 0; i < k; i++) {
        int u = src[i], g = group[u];
        int saved = count[g] == 1 ? size[g] : 0;
        if (saved > best || (saved == best && u < answer)) {
            best = saved;
            answer = u;
        }
    }
    printf("%d\n",answer);
    return 0;
}`,
    python:String.raw`import sys
from collections import Counter

it = (int(x) for line in sys.stdin for x in line.split())
n, m, k = next(it), next(it), next(it)
sources = [next(it) for _ in range(k)]
adj = [[] for _ in range(n)]
for _ in range(m):
    u, v = next(it), next(it)
    adj[u].append(v)
    adj[v].append(u)
group = [-1]*n
size = [0]*n
for s in range(n):
    if group[s] >= 0:
        continue
    q = [s]
    group[s] = s
    for u in q:
        for v in adj[u]:
            if group[v] < 0:
                group[v] = s
                q.append(v)
    size[s] = len(q)
count = Counter(group[u] for u in sources)

def rank(u):
    g = group[u]
    saved = size[g] if count[g] == 1 else 0
    return (-saved,u)

print(min(sources,key=rank))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] src = new int[k], group = new int[n], size = new int[n], count = new int[n];
        for (int i = 0; i < k; i++) src[i] = in.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        while (m-- > 0) {
            int u = in.nextInt(), v = in.nextInt();
            adj.get(u).add(v);
            adj.get(v).add(u);
        }
        Arrays.fill(group,-1);
        for (int s = 0; s < n; s++) if (group[s] < 0) {
            Queue<Integer> q = new ArrayDeque<>();
            q.add(s);
            group[s] = s;
            while (!q.isEmpty()) {
                int u = q.remove();
                size[s]++;
                for (int v : adj.get(u)) if (group[v] < 0) {
                    group[v] = s;
                    q.add(v);
                }
            }
        }
        for (int u : src) count[group[u]]++;
        int best = -1, answer = n;
        for (int u : src) {
            int g = group[u], saved = count[g] == 1 ? size[g] : 0;
            if (saved > best || (saved == best && u < answer)) {
                best = saved;
                answer = u;
            }
        }
        System.out.println(answer);
    }
}`,
  },
}]);
