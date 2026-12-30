import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const sourceDirs = ["reference-govtech", "GovTech", "../reference-govtech"]
  .map((repo) => path.join(ROOT, repo, "directory", "data"));
const PUBLIC_DATA_DIR = path.join(ROOT, "public", "data");
const SRC_DATA_DIR = path.join(ROOT, "src", "data");

const TECH_REGULATOR_IDS = [
  "moic",
  "mosti",
  "nta",
  "nic",
  "nrb",
  "police",
  "o-doinepal",
  "o-presscouncilnepal",
  "o-spc",
  "o-nast",
  "o-adboard",
  "ntc",
];

function cleanText(val) {
  if (typeof val !== "string") return "";
  return val.replace(/[\u0000-\u001F\u007F]/g, " ").trim();
}

function cleanUrl(val) {
  const s = cleanText(val);
  if (!s) return "";
  try {
    const u = new URL(s);
    if (u.protocol === "http:" || u.protocol === "https:") {
      return u.toString();
    }
    return "";
  } catch {
    return "";
  }
}

function cleanPerson(person) {
  if (!person || typeof person !== "object") {
    return { name: "", title: "", phone: "", email: "" };
  }
  return {
    name: cleanText(person.name),
    title: cleanText(person.title),
    phone: cleanText(person.phone),
    email: cleanText(person.email),
  };
}

function cleanCard(card) {
  return {
    id: cleanText(card.id),
    category: cleanText(card.category),
    name: cleanText(card.name),
    name_en: cleanText(card.name_en),
    kind: cleanText(card.kind),
    location: cleanText(card.location),
    location_from: cleanText(card.location_from),
    district: cleanText(card.district),
    province: cleanText(card.province),
    phone: cleanText(card.phone),
    toll_free: cleanText(card.toll_free),
    fax: cleanText(card.fax),
    whatsapp: cleanText(card.whatsapp),
    email: cleanText(card.email),
    website: cleanUrl(card.website),
    office_head: cleanPerson(card.office_head),
    spokesperson: cleanPerson(card.spokesperson),
    information_officer: cleanPerson(card.information_officer),
    grievance: {
      ...cleanPerson(card.grievance),
      url: cleanUrl(card.grievance?.url),
    },
    status: cleanText(card.status),
    source: cleanUrl(card.source),
    read_on: cleanText(card.read_on),
  };
}

function main() {
  const sourceDir = sourceDirs.find((dir) =>
    ["cards.json", "districts.json"].every((file) =>
      fs.statSync(path.join(dir, file), { throwIfNoEntry: false })?.isFile()
    )
  );
  if (!sourceDir) {
    throw new Error(
      "Missing GovTech cards.json or districts.json. From nepal-tech-policy run " +
      "git clone https://github.com/nirajbhusal/GovTech.git reference-govtech"
    );
  }
  const cardsPath = path.join(sourceDir, "cards.json");
  const districtsPath = path.join(sourceDir, "districts.json");

  fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });
  fs.mkdirSync(SRC_DATA_DIR, { recursive: true });

  const rawCards = JSON.parse(fs.readFileSync(cardsPath, "utf8"));
  const cleanedCards = (rawCards.cards || []).map(cleanCard);

  const categoryCounts = {};
  let liveCount = 0;
  for (const c of cleanedCards) {
    categoryCounts[c.category] = (categoryCounts[c.category] || 0) + 1;
    if (c.status === "live") liveCount += 1;
  }

  const directoryOutput = {
    read_on: cleanText(rawCards.read_on),
    total: cleanedCards.length,
    live_count: liveCount,
    category_counts: categoryCounts,
    cards: cleanedCards,
  };

  fs.writeFileSync(
    path.join(PUBLIC_DATA_DIR, "directory.json"),
    JSON.stringify(directoryOutput),
    "utf8"
  );

  // Copy districts.json
  const rawDistricts = fs.readFileSync(districtsPath, "utf8");
  JSON.parse(rawDistricts); // validate JSON
  fs.writeFileSync(path.join(PUBLIC_DATA_DIR, "districts.json"), rawDistricts, "utf8");

  // Extract tech regulators for static import
  const cardById = new Map(cleanedCards.map((c) => [c.id, c]));
  const regulators = TECH_REGULATOR_IDS.map((id) => cardById.get(id)).filter(Boolean);

  fs.writeFileSync(
    path.join(SRC_DATA_DIR, "regulators-data.json"),
    JSON.stringify({ read_on: directoryOutput.read_on, regulators }, null, 2),
    "utf8"
  );

  console.log(
    `Prepared ${cleanedCards.length} offices (${liveCount} live) and ${regulators.length} tech/civic regulators.`
  );
}

main();
