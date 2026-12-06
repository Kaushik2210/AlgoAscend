import Link from "next/link";
import { GraphLab } from "@/components/graph-lab";

export const metadata = { title: "Graph Lab" };

export default function GraphLabPage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/lab">Back to Visual Lab</Link>
    <h1>Follow the graph.</h1>
    <p className="lede">Edit a network and compare traversal, shortest paths, and spanning forests.</p>
    <GraphLab/>
  </div>;
}
