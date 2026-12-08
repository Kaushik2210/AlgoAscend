import { defineTopics } from "./define.ts";

export const twoSat = defineTopics([{
  id: "two-sat-implication-graphs",
  stage: 6,
  title: "2-SAT with implication graphs",
  objective: "Decide whether two-choice clauses can all hold using strongly connected components.",
  prerequisites: "Boolean disjunction, directed reachability, and Kosaraju's algorithm.",
  analogy: "A feature rule says that at least one of two switches must have a particular setting. Choosing against one setting forces the other.",
  explanation: "For each clause (a OR b), draw the directed edges not-a → b and not-b → a. If a variable and its negation can reach each other, either choice forces its opposite. Conversely, when no such pair shares a component, order the components topologically and make each variable's later literal true. Each implication has a contrapositive edge, so an edge from a true literal to a false one would contradict that order.",
  invariant: "Every edge represents an implication required by the clauses. Mutual reachability means the literals in a component must share a truth value.",
  pseudocode: "for each clause (a, b): add not(a) → b and not(b) → a\ncomponent = strongly_connected_components(graph)\nif any variable shares a component with its negation: print IMPOSSIBLE\nelse: print POSSIBLE",
  time: "O(n + m) for n variables and m clauses",
  space: "O(n + m) for the graphs, traversal stack, and component labels",
  trace: [
    ["Clause (A OR B)", "If A is false, B must be true. If B is false, A must be true."],
    ["Add (not A OR B)", "Both settings of A now force B through different implications."],
    ["Add (not B OR not B)", "This forces not B. The graph now has paths both from B to not B and from not B back to B. The clauses conflict."],
  ],
  misconception: "A one-way path from a literal to its negation can simply force the literal false. The contradiction needs a return path.",
  debug: "Check that the two edges for a clause start at negated literals and point to the other literal.",
  fill: "Which two edges encode (not A OR B)?",
  edgeCases: ["A repeated literal is a unit clause.", "A tautology such as (A OR not A) adds only self-loops.", "Variables that never occur still have two distinct vertices."],
  revision: "Explain both why sharing a component is impossible and why separate components permit an assignment.",
  further: "Return a concrete assignment by comparing component order for each literal pair.",
  quiz: {
    question: "A reaches not A, but not A cannot reach A. What does that alone imply?",
    answers: ["The whole formula is impossible", "A must be false in any valid assignment", "A must be true"],
    correct: 1,
    feedback: "Choosing A true would force not A. Choosing A false does not violate this path by itself.",
  },
  practice: {
    title: "Check compatibility rules for feature switches",
    description: "Each rule requires at least one of two signed feature literals to be true. Decide whether all the rules can hold together.",
    format: "Read n and m, then m pairs a b. A positive literal i means switch i is on. A negative literal −i means switch i is off. Print POSSIBLE or IMPOSSIBLE.",
    constraints: "1 ≤ n ≤ 200, 0 ≤ m ≤ 1000, and 1 ≤ |a|,|b| ≤ n.",
    input: "2 3\n1 2\n-1 2\n-2 -2\n",
    output: "IMPOSSIBLE\n",
    hints: ["Number the two literals for each variable consecutively so XOR with one flips the sign.", "Find the strongly connected components of the full implication graph."],
  },
  code: {
    c: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int head[400], to[2000], next[2000], count;
} Graph;

static Graph graph, reverse;
static int visited[400], order[400], size, component[400];

static int node(int literal) {
    return 2 * (abs(literal) - 1) + (literal < 0);
}

static void add(Graph *g, int u, int v) {
    int edge = g->count++;
    g->to[edge] = v;
    g->next[edge] = g->head[u];
    g->head[u] = edge;
}

static void finish(int u) {
    visited[u] = 1;
    for (int e = graph.head[u]; e != -1; e = graph.next[e]) {
        if (!visited[graph.to[e]]) finish(graph.to[e]);
    }
    order[size++] = u;
}

static void assign(int u, int label) {
    component[u] = label;
    for (int e = reverse.head[u]; e != -1; e = reverse.next[e]) {
        if (!component[reverse.to[e]]) assign(reverse.to[e], label);
    }
}

int main(void) {
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (int u = 0; u < 2 * n; u++) graph.head[u] = reverse.head[u] = -1;
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d%d", &a, &b);
        a = node(a);
        b = node(b);
        add(&graph, a ^ 1, b);
        add(&reverse, b, a ^ 1);
        add(&graph, b ^ 1, a);
        add(&reverse, a, b ^ 1);
    }
    for (int u = 0; u < 2 * n; u++) if (!visited[u]) finish(u);
    int label = 0;
    while (size) {
        int u = order[--size];
        if (!component[u]) assign(u, ++label);
    }
    for (int u = 0; u < 2 * n; u += 2) {
        if (component[u] == component[u + 1]) {
            puts("IMPOSSIBLE");
            return 0;
        }
    }
    puts("POSSIBLE");
    return 0;
}`,
    python: `import sys

def node(literal):
    return 2 * (abs(literal) - 1) + (literal < 0)

def finish(u):
    visited[u] = True
    for v in graph[u]:
        if not visited[v]:
            finish(v)
    order.append(u)

def assign(u, label):
    component[u] = label
    for v in reverse[u]:
        if component[v] == 0:
            assign(v, label)

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, m = next(tokens), next(tokens)
graph = [[] for _ in range(2 * n)]
reverse = [[] for _ in range(2 * n)]
for _ in range(m):
    a, b = node(next(tokens)), node(next(tokens))
    for u, v in ((a ^ 1, b), (b ^ 1, a)):
        graph[u].append(v)
        reverse[v].append(u)
visited = [False] * (2 * n)
component = [0] * (2 * n)
order = []
for u in range(2 * n):
    if not visited[u]:
        finish(u)
label = 0
for u in reversed(order):
    if component[u] == 0:
        label += 1
        assign(u, label)
possible = all(component[u] != component[u + 1] for u in range(0, 2 * n, 2))
print("POSSIBLE" if possible else "IMPOSSIBLE")`,
    java: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    static final List<List<Integer>> graph = new ArrayList<>();
    static final List<List<Integer>> reverse = new ArrayList<>();
    static final List<Integer> order = new ArrayList<>();
    static boolean[] visited;
    static int[] component;

    static int node(int literal) {
        return 2 * (Math.abs(literal) - 1) + (literal < 0 ? 1 : 0);
    }
    static void add(int u, int v) {
        graph.get(u).add(v);
        reverse.get(v).add(u);
    }
    static void finish(int u) {
        visited[u] = true;
        for (int v : graph.get(u)) if (!visited[v]) finish(v);
        order.add(u);
    }
    static void assign(int u, int label) {
        component[u] = label;
        for (int v : reverse.get(u)) if (component[v] == 0) assign(v, label);
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        visited = new boolean[2 * n];
        component = new int[2 * n];
        for (int u = 0; u < 2 * n; u++) {
            graph.add(new ArrayList<>());
            reverse.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            int a = node(in.nextInt()), b = node(in.nextInt());
            add(a ^ 1, b);
            add(b ^ 1, a);
        }
        for (int u = 0; u < 2 * n; u++) if (!visited[u]) finish(u);
        int label = 0;
        for (int i = order.size() - 1; i >= 0; i--) {
            int u = order.get(i);
            if (component[u] == 0) assign(u, ++label);
        }
        for (int u = 0; u < 2 * n; u += 2) {
            if (component[u] == component[u + 1]) {
                System.out.println("IMPOSSIBLE");
                return;
            }
        }
        System.out.println("POSSIBLE");
    }
}`,
  },
}]);
