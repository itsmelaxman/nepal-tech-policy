import test from "node:test";
import assert from "node:assert/strict";
import catalog from "../src/data/policies.json" with { type: "json" };
import authorities from "../src/data/authorities.json" with { type: "json" };
import agenda from "../src/data/agenda.json" with { type: "json" };
import reviews from "../src/data/reviews.json" with { type: "json" };

test("policy routes and topic counts match the bilingual catalog", () => {
  const { topics, policies } = catalog;
  assert.equal(new Set(policies.map(p => p.slug)).size, policies.length);
  for (const t of topics) assert.equal(policies.filter(p => p.topic === t.slug).length, t.count);
  for (const p of policies) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.ok(p.titleEn && p.titleNe && topics.some(t => t.slug === p.topic));
    const url = new URL(p.officialUrl);
    assert.match(url.protocol, /^https?:$/);
    assert.doesNotMatch(url.hostname, /govtechnepal/i);
  }
});

test("directory import excludes contact and personnel data", () => {
  for (const row of authorities) {
    assert.deepEqual(Object.keys(row).sort(), ["en","id","ne","readOn","website"]);
    assert.match(row.website, /^https:\/\//);
  }
});

test("each agenda note references the same PDF and a valid page", () => {
  const source = catalog.policies.find(p => p.slug === "hundred-governance-reform-items");
  for (const [item, [page, en, ne]] of Object.entries(agenda.items)) {
    const row = item === "0" ? source : catalog.policies.find(p => p.slug.startsWith("item-" + item + "-"));
    assert.equal(new URL(row.officialUrl).href, new URL(source.officialUrl).href);
    assert.ok(page >= 1 && page <= 19 && en && ne);
  }
  for (const [slug, review] of Object.entries(reviews)) {
    assert.ok(catalog.policies.some(p => p.slug === slug));
    assert.ok(review.checked && review.en.overview && review.ne.overview);
  }
});

test("commitment summaries point to the reviewed edition", async () => {
  const {default: notes} = await import("../src/data/commitments.json", {with:{type:"json"}});
  const source = catalog.policies.find(p => p.slug === "national-commitment");
  for (const [slug, note] of Object.entries(notes)) {
    assert.equal(catalog.policies.find(p => p.slug === slug)?.officialUrl, source.officialUrl);
    assert.ok(note.en && note.ne && note.page >= 1 && note.page <= 22);
  }
});
