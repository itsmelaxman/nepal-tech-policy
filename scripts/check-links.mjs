import { readFileSync, writeFileSync } from "node:fs";

const { policies } = JSON.parse(readFileSync("src/data/policies.json", "utf8"));
const results = [];
const queue = [...new Set(policies.map(p => p.officialUrl))];
async function worker() {
  while (queue.length) {
    const url = queue.shift();
    let status;
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(10000), redirect: "manual" });
      status = response.status;
      await response.body?.cancel();
    } catch (error) {
      status = error.cause?.code ?? error.name;
    }
    results.push({ status, slugs: policies.filter(p => p.officialUrl === url).map(p => p.slug) });
    await new Promise(resolve => setTimeout(resolve, 350));
  }
}
await Promise.all([worker(), worker()]);
const issues = results.filter(({ status }) => !(status >= 200 && status < 300));
writeFileSync("link-report.json", JSON.stringify({ checked: new Date(), issues }, null, 2));
console.log(results.length, "unique URLs checked,", issues.length, "need review");
if (issues.length) process.exitCode = 1;
