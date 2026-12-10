import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const front = path.resolve(root, "../bert-landing-preview");
const consoleRoot = path.resolve(root, "../bert-console");
const date = process.argv[2];
assert(/^\d{4}-\d{2}-\d{2}$/.test(date ?? ""), "Pass the actual QA date: YYYY-MM-DD");
const after = Date.parse(`${date}T00:00:00Z`);
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const inputs = {};

function fresh(file, label) {
  assert(fs.statSync(file).mtimeMs >= after, `Stale evidence: ${label}`);
  const bytes = fs.readFileSync(file);
  inputs[label] = sha256(bytes);
  return bytes.toString("utf8");
}
function browser(relative) {
  const report = JSON.parse(fresh(path.join(front, ".e2e-results", relative), relative));
  assert.deepEqual(report.errors, [], `Browser errors: ${relative}`);
  return report;
}
function nodeTests(name) {
  const log = fresh(`/tmp/bert-v4-${name}-qa.log`, `${name}-test-log`);
  assert.match(log, /ℹ fail 0\b/);
  return Number(log.match(/ℹ tests (\d+)/)?.[1]);
}
function mocha(name) {
  const log = fresh(`/tmp/bert-v4-${name}-qa.log`, `${name}-test-log`);
  assert(!/Test run failed|\d+ failing/.test(log), `Failed ${name} run`);
  const count = Number(log.match(/(\d+) passing \(\d+ mocha\)/)?.[1]);
  assert(count > 0);
  return count;
}
function slitherLog(file) {
  const log = fresh(file, path.basename(file));
  return JSON.parse(log.match(/\{\n  "report"[\s\S]*?\n\}/)?.[0] ?? "null");
}

const reports = ["native-creation-report.json", "native-funding-applications-report.json",
  "native-contest-report.json", "native-delivery-report.json", "native-organizer-delivery-report.json"]
  .map((file) => browser(`v4-client/${file}`));
assert.equal(reports.at(-1).buildMode, "production-webpack");
const community = browser("v4-community/native-community-setup-report.json");
assert.equal(community.receipts.length, 42);
const graph = JSON.parse(fresh(path.join(front, ".e2e-results/v4-community/v4-graph-acceptance.json"), "graph-acceptance.json"));
assert.equal(graph.status, "passed");
assert.equal(graph.fixtureMode, "browser settlement");
assert.notEqual(graph.deployments.primary, graph.deployments.replay);
const smoke = browser("v4-client/report.json");
assert.deepEqual(smoke.writes, []);
const scan = slitherLog("/tmp/bert-v4-slither-qa.log");
const gate = slitherLog("/tmp/bert-v4-slither-gate-final-qa.log");
assert.equal(scan.report, gate.report);
assert.deepEqual(scan.counts, gate.counts);
assert(scan.errors.every((error) => error === "Review invalidated by changed/missing source: release-config/arc-testnet-v4.candidate.json"));
assert.deepEqual(gate.errors, []);
const sources = {};
for (const [prefix, directory, files] of [
  ["core", root, ["release-config/arc-testnet-v4.candidate.json", "scripts/deploy/lib/v4-rollout.mjs",
    "scripts/deploy/rollout-v4.mjs", "scripts/deploy/rollout-v4.ts", "test/V4/Rollout.fully.ts",
    "test/deployment-artifacts.ts", "docs/security-reports/slither-high-baseline-2026-12-02.json"]],
  ["frontend", front, ["scripts/e2e/next-fixture.mjs", "scripts/e2e/v4-create-local.mjs",
    "scripts/e2e/v4-community-local.mjs", "subgraph-v4/scripts/accept-local.mjs", "tsconfig.json"]],
  ["console", consoleRoot, ["src/lib/v4-indexer.ts"]],
]) {
  for (const file of files) sources[`${prefix}/${file}`] = sha256(fs.readFileSync(path.join(directory, file)));
}
const coverage = fresh("/tmp/bert-v4-coverage-qa.log", "coverage-log");
const totals = coverage.match(/Total\s+│\s+([\d.]+)\s+│\s+([\d.]+)/);
assert(totals, "Missing coverage totals");
const result = {
  date, status: "bounded-local-client-qa-accepted-public-rollout-open", publicTransactionsSent: false,
  core: { ordinaryTests: mocha("core"), coverageTests: mocha("coverage"),
    coveragePercent: { lines: Number(totals[1]), statements: Number(totals[2]) },
    deploymentGuards: nodeTests("deploy-unit"), slitherGateTests: nodeTests("slither-gate") },
  client: { frontendTests: nodeTests("frontend"), graphGeneratorTests: nodeTests("generator"), consoleTests: nodeTests("console"),
    modes: ["Organizer", "Jury", "Community"], communityUiReceipts: community.receipts.length,
    browserErrors: [], unconfiguredWrites: [], productionFixtureMode: true },
  graph: { events: graph.events, fixtureMode: graph.fixtureMode, deployments: graph.deployments, checks: graph.checks },
  slither: { counts: gate.counts, reviewedHigh: gate.reviewedHigh, gateErrors: gate.errors,
    scannedReportSha256: sha256(fs.readFileSync(scan.report)), configPinReviewedAfterInitialGateStop: scan.errors.length > 0,
    limitation: "Reviewed High trust boundaries retained, not zero findings or an independent audit. Medium/Low/Informational are not cleared by the High gate." },
  evidenceSha256: inputs, sourceSha256: sources,
  limits: ["Owned local chain31337; MockUSDC, mock legacy dependencies and injected TEST wallet, not MetaMask/native Arc USDC.",
    "Additional positive Organizer setup creation/funding/application are fixture calls; its selection, acceptance, proof, review and settlement are browser actions.",
    "This is bounded regression coverage, not every possible wallet/RPC/timeout/spam/load/deep-reorg branch or mainnet safety proof.",
    "Earlier dev/HMR parse error was not reproduced in production runs; its root cause is not declared universally fixed.",
    "No public deployment, release manifest/Arc write activation, origin-Community setup UI, Studio deployment, explorer verification or public pilot completed.",
    "No built-in arbitration/objective-quality guarantee, APY or equity shares."],
};
const output = path.join(root, "docs/security-reports", `v4-client-rollout-${date}.json`);
fs.writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify({ output, status: result.status, core: result.core, client: result.client, graphEvents: graph.events }, null, 2));
