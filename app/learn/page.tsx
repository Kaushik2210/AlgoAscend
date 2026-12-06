import { Map } from "lucide-react";
import { Roadmap } from "@/components/roadmap";
import { accountsAvailable } from "@/lib/auth";
import { lessons, stages } from "@/lib/curriculum";

export const metadata = { title: "Learning roadmap" };

export default function Learn() {
  return <div className="shell inner-page"><div className="section-marker eyebrow"><Map size={16}/> ROADMAP</div><h1>Your learning route.</h1><p className="lede">Start with a recommendation or explore {lessons.length} lessons across {stages.length} stages.</p><Roadmap accountsEnabled={accountsAvailable()}/></div>;
}
