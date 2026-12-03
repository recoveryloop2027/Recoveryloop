import { Link2Off } from "lucide-react";
import { PublicFrame } from "@/components/public-frame";
import { Panel } from "@/components/ui";

export default function AccessEnded() {
  return (
    <PublicFrame>
      <Panel className="mt-6 text-center">
        <Link2Off size={44} className="mx-auto text-ink-soft" aria-hidden />
        <h1 className="mt-4 text-2xl font-semibold">Access ended</h1>
        <p className="mt-2 text-ink-soft">
          This link has expired or the owner has stopped sharing. If you still need access, ask them to share again.
        </p>
      </Panel>
    </PublicFrame>
  );
}
