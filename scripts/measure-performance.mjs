import { spawn } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

const local = "http://127.0.0.1:3211";
const base = process.env.PERFORMANCE_BASE_URL || local;
const routes = [["homepage", "/"], ["projects", "/projects"], ["quotation", "/request-quote"]];
const auditDirectory = ".lighthouseci";
const repetitions = Number(process.env.PERFORMANCE_RUNS || 3);
if (!Number.isSafeInteger(repetitions) || repetitions < 1 || repetitions > 9) {
  throw new Error("PERFORMANCE_RUNS must be an integer between 1 and 9");
}

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", (code) => code === 0 ? resolve() : reject(new Error(`${command} exited with status ${code}`)));
  });
}

async function ready() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try { if ((await fetch(base, { signal: AbortSignal.timeout(1000) })).ok) return; } catch {}
    await wait(250);
  }
  throw new Error(`Unable to reach the website at ${base}`);
}

function median(values) {
  const sorted = values.toSorted((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

const server = process.env.PERFORMANCE_BASE_URL ? undefined : spawn(process.execPath, [
  "node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", "3211",
], { stdio: "inherit" });

try {
  await ready();
  await mkdir(auditDirectory, { recursive: true });
  const summaries = [];
  for (const [name, route] of routes) {
    const reports = [];
    for (let runNumber = 1; runNumber <= repetitions; runNumber += 1) {
      const output = `${auditDirectory}/${name}-${runNumber}.json`;
      await run(process.execPath, [
        "node_modules/lighthouse/cli/index.js", new URL(route, base).href,
        "--quiet", "--output=json", `--output-path=${output}`, "--chrome-flags=--headless",
        "--only-categories=performance,accessibility,best-practices,seo",
      ]);
      reports.push(JSON.parse(await readFile(output, "utf8")));
    }
    const score = (category) => Math.round(median(reports.map((report) => report.categories[category].score * 100)));
    const metric = (audit) => median(reports.map((report) => report.audits[audit].numericValue));
    summaries.push({
      page: name, performance: score("performance"), accessibility: score("accessibility"),
      bestPractices: score("best-practices"), seo: score("seo"),
      lcpMs: Math.round(metric("largest-contentful-paint")), cls: Number(metric("cumulative-layout-shift").toFixed(3)),
      tbtMs: Math.round(metric("total-blocking-time")),
    });
  }
  console.table(summaries);
} finally {
  server?.kill();
}
