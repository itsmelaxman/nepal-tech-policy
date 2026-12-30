import type { Metadata } from "next";
import { SecurityView } from "@/components/views/SecurityView";

export const metadata: Metadata = {
  title: "Security & Accessibility",
  description:
    "Industry-standard static web security controls and WCAG 2.1 AA+ accessibility features implemented in the Nepal Tech Policy Guide.",
};

export default function SecurityAccessibilityPage() {
  return <SecurityView />;
}
