import { defineTopics } from "./define.ts";

export const bitsetSubsetSum = defineTopics([{
  id: "bit-parallel-subset-sum",
  stage: 9,
  title: "Bit-parallel subset sum",
  objective: "Pack a Boolean DP row into machine words and advance reachable sums with shift and OR.",
  prerequisites: "0/1 knapsack, binary shifts, and bitwise OR.",
  analogy: "A board has one light per weight. Slide a copy of all lit positions by the new weight, then turn on those lights alongside the originals.",
  explanation: "Bit s means some subset of processed items sums to s. For each item w, a left shift by w gives sums that use the item, and OR keeps sums that skip it. Sums above the target never matter because weights are nonnegative. In C, use an array of 64-bit words and update destinations from high to low so source words still contain the old row.",
  invariant: "After each item, bit s is set exactly when a subset of the processed items sums to s. The skip branch preserves the bit, and the take branch comes from an old bit at s−w. Descending word order prevents reading newly added bits from earlier destinations.",
  pseudocode: "bits = 1\nfor each weight w ≤ target:\n  bits = (bits OR (bits << w)) limited to bits 0 through target\nreturn whether bit target is set",
  time: "O(n × ceil((target + 1) / W)) word operations for word width W",
  space: "O(ceil((target + 1) / W)) words, excluding input buffering",
  trace: [
    ["Start: reachable {0}", "The empty subset reaches zero."],
    ["Weight 3: reachable {0, 3}", "Shift the previous row by three and merge."],
    ["Weight 5: reachable {0, 3, 5, 8}", "The shift extends both the empty subset and the first item."],
    ["Weight 6, target 11: reachable {0, 3, 5, 6, 8, 9, 11}", "The target becomes reachable via 5 + 6. Entries above 11 can be ignored."],
  ],
  misconception: "Processing destination words upward can reuse an item. For example, a single weight 64 must leave 128 unset.",
  debug: "Test shifts by 63, 64 and 65 to cover carries between words and the special case of a zero bit offset.",
  fill: "Why is it safe to ignore bits above the target only when later weights are nonnegative?",
  edgeCases: ["The empty subset always reaches zero.", "Zeros leave the Boolean state unchanged.", "Two equal weights are two separate items."],
  revision: "Separately compute the word offset and the offset within a word.",
  further: "Store predecessor information when a sum first appears to reconstruct one subset.",
  quiz: {
    question: "After processing weights 3 and 5, which positive sum uses both items?",
    answers: ["6", "8", "10"],
    correct: 1,
    feedback: "Shifting the previous bit at 3 by 5 sets bit 8.",
  },
  practice: {
    title: "Fill the exact weight quota",
    description: "Decide if some subset of the given nonnegative weights sums to the target. Every input position may be used at most once. Choosing no items is allowed.",
    format: "Read item count n and target, then n weights. Print YES or NO.",
    constraints: "0 ≤ n ≤ 2,000, 0 ≤ target ≤ 100,000, and 0 ≤ weight ≤ 100,000.",
    input: "3 11\n3 5 6\n",
    output: "YES\n",
    hints: ["Initially only bit zero is set.", "OR the original state with a shifted copy for each item.", "When packing bits by hand, move backward and handle word-aligned shifts separately."],
  },
  code: {
    c: `#include <stdint.h>
#include <stdio.h>

enum { LIMIT = 100000, WIDTH = 64 };
static uint64_t bits[LIMIT / WIDTH + 1];

int main(void) {
    int n, target;
    if (scanf("%d%d", &n, &target) != 2) return 0;
    bits[0] = 1;
    int last = target / WIDTH;
    for (int i = 0; i < n; i++) {
        int w;
        scanf("%d", &w);
        if (w > target) continue;
        int words = w / WIDTH, shift = w % WIDTH;
        for (int j = last; j >= words; j--) {
            int source = j - words;
            uint64_t moved = bits[source] << shift;
            if (shift && source > 0) moved |= bits[source - 1] >> (WIDTH - shift);
            bits[j] |= moved;
        }
    }
    puts((bits[last] >> (target % WIDTH)) & 1 ? "YES" : "NO");
    return 0;
}`,
    python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n, target = next(tokens), next(tokens)
bits = 1
mask = (1 << (target + 1)) - 1
for _ in range(n):
    weight = next(tokens)
    if weight <= target:
        bits = (bits | bits << weight) & mask
print("YES" if (bits >> target) & 1 else "NO")`,
    java: `import java.math.BigInteger;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), target = in.nextInt();
        BigInteger bits = BigInteger.ONE;
        BigInteger mask = BigInteger.ONE.shiftLeft(target + 1).subtract(BigInteger.ONE);
        for (int i = 0; i < n; i++) {
            int weight = in.nextInt();
            if (weight <= target) bits = bits.or(bits.shiftLeft(weight)).and(mask);
        }
        System.out.println(bits.testBit(target) ? "YES" : "NO");
    }
}`,
  },
}]);
