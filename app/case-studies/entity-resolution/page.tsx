import type { Metadata } from "next";

import { EntityResolutionContent } from "./EntityResolutionContent";

export const metadata: Metadata = {
  title: "Entity Resolution Case Study | Julien Bouix",
  description:
    "How a 3-tier entity resolution cascade resolves 500,000 French company entities per day at $0.002 blended cost with 0% hallucinated SIREN IDs.",
};

export default function EntityResolutionPage() {
  return <EntityResolutionContent />;
}
