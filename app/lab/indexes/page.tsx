import Link from "next/link";
import { IndexLab } from "@/components/index-lab";

export const metadata = { title: "Index Lab" };

export default function IndexLabPage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/lab">Back to Visual Lab</Link>
    <h1>Look up a prefix or range.</h1>
    <p className="lede">Follow the nodes touched by a trie lookup or a segment tree query.</p>
    <IndexLab/>
  </div>;
}
