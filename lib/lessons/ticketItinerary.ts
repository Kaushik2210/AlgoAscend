import { defineTopics } from "./define.ts";

export const ticketItinerary = defineTopics([{
  id:"ticket-itinerary",stage:14,minutes:30,
  title:"Coding mock: Rebuild a ticket itinerary",
  objective:"Use every directed ticket exactly once while producing the numerically smallest possible route.",
  prerequisites:"Directed graphs, stacks, Euler trails and lexicographic order.",
  analogy:"Write the itinerary on cards from the end backward. A flight into a city with no way out tells you where the trip must finish.",
  explanation:"Use Hierholzer’s algorithm with destinations in ascending order. At the stack top consume the smallest unused outgoing ticket and push its destination. If there is no exit, pop the city into a reverse list. This lets a return trip slide in before a forced final leg. Count repeated tickets separately. A cursor per city skips exhausted destinations permanently.",
  invariant:"Each push spends exactly one ticket. A pop fixes a city in the remaining suffix after all its exits have been spent. A smaller exit that can return to the current city stays first when the route is reversed. If it cannot return, every complete trail must save that exit until all return trips here are finished. This selects the smallest feasible next city at each branch.",
  pseudocode:"stack = [0], reverseRoute = []\nwhile stack is not empty:\n  u = stack.top\n  advance cursor[u] past exhausted destinations\n  if an exit v remains:\n    spend one u → v ticket\n    push v\n  else: append stack.pop() to reverseRoute\nreturn reverse(reverseRoute)",
  time:"O(n² + m) to initialize counts, advance n cursors across n columns and spend m tickets",
  space:"O(n² + m) for ticket counts, the stack and the output",
  trace:[
    ["Three tickets · stack [0]","The tickets are 0 → 1, 0 → 2 and 2 → 0. Inspect city 0. Destination 1 comes first in numeric order."],
    ["Spend 0 → 1 · stack [0, 1]","City 1 has no outgoing ticket. Two unused tickets remain. Decide which end of the final route this dead end belongs to."],
    ["Pop 1 · reverse list [1]","City 1 must be last. Back at 0, take 0 → 2 and then 2 → 0. The stack is now [0, 2, 0]."],
    ["Pop 0, 2, 0 · reverse list [1, 0, 2, 0]","All tickets are spent. Reverse the list to get 0 → 2 → 0 → 1. The smaller destination appears last because no complete route could start with it."],
  ],
  misconception:"Printing each city when you push it can strand you at a dead end while tickets remain.",
  debug:"Check that the route contains m + 1 cities and that subtracting its consecutive pairs leaves every ticket count at zero.",
  fill:"When should the stack top be appended to the reverse route?",
  edgeCases:["With no tickets the route is just 0.","Two identical tickets both need to be spent.","City 2 precedes city 10 in numerical order."],
  revision:"Walk through a dead end and explain why the next ticket comes from a city still on the stack.",
  further:"Use sorted adjacency lists to reduce the memory needed for a large sparse route network.",
  quiz:{question:"Both 0 → 3 → 0 and 0 → 2 → 0 are available. In which order should they appear?",answers:["The loop through 3 first","The loop through 2 first","Either order is equally small"],correct:1,feedback:"Both loops return to 0, so either is feasible. The route beginning 0, 2 wins at the first differing position."},
  practice:{
    title:"Use every boarding pass",
    description:"Begin in city 0 and use each directed ticket exactly once. At least one such route exists. Among complete routes choose the one with the smaller numeric city ID at the first position where they differ. Repeated tickets and trips to the same city are allowed.",
    format:"Read n m then m pairs u v for tickets from u to v. Print the m + 1 city IDs separated by spaces.",
    constraints:"1 ≤ n ≤ 100, 0 ≤ m ≤ 1000 and 0 ≤ u,v < n.",
    input:"3 3\n0 1\n0 2\n2 0\n",output:"0 2 0 1\n",
    hints:["A city without an exit belongs at the end of the unfinished route.","Spend tickets in ascending order and record cities as they leave a stack. Reverse the result."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int count[100][100], cursor[100];
int main(void) {
    int n, m, stack[1001] = {0}, top = 0, rev[1001], size = 0;
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < m; ++i) {
        int u, v;
        if (scanf("%d%d", &u, &v) != 2) return 1;
        ++count[u][v];
    }
    while (top >= 0) {
        int u = stack[top];
        while (cursor[u] < n && !count[u][cursor[u]]) ++cursor[u];
        if (cursor[u] == n) rev[size++] = stack[top--];
        else {
            int v = cursor[u];
            --count[u][v];
            stack[++top] = v;
        }
    }
    for (int i = size - 1; i >= 0; --i) printf("%d%c", rev[i], i ? ' ' : '\n');
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
n, m = next(data), next(data)
count = [[0] * n for _ in range(n)]
for _ in range(m):
    u, v = next(data), next(data)
    count[u][v] += 1
cursor = [0] * n
stack, rev = [0], []
while stack:
    u = stack[-1]
    while cursor[u] < n and count[u][cursor[u]] == 0:
        cursor[u] += 1
    if cursor[u] == n:
        rev.append(stack.pop())
    else:
        v = cursor[u]
        count[u][v] -= 1
        stack.append(v)
print(*reversed(rev))`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[][] count = new int[n][n];
        for (int i = 0; i < m; ++i) {
            int u = in.nextInt(), v = in.nextInt();
            count[u][v]++;
        }
        int[] cursor = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();
        List<Integer> rev = new ArrayList<>();
        stack.push(0);
        while (!stack.isEmpty()) {
            int u = stack.peek();
            while (cursor[u] < n && count[u][cursor[u]] == 0) cursor[u]++;
            if (cursor[u] == n) rev.add(stack.pop());
            else {
                int v = cursor[u];
                count[u][v]--;
                stack.push(v);
            }
        }
        Collections.reverse(rev);
        StringJoiner result = new StringJoiner(" ");
        for (int city : rev) result.add(Integer.toString(city));
        System.out.println(result);
    }
}`,
  },
}]);
