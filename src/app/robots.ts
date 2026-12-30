import type { MetadataRoute } from "next";
import { siteRoot } from "@/lib/site";

export default async function robots(): Promise<MetadataRoute.Robots> {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: (await siteRoot()) + "sitemap.xml",
  };
}
