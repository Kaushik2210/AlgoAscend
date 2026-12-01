import { defineTopics } from "./define.ts";

export const geometryHull = defineTopics([
  {
    "id": "convex-hull-geometry",
    "stage": 13,
    "title": "Orientation and the convex hull",
    "objective": "Use cross products and a monotone chain to find the outside corners of a point set.",
    "prerequisites": "Coordinates, sorting, and stacks.",
    "analogy": "Stretch a rubber band around pegs. Pegs inside the band or between two corners do not change its outline.",
    "explanation": "Sort and deduplicate points by x and then y. A cross product gives the sign of each turn. Build lower and upper chains by scanning in opposite directions. While the latest three points fail a strict left turn, remove the middle point. Join the chains without repeating their common endpoints. This exercise keeps only the extreme points on straight edges.",
    "invariant": "After each insertion, the stack is the convex boundary chain of processed points on its side. A non-left turn puts the middle point on or inside a segment that can replace it.",
    "pseudocode": "points = sorted distinct points\nfor forward and reverse point order:\n  while stack has two points and turn(last two,new) ≤ 0: pop\n  push new\ncombine chains, omitting duplicate endpoints",
    "time": "O(n log(n+1)) sorting and O(n) total stack moves",
    "space": "O(n) for points and the chains",
    "trace": [
      [
        "Square corners plus an interior peg",
        "Sort points from left to right."
      ],
      [
        "Build lower chain",
        "A right turn or a straight run removes a point that cannot be a corner."
      ],
      [
        "Reverse direction for upper chain",
        "The same turn test finds the other side."
      ],
      [
        "Return four corners",
        "The two chains meet at their leftmost and rightmost endpoints. Count those endpoints once."
      ]
    ],
    "misconception": "A zero cross product identifies collinearity. Removing collinear middle points is a deliberate output convention.",
    "debug": "Test duplicates, a vertical line, and a triangle with a point on one edge.",
    "fill": "What sign means a strict counterclockwise turn?",
    "edgeCases": [
      "No unique points gives zero corners.",
      "One unique point gives one corner.",
      "Any larger collinear set has exactly two extreme corners."
    ],
    "revision": "Why does sorting once make two linear scans enough?",
    "further": "Print the hull in counterclockwise order and compute its doubled area.",
    "quiz": {
      "question": "What does a zero cross product for three points mean?",
      "answers": [
        "They are collinear",
        "They form a strict left turn",
        "The middle point must be repeated"
      ],
      "correct": 0,
      "feedback": "The displacement vectors have zero signed area, which means the three points lie on one line."
    },
    "practice": {
      "title": "Count the boundary corners",
      "description": "Find the number of extreme corners of the convex hull, excluding interior points on straight edges.",
      "format": "Read n and n lines x y. Print the number of corners.",
      "constraints": "0 ≤ n ≤ 400 and |x|,|y| ≤ 10⁶.",
      "input": "6\n0 0\n0 2\n2 0\n2 2\n1 1\n1 0\n",
      "output": "4\n",
      "hints": [
        "Sort, then remove duplicates before building chains.",
        "Use 64-bit cross products in C and Java."
      ]
    },
    code: {
      c: `#include <stdio.h>
#include <stdlib.h>
typedef struct { int x, y; } Point;
static int compare(const void *a, const void *b) {
    const Point *p = a, *q = b;
    return p->x != q->x ? p->x - q->x : p->y - q->y;
}
static long long turn(Point a, Point b, Point c) {
    return (long long)(b.x-a.x)*(c.y-a.y) - (long long)(b.y-a.y)*(c.x-a.x);
}
int main(void) {
    int n, unique = 0, used = 0;
    Point points[400], chain[800];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d%d", &points[i].x, &points[i].y);
    qsort(points, (size_t)n, sizeof(Point), compare);
    for (int i = 0; i < n; i++) {
        if (!unique || compare(&points[i], &points[unique-1])) points[unique++] = points[i];
    }
    if (unique < 2) { printf("%d\\n", unique); return 0; }
    for (int i = 0; i < unique; i++) {
        while (used >= 2 && turn(chain[used-2], chain[used-1], points[i]) <= 0) used--;
        chain[used++] = points[i];
    }
    int lower = used;
    for (int i = unique - 2; i >= 0; i--) {
        while (used > lower && turn(chain[used-2], chain[used-1], points[i]) <= 0) used--;
        chain[used++] = points[i];
    }
    printf("%d\\n", used - 1);
    return 0;
}`,
      python: `n = int(input())
points = sorted({tuple(map(int, input().split())) for _ in range(n)})

def turn(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])

def build(sequence):
    chain = []
    for point in sequence:
        while len(chain) >= 2 and turn(chain[-2], chain[-1], point) <= 0:
            chain.pop()
        chain.append(point)
    return len(chain)

print(len(points) if len(points) < 2 else build(points) + build(reversed(points)) - 2)`,
      java: `import java.util.*;
class Main {
    record Point(long x, long y) {}
    static long turn(Point a, Point b, Point c) {
        return (b.x()-a.x())*(c.y()-a.y()) - (b.y()-a.y())*(c.x()-a.x());
    }
    static int build(List<Point> points) {
        var chain = new ArrayList<Point>();
        for (Point point : points) {
            while (chain.size() >= 2 && turn(chain.get(chain.size()-2), chain.get(chain.size()-1), point) <= 0) {
                chain.remove(chain.size()-1);
            }
            chain.add(point);
        }
        return chain.size();
    }
    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt();
        var unique = new TreeSet<Point>(Comparator.comparingLong(Point::x).thenComparingLong(Point::y));
        for (int i = 0; i < n; i++) unique.add(new Point(in.nextLong(), in.nextLong()));
        if (unique.size() < 2) { System.out.println(unique.size()); return; }
        System.out.println(build(new ArrayList<>(unique)) + build(new ArrayList<>(unique.descendingSet())) - 2);
    }
}`,
    },
  }
]);
