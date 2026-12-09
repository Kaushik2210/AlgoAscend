import { defineTopics } from "./define.ts";

export const minPlusWalks = defineTopics([{
  id: "exact-length-walks-with-min-plus",
  stage: 6,
  title: "Minimum-cost exact-length walks with min-plus powers",
  objective: "Compute the cost of a walk with a billion edges by composing fixed-length blocks.",
  prerequisites: "Weighted directed graphs, matrix multiplication, and binary exponentiation.",
  analogy: "Price a trip with a fixed number of transfers by joining two blocks at every possible transfer station.",
  explanation: "Matrix A stores the cheapest one-edge move for each ordered pair. Combine a length-p matrix and a length-q matrix by minimizing A[i][t] + B[t][j] over intermediate vertices t. The product represents exactly p+q edges. Use binary exponentiation with a zero-edge identity to compute A raised to k under this product.",
  invariant: "Each finite matrix entry is the minimum cost of a real walk of the represented length. Splitting any length-(p+q) walk after its pth edge gives exactly one joining vertex, and concatenating two walks through that vertex is legal. Matrix squaring doubles the represented length and every selected power adds its length to the result.",
  pseudocode: "power = cheapest one-edge costs\nresult = zero on the diagonal, infinity elsewhere\nwhile k > 0:\n  if k is odd: result = min_plus(result, power)\n  k = floor(k / 2)\n  if k > 0: power = min_plus(power, power)\nreturn result[start][finish]",
  time: "O(m + n² + n³ log(k + 1))",
  space: "O(n²) for the matrices, excluding input buffering",
  trace: [
    ["Edges 1 → 2 cost 3, 2 → 3 cost 4, and 1 → 3 cost 1", "The one-move matrix stores a cost of 1 from 1 to 3."],
    ["Square the one-move matrix", "Every finite candidate joins two actual edges at an intermediate vertex."],
    ["Entry (1, 3) for two moves: 7", "Via vertex 2 costs 3 + 4. There is no free one-edge wait after using the shortcut."],
  ],
  misconception: "Putting zeros on the base diagonal invents free self-loops. The zero diagonal belongs to the zero-edge identity.",
  debug: "On a two-vertex graph with only 1 → 2, one edge works and two edges do not.",
  fill: "Why is an unreachable entry skipped before adding two costs?",
  edgeCases: ["For k = 0 only equal endpoints are reachable.", "Keep the cheapest parallel edge.", "A self-loop may be used repeatedly if it exists."],
  revision: "Describe the length represented by each matrix before multiplying.",
  further: "Replace the min-plus product with ordinary modular multiplication to count fixed-length walks.",
  quiz: {
    question: "For the trace above, what is the cheapest cost from 1 to 3 in exactly two moves?",
    answers: ["1", "7", "No route"],
    correct: 1,
    feedback: "Only the two-edge trip through vertex 2 uses the required number of moves.",
  },
  practice: {
    title: "Price a trip with an exact move count",
    description: "Find the cheapest directed walk from the given start to the given finish using exactly k edges. Vertices and edges may be revisited.",
    format: "Read n, m, k, start and finish. Then read m triples u, v, cost. Vertex IDs are one-based. Print the minimum cost or −1 if no walk exists.",
    constraints: "1 ≤ n ≤ 32, 0 ≤ m ≤ 2,000, 0 ≤ k ≤ 1,000,000,000, and 0 ≤ cost ≤ 1,000,000.",
    input: "3 3 2 1 3\n1 2 3\n2 3 4\n1 3 1\n",
    output: "7\n",
    hints: ["Use separate matrices for zero edges and one edge.", "Join matrices by adding finite costs through a shared intermediate vertex and keeping the minimum.", "Use binary exponentiation to avoid performing k individual relaxations."],
  },
  code: {
    c: `#include <stdio.h>

enum { LIMIT = 32 };
static const long long INF = 1LL << 60;
typedef struct { long long cost[LIMIT][LIMIT]; } Matrix;

static Matrix multiply(Matrix a, Matrix b, int n) {
    Matrix result = {0};
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            result.cost[i][j] = INF;
            for (int t = 0; t < n; t++) {
                if (a.cost[i][t] == INF || b.cost[t][j] == INF) continue;
                long long next = a.cost[i][t] + b.cost[t][j];
                if (next < result.cost[i][j]) result.cost[i][j] = next;
            }
        }
    return result;
}

int main(void) {
    int n, m, k, start, finish;
    if (scanf("%d%d%d%d%d", &n, &m, &k, &start, &finish) != 5) return 0;
    Matrix power = {0}, result = {0};
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            power.cost[i][j] = INF;
            result.cost[i][j] = i == j ? 0 : INF;
        }
    for (int edge = 0; edge < m; edge++) {
        int u, v, cost;
        scanf("%d%d%d", &u, &v, &cost);
        if (cost < power.cost[u - 1][v - 1]) power.cost[u - 1][v - 1] = cost;
    }
    while (k) {
        if (k & 1) result = multiply(result, power, n);
        k /= 2;
        if (k) power = multiply(power, power, n);
    }
    long long answer = result.cost[start - 1][finish - 1];
    printf("%lld\\n", answer == INF ? -1 : answer);
    return 0;
}`,
    python: `import sys

INF = 1 << 60

def multiply(a, b):
    return [[min((x + b[t][j] for t, x in enumerate(row)
                  if x != INF and b[t][j] != INF), default=INF)
             for j in range(n)] for row in a]

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, m, k, start, finish = (next(tokens) for _ in range(5))
power = [[INF] * n for _ in range(n)]
result = [[0 if i == j else INF for j in range(n)] for i in range(n)]
for _ in range(m):
    u, v, cost = next(tokens) - 1, next(tokens) - 1, next(tokens)
    power[u][v] = min(power[u][v], cost)
while k:
    if k & 1:
        result = multiply(result, power)
    k //= 2
    if k:
        power = multiply(power, power)
answer = result[start - 1][finish - 1]
print(-1 if answer == INF else answer)`,
    java: `import java.util.Scanner;

public class Main {
    static final long INF = 1L << 60;

    static long[][] multiply(long[][] a, long[][] b) {
        int n = a.length;
        long[][] result = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                result[i][j] = INF;
                for (int t = 0; t < n; t++) {
                    if (a[i][t] == INF || b[t][j] == INF) continue;
                    result[i][j] = Math.min(result[i][j], a[i][t] + b[t][j]);
                }
            }
        return result;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int start = in.nextInt() - 1, finish = in.nextInt() - 1;
        long[][] power = new long[n][n], result = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                power[i][j] = INF;
                result[i][j] = i == j ? 0 : INF;
            }
        for (int edge = 0; edge < m; edge++) {
            int u = in.nextInt() - 1, v = in.nextInt() - 1, cost = in.nextInt();
            power[u][v] = Math.min(power[u][v], cost);
        }
        while (k > 0) {
            if ((k & 1) != 0) result = multiply(result, power);
            k /= 2;
            if (k > 0) power = multiply(power, power);
        }
        long answer = result[start][finish];
        System.out.println(answer == INF ? -1 : answer);
    }
}`,
  },
}]);
