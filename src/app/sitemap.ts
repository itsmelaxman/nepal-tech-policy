import type { MetadataRoute } from "next";
import { siteRoot } from "@/lib/site";
import catalog from "@/data/govtech-policies.json";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const root = await siteRoot();
  return [
    { url: root },
    { url: root + "security-accessibility/" },
    ...catalog.policies.map(({ slug }) => ({ url: root + `documents/${slug}/` })),
  ];
}
