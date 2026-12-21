import { defineTopics } from "./define.ts";

export const solidRectangles = defineTopics([{
  id:"solid-rectangles",stage:14,minutes:30,
  title:"Coding mock: Count solid rectangles",
  objective:"Combine histogram heights, a monotone stack and DP to count every all-one rectangle in a single pass.",
  prerequisites:"Histogram heights, monotone stacks and prefix DP.",
  analogy:"Place the bottom-right corner of a window on a lit pixel. As the window grows left, the shortest vertical run of lights sets how tall that window can be.",
  explanation:"For each row, height[j] counts consecutive ones ending here. Let end[j] count rectangles whose bottom-right corner is this cell. Pop indices with height at least height[j] to find the previous strictly shorter column p. The j−p starts after p each allow height[j] choices of top. Earlier starts contribute exactly end[p]. Use zero for that term when p is absent.",
  invariant:"Each rectangle has a unique bottom-right corner. For a fixed corner and left boundary, the minimum height across that span counts its legal top boundaries. Extending a span ending at p through j preserves its minimum because column p is strictly shorter than all added columns. The remaining spans start after p and have minimum height[j]. This partitions the count without overlap.",
  pseudocode:"for each row:\n  update vertical heights, resetting zeros\n  clear the increasing stack\n  for j from left to right:\n    pop while top height ≥ height[j]\n    p = top index or −1\n    end[j] = height[j] × (j−p)\n    if p exists: add end[p]\n    add end[j] to total and push j\nreturn total",
  time:"O(rows × columns) because each index is pushed and popped at most once per row",
  space:"O(columns) for heights, the stack and current ending counts",
  trace:[
    ["First row 101 · total 2","In the grid 101, 110, 110 the first row has two isolated ones. The table shows rectangle counts by bottom-right corner. The last column is the cumulative total through each row."],
    ["Second row 110 · total 6","The heights are 2, 1, 0. At the first cell we can use either height. At the second we can use width one or two, both at height one. This adds four rectangles."],
    ["Third row 110 · heights 3, 2, 0","At column one, three top boundaries are available. At column two, pop the taller first bar. No shorter column remains to the left. Consider both possible widths ending here."],
    ["Final corner counts · total 13","At the second column, both widths one and two allow heights one and two, contributing four. The zero in the last column contributes nothing. The final row adds 3 + 4 to the previous six."],
  ],
  misconception:"The largest rectangle area is only one statistic. Every allowed top edge and every left boundary defines a different rectangle.",
  debug:"For a two-by-two grid of ones, expect four single cells, two horizontal pairs, two vertical pairs and the full square. The answer is nine.",
  fill:"When a previous shorter column p exists, why can the count at p be reused unchanged?",
  edgeCases:["A zero resets its height and contributes no rectangle.","Equal heights are popped to find a strictly shorter predecessor.","A row of w ones contributes w(w+1)/2 rectangles on its own."],
  revision:"Change the last row to 111. Identify the earlier shorter column for each new height and recompute the total.",
  further:"Adapt the method to count rectangles containing only zeroes by reversing the height update.",
  quiz:{question:"The current heights are 1, 3, 2. How many rectangles end at the last column?",answers:["4","5","6"],correct:1,feedback:"From right to left, widths one, two and three allow two, two and one top choices. The total is five."},
  practice:{
    title:"Count fully lit windows",
    description:"Count all nonempty axis-aligned rectangular subgrids containing only ones. Count different boundaries separately, including single cells.",
    format:"Read n m followed by n binary strings of length m with no spaces within a row. Print the total number of rectangles.",
    constraints:"1 ≤ n,m ≤ 150. Every cell is 0 or 1.",
    input:"3 3\n101\n110\n110\n",output:"13\n",
    hints:["Fix the bottom row and maintain consecutive vertical ones as a histogram.","Find the previous strictly shorter bar. Add its ending count to the current height times the distance back to it."],
  },
  code:{
    c:String.raw`#include <stdio.h>
int main(void) {
    int n, m, height[150] = {0}, end[150], stack[150];
    long long total = 0;
    char row[151];
    if (scanf("%d%d", &n, &m) != 2) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%150s", row) != 1) return 1;
        int size = 0;
        for (int j = 0; j < m; j++) {
            height[j] = row[j] == '1' ? height[j]+1 : 0;
            while (size && height[stack[size-1]] >= height[j]) size--;
            int p = size ? stack[size-1] : -1;
            end[j] = height[j]*(j-p) + (p < 0 ? 0 : end[p]);
            total += end[j];
            stack[size++] = j;
        }
    }
    printf("%lld\n", total);
    return 0;
}`,
    python:String.raw`n, m = map(int, input().split())
height = [0] * m
end = [0] * m
total = 0
for _ in range(n):
    row = input().strip()
    stack = []
    for j, bit in enumerate(row):
        height[j] = height[j]+1 if bit == '1' else 0
        while stack and height[stack[-1]] >= height[j]:
            stack.pop()
        p = stack[-1] if stack else -1
        end[j] = height[j]*(j-p) + (end[p] if p >= 0 else 0)
        total += end[j]
        stack.append(j)
print(total)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), m = in.nextInt();
        int[] height = new int[m], end = new int[m], stack = new int[m];
        long total = 0;
        for (int i = 0; i < n; i++) {
            String row = in.next();
            int size = 0;
            for (int j = 0; j < m; j++) {
                height[j] = row.charAt(j) == '1' ? height[j]+1 : 0;
                while (size > 0 && height[stack[size-1]] >= height[j]) size--;
                int p = size > 0 ? stack[size-1] : -1;
                end[j] = height[j]*(j-p) + (p < 0 ? 0 : end[p]);
                total += end[j];
                stack[size++] = j;
            }
        }
        System.out.println(total);
    }
}`,
  },
}]);
