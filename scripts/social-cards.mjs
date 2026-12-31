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

function wrapLines(text, maxChars = 32, maxLines = 3) {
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
  const titleLines = wrapLines(title, 31, 3);
  const startY = titleLines.length === 1 ? 305 : titleLines.length === 2 ? 268 : 238;
  const badgeText = escape(badge);
  const badgeWidth = Math.min(480, Math.max(190, badge.length * 13 + 48));

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#091938"/>
        <stop offset="60%" stop-color="#0f2957"/>
        <stop offset="100%" stop-color="#15356e"/>
      </linearGradient>
      <linearGradient id="accent" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#dc143c"/>
        <stop offset="55%" stop-color="#e11d48"/>
        <stop offset="100%" stop-color="#3b82f6"/>
      </linearGradient>
    </defs>

    <!-- Full-bleed background (no inner card box so WhatsApp/social frames look seamless) -->
    <rect width="1200" height="630" fill="url(#bg)"/>
    <circle cx="1120" cy="80" r="240" fill="#ffffff" fill-opacity="0.035"/>
    <circle cx="1020" cy="560" r="190" fill="#dc143c" fill-opacity="0.08"/>
    <rect width="1200" height="10" fill="url(#accent)"/>

    <!-- Header brand + category pill -->
    <rect x="76" y="68" width="8" height="34" rx="4" fill="#dc143c"/>
    <text x="98" y="94" font-family="system-ui, -apple-system, sans-serif" font-size="27" font-weight="700" fill="#ffffff" letter-spacing="-0.3">Nepal Tech Policy Guide</text>
    <rect x="${1124 - badgeWidth}" y="62" width="${badgeWidth}" height="44" rx="22" fill="#ffffff" fill-opacity="0.12" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.5"/>
    <text x="${1124 - badgeWidth / 2}" y="91" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="600" fill="#e2e8f0">${badgeText}</text>

    <!-- Main title -->
    ${titleLines
      .map(
        (line, i) =>
          `<text x="76" y="${startY + i * 70}" font-family="system-ui, -apple-system, sans-serif" font-size="54" font-weight="700" fill="#ffffff" letter-spacing="-0.8">${escape(line)}</text>`,
      )
      .join("")}

    <!-- Clean footer divider & metadata -->
    <line x1="76" y1="506" x2="1124" y2="506" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>
    <text x="76" y="558" font-family="system-ui, -apple-system, sans-serif" font-size="23" font-weight="600" fill="#cbd5e1">${escape(footerLeft)}</text>
    <text x="1124" y="558" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="21" font-weight="500" fill="#94a3b8">${escape(footerRight)}</text>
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
