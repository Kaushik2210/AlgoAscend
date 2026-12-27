// Supplementary judge fixtures, imported only by the server and tests.
export const lessonCases: Record<string, {stdin: string; expected: string}[]> = {
  "two-cursors-practice": [
    {stdin:"0\n",expected:"0\n"},
    {stdin:"90\n",expected:"0\n"},
    {stdin:"555\n",expected:"4\n"},
    {stdin:"0919\n",expected:"1\n"},
    {stdin:"1234\n",expected:"4\n"},
    {stdin:"450\n",expected:"6\n"},
  ],
  "divisible-grid-routes-practice": [
    {stdin:"1 1 5\n0\n",expected:"1\n"},
    {stdin:"1 1 3\n5\n",expected:"0\n"},
    {stdin:"1 4 3\n1 2 3 3\n",expected:"1\n"},
    {stdin:"2 2 2\n1 2\n3 1\n",expected:"1\n"},
    {stdin:"3 3 1\n1 2 3\n4 5 6\n7 8 9\n",expected:"6\n"},
    {stdin:"2 3 4\n0 0 0\n0 0 0\n",expected:"3\n"},
  ],
  "cancel-broadcast-practice": [
    {stdin:"1 0 1\n0\n",expected:"0\n"},
    {stdin:"4 0 3\n3 1 2\n",expected:"1\n"},
    {stdin:"3 2 2\n2 0\n0 1\n1 2\n",expected:"0\n"},
    {stdin:"5 3 2\n0 4\n0 1\n2 3\n3 4\n",expected:"4\n"},
    {stdin:"4 2 2\n3 1\n0 1\n2 3\n",expected:"1\n"},
    {stdin:"6 4 3\n5 3 0\n0 1\n1 2\n2 3\n3 4\n",expected:"5\n"},
  ],
  "tree-pickup-practice": [
    {stdin:"1 0\n1\n",expected:"0\n"},
    {stdin:"2 1\n1 1\n0 1\n",expected:"0\n"},
    {stdin:"3 0\n1 0 1\n0 1\n1 2\n",expected:"4\n"},
    {stdin:"4 0\n0 0 0 0\n0 1\n1 2\n2 3\n",expected:"0\n"},
    {stdin:"5 1\n0 1 1 1 1\n0 1\n0 2\n0 3\n0 4\n",expected:"0\n"},
    {stdin:"6 1\n1 0 0 1 0 0\n0 1\n1 2\n2 3\n2 4\n4 5\n",expected:"2\n"},
  ],
  "merge-k-piles-practice": [
    {stdin:"1 4\n8\n",expected:"0\n"},
    {stdin:"4 3\n3 2 4 1\n",expected:"-1\n"},
    {stdin:"4 2\n3 2 4 1\n",expected:"20\n"},
    {stdin:"3 3\n4 5 6\n",expected:"15\n"},
    {stdin:"7 4\n1 1 1 1 1 1 1\n",expected:"11\n"},
    {stdin:"7 3\n1 1 1 1 1 1 1\n",expected:"13\n"},
  ],
  "unbounded-distances-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"1 1\n0 0 -1\n",expected:"-INF\n"},
    {stdin:"3 2\n0 1 -5\n2 2 -1\n",expected:"0 -5 X\n"},
    {stdin:"3 3\n0 1 4\n1 2 1\n2 1 -1\n",expected:"0 4 5\n"},
    {stdin:"4 4\n0 1 3\n1 1 -1\n0 2 7\n1 3 1\n",expected:"0 -INF 7 -INF\n"},
    {stdin:"3 4\n0 1 4\n0 1 2\n1 0 -3\n0 2 3\n",expected:"-INF -INF -INF\n"},
  ],
  "row-mask-gardens-practice": [
    {stdin:"1 1\n#\n",expected:"1\n"},
    {stdin:"1 2\n..\n",expected:"3\n"},
    {stdin:"2 2\n..\n..\n",expected:"7\n"},
    {stdin:"2 2\n#.\n.#\n",expected:"4\n"},
    {stdin:"3 3\n...\n...\n...\n",expected:"63\n"},
    {stdin:"4 1\n.\n#\n.\n.\n",expected:"6\n"},
  ],
  "jump-tolls-practice": [
    {stdin:"1 2\n0 7\n0 0\n0 3\n",expected:"0 0\n0 21\n"},
    {stdin:"1 1\n0 1000\n0 1000000000000\n",expected:"0 1000000000000000\n"},
    {stdin:"2 1\n1 3\n0 7\n1 5\n",expected:"0 27\n"},
    {stdin:"3 1\n1 0\n2 0\n1 0\n0 8\n",expected:"2 0\n"},
    {stdin:"3 2\n2 9\n1 5\n1 3\n0 2\n2 1\n",expected:"1 12\n1 3\n"},
    {stdin:"2 1\n1 4\n0 2\n0 999999999999\n",expected:"1 2999999999998\n"},
  ],
  "scrambled-strings-practice": [
    {stdin:"A\nA\n",expected:"YES\n"},
    {stdin:"A\nB\n",expected:"NO\n"},
    {stdin:"ABCDE\nCAEBD\n",expected:"NO\n"},
    {stdin:"ABC\nBCA\n",expected:"YES\n"},
    {stdin:"AABB\nBBAA\n",expected:"YES\n"},
    {stdin:"ABCD\nBDAC\n",expected:"NO\n"},
  ],
  "switch-columns-practice": [
    {stdin:"1 2\n-3 2\n",expected:"-3\n"},
    {stdin:"2 3\n1 1 8\n1 8 8\n",expected:"2\n"},
    {stdin:"3 2\n1 5\n1 8\n3 9\n",expected:"12\n"},
    {stdin:"2 2\n-5 -1\n-9 8\n",expected:"-10\n"},
    {stdin:"3 3\n0 0 0\n0 0 0\n0 0 0\n",expected:"0\n"},
    {stdin:"2 4\n1 2 3 0\n8 9 10 1\n",expected:"2\n"},
  ],
  "prize-walk-practice": [
    {stdin:"1 0 0\n9\n",expected:"9\n"},
    {stdin:"2 1 5\n1 9\n0 1 3\n",expected:"1\n"},
    {stdin:"3 1 6\n2 3 9\n0 1 1\n",expected:"5\n"},
    {stdin:"3 3 3\n0 4 8\n0 1 1\n1 2 1\n2 0 1\n",expected:"12\n"},
    {stdin:"4 3 6\n1 3 5 7\n0 1 1\n1 2 1\n1 3 1\n",expected:"16\n"},
    {stdin:"3 2 4\n10 0 7\n0 1 1\n1 2 1\n",expected:"17\n"},
  ],
  "maximum-layers-practice": [
    {stdin:"1 0\n",expected:"1\n"},
    {stdin:"3 3\n0 1\n1 2\n2 0\n",expected:"-1\n"},
    {stdin:"4 4\n0 1\n1 2\n2 3\n3 0\n",expected:"3\n"},
    {stdin:"5 3\n0 1\n1 2\n3 4\n",expected:"5\n"},
    {stdin:"6 4\n0 1\n2 3\n3 4\n4 2\n",expected:"-1\n"},
    {stdin:"5 0\n",expected:"5\n"},
  ],
  "equal-buckets-practice": [
    {stdin:"1 1\n7\n",expected:"YES\n"},
    {stdin:"3 2\n2 2 2\n",expected:"NO\n"},
    {stdin:"4 3\n1 1 1 2\n",expected:"NO\n"},
    {stdin:"4 2\n1 1 1 5\n",expected:"NO\n"},
    {stdin:"4 4\n3 3 3 3\n",expected:"YES\n"},
    {stdin:"7 4\n4 3 2 3 5 2 1\n",expected:"YES\n"},
  ],
  "downhill-routes-practice": [
    {stdin:"1 0\n",expected:"1\n"},
    {stdin:"2 0\n",expected:"0\n"},
    {stdin:"2 1\n0 1 7\n",expected:"1\n"},
    {stdin:"3 3\n0 2 2\n0 1 1\n1 2 2\n",expected:"1\n"},
    {stdin:"3 3\n0 2 9\n0 1 2\n1 2 2\n",expected:"2\n"},
    {stdin:"4 5\n0 1 1\n0 2 1\n1 2 1\n1 3 1\n2 3 1\n",expected:"2\n"},
  ],
  "distinct-palindromes-practice": [
    {stdin:"A\n",expected:"1\n"},
    {stdin:"AAAA\n",expected:"4\n"},
    {stdin:"ABCD\n",expected:"4\n"},
    {stdin:"ABA\n",expected:"4\n"},
    {stdin:"ABABA\n",expected:"9\n"},
    {stdin:"ABCDABCD\n",expected:"20\n"},
  ],
  "retrograde-games-practice": [
    {stdin:"1 0\n",expected:"L\n"},
    {stdin:"1 1\n0 0\n",expected:"D\n"},
    {stdin:"4 3\n0 1\n1 2\n2 3\n",expected:"WLWL\n"},
    {stdin:"3 3\n0 1\n1 0\n1 2\n",expected:"LWL\n"},
    {stdin:"3 4\n0 1\n0 1\n1 2\n1 2\n",expected:"LWL\n"},
    {stdin:"4 4\n0 1\n0 2\n1 1\n2 3\n",expected:"DDWL\n"},
  ],
  "end-multipliers-practice": [
    {stdin:"1 1\n1000000\n1000000\n",expected:"1000000000000\n"},
    {stdin:"3 2\n1 2 3\n3 2\n",expected:"13\n"},
    {stdin:"3 2\n-1 -2 -3\n1 1\n",expected:"-3\n"},
    {stdin:"3 2\n1 100 2\n-1 3\n",expected:"299\n"},
    {stdin:"2 2\n1 3\n-2 -1\n",expected:"-5\n"},
    {stdin:"3 3\n0 -2 3\n0 -2 5\n",expected:"19\n"},
  ],
  "rotating-dial-practice": [
    {stdin:"A\nAAA\n",expected:"3\n"},
    {stdin:"AB\nC\n",expected:"-1\n"},
    {stdin:"ABCDE\nE\n",expected:"2\n"},
    {stdin:"ABC\nBCC\n",expected:"5\n"},
    {stdin:"ABA\nAAA\n",expected:"3\n"},
    {stdin:"ABCDE\nCEB\n",expected:"9\n"},
  ],
  "outrun-the-fire-practice": [
    {stdin:"2 1 0\n0 1 0\n",expected:"1\n"},
    {stdin:"3 2 1\n1\n0 2 0\n1 2 0\n",expected:"-1\n"},
    {stdin:"3 2 1\n1\n0 2 1\n1 2 1\n",expected:"1\n"},
    {stdin:"2 1 1\n0\n0 1 1\n",expected:"-1\n"},
    {stdin:"4 2 0\n0 1 0\n2 3 0\n",expected:"-1\n"},
    {stdin:"5 4 2\n2 3\n0 1 0\n1 4 0\n2 1 1\n3 4 0\n",expected:"-1\n"},
  ],
  "forced-road-mst-practice": [
    {stdin:"2 1\n0 1 0\n",expected:"0\n"},
    {stdin:"2 2\n0 1 6\n1 0 1\n",expected:"6 1\n"},
    {stdin:"3 3\n0 1 3\n1 2 3\n2 0 3\n",expected:"6 6 6\n"},
    {stdin:"4 3\n3 0 1\n0 2 9\n2 1 2\n",expected:"12 12 12\n"},
    {stdin:"4 4\n0 1 9\n1 2 3\n2 3 2\n1 3 5\n",expected:"14 14 14 16\n"},
    {stdin:"3 4\n0 1 0\n1 2 0\n2 0 5\n0 2 0\n",expected:"0 0 5 0\n"},
  ],
  "delayed-removals-practice": [
    {stdin:"Z\n",expected:"1\n"},
    {stdin:"ABCD\n",expected:"4\n"},
    {stdin:"AAAAA\n",expected:"25\n"},
    {stdin:"ABBA\n",expected:"8\n"},
    {stdin:"ABABA\n",expected:"11\n"},
    {stdin:"ABCCCBADA\n",expected:"23\n"},
  ],
  "tree-path-loads-practice": [
    {stdin:"2 0\n0 1\n",expected:"0\n"},
    {stdin:"2 2\n1 0\n0 1\n1 0\n",expected:"2\n"},
    {stdin:"3 1\n0 1\n1 2\n2 2\n",expected:"0 0\n"},
    {stdin:"4 2\n2 3\n1 2\n0 1\n3 0\n1 3\n",expected:"2 2 1\n"},
    {stdin:"4 3\n0 1\n0 2\n0 3\n1 2\n1 3\n0 1\n",expected:"3 1 1\n"},
    {stdin:"5 2\n3 2\n2 1\n4 3\n1 0\n4 2\n3 1\n",expected:"2 1 1 0\n"},
  ],
  "permutation-ranks-practice": [
    {stdin:"<\n",expected:"1\n"},
    {stdin:">\n",expected:"1\n"},
    {stdin:"<<<<<\n",expected:"1\n"},
    {stdin:"><\n",expected:"2\n"},
    {stdin:"<<>>\n",expected:"6\n"},
    {stdin:"><><><\n",expected:"272\n"},
  ],
  "incremental-apsp-practice": [
    {stdin:"2 0 1\n1 0 1 0 1\n",expected:"-1\n"},
    {stdin:"2 1 2\n0 1 2\n0 1 5 0 1\n0 1 0 0 1\n",expected:"2\n0\n"},
    {stdin:"3 0 2\n0 1 4 0 2\n1 2 3 0 2\n",expected:"-1\n7\n"},
    {stdin:"3 2 1\n0 1 1\n0 1 8\n1 2 0 0 2\n",expected:"1\n"},
    {stdin:"2 0 1\n0 1 6 1 1\n",expected:"0\n"},
    {stdin:"4 3 2\n0 1 4\n2 3 5\n3 0 2\n1 2 3 0 3\n0 2 0 3 2\n",expected:"12\n2\n"},
  ],
  "solid-rectangles-practice": [
    {stdin:"1 1\n0\n",expected:"0\n"},
    {stdin:"1 1\n1\n",expected:"1\n"},
    {stdin:"2 2\n11\n11\n",expected:"9\n"},
    {stdin:"1 5\n11011\n",expected:"6\n"},
    {stdin:"4 1\n1\n1\n0\n1\n",expected:"4\n"},
    {stdin:"2 3\n010\n111\n",expected:"8\n"},
  ],
  "increasing-swap-cost-practice": [
    {stdin:"1\n-2 7 9\n",expected:"0\n"},
    {stdin:"2\n1 5 2\n5 2 0\n",expected:"-1\n"},
    {stdin:"2\n0 8 2\n9 1 7\n",expected:"2\n"},
    {stdin:"2\n0 8 6\n9 1 0\n",expected:"0\n"},
    {stdin:"3\n1 5 8\n2 6 7\n3 7 3\n",expected:"0\n"},
    {stdin:"4\n1 1 5\n3 2 6\n5 3 7\n4 7 20\n",expected:"13\n"},
  ],
  "tree-distance-pairs-practice": [
    {stdin:"1 1\n",expected:"0\n"},
    {stdin:"4 1\n0 1\n1 2\n2 3\n",expected:"3\n"},
    {stdin:"5 2\n0 1\n0 2\n0 3\n0 4\n",expected:"6\n"},
    {stdin:"5 3\n0 1\n0 2\n0 3\n3 4\n",expected:"2\n"},
    {stdin:"4 4\n0 1\n1 2\n2 3\n",expected:"0\n"},
    {stdin:"6 2\n0 1\n1 2\n2 3\n3 4\n3 5\n",expected:"5\n"},
  ],
  "forbidden-turns-practice": [
    {stdin:"2 0 0\n",expected:"-1\n"},
    {stdin:"2 1 0\n0 1\n",expected:"1\n"},
    {stdin:"3 2 1\n0 1\n1 2\n0 1 2\n",expected:"-1\n"},
    {stdin:"4 4 1\n0 1\n1 3\n1 2\n2 1\n0 1 3\n",expected:"4\n"},
    {stdin:"3 2 1\n0 1\n1 2\n2 1 0\n",expected:"2\n"},
    {stdin:"4 4 2\n0 1\n1 3\n0 2\n2 3\n0 1 3\n0 2 3\n",expected:"-1\n"},
  ],
  "optimal-chain-count-practice": [
    {stdin:"1\n2 3\n",expected:"0 1\n"},
    {stdin:"2\n10000 10000 10000\n",expected:"1000000000000 1\n"},
    {stdin:"3\n10 1 10 1\n",expected:"20 1\n"},
    {stdin:"3\n1 10 1 10\n",expected:"20 1\n"},
    {stdin:"3\n2 2 2 2\n",expected:"16 2\n"},
    {stdin:"5\n1 1 1 1 1 1\n",expected:"4 14\n"},
  ],
  "complement-bfs-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"4 0\n",expected:"0 1 1 1\n"},
    {stdin:"3 2\n0 1\n0 2\n",expected:"0 -1 -1\n"},
    {stdin:"4 2\n1 0\n2 0\n",expected:"0 2 2 1\n"},
    {stdin:"3 3\n0 1\n1 2\n0 2\n",expected:"0 -1 -1\n"},
    {stdin:"5 4\n0 1\n1 2\n1 3\n1 4\n",expected:"0 -1 1 1 1\n"},
  ],
  "playlist-cooldown-practice": [
    {stdin:"1 4 0\n",expected:"1\n"},
    {stdin:"2 5 1\n",expected:"2\n"},
    {stdin:"3 2 0\n",expected:"0\n"},
    {stdin:"3 3 2\n",expected:"6\n"},
    {stdin:"3 4 0\n",expected:"36\n"},
    {stdin:"4 5 2\n",expected:"72\n"},
  ],
  "tree-eccentricities-practice": [
    {stdin:"1\n",expected:"0\n"},
    {stdin:"2\n0 1\n",expected:"1 1\n"},
    {stdin:"4\n1 0\n1 2\n1 3\n",expected:"2 1 2 2\n"},
    {stdin:"5\n0 1\n1 2\n2 3\n3 4\n",expected:"4 3 2 3 4\n"},
    {stdin:"5\n0 1\n0 2\n0 3\n0 4\n",expected:"1 2 2 2 2\n"},
    {stdin:"6\n0 1\n1 2\n2 3\n3 4\n3 5\n",expected:"4 3 2 3 4 4\n"},
  ],
  "equal-towers-practice": [
    {stdin:"1\n7\n",expected:"0\n"},
    {stdin:"2\n2 3\n",expected:"0\n"},
    {stdin:"4\n2 2 2 2\n",expected:"4\n"},
    {stdin:"4\n1 2 3 9\n",expected:"3\n"},
    {stdin:"6\n1 2 3 4 5 6\n",expected:"10\n"},
    {stdin:"5\n3 3 4 4 10\n",expected:"10\n"},
  ],
  "nonempty-dot-product-practice": [
    {stdin:"1 1\n-2\n5\n",expected:"-10\n"},
    {stdin:"2 2\n-4 -1\n2 7\n",expected:"-2\n"},
    {stdin:"2 3\n1 0\n-2 -4 -9\n",expected:"0\n"},
    {stdin:"3 1\n-3 1 5\n-4\n",expected:"12\n"},
    {stdin:"2 2\n-1 5\n5 -1\n",expected:"25\n"},
    {stdin:"4 3\n1 2 3 4\n2 3 4\n",expected:"29\n"},
  ],
  "finite-route-count-practice": [
    {stdin:"3 2\n0 1\n1 1\n",expected:"0\n"},
    {stdin:"3 3\n0 1\n1 1\n1 2\n",expected:"INFINITE\n"},
    {stdin:"4 4\n0 3\n1 2\n2 1\n2 3\n",expected:"1\n"},
    {stdin:"3 5\n0 1\n0 1\n1 2\n1 2\n0 2\n",expected:"5\n"},
    {stdin:"2 2\n0 1\n1 0\n",expected:"INFINITE\n"},
    {stdin:"4 4\n0 1\n1 3\n0 2\n2 3\n",expected:"2\n"},
  ],
  "subdivided-roads-practice": [
    {stdin:"1 0 0\n",expected:"1\n"},
    {stdin:"2 1 2\n0 1 10\n",expected:"3\n"},
    {stdin:"3 2 0\n0 1 0\n1 2 0\n",expected:"1\n"},
    {stdin:"4 2 8\n0 1 2\n2 3 6\n",expected:"4\n"},
    {stdin:"2 2 2\n0 1 0\n1 0 6\n",expected:"5\n"},
    {stdin:"3 3 2\n0 1 1\n0 2 0\n1 2 3\n",expected:"5\n"},
  ],
  "inversion-distribution-practice": [
    {stdin:"1 0\n",expected:"1\n"},
    {stdin:"3 4\n",expected:"0\n"},
    {stdin:"5 10\n",expected:"1\n"},
    {stdin:"4 3\n",expected:"6\n"},
    {stdin:"6 1\n",expected:"5\n"},
    {stdin:"5 5\n",expected:"22\n"},
  ],
  "alternating-vertex-cover-practice": [
    {stdin:"1 1 0 0\n",expected:"0 0\n"},
    {stdin:"2 2 2 2\n0 1\n1 0\n0 1\n1 0\n",expected:"11 00\n"},
    {stdin:"2 1 2 1\n0 0\n1 0\n1 0\n",expected:"00 1\n"},
    {stdin:"3 2 4 2\n0 0\n1 0\n1 1\n2 1\n0 0\n1 1\n",expected:"000 11\n"},
    {stdin:"1 3 2 1\n0 1\n0 2\n0 2\n",expected:"1 000\n"},
    {stdin:"3 3 1 1\n1 2\n1 2\n",expected:"010 000\n"},
  ],
  "interval-overprinting-practice": [
    {stdin:"x\n",expected:"1\n"},
    {stdin:"aaaa\n",expected:"1\n"},
    {stdin:"abcde\n",expected:"5\n"},
    {stdin:"aabaa\n",expected:"2\n"},
    {stdin:"ababa\n",expected:"3\n"},
    {stdin:"abcba\n",expected:"3\n"},
  ],
  "shortest-route-edges-practice": [
    {stdin:"2 3\n0 1 4\n0 1 4\n0 1 6\n",expected:"110\n"},
    {stdin:"3 2\n0 1 1\n2 1 1\n",expected:"00\n"},
    {stdin:"3 4\n0 1 2\n1 0 1\n1 2 3\n0 2 5\n",expected:"1011\n"},
    {stdin:"4 3\n0 3 9\n0 1 1\n2 3 2\n",expected:"100\n"},
    {stdin:"2 1\n0 1 10000\n",expected:"1\n"},
    {stdin:"4 5\n0 1 1\n1 3 3\n0 2 2\n2 3 2\n1 2 1\n",expected:"11111\n"},
  ],
  "exact-color-runs-practice": [
    {stdin:"1 1\n8 2\n",expected:"2\n"},
    {stdin:"3 1\n1 9\n9 1\n1 9\n",expected:"11\n"},
    {stdin:"3 3\n9 1\n1 9\n9 1\n",expected:"3\n"},
    {stdin:"2 2\n0 9\n0 7\n",expected:"7\n"},
    {stdin:"4 3\n0 0\n0 0\n0 0\n0 0\n",expected:"0\n"},
    {stdin:"4 2\n0 8\n8 0\n0 8\n8 0\n",expected:"8\n"},
  ],
  "profitable-plans-practice": [
    {stdin:"1 0 0\n1 1\n",expected:"1\n"},
    {stdin:"2 3 0\n1 0\n2 0\n",expected:"4\n"},
    {stdin:"1 4 2\n2 1\n",expected:"0\n"},
    {stdin:"3 2 2\n1 2\n1 2\n1 2\n",expected:"6\n"},
    {stdin:"3 4 3\n1 7\n2 0\n4 3\n",expected:"3\n"},
    {stdin:"2 2 3\n3 9\n2 3\n",expected:"1\n"},
  ],
  "color-path-score-practice": [
    {stdin:"1 0\nz\n",expected:"1\n"},
    {stdin:"1 1\na\n0 0\n",expected:"-1\n"},
    {stdin:"5 4\naaabb\n0 1\n1 2\n3 4\n4 3\n",expected:"-1\n"},
    {stdin:"4 4\naaaa\n0 1\n0 2\n1 3\n2 3\n",expected:"3\n"},
    {stdin:"5 4\nabcde\n4 2\n2 1\n1 3\n3 0\n",expected:"1\n"},
    {stdin:"6 5\nbbaaaa\n0 1\n1 4\n2 3\n3 4\n4 5\n",expected:"4\n"},
  ],
  "safest-crossing-practice": [
    {stdin:"2 1 1\n0\n0 1\n",expected:"0\n"},
    {stdin:"4 3 1\n2\n0 1\n1 2\n2 3\n",expected:"0\n"},
    {stdin:"3 3 1\n1\n0 1\n0 2\n1 2\n",expected:"1\n"},
    {stdin:"5 5 2\n1 3\n0 1\n1 4\n0 2\n2 4\n1 3\n",expected:"1\n"},
    {stdin:"6 5 1\n4\n0 1\n1 5\n1 2\n2 3\n3 4\n",expected:"3\n"},
    {stdin:"4 4 2\n2 3\n0 1\n1 2\n1 3\n0 3\n",expected:"0\n"},
  ],
  "bounded-distributions-practice": [
    {stdin:"3 0\n0 0 0\n",expected:"1\n"},
    {stdin:"2 6\n2 3\n",expected:"0\n"},
    {stdin:"3 4\n0 2 2\n",expected:"1\n"},
    {stdin:"4 2\n1 1 1 1\n",expected:"6\n"},
    {stdin:"3 4\n4 5 7\n",expected:"15\n"},
    {stdin:"4 5\n1 2 0 4\n",expected:"5\n"},
  ],
  "directed-tree-roots-practice": [
    {stdin:"1\n",expected:"0\n"},
    {stdin:"2\n1 0\n",expected:"1 0\n"},
    {stdin:"3\n0 1\n1 2\n",expected:"0 1 2\n"},
    {stdin:"4\n1 0\n2 0\n3 0\n",expected:"3 2 2 2\n"},
    {stdin:"4\n0 1\n0 2\n0 3\n",expected:"0 1 1 1\n"},
    {stdin:"5\n3 1\n1 0\n3 4\n2 1\n",expected:"3 2 1 1 2\n"},
  ],
  "palindromic-index-sets-practice": [
    {stdin:"z\n",expected:"1\n"},
    {stdin:"abcde\n",expected:"5\n"},
    {stdin:"aaaa\n",expected:"15\n"},
    {stdin:"aba\n",expected:"5\n"},
    {stdin:"aabb\n",expected:"6\n"},
    {stdin:"abcba\n",expected:"13\n"},
  ],
  "k-core-peeling-practice": [
    {stdin:"1 0 0\n",expected:"1\n"},
    {stdin:"4 3 2\n0 1\n1 2\n2 3\n",expected:"0\n"},
    {stdin:"6 6 2\n0 1\n1 2\n2 0\n3 4\n4 5\n5 3\n",expected:"6\n"},
    {stdin:"5 3 1\n0 1\n0 2\n0 3\n",expected:"4\n"},
    {stdin:"4 6 3\n0 1\n0 2\n0 3\n1 2\n1 3\n2 3\n",expected:"4\n"},
    {stdin:"4 5 3\n0 1\n0 2\n0 3\n1 2\n2 3\n",expected:"0\n"},
  ],
  "disjoint-segment-sum-practice": [
    {stdin:"1 1\n-9\n",expected:"-9\n"},
    {stdin:"4 2\n-4 -2 -7 -1\n",expected:"-3\n"},
    {stdin:"3 3\n5 -2 6\n",expected:"9\n"},
    {stdin:"5 1\n-3 4 -1 5 -8\n",expected:"8\n"},
    {stdin:"4 2\n1 1 1 1\n",expected:"4\n"},
    {stdin:"5 3\n10 -100 10 -100 10\n",expected:"30\n"},
  ],
  "line-break-cost-practice": [
    {stdin:"1 10\n1\n",expected:"0\n"},
    {stdin:"3 5\n1 1 1\n",expected:"0\n"},
    {stdin:"3 4\n4 4 4\n",expected:"0\n"},
    {stdin:"3 5\n3 2 3\n",expected:"13\n"},
    {stdin:"5 3\n1 1 1 1 1\n",expected:"0\n"},
    {stdin:"4 10\n6 6 6 6\n",expected:"48\n"},
  ],
  "bus-transfers-practice": [
    {stdin:"0 2 2\n",expected:"0\n"},
    {stdin:"0 2 3\n",expected:"-1\n"},
    {stdin:"2 5 1\n3 1 2 5\n2 2 4\n",expected:"1\n"},
    {stdin:"2 1 6\n2 1 3\n2 4 6\n",expected:"-1\n"},
    {stdin:"3 1 9\n2 1 2\n2 1 3\n2 3 9\n",expected:"2\n"},
    {stdin:"4 0 5\n2 0 2\n3 2 3 4\n2 3 5\n2 0 5\n",expected:"1\n"},
  ],
  "route-before-deadline-practice": [
    {stdin:"1 0 0\n",expected:"0\n"},
    {stdin:"2 1 2\n0 1 3 1\n",expected:"-1\n"},
    {stdin:"2 2 3\n0 1 2 9\n0 1 3 0\n",expected:"0\n"},
    {stdin:"3 3 7\n0 1 3 2\n1 0 1 0\n1 2 3 5\n",expected:"7\n"},
    {stdin:"3 3 4\n0 1 2 1\n1 2 2 1\n0 2 1 5\n",expected:"2\n"},
    {stdin:"4 2 10\n1 0 1 2\n1 3 2 2\n",expected:"-1\n"},
  ],
  "shortest-common-supersequence-practice": [
    {stdin:"a\na\n",expected:"a\n"},
    {stdin:"a\nb\n",expected:"ab\n"},
    {stdin:"ba\nab\n",expected:"aba\n"},
    {stdin:"aaa\naa\n",expected:"aaa\n"},
    {stdin:"abc\nac\n",expected:"abc\n"},
    {stdin:"cab\nabc\n",expected:"cabc\n"},
  ],
  "two-way-bridges-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"3 1\n0 1\n",expected:"-1\n"},
    {stdin:"3 3\n0 1\n1 2\n2 0\n",expected:"0\n"},
    {stdin:"4 3\n0 1\n1 2\n1 3\n",expected:"3\n"},
    {stdin:"2 2\n0 1\n0 1\n",expected:"0\n"},
    {stdin:"5 6\n0 1\n1 2\n2 0\n2 3\n3 4\n4 2\n",expected:"0\n"},
  ],
  "distinct-subsequence-strings-practice": [
    {stdin:"z\n",expected:"1\n"},
    {stdin:"aaaaa\n",expected:"5\n"},
    {stdin:"aba\n",expected:"6\n"},
    {stdin:"abc\n",expected:"7\n"},
    {stdin:"abab\n",expected:"11\n"},
    {stdin:"aabb\n",expected:"8\n"},
  ],
  "unique-spanning-tree-practice": [
    {stdin:"1 0\n",expected:"UNIQUE\n"},
    {stdin:"3 1\n1 2 0\n",expected:"IMPOSSIBLE\n"},
    {stdin:"3 2\n0 1 5\n1 2 5\n",expected:"UNIQUE\n"},
    {stdin:"2 2\n0 1 0\n0 1 0\n",expected:"MULTIPLE\n"},
    {stdin:"3 3\n0 1 1\n0 2 3\n1 2 2\n",expected:"UNIQUE\n"},
    {stdin:"4 4\n0 1 1\n1 2 1\n2 0 1\n2 3 4\n",expected:"MULTIPLE\n"},
  ],
  "limited-trades-practice": [
    {stdin:"1 1\n8\n",expected:"0\n"},
    {stdin:"4 0\n2 8 4 10\n",expected:"0\n"},
    {stdin:"5 2\n9 7 4 3 1\n",expected:"0\n"},
    {stdin:"5 1\n2 6 1 3 6\n",expected:"5\n"},
    {stdin:"6 3\n0 9 0 9 0 9\n",expected:"27\n"},
    {stdin:"6 2\n1 3 2 8 4 9\n",expected:"12\n"},
  ],
  "one-mismatch-window-practice": [
    {stdin:"a\nb\n",expected:"1\n"},
    {stdin:"aaaa\nbbbb\n",expected:"1\n"},
    {stdin:"abc\nabc\n",expected:"3\n"},
    {stdin:"zzabc\naxcyy\n",expected:"3\n"},
    {stdin:"abcde\naxcye\n",expected:"3\n"},
    {stdin:"aaab\na\n",expected:"1\n"},
  ],
  "visit-every-station-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"2 0\n",expected:"-1\n"},
    {stdin:"4 3\n0 1\n1 2\n2 3\n",expected:"3\n"},
    {stdin:"4 3\n0 1\n0 2\n0 3\n",expected:"5\n"},
    {stdin:"5 5\n0 1\n1 2\n2 3\n3 4\n4 0\n",expected:"4\n"},
    {stdin:"6 5\n0 1\n1 2\n2 3\n1 4\n4 5\n",expected:"7\n"},
  ],
  "reverse-road-route-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"3 1\n0 1\n",expected:"-1\n"},
    {stdin:"3 2\n1 0\n2 1\n",expected:"2\n"},
    {stdin:"4 4\n3 0\n0 1\n1 2\n2 3\n",expected:"0\n"},
    {stdin:"2 2\n0 1\n1 0\n",expected:"0\n"},
    {stdin:"5 5\n1 0\n1 3\n3 1\n4 3\n2 4\n",expected:"2\n"},
  ],
  "arithmetic-subsequences-practice": [
    {stdin:"2\n1 2\n",expected:"0\n"},
    {stdin:"4\n7 7 7 7\n",expected:"5\n"},
    {stdin:"5\n9 7 5 3 1\n",expected:"7\n"},
    {stdin:"5\n1 2 4 8 16\n",expected:"0\n"},
    {stdin:"5\n-2 -1 -1 0 1\n",expected:"6\n"},
    {stdin:"3\n-50 0 50\n",expected:"1\n"},
  ],
  "undirected-girth-practice": [
    {stdin:"1 0\n",expected:"-1\n"},
    {stdin:"4 3\n0 1\n1 2\n2 3\n",expected:"-1\n"},
    {stdin:"4 4\n0 1\n1 2\n2 3\n3 0\n",expected:"4\n"},
    {stdin:"5 5\n0 1\n1 2\n2 3\n3 4\n4 0\n",expected:"5\n"},
    {stdin:"6 4\n0 1\n3 4\n4 5\n5 3\n",expected:"3\n"},
    {stdin:"5 6\n0 1\n1 2\n2 3\n3 4\n4 0\n0 2\n",expected:"3\n"},
  ],
  "boolean-parenthesization-practice": [
    {stdin:"1\n",expected:"1\n"},
    {stdin:"0\n",expected:"0\n"},
    {stdin:"1^1\n",expected:"0\n"},
    {stdin:"1|0&0\n",expected:"1\n"},
    {stdin:"1^1^1\n",expected:"2\n"},
    {stdin:"0|0|1|0|1\n",expected:"14\n"},
  ],
  "dag-path-cover-practice": [
    {stdin:"1 0\n",expected:"1\n"},
    {stdin:"5 0\n",expected:"5\n"},
    {stdin:"4 3\n0 1\n1 2\n2 3\n",expected:"1\n"},
    {stdin:"4 3\n0 1\n0 2\n0 3\n",expected:"3\n"},
    {stdin:"5 5\n0 1\n0 2\n1 3\n2 3\n3 4\n",expected:"2\n"},
    {stdin:"6 5\n0 3\n0 4\n1 4\n1 5\n2 3\n",expected:"3\n"},
  ],
  "shift-partition-practice": [
    {stdin:"1 1\n0\n",expected:"0\n"},
    {stdin:"2 3\n1 4\n",expected:"-1\n"},
    {stdin:"5 1\n1 6 2 3 4\n",expected:"6\n"},
    {stdin:"4 4\n2 3 2 3\n",expected:"10\n"},
    {stdin:"5 3\n4 4 4 4 4\n",expected:"12\n"},
    {stdin:"6 3\n7 1 7 1 7 1\n",expected:"15\n"},
  ],
  "burst-balloons-practice": [
    {stdin:"1\n0\n",expected:"0\n"},
    {stdin:"1\n9\n",expected:"9\n"},
    {stdin:"2\n3 7\n",expected:"28\n"},
    {stdin:"3\n5 0 2\n",expected:"15\n"},
    {stdin:"4\n3 1 5 8\n",expected:"167\n"},
    {stdin:"4\n1 1 1 1\n",expected:"4\n"},
  ],
  "keys-and-doors-practice": [
    {stdin:"1 0 0\n",expected:"0\n"},
    {stdin:"2 1 0\n0 1 1\n",expected:"1\n"},
    {stdin:"3 2 1\n0 1 1\n1 2 0\n",expected:"-1\n"},
    {stdin:"4 2 2\n0 1 0\n1 3 0\n",expected:"2\n"},
    {stdin:"4 3 1\n0 1 0\n1 2 1\n2 3 1\n",expected:"3\n"},
    {stdin:"5 5 3\n0 1 0\n1 2 0\n2 3 0\n1 4 1\n2 4 1\n",expected:"5\n"},
  ],
  "shared-delivery-route-practice": [
    {stdin:"3 1\n0 2 4\n",expected:"-1\n"},
    {stdin:"3 2\n0 2 3\n1 2 8\n",expected:"11\n"},
    {stdin:"4 4\n0 1 2\n1 3 7\n1 2 1\n2 3 3\n",expected:"6\n"},
    {stdin:"4 5\n0 2 8\n0 2 1\n1 2 1\n2 3 4\n3 0 5\n",expected:"6\n"},
    {stdin:"3 3\n2 0 1\n0 1 1\n2 1 2\n",expected:"-1\n"},
    {stdin:"5 6\n0 2 3\n1 2 4\n2 4 9\n0 3 1\n1 3 10\n3 4 2\n",expected:"13\n"},
  ],
  "optimal-search-tree-practice": [
    {stdin:"1\n10000\n",expected:"10000\n"},
    {stdin:"2\n0 7\n",expected:"7\n"},
    {stdin:"3\n0 0 0\n",expected:"0\n"},
    {stdin:"4\n1 1 1 1\n",expected:"8\n"},
    {stdin:"3\n2 10 3\n",expected:"20\n"},
    {stdin:"5\n1 1 10 1 1\n",expected:"20\n"},
  ],
  "graph-dominators-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"3 2\n0 1\n1 2\n",expected:"0 1 2\n"},
    {stdin:"3 4\n0 1\n0 2\n1 2\n2 1\n",expected:"0 2\n"},
    {stdin:"4 5\n0 2\n2 1\n1 3\n1 2\n3 0\n",expected:"0 1 2 3\n"},
    {stdin:"4 6\n0 1\n0 1\n0 2\n2 3\n1 3\n3 3\n",expected:"0 3\n"},
    {stdin:"6 7\n0 1\n1 2\n1 3\n2 4\n3 4\n4 5\n5 1\n",expected:"0 1 4 5\n"},
  ],
  "wildcard-prefix-dp-practice": [
    {stdin:"ac\na*c\n",expected:"YES\n"},
    {stdin:"abbc\na?c\n",expected:"NO\n"},
    {stdin:"abc\n**?b*\n",expected:"YES\n"},
    {stdin:"ba\n*a?\n",expected:"NO\n"},
    {stdin:"abcd\nbc\n",expected:"NO\n"},
    {stdin:"xyzz\n?*?z\n",expected:"YES\n"},
  ],
  "reverse-edge-deletions-practice": [
    {stdin:"2 1 1\n0 1\n0\n",expected:"2\n"},
    {stdin:"3 3 3\n0 1\n1 2\n2 0\n0 1 2\n",expected:"1 2 3\n"},
    {stdin:"2 2 2\n0 1\n1 0\n1 0\n",expected:"1 2\n"},
    {stdin:"1 1 1\n0 0\n0\n",expected:"1\n"},
    {stdin:"5 2 1\n1 2\n2 3\n1\n",expected:"4\n"},
    {stdin:"5 5 3\n0 1\n0 2\n0 3\n0 4\n3 4\n3 1 0\n",expected:"1 2 3\n"},
  ],
  "subsequence-embeddings-practice": [
    {stdin:"a\naa\n",expected:"0\n"},
    {stdin:"abcd\nabcd\n",expected:"1\n"},
    {stdin:"aaaaa\naa\n",expected:"10\n"},
    {stdin:"abc\nca\n",expected:"0\n"},
    {stdin:"rabbbit\nrabbit\n",expected:"3\n"},
    {stdin:"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\naaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n",expected:"118264581564861424\n"},
  ],
  "minimum-start-energy-practice": [
    {stdin:"1 1\n-7\n",expected:"8\n"},
    {stdin:"1 1\n12\n",expected:"1\n"},
    {stdin:"1 4\n-5 0 -4 100\n",expected:"10\n"},
    {stdin:"3 1\n3 -4 -1\n",expected:"3\n"},
    {stdin:"2 3\n0 -10 100\n-1 0 -1\n",expected:"3\n"},
    {stdin:"2 2\n-10000 -10000\n-10000 -10000\n",expected:"30001\n"},
  ],
  "ticket-itinerary-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"2 3\n0 1\n1 0\n0 1\n",expected:"0 1 0 1\n"},
    {stdin:"3 4\n0 2\n2 0\n0 1\n1 0\n",expected:"0 1 0 2 0\n"},
    {stdin:"2 3\n0 1\n0 0\n1 1\n",expected:"0 0 1 1\n"},
    {stdin:"11 4\n0 10\n10 0\n0 2\n2 0\n",expected:"0 2 0 10 0\n"},
    {stdin:"4 5\n0 1\n1 2\n1 3\n3 1\n2 0\n",expected:"0 1 3 1 2 0\n"},
  ],
  "timetable-route-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"3 1\n0 1 2 8\n",expected:"-1\n"},
    {stdin:"3 2\n0 1 1 5\n1 2 4 2\n",expected:"10\n"},
    {stdin:"3 3\n0 1 1 9\n0 1 2 6\n1 2 3 2\n",expected:"8\n"},
    {stdin:"4 5\n0 1 4 1\n1 0 1 1\n1 2 100 1\n0 2 3 8\n2 3 4 1\n",expected:"9\n"},
    {stdin:"3 2\n0 1 10000 10000\n1 2 9999 10000\n",expected:"29998\n"},
  ],
  "monotone-deque-jumps-practice": [
    {stdin:"1 1\n-5\n",expected:"-5\n"},
    {stdin:"4 1\n1 -2 3 -4\n",expected:"-2\n"},
    {stdin:"5 2\n-3 -4 -5 -6 -7\n",expected:"-15\n"},
    {stdin:"6 2\n0 0 0 0 0 0\n",expected:"0\n"},
    {stdin:"4 4\n-3 -1 -8 -5\n",expected:"-8\n"},
    {stdin:"7 3\n10 -8 -9 4 -2 6 -1\n",expected:"19\n"},
  ],
  "johnson-reweighting-practice": [
    {stdin:"1 0 1\n0 0\n",expected:"0\n"},
    {stdin:"2 2 1\n0 1 -3\n1 0 2\n0 1\n",expected:"NEGATIVE CYCLE\n"},
    {stdin:"3 1 1\n2 2 -1\n0 0\n",expected:"NEGATIVE CYCLE\n"},
    {stdin:"3 3 3\n0 1 5\n0 1 -2\n1 2 3\n0 2\n0 1\n2 1\n",expected:"1\n-2\nX\n"},
    {stdin:"2 2 2\n1 0 -1\n0 1 1\n0 1\n1 0\n",expected:"1\n-1\n"},
    {stdin:"4 3 3\n2 3 -7\n1 2 -5\n0 1 -4\n0 3\n2 3\n3 1\n",expected:"-16\n-7\nX\n"},
  ],
  "egg-drop-coverage-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"1 10000\n",expected:"10000\n"},
    {stdin:"2 11\n",expected:"5\n"},
    {stdin:"3 14\n",expected:"4\n"},
    {stdin:"3 15\n",expected:"5\n"},
    {stdin:"30 10000\n",expected:"14\n"},
  ],
  "virtual-source-mst-practice": [
    {stdin:"1 0\n27\n",expected:"27\n"},
    {stdin:"2 1\n2 3\n1 2 10\n",expected:"5\n"},
    {stdin:"3 0\n5 7 1\n",expected:"13\n"},
    {stdin:"3 3\n7 7 1\n1 2 0\n2 3 5\n2 3 1\n",expected:"2\n"},
    {stdin:"4 2\n1 8 9 2\n1 2 2\n3 4 1\n",expected:"6\n"},
    {stdin:"2 1\n0 0\n1 2 1\n",expected:"0\n"},
  ],
  "palindrome-cut-budget-practice": [
    {stdin:"x\n",expected:"0\n"},
    {stdin:"abcde\n",expected:"4\n"},
    {stdin:"abccba\n",expected:"0\n"},
    {stdin:"aaba\n",expected:"1\n"},
    {stdin:"banana\n",expected:"1\n"},
    {stdin:"ababbbabbababa\n",expected:"3\n"},
  ],
  "target-sign-count-practice": [
    {stdin:"1 0\n0\n",expected:"2\n"},
    {stdin:"1 -3\n3\n",expected:"1\n"},
    {stdin:"4 3\n1 1 1 1\n",expected:"0\n"},
    {stdin:"5 3\n1 1 1 1 1\n",expected:"5\n"},
    {stdin:"2 1000\n10 10\n",expected:"0\n"},
    {stdin:"40 0\n0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n",expected:"1099511627776\n"},
  ],
  "discounted-route-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"2 1\n0 1 1\n",expected:"0\n"},
    {stdin:"3 2\n0 1 2\n2 1 8\n",expected:"-1\n"},
    {stdin:"3 3\n0 1 7\n0 1 9\n1 2 2\n",expected:"5\n"},
    {stdin:"4 3\n0 1 1\n1 2 23\n2 3 3\n",expected:"15\n"},
    {stdin:"3 3\n0 1 8\n1 0 1\n1 2 9\n",expected:"12\n"},
  ],
  "parallel-build-schedule-practice": [
    {stdin:"1 0\n42\n",expected:"42\n"},
    {stdin:"1 1\n5\n0 0\n",expected:"-1\n"},
    {stdin:"3 0\n100 2 1\n",expected:"100\n"},
    {stdin:"3 2\n1 2 3\n0 1\n1 0\n",expected:"-1\n"},
    {stdin:"4 3\n2 10 1 1\n2 0\n1 0\n0 3\n",expected:"13\n"},
    {stdin:"5 3\n10 4 1 6 2\n0 1\n2 3\n3 4\n",expected:"14\n"},
  ],
  "optimal-endgame-dp-practice": [
    {stdin:"1\n-5\n",expected:"-5\n"},
    {stdin:"2\n-9 -3\n",expected:"6\n"},
    {stdin:"3\n1 100 1\n",expected:"-98\n"},
    {stdin:"4\n2 2 2 2\n",expected:"0\n"},
    {stdin:"4\n1000000000 -1000000000 1000000000 -1000000000\n",expected:"4000000000\n"},
    {stdin:"3\n-1 -2 -3\n",expected:"-2\n"},
  ],
  "second-distinct-walk-practice": [
    {stdin:"1 0\n",expected:"-1\n"},
    {stdin:"1 1\n0 0 7\n",expected:"7\n"},
    {stdin:"2 2\n0 1 5\n0 1 5\n",expected:"-1\n"},
    {stdin:"2 2\n0 1 4\n1 0 1\n",expected:"9\n"},
    {stdin:"3 3\n0 1 2\n0 1 7\n1 2 1\n",expected:"8\n"},
    {stdin:"3 2\n0 1 1\n1 0 2\n",expected:"-1\n"},
  ],
  "minimum-cut-order-cost-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"9 1\n8\n",expected:"9\n"},
    {stdin:"10 2\n9 8\n",expected:"12\n"},
    {stdin:"7 4\n5 1 4 3\n",expected:"16\n"},
    {stdin:"1000000000 4\n250000000 500000000 750000000 125000000\n",expected:"2250000000\n"},
  ],
  "two-courier-grid-practice": [
    {stdin:"1 1\n11\n",expected:"11\n"},
    {stdin:"3 1\n5\n2\n7\n",expected:"14\n"},
    {stdin:"1 4\n1 50 100 4\n",expected:"5\n"},
    {stdin:"3 3\n0 0 0\n0 0 0\n0 0 0\n",expected:"0\n"},
    {stdin:"4 5\n1 0 0 0 2\n3 2 100 4 6\n1 5 9 0 0\n7 0 0 8 0\n",expected:"39\n"},
    {stdin:"2 2\n1000000 1000000\n1000000 1000000\n",expected:"4000000\n"},
  ],
  "safe-workflow-states-practice": [
    {stdin:"1 0\n",expected:"1\n"},
    {stdin:"1 1\n0 0\n",expected:"0\n"},
    {stdin:"4 4\n0 1\n0 1\n1 2\n1 3\n",expected:"4\n"},
    {stdin:"6 5\n0 1\n1 2\n2 0\n3 4\n5 1\n",expected:"2\n"},
    {stdin:"5 5\n0 1\n1 2\n2 3\n3 4\n3 3\n",expected:"1\n"},
  ],
  "alternating-color-route-practice": [
    {stdin:"1 0\n",expected:"0\n"},
    {stdin:"3 2\n0 1 1\n1 2 1\n",expected:"-1\n"},
    {stdin:"3 3\n0 1 0\n0 1 1\n1 2 1\n",expected:"2\n"},
    {stdin:"4 4\n0 1 1\n1 2 0\n2 1 1\n1 3 0\n",expected:"2\n"},
    {stdin:"4 3\n0 1 0\n1 1 1\n1 3 0\n",expected:"3\n"},
    {stdin:"3 2\n2 1 1\n1 0 0\n",expected:"-1\n"},
  ],
  "merge-records-by-shared-identifiers-practice": [
    {stdin: "1\n0\n", expected: "1 1\n"},
    {stdin: "3\n0\n0\n0\n", expected: "3 1\n"},
    {stdin: "2\n3 1 1 1\n2 1 1\n", expected: "1 2\n"},
    {stdin: "4\n1 1\n1 2\n1 100000\n2 1 2\n", expected: "2 3\n"},
    {stdin: "5\n1 1\n1 1\n1 2\n1 2\n2 1 2\n", expected: "1 5\n"},
  ],
  "kth-value-in-row-sorted-grids-practice": [
    {stdin: "1 1 1\n7\n", expected: "7\n"},
    {stdin: "3 1 2\n7\n-9\n3\n", expected: "3\n"},
    {stdin: "2 2 1\n-2000000000 2000000000\n-5 0\n", expected: "-2000000000\n"},
    {stdin: "2 2 4\n-2000000000 2000000000\n-5 0\n", expected: "2000000000\n"},
    {stdin: "3 2 3\n4 4\n4 4\n4 4\n", expected: "4\n"},
  ],
  "maximum-weight-matching-on-a-tree-practice": [
    {stdin: "1\n", expected: "0\n"},
    {stdin: "3\n1 3\n1 7\n", expected: "7\n"},
    {stdin: "4\n1 -2\n2 -3\n3 -4\n", expected: "0\n"},
    {stdin: "6\n1 1000000000\n2 0\n3 1000000000\n4 0\n5 1000000000\n", expected: "3000000000\n"},
    {stdin: "4\n1 5\n2 9\n3 5\n", expected: "10\n"},
  ],
  "minimum-seeds-with-scc-condensation-practice": [
    {stdin: "4 0\n", expected: "4\n"},
    {stdin: "3 3\n1 2\n2 3\n3 1\n", expected: "1\n"},
    {stdin: "2 3\n1 1\n1 2\n1 2\n", expected: "1\n"},
    {stdin: "4 4\n1 2\n2 1\n3 4\n4 3\n", expected: "2\n"},
  ],
  "minimum-jumps-by-bfs-layers-practice": [
    {stdin: "1\n0\n", expected: "0\n"},
    {stdin: "3\n1 0 2\n", expected: "-1\n"},
    {stdin: "5\n3 2 1 0 4\n", expected: "-1\n"},
    {stdin: "4\n1 1 1 0\n", expected: "3\n"},
    {stdin: "2\n50000 0\n", expected: "1\n"},
    {stdin: "6\n3 0 4 0 0 0\n", expected: "2\n"},
  ],
  "median-of-two-sorted-streams-practice": [
    {stdin: "0 2\n-5 -2\n", expected: "-7\n"},
    {stdin: "3 0\n1 4 9\n", expected: "8\n"},
    {stdin: "1 1\n2000000000\n2000000000\n", expected: "4000000000\n"},
    {stdin: "1 4\n50\n1 2 3 4\n", expected: "6\n"},
    {stdin: "4 1\n10 11 12 13\n-4\n", expected: "22\n"},
    {stdin: "2 4\n2 2\n2 2 2 2\n", expected: "4\n"},
  ],
  "bit-parallel-subset-sum-practice": [
    {stdin: "0 0\n", expected: "YES\n"},
    {stdin: "3 4\n3 3 0\n", expected: "NO\n"},
    {stdin: "1 128\n64\n", expected: "NO\n"},
    {stdin: "2 128\n64 64\n", expected: "YES\n"},
    {stdin: "2 128\n63 65\n", expected: "YES\n"},
    {stdin: "3 100000\n49999 1 50000\n", expected: "YES\n"},
  ],
  "cheapest-directed-cycle-through-each-vertex-practice": [
    {stdin: "1 0\n", expected: "-1\n"},
    {stdin: "2 1\n1 2 0\n", expected: "-1 -1\n"},
    {stdin: "4 4\n1 1 9\n1 2 0\n2 1 0\n3 3 5\n", expected: "0 0 5 -1\n"},
    {stdin: "2 3\n1 2 1\n1 2 8\n2 1 2\n", expected: "3 3\n"},
    {stdin: "3 3\n1 2 1000000000\n2 3 1000000000\n3 1 1000000000\n", expected: "3000000000 3000000000 3000000000\n"},
  ],
  "nearest-service-station-multi-source-bfs-practice": [
    {stdin: "1 1\nS\n", expected: "0 0\n"},
    {stdin: "1 1\n#\n", expected: "-1 0\n"},
    {stdin: "2 2\n..\n#.\n", expected: "-1 3\n"},
    {stdin: "1 5\nS.#..\n", expected: "1 2\n"},
    {stdin: "1 5\nS...S\n", expected: "2 0\n"},
    {stdin: "3 3\nS#.\n.#.\n...\n", expected: "6 0\n"},
  ],
  "interleaving-two-event-streams-practice": [
    {stdin: "a\nb\nab\n", expected: "YES\n"},
    {stdin: "a\nb\nba\n", expected: "YES\n"},
    {stdin: "ab\ncd\nadbc\n", expected: "NO\n"},
    {stdin: "ab\ncd\nabc\n", expected: "NO\n"},
    {stdin: "aaa\naaa\naaaaaa\n", expected: "YES\n"},
    {stdin: "ab\nac\nabca\n", expected: "NO\n"},
  ],
  "counting-topological-orders-with-subsets-practice": [
    {stdin: "16 0\n", expected: "20922789888000\n"},
    {stdin: "4 3\n4 2\n2 3\n3 1\n", expected: "1\n"},
    {stdin: "3 2\n1 2\n2 1\n", expected: "0\n"},
    {stdin: "1 1\n1 1\n", expected: "0\n"},
    {stdin: "4 3\n1 2\n1 2\n3 4\n", expected: "6\n"},
  ],
  "exact-length-walks-with-min-plus-practice": [
    {stdin: "1 0 0 1 1\n", expected: "0\n"},
    {stdin: "2 1 0 1 2\n1 2 0\n", expected: "-1\n"},
    {stdin: "2 1 2 1 2\n1 2 3\n", expected: "-1\n"},
    {stdin: "2 3 1 1 2\n1 2 5\n1 2 0\n2 1 7\n", expected: "0\n"},
    {stdin: "1 1 1000000000 1 1\n1 1 1000000\n", expected: "1000000000000000\n"},
    {stdin: "2 2 5 1 2\n1 2 3\n2 1 4\n", expected: "17\n"},
  ],
  "maximum-product-subarray-with-signs-practice": [
    {stdin: "1\n-9\n", expected: "-9\n"},
    {stdin: "3\n-2 0 -1\n", expected: "0\n"},
    {stdin: "3\n-2 -3 -4\n", expected: "12\n"},
    {stdin: "3\n0 2 5\n", expected: "10\n"},
    {stdin: "3\n1000000000 1000000000 0\n", expected: "1000000000000000000\n"},
    {stdin: "6\n2 -5 -2 -4 3 0\n", expected: "24\n"},
  ],
  "shortest-signed-subarray-threshold-practice": [
    {stdin: "1 1\n1\n", expected: "1\n"},
    {stdin: "3 1\n-1 0 -3\n", expected: "-1\n"},
    {stdin: "4 4\n1 -1 2 2\n", expected: "2\n"},
    {stdin: "3 7\n1 2 7\n", expected: "1\n"},
    {stdin: "4 3000000000\n1000000000 1000000000 1000000000 -1000000000\n", expected: "3\n"},
    {stdin: "3 3\n2 -1 2\n", expected: "3\n"},
  ],
  "palindrome-insertions-interval-dp-practice": [
    {stdin: "a\n", expected: "0\n"},
    {stdin: "aa\n", expected: "0\n"},
    {stdin: "ab\n", expected: "1\n"},
    {stdin: "racecar\n", expected: "0\n"},
    {stdin: "abcde\n", expected: "4\n"},
    {stdin: "aebcbda\n", expected: "2\n"},
  ],
  "incremental-bipartiteness-with-parity-dsu-practice": [
    {stdin: "1 0\n", expected: "0\n"},
    {stdin: "1 1\n1 1\n", expected: "1\n"},
    {stdin: "3 4\n1 2\n2 1\n2 3\n1 3\n", expected: "4\n"},
    {stdin: "6 5\n1 2\n3 4\n3 5\n1 3\n2 4\n", expected: "0\n"},
    {stdin: "6 4\n1 2\n4 5\n5 6\n4 6\n", expected: "4\n"},
  ],
  "grid-route-with-one-wall-pass-practice": [
    {stdin: "1 1\n.\n", expected: "0\n"},
    {stdin: "1 4\n.##.\n", expected: "-1\n"},
    {stdin: "3 1\n.\n#\n.\n", expected: "2\n"},
    {stdin: "2 3\n...\n...\n", expected: "3\n"},
    {stdin: "2 2\n.#\n#.\n", expected: "2\n"},
  ],
  "circular-non-adjacent-selection-practice": [
    {stdin: "1\n9\n", expected: "9\n"},
    {stdin: "1\n-9\n", expected: "0\n"},
    {stdin: "2\n3 5\n", expected: "5\n"},
    {stdin: "4\n-2 -3 -4 -5\n", expected: "0\n"},
    {stdin: "6\n1000000000 0 1000000000 0 1000000000 0\n", expected: "3000000000\n"},
    {stdin: "5\n1 9 1 0 9\n", expected: "18\n"},
  ],
  "count-longest-increasing-subsequences-practice": [
    {stdin: "1\n-10000\n", expected: "1 1\n"},
    {stdin: "4\n4 4 4 4\n", expected: "1 4\n"},
    {stdin: "4\n10000 0 -1 -10000\n", expected: "1 4\n"},
    {stdin: "6\n2 1 3 2 4 4\n", expected: "3 6\n"},
    {stdin: "64\n0 0 1 1 2 2 3 3 4 4 5 5 6 6 7 7 8 8 9 9 10 10 11 11 12 12 13 13 14 14 15 15 16 16 17 17 18 18 19 19 20 20 21 21 22 22 23 23 24 24 25 25 26 26 27 27 28 28 29 29 30 30 31 31\n", expected: "32 294967268\n"},
  ],
  "dag-transitive-reduction-practice": [
    {stdin: "1 0\n", expected: "0\n"},
    {stdin: "4 6\n4 3\n4 2\n4 1\n3 2\n3 1\n2 1\n", expected: "3\n"},
    {stdin: "5 4\n1 3\n2 3\n1 4\n2 4\n", expected: "4\n"},
    {stdin: "6 6\n1 2\n2 3\n3 4\n1 4\n5 4\n5 6\n", expected: "5\n"},
  ],
  "routes-with-an-edge-budget-practice": [
    {stdin: "3 2 1\n1 2 1\n2 3 1\n", expected: "-1\n"},
    {stdin: "3 3 2\n2 3 4\n1 2 3\n1 3 6\n", expected: "6\n"},
    {stdin: "2 2 1\n1 2 8\n1 2 0\n", expected: "0\n"},
    {stdin: "1 0 0\n", expected: "0\n"},
    {stdin: "2 1 0\n1 2 0\n", expected: "-1\n"},
  ],
  "trading-with-a-cooldown-practice": [
    {stdin: "4\n1 4 0 5\n", expected: "5\n"},
    {stdin: "4\n9 5 3 1\n", expected: "0\n"},
    {stdin: "1\n1000000000\n", expected: "0\n"},
    {stdin: "8\n0 1000000000 0 0 1000000000 0 0 1000000000\n", expected: "3000000000\n"},
  ],
  "domino-frontier-dp-practice": [
    {stdin: "3 4\n", expected: "11\n"},
    {stdin: "5 5\n", expected: "0\n"},
    {stdin: "5 0\n", expected: "1\n"},
    {stdin: "1 1000\n", expected: "1\n"},
    {stdin: "2 50\n", expected: "365010934\n"},
  ],
  "two-sat-implication-graphs-practice": [
    {stdin: "2 2\n1 2\n-1 2\n", expected: "POSSIBLE\n"},
    {stdin: "3 3\n1 -1\n3 3\n-3 -3\n", expected: "IMPOSSIBLE\n"},
    {stdin: "1 1\n-1 -1\n", expected: "POSSIBLE\n"},
    {stdin: "200 0\n", expected: "POSSIBLE\n"},
  ],
  "minimum-covering-window-practice": [
    {stdin: "cababca\naac\n", expected: "0 4\n"},
    {stdin: "abc\naac\n", expected: "-1\n"},
    {stdin: "zzabbaa\naab\n", expected: "4 3\n"},
    {stdin: "zazaa\na\n", expected: "1 1\n"},
  ],
  "unique-dependency-order-practice": [
    {stdin: "4 3\n1 2\n2 3\n3 4\n", expected: "UNIQUE\n"},
    {stdin: "4 2\n3 4\n4 3\n", expected: "IMPOSSIBLE\n"},
    {stdin: "2 2\n1 2\n1 2\n", expected: "UNIQUE\n"},
    {stdin: "1 0\n", expected: "UNIQUE\n"},
    {stdin: "1 1\n1 1\n", expected: "IMPOSSIBLE\n"},
  ],
  "difference-constraints-practice": [
    {stdin: "4 2\n1 2 0\n4 4 -1\n", expected: "IMPOSSIBLE\n"},
    {stdin: "3 3\n1 2 -2\n2 3 4\n3 1 -2\n", expected: "POSSIBLE\n"},
    {stdin: "4 3\n3 4 -1\n2 3 -1\n1 2 -1\n", expected: "POSSIBLE\n"},
    {stdin: "1 0\n", expected: "POSSIBLE\n"},
  ],
  "subarray-minimum-contributions-practice": [
    {stdin: "3\n-2 1 -2\n", expected: "-9\n"},
    {stdin: "3\n1000000000 1000000000 1000000000\n", expected: "6000000000\n"},
    {stdin: "3\n1 2 3\n", expected: "10\n"},
    {stdin: "1\n-7\n", expected: "-7\n"},
  ],
  "maximize-minimum-spacing-practice": [
    {stdin: "4 4\n0 2 2 5\n", expected: "0\n"},
    {stdin: "6 3\n0 1 2 4 8 9\n", expected: "4\n"},
    {stdin: "3 2\n0 2 1000000000\n", expected: "1000000000\n"},
  ],
  "histogram-largest-rectangle-practice": [
    {stdin: "4\n1000000000 1000000000 1000000000 1000000000\n", expected: "4000000000\n"},
    {stdin: "5\n3 3 0 2 4\n", expected: "6\n"},
    {stdin: "5\n1 2 3 4 5\n", expected: "9\n"},
    {stdin: "3\n0 0 0\n", expected: "0\n"},
  ],
  "binary-representation-practice": [
    {
      "stdin": "00000\n",
      "expected": "0\n"
    },
    {
      "stdin": "111111111111111111111111111111\n",
      "expected": "1073741823\n"
    }
  ],
  "conditionals-and-functions-practice": [
    {
      "stdin": "-9 -3 4\n",
      "expected": "-3\n"
    },
    {
      "stdin": "7 2 7\n",
      "expected": "7\n"
    },
    {
      "stdin": "-3 -1 -1\n",
      "expected": "-1\n"
    }
  ],
  "recursion-and-growth-practice": [
    {
      "stdin": "0\n",
      "expected": "1\n"
    },
    {
      "stdin": "1000000000\n",
      "expected": "10\n"
    }
  ],
  "stacks-and-brackets-practice": [
    {
      "stdin": "([)]\n",
      "expected": "NO\n"
    },
    {
      "stdin": "]\n",
      "expected": "NO\n"
    },
    {
      "stdin": "((\n",
      "expected": "NO\n"
    }
  ],
  "prefix-sums-practice": [
    {
      "stdin": "1 1\n-9\n1 1\n",
      "expected": "-9\n"
    },
    {
      "stdin": "3 1\n1000000000 1000000000 1000000000\n1 3\n",
      "expected": "3000000000\n"
    }
  ],
  "binary-tree-traversal-practice": [
    {
      "stdin": "1\n7\n",
      "expected": "7\n"
    },
    {
      "stdin": "7\n1 0 2 0 0 3 4\n",
      "expected": "1 2 3 4\n"
    }
  ],
  "breadth-first-search-practice": [
    {
      "stdin": "4 1 1 4\n1 2\n",
      "expected": "-1\n"
    },
    {
      "stdin": "1 0 1 1\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 3 1 3\n1 2\n1 2\n2 3\n",
      "expected": "2\n"
    }
  ],
  "subset-backtracking-practice": [
    {
      "stdin": "0 0\n",
      "expected": "1\n"
    },
    {
      "stdin": "3 0\n1 -1 0\n",
      "expected": "4\n"
    },
    {
      "stdin": "3 4\n2 2 2\n",
      "expected": "3\n"
    }
  ],
  "interval-scheduling-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3\n1 4\n2 4\n4 5\n",
      "expected": "2\n"
    },
    {
      "stdin": "2\n0 3\n3 4\n",
      "expected": "2\n"
    }
  ],
  "coin-change-dp-practice": [
    {
      "stdin": "2 3\n2 4\n",
      "expected": "-1\n"
    },
    {
      "stdin": "1 0\n7\n",
      "expected": "0\n"
    },
    {
      "stdin": "1 6\n2\n",
      "expected": "3\n"
    }
  ],
  "euclidean-algorithm-practice": [
    {
      "stdin": "0 9\n",
      "expected": "9\n"
    },
    {
      "stdin": "0 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "35 12\n",
      "expected": "1\n"
    }
  ],
  "fenwick-trees-practice": [
    {
      "stdin": "1 3\n2 1 1\n1 1 -3\n2 1 1\n",
      "expected": "0\n-3\n"
    },
    {
      "stdin": "2 4\n1 1 1000000000\n1 1 1000000000\n1 2 1000000000\n2 1 2\n",
      "expected": "3000000000\n"
    }
  ],
  "kmp-string-matching-practice": [
    {
      "stdin": "aaaa\naa\n",
      "expected": "3\n"
    },
    {
      "stdin": "ab\nabcd\n",
      "expected": "0\n"
    },
    {
      "stdin": "xxyxx\nx\n",
      "expected": "4\n"
    }
  ],
  "xor-bitmasks-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3\n29 29 29\n",
      "expected": "536870912\n"
    },
    {
      "stdin": "2\n7 7\n",
      "expected": "0\n"
    }
  ],
  "interview-two-pointers-practice": [
    {
      "stdin": "1 10\n5\n",
      "expected": "NO\n"
    },
    {
      "stdin": "2 10\n5 5\n",
      "expected": "YES\n"
    },
    {
      "stdin": "0 0\n",
      "expected": "NO\n"
    },
    {
      "stdin": "3 -7\n-4 -3 0\n",
      "expected": "YES\n"
    }
  ],
  "fixed-sliding-window-practice": [
    {
      "stdin": "3 2\n-4 -1 -6\n",
      "expected": "-5\n"
    },
    {
      "stdin": "1 1\n-8\n",
      "expected": "-8\n"
    },
    {
      "stdin": "4 4\n2 -4 6 1\n",
      "expected": "5\n"
    }
  ],
  "difference-arrays-practice": [
    {
      "stdin": "3 0\n",
      "expected": "0 0 0\n"
    },
    {
      "stdin": "1 3\n0 0 7\n0 0 -9\n0 0 1\n",
      "expected": "-1\n"
    },
    {
      "stdin": "4 1\n2 2 9\n",
      "expected": "0 0 9 0\n"
    }
  ],
  "disjoint-set-union-practice": [
    {
      "stdin": "1 2\n2 0 0\n1 0 0\n",
      "expected": "YES\n"
    },
    {
      "stdin": "3 5\n2 0 2\n1 0 1\n1 1 0\n2 1 2\n2 1 0\n",
      "expected": "NO\nNO\nYES\n"
    },
    {
      "stdin": "3 0\n",
      "expected": ""
    }
  ],
  "longest-common-subsequence-practice": [
    {
      "stdin": "axbyc abc\n",
      "expected": "3\n"
    },
    {
      "stdin": "abc xyz\n",
      "expected": "0\n"
    },
    {
      "stdin": "aba baa\n",
      "expected": "2\n"
    },
    {
      "stdin": "abc abc\n",
      "expected": "3\n"
    }
  ],
  "modular-exponentiation-practice": [
    {
      "stdin": "0 0 7\n",
      "expected": "1\n"
    },
    {
      "stdin": "8 0 1\n",
      "expected": "0\n"
    },
    {
      "stdin": "999999999 2 1000000000\n",
      "expected": "1\n"
    },
    {
      "stdin": "2 1000000000000000000 7\n",
      "expected": "2\n"
    }
  ],
  "sieve-of-eratosthenes-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "2\n",
      "expected": "1\n"
    },
    {
      "stdin": "49\n",
      "expected": "15\n"
    },
    {
      "stdin": "100000\n",
      "expected": "9592\n"
    }
  ],
  "circular-queues-practice": [
    {
      "stdin": "1 5\n2\n1 -8\n1 0\n2\n2\n",
      "expected": "EMPTY\nFULL\n-8\nEMPTY\n"
    },
    {
      "stdin": "3 6\n1 8\n2\n1 3\n1 2\n2\n2\n",
      "expected": "8\n3\n2\n"
    },
    {
      "stdin": "1 0\n",
      "expected": ""
    }
  ],
  "dijkstra-shortest-path-practice": [
    {
      "stdin": "3 1 0 2\n0 1 0\n",
      "expected": "-1\n"
    },
    {
      "stdin": "2 2 0 1\n0 1 0\n0 1 7\n",
      "expected": "0\n"
    },
    {
      "stdin": "1 0 0 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 3 0 2\n0 2 8\n0 1 1\n1 2 4\n",
      "expected": "5\n"
    }
  ],
  "segment-tree-range-minimum-practice": [
    {
      "stdin": "1 4\n5\n2 0 0\n1 0 -7\n2 0 0\n1 0 8\n",
      "expected": "5\n-7\n"
    },
    {
      "stdin": "3 3\n4 9 6\n2 0 2\n1 2 2\n2 1 2\n",
      "expected": "4\n2\n"
    },
    {
      "stdin": "4 3\n4 4 4 4\n1 3 -8\n2 0 2\n2 0 3\n",
      "expected": "4\n-8\n"
    }
  ],
  "problem-decomposition-practice": [
    {
      "stdin": "0 8\n",
      "expected": "0\n"
    },
    {
      "stdin": "4 -3\n-4 -3 -2 0\n",
      "expected": "3\n"
    },
    {
      "stdin": "3 8\n1 2 3\n",
      "expected": "0\n"
    }
  ],
  "nested-loops-practice": [
    {
      "stdin": "1 1\n0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 1\n-6\n0\n8\n",
      "expected": "1\n"
    },
    {
      "stdin": "2 2\n-1 -5\n-6 -2\n",
      "expected": "0\n"
    }
  ],
  "integer-types-and-division-practice": [
    {
      "stdin": "0 10\n",
      "expected": "0 0\n"
    },
    {
      "stdin": "5 7\n",
      "expected": "0 5\n"
    },
    {
      "stdin": "1000000000000000000 10\n",
      "expected": "100000000000000000 0\n"
    },
    {
      "stdin": "9007199254740993 2\n",
      "expected": "4503599627370496 1\n"
    }
  ],
  "program-execution-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "4\nADD 9\nSET -2\nMUL -3\nADD 1\n",
      "expected": "7\n"
    },
    {
      "stdin": "2\nMUL 5\nADD 2\n",
      "expected": "2\n"
    }
  ],
  "flowchart-decisions-practice": [
    {
      "stdin": "1 20\n",
      "expected": "EXPRESS\n"
    },
    {
      "stdin": "0 11\n",
      "expected": "FREIGHT\n"
    },
    {
      "stdin": "0 0\n",
      "expected": "STANDARD\n"
    }
  ],
  "variable-scope-practice": [
    {
      "stdin": "0 10\n\n",
      "expected": "0\n"
    },
    {
      "stdin": "4 -1\n-1 -2 0 -1\n",
      "expected": "3\n"
    },
    {
      "stdin": "2 3\n1 2\n",
      "expected": "0\n"
    }
  ],
  "amortized-array-growth-practice": [
    {
      "stdin": "0\n",
      "expected": "1 0\n"
    },
    {
      "stdin": "4\n",
      "expected": "4 3\n"
    },
    {
      "stdin": "5\n",
      "expected": "8 7\n"
    },
    {
      "stdin": "100000\n",
      "expected": "131072 131071\n"
    }
  ],
  "asymptotic-bounds-practice": [
    {
      "stdin": "0 0\n",
      "expected": "FITS\n"
    },
    {
      "stdin": "4 6\n",
      "expected": "FITS\n"
    },
    {
      "stdin": "1000000000 499999999499999999\n",
      "expected": "EXCEEDS\n"
    },
    {
      "stdin": "1000000000 499999999500000000\n",
      "expected": "FITS\n"
    }
  ],
  "loop-invariants-practice": [
    {
      "stdin": "0\n",
      "expected": "-1\n"
    },
    {
      "stdin": "4\n1 1 1 1\n",
      "expected": "-1\n"
    },
    {
      "stdin": "4\n1 1 0 -1\n",
      "expected": "2\n"
    },
    {
      "stdin": "2\n0 -1\n",
      "expected": "1\n"
    }
  ],
  "singly-linked-lists-practice": [
    {
      "stdin": "0\n",
      "expected": "\n"
    },
    {
      "stdin": "1\n-7\n",
      "expected": "-7\n"
    },
    {
      "stdin": "5\n1 2 2 -4 9\n",
      "expected": "9 -4 2 2 1\n"
    }
  ],
  "linear-search-practice": [
    {
      "stdin": "0 7\n",
      "expected": "-1\n"
    },
    {
      "stdin": "4 0\n0 3 0 1\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 2\n1 3 7\n",
      "expected": "-1\n"
    }
  ],
  "binary-search-on-answer-practice": [
    {
      "stdin": "3 1\n2 3 5\n",
      "expected": "10\n"
    },
    {
      "stdin": "3 3\n2 3 5\n",
      "expected": "5\n"
    },
    {
      "stdin": "5 3\n5 1 1 1 5\n",
      "expected": "5\n"
    }
  ],
  "variable-sliding-window-practice": [
    {
      "stdin": "3 7\n0 0 7\n",
      "expected": "1\n"
    },
    {
      "stdin": "4 12\n1 0 2 3\n",
      "expected": "0\n"
    },
    {
      "stdin": "0 1\n",
      "expected": "0\n"
    },
    {
      "stdin": "4 10\n2 3 1 4\n",
      "expected": "4\n"
    }
  ],
  "suffix-sums-practice": [
    {
      "stdin": "0 2\n0 0\n",
      "expected": "0\n0\n"
    },
    {
      "stdin": "4 3\n2 -9 4 -3\n2 0 1\n",
      "expected": "1\n-6\n-8\n"
    },
    {
      "stdin": "2 0\n5 6\n",
      "expected": ""
    }
  ],
  "dfs-connected-components-practice": [
    {
      "stdin": "4 0\n",
      "expected": "4\n"
    },
    {
      "stdin": "3 4\n0 0\n0 1\n0 1\n1 2\n",
      "expected": "1\n"
    },
    {
      "stdin": "1 0\n",
      "expected": "1\n"
    }
  ],
  "topological-sorting-practice": [
    {
      "stdin": "3 2\n1 2\n2 1\n",
      "expected": "CYCLE\n"
    },
    {
      "stdin": "3 3\n1 0\n1 0\n1 2\n",
      "expected": "1 0 2\n"
    },
    {
      "stdin": "1 1\n0 0\n",
      "expected": "CYCLE\n"
    },
    {
      "stdin": "3 0\n",
      "expected": "0 1 2\n"
    }
  ],
  "binary-search-trees-practice": [
    {
      "stdin": "0 2\n-1 0\n",
      "expected": "NO\nNO\n"
    },
    {
      "stdin": "4 3\n3 3 3 2\n3 2 4\n",
      "expected": "YES\nYES\nNO\n"
    },
    {
      "stdin": "4 3\n-4 -3 -2 -1\n-1 -5 -4\n",
      "expected": "YES\nNO\nYES\n"
    }
  ],
  "grid-path-dp-practice": [
    {
      "stdin": "1 1\n.\n",
      "expected": "1\n"
    },
    {
      "stdin": "1 1\n#\n",
      "expected": "0\n"
    },
    {
      "stdin": "2 2\n.#\n#.\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 3\n...\n...\n...\n",
      "expected": "6\n"
    }
  ],
  "zero-one-knapsack-practice": [
    {
      "stdin": "1 4\n2 3\n",
      "expected": "3\n"
    },
    {
      "stdin": "2 0\n1 3\n2 4\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 5\n4 7\n3 6\n2 5\n",
      "expected": "11\n"
    },
    {
      "stdin": "0 20\n",
      "expected": "0\n"
    }
  ],
  "edit-distance-practice": [
    {
      "stdin": "\nabc\n",
      "expected": "3\n"
    },
    {
      "stdin": "abc\n\n",
      "expected": "3\n"
    },
    {
      "stdin": "\n\n",
      "expected": "0\n"
    },
    {
      "stdin": "ab\nba\n",
      "expected": "2\n"
    },
    {
      "stdin": "kitten\nsitting\n",
      "expected": "3\n"
    }
  ],
  "z-algorithm-practice": [
    {
      "stdin": "a\n",
      "expected": "0\n"
    },
    {
      "stdin": "aaaaa\n",
      "expected": "0 4 3 2 1\n"
    },
    {
      "stdin": "abcde\n",
      "expected": "0 0 0 0 0\n"
    },
    {
      "stdin": "aabxaabxcaabxaabxay\n",
      "expected": "0 1 0 0 4 1 0 0 0 8 1 0 0 5 1 0 0 1 0\n"
    }
  ],
  "fractional-knapsack-practice": [
    {
      "stdin": "2 5\n5 10\n2 9\n",
      "expected": "15\n"
    },
    {
      "stdin": "1 1\n3 5\n",
      "expected": "1\n"
    },
    {
      "stdin": "2 0\n2 9\n1 5\n",
      "expected": "0\n"
    },
    {
      "stdin": "2 500000\n1000000 999999\n1000000 1000000\n",
      "expected": "500000\n"
    }
  ],
  "bipartite-graphs-practice": [
    {
      "stdin": "4 4\n0 1\n1 2\n2 3\n3 0\n",
      "expected": "YES\n"
    },
    {
      "stdin": "4 3\n1 2\n2 3\n1 3\n",
      "expected": "NO\n"
    },
    {
      "stdin": "2 1\n1 1\n",
      "expected": "NO\n"
    },
    {
      "stdin": "3 0\n",
      "expected": "YES\n"
    }
  ],
  "records-and-objects-practice": [
    {
      "stdin": "0 0 3\n0 -1 1\n",
      "expected": "0\n0\n0\n"
    },
    {
      "stdin": "10 1 3\n9 -10 -1\n",
      "expected": "10\n0\n0\n"
    },
    {
      "stdin": "5 5 0\n",
      "expected": ""
    }
  ],
  "matrix-indexing-practice": [
    {
      "stdin": "1 3\n-1 0 2\n",
      "expected": "-1\n0\n2\n"
    },
    {
      "stdin": "3 1\n5\n0\n-3\n",
      "expected": "5 0 -3\n"
    },
    {
      "stdin": "1 1\n7\n",
      "expected": "7\n"
    }
  ],
  "frequency-maps-practice": [
    {
      "stdin": "0 3\n0 -1 5\n",
      "expected": "0\n0\n0\n"
    },
    {
      "stdin": "6 5\n-1 1020 -1 2041 1020 1020\n-1 1020 2041 -1022 0\n",
      "expected": "2\n3\n1\n0\n0\n"
    },
    {
      "stdin": "1 0\n4\n",
      "expected": ""
    }
  ],
  "safe-integer-conversion-practice": [
    {
      "stdin": "4\n+\n-\n0\n-0\n",
      "expected": "INVALID\nINVALID\n0\n0\n"
    },
    {
      "stdin": "4\n9999999999\n0000000007\n1_0\n+999\n",
      "expected": "INVALID\n7\nINVALID\n999\n"
    },
    {
      "stdin": "3\n-1000\n12.3\n--4\n",
      "expected": "INVALID\nINVALID\nINVALID\n"
    },
    {
      "stdin": "0\n",
      "expected": ""
    }
  ],
  "dynamic-storage-practice": [
    {
      "stdin": "0 100\n",
      "expected": "\n"
    },
    {
      "stdin": "1 1000000000\n-8\n",
      "expected": "-8\n"
    },
    {
      "stdin": "3 6\n-1 0 5\n",
      "expected": "-1 0 5\n"
    },
    {
      "stdin": "3 2\n7 8 9\n",
      "expected": "9 7 8\n"
    }
  ],
  "distinct-permutations-practice": [
    {
      "stdin": "a\n",
      "expected": "1\n"
    },
    {
      "stdin": "aaa\n",
      "expected": "0\n"
    },
    {
      "stdin": "abc\n",
      "expected": "6\n"
    },
    {
      "stdin": "aabb\n",
      "expected": "2\n"
    },
    {
      "stdin": "abcdefgh\n",
      "expected": "40320\n"
    }
  ],
  "n-queens-practice": [
    {
      "stdin": "1\n",
      "expected": "1\n"
    },
    {
      "stdin": "2\n",
      "expected": "0\n"
    },
    {
      "stdin": "3\n",
      "expected": "0\n"
    },
    {
      "stdin": "8\n",
      "expected": "92\n"
    },
    {
      "stdin": "9\n",
      "expected": "352\n"
    }
  ],
  "counting-combinations-practice": [
    {
      "stdin": "0 0\n",
      "expected": "1\n"
    },
    {
      "stdin": "2 3\n",
      "expected": "0\n"
    },
    {
      "stdin": "60 30\n",
      "expected": "118264581564861424\n"
    },
    {
      "stdin": "8 8\n",
      "expected": "1\n"
    }
  ],
  "prime-factorization-practice": [
    {
      "stdin": "1\n",
      "expected": "NONE\n"
    },
    {
      "stdin": "999983\n",
      "expected": "999983\n"
    },
    {
      "stdin": "49\n",
      "expected": "7 7\n"
    },
    {
      "stdin": "64\n",
      "expected": "2 2 2 2 2 2\n"
    },
    {
      "stdin": "1000000000\n",
      "expected": "2 2 2 2 2 2 2 2 2 5 5 5 5 5 5 5 5 5\n"
    }
  ],
  "binary-heaps-practice": [
    {
      "stdin": "0\n",
      "expected": ""
    },
    {
      "stdin": "8\n2\n1 -2\n1 5\n1 -2\n2\n2\n2\n2\n",
      "expected": "EMPTY\n-2\n-2\n5\nEMPTY\n"
    },
    {
      "stdin": "9\n1 4\n1 1\n1 3\n1 2\n2\n1 0\n2\n2\n2\n",
      "expected": "1\n0\n2\n3\n"
    }
  ],
  "merge-intervals-practice": [
    {
      "stdin": "0\n",
      "expected": ""
    },
    {
      "stdin": "3\n0 10\n2 3\n10 12\n",
      "expected": "0 12\n"
    },
    {
      "stdin": "3\n0 2\n3 4\n-4 -4\n",
      "expected": "-4 -4\n0 2\n3 4\n"
    },
    {
      "stdin": "3\n1 1\n1 4\n1 2\n",
      "expected": "1 4\n"
    }
  ],
  "monotonic-stacks-practice": [
    {
      "stdin": "0\n",
      "expected": "\n"
    },
    {
      "stdin": "3\n2 2 2\n",
      "expected": "-1 -1 -1\n"
    },
    {
      "stdin": "4\n-4 -1 -3 0\n",
      "expected": "1 3 3 -1\n"
    },
    {
      "stdin": "4\n9 8 7 6\n",
      "expected": "-1 -1 -1 -1\n"
    }
  ],
  "monotonic-deques-practice": [
    {
      "stdin": "4 1\n-4 -1 3 3\n",
      "expected": "-4 -1 3 3\n"
    },
    {
      "stdin": "5 3\n9 7 5 3 1\n",
      "expected": "9 7 5\n"
    },
    {
      "stdin": "5 3\n2 2 2 1 0\n",
      "expected": "2 2 2\n"
    },
    {
      "stdin": "4 4\n0 -3 1 -2\n",
      "expected": "1\n"
    }
  ],
  "coordinate-compression-practice": [
    {
      "stdin": "0\n",
      "expected": "\n"
    },
    {
      "stdin": "3\n6 6 6\n",
      "expected": "0 0 0\n"
    },
    {
      "stdin": "5\n-1000000000 1000000000 0 -1000000000 -1\n",
      "expected": "0 3 2 0 1\n"
    },
    {
      "stdin": "4\n4 3 2 1\n",
      "expected": "3 2 1 0\n"
    }
  ],
  "sparse-tables-practice": [
    {
      "stdin": "1 2\n-7\n0 0\n0 0\n",
      "expected": "-7\n-7\n"
    },
    {
      "stdin": "6 4\n6 -2 7 7 -9 20\n0 3\n1 5\n3 4\n5 5\n",
      "expected": "-2\n-9\n-9\n20\n"
    },
    {
      "stdin": "2 0\n7 8\n",
      "expected": ""
    }
  ],
  "rabin-karp-practice": [
    {
      "stdin": "a abc\n",
      "expected": "0\n"
    },
    {
      "stdin": "aaaaa aaa\n",
      "expected": "3\n"
    },
    {
      "stdin": "abc a\n",
      "expected": "1\n"
    },
    {
      "stdin": "zzzzzzzzabacaba abacaba\n",
      "expected": "1\n"
    },
    {
      "stdin": "abcdefgh xyz\n",
      "expected": "0\n"
    },
    {
      "stdin": "bridkylv ihsdzzlg\n",
      "expected": "0\n"
    }
  ],
  "longest-increasing-subsequence-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "4\n2 2 2 2\n",
      "expected": "1\n"
    },
    {
      "stdin": "6\n-4 -2 -3 0 0 1\n",
      "expected": "4\n"
    },
    {
      "stdin": "5\n5 4 3 2 1\n",
      "expected": "1\n"
    }
  ],
  "fibonacci-memoization-practice": [
    {
      "stdin": "0\n",
      "expected": ""
    },
    {
      "stdin": "3\n0\n1\n2\n",
      "expected": "0\n1\n1\n"
    },
    {
      "stdin": "3\n92\n90\n92\n",
      "expected": "7540113804746346429\n2880067194370816120\n7540113804746346429\n"
    },
    {
      "stdin": "3\n5\n10\n6\n",
      "expected": "5\n55\n8\n"
    }
  ],
  "lowest-common-ancestor-practice": [
    {
      "stdin": "1 2\n0 0\n0 0\n",
      "expected": "0\n0\n"
    },
    {
      "stdin": "7 4\n0 0 1 1 2 2\n3 4\n3 6\n5 6\n3 3\n",
      "expected": "1\n0\n2\n3\n"
    },
    {
      "stdin": "8 3\n0 1 2 3 4 5 6\n7 0\n7 2\n4 7\n",
      "expected": "0\n2\n4\n"
    }
  ],
  "tree-diameter-practice": [
    {
      "stdin": "1\n",
      "expected": "0\n"
    },
    {
      "stdin": "5\n0 1 2 3\n",
      "expected": "4\n"
    },
    {
      "stdin": "4\n0 0 0\n",
      "expected": "2\n"
    },
    {
      "stdin": "8\n0 1 1 2 3 4 5\n",
      "expected": "6\n"
    }
  ],
  "bellman-ford-practice": [
    {
      "stdin": "3 2 0\n1 2 -1\n2 1 -1\n",
      "expected": "0 INF INF\n"
    },
    {
      "stdin": "3 3 0\n0 1 0\n1 2 -1\n2 1 -1\n",
      "expected": "NEGATIVE CYCLE\n"
    },
    {
      "stdin": "1 1 0\n0 0 -1\n",
      "expected": "NEGATIVE CYCLE\n"
    },
    {
      "stdin": "2 0 1\n",
      "expected": "INF 0\n"
    }
  ],
  "floyd-warshall-practice": [
    {
      "stdin": "1 0 1\n0 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 3 3\n0 1 9\n0 1 4\n1 2 -9\n0 2\n1 2\n2 1\n",
      "expected": "-5\n-9\nINF\n"
    },
    {
      "stdin": "4 3 2\n0 3 5\n3 2 5\n2 1 -1\n0 1\n1 0\n",
      "expected": "9\nINF\n"
    }
  ],
  "interview-unique-window-practice": [
    {
      "stdin": "\n",
      "expected": "0\n"
    },
    {
      "stdin": "aaaa\n",
      "expected": "1\n"
    },
    {
      "stdin": "dvdf\n",
      "expected": "3\n"
    },
    {
      "stdin": "abcdefghijklmnopqrstuvwxyz\n",
      "expected": "26\n"
    }
  ],
  "interview-prefix-map-practice": [
    {
      "stdin": "0 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "2 0\n0 0\n",
      "expected": "3\n"
    },
    {
      "stdin": "5 3\n3 1 2 -3 3\n",
      "expected": "5\n"
    },
    {
      "stdin": "4 -1\n-1 0 -1 1\n",
      "expected": "5\n"
    }
  ],
  "interview-cycle-entry-practice": [
    {
      "stdin": "0\n",
      "expected": "-1\n"
    },
    {
      "stdin": "1\n0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3\n1 2 -1\n",
      "expected": "-1\n"
    },
    {
      "stdin": "4\n1 -1 3 2\n",
      "expected": "-1\n"
    },
    {
      "stdin": "4\n1 2 3 0\n",
      "expected": "0\n"
    }
  ],
  "zero-one-bfs-practice": [
    {
      "stdin": "1 0 0 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 1 0 2\n0 1 0\n",
      "expected": "-1\n"
    },
    {
      "stdin": "4 5 0 3\n0 1 1\n1 2 0\n2 1 0\n2 3 1\n0 2 0\n",
      "expected": "1\n"
    },
    {
      "stdin": "2 2 0 1\n0 1 1\n0 1 0\n",
      "expected": "0\n"
    }
  ],
  "kruskal-spanning-tree-practice": [
    {
      "stdin": "1 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 1\n0 1 -2\n",
      "expected": "DISCONNECTED\n"
    },
    {
      "stdin": "3 5\n0 0 -10\n0 1 7\n0 1 -2\n1 2 1\n0 2 10\n",
      "expected": "-1\n"
    },
    {
      "stdin": "4 4\n0 1 5\n1 2 5\n2 3 5\n3 0 5\n",
      "expected": "15\n"
    }
  ],
  "strongly-connected-components-practice": [
    {
      "stdin": "4 3\n0 1\n1 2\n2 3\n",
      "expected": "4\n"
    },
    {
      "stdin": "3 3\n0 1\n1 2\n2 0\n",
      "expected": "1\n"
    },
    {
      "stdin": "5 4\n1 2\n2 1\n3 3\n1 2\n",
      "expected": "4\n"
    },
    {
      "stdin": "1 0\n",
      "expected": "1\n"
    }
  ],
  "bridges-articulation-points-practice": [
    {
      "stdin": "2 2\n0 1\n0 1\n",
      "expected": "0 0\n"
    },
    {
      "stdin": "5 3\n0 1\n0 2\n0 3\n",
      "expected": "3 1\n"
    },
    {
      "stdin": "6 4\n0 1\n1 2\n3 4\n4 4\n",
      "expected": "3 1\n"
    },
    {
      "stdin": "1 0\n",
      "expected": "0 0\n"
    }
  ],
  "prim-spanning-tree-practice": [
    {
      "stdin": "1 1\n0 0 -2\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 1\n1 2 4\n",
      "expected": "DISCONNECTED\n"
    },
    {
      "stdin": "3 4\n0 1 5\n0 1 -4\n0 2 7\n1 2 2\n",
      "expected": "-2\n"
    }
  ],
  "eulerian-trails-practice": [
    {
      "stdin": "5 0\n",
      "expected": "YES\n"
    },
    {
      "stdin": "4 3\n0 1\n0 2\n0 3\n",
      "expected": "NO\n"
    },
    {
      "stdin": "4 2\n0 0\n2 2\n",
      "expected": "NO\n"
    },
    {
      "stdin": "4 3\n0 1\n0 1\n0 0\n",
      "expected": "YES\n"
    }
  ],
  "max-flow-min-cut-practice": [
    {
      "stdin": "2 0 0 1\n",
      "expected": "0 0\n"
    },
    {
      "stdin": "2 4 1 0\n1 0 2\n1 0 3\n0 1 9\n1 1 10\n",
      "expected": "5 5\n"
    },
    {
      "stdin": "6 7 0 5\n0 1 1\n0 2 1\n1 3 1\n1 4 1\n2 3 1\n3 5 1\n4 5 1\n",
      "expected": "2 2\n"
    }
  ],
  "bipartite-matching-practice": [
    {
      "stdin": "0 3 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 1 4\n0 0\n0 0\n1 0\n2 0\n",
      "expected": "1\n"
    },
    {
      "stdin": "3 3 5\n0 0\n0 1\n1 1\n1 2\n2 0\n",
      "expected": "3\n"
    }
  ],
  "graph-representations-practice": [
    {
      "stdin": "1 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "2 3\n0 1\n1 0\n1 1\n",
      "expected": "0 1\n1 1\n"
    },
    {
      "stdin": "3 1\n1 2\n",
      "expected": "0 0 0\n0 0 1\n0 1 0\n"
    }
  ],
  "undirected-cycle-detection-practice": [
    {
      "stdin": "1 0\n",
      "expected": "-1\n"
    },
    {
      "stdin": "1 1\n0 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "4 2\n1 2\n2 1\n",
      "expected": "1\n"
    },
    {
      "stdin": "5 3\n0 1\n2 3\n3 4\n",
      "expected": "-1\n"
    }
  ],
  "interview-grid-bfs-practice": [
    {
      "stdin": "1 1\n#\n",
      "expected": "0\n"
    },
    {
      "stdin": "1 1\n.\n",
      "expected": "-1\n"
    },
    {
      "stdin": "1 3\nS#.\n",
      "expected": "-1\n"
    },
    {
      "stdin": "1 6\nS....S\n",
      "expected": "2\n"
    },
    {
      "stdin": "2 3\nS#.\n...\n",
      "expected": "4\n"
    }
  ],
  "interview-lru-cache-practice": [
    {
      "stdin": "1 6\nGET 0\nPUT 0 -1\nPUT 0 4\nGET 0\nPUT 255 9\nGET 0\n",
      "expected": "MISS\n4\nMISS\n"
    },
    {
      "stdin": "2 6\nPUT 1 4\nPUT 2 5\nPUT 1 6\nPUT 3 7\nGET 2\nGET 1\n",
      "expected": "MISS\n6\n"
    },
    {
      "stdin": "3 0\n",
      "expected": ""
    }
  ],
  "lazy-segment-tree-practice": [
    {
      "stdin": "1 4\n2 0 0\n1 0 0 -7\n1 0 0 4\n2 0 0\n",
      "expected": "0\n-3\n"
    },
    {
      "stdin": "5 5\n1 1 3 4\n1 0 4 2\n2 2 2\n2 0 1\n2 0 4\n",
      "expected": "6\n8\n22\n"
    },
    {
      "stdin": "350 8\n1 0 349 1000000\n1 0 349 1000000\n1 0 349 1000000\n1 0 349 1000000\n1 0 349 1000000\n1 0 349 1000000\n1 0 349 1000000\n2 0 349\n",
      "expected": "2450000000\n"
    }
  ],
  "manacher-palindromes-practice": [
    {
      "stdin": "a\n",
      "expected": "1\n"
    },
    {
      "stdin": "abacdfgdcaba\n",
      "expected": "3\n"
    },
    {
      "stdin": "abcddcbaq\n",
      "expected": "8\n"
    },
    {
      "stdin": "bananas\n",
      "expected": "5\n"
    },
    {
      "stdin": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n",
      "expected": "2000\n"
    }
  ],
  "persistent-segment-tree-practice": [
    {
      "stdin": "1 5\n1 0 0 8\n1 1 0 -9\n2 1 0 0\n2 2 0 0\n2 0 0 0\n",
      "expected": "8\n-9\n0\n"
    },
    {
      "stdin": "5 6\n1 0 0 4\n1 1 4 9\n1 2 0 0\n2 1 0 4\n2 2 0 4\n2 3 1 4\n",
      "expected": "4\n13\n9\n"
    },
    {
      "stdin": "3 1\n2 0 1 2\n",
      "expected": "0\n"
    }
  ],
  "aho-corasick-practice": [
    {
      "stdin": "3\na\naa\naa\naaa\n",
      "expected": "7\n"
    },
    {
      "stdin": "3\nb\nab\nbab\nababab\n",
      "expected": "8\n"
    },
    {
      "stdin": "2\nabc\nbc\nxxyz\n",
      "expected": "0\n"
    },
    {
      "stdin": "1\naba\nababa\n",
      "expected": "2\n"
    }
  ],
  "suffix-array-practice": [
    {
      "stdin": "x\n",
      "expected": "0\n"
    },
    {
      "stdin": "aaaaa\n",
      "expected": "4 3 2 1 0\n"
    },
    {
      "stdin": "zyx\n",
      "expected": "2 1 0\n"
    },
    {
      "stdin": "abab\n",
      "expected": "2 0 3 1\n"
    }
  ],
  "lcp-array-practice": [
    {
      "stdin": "x\n0\n",
      "expected": "0\n"
    },
    {
      "stdin": "aaaaa\n4 3 2 1 0\n",
      "expected": "0 1 2 3 4\n"
    },
    {
      "stdin": "abab\n2 0 3 1\n",
      "expected": "0 2 0 1\n"
    },
    {
      "stdin": "abc\n0 1 2\n",
      "expected": "0 0 0\n"
    }
  ],
  "suffix-automaton-practice": [
    {
      "stdin": "z\n",
      "expected": "1\n"
    },
    {
      "stdin": "aaaaa\n",
      "expected": "5\n"
    },
    {
      "stdin": "abbb\n",
      "expected": "7\n"
    },
    {
      "stdin": "banana\n",
      "expected": "15\n"
    },
    {
      "stdin": "abcab\n",
      "expected": "12\n"
    }
  ],
  "sqrt-decomposition-practice": [
    {
      "stdin": "1 3\n-9\n2 0 0\n1 0 6\n2 0 0\n",
      "expected": "-9\n6\n"
    },
    {
      "stdin": "5 4\n1 2 3 4 5\n2 1 4\n2 0 2\n1 4 -6\n2 3 4\n",
      "expected": "14\n6\n-2\n"
    },
    {
      "stdin": "4 2\n-5 -2 0 9\n2 0 3\n2 2 3\n",
      "expected": "2\n9\n"
    }
  ],
  "mos-algorithm-practice": [
    {
      "stdin": "1 2\n0\n0 0\n0 0\n",
      "expected": "1\n1\n"
    },
    {
      "stdin": "5 5\n1 2 1 3 2\n4 4\n1 4\n2 3\n0 0\n0 4\n",
      "expected": "1\n3\n2\n1\n3\n"
    },
    {
      "stdin": "3 0\n0 1000 0\n",
      "expected": ""
    }
  ],
  "treap-ordered-set-practice": [
    {
      "stdin": "4\nK 1\nD -3\nR 0\nK 0\n",
      "expected": "NONE\n0\nNONE\n"
    },
    {
      "stdin": "10\nI -5\nI 8\nI 0\nI -3\nK 2\nD 0\nR 8\nI 0\nK 3\nK 4\n",
      "expected": "-3\n2\n0\n8\n"
    },
    {
      "stdin": "7\nI 2\nI 1\nI 3\nD 2\nK 1\nK 2\nR 3\n",
      "expected": "1\n3\n1\n"
    }
  ],
  "heavy-light-decomposition-practice": [
    {
      "stdin": "1 3\n-4\n2 0 0\n1 0 7\n2 0 0\n",
      "expected": "-4\n7\n"
    },
    {
      "stdin": "4 3\n1 2 3 4\n0 1 2\n2 3 0\n1 2 -5\n2 1 3\n",
      "expected": "10\n1\n"
    },
    {
      "stdin": "7 3\n1 2 4 8 16 32 64\n0 0 1 1 2 2\n2 4 6\n2 3 4\n2 5 2\n",
      "expected": "87\n26\n36\n"
    }
  ],
  "centroid-decomposition-practice": [
    {
      "stdin": "1 4\n2 0\n1 0\n1 0\n2 0\n",
      "expected": "-1\n0\n"
    },
    {
      "stdin": "6 5\n0 0 0 0 0\n1 1\n2 5\n2 0\n1 5\n2 5\n",
      "expected": "2\n1\n0\n"
    },
    {
      "stdin": "7 5\n0 0 1 1 2 2\n1 6\n2 3\n1 4\n2 3\n2 6\n",
      "expected": "4\n2\n0\n"
    }
  ],
  "offline-threshold-queries-practice": [
    {
      "stdin": "2 0 2\n0 0 -9\n0 1 9\n",
      "expected": "YES\nNO\n"
    },
    {
      "stdin": "4 3 4\n0 1 -2\n1 2 -2\n2 3 0\n0 2 -3\n0 3 0\n0 2 -2\n0 3 -2\n",
      "expected": "NO\nYES\nYES\nNO\n"
    },
    {
      "stdin": "1 0 0\n",
      "expected": ""
    }
  ],
  "prefix-tries-practice": [
    {
      "stdin": "0 2\na\nz\n",
      "expected": "0\n0\n"
    },
    {
      "stdin": "4 4\na\nab\nalps\na\na\nal\nab\nabc\n",
      "expected": "4\n1\n1\n0\n"
    },
    {
      "stdin": "1 0\nz\n",
      "expected": ""
    }
  ],
  "euler-tour-flattening-practice": [
    {
      "stdin": "1 2\n-5\n0\n0\n",
      "expected": "-5\n-5\n"
    },
    {
      "stdin": "5 4\n0 2 -3 7 -8\n0 0 1 2\n0\n1\n2\n4\n",
      "expected": "-2\n9\n-11\n-8\n"
    },
    {
      "stdin": "3 0\n3 2 1\n0 1\n",
      "expected": ""
    }
  ],
  "rerooting-tree-dp-practice": [
    {
      "stdin": "1\n",
      "expected": "0\n"
    },
    {
      "stdin": "5\n0 0 0 0\n",
      "expected": "4 7 7 7 7\n"
    },
    {
      "stdin": "5\n0 0 1 1\n",
      "expected": "6 5 9 8 8\n"
    },
    {
      "stdin": "2\n0\n",
      "expected": "1 1\n"
    }
  ],
  "digit-dp-practice": [
    {
      "stdin": "0 1\n",
      "expected": "1\n"
    },
    {
      "stdin": "1000000000000 1\n",
      "expected": "1000000000001\n"
    },
    {
      "stdin": "99 20\n",
      "expected": "1\n"
    },
    {
      "stdin": "10 2\n",
      "expected": "5\n"
    }
  ],
  "gcd-and-lcm-practice": [
    {
      "stdin": "2\n0 0\n1 0\n",
      "expected": "0\n0\n"
    },
    {
      "stdin": "2\n1000000000 999999999\n1000000000 1000000000\n",
      "expected": "999999999000000000\n1000000000\n"
    },
    {
      "stdin": "2\n4 16\n16 4\n",
      "expected": "16\n16\n"
    }
  ],
  "bitmask-dp-practice": [
    {
      "stdin": "1\n-7\n",
      "expected": "-7\n"
    },
    {
      "stdin": "3\n1 1 1\n1 1 1\n1 1 1\n",
      "expected": "3\n"
    },
    {
      "stdin": "3\n4 -3 5\n0 8 2\n-1 5 1\n",
      "expected": "-2\n"
    }
  ],
  "modular-inverses-practice": [
    {
      "stdin": "3\n0 7\n1 1000000000\n2 7\n",
      "expected": "NONE\n1\n4\n"
    },
    {
      "stdin": "3\n8 12\n7 9\n999999999 1000000000\n",
      "expected": "NONE\n4\n999999999\n"
    },
    {
      "stdin": "1\n1000000000 3\n",
      "expected": "1\n"
    }
  ],
  "tree-dp-practice": [
    {
      "stdin": "1\n-3\n",
      "expected": "0\n"
    },
    {
      "stdin": "4\n9 -1 -1 9\n0 1 2\n",
      "expected": "18\n"
    },
    {
      "stdin": "4\n6 3 3 3\n0 0 0\n",
      "expected": "9\n"
    },
    {
      "stdin": "3\n-1 -1 -1\n0 1\n",
      "expected": "0\n"
    }
  ],
  "probability-dp-practice": [
    {
      "stdin": "0 0\n",
      "expected": "1/1\n"
    },
    {
      "stdin": "2 2\n6 0\n",
      "expected": "0/1\n"
    },
    {
      "stdin": "2 1\n6 0\n",
      "expected": "1/1\n"
    },
    {
      "stdin": "20 20\n1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1\n",
      "expected": "1/3656158440062976\n"
    }
  ],
  "dag-dp-practice": [
    {
      "stdin": "1 0 0 0\n",
      "expected": "1\n"
    },
    {
      "stdin": "3 1 2 0\n0 1\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 5 0 2\n0 1\n0 1\n1 2\n1 2\n0 2\n",
      "expected": "5\n"
    },
    {
      "stdin": "33 64 0 32\n0 1\n0 1\n1 2\n1 2\n2 3\n2 3\n3 4\n3 4\n4 5\n4 5\n5 6\n5 6\n6 7\n6 7\n7 8\n7 8\n8 9\n8 9\n9 10\n9 10\n10 11\n10 11\n11 12\n11 12\n12 13\n12 13\n13 14\n13 14\n14 15\n14 15\n15 16\n15 16\n16 17\n16 17\n17 18\n17 18\n18 19\n18 19\n19 20\n19 20\n20 21\n20 21\n21 22\n21 22\n22 23\n22 23\n23 24\n23 24\n24 25\n24 25\n25 26\n25 26\n26 27\n26 27\n27 28\n27 28\n28 29\n28 29\n29 30\n29 30\n30 31\n30 31\n31 32\n31 32\n",
      "expected": "294967268\n"
    }
  ],
  "interval-dp-practice": [
    {
      "stdin": "1\n9 8\n",
      "expected": "0\n"
    },
    {
      "stdin": "2\n100 100 100\n",
      "expected": "1000000\n"
    },
    {
      "stdin": "4\n2 2 2 2 2\n",
      "expected": "24\n"
    },
    {
      "stdin": "6\n30 35 15 5 10 20 25\n",
      "expected": "15125\n"
    }
  ],
  "chinese-remainder-theorem-practice": [
    {
      "stdin": "3\n0 1 3 7\n3 7 0 1\n0 1 0 1\n",
      "expected": "3\n3\n0\n"
    },
    {
      "stdin": "3\n5 6 1 4\n5 6 2 3\n5 6 0 3\n",
      "expected": "5\n5\nNONE\n"
    },
    {
      "stdin": "1\n999998 999999 999999 1000000\n",
      "expected": "999998999999\n"
    }
  ],
  "knapsack-variants-practice": [
    {
      "stdin": "1 6\n2 10 1\n",
      "expected": "10\n"
    },
    {
      "stdin": "1 6\n2 10 -1\n",
      "expected": "30\n"
    },
    {
      "stdin": "2 7\n1 3 6\n2 7 2\n",
      "expected": "23\n"
    },
    {
      "stdin": "2 0\n1 99 -1\n3 3 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "1 400\n1 100000 1000000\n",
      "expected": "40000000\n"
    }
  ],
  "inclusion-exclusion-practice": [
    {
      "stdin": "0 2\n1 5\n",
      "expected": "0\n"
    },
    {
      "stdin": "12 3\n2 2 4\n",
      "expected": "6\n"
    },
    {
      "stdin": "1000000000000 2\n1 999983\n",
      "expected": "1000000000000\n"
    },
    {
      "stdin": "10 3\n6 7 10\n",
      "expected": "3\n"
    }
  ],
  "pigeonhole-principle-practice": [
    {
      "stdin": "1\n-27\n",
      "expected": "0 0\n"
    },
    {
      "stdin": "3\n1 1 1\n",
      "expected": "0 2\n"
    },
    {
      "stdin": "4\n-3 8 5 7\n",
      "expected": "1 1\n"
    },
    {
      "stdin": "4\n2 -1 5 1\n",
      "expected": "1 2\n"
    }
  ],
  "divide-and-conquer-dp-practice": [
    {
      "stdin": "1 1\n9\n",
      "expected": "81\n"
    },
    {
      "stdin": "4 3\n3 0 4 1\n",
      "expected": "26\n"
    },
    {
      "stdin": "5 5\n0 2 1 4 0\n",
      "expected": "21\n"
    },
    {
      "stdin": "7 4\n0 0 0 0 0 0 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "180 1\n1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000\n",
      "expected": "32400000000\n"
    }
  ],
  "convex-hull-trick-practice": [
    {
      "stdin": "1 99\n4\n",
      "expected": "0\n"
    },
    {
      "stdin": "4 100\n1 2 3 4\n",
      "expected": "109\n"
    },
    {
      "stdin": "5 0\n0 1 2 3 4\n",
      "expected": "4\n"
    },
    {
      "stdin": "2 10000\n0 10000\n",
      "expected": "100010000\n"
    }
  ],
  "knuth-optimization-practice": [
    {
      "stdin": "1\n99999\n",
      "expected": "0\n"
    },
    {
      "stdin": "4\n1 2 3 4\n",
      "expected": "19\n"
    },
    {
      "stdin": "4\n40 30 30 50\n",
      "expected": "300\n"
    },
    {
      "stdin": "6\n0 0 0 0 0 0\n",
      "expected": "0\n"
    }
  ],
  "matrix-exponentiation-practice": [
    {
      "stdin": "2 0 0 0 0\n",
      "expected": "1\n"
    },
    {
      "stdin": "2 0 0 0 1\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 4 2 0 2\n0 1\n0 1\n1 2\n0 2\n",
      "expected": "2\n"
    },
    {
      "stdin": "1 2 1000000000000 0 0\n0 0\n0 0\n",
      "expected": "959366170\n"
    }
  ],
  "probability-without-replacement-practice": [
    {
      "stdin": "0 0 0 0\n",
      "expected": "1/1\n"
    },
    {
      "stdin": "8 3 4 4\n",
      "expected": "0/1\n"
    },
    {
      "stdin": "50 50 25 25\n",
      "expected": "1/1\n"
    },
    {
      "stdin": "6 3 2 0\n",
      "expected": "1/5\n"
    },
    {
      "stdin": "6 3 2 1\n",
      "expected": "3/5\n"
    }
  ],
  "nim-game-practice": [
    {
      "stdin": "2\n7 7\n",
      "expected": "SECOND\n"
    },
    {
      "stdin": "3\n0 0 0\n",
      "expected": "SECOND\n"
    },
    {
      "stdin": "1\n1000000000\n",
      "expected": "FIRST 0 0\n"
    },
    {
      "stdin": "3\n0 1 3\n",
      "expected": "FIRST 2 1\n"
    }
  ],
  "sprague-grundy-practice": [
    {
      "stdin": "1 1\n2\n1\n",
      "expected": "SECOND\n"
    },
    {
      "stdin": "1 1\n2\n2\n",
      "expected": "FIRST\n"
    },
    {
      "stdin": "3 3\n1 1 2\n3 4 4\n",
      "expected": "SECOND\n"
    },
    {
      "stdin": "2 1\n1\n400 1\n",
      "expected": "FIRST\n"
    }
  ],
  "merge-sort-inversions-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "4\n4 3 2 1\n",
      "expected": "6\n"
    },
    {
      "stdin": "4\n3 3 3 3\n",
      "expected": "0\n"
    },
    {
      "stdin": "5\n-1 -4 0 -2 3\n",
      "expected": "3\n"
    }
  ],
  "meet-in-the-middle-practice": [
    {
      "stdin": "0 0\n",
      "expected": "1\n"
    },
    {
      "stdin": "0 3\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 0\n-2 2 0\n",
      "expected": "4\n"
    },
    {
      "stdin": "4 7\n-8 1 2 3\n",
      "expected": "0\n"
    },
    {
      "stdin": "30 0\n0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n",
      "expected": "1073741824\n"
    }
  ],
  "two-pointer-intersection-practice": [
    {
      "stdin": "0 0\n",
      "expected": "\n"
    },
    {
      "stdin": "0 2\n1 2\n",
      "expected": "\n"
    },
    {
      "stdin": "3 2\n-4 -4 9\n-4 9\n",
      "expected": "-4 9\n"
    },
    {
      "stdin": "2 2\n1 2\n3 4\n",
      "expected": "\n"
    }
  ],
  "deadline-job-sequencing-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3\n1 10\n1 20\n1 1\n",
      "expected": "20\n"
    },
    {
      "stdin": "4\n900 3\n900 7\n1 8\n2 3\n",
      "expected": "21\n"
    }
  ],
  "huffman-coding-practice": [
    {
      "stdin": "1\n99\n",
      "expected": "0\n"
    },
    {
      "stdin": "4\n1 1 1 1\n",
      "expected": "8\n"
    },
    {
      "stdin": "3\n1000000 1000000 1000000\n",
      "expected": "5000000\n"
    },
    {
      "stdin": "4\n1 2 5 10\n",
      "expected": "29\n"
    }
  ],
  "convex-hull-geometry-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3\n1 2\n1 2\n1 2\n",
      "expected": "1\n"
    },
    {
      "stdin": "5\n1 -3\n1 0\n1 0\n1 3\n1 5\n",
      "expected": "2\n"
    },
    {
      "stdin": "4\n-1000000 -1000000\n1000000 -1000000\n0 1000000\n0 0\n",
      "expected": "3\n"
    }
  ],
  "sweep-line-overlap-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "2\n0 1\n1 2\n",
      "expected": "1\n"
    },
    {
      "stdin": "4\n-5 2\n-3 2\n-3 1\n2 3\n",
      "expected": "3\n"
    }
  ],
  "boolean-rules-practice": [
    {
      "stdin": "0\n",
      "expected": ""
    },
    {
      "stdin": "4\n0 0 1\n1 1 0\n0 1 0\n1 1 1\n",
      "expected": "NO\nYES\nNO\nYES\n"
    },
    {
      "stdin": "1\n1 0 0\n",
      "expected": "NO\n"
    }
  ],
  "pattern-printing-practice": [
    {
      "stdin": "1 4\n",
      "expected": "####\n"
    },
    {
      "stdin": "3 1\n",
      "expected": "#\n#\n#\n"
    },
    {
      "stdin": "4 3\n",
      "expected": "###\n#.#\n#.#\n###\n"
    }
  ],
  "recurrence-space-proof-practice": [
    {
      "stdin": "1\n-7\n",
      "expected": "-7 1 1\n"
    },
    {
      "stdin": "3\n-2 0 6\n",
      "expected": "4 5 3\n"
    },
    {
      "stdin": "5\n1 1 1 1 1\n",
      "expected": "5 9 4\n"
    }
  ],
  "circular-doubly-linked-list-practice": [
    {
      "stdin": "0\n",
      "expected": ""
    },
    {
      "stdin": "5\nR\nB -8\nL\nF 0\nR\n",
      "expected": "EMPTY\n-8\n0\n"
    },
    {
      "stdin": "7\nF 1\nF 2\nB 3\nL\nR\nR\nR\n",
      "expected": "2\n3\n1\nEMPTY\n"
    }
  ],
  "chained-string-sets-practice": [
    {
      "stdin": "0\n",
      "expected": ""
    },
    {
      "stdin": "4\na\nab\nabc\na\n",
      "expected": "1\n2\n3\n3\n"
    },
    {
      "stdin": "3\nz\nz\nz\n",
      "expected": "1\n1\n1\n"
    }
  ],
  "maze-simple-paths-practice": [
    {
      "stdin": "1 1\n.\n",
      "expected": "1\n"
    },
    {
      "stdin": "1 2\n.#\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 3\n...\n.#.\n...\n",
      "expected": "2\n"
    },
    {
      "stdin": "3 3\n...\n...\n...\n",
      "expected": "12\n"
    }
  ],
  "sudoku-constraint-search-practice": [
    {
      "stdin": "0000\n0000\n0000\n0000\n",
      "expected": "1234\n3412\n2143\n4321\n"
    },
    {
      "stdin": "1100\n0000\n0000\n0000\n",
      "expected": "NONE\n"
    },
    {
      "stdin": "1230\n0004\n0000\n0000\n",
      "expected": "NONE\n"
    },
    {
      "stdin": "1234\n3412\n2143\n4321\n",
      "expected": "1234\n3412\n2143\n4321\n"
    }
  ],
  "subsequence-branch-and-bound-practice": [
    {
      "stdin": "0 0 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3 2 2\n2 2 2\n",
      "expected": "-1\n"
    },
    {
      "stdin": "5 3 12\n9 5 4 3 2\n",
      "expected": "12\n"
    },
    {
      "stdin": "3 2 0\n0 2 0\n",
      "expected": "0\n"
    }
  ],
  "avl-insertion-practice": [
    {
      "stdin": "0\n",
      "expected": "0 EMPTY\n"
    },
    {
      "stdin": "3\n10 30 20\n",
      "expected": "2 20\n"
    },
    {
      "stdin": "7\n1 2 3 4 5 6 7\n",
      "expected": "3 4\n"
    },
    {
      "stdin": "4\n-9 -9 -9 -9\n",
      "expected": "1 -9\n"
    }
  ],
  "b-tree-page-indexes-practice": [
    {
      "stdin": "1 3 5\n-2\n-3 -2 -1\n",
      "expected": "-1\n0\n-1\n"
    },
    {
      "stdin": "4 4 1\n-3 0 7 20\n-3 7 20 21\n",
      "expected": "0\n2\n3\n-1\n"
    },
    {
      "stdin": "3 0 2\n1 2 3\n",
      "expected": ""
    }
  ],
  "red-black-tree-invariants-practice": [
    {
      "stdin": "0\n",
      "expected": "YES\n"
    },
    {
      "stdin": "1\n5 R -1 -1\n",
      "expected": "NO\n"
    },
    {
      "stdin": "2\n2 B 1 -1\n1 B -1 -1\n",
      "expected": "NO\n"
    },
    {
      "stdin": "3\n8 B 1 -1\n4 R -1 2\n9 R -1 -1\n",
      "expected": "NO\n"
    },
    {
      "stdin": "3\n2 B 1 2\n1 B -1 -1\n3 B -1 -1\n",
      "expected": "YES\n"
    }
  ],
  "constructive-adjacent-permutation-practice": [
    {
      "stdin": "1\n",
      "expected": "1\n"
    },
    {
      "stdin": "2\n",
      "expected": "NONE\n"
    },
    {
      "stdin": "3\n",
      "expected": "NONE\n"
    },
    {
      "stdin": "4\n",
      "expected": "2 4 1 3\n"
    }
  ],
  "interactive-search-protocol-practice": [
    {
      "stdin": "1 1\n",
      "expected": "1\n"
    },
    {
      "stdin": "7 6\n",
      "expected": "4 6\n"
    },
    {
      "stdin": "8 1\n",
      "expected": "4 2 1\n"
    },
    {
      "stdin": "1000000 1000000\n",
      "expected": "500000 750000 875000 937500 968750 984375 992188 996094 998047 999024 999512 999756 999878 999939 999970 999985 999993 999997 999999 1000000\n"
    }
  ],
  "contest-stress-testing-practice": [
    {
      "stdin": "1 1\n",
      "expected": "PASS\n"
    },
    {
      "stdin": "25 3\n",
      "expected": "6 -18 -3 -10 -3 0\n"
    },
    {
      "stdin": "5 49\n",
      "expected": "1 -25 -14 -24 -14 0\n"
    },
    {
      "stdin": "0 799\n",
      "expected": "PASS\n"
    }
  ],
  "number-theoretic-transform-practice": [
    {
      "stdin": "1 1\n0\n3\n",
      "expected": "0\n"
    },
    {
      "stdin": "2 2\n-1 1\n1 1\n",
      "expected": "998244352 0 1\n"
    },
    {
      "stdin": "1 1\n1000000\n1000000\n",
      "expected": "757402647\n"
    },
    {
      "stdin": "4 3\n1 0 0 2\n2 -7 0\n",
      "expected": "2 998244346 0 4 998244339 0\n"
    }
  ],
  "fast-fourier-transform-practice": [
    {
      "stdin": "1 1\n0\n3\n",
      "expected": "0\n"
    },
    {
      "stdin": "2 2\n-1 1\n1 1\n",
      "expected": "-1 0 1\n"
    },
    {
      "stdin": "1 1\n1000\n-1000\n",
      "expected": "-1000000\n"
    },
    {
      "stdin": "4 3\n1 0 0 2\n2 -7 0\n",
      "expected": "2 -7 0 4 -14 0\n"
    },
    {
      "stdin": "256 256\n-1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000\n1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000\n",
      "expected": "-1000000 -2000000 -3000000 -4000000 -5000000 -6000000 -7000000 -8000000 -9000000 -10000000 -11000000 -12000000 -13000000 -14000000 -15000000 -16000000 -17000000 -18000000 -19000000 -20000000 -21000000 -22000000 -23000000 -24000000 -25000000 -26000000 -27000000 -28000000 -29000000 -30000000 -31000000 -32000000 -33000000 -34000000 -35000000 -36000000 -37000000 -38000000 -39000000 -40000000 -41000000 -42000000 -43000000 -44000000 -45000000 -46000000 -47000000 -48000000 -49000000 -50000000 -51000000 -52000000 -53000000 -54000000 -55000000 -56000000 -57000000 -58000000 -59000000 -60000000 -61000000 -62000000 -63000000 -64000000 -65000000 -66000000 -67000000 -68000000 -69000000 -70000000 -71000000 -72000000 -73000000 -74000000 -75000000 -76000000 -77000000 -78000000 -79000000 -80000000 -81000000 -82000000 -83000000 -84000000 -85000000 -86000000 -87000000 -88000000 -89000000 -90000000 -91000000 -92000000 -93000000 -94000000 -95000000 -96000000 -97000000 -98000000 -99000000 -100000000 -101000000 -102000000 -103000000 -104000000 -105000000 -106000000 -107000000 -108000000 -109000000 -110000000 -111000000 -112000000 -113000000 -114000000 -115000000 -116000000 -117000000 -118000000 -119000000 -120000000 -121000000 -122000000 -123000000 -124000000 -125000000 -126000000 -127000000 -128000000 -129000000 -130000000 -131000000 -132000000 -133000000 -134000000 -135000000 -136000000 -137000000 -138000000 -139000000 -140000000 -141000000 -142000000 -143000000 -144000000 -145000000 -146000000 -147000000 -148000000 -149000000 -150000000 -151000000 -152000000 -153000000 -154000000 -155000000 -156000000 -157000000 -158000000 -159000000 -160000000 -161000000 -162000000 -163000000 -164000000 -165000000 -166000000 -167000000 -168000000 -169000000 -170000000 -171000000 -172000000 -173000000 -174000000 -175000000 -176000000 -177000000 -178000000 -179000000 -180000000 -181000000 -182000000 -183000000 -184000000 -185000000 -186000000 -187000000 -188000000 -189000000 -190000000 -191000000 -192000000 -193000000 -194000000 -195000000 -196000000 -197000000 -198000000 -199000000 -200000000 -201000000 -202000000 -203000000 -204000000 -205000000 -206000000 -207000000 -208000000 -209000000 -210000000 -211000000 -212000000 -213000000 -214000000 -215000000 -216000000 -217000000 -218000000 -219000000 -220000000 -221000000 -222000000 -223000000 -224000000 -225000000 -226000000 -227000000 -228000000 -229000000 -230000000 -231000000 -232000000 -233000000 -234000000 -235000000 -236000000 -237000000 -238000000 -239000000 -240000000 -241000000 -242000000 -243000000 -244000000 -245000000 -246000000 -247000000 -248000000 -249000000 -250000000 -251000000 -252000000 -253000000 -254000000 -255000000 -256000000 -255000000 -254000000 -253000000 -252000000 -251000000 -250000000 -249000000 -248000000 -247000000 -246000000 -245000000 -244000000 -243000000 -242000000 -241000000 -240000000 -239000000 -238000000 -237000000 -236000000 -235000000 -234000000 -233000000 -232000000 -231000000 -230000000 -229000000 -228000000 -227000000 -226000000 -225000000 -224000000 -223000000 -222000000 -221000000 -220000000 -219000000 -218000000 -217000000 -216000000 -215000000 -214000000 -213000000 -212000000 -211000000 -210000000 -209000000 -208000000 -207000000 -206000000 -205000000 -204000000 -203000000 -202000000 -201000000 -200000000 -199000000 -198000000 -197000000 -196000000 -195000000 -194000000 -193000000 -192000000 -191000000 -190000000 -189000000 -188000000 -187000000 -186000000 -185000000 -184000000 -183000000 -182000000 -181000000 -180000000 -179000000 -178000000 -177000000 -176000000 -175000000 -174000000 -173000000 -172000000 -171000000 -170000000 -169000000 -168000000 -167000000 -166000000 -165000000 -164000000 -163000000 -162000000 -161000000 -160000000 -159000000 -158000000 -157000000 -156000000 -155000000 -154000000 -153000000 -152000000 -151000000 -150000000 -149000000 -148000000 -147000000 -146000000 -145000000 -144000000 -143000000 -142000000 -141000000 -140000000 -139000000 -138000000 -137000000 -136000000 -135000000 -134000000 -133000000 -132000000 -131000000 -130000000 -129000000 -128000000 -127000000 -126000000 -125000000 -124000000 -123000000 -122000000 -121000000 -120000000 -119000000 -118000000 -117000000 -116000000 -115000000 -114000000 -113000000 -112000000 -111000000 -110000000 -109000000 -108000000 -107000000 -106000000 -105000000 -104000000 -103000000 -102000000 -101000000 -100000000 -99000000 -98000000 -97000000 -96000000 -95000000 -94000000 -93000000 -92000000 -91000000 -90000000 -89000000 -88000000 -87000000 -86000000 -85000000 -84000000 -83000000 -82000000 -81000000 -80000000 -79000000 -78000000 -77000000 -76000000 -75000000 -74000000 -73000000 -72000000 -71000000 -70000000 -69000000 -68000000 -67000000 -66000000 -65000000 -64000000 -63000000 -62000000 -61000000 -60000000 -59000000 -58000000 -57000000 -56000000 -55000000 -54000000 -53000000 -52000000 -51000000 -50000000 -49000000 -48000000 -47000000 -46000000 -45000000 -44000000 -43000000 -42000000 -41000000 -40000000 -39000000 -38000000 -37000000 -36000000 -35000000 -34000000 -33000000 -32000000 -31000000 -30000000 -29000000 -28000000 -27000000 -26000000 -25000000 -24000000 -23000000 -22000000 -21000000 -20000000 -19000000 -18000000 -17000000 -16000000 -15000000 -14000000 -13000000 -12000000 -11000000 -10000000 -9000000 -8000000 -7000000 -6000000 -5000000 -4000000 -3000000 -2000000 -1000000\n"
    }
  ],
  "dag-bitset-reachability-practice": [
    {
      "stdin": "1 0 1\n0 0\n",
      "expected": "YES\n"
    },
    {
      "stdin": "64 2 3\n0 62\n62 63\n0 63\n63 63\n63 0\n",
      "expected": "YES\nYES\nNO\n"
    },
    {
      "stdin": "3 2 0\n0 1\n1 2\n",
      "expected": ""
    }
  ],
  "tagged-records-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "2\nN -1000000\nW a\n",
      "expected": "-999999\n"
    },
    {
      "stdin": "3\nW n\nW abc\nN 0\n",
      "expected": "4\n"
    }
  ],
  "streaming-language-tools-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "3\n1000000\n-1000000\n999999\n",
      "expected": "2000000000000\n"
    },
    {
      "stdin": "3\n-1\n-3\n7\n",
      "expected": "0\n"
    }
  ],
  "fixed-point-rounding-practice": [
    {
      "stdin": "0\n",
      "expected": ""
    },
    {
      "stdin": "4\n1 4999\n1 5000\n-1 4999\n-1 5000\n",
      "expected": "0\n1\n0\n-1\n"
    },
    {
      "stdin": "3\n1000000000 20000\n-1000000000 20000\n-123 0\n",
      "expected": "2000000000\n-2000000000\n0\n"
    }
  ],
  "typed-collections-and-parse-errors-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n\n"
    },
    {
      "stdin": "6\n+\n-0\n000\n++1\n-1000\n+1000\n",
      "expected": "3\n-1000 0 1000\n"
    },
    {
      "stdin": "3\n999999999\n-1001\n0a\n",
      "expected": "0\n\n"
    }
  ],
  "stable-counting-sort-practice": [
    {
      "stdin": "0 0\n",
      "expected": "\n"
    },
    {
      "stdin": "5 2\n2 10\n2 9\n2 -1\n0 8\n2 4\n",
      "expected": "8 10 9 -1 4\n"
    },
    {
      "stdin": "6 3\n3 9\n1 8\n0 7\n1 6\n3 5\n2 4\n",
      "expected": "7 8 6 4 9 5\n"
    }
  ],
  "least-significant-digit-radix-sort-practice": [
    {
      "stdin": "0\n",
      "expected": "\n"
    },
    {
      "stdin": "5\n101 11 100 1 10\n",
      "expected": "1 10 11 100 101\n"
    },
    {
      "stdin": "6\n999999999 9 0 900000000 1000000000 9\n",
      "expected": "0 9 9 900000000 999999999 1000000000\n"
    }
  ],
  "minimum-rooms-interval-partitioning-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "4\n-5 -2\n-2 0\n0 2\n2 5\n",
      "expected": "1\n"
    },
    {
      "stdin": "5\n0 10\n1 9\n2 8\n3 7\n4 6\n",
      "expected": "5\n"
    }
  ],
  "counting-unweighted-shortest-paths-practice": [
    {
      "stdin": "1 0\n",
      "expected": "0 1\n"
    },
    {
      "stdin": "4 1\n0 2\n",
      "expected": "-1 0\n"
    },
    {
      "stdin": "62 120\n0 1\n0 2\n1 3\n1 4\n2 3\n2 4\n3 5\n3 6\n4 5\n4 6\n5 7\n5 8\n6 7\n6 8\n7 9\n7 10\n8 9\n8 10\n9 11\n9 12\n10 11\n10 12\n11 13\n11 14\n12 13\n12 14\n13 15\n13 16\n14 15\n14 16\n15 17\n15 18\n16 17\n16 18\n17 19\n17 20\n18 19\n18 20\n19 21\n19 22\n20 21\n20 22\n21 23\n21 24\n22 23\n22 24\n23 25\n23 26\n24 25\n24 26\n25 27\n25 28\n26 27\n26 28\n27 29\n27 30\n28 29\n28 30\n29 31\n29 32\n30 31\n30 32\n31 33\n31 34\n32 33\n32 34\n33 35\n33 36\n34 35\n34 36\n35 37\n35 38\n36 37\n36 38\n37 39\n37 40\n38 39\n38 40\n39 41\n39 42\n40 41\n40 42\n41 43\n41 44\n42 43\n42 44\n43 45\n43 46\n44 45\n44 46\n45 47\n45 48\n46 47\n46 48\n47 49\n47 50\n48 49\n48 50\n49 51\n49 52\n50 51\n50 52\n51 53\n51 54\n52 53\n52 54\n53 55\n53 56\n54 55\n54 56\n55 57\n55 58\n56 57\n56 58\n57 59\n57 60\n58 59\n58 60\n59 61\n60 61\n",
      "expected": "31 73741817\n"
    }
  ],
  "functional-graphs-tails-and-cycles-practice": [
    {
      "stdin": "1\n0\n",
      "expected": "1\n"
    },
    {
      "stdin": "5\n1 0 3 2 2\n",
      "expected": "2 2 2 2 3\n"
    },
    {
      "stdin": "6\n1 2 3 4 5 5\n",
      "expected": "6 5 4 3 2 1\n"
    }
  ],
  "bottleneck-path-threshold-connectivity-practice": [
    {
      "stdin": "1 0\n",
      "expected": "0\n"
    },
    {
      "stdin": "4 2\n0 1 2\n2 3 2\n",
      "expected": "-1\n"
    },
    {
      "stdin": "4 5\n0 3 9\n0 1 2\n0 1 0\n1 2 1\n2 3 1\n",
      "expected": "1\n"
    }
  ],
  "weighted-interval-scheduling-dp-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "4\n0 2 -4\n2 3 -3\n0 3 -1\n3 4 -8\n",
      "expected": "0\n"
    },
    {
      "stdin": "4\n2 3 1000000000\n0 1 1000000000\n1 2 1000000000\n0 3 999999999\n",
      "expected": "3000000000\n"
    }
  ],
  "sum-over-subsets-zeta-transform-practice": [
    {
      "stdin": "0 2\n-7\n0\n0\n",
      "expected": "-7\n-7\n"
    },
    {
      "stdin": "3 4\n0 2 -5 4 7 -1 6 3\n7\n5\n6\n0\n",
      "expected": "16\n8\n8\n0\n"
    },
    {
      "stdin": "1 0\n1 2\n",
      "expected": ""
    }
  ],
  "mobius-inversion-coprime-pairs-practice": [
    {
      "stdin": "1\n",
      "expected": "0\n"
    },
    {
      "stdin": "10\n",
      "expected": "31\n"
    },
    {
      "stdin": "100000\n",
      "expected": "3039650753\n"
    }
  ],
  "exclusive-products-without-division-practice": [
    {
      "stdin": "1\n0\n",
      "expected": "1\n"
    },
    {
      "stdin": "4\n0 -2 0 3\n",
      "expected": "0 0 0 0\n"
    },
    {
      "stdin": "4\n-2 3 -4 0\n",
      "expected": "0 0 0 24\n"
    }
  ],
  "two-pointers-water-retention-practice": [
    {
      "stdin": "0\n",
      "expected": "0\n"
    },
    {
      "stdin": "5\n1 2 3 4 5\n",
      "expected": "0\n"
    },
    {
      "stdin": "6\n1000000000 0 0 0 0 1000000000\n",
      "expected": "4000000000\n"
    },
    {
      "stdin": "7\n4 1 3 1 2 1 5\n",
      "expected": "12\n"
    }
  ],
  "next-lexicographic-permutation-practice": [
    {
      "stdin": "1\n4\n",
      "expected": "4\n"
    },
    {
      "stdin": "4\n4 2 2 -1\n",
      "expected": "-1 2 2 4\n"
    },
    {
      "stdin": "5\n1 5 5 2 2\n",
      "expected": "2 1 2 5 5\n"
    },
    {
      "stdin": "3\n7 7 7\n",
      "expected": "7 7 7\n"
    }
  ]
};
