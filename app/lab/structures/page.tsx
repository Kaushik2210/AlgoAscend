import Link from "next/link";
import { StructureLab } from "@/components/structure-lab";

export const metadata = { title: "Data Structure Lab" };

export default function StructureLabPage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/lab">Back to Visual Lab</Link>
    <h1>Stacks, queues, and linked lists.</h1>
    <p className="lede">Apply the same commands to each structure and watch which value is added, read, or removed.</p>
    <StructureLab/>
  </div>;
}
