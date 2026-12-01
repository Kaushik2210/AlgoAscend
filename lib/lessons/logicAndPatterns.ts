import { defineTopics } from "./define.ts";

export const logicAndPatterns = defineTopics([
  {
    "id": "boolean-rules",
    "stage": 0,
    "title": "Translate rules into Boolean expressions",
    "objective": "Use truth tables and parenthesized expressions to combine conditions.",
    "prerequisites": "Binary values and decision paths.",
    "analogy": "A library member may book a room if it is open and they have either a pass or a reservation.",
    "explanation": "Represent each condition as true or false. Use AND when both conditions are required, OR when either is sufficient, and NOT to reverse a condition. Parenthesize compound rules to show which choices belong together. This exercise permits entry when the building is open and either a pass or a reservation is present.",
    "invariant": "For each input, the output is true exactly when open AND (pass OR reservation) is true.",
    "pseudocode": "authorized = pass OR reservation\nallowed = open AND authorized\nprint YES if allowed, otherwise NO",
    "time": "O(q) for q queries",
    "space": "O(1) beyond input buffering",
    "trace": [
      [
        "Open=0, pass=1, reservation=0",
        "A pass satisfies the authorization branch."
      ],
      [
        "Combine with open=0",
        "The full rule still evaluates to false."
      ],
      [
        "Open=1, pass=0, reservation=1",
        "The reservation is sufficient authorization."
      ],
      [
        "Combine with open=1",
        "Both required parts now hold. Output YES."
      ]
    ],
    "misconception": "Moving OR outside the parentheses could let one authorization bypass the building-open requirement.",
    "debug": "Test a closed building with a reservation, then an open building with neither form of authorization.",
    "fill": "Which operator combines pass and reservation?",
    "edgeCases": [
      "No queries produce no lines.",
      "Having both credentials is allowed.",
      "A closed building always denies entry."
    ],
    "revision": "In this rule, which condition is necessary regardless of the other two?",
    "further": "Write out all eight rows of the truth table before adding another condition.",
    "quiz": {
      "question": "The building is closed and both credentials are present. Is entry allowed?",
      "answers": [
        "Yes",
        "No",
        "Only when both credentials are present"
      ],
      "correct": 1,
      "feedback": "The AND requires the building to be open even when authorization is true."
    },
    "practice": {
      "title": "Apply the reading room access rule",
      "description": "Evaluate each access request using the open flag and two alternative credentials.",
      "format": "Read q and q lines open pass reservation. Print YES or NO for each request.",
      "constraints": "0 ≤ q ≤ 300. Each flag is 0 or 1.",
      "input": "3\n0 1 1\n1 0 1\n1 0 0\n",
      "output": "NO\nYES\nNO\n",
      "hints": [
        "Combine the two credentials first.",
        "A true credential condition still requires an open building."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int open, pass, reservation;
        scanf("%d%d%d", &open, &pass, &reservation);
        puts(open && (pass || reservation) ? "YES" : "NO");
    }
    return 0;
}`,
      python: `for _ in range(int(input())):
    opened, access_pass, reservation = map(int, input().split())
    allowed = opened and (access_pass or reservation)
    print("YES" if allowed else "NO")`,
      java: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int q = in.nextInt();
        for (int i = 0; i < q; i++) {
            boolean open = in.nextInt() == 1;
            boolean pass = in.nextInt() == 1;
            boolean reservation = in.nextInt() == 1;
            System.out.println(open && (pass || reservation) ? "YES" : "NO");
        }
    }
}`,
    },
  },
  {
    "id": "pattern-printing",
    "stage": 1,
    "title": "Pattern printing and boundary tests",
    "objective": "Generate a rectangular text pattern and debug row and column boundary conditions.",
    "prerequisites": "Nested loops, Boolean expressions, and character output.",
    "analogy": "Tile the perimeter of a courtyard and leave the interior unmarked.",
    "explanation": "Use one loop for rows and a nested loop for columns. A cell belongs to the frame when it is on the first or last row or the first or last column. Print a newline only after all cells in a row. Test dimensions one and two to reveal off-by-one mistakes. A named constant gives each output character a recognizable role.",
    "invariant": "At the start of each row, all earlier rows are complete. The inner loop prints exactly one character for each cell in the current row.",
    "pseudocode": "for row from 0 through height−1:\n  for column from 0 through width−1:\n    print FRAME if row or column touches the boundary, otherwise INSIDE\n  print newline",
    "time": "Θ(height × width) to generate every output cell",
    "space": "O(width) for the row buffer in Python and Java. The C version emits cells directly.",
    "trace": [
      [
        "height=3, width=4",
        "The first row is entirely on the boundary."
      ],
      [
        "Print ####",
        "The row ends after the fourth character."
      ],
      [
        "Print #..#",
        "The second row has only its first and last cells on the perimeter."
      ],
      [
        "Print ####",
        "The final row is entirely on the boundary."
      ]
    ],
    "misconception": "For zero-based indices, the last column is width minus one. Testing column equal to width can never succeed inside the loop.",
    "debug": "Use a 1×4 frame and a 3×1 frame. Neither has any interior cells.",
    "fill": "What is the last row index for a height-h zero-based grid?",
    "edgeCases": [
      "A one-row or one-column frame contains no interior cells.",
      "Two rows also leave no interior.",
      "Print exactly the requested dimensions without blank lines."
    ],
    "revision": "Why does the newline belong after the inner loop?",
    "further": "Draw a diagonal for non-square inputs using explicit slope or index rules.",
    "quiz": {
      "question": "How many interior cells does a 2×4 frame have?",
      "answers": [
        "0",
        "2",
        "4"
      ],
      "correct": 0,
      "feedback": "Both rows are boundary rows, so every cell is on the frame."
    },
    "practice": {
      "title": "Draw the perimeter of a display",
      "description": "Render a rectangular frame with # on the perimeter and . inside.",
      "format": "Read height width. Print exactly height rows of width characters.",
      "constraints": "1 ≤ height,width ≤ 35.",
      "input": "3 4\n",
      "output": "####\n#..#\n####\n",
      "hints": [
        "Use OR between the four boundary conditions.",
        "Finish each row with one newline."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void) {
    int height, width;
    enum { FRAME = '#', INSIDE = '.' };
    if (scanf("%d%d", &height, &width) != 2) return 0;
    for (int row = 0; row < height; row++) {
        for (int col = 0; col < width; col++) {
            int edge = row == 0 || row == height-1 || col == 0 || col == width-1;
            putchar(edge ? FRAME : INSIDE);
        }
        putchar('\\n');
    }
    return 0;
}`,
      python: `height, width = map(int, input().split())
FRAME, INSIDE = "#", "."
for row in range(height):
    cells = []
    for col in range(width):
        edge = row in (0, height - 1) or col in (0, width - 1)
        cells.append(FRAME if edge else INSIDE)
    print("".join(cells))`,
      java: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int height = in.nextInt(), width = in.nextInt();
        final char FRAME = '#', INSIDE = '.';
        for (int row = 0; row < height; row++) {
            var line = new StringBuilder(width);
            for (int col = 0; col < width; col++) {
                boolean edge = row == 0 || row == height-1 || col == 0 || col == width-1;
                line.append(edge ? FRAME : INSIDE);
            }
            System.out.println(line);
        }
    }
}`,
    },
  }
]);
