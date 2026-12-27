import Link from "next/link";
import { Timer } from "lucide-react";
import { InterviewRehearsal } from "@/components/interview-rehearsal";
import { lessons } from "@/lib/curriculum";

export const metadata = { title: "Interview rehearsal" };

const topics: Record<string,string> = {
  "two-cursors":"Dynamic programming",
  "divisible-grid-routes":"Dynamic programming",
  "cancel-broadcast":"Graphs",
  "tree-pickup":"Graphs",
  "scrambled-strings":"Dynamic programming",
  "switch-columns":"Dynamic programming",
  "prize-walk":"Graphs",
  "maximum-layers":"Graphs",
  "end-multipliers":"Dynamic programming",
  "rotating-dial":"Dynamic programming",
  "outrun-the-fire":"Graphs",
  "forced-road-mst":"Graphs",
  "solid-rectangles":"Dynamic programming",
  "increasing-swap-cost":"Dynamic programming",
  "tree-distance-pairs":"Graphs",
  "forbidden-turns":"Graphs",
  "equal-towers":"Dynamic programming",
  "nonempty-dot-product":"Dynamic programming",
  "finite-route-count":"Graphs",
  "subdivided-roads":"Graphs",
  "exact-color-runs":"Dynamic programming",
  "profitable-plans":"Dynamic programming",
  "color-path-score":"Graphs",
  "safest-crossing":"Graphs",
  "disjoint-segment-sum":"Dynamic programming",
  "line-break-cost":"Dynamic programming",
  "bus-transfers":"Graphs",
  "route-before-deadline":"Graphs",
  "limited-trades":"Dynamic programming",
  "one-mismatch-window":"Dynamic programming",
  "visit-every-station":"Graphs",
  "reverse-road-route":"Graphs",
  "shift-partition":"Dynamic programming",
  "burst-balloons":"Dynamic programming",
  "keys-and-doors":"Graphs",
  "shared-delivery-route":"Graphs",
  "subsequence-embeddings":"Dynamic programming",
  "minimum-start-energy":"Dynamic programming",
  "ticket-itinerary":"Graphs",
  "timetable-route":"Graphs",
  "palindrome-cut-budget":"Dynamic programming",
  "target-sign-count":"Dynamic programming",
  "discounted-route":"Graphs",
  "parallel-build-schedule":"Graphs",
  "interview-unique-window":"Arrays and strings",
  "interview-prefix-map":"Arrays and strings",
  "interview-cycle-entry":"Linked structures",
  "interview-grid-bfs":"Graphs",
  "interview-lru-cache":"Linked structures",
  "minimum-jumps-by-bfs-layers":"Graphs",
  "median-of-two-sorted-streams":"Binary search",
  "nearest-service-station-multi-source-bfs":"Graphs",
  "interleaving-two-event-streams":"Dynamic programming",
  "shortest-signed-subarray-threshold":"Arrays and strings",
  "kth-value-in-row-sorted-grids":"Binary search",
  "merge-records-by-shared-identifiers":"Graphs",
  "safe-workflow-states":"Graphs",
  "alternating-color-route":"Graphs",
  "minimum-cut-order-cost":"Dynamic programming",
  "two-courier-grid":"Dynamic programming",
};

export default function InterviewPage() {
  const mocks = lessons
    .filter(lesson => lesson.stage === 14 && lesson.minutes === 30)
    .map(({id, title, problem}) => ({id, title, problem, topic: topics[id] ?? "Other"}));
  return <div className="shell inner-page">
    <div className="section-marker eyebrow"><Timer size={16} aria-hidden="true"/> INTERVIEW PREP</div>
    <h1>Rehearse your interview.</h1>
    <p className="lede">Run a coding mock, a full technical round, or a two-minute behavioral answer.</p>
    <InterviewRehearsal mocks={mocks}/>
    <Link className="text-link" href="/learn">Back to the roadmap</Link>
  </div>;
}
