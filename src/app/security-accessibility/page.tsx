import { pageMetadata } from "@/lib/site";
import { SecurityView } from "@/components/views/SecurityView";

export function generateMetadata() {
  return pageMetadata("security-accessibility/", "Security & Accessibility",
    "Learn how Nepal Tech Policy Guide handles searches, preferences and PDFs, and how to adjust the display or navigate with a keyboard.");
}

export default function SecurityAccessibilityPage() {
  return <SecurityView />;
}
