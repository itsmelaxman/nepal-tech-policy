import { reviewFor } from "./reviews";
import catalog from "@/data/policies.json";
import authorities from "@/data/authorities.json";

export const { policies, topics } = catalog;
export type Policy = typeof policies[number];
export const bySlug = new Map(policies.map(p => [p.slug, p]));
export const topicBySlug = new Map(topics.map(t => [t.slug, t]));
export const titleOf = (p: Policy, locale: "en" | "ne") => locale === "ne" ? p.titleNe : p.titleEn;
export const documentPath = (slug: string, locale: "en" | "ne") =>
  `${locale === "ne" ? "/ne" : ""}/documents/${slug}/`;

const aliases = new Map(Object.entries({
  gopaniyata: "privacy", gopaniyataa: "privacy", suchana: "information",
  soochana: "information", bhuktani: "payment", bhuktanee: "payment",
  dursanchar: "telecom", bidhyutiya: "electronic", bidyutiya: "electronic",
  karobar: "transaction", ain: "act", niyamawali: "rules", niti: "policy",
  suraksha: "security", cyber: "cyber", nagarik: "citizen", parichaya: "identity",
}));
function normalize(value: string) {
  return value.normalize("NFC").toLowerCase()
    .replace(/[०-९]/g, d => String(d.charCodeAt(0) - 0x966))
    .replace(/[.]/g, "").replace(/[^\p{L}\p{M}\d]+/gu, " ").trim();
}
const searchIndex = new Map(policies.map(p => [p.slug, normalize([
  p.searchText, p.titleEn, p.titleNe, p.shortName, p.sourceLabel, p.kindEn, p.kindNe,
  p.yearAD, p.yearBS, p.summaryEn, p.summaryNe, reviewFor(p.slug, "en")?.overview, reviewFor(p.slug, "ne")?.overview,
].join(" "))]));
export function searchMatcher(query: string) {
  const words = normalize(query).split(" ");
  return (p: Policy) => {
    const text = searchIndex.get(p.slug) ?? "";
    return words.every(w => text.includes(w) || text.includes(aliases.get(w) ?? w));
  };
}
export function sourceName(p: Policy, locale: "en" | "ne") {
  const host = new URL(p.officialUrl).hostname.replace(/^www\./, "");
  return authorities.find(a => new URL(a.website).hostname.replace(/^www\./, "") === host)?.[locale] ?? host;
}
