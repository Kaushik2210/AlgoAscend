import Link from "next/link";
import { LearningPathMap } from "@/components/learning-path-map";

export const metadata = { title: "Learning paths" };

export default function LearningPathsPage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/learn">Back to roadmap</Link>
    <h1>Choose a learning path.</h1>
    <p className="lede">See how concepts build on each other and find a lesson to start or review.</p>
    <LearningPathMap/>
  </div>;
}
