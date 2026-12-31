import type { MetadataRoute } from "next";
import { siteRoot } from "@/lib/site";
import { guideRoutes } from "@/lib/routes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const root = await siteRoot();
  return guideRoutes.map(path => ({ url: root + path }));
}
