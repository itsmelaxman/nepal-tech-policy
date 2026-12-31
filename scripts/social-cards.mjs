import { mkdirSync, readFileSync, statSync } from "node:fs";
import sharp from "sharp";

const { policies, topics } = JSON.parse(readFileSync("src/data/policies.json", "utf8"));
mkdirSync("public/cards", { recursive: true });
const changed = Math.max(statSync("src/data/policies.json").mtimeMs, statSync(import.meta.filename).mtimeMs);
function escape(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
for (const p of policies) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw Error("Invalid slug");
  const output = "public/cards/" + p.slug + ".png";
  if (statSync(output, { throwIfNoEntry: false })?.mtimeMs > changed) continue;
  const topic = topics.find(t => t.slug === p.topic);
  const lines = [""];
  for (const word of p.titleEn.split(/\s+/)) {
    if (lines.at(-1).length + word.length > 33) lines.push("");
    lines[lines.length - 1] += word + " ";
  }
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#eef3fb"/>
    <rect width="1200" height="14" fill="#003893"/>
    <circle cx="84" cy="96" r="14" fill="#dc143c"/>
    <g font-family="sans-serif" fill="#003893" font-size="32">
    <text x="116" y="107" font-weight="bold">Nepal Tech Policy Guide</text>
    ${lines.slice(0,4).map((line,i) => `<text x="72" y="${238+i*73}" font-size="51" font-weight="bold" fill="#0f172a">${escape(line)}${i===3 && lines.length>4 ? "…" : ""}</text>`).join("")}
    <text x="72" y="555">${escape(topic.en)}</text></g></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(output);
}
