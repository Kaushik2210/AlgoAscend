import { defineTopics } from "./define.ts";

export const interviewMedianPartition = defineTopics([{
  id: "median-of-two-sorted-streams",
  stage: 14,
  minutes: 30,
  title: "Coding mock: median of two sorted lists without merging",
  objective: "Binary search a partition in the shorter list and recover the middle values from four boundaries.",
  prerequisites: "Binary search, sorted arrays, and the definition of a median.",
  analogy: "Find where to split two sorted stacks so the smaller half of all the cards sits on the left and both stacks can stay intact.",
  explanation: "Cut list A at i and list B at j so i+j equals ceil((m+n)/2). Search i in the shorter list. A valid pair of cuts has A-left ≤ B-right and B-left ≤ A-right. If the first inequality fails, move i left. If the second fails, move i right. Missing left boundaries act as negative infinity and missing right boundaries as positive infinity.",
  invariant: "The cuts always place the required number of values on the left. The two cross inequalities guarantee that every left value is at most every right value. Moving i right makes A-left and A-right nondecreasing and B-left and B-right nonincreasing, so a failed inequality safely excludes one side.",
  pseudocode: "make A the shorter array\nleft_size = floor((len(A) + len(B) + 1) / 2)\nbinary search i over [0, len(A)], with j = left_size − i\n  if A_left > B_right: move left\n  else if B_left > A_right: move right\n  else: return twice the median from the middle boundaries",
  time: "O(log(min(m, n) + 1) + 1) for the search after reading the lists",
  space: "O(1) extra search space beyond the input arrays",
  trace: [
    ["A = [1, 8], B = [2, 3, 4, 9], left side needs 3 values", "Each candidate cut in A determines the cut in B."],
    ["Cut i = 1, j = 2", "Left values are [1] and [2, 3]. Their maximum is 3. The smallest remaining value is 4."],
    ["The boundaries satisfy both cross checks", "There are six values, so the median is halfway between 3 and 4. Twice the median is 7."],
  ],
  misconception: "The left partition must hold half the total across both lists. Splitting each list in its own middle need not give the right values.",
  debug: "Use an empty shorter list and a list with two values to exercise both missing boundaries.",
  fill: "Why does searching the shorter list keep every corresponding cut j in range?",
  edgeCases: ["One list can be empty.", "Repeated values across a cut satisfy equality.", "Use signed 64-bit arithmetic when doubling or summing midpoint values."],
  revision: "Derive the partition size and the reason each comparison moves the cut in its direction.",
  further: "To find the kth value instead, target k values on the left and restrict the cut to feasible lengths.",
  quiz: {
    question: "In the trace, what is twice the median?",
    answers: ["6", "7", "8"],
    correct: 1,
    feedback: "The two middle values are 3 and 4. Their sum is twice their average.",
  },
  practice: {
    title: "Find the middle of two sorted readings",
    description: "Given two lists sorted in nondecreasing order, print twice the median of their combined values. This gives an exact integer even when the median is a half-integer. Find the partition in logarithmic time after reading the input.",
    format: "Read lengths m and n, then m integers for the first list and n for the second. Empty lists provide no values. Print one integer.",
    constraints: "0 ≤ m, n ≤ 50,000, m+n ≥ 1, and each input value is in [−2,000,000,000, 2,000,000,000].",
    input: "2 4\n1 8\n2 3 4 9\n",
    output: "7\n",
    hints: ["The two cuts must leave exactly ceil((m+n)/2) elements on the left.", "Only four boundary values are needed to check the cuts.", "For an even total, sum the largest left value and smallest right value."],
  },
  code: {
    c: `#include <stdio.h>

static int first[50000], second[50000];

static long long doubled_median(const int *a, int m, const int *b, int n) {
    if (m > n) return doubled_median(b, n, a, m);
    const long long inf = 1LL << 60;
    int low = 0, high = m;
    while (low <= high) {
        int i = low + (high - low) / 2, j = (m + n + 1) / 2 - i;
        long long al = i > 0 ? a[i - 1] : -inf, ar = i < m ? a[i] : inf;
        long long bl = j > 0 ? b[j - 1] : -inf, br = j < n ? b[j] : inf;
        if (al > br) high = i - 1;
        else if (bl > ar) low = i + 1;
        else {
            long long left = al > bl ? al : bl, right = ar < br ? ar : br;
            return (m + n) % 2 ? 2 * left : left + right;
        }
    }
    return 0;
}

int main(void) {
    int m, n;
    if (scanf("%d%d", &m, &n) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &first[i]);
    for (int j = 0; j < n; j++) scanf("%d", &second[j]);
    printf("%lld\\n", doubled_median(first, m, second, n));
    return 0;
}`,
    python: `import sys

def doubled_median(a, b):
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    inf = 1 << 60
    low, high = 0, m
    while low <= high:
        i = (low + high) // 2
        j = (m + n + 1) // 2 - i
        al, ar = (a[i - 1] if i else -inf), (a[i] if i < m else inf)
        bl, br = (b[j - 1] if j else -inf), (b[j] if j < n else inf)
        if al > br:
            high = i - 1
        elif bl > ar:
            low = i + 1
        else:
            left = max(al, bl)
            return 2 * left if (m + n) % 2 else left + min(ar, br)
    raise ValueError("Expected sorted lists")

tokens = iter(map(int, sys.stdin.buffer.read().split()))
m, n = next(tokens), next(tokens)
print(doubled_median([next(tokens) for _ in range(m)], [next(tokens) for _ in range(n)]))`,
    java: `import java.io.BufferedInputStream;
import java.util.Scanner;

public class Main {
    static long doubledMedian(int[] a, int[] b) {
        if (a.length > b.length) return doubledMedian(b, a);
        int m = a.length, n = b.length, low = 0, high = m;
        long inf = 1L << 60;
        while (low <= high) {
            int i = low + (high - low) / 2, j = (m + n + 1) / 2 - i;
            long al = i > 0 ? a[i - 1] : -inf, ar = i < m ? a[i] : inf;
            long bl = j > 0 ? b[j - 1] : -inf, br = j < n ? b[j] : inf;
            if (al > br) high = i - 1;
            else if (bl > ar) low = i + 1;
            else {
                long left = Math.max(al, bl);
                return (m + n) % 2 == 1 ? 2 * left : left + Math.min(ar, br);
            }
        }
        throw new IllegalArgumentException("Expected sorted lists");
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(new BufferedInputStream(System.in));
        int[] a = new int[in.nextInt()], b = new int[in.nextInt()];
        for (int i = 0; i < a.length; i++) a[i] = in.nextInt();
        for (int j = 0; j < b.length; j++) b[j] = in.nextInt();
        System.out.println(doubledMedian(a, b));
    }
}`,
  },
}]);
