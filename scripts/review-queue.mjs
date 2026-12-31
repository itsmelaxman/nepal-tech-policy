import { writeFileSync } from "node:fs";
import catalog from "../src/data/policies.json" with {type:"json"};
import reviews from "../src/data/reviews.json" with {type:"json"};
import commitments from "../src/data/commitments.json" with {type:"json"};
import agenda from "../src/data/agenda.json" with {type:"json"};

const queue = new Map();
for (const policy of catalog.policies) {
  const id = policy.slug === "hundred-governance-reform-items" ? "0" : policy.slug.match(/^item-(\d+)-/)?.[1];
  if (reviews[policy.slug] || commitments[policy.slug] || (id && agenda.items[id])) continue;
  const source = new URL(policy.officialUrl).href;
  if (!queue.has(source)) queue.set(source, []);
  queue.get(source).push({slug: policy.slug, title: policy.titleEn, hasNote: Boolean(policy.summaryEn && policy.summaryNe)});
}
const groups = [...queue].map(([source, entries]) => ({source, entries})).sort((a,b) => b.entries.length - a.entries.length);
writeFileSync("review-queue.json", JSON.stringify(groups, null, 2) + "\n");
console.log(groups.flatMap(g => g.entries).length, "records need review across", groups.length, "sources");
