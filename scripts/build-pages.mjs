import { execFileSync } from "node:child_process";
import { appendFileSync, cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

// Build separately so the server-only PDF route and unrelated directory data
// never enter the Pages artifact, and a running dev server keeps its cache.
const root = process.cwd();
const work = mkdtempSync(path.join(root, ".pages-"));
const output = path.join(root, "pages-dist");
const origin = new URL(process.env.SITE_URL || "https://itsmelaxman.github.io").origin;
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "/nepal-tech-policy";
try {
  for (const name of ["package.json", "next.config.ts", "tsconfig.json", "eslint.config.mjs", "public", "src"]) {
    cpSync(name, path.join(work, name), {
      recursive: true,
      filter: file => path.relative(root, file) !== "src/app/documents/[slug]/file",
    });
  }
  // The server build reads request headers for canonical URLs. Only the
  // static build knows its origin and document routes at compilation time.
  for (const prefix of ["documents", "ne/documents", "topics"]) {
    appendFileSync(path.join(work, "src/app", prefix, "[slug]/page.tsx"), `
import catalog from "@/data/policies.json";
export function generateStaticParams() {
  return catalog.${prefix === "topics" ? "topics" : "policies"}.map(({ slug }) => ({ slug }));
}
`);
  }
  // Static route flags must be literal exports. Only add them to this copy.
  for (const route of ["llms.txt/route.ts", "sitemap.ts", "robots.ts"]) {
    appendFileSync(path.join(work, "src/app", route), '\nexport const dynamic = "force-static";\n');
  }
  execFileSync(process.execPath, [path.resolve("node_modules/next/dist/bin/next"), "build"], {
    cwd: work,
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_PAGES: "true", SITE_URL: origin, NEXT_PUBLIC_BASE_PATH: base },
  });
  const out = path.join(work, "out");
  const read = name => readFileSync(path.join(out, name), "utf8");
  const sitemap = read("sitemap.xml");
  const llms = read("llms.txt");
  const url = origin + base + "/";
  if (!read("robots.txt").includes(url + "sitemap.xml")) throw Error("Invalid sitemap URL");
  const { policies, topics } = JSON.parse(readFileSync("src/data/policies.json", "utf8"));
  for (const route of ["", "security-accessibility/", "about/", "topics/",
    ...topics.map(t => "topics/" + t.slug + "/"),
    ...policies.flatMap(p => ["documents/" + p.slug + "/", "ne/documents/" + p.slug + "/"])]) {
    const html = read(route + "index.html");
    if (!html.includes('rel="canonical" href="' + url + route + '"') ||
        !sitemap.includes("<loc>" + url + route + "</loc>") || !llms.includes(url + route + ")")) {
      throw Error("Missing Pages link for " + route);
    }
  }
  writeFileSync(path.join(out, ".nojekyll"), "");
  rmSync(output, { recursive: true, force: true });
  cpSync(out, output, { recursive: true });
} finally {
  rmSync(work, { recursive: true, force: true });
}
