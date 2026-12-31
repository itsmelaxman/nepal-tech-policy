// Optional offline import. Only institution names and websites are retained.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const source = process.argv[2] ?? "../reference-govtech";
const { cards } = JSON.parse(readFileSync(join(source, "directory/data/cards.json"), "utf8"));
const ids = ["moic", "nta", "nrb", "sebon", "nia"];
const authorities = ids.map(id => {
  const row = cards.find(card => card.id === id);
  if (!row?.name || !row.name_en || !row.website.startsWith("https://")) {
    throw new Error("Missing institution " + id);
  }
  return { id, en: row.name_en, ne: row.name, website: new URL(row.website).origin, readOn: row.read_on };
});
writeFileSync("src/data/authorities.json", JSON.stringify(authorities, null, 2) + "\n");
