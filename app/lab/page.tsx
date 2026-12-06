import Link from "next/link";
import { FlaskConical, ArrowUpRight } from "lucide-react";
import { TracePanel } from "@/components/trace-panel";

export const metadata = { title: "Visual Lab" };

export default async function Lab({searchParams}: {searchParams: Promise<{algorithm?: string}>}) {
  const { algorithm } = await searchParams;
  return <div className="shell inner-page"><div className="section-marker eyebrow"><FlaskConical size={16}/> VISUAL LAB</div><h1>Inspect every step.</h1><p className="lede">Change the input and see how each operation changes the algorithm’s state.</p><div className="lab-grid"><TracePanel battle initial={algorithm === "bubble" || algorithm === "accumulate" ? algorithm : "binary"}/><aside className="surface lab-notes"><h2>Try an experiment</h2><p>Search for a number that falls between two values. Which comparison tells you it is missing?</p><p><Link className="text-link" href="/lab/structures">Stacks, queues, and linked lists</Link></p><p><Link className="text-link" href="/lab/graphs">Graph experiments</Link></p><p><Link className="text-link" href="/lab/trees">Tree traversal, rotations, and heaps</Link></p><p><Link className="text-link" href="/lab/indexes">Tries and segment trees</Link></p><p><Link className="text-link" href="/lab/computation">Recursion, backtracking, and DP</Link></p><p>Then try Bubble Sort with an already sorted array. Compare the operation count with the reverse order.</p><Link className="text-link" href="/learn/binary-search">Learn the reasoning <ArrowUpRight size={16}/></Link></aside></div></div>;
}
