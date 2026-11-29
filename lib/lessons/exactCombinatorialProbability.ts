import { defineTopics } from "./define.ts";

export const exactCombinatorialProbability = defineTopics([
  {
    "id": "probability-without-replacement",
    "stage": 10,
    "title": "Exact probability without replacement",
    "objective": "Use combinations to count equally likely samples and compute an exact event probability.",
    "prerequisites": "Combinations, GCD, and probability as a ratio of counts.",
    "analogy": "Draw a handful of cards without putting them back. Count favorable hands by choosing the marked and unmarked cards separately.",
    "explanation": "If every subset of size d is equally likely, the sample space has C(n,d) subsets. To get exactly k marked items, choose k from the s marked items and d−k from the n−s others. The two decisions are independent as counts of choices, even though the sequential draws themselves are dependent. Divide the favorable count by the sample count and reduce.",
    "invariant": "Each favorable subset corresponds to exactly one pair of a marked subset and an unmarked subset. Their product therefore counts every favorable hand once.",
    "pseudocode": "favorable = C(s,k) × C(n−s,d−k)\nall = C(n,d)\ng = gcd(favorable, all)\nprint favorable/g, all/g as a fraction",
    "time": "O(n) arithmetic steps for the binomial counts at the stated bounds",
    "space": "O(1) working space",
    "trace": [
      [
        "Five cards, two marked, draw two",
        "There are C(5,2)=10 equally likely hands."
      ],
      [
        "Choose exactly one marked card",
        "C(2,1)=2 choices."
      ],
      [
        "Choose one unmarked card",
        "C(3,1)=3 choices, giving six favorable hands."
      ],
      [
        "6/10 reduces to 3/5",
        "Drawing without replacement changes how the two draws interact. Counting hands handles it directly."
      ]
    ],
    "misconception": "Multiplying the same marked fraction for both successive draws assumes replacement. The deck changes after a draw.",
    "debug": "Try an impossible marked count and a draw of every card.",
    "fill": "Which combination counts the unmarked items in a favorable hand?",
    "edgeCases": [
      "Choosing an impossible number gives zero.",
      "The empty draw has probability one for zero marked items.",
      "Use 0/1 for an impossible event."
    ],
    "revision": "Why can ordered draws be counted through unordered subsets in this exercise?",
    "further": "Compute the expected number of marked items by summing indicator expectations.",
    "quiz": {
      "question": "If two marked and three unmarked cards exist, how many hands of two contain exactly one marked card?",
      "answers": [
        "3",
        "5",
        "6"
      ],
      "correct": 2,
      "feedback": "Each of the two marked choices combines with each of the three unmarked choices."
    },
    "practice": {
      "title": "Find the probability of a marked hand",
      "description": "Find the exact probability of drawing exactly k marked items in a uniform d-item sample without replacement.",
      "format": "Read n s d k. Print the reduced fraction numerator/denominator.",
      "constraints": "0 ≤ s,d ≤ n ≤ 50 and 0 ≤ k ≤ d.",
      "input": "5 2 2 1\n",
      "output": "3/5\n",
      "hints": [
        "Multiply the choices from the two disjoint groups.",
        "If an invalid group size is requested, that combination contributes zero."
      ]
    },
    code: {
      c: `#include <stdio.h>
static long long choose(int n, int k) {
    if (k < 0 || k > n) return 0;
    if (k > n - k) k = n - k;
    long long value = 1;
    for (int i = 1; i <= k; i++) value = value * (n - k + i) / i;
    return value;
}
static long long gcd(long long a, long long b) {
    while (b) { long long rest = a % b; a = b; b = rest; }
    return a;
}
int main(void) {
    int n, s, d, k;
    if (scanf("%d%d%d%d", &n, &s, &d, &k) != 4) return 0;
    long long good = choose(s, k) * choose(n - s, d - k), total = choose(n, d);
    long long divisor = gcd(good, total);
    printf("%lld/%lld\\n", good / divisor, total / divisor);
    return 0;
}`,
      python: `from fractions import Fraction
from math import comb
n, s, d, k = map(int, input().split())
probability = Fraction(comb(s, k) * comb(n - s, d - k), comb(n, d))
print(f"{probability.numerator}/{probability.denominator}")`,
      java: `import java.util.Scanner;
class Main {
    static long choose(int n, int k) {
        if (k < 0 || k > n) return 0;
        k = Math.min(k, n - k);
        long value = 1;
        for (int i = 1; i <= k; i++) value = value * (n - k + i) / i;
        return value;
    }
    static long gcd(long a, long b) {
        while (b != 0) { long rest = a % b; a = b; b = rest; }
        return a;
    }
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt(), s = in.nextInt(), d = in.nextInt(), k = in.nextInt();
        long good = choose(s, k) * choose(n - s, d - k), total = choose(n, d);
        long divisor = gcd(good, total);
        System.out.println((good / divisor) + "/" + (total / divisor));
    }
}`,
    },
  }
]);
