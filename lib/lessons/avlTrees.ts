import { defineTopics } from "./define.ts";

export const avlTrees = defineTopics([
  {
    "id": "avl-insertion",
    "stage": 5,
    "title": "AVL trees and rotations",
    "objective": "Restore height balance after a binary search tree insertion.",
    "prerequisites": "Binary search trees, recursion, and subtree heights.",
    "analogy": "When one side of a shelf framework grows too tall, move the middle support upward while keeping the items in sorted order.",
    "explanation": "An AVL node stores its height and requires its two child heights to differ by at most one. After ordinary insertion, recompute heights on the return path. For a left-heavy node, rotate right. If the left child leans right, rotate that child left first. Mirror these rules for a right-heavy node. A rotation changes structural links while preserving in-order keys.",
    "invariant": "Each recursive insertion returns a valid AVL subtree with correct heights and all previous keys plus the new key if distinct.",
    "pseudocode": "insert key by BST ordering; ignore duplicates\nrefresh node height\nif balance > 1: fix inward leaning left child, then rotate right\nif balance < −1: fix inward leaning right child, then rotate left\nreturn the new subtree root",
    "time": "O(log(n+1)) per insertion for n distinct stored keys",
    "space": "O(n) for nodes and O(log(n+1)) call depth",
    "trace": [
      [
        "Insert 30, then 10",
        "The root 30 has left child 10."
      ],
      [
        "Insert 20 into the right of 10",
        "Root 30 becomes left-heavy, and its left child leans inward."
      ],
      [
        "Rotate left at 10",
        "The left subtree is rooted at 20, with 10 to its left."
      ],
      [
        "Rotate right at 30",
        "The full tree has root 20 and leaves 10 and 30. Its height is two."
      ]
    ],
    "misconception": "Updating the old parent’s height before reconnecting its children leaves stale metadata. Refresh the moved-down node before the new root.",
    "debug": "Compare insertions [30,10,20] and [10,30,20] to exercise both double rotations.",
    "fill": "Which rotation fixes a left-left imbalance?",
    "edgeCases": [
      "An empty tree has height zero.",
      "A singleton has height one.",
      "Duplicate insertions leave the AVL tree unchanged."
    ],
    "revision": "Why does a rotation preserve BST ordering?",
    "further": "Add deletion and study why a repair may need to propagate higher.",
    "quiz": {
      "question": "How do you fix a left-heavy node whose left child leans right?",
      "answers": [
        "Rotate the root right only",
        "Rotate the left child left, then the root right",
        "Rotate the root left twice"
      ],
      "correct": 1,
      "feedback": "The first rotation straightens the inward lean. The second rotation balances the root."
    },
    "practice": {
      "title": "Build a balanced relay index",
      "description": "Insert signed keys into an AVL tree, ignoring duplicates. Report final height and root key.",
      "format": "Read n then n keys. Print height and root key, or print 0 EMPTY.",
      "constraints": "0 ≤ n ≤ 350 and |key| ≤ 10⁶. The height of an empty tree is zero.",
      "input": "3\n30 10 20\n",
      "output": "2 20\n",
      "hints": [
        "Store height on each node.",
        "Return the new root from each rotation."
      ]
    },
    code: {
      c: `#include <stdio.h>
typedef struct { int key, left, right, height; } Node;
static Node tree[351];
static int used;
static int height(int i) { return tree[i].height; }
static void refresh(int i) {
    int a=height(tree[i].left), b=height(tree[i].right);
    tree[i].height=1+(a>b?a:b);
}
static int rotate(int i,int leftward) {
    int j;
    if(leftward){j=tree[i].right;tree[i].right=tree[j].left;tree[j].left=i;}
    else{j=tree[i].left;tree[i].left=tree[j].right;tree[j].right=i;}
    refresh(i);refresh(j);
    return j;
}
static int balance(int i){return height(tree[i].left)-height(tree[i].right);}
static int insert(int i,int key){
    if(!i){i=++used;tree[i].key=key;tree[i].height=1;return i;}
    if(key<tree[i].key) tree[i].left=insert(tree[i].left,key);
    else if(key>tree[i].key) tree[i].right=insert(tree[i].right,key);
    else return i;
    refresh(i);
    if(balance(i)>1){
        if(balance(tree[i].left)<0) tree[i].left=rotate(tree[i].left,1);
        return rotate(i,0);
    }
    if(balance(i)<-1){
        if(balance(tree[i].right)>0) tree[i].right=rotate(tree[i].right,0);
        return rotate(i,1);
    }
    return i;
}
int main(void){
    int n,root=0;
    if(scanf("%d",&n)!=1) return 0;
    for(int i=0;i<n;i++){int k;scanf("%d",&k);root=insert(root,k);}
    if(root) printf("%d %d\\n",height(root),tree[root].key);
    else puts("0 EMPTY");
    return 0;
}`,
      python: `import sys
class Node:
    def __init__(self, key):
        self.key, self.height = key, 1
        self.left = self.right = None

def height(node):
    return node.height if node else 0

def refresh(node):
    node.height = 1 + max(height(node.left), height(node.right))

def balance(node):
    return height(node.left) - height(node.right)

def rotate(node, leftward):
    if leftward:
        top = node.right
        node.right, top.left = top.left, node
    else:
        top = node.left
        node.left, top.right = top.right, node
    refresh(node)
    refresh(top)
    return top

def insert(node, key):
    if node is None:
        return Node(key)
    if key < node.key:
        node.left = insert(node.left, key)
    elif key > node.key:
        node.right = insert(node.right, key)
    else:
        return node
    refresh(node)
    if balance(node) > 1:
        if balance(node.left) < 0:
            node.left = rotate(node.left, True)
        return rotate(node, False)
    if balance(node) < -1:
        if balance(node.right) > 0:
            node.right = rotate(node.right, False)
        return rotate(node, True)
    return node

n, *keys = map(int, sys.stdin.read().split())
root = None
for key in keys:
    root = insert(root, key)
print(root.height, root.key) if root else print("0 EMPTY")`,
      java: `import java.util.Scanner;
class Main {
    static class Node {
        int key, height=1;
        Node left,right;
        Node(int key){this.key=key;}
    }
    static int height(Node n){return n==null?0:n.height;}
    static int balance(Node n){return height(n.left)-height(n.right);}
    static void refresh(Node n){n.height=1+Math.max(height(n.left),height(n.right));}
    static Node rotate(Node n,boolean leftward){
        Node top;
        if(leftward){top=n.right;n.right=top.left;top.left=n;}
        else{top=n.left;n.left=top.right;top.right=n;}
        refresh(n);refresh(top);
        return top;
    }
    static Node insert(Node n,int key){
        if(n==null) return new Node(key);
        if(key<n.key) n.left=insert(n.left,key);
        else if(key>n.key) n.right=insert(n.right,key);
        else return n;
        refresh(n);
        if(balance(n)>1){
            if(balance(n.left)<0) n.left=rotate(n.left,true);
            return rotate(n,false);
        }
        if(balance(n)<-1){
            if(balance(n.right)>0) n.right=rotate(n.right,false);
            return rotate(n,true);
        }
        return n;
    }
    public static void main(String[] args){
        var in=new Scanner(System.in);
        int n=in.nextInt();
        Node root=null;
        for(int i=0;i<n;i++) root=insert(root,in.nextInt());
        System.out.println(root==null?"0 EMPTY":root.height+" "+root.key);
    }
}`,
    },
  }
]);
