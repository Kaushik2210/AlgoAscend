import { defineTopics } from "./define.ts";

export const matrixPowers = defineTopics([
  {
    "id": "matrix-exponentiation",
    "stage": 10,
    "title": "Matrix exponentiation for fixed-length walks",
    "objective": "Use binary exponentiation to count walks of a huge length.",
    "prerequisites": "Matrix multiplication, graph adjacency, and modular exponentiation.",
    "analogy": "Multiply travel tables to compose journeys. Squaring doubles the allowed trip length without simulating each step.",
    "explanation": "Let A[u][v] count edges from u to v. In A², the product terms count choices for the first and second trip edges through each intermediate vertex. By the same composition argument, Aᵏ counts k-edge walks. Binary exponentiation builds this power using O(log k) multiplications. Start with the identity, which counts zero-edge walks.",
    "invariant": "At each exponentiation step, result times the current matrix raised to the remaining exponent equals the original desired power. Each matrix product is reduced modulo M.",
    "pseudocode": "result=identity; base=adjacency\nwhile k>0:\n  if k is odd: result=result×base\n  base=base×base\n  halve k\nprint result[source][target]",
    "time": "O(n³ log(k+1) + n² + m) for n vertices and m edges",
    "space": "O(n²) for the matrix workspace",
    "trace": [
      [
        "Two vertices with edges 0→1 and 1→0",
        "A has ones off the diagonal and zeros on it."
      ],
      [
        "Square A",
        "Every two-edge walk returns to its starting vertex, so A² is the identity."
      ],
      [
        "A³=A²×A",
        "An odd number of steps reaches the other vertex."
      ],
      [
        "The entry (0,1) is one",
        "Binary exponentiation obtains powers by doubling the number of represented steps."
      ]
    ],
    "misconception": "The accumulator begins at the identity matrix. A matrix full of ones does not leave a product unchanged.",
    "debug": "Use k=0, both equal and unequal source/target, then test two parallel edges.",
    "fill": "Which matrix represents exactly zero edges?",
    "edgeCases": [
      "Zero steps work only from a vertex to itself.",
      "Walks may revisit vertices and edges.",
      "Parallel edges contribute multiplicity."
    ],
    "revision": "Why does multiplication sum over an intermediate vertex?",
    "further": "Use an augmented transition matrix to compute a linear recurrence and its prefix sums together.",
    "quiz": {
      "question": "With one edge in each direction between two vertices, how many two-step walks go from 0 to 0?",
      "answers": [
        "0",
        "1",
        "2"
      ],
      "correct": 1,
      "feedback": "The only route is 0→1→0."
    },
    "practice": {
      "title": "Count journeys with exactly k links",
      "description": "Count directed walks of exactly k edges from source to destination, modulo 1,000,000,007.",
      "format": "Read n m k source target, then m directed edges u v. Print the walk count. Vertices are zero-based.",
      "constraints": "1 ≤ n ≤ 14, 0 ≤ m ≤ 200, and 0 ≤ k ≤ 10¹². Parallel edges and self-loops are allowed.",
      "input": "2 2 3 0 1\n0 1\n1 0\n",
      "output": "1\n",
      "hints": [
        "A matrix entry initially counts parallel edges.",
        "Keep the exponent in 64 bits in C and Java."
      ]
    },
    code: {
      c: `#include <stdio.h>
#define MOD 1000000007LL
typedef struct { long long a[14][14]; } Matrix;
static int n;
static Matrix multiply(Matrix first, Matrix second) {
    Matrix result = {0};
    for (int i = 0; i < n; i++) for (int k = 0; k < n; k++) {
        for (int j = 0; j < n; j++) {
            result.a[i][j] = (result.a[i][j] + first.a[i][k] * second.a[k][j]) % MOD;
        }
    }
    return result;
}
int main(void) {
    int m, source, target;
    long long exponent;
    Matrix base = {0}, result = {0};
    if (scanf("%d%d%lld%d%d", &n, &m, &exponent, &source, &target) != 5) return 0;
    for (int i = 0; i < n; i++) result.a[i][i] = 1;
    while (m--) {
        int u, v; scanf("%d%d", &u, &v); base.a[u][v]++;
    }
    while (exponent) {
        if (exponent & 1) result = multiply(result, base);
        base = multiply(base, base);
        exponent >>= 1;
    }
    printf("%lld\\n", result.a[source][target]);
    return 0;
}`,
      python: `n, m, exponent, source, target = map(int, input().split())
base = [[0] * n for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    base[u][v] += 1
result = [[int(i == j) for j in range(n)] for i in range(n)]

def multiply(a, b):
    columns = list(zip(*b))
    return [[sum(x * y for x, y in zip(row, column)) % 1_000_000_007
             for column in columns] for row in a]

while exponent:
    if exponent & 1:
        result = multiply(result, base)
    base = multiply(base, base)
    exponent >>= 1
print(result[source][target])`,
      java: `import java.util.Scanner;
class Main {
    static final long MOD = 1_000_000_007L;
    static long[][] multiply(long[][] a, long[][] b) {
        int n = a.length;
        long[][] result = new long[n][n];
        for (int i = 0; i < n; i++) for (int k = 0; k < n; k++) {
            for (int j = 0; j < n; j++) result[i][j] = (result[i][j] + a[i][k] * b[k][j]) % MOD;
        }
        return result;
    }
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        long exponent = in.nextLong();
        int source = in.nextInt(), target = in.nextInt();
        long[][] base = new long[n][n], result = new long[n][n];
        for (int i = 0; i < n; i++) result[i][i] = 1;
        for (int e = 0; e < m; e++) base[in.nextInt()][in.nextInt()]++;
        while (exponent > 0) {
            if ((exponent & 1) != 0) result = multiply(result, base);
            base = multiply(base, base);
            exponent >>= 1;
        }
        System.out.println(result[source][target]);
    }
}`,
    },
  }
]);
