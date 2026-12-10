import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const front = path.resolve(root, "../bert-landing-preview");
assert.equal(JSON.parse(fs.readFileSync(path.join(root, "package.json"))).dependencies.viem, "2.57.11", "Historical pre-security-patch generator; use the later dependency evidence and candidate freeze");
const date = process.argv[2];
assert(/^\d{4}-\d{2}-\d{2}$/.test(date ?? ""), "Pass evidence date YYYY-MM-DD");
const after = Date.parse(`${date}T00:00:00Z`), inputs = {};
function read(filename, label) {
  const stat = fs.statSync(filename);
  assert(stat.mtimeMs >= after, `Stale evidence: ${label}`);
  const bytes = fs.readFileSync(filename);
  inputs[label] = { sha256: createHash("sha256").update(bytes).digest("hex"), modifiedAt: stat.mtime.toISOString() };
  return bytes.toString();
}
const log = (label) => read(`/tmp/bert-v4-final-${label}-${date}.log`, label);
function nodeTests(label, expected) {
  const value = log(label);
  assert.match(value, /ℹ fail 0\b/);
  assert.equal(Number(value.match(/ℹ tests (\d+)/)?.[1]), expected);
  return expected;
}
const core = log("core"), coverage = log("coverage");
assert.match(core, /459 passing/); assert.match(coverage, /459 passing/);
assert.match(coverage, /92\.19/); assert.match(coverage, /89\.65/);
const slitherLog = log("slither");
const slither = JSON.parse(slitherLog.slice(slitherLog.indexOf("{\n"), slitherLog.lastIndexOf("}") + 1));
assert.deepEqual(slither.errors, []); assert.equal(slither.reviewedHigh, 33);
assert.equal(slither.counts.High, 33);
read(slither.report, "raw-slither");
const tests = { core: 459, coverage: 459, frontend: nodeTests("front", 321), graphGenerator: nodeTests("generator", 8), console: nodeTests("console", 27), offlineGuards: nodeTests("guards", 22) };
const browser = {};
for (const [label, directory, name, field, count] of [
  ["snapshotSetup", "v4-community", "native-snapshot-creation-report.json", "setupReceipts", 3],
  ["membership", "v4-community", "native-snapshot-membership-report.json", "receipts", 21],
  ["communityOrder", "v4-community", "native-community-setup-report.json", "receipts", 42],
  ["creation", "v4-client", "native-creation-report.json", "receipts"],
  ["fundingApplications", "v4-client", "native-funding-applications-report.json", "actionReceipts"],
  ["contest", "v4-client", "native-contest-report.json", "contestReceipts"],
  ["juryDelivery", "v4-client", "native-delivery-report.json", "deliveryReceipts"],
  ["organizerDelivery", "v4-client", "native-organizer-delivery-report.json", "deliveryReceipts"],
]) {
  const value = JSON.parse(read(path.join(front, ".e2e-results", directory, name), label));
  assert.deepEqual(value.errors, []);
  assert(Array.isArray(value[field]) && value[field].length > 0);
  if (count !== undefined) assert.equal(value[field].length, count);
  assert.equal(new Set(value[field].map((r) => r.hash)).size, value[field].length);
  browser[label] = value;
}
assert.equal(browser.membership.membersJoinedThroughUI, 8);
const graph = JSON.parse(read(path.join(front, ".e2e-results/v4-community/v4-graph-acceptance.json"), "graph-replay-console"));
assert.equal(graph.status, "passed"); assert.equal(graph.fixtureMode, "browser settlement");
assert.equal(graph.events, 63); assert.equal(graph.publicTransactionsSent, false);
const smokeLog = log("console-smoke"), smoke = JSON.parse(smokeLog.slice(smokeLog.indexOf("{")));
assert.deepEqual(smoke.errors, []);
assert.match(log("docs"), /91/);
for (const label of ["front-lint", "console-lint", "console-types", "console-build"]) log(label);
const dependencyAudit = {};
for (const scope of ["core", "front", "console", "graph"]) {
  const audit = JSON.parse(read(`/tmp/bert-v4-final-audit-${scope}-${date}.json`, `npm-audit-${scope}`));
  assert(audit.metadata?.vulnerabilities && audit.vulnerabilities);
  dependencyAudit[scope] = {
    counts: audit.metadata.vulnerabilities,
    findings: Object.fromEntries(Object.entries(audit.vulnerabilities).map(([name, v]) => [name, { severity: v.severity, direct: v.isDirect, range: v.range, via: v.via, nodes: v.nodes, fixAvailable: v.fixAvailable }])),
  };
}
assert.match(fs.readFileSync(path.join(front, "src/lib/v4-release-manifest.ts"), "utf8"), /export const v4ArcRelease: unknown = null;/);
const report = {
  date, status: "functional-local-candidate; dependency-security-open",
  scope: "Production browser builds on owned local chain 31337; compiled V4 and snapshot contracts, mock token/verification/infrastructure, injected TEST wallet. Not native Arc, real MetaMask or independent audit.",
  tests, coverage: { lines: 92.19, statements: 89.65 },
  slither: { counts: slither.counts, reviewedHigh: slither.reviewedHigh, errors: slither.errors, scope: "High-only reviewed baseline gate, not clearance of all findings" },
  browser, graph, consoleUnavailableSmoke: smoke, dependencyAudit, inputs,
  correctionsDuringAcceptance: ["Early attempts typed required Community setup/brief fields before hydration; native form validation prevented submit. Both runners now wait for enabled UI and assert the name/title before submitting; complete scenarios were repeated."],
  publication: { commitsCreated: false, pushes: false, pullRequestsCreated: false, publicManifestInstalled: false, publicTransactionsSent: false },
  remaining: ["Review/resolve dependency advisories or explicitly approve a bounded testnet exception after reviewing exposure; no clean security acceptance is asserted.", "Authorized public deployment and receipt/runtime manifest review", "Public Graph/Console synchronization and explorer source verification", "Native Arc USDC pilot and final release"],
  limitations: ["Local injected wallet and mock setup do not prove native Arc/MetaMask operation.", "npm audits cover separate lockfiles: counts are not distinct protocol exploits and must not be added as unique vulnerabilities.", "Core diff whitespace warnings in owner NOTICE headers are preserved, not silently formatted after metadata/bytecode review.", "Evidence log hashes preserve this run, not future executions or a guarantee of absence of bugs."],
};
const filename = path.join(root, "docs/security-reports", `v4-final-candidate-${date}.json`);
fs.writeFileSync(filename, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ filename, tests, status: report.status, graphEvents: graph.events, publicTransactionsSent: false }, null, 2));
