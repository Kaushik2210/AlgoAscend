import { defineTopics } from "./define.ts";

export const redBlackInvariants = defineTopics([
  {
    "id": "red-black-tree-invariants",
    "stage": 5,
    "title": "Red-black trees and black height",
    "objective": "Check the invariants behind a red-black tree’s height guarantee.",
    "prerequisites": "Binary search trees, subtree checks, and recursion.",
    "analogy": "All root-to-exit routes must pass the same number of black checkpoints, and two red shortcuts cannot touch.",
    "explanation": "A red-black tree is a BST with colors. The root and missing leaves are black. A red node cannot have a red child, and all paths from a node to missing leaves have equal black height. Recursively check BST bounds and return the common black height when both children agree. A path with no consecutive red nodes has length at most twice its black-node count, so balanced black height keeps total height logarithmic.",
    "invariant": "A successful subtree check returns the same count of black nodes on every path from its root to a missing leaf, including that leaf. All returned subtrees respect inherited key bounds.",
    "pseudocode": "check(node, min, max):\n  a missing leaf has black height 1\n  reject keys outside inherited bounds or adjacent red nodes\n  get both child black heights in narrower ranges\n  reject unequal heights; otherwise return child height plus one if this node is black\nrequire a black root",
    "time": "O(n) to validate n nodes",
    "space": "O(n) for stored nodes plus O(h) recursion for height h",
    "trace": [
      [
        "Root 2 is black, children 1 and 3 are red",
        "The keys satisfy BST bounds."
      ],
      [
        "Each missing leaf is black",
        "Both children have equal black height through their empty descendants."
      ],
      [
        "Red children add zero black nodes",
        "The two sides agree at the root."
      ],
      [
        "The root adds one",
        "The tree passes. Recoloring just one child black would break equal black height."
      ]
    ],
    "misconception": "Checking colors on parent-child edges alone misses unequal black height and incorrect global search ordering.",
    "debug": "Use a black root with one black leaf child. There is no red conflict, yet black heights differ.",
    "fill": "What black height should a missing leaf return under this convention?",
    "edgeCases": [
      "An empty tree is valid.",
      "Strict key bounds reject duplicate keys.",
      "An input tree can be skewed, so recursion depends on actual height."
    ],
    "revision": "Why can a tree with equal black heights still have unequal ordinary path lengths?",
    "further": "Trace a red-black insertion and explain which rotations and recolorings restore the invariant.",
    "quiz": {
      "question": "An otherwise valid tree has a red node with a red child. Does it pass?",
      "answers": [
        "Yes",
        "No",
        "Only if both subtrees have equal heights"
      ],
      "correct": 1,
      "feedback": "Consecutive red nodes are forbidden independently of the black-height rule."
    },
    "practice": {
      "title": "Audit a colored search tree",
      "description": "Decide whether a supplied rooted binary tree satisfies BST and red-black invariants.",
      "format": "Read n, then n rows key color left right. Color is B or R. Child IDs are zero-based or −1. Root is node 0 when nonempty. Print YES or NO.",
      "constraints": "0 ≤ n ≤ 250 and |key| ≤ 10⁶. Child IDs are guaranteed to form one rooted binary tree.",
      "input": "3\n2 B 1 2\n1 R -1 -1\n3 R -1 -1\n",
      "output": "YES\n",
      "hints": [
        "Pass both ancestor key bounds into recursion.",
        "Compare the returned black heights of the two children."
      ]
    },
    code: {
      c: `#include <stdio.h>
static int keys[250],left[250],right[250];
static char color[250];
static int check(int i,int low,int high,int red_parent){
    if(i<0) return 1;
    int red=color[i]=='R';
    if(keys[i]<=low || keys[i]>=high || (red && red_parent)) return -1;
    int a=check(left[i],low,keys[i],red);
    if(a<0) return -1;
    int b=check(right[i],keys[i],high,red);
    return a==b?a+!red:-1;
}
int main(void){
    int n;
    if(scanf("%d",&n)!=1) return 0;
    for(int i=0;i<n;i++) scanf("%d %c%d%d",&keys[i],&color[i],&left[i],&right[i]);
    puts(!n || (color[0]=='B' && check(0,-1000001,1000001,0)>0)?"YES":"NO");
    return 0;
}`,
      python: `n = int(input())
nodes = []
for _ in range(n):
    key, color, left, right = input().split()
    nodes.append((int(key), color == "R", int(left), int(right)))

def check(i, low, high, red_parent):
    if i < 0:
        return 1
    key, red, left, right = nodes[i]
    if not low < key < high or (red and red_parent):
        return -1
    a = check(left, low, key, red)
    b = check(right, key, high, red)
    return a + (not red) if a >= 0 and a == b else -1

print("YES" if not n or (not nodes[0][1] and check(0, -1000001, 1000001, False) > 0) else "NO")`,
      java: `import java.util.Scanner;
class Main {
    record Node(int key,boolean red,int left,int right) {}
    static Node[] nodes;
    static int check(int i,int low,int high,boolean redParent){
        if(i<0) return 1;
        Node n=nodes[i];
        if(n.key()<=low || n.key()>=high || (n.red() && redParent)) return -1;
        int a=check(n.left(),low,n.key(),n.red());
        int b=check(n.right(),n.key(),high,n.red());
        return a>=0 && a==b?a+(n.red()?0:1):-1;
    }
    public static void main(String[] args){
        var in=new Scanner(System.in);
        int n=in.nextInt();
        nodes=new Node[n];
        for(int i=0;i<n;i++) nodes[i]=new Node(in.nextInt(),in.next().equals("R"),in.nextInt(),in.nextInt());
        System.out.println(n==0 || (!nodes[0].red() && check(0,-1000001,1000001,false)>0)?"YES":"NO");
    }
}`,
    },
  }
]);
