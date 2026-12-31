import { TopicView } from "@/components/views/TopicView";
import { pageMetadata } from "@/lib/site";

export function generateMetadata() {
  return pageMetadata("topics/", "Policy subjects", "Browse Nepal’s technology policies by subject.");
}
export default function Topics() { return <TopicView />; }
