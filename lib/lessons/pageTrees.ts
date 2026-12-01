import { defineTopics } from "./define.ts";

export const pageTrees = defineTopics([
  {
    "id": "b-tree-page-indexes",
    "stage": 5,
    "title": "B-tree and B+ tree page indexes",
    "objective": "Search a bulk-loaded B+ tree and explain how page-oriented indexes reduce tree height.",
    "prerequisites": "Sorted arrays, search trees and binary search.",
    "analogy": "A catalog index page points you to a shelf page. The index contains route labels. The shelf pages contain the actual records.",
    "explanation": "A B-tree stores several ordered keys per node and can store records at internal nodes. In a B+ tree internal keys route searches to leaves, which hold records in order and can link to the next leaf for range scans. This exercise bulk-loads a two-level B+ tree from sorted keys. The root stores the smallest key of each leaf after the first as a separator. Point lookup chooses the rightmost leaf whose first key is at most the query. The final leaf may be partially filled in this simplified model.",
    "invariant": "Each leaf contains a disjoint consecutive key range. A separator belongs to the range to its right. The selected leaf is the only candidate that can contain the query key.",
    "pseudocode": "split the sorted records into leaf pages of capacity b\nstore the first key of every leaf as an index\nfor query x:\n  choose the last page whose first key ≤ x\n  binary-search that page; print its index if found",
    "time": "O(n+q(log(p+1)+log(b+1))) for n keys, p pages, and q lookups",
    "space": "O(n+p) for records and the page index",
    "trace": [
      [
        "Capacity 2, keys [2,4,5,8,11]",
        "Build leaves [2,4], [5,8], [11]."
      ],
      [
        "Root separators are 5 and 11",
        "Those are the first keys of pages one and two."
      ],
      [
        "Query 5",
        "Equality goes to the right of separator 5. Find the record on page one."
      ],
      [
        "Query 10",
        "It still routes to page one. The leaf search reports missing."
      ]
    ],
    "misconception": "Finding a matching separator in a B+ tree does not finish a record lookup. It still routes to a leaf.",
    "debug": "Query a key equal to a separator, a gap between two keys, and a key below the minimum.",
    "fill": "Which comparison sends a separator-equal key to its owning leaf?",
    "edgeCases": [
      "The final page can contain fewer than b records.",
      "A key below every page minimum is missing.",
      "Capacity one gives one key per leaf."
    ],
    "revision": "Why are linked leaves useful for returning a whole key range?",
    "further": "Support more than one internal level, balanced page occupancy and splitting on insertion.",
    "quiz": {
      "question": "Where are record values stored in this B+ tree?",
      "answers": [
        "Only in leaves",
        "Only in the root",
        "Only in separator slots"
      ],
      "correct": 0,
      "feedback": "The root stores routing keys. Search continues to whichever leaf may contain the record."
    },
    "practice": {
      "title": "Locate records by index page",
      "description": "Bulk-load sorted distinct keys into leaf pages and locate the page containing each queried key.",
      "format": "Read n q b, n sorted keys, and q queries. Print the zero-based leaf index for each match or −1.",
      "constraints": "1 ≤ n ≤ 350, 0 ≤ q ≤ 350, 1 ≤ b ≤ 350, and |key| ≤ 10⁶.",
      "input": "5 4 2\n2 4 5 8 11\n5 10 11 2\n",
      "output": "1\n-1\n2\n0\n",
      "hints": [
        "Search page minima for the last one at most the query.",
        "Check the record inside that page after routing."
      ]
    },
    code: {
      c: `#include <stdio.h>
int main(void) {
    int n,q,b,keys[350],minima[350];
    if(scanf("%d%d%d",&n,&q,&b)!=3) return 0;
    for(int i=0;i<n;i++) scanf("%d",&keys[i]);
    int pages=(n+b-1)/b;
    for(int i=0;i<pages;i++) minima[i]=keys[i*b];
    while(q--){
        int x,l=0,r=pages;
        scanf("%d",&x);
        while(l<r){int mid=(l+r)/2;if(minima[mid]<=x) l=mid+1;else r=mid;}
        int p=l-1;
        if(p<0){puts("-1");continue;}
        l=p*b;r=l+b<n?l+b:n;
        int end=r;
        while(l<r){int mid=(l+r)/2;if(keys[mid]<x) l=mid+1;else r=mid;}
        printf("%d\\n",l<end && keys[l]==x?p:-1);
    }
    return 0;
}`,
      python: `from bisect import bisect_left, bisect_right
import sys
n, q, b, *values = map(int, sys.stdin.read().split())
keys = values[:n]
minima = keys[::b]
for x in values[n:]:
    page = bisect_right(minima, x) - 1
    if page < 0:
        print(-1)
        continue
    end = min(n, (page + 1) * b)
    i = bisect_left(keys, x, page * b, end)
    print(page if i < end and keys[i] == x else -1)`,
      java: `import java.util.Arrays;
import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        var in=new Scanner(System.in);
        int n=in.nextInt(), q=in.nextInt(), b=in.nextInt();
        int[] keys=new int[n], minima=new int[(n+b-1)/b];
        for(int i=0;i<n;i++) keys[i]=in.nextInt();
        for(int i=0;i<minima.length;i++) minima[i]=keys[i*b];
        for(int i=0;i<q;i++){
            int x=in.nextInt(), page=Arrays.binarySearch(minima,x);
            if(page<0) page=-page-2;
            int first=page*b, end=Math.min(n,first+b);
            System.out.println(page>=0 && Arrays.binarySearch(keys,first,end,x)>=0?page:-1);
        }
    }
}`,
    },
  }
]);
