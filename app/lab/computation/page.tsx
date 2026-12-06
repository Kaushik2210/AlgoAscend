import Link from "next/link";
import { ComputationLab } from "@/components/computation-lab";

export const metadata = { title: "Computation Lab" };

export default function ComputationLabPage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/lab">Back to Visual Lab</Link>
    <h1>Trace the decisions.</h1>
    <p className="lede">Follow recursive calls, undo a choice, or fill a dynamic programming table one transition at a time.</p>
    <ComputationLab/>
  </div>;
}
