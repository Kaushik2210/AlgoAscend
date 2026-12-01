import { defineTopics } from "./define.ts";

export const sudokuConstraints = defineTopics([
  {
    "id": "sudoku-constraint-search",
    "stage": 7,
    "title": "Sudoku and constraint satisfaction",
    "objective": "Maintain constraints incrementally and undo trial assignments during backtracking.",
    "prerequisites": "Backtracking, bitmasks, and rectangular coordinates.",
    "analogy": "Place a symbol only when it is absent from the three groups it belongs to. Undo a placement if the remaining groups cannot be completed.",
    "explanation": "For this 4×4 Sudoku, keep occupied-digit masks for each row, column, and 2×2 box. Reject contradictory givens during initialization. Search empty cells in row-major order, trying legal digits in increasing order. Each choice updates three masks and backtracking restores them. The first complete result is lexicographically smallest because branches are visited in that order.",
    "invariant": "At each call, the masks describe exactly the assigned cells, and no assigned cell duplicates a digit in its row, column or box.",
    "pseudocode": "record given digits, rejecting duplicates\nfind the first empty cell\nfor each unused digit in increasing order:\n  mark digit in its three groups and assign it\n  recurse; keep the result if successful\n  otherwise clear digit and restore the cell\nreport NONE if every branch fails",
    "time": "O(4^e) upper bound with e originally empty cells",
    "space": "O(e) auxiliary depth plus a fixed-size board and masks",
    "trace": [
      [
        "First row 1 2 3 .",
        "Digit 4 is the only possible value for the empty cell in this row."
      ],
      [
        "Inspect column and box",
        "If neither already uses 4, this candidate is legal."
      ],
      [
        "Set masks and descend",
        "Future calls now treat 4 as occupied in all three groups."
      ],
      [
        "If no completion exists, undo 4",
        "Restore the cell and all three masks before returning to its parent."
      ]
    ],
    "misconception": "A digit can pass the row check and still be forbidden in the column or box.",
    "debug": "Use a complete grid with contradictory givens. Validation must reject it before search.",
    "fill": "For zero-based coordinates r and c, how is the 2×2 box index computed?",
    "edgeCases": [
      "An already solved valid board is returned unchanged.",
      "A contradictory grid prints NONE.",
      "An empty board has many solutions. The ordered search picks the smallest."
    ],
    "revision": "Why does trying digits in increasing order determine the first solution under this cell order?",
    "further": "Try selecting the cell with the fewest legal digits to find any solution, then discuss how to preserve lexicographic order separately.",
    "quiz": {
      "question": "Which groups must permit a placed digit?",
      "answers": [
        "The row only",
        "Row and column only",
        "Row, column, and box"
      ],
      "correct": 2,
      "feedback": "Each of the three groups requires distinct digits."
    },
    "practice": {
      "title": "Complete a miniature Sudoku board",
      "description": "Solve a 4×4 Sudoku with 2×2 boxes, or report no solution.",
      "format": "Read four rows of four digits, using 0 for empty cells. Print the lexicographically smallest solution as four digit rows, or NONE.",
      "constraints": "Each row contains exactly four digits 0 through 4.",
      "input": "1230\n3412\n2143\n4321\n",
      "output": "1234\n3412\n2143\n4321\n",
      "hints": [
        "A box index can be produced from integer division by two.",
        "Reject duplicate givens when building masks."
      ]
    },
    code: {
      c: `#include <stdio.h>
static char board[4][5];
static int rows[4], cols[4], boxes[4];
static int solve(int pos) {
    if(pos==16) return 1;
    int r=pos/4,c=pos%4,b=(r/2)*2+c/2;
    if(board[r][c]!='0') return solve(pos+1);
    for(int d=1;d<=4;d++){
        int bit=1<<d;
        if((rows[r]|cols[c]|boxes[b])&bit) continue;
        board[r][c]=(char)('0'+d);
        rows[r]|=bit; cols[c]|=bit; boxes[b]|=bit;
        if(solve(pos+1)) return 1;
        rows[r]^=bit; cols[c]^=bit; boxes[b]^=bit;
        board[r][c]='0';
    }
    return 0;
}
int main(void) {
    for(int r=0;r<4;r++) if(scanf("%4s",board[r])!=1) return 0;
    for(int r=0;r<4;r++) for(int c=0;c<4;c++) if(board[r][c]!='0'){
        int b=(r/2)*2+c/2,bit=1<<(board[r][c]-'0');
        if((rows[r]|cols[c]|boxes[b])&bit){puts("NONE");return 0;}
        rows[r]|=bit; cols[c]|=bit; boxes[b]|=bit;
    }
    if(!solve(0)) puts("NONE");
    else for(int r=0;r<4;r++) puts(board[r]);
    return 0;
}`,
      python: `board = [list(input()) for _ in range(4)]
rows, cols, boxes = [0]*4, [0]*4, [0]*4
valid = True
for r in range(4):
    for c in range(4):
        if board[r][c] == "0":
            continue
        b = (r//2)*2 + c//2
        bit = 1 << int(board[r][c])
        if (rows[r] | cols[c] | boxes[b]) & bit:
            valid = False
        rows[r] |= bit
        cols[c] |= bit
        boxes[b] |= bit

def solve(pos):
    if pos == 16:
        return True
    r, c = divmod(pos, 4)
    if board[r][c] != "0":
        return solve(pos + 1)
    b = (r//2)*2 + c//2
    for d in range(1, 5):
        bit = 1 << d
        if (rows[r] | cols[c] | boxes[b]) & bit:
            continue
        board[r][c] = str(d)
        rows[r] |= bit
        cols[c] |= bit
        boxes[b] |= bit
        if solve(pos + 1):
            return True
        rows[r] ^= bit
        cols[c] ^= bit
        boxes[b] ^= bit
        board[r][c] = "0"
    return False

if valid and solve(0):
    for row in board:
        print("".join(row))
else:
    print("NONE")`,
      java: `import java.util.Scanner;
class Main {
    static final char[][] board = new char[4][];
    static final int[] rows=new int[4], cols=new int[4], boxes=new int[4];
    static boolean solve(int pos) {
        if(pos==16) return true;
        int r=pos/4,c=pos%4,b=(r/2)*2+c/2;
        if(board[r][c]!='0') return solve(pos+1);
        for(int d=1;d<=4;d++){
            int bit=1<<d;
            if(((rows[r]|cols[c]|boxes[b])&bit)!=0) continue;
            board[r][c]=(char)('0'+d);
            rows[r]|=bit; cols[c]|=bit; boxes[b]|=bit;
            if(solve(pos+1)) return true;
            rows[r]^=bit; cols[c]^=bit; boxes[b]^=bit;
            board[r][c]='0';
        }
        return false;
    }
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        for(int r=0;r<4;r++) board[r]=in.next().toCharArray();
        for(int r=0;r<4;r++) for(int c=0;c<4;c++) if(board[r][c]!='0'){
            int b=(r/2)*2+c/2,bit=1<<(board[r][c]-'0');
            if(((rows[r]|cols[c]|boxes[b])&bit)!=0){System.out.println("NONE");return;}
            rows[r]|=bit; cols[c]|=bit; boxes[b]|=bit;
        }
        if(!solve(0)) System.out.println("NONE");
        else for(char[] row:board) System.out.println(row);
    }
}`,
    },
  }
]);
