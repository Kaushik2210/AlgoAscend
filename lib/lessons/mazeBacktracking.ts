import { defineTopics } from "./define.ts";

export const mazeBacktracking = defineTopics([
  {
    "id": "maze-simple-paths",
    "stage": 7,
    "title": "Maze backtracking and simple paths",
    "objective": "Enumerate routes without revisiting a cell on the current path.",
    "prerequisites": "Recursive calls, grid coordinates, and Boolean state.",
    "analogy": "Drop a marker on each square while following a route. Pick the marker up when returning to a fork to explore a different route.",
    "explanation": "Starting at the top-left, recursively try each open orthogonal neighbor that is unused on the current route. Mark the current cell before descending and clear it when returning. Reaching the destination contributes one completed path. Permanent visited marks would discard legitimate routes that share cells with earlier routes.",
    "invariant": "Before exploring a neighbor, the marked cells are exactly those on the current route. Every unmarked open neighbor is a legal extension and every simple route has a unique sequence of extensions.",
    "pseudocode": "paths(r,c):\n  if at destination: return 1\n  mark (r,c)\n  add paths of each open unmarked neighbor\n  clear mark (r,c) and return total",
    "time": "O(4^a) upper bound for a open cells, with at most four choices per step",
    "space": "O(rows × columns) for path marks and recursion",
    "trace": [
      [
        "Two-by-two open grid",
        "From (0,0), the initial alternatives are down and right."
      ],
      [
        "Take down then right",
        "Reach the destination. Count one and return."
      ],
      [
        "Clear the marks from that branch",
        "Now the next route can use its own cells independently."
      ],
      [
        "Take right then down",
        "Reach the destination again for a total of two."
      ]
    ],
    "misconception": "A global visited set is correct for reachability, but it can undercount distinct simple paths.",
    "debug": "Use an open two-by-two grid, where both routes share the same destination.",
    "fill": "When should marks be cleared?",
    "edgeCases": [
      "A blocked endpoint gives zero.",
      "An open one-cell grid has one route.",
      "A dead end returns zero."
    ],
    "revision": "Why is the recursion finite even if the maze has cycles?",
    "further": "Prune a partial route that already uses more moves than the best route found so far.",
    "quiz": {
      "question": "Which cells should be marked while trying a branch?",
      "answers": [
        "Every cell visited by any earlier route",
        "Only cells on the current route",
        "Only the destination"
      ],
      "correct": 1,
      "feedback": "The rule forbids repeats within the same route. Other branches must be able to reuse cells."
    },
    "practice": {
      "title": "Count nonrepeating maze routes",
      "description": "Count four-directional paths from top-left to bottom-right that stay on open cells and never revisit a cell.",
      "format": "Read rows columns and one row of dots and # marks per line. Print the path count.",
      "constraints": "1 ≤ rows,columns ≤ 4. A dot is open and # is blocked.",
      "input": "2 2\n..\n..\n",
      "output": "2\n",
      "hints": [
        "Backtrack marks when leaving a recursion branch.",
        "Check both endpoints before calling the search."
      ]
    },
    code: {
      c: `#include <stdio.h>
static char grid[4][5];
static int rows, cols, used[4][4];
static const int dr[]={-1,1,0,0}, dc[]={0,0,-1,1};
static int visit(int r,int c) {
    if (r==rows-1 && c==cols-1) return 1;
    used[r][c]=1;
    int total=0;
    for(int i=0;i<4;i++){
        int x=r+dr[i],y=c+dc[i];
        if(x>=0 && x<rows && y>=0 && y<cols && grid[x][y]=='.' && !used[x][y]) total+=visit(x,y);
    }
    used[r][c]=0;
    return total;
}
int main(void) {
    if(scanf("%d%d",&rows,&cols)!=2) return 0;
    for(int r=0;r<rows;r++) scanf("%4s",grid[r]);
    printf("%d\\n",grid[0][0]=='#' || grid[rows-1][cols-1]=='#' ? 0 : visit(0,0));
    return 0;
}`,
      python: `rows, cols = map(int, input().split())
grid = [input() for _ in range(rows)]
used = set()

def visit(r, c):
    if (r, c) == (rows - 1, cols - 1):
        return 1
    used.add((r, c))
    total = 0
    for x, y in ((r-1,c), (r+1,c), (r,c-1), (r,c+1)):
        if 0 <= x < rows and 0 <= y < cols and grid[x][y] == "." and (x,y) not in used:
            total += visit(x, y)
    used.remove((r, c))
    return total

print(0 if grid[0][0] == "#" or grid[-1][-1] == "#" else visit(0, 0))`,
      java: `import java.util.Scanner;
class Main {
    static String[] grid;
    static int rows, cols;
    static boolean[][] used;
    static final int[] DR={-1,1,0,0}, DC={0,0,-1,1};
    static int visit(int r,int c) {
        if (r==rows-1 && c==cols-1) return 1;
        used[r][c]=true;
        int total=0;
        for(int i=0;i<4;i++){
            int x=r+DR[i],y=c+DC[i];
            if(x>=0 && x<rows && y>=0 && y<cols && grid[x].charAt(y)=='.' && !used[x][y]) total+=visit(x,y);
        }
        used[r][c]=false;
        return total;
    }
    public static void main(String[] args) {
        var in=new Scanner(System.in);
        rows=in.nextInt(); cols=in.nextInt();
        grid=new String[rows]; used=new boolean[rows][cols];
        for(int r=0;r<rows;r++) grid[r]=in.next();
        System.out.println(grid[0].charAt(0)=='#' || grid[rows-1].charAt(cols-1)=='#' ? 0 : visit(0,0));
    }
}`,
    },
  }
]);
