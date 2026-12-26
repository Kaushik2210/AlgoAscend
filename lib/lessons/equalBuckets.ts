import { defineTopics } from "./define.ts";

export const equalBuckets = defineTopics([{
  id:"equal-buckets",stage:9,minutes:19,
  title:"Equal-sum groups with bitmask DP",
  objective:"Partition all items into k equal groups by tracking just the used items and one open group.",
  prerequisites:"Subset masks, remainders and reachability DP.",
  analogy:"Pack boxes of identical capacity. Seal each box the moment it fills, then start the next. A list of everything packed tells you how full the open box must be.",
  explanation:"Reject a total that is not divisible by k. Set capacity to total divided by k. For each reachable mask, store the current fill. Add an unused item only when it fits. Reaching capacity resets the fill to zero. Use −1 for impossible states so a just-completed group remains distinguishable.",
  invariant:"All valid histories for a mask have packed the same total. Their open fill is that sum modulo capacity, so future choices are identical. A legal partition can always be processed group by group. Conversely, a reachable full mask has packed k times capacity without overfilling, so it has completed exactly k groups.",
  pseudocode:"fill[0] = 0, other states = −1\nfor each reachable mask:\n  for each unused item i:\n    next = fill[mask] + weight[i]\n    if next ≤ capacity:\n      fill[mask with i] = next modulo capacity\nreturn fill[full] == 0",
  time:"O(n × 2ⁿ) for n possible additions per mask",
  space:"O(2ⁿ) for the reachable fills",
  trace:[
    ["Start · capacity four","The items weigh 1, 2, 3 and 2. Two groups must each weigh four. Read a mask by joining the two row bits and two column bits. The rightmost bit selects the first item."],
    ["Masks 0001 and 0101 · seal a group","Take the 1 and then the 3. Mask 0101 has fill zero. In contrast, 0110 selects weights 2 and 3, which cannot form a full group or fit together. An X marks an impossible mask."],
    ["Mask 0111 · two in the next group","Starting from 0101, add the first 2. The fill becomes two. Only the final 2 remains. Pin the bottom-right cell for mask 1111."],
    ["Full mask · zero means success","Add the last 2. Four resets to zero, so both groups are complete. Another valid order starts with the two 2s at mask 1010."],
  ],
  misconception:"A zero fill is a reachable state at a group boundary. Using it for an unreachable mask could create a false solution.",
  debug:"Try 2, 2, 2 with two groups. The total divides evenly, but no pair can fill a capacity of three.",
  fill:"Why can two legal packing orders for the same mask never leave different open fills?",
  edgeCases:["With k = 1 every item fits into a single group.","Duplicate weights still have separate bits.","A weight larger than capacity can never be placed."],
  revision:"Replace both 2s by 1 and 3. Find two different ways to reach the full mask.",
  further:"Record the previous mask and last item at each first discovery to print the groups.",
  quiz:{question:"Capacity is 5 and a reachable mask has packed weight 12. What is the open fill?",answers:["0","2","3"],correct:1,feedback:"Two full groups account for ten. The remainder is two."},
  practice:{
    title:"Pack equal groups",
    description:"Partition all positive weights into exactly k nonempty groups with identical sums. Each item must be used once.",
    format:"Read n k followed by n weights. Print YES if a partition exists, otherwise NO.",
    constraints:"1 ≤ k ≤ n ≤ 16. Weights are integers from 1 through 10000.",
    input:"4 2\n1 2 3 2\n",output:"YES\n",
    hints:["Check total divisibility before computing the capacity.","Use the selected sum modulo capacity for a reachable mask. Never allow an addition to cross the boundary."],
  },
  code:{
    c:String.raw`#include <stdio.h>
static int fill[1<<16];
int main(void) {
    int n, k, a[16], total = 0;
    if (scanf("%d%d",&n,&k) != 2) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d",&a[i]) != 1) return 1;
        total += a[i];
    }
    if (total%k) { puts("NO"); return 0; }
    int cap = total/k, size = 1<<n;
    for (int m = 1; m < size; m++) fill[m] = -1;
    for (int m = 0; m < size; m++) if (fill[m] >= 0) {
        for (int i = 0; i < n; i++) {
            int bit = 1<<i, next = fill[m]+a[i];
            if (!(m&bit) && next <= cap) fill[m|bit] = next%cap;
        }
    }
    puts(fill[size-1] == 0 ? "YES" : "NO");
    return 0;
}`,
    python:String.raw`import sys

n, k, *a = map(int,sys.stdin.read().split())
total = sum(a)
if total % k:
    print("NO")
    sys.exit()
cap = total//k
fill = [-1]*(1<<n)
fill[0] = 0
for mask in range(1<<n):
    if fill[mask] < 0:
        continue
    for i, weight in enumerate(a):
        bit = 1<<i
        new = fill[mask]+weight
        if not mask & bit and new <= cap:
            fill[mask|bit] = new % cap
print("YES" if fill[-1] == 0 else "NO")`,
    java:String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt(), k = in.nextInt(), total = 0;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            total += a[i];
        }
        if (total%k != 0) { System.out.println("NO"); return; }
        int cap = total/k;
        int[] fill = new int[1<<n];
        Arrays.fill(fill,-1);
        fill[0] = 0;
        for (int m = 0; m < fill.length; m++) if (fill[m] >= 0) {
            for (int i = 0; i < n; i++) {
                int bit = 1<<i, next = fill[m]+a[i];
                if ((m&bit) == 0 && next <= cap) fill[m|bit] = next%cap;
            }
        }
        System.out.println(fill[fill.length-1] == 0 ? "YES" : "NO");
    }
}`,
  },
}]);
