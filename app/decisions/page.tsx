import type { Metadata } from "next";

import { DecisionsContent } from "./DecisionsContent";

export const metadata: Metadata = {
  title: "Architecture Decisions Log | Julien Bouix",
  description:
    "Load-bearing architecture decisions (DEC-001 to DEC-007, Jan.-Jun. 2026) from the Epoch Associes M&A R&D build, with trade-offs and rejected alternatives.",
};

export default function DecisionsPage() {
  return <DecisionsContent />;
}
