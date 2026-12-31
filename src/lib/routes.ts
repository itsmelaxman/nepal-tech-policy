import catalog from "@/data/policies.json";
export const guideRoutes = [
  "", "security-accessibility/", "about/", "topics/",
  ...catalog.topics.map(t => `topics/${t.slug}/`),
  ...catalog.policies.flatMap(p => [`documents/${p.slug}/`, `ne/documents/${p.slug}/`]),
];
