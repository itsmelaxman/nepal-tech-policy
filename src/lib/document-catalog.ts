import catalog from "@/data/govtech-policies.json";
import { isPdf } from "./documents";

export function findDocument(slug: string) {
  return catalog.policies.find(p => p.slug === slug && isPdf(p.officialUrl));
}
