import { defineTopics } from "./define.ts";

export const interviewArrayDrills = defineTopics([
  {
    id: "exclusive-products-without-division",
    stage: 14,
    title: "Interview drill: products with one factor excluded",
    objective: "Compute each product with one element omitted by combining prefix and suffix products.",
    prerequisites: "Arrays, prefix accumulation, and multiplicative identities.",
    analogy: "For each switch, multiply the gains of all switches to its left by the gains of all switches to its right.",
    explanation: "On a left-to-right pass, store the product of values strictly before each index. Walk backward with one running suffix product and multiply it into the stored result. Update the running product only after using it at the current index. Zeros and negative values follow the same rule.",
    invariant: "Before updating result[i] on the reverse pass, result[i] holds the product before i and the running suffix holds the product after i.",
    pseudocode: "prefix = 1\nfor i from left to right: result[i] = prefix; prefix *= input[i]\nsuffix = 1\nfor i from right to left: result[i] *= suffix; suffix *= input[i]",
    time: "O(n) for two passes",
    space: "O(1) additional space beyond the input and the required output array",
    trace: [
      ["Values [2, 0, -3]", "An empty product equals one."],
      ["Left pass writes [1, 2, 0]", "Each value records a product strictly before its index."],
      ["Right pass finishes [0, -6, 0]", "Only the index holding zero can exclude that zero from its product."],
    ],
    misconception: "Dividing the total product by the current value fails when the value is zero.",
    debug: "Try two zeros. Omitting either one still leaves another zero in the product.",
    fill: "When should the running prefix be multiplied by the current value?",
    edgeCases: ["A one-element input has an empty product of one.", "Two zeros make every output zero.", "Negative factors affect the sign."],
    revision: "State the invariant for each pass before explaining the complexity.",
    further: "Apply the same two passes with another associative operation and its identity.",
    quiz: {
      question: "What should the output for [0, -2, 4] be?",
      answers: ["0, 0, 0", "-8, 0, 0", "1, -8, 0"],
      correct: 1,
      feedback: "Removing the first element leaves -2 × 4. Both other products contain zero.",
    },
    practice: {
      title: "Compute sensor gain with each sensor omitted",
      description: "For each channel, output the product of all other calibration factors without using division.",
      format: "Read n and then n integers. Print the n products in input order on one line.",
      constraints: "1 ≤ n ≤ 24 and −5 ≤ each factor ≤ 5. All products fit in signed 64-bit integers.",
      input: "3\n2 0 -3\n",
      output: "0 -6 0\n",
      hints: ["Combine the products strictly before and after the excluded index.", "The output array can initially store the prefix products."],
    },
    code: {
      c: `#include <stdio.h>

int main(void) {
    int n, values[24];
    long long result[24], product = 1;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &values[i]);
        result[i] = product;
        product *= values[i];
    }
    product = 1;
    for (int i = n - 1; i >= 0; i--) {
        result[i] *= product;
        product *= values[i];
    }
    for (int i = 0; i < n; i++) printf("%s%lld", i ? " " : "", result[i]);
    puts("");
    return 0;
}`,
      python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
values = [next(tokens) for _ in range(n)]
result = [0] * n
product = 1
for i, value in enumerate(values):
    result[i] = product
    product *= value
product = 1
for i in range(n - 1, -1, -1):
    result[i] *= product
    product *= values[i]
print(*result)`,
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] values = new int[n];
        long[] result = new long[n];
        long product = 1;
        for (int i = 0; i < n; i++) {
            values[i] = in.nextInt();
            result[i] = product;
            product *= values[i];
        }
        product = 1;
        for (int i = n - 1; i >= 0; i--) {
            result[i] *= product;
            product *= values[i];
        }
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) line.append(' ');
            line.append(result[i]);
        }
        System.out.println(line);
    }
}`,
    },
  },
  {
    id: "two-pointers-water-retention",
    stage: 14,
    title: "Interview drill: trapped water with two pointers",
    objective: "Finalize each column as soon as both boundaries establish its water level.",
    prerequisites: "Array scanning, two pointers, and prefix or suffix maxima.",
    analogy: "The lower of two banks fixes the water level because excess water spills over that bank.",
    explanation: "Water over a column equals the smaller of its left and right inclusive maxima minus its height. Track the tallest walls seen in the already processed portions and advance the side with the smaller known wall. If the column is below that wall, the opposite side already provides a tall enough boundary. If the column establishes a new wall, the column itself holds zero.",
    invariant: "The total is final for every processed column. The smaller known boundary is sufficient to decide which pointer to move.",
    pseudocode: "leftMax = rightMax = 0\nwhile left <= right:\n  if leftMax <= rightMax: update leftMax, add its difference from height[left], advance left\n  else: update rightMax, add its difference from height[right], retreat right",
    time: "O(n) because one pointer moves per step",
    space: "O(1) additional space beyond the input array",
    trace: [
      ["Heights [3, 0, 2, 0, 4]", "The outer walls establish maxima of 3 and 4."],
      ["Process the three interior columns from the left", "The smaller boundary is 3. The water depths are 3, 1, and 3."],
      ["Total retained water is 7", "The outer walls contribute zero."],
    ],
    misconception: "A tall wall on only one side cannot retain water.",
    debug: "A nondecreasing profile has no basin and must return zero.",
    fill: "Which pointer moves when the known left maximum is smaller?",
    edgeCases: ["An empty or one-column profile holds zero.", "Equal-height walls can form a basin.", "The sum can exceed 32 bits."],
    revision: "Explain why a new record wall contributes zero during its own step.",
    further: "Compare this scan with a solution that stores the full prefix and suffix maximum arrays.",
    quiz: {
      question: "A column has height 2 and side maxima 5 and 3. How much water can it hold?",
      answers: ["1", "3", "5"],
      correct: 0,
      feedback: "Subtract the column height from the smaller side maximum. The depth is 3 − 2.",
    },
    practice: {
      title: "Measure retained water along a canal",
      description: "Add the units of water retained above unit-width columns after spilling beyond the two ends.",
      format: "Read n and then n column heights. Print the total retained units.",
      constraints: "0 ≤ n ≤ 5000, with 0 ≤ height ≤ 10⁹.",
      input: "5\n3 0 2 0 4\n",
      output: "7\n",
      hints: ["First derive the water over one column from the two side maxima.", "Advance the pointer on the side with the smaller known maximum."],
    },
    code: {
      c: `#include <stdio.h>

int main(void) {
    int n, height[5000];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    int left = 0, right = n - 1, left_max = 0, right_max = 0;
    long long water = 0;
    while (left <= right) {
        if (left_max <= right_max) {
            int current = height[left++];
            if (current > left_max) left_max = current;
            water += left_max - current;
        } else {
            int current = height[right--];
            if (current > right_max) right_max = current;
            water += right_max - current;
        }
    }
    printf("%lld\\n", water);
    return 0;
}`,
      python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
height = [next(tokens) for _ in range(n)]
left, right = 0, n - 1
left_max = right_max = water = 0
while left <= right:
    if left_max <= right_max:
        left_max = max(left_max, height[left])
        water += left_max - height[left]
        left += 1
    else:
        right_max = max(right_max, height[right])
        water += right_max - height[right]
        right -= 1
print(water)`,
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        int left = 0, right = n - 1, leftMax = 0, rightMax = 0;
        long water = 0;
        while (left <= right) {
            if (leftMax <= rightMax) {
                int current = height[left++];
                leftMax = Math.max(leftMax, current);
                water += leftMax - current;
            } else {
                int current = height[right--];
                rightMax = Math.max(rightMax, current);
                water += rightMax - current;
            }
        }
        System.out.println(water);
    }
}`,
    },
  },
  {
    id: "next-lexicographic-permutation",
    stage: 14,
    title: "Interview drill: next lexicographic permutation",
    objective: "Make the smallest possible increase in sequence order with one suffix rewrite.",
    prerequisites: "Array reversal, duplicate values, and lexicographic comparison.",
    analogy: "Advance a display of movable tiles to the next arrangement in dictionary order.",
    explanation: "Scan backward to find the rightmost value strictly smaller than its immediate successor. The suffix after that pivot is nonincreasing, already its largest arrangement. Swap the pivot with the rightmost suffix value strictly larger than it. That increases the prefix as little as possible and leaves the suffix nonincreasing. Reverse the suffix to minimize it. If no pivot exists, reverse the whole list to wrap to the first arrangement.",
    invariant: "The unchanged prefix is as long as possible, the pivot rises by the smallest feasible value, and the remaining suffix is minimized.",
    pseudocode: "find the rightmost i with a[i] < a[i + 1]\nif i exists, swap with the rightmost j where a[j] > a[i]\nreverse the suffix after i, or the whole array if no pivot exists",
    time: "O(n) for scanning and reversal",
    space: "O(1) additional space using in-place swaps",
    trace: [
      ["Input [1, 4, 3, 3, 2]", "The suffix [4, 3, 3, 2] is nonincreasing. Its pivot is the leading 1."],
      ["Swap 1 with 2", "The change gives [2, 4, 3, 3, 1]."],
      ["Reverse the suffix", "The next arrangement is [2, 1, 3, 3, 4]."],
    ],
    misconception: "Swapping with the first larger suffix value can jump over valid arrangements.",
    debug: "For [1, 5, 5, 2, 2], the pivot must swap with a 2 even though a larger 5 appears first.",
    fill: "Why does reversing the remaining suffix give its smallest order?",
    edgeCases: ["A nonincreasing array wraps to ascending order.", "An all-equal array remains the same.", "The swap target must be strictly larger than the pivot."],
    revision: "Why would changing an earlier index skip a valid next arrangement?",
    further: "Derive the previous permutation by reversing the comparison directions.",
    quiz: {
      question: "For [1, 4, 3, 3, 2], which value should replace the pivot 1?",
      answers: ["4", "3", "2"],
      correct: 2,
      feedback: "2 is the smallest value in the suffix greater than 1.",
    },
    practice: {
      title: "Advance the exhibit tile order",
      description: "Find the next distinct lexicographic arrangement. If the input already comes last, return the first arrangement.",
      format: "Read n and then n signed integers. Print the resulting arrangement on one line.",
      constraints: "1 ≤ n ≤ 5000, with absolute values at most 10⁹. Values can repeat.",
      input: "5\n1 4 3 3 2\n",
      output: "2 1 3 3 4\n",
      hints: ["Find the longest nonincreasing suffix.", "Raise the pivot as little as possible, then minimize the remaining suffix."],
    },
    code: {
      c: `#include <stdio.h>

int main(void) {
    int n, values[5000];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &values[i]);
    int pivot = n - 2;
    while (pivot >= 0 && values[pivot] >= values[pivot + 1]) pivot--;
    if (pivot >= 0) {
        int j = n - 1;
        while (values[j] <= values[pivot]) j--;
        int temporary = values[pivot];
        values[pivot] = values[j];
        values[j] = temporary;
    }
    for (int left = pivot + 1, right = n - 1; left < right; left++, right--) {
        int temporary = values[left];
        values[left] = values[right];
        values[right] = temporary;
    }
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", values[i]);
    puts("");
    return 0;
}`,
      python: `import sys

tokens = iter(map(int, sys.stdin.buffer.read().split()))
n = next(tokens)
values = [next(tokens) for _ in range(n)]
pivot = n - 2
while pivot >= 0 and values[pivot] >= values[pivot + 1]:
    pivot -= 1
if pivot >= 0:
    j = n - 1
    while values[j] <= values[pivot]:
        j -= 1
    values[pivot], values[j] = values[j], values[pivot]
left, right = pivot + 1, n - 1
while left < right:
    values[left], values[right] = values[right], values[left]
    left += 1
    right -= 1
print(*values)`,
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        int pivot = n - 2;
        while (pivot >= 0 && values[pivot] >= values[pivot + 1]) pivot--;
        if (pivot >= 0) {
            int j = n - 1;
            while (values[j] <= values[pivot]) j--;
            int temporary = values[pivot];
            values[pivot] = values[j];
            values[j] = temporary;
        }
        for (int left = pivot + 1, right = n - 1; left < right; left++, right--) {
            int temporary = values[left];
            values[left] = values[right];
            values[right] = temporary;
        }
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) line.append(' ');
            line.append(values[i]);
        }
        System.out.println(line);
    }
}`,
    },
  },
]);
