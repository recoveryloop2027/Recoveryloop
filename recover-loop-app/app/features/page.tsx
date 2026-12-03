import type { Metadata } from "next";
import { FeatureMap } from "./feature-map";

// Internal page: every feature in the product specification, with links to its demo screen.
export const metadata: Metadata = { title: "Feature map", robots: { index: false, follow: false } };

export default function Page() {
  return <FeatureMap />;
}
