import Link from "next/link";
import { TreeLab } from "@/components/tree-lab";

export const metadata = { title: "Tree Lab" };

export default function TreesLabPage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/lab">Back to Visual Lab</Link>
    <h1>Follow the branches.</h1>
    <p className="lede">Insert keys, compare traversal orders, and see how rotations and heap swaps change the tree.</p>
    <TreeLab/>
  </div>;
}
