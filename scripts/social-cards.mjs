import { mkdirSync, readFileSync, statSync } from "node:fs";
import sharp from "sharp";

const { policies, topics } = JSON.parse(readFileSync("src/data/policies.json", "utf8"));
mkdirSync("public/cards", { recursive: true });
const changed = Math.max(
  statSync("src/data/policies.json").mtimeMs,
  statSync(import.meta.filename).mtimeMs,
);

function escape(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrapLines(text, maxChars = 38, maxLines = 3) {
  const lines = [""];
  for (const word of String(text ?? "").trim().split(/\s+/)) {
    if (!word) continue;
    const current = lines[lines.length - 1];
    if (current && current.length + 1 + word.length > maxChars) {
      lines.push(word);
    } else {
      lines[lines.length - 1] = current ? `${current} ${word}` : word;
    }
  }
  if (lines.length > maxLines) {
    const trimmed = lines.slice(0, maxLines);
    trimmed[maxLines - 1] = `${trimmed[maxLines - 1].replace(/[.,;:\s]+$/, "")}…`;
    return trimmed;
  }
  return lines;
}

function renderCardSvg({ title, badge, footerLeft, footerRight }) {
  const titleLines = wrapLines(title, 36, 3);
  const startY = titleLines.length === 1 ? 300 : titleLines.length === 2 ? 268 : 242;
  const badgeText = escape(badge);
  const badgeWidth = Math.min(540, Math.max(180, badge.length * 12 + 44));

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#f1f5f9"/>
    <rect x="44" y="44" width="1112" height="542" rx="24" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
    <rect x="44" y="44" width="1112" height="10" rx="5" fill="#003893"/>
    <rect x="92" y="96" width="10" height="32" rx="5" fill="#dc143c"/>
    <text x="116" y="121" font-family="system-ui, -apple-system, sans-serif" font-size="25" font-weight="700" fill="#003893">Nepal Tech Policy Guide</text>
    <rect x="${1108 - badgeWidth}" y="90" width="${badgeWidth}" height="42" rx="21" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
    <text x="${1108 - badgeWidth / 2}" y="117" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="600" fill="#1e40af">${badgeText}</text>
    ${titleLines
      .map(
        (line, i) =>
          `<text x="92" y="${startY + i * 64}" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="700" fill="#0f172a">${escape(line)}</text>`,
      )
      .join("")}
    <line x1="92" y1="494" x2="1108" y2="494" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="92" y="542" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="600" fill="#334155">${escape(footerLeft)}</text>
    <text x="1108" y="542" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="500" fill="#64748b">${escape(footerRight)}</text>
  </svg>`;
}

// Default site-wide OpenGraph card (home, topics, about, security pages)
const defaultOutput = "public/cards/default.png";
if (!(statSync(defaultOutput, { throwIfNoEntry: false })?.mtimeMs > changed)) {
  const svg = renderCardSvg({
    title: "Acts, Policies & Digital Governance in Nepal",
    badge: "English & Nepali",
    footerLeft: `${policies.length} Official Policy Documents · ${topics.length} Topics`,
    footerRight: "itsmelaxman.github.io/nepal-tech-policy",
  });
  await sharp(Buffer.from(svg)).png().toFile(defaultOutput);
}

for (const p of policies) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw Error("Invalid slug");
  const output = "public/cards/" + p.slug + ".png";
  if (statSync(output, { throwIfNoEntry: false })?.mtimeMs > changed) continue;
  const topic = topics.find((t) => t.slug === p.topic);
  const svg = renderCardSvg({
    title: p.titleEn,
    badge: topic?.en ?? "Tech Policy",
    footerLeft: p.sourceLabel || "Official Publication",
    footerRight: p.year ? `Published ${p.year}` : "Verified Source",
  });
  await sharp(Buffer.from(svg)).png().toFile(output);
}
