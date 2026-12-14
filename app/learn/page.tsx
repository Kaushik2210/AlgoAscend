import { Map } from "lucide-react";
import { Roadmap } from "@/components/roadmap";
import { accountsAvailable } from "@/lib/auth";

export const metadata = { title: "Learning roadmap" };

export default function Learn() {
  return <div className="shell inner-page course-page">
    <div className="section-marker eyebrow"><Map size={16} aria-hidden="true"/> ROADMAP</div>
    <h1>Your learning route.</h1>
    <Roadmap accountsEnabled={accountsAvailable()}/>
  </div>;
}
