import type { Metadata } from "next";
import { RoutePage } from "@/components/RoutePage";

export const metadata: Metadata = { robots: { index: false } };

export default function Page() {
  return <RoutePage route="/examples/governance-agent-activity" />;
}
