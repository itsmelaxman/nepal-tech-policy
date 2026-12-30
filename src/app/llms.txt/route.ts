import { siteRoot } from "@/lib/site";
import catalog from "@/data/govtech-policies.json";

export async function GET() {
  const root = await siteRoot();
  const lines = [
    "# Nepal Tech Policy Guide",
    "",
    "> Independent English and Nepali reference for technology policy in Nepal.",
    "",
    "Check the issuing authority’s latest text and amendments before relying on any entry. Drafts and bills may never take effect.",
    "",
    "## Guide",
    "",
    `- [Search policies](${root})`,
    `- [Security and accessibility](${root}security-accessibility/)`,
    `- [Sitemap](${root}sitemap.xml)`,
  ];
  for (const topic of catalog.topics) {
    lines.push("", `## ${topic.en}`, "");
    for (const policy of catalog.policies.filter(p => p.topic === topic.slug)) {
      const title = policy.titleEn.replace(/[\[\]\n]/g, " ");
      lines.push(`- [${title}](${root}documents/${policy.slug}/)`);
    }
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
