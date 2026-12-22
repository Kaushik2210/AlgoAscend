import { defineTopics } from "./define.ts";

export const retrogradeGames = defineTopics([{
  id:"retrograde-games",stage:6,minutes:19,
  title:"Retrograde analysis of games with cycles",
  objective:"Classify every starting vertex as a forced win, forced loss or draw under perfect play.",
  prerequisites:"Directed graphs, outgoing degree and queue traversal.",
  analogy:"Work backward from dead ends on a game board. A square with a move into a dead end is good for the player about to move. A square where every move hands over a winning position is bad.",
  explanation:"Players alternate moving a token along one arrow. A player unable to move loses. Infinite play is a draw. Queue every terminal vertex as L. Process incoming edges backward. A predecessor with any L child becomes W. For each W child, subtract one from the predecessor’s remaining options. When all children are W, label the predecessor L. After the queue drains, mark every unresolved vertex D.",
  invariant:"A W label has a witness move into an already proved loss. An L label has only moves into proved wins, or no moves. Each unresolved vertex at termination has no L successor and at least one unresolved successor. Either player can avoid defeat by staying among unresolved vertices, so neither can force a win there.",
  pseudocode:"queue all vertices of outdegree zero as L\nwhile queue has work:\n  pop v\n  for each unresolved predecessor u:\n    if v is L: label u W and enqueue it\n    otherwise decrement remaining[u]\n    if remaining[u] reaches zero: label u L and enqueue it\nmark unresolved vertices D",
  time:"O(n + m) because each classified vertex enters the queue once",
  space:"O(n + m) for incoming edges, labels, counters and the queue",
  trace:[
    ["Terminal · 2 loses","Only 2 has no outgoing move. L describes the player starting a turn there. A question mark means the outcome is still unknown."],
    ["One witness · 1 wins","The arrow from 1 to 2 lets the current player leave the opponent stuck. Mark 1 as W. Follow the original arrows when choosing a move, even though the queue works backward."],
    ["One option left · 0 stays open","Moving from 0 to 1 would give the opponent a win. The other move reaches 3. Pin 3 and follow the arrows between 3 and 4. Neither has an exit."],
    ["Queue empty · DWLDD","From 0, going to 3 guarantees a draw. Neither side can force a win on the loop. The three unresolved positions 0, 3 and 4 all become D."],
  ],
  misconception:"A single losing move does not make a position a loss. Every legal move must hand the opponent a win.",
  debug:"Leave the original outdegrees on the counters while storing edges in reverse. Count each outgoing arrow once.",
  fill:"Why does an unresolved vertex still have a move to another unresolved vertex when the queue empties?",
  edgeCases:["An isolated start loses.","A self-loop with no other option draws.","A loop with an exit to a terminal can contain winning positions."],
  revision:"Add the arrow 3 → 2. Recompute 3, then 4 and 0.",
  further:"Keep one winning move for every W and a move to a draw for every D.",
  quiz:{question:"The only two moves lead to a W and a D. What outcome can the player to move guarantee?",answers:["W","L","D"],correct:2,feedback:"The player can preserve a draw, but has no move that forces a loss on the opponent."},
  practice:{
    title:"Win, lose or keep playing",
    description:"Two players alternate moving a token along one directed edge. A player with no move loses. Infinite play draws. Both prefer winning to drawing and drawing to losing. Find the outcome for the first player from every start.",
    format:"Read n m followed by m directed edges u v. Print one string of n characters in vertex order. Use W for a win, L for a loss and D for a draw.",
    constraints:"1 ≤ n ≤ 500, 0 ≤ m ≤ 1000. Vertices are numbered 0 through n−1. Self-loops and repeated edges are allowed.",
    input:"5 5\n0 1\n1 2\n0 3\n3 4\n4 3\n",output:"DWLDD\n",
    hints:["Work back from positions that have no moves.","A single loss proves a win. Keep a count of how many outgoing moves have yet to be proved bad."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int head[500], from[1000], link[1000], left[500], q[500];
static char state[501];
int main(void) {
    int n, m, count = 0;
    if (scanf("%d%d",&n,&m) != 2) return 1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int u, v;
        if (scanf("%d%d",&u,&v) != 2) return 1;
        from[i] = u;
        link[i] = head[v];
        head[v] = i;
        left[u]++;
    }
    for (int i = 0; i < n; i++) if (!left[i]) {
        state[i] = 'L';
        q[count++] = i;
    }
    for (int i = 0; i < count; i++) {
        int v = q[i];
        for (int e = head[v]; e >= 0; e = link[e]) {
            int u = from[e];
            if (state[u]) continue;
            if (state[v] == 'L') state[u] = 'W';
            else if (--left[u] == 0) state[u] = 'L';
            if (state[u]) q[count++] = u;
        }
    }
    for (int i = 0; i < n; i++) if (!state[i]) state[i] = 'D';
    puts(state);
    return 0;
}`,
    python:String.raw`from collections import deque

n, m = map(int, input().split())
pred = [[] for _ in range(n)]
left = [0]*n
for _ in range(m):
    u, v = map(int, input().split())
    pred[v].append(u)
    left[u] += 1
state = ['?' if x else 'L' for x in left]
queue = deque(i for i in range(n) if not left[i])
while queue:
    v = queue.popleft()
    for u in pred[v]:
        if state[u] != '?':
            continue
        if state[v] == 'L':
            state[u] = 'W'
        else:
            left[u] -= 1
            if left[u] == 0:
                state[u] = 'L'
        if state[u] != '?':
            queue.append(u)
print(''.join(state).replace('?', 'D'))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        List<List<Integer>> pred = new ArrayList<>();
        for (int i = 0; i < n; i++) pred.add(new ArrayList<>());
        int[] left = new int[n];
        while (m-- > 0) {
            int u = in.nextInt(), v = in.nextInt();
            pred.get(v).add(u);
            left[u]++;
        }
        char[] state = new char[n];
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (left[i] == 0) {
            state[i] = 'L';
            q.add(i);
        }
        while (!q.isEmpty()) {
            int v = q.remove();
            for (int u : pred.get(v)) {
                if (state[u] != 0) continue;
                if (state[v] == 'L') state[u] = 'W';
                else if (--left[u] == 0) state[u] = 'L';
                if (state[u] != 0) q.add(u);
            }
        }
        for (int i = 0; i < n; i++) if (state[i] == 0) state[i] = 'D';
        System.out.println(state);
    }
}`,
  },
}]);
