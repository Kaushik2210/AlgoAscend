import Link from "next/link";
import { StudyDashboard } from "@/components/study-dashboard";

export const metadata = { title: "Learning progress" };

export default function ProgressPage() {
  return <div className="shell inner-page">
    <Link className="text-link" href="/learn">Back to roadmap</Link>
    <h1>Your learning progress.</h1>
    <p className="lede">Review completed work, find your next lesson, and see what’s due for revision.</p>
    <StudyDashboard/>
  </div>;
}
