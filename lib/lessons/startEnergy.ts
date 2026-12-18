import { defineTopics } from "./define.ts";

export const startEnergy = defineTopics([{
  id:"minimum-start-energy",stage:14,minutes:30,
  title:"Coding mock: Minimum starting energy",
  objective:"Work backward from a destination to find the smallest starting reserve that keeps a traveler alive throughout a grid.",
  prerequisites:"Grid DP, reverse traversal and minimum path problems.",
  analogy:"Plan a hike from the last checkpoint back to camp. At each stop you need enough energy to survive the stop and reach one feasible next checkpoint.",
  explanation:"Let need[r][c] be the minimum energy required just before entering a cell. At the finish you must have at least 1 after applying its value. Elsewhere choose the cheaper valid successor. Subtract the current cell value from that requirement and clamp the result to at least 1. Fill from bottom right to top left.",
  invariant:"Each computed requirement is sufficient along some route and necessary for every route from that cell. Below it you either start with less than 1 or cannot meet even the smaller successor requirement. Starting at it and choosing the cheaper successor attains the bound.",
  pseudocode:"for each row from bottom to top:\n  for each column from right to left:\n    after = 1 at finish, else min(valid right and down needs)\n    need[r][c] = max(1, after − grid[r][c])\nreturn need[0][0]",
  time:"O(rows × columns) with one update per cell",
  space:"O(rows × columns) for the input and requirement table",
  trace:[
    ["Finish · need 2","The grid rows are [−3, +2, −6], [−2, −5, +4] and [+4, −2, −1]. The final cell costs 1 energy. Enter with 2 to leave with 1."],
    ["Bottom row · 1, 4, 2","Moving left from the exit, the −2 cell needs 2 + 2 = 4. The +4 cell before it can cover all four points, but we still have to enter with at least 1."],
    ["Middle row · 3, 6, 1","The rightmost +4 needs just 1. In the center, the cheaper exit needs 1 instead of 4. Pay the center loss of 5, giving 6. The left cell needs 3 via the bottom row."],
    ["Top row · start still open","At the top right we must cover a loss of 6 and then have 1 left. At the top middle, take the cheaper successor of 6 and 7. The bonus of 2 lowers the entry requirement to 4."],
    ["Start · need 6","Move down to the neighbor needing 3. Pay the initial loss of 3 first. With 6 the energies after each cell on the down, down, right, right route are 3, 1, 5, 3, 2. With 5 the first move already leaves too little for either neighbor."],
  ],
  misconception:"Maximizing the final total can choose a path that hits zero before a large late bonus.",
  debug:"For a one-cell grid containing −7, check that the answer is 8. Energy equal to zero is fatal.",
  fill:"Why does even a cell that gives a large bonus have an entry requirement of at least one?",
  edgeCases:["A positive finish still requires positive entry energy.","A single row offers no route choices.","The loss on the starting cell applies immediately."],
  revision:"Explain why looking at either finished neighbor is enough to decide the requirement for this cell.",
  further:"Replace the table with one row. Before an update, its current slot is the requirement below and the slot to the right is already updated.",
  quiz:{question:"Entering a cell adds 3 energy. Its neighbors require 4 and 9. What is the smallest entry reserve?",answers:["0","1","6"],correct:1,feedback:"Choose the neighbor requiring 4. Entering with 1 gives exactly 4 after the bonus."},
  practice:{
    title:"Survive every checkpoint",
    description:"Start with a positive integer amount of energy before the top-left cell. Move only right or down to the bottom-right cell. Add each visited cell’s signed value, including both endpoints. Energy must stay at least 1 after every cell. Find the minimum starting energy for any successful route.",
    format:"Read rows and columns, then the grid in row order. Print the minimum positive starting energy.",
    constraints:"1 ≤ rows, columns ≤ 50. Each cell is an integer between −10000 and 10000.",
    input:"3 3\n-3 2 -6\n-2 -5 4\n4 -2 -1\n",output:"6\n",
    hints:["Define a state just before applying each cell’s value.","Subtract the current value from the less demanding neighbor’s requirement. Enforce a positive entry reserve."],
  },
  code:{
    c:String.raw`#include <stdio.h>
int main(void) {
    int rows, cols, grid[50][50], need[50][50];
    if (scanf("%d%d", &rows, &cols) != 2) return 1;
    for (int r = 0; r < rows; ++r)
        for (int c = 0; c < cols; ++c)
            if (scanf("%d", &grid[r][c]) != 1) return 1;
    for (int r = rows - 1; r >= 0; --r) {
        for (int c = cols - 1; c >= 0; --c) {
            int after = 1000000000;
            if (r == rows - 1 && c == cols - 1) after = 1;
            if (r + 1 < rows) after = need[r + 1][c];
            if (c + 1 < cols && need[r][c + 1] < after) after = need[r][c + 1];
            int entry = after - grid[r][c];
            need[r][c] = entry > 1 ? entry : 1;
        }
    }
    printf("%d\n", need[0][0]);
    return 0;
}`,
    python:String.raw`import sys

data = iter(map(int, sys.stdin.read().split()))
rows, cols = next(data), next(data)
grid = [[next(data) for _ in range(cols)] for _ in range(rows)]
need = [[float('inf')] * (cols + 1) for _ in range(rows + 1)]
need[rows][cols - 1] = 1
for r in reversed(range(rows)):
    for c in reversed(range(cols)):
        after = min(need[r + 1][c], need[r][c + 1])
        need[r][c] = max(1, after - grid[r][c])
print(need[0][0])`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int rows = in.nextInt(), cols = in.nextInt();
        int[][] grid = new int[rows][cols];
        for (int[] row : grid)
            for (int c = 0; c < cols; ++c) row[c] = in.nextInt();
        int[][] need = new int[rows + 1][cols + 1];
        for (int[] row : need) Arrays.fill(row, Integer.MAX_VALUE);
        need[rows][cols - 1] = 1;
        for (int r = rows - 1; r >= 0; --r) {
            for (int c = cols - 1; c >= 0; --c) {
                int after = Math.min(need[r + 1][c], need[r][c + 1]);
                need[r][c] = Math.max(1, after - grid[r][c]);
            }
        }
        System.out.println(need[0][0]);
    }
}`,
  },
}]);
