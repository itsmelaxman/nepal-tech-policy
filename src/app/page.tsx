import { pageMetadata } from "@/lib/site";
import { HomeView } from "@/components/views/HomeView";

export function generateMetadata() {
  return pageMetadata("", "Nepal’s Technology Laws and Policies",
    "Search Nepal’s technology laws, policies and regulations in English or Nepali. Browse topics from digital payments to cybersecurity and find original documents.");
}

export default function HomePage() {
  return <HomeView />;
}
