import { AboutView } from "@/components/views/AboutView";
import { pageMetadata } from "@/lib/site";

export function generateMetadata() {
  return pageMetadata("about/", "About and sources", "How the guide uses publisher documents, reviews summaries and handles corrections.");
}
export default function About() { return <AboutView />; }
