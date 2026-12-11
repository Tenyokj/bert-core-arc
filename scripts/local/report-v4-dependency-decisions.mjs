import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const front = path.resolve(root, "../bert-landing-preview");
const inputs = {}, hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
function read(filename, label) {
  const bytes = fs.readFileSync(filename);
  inputs[label] = { sha256: hash(bytes), modifiedAt: fs.statSync(filename).mtime.toISOString() };
  return bytes.toString();
}
const log = (label) => read(`/tmp/bert-v4-security2-${label}.log`, label);
const tests = {};
for (const [label, expected] of [["tooling", 4], ["graph-tests", 9], ["guards", 22]]) {
  const value = log(label);
  assert.match(value, /ℹ fail 0\b/);
  assert.equal(Number(value.match(/ℹ tests (\d+)/)?.[1]), expected);
  tests[label] = expected;
}
assert.match(log("core"), /459 passing/); tests.core = 459;
assert.match(log("coverage"), /459 passing/); tests.coverage = 459;
assert.match(log("graph-codegen"), /Types generated successfully/);
assert.match(log("graph-build"), /Build completed/);
assert.match(log("normal-compile"), /Compiled 116 Solidity files/);
const audit = {}, lockfiles = {};
for (const [scope, directory, expectedRoots] of [
  ["core", root, ["zod"]],
  ["front", front, ["decode-uri-component", "zod"]],
  ["console", path.resolve(root, "../bert-console"), []],
  ["graph", path.join(front, "subgraph"), ["axios", "zod"]],
]) {
  const current = JSON.parse(read(`/tmp/bert-v4-security2-audit-${scope}.json`, `audit-${scope}`));
  assert.equal(current.metadata.vulnerabilities.critical, 0, scope);
  assert(!current.vulnerabilities["cross-spawn"] && !current.vulnerabilities.ws, scope);
  const roots = Object.entries(current.vulnerabilities).filter(([, v]) => v.severity === "high" && v.via.some((entry) => typeof entry === "object")).map(([name]) => name).sort();
  assert.deepEqual(roots, expectedRoots, `New High root requires review: ${scope}`);
  const lock = path.join(directory, "package-lock.json");
  read(lock, `${scope}/package-lock.json`);
  lockfiles[scope] = inputs[`${scope}/package-lock.json`].sha256;
  audit[scope] = { counts: current.metadata.vulnerabilities, highRoots: roots, findings: current.vulnerabilities };
}
const pkg = JSON.parse(read(path.join(root, "package.json"), "core/package.json"));
assert.equal(pkg.devDependencies.mocha, "12.0.3");
assert.equal(pkg.devDependencies["@nomicfoundation/hardhat-mocha"], "4.0.2");
assert.equal(pkg.devDependencies["@nomicfoundation/hardhat-toolbox-mocha-ethers"], "4.0.0");
assert(!audit.core.findings["serialize-javascript"]);
assert.match(fs.readFileSync(path.join(front, "src/lib/v4-release-manifest.ts"), "utf8"), /export const v4ArcRelease: unknown = null;/);
const report = {
  date: "2026-12-10", status: "official-mocha-migration-tested; residual-risk-review-recorded-separately",
  tests, audit, inputs,
  rejectedCandidate: { package: "Graph Axios", attempted: "0.33.0", expectedHTTP400Classification: "CLIENT_ERROR", observed: "UNKNOWN_ERROR", outcome: "reverted; existing adapter and error contract retained" },
  publicTransactionsSent: false, publicManifestInstalled: false,
  limitations: ["Not a clean npm audit or independent audit.", "Frontend/browser/Console evidence is the earlier same-day dependency-patch run; no new UI or signing-library change in this follow-up.", "Graph codegen/build/HTTP/extraction tests are not a fresh live Graph reorg/replay acceptance.", "Risk acceptance is not permission to deploy or release on mainnet."],
};
const reportFile = path.join(root, "docs/security-reports/v4-dependency-decisions-2026-12-10.json");
fs.writeFileSync(reportFile, `${JSON.stringify(report, null, 2)}\n`);
const exceptionFile = path.join(root, "release-config/v4-testnet-dependency-exception-2026-12-10.json");
if (process.argv.includes("--record-approved-testnet-exception")) {
  fs.writeFileSync(exceptionFile, `${JSON.stringify({
    id: "V4-DEPENDENCY-TESTNET-2026-12-10", date: "2026-12-10",
    decision: "Owner explicitly selected limited Arc Testnet with the stated conditions in chat; not a cryptographic signature",
    chainId: 5042002, mainnetApproved: false, realAssetsApproved: false, publicTransactionsAuthorized: false,
    conditions: ["Arc Testnet only; no mainnet or real assets", "Reviewed configurations and upstream URLs only", "No keys in CI or unreviewed code", "No advisory dismissal or claim that libraries are safe"],
    reviewTriggers: ["Any dependency lockfile change", "Any new advisory or newly demonstrated exposure", "Different network or real funds", "Before a subsequent release"],
    lockfiles, auditSnapshot: path.relative(root, reportFile), auditSnapshotSha256: hash(fs.readFileSync(reportFile)),
    note: "Only the exact reviewed dependency snapshots. Other contract/deployment/indexer/native-pilot release gates still apply.",
  }, null, 2)}\n`);
}
const exception = JSON.parse(fs.readFileSync(exceptionFile));
assert.deepEqual(exception.lockfiles, lockfiles, "Exception expired: dependency inputs changed");
assert.equal(exception.auditSnapshotSha256, hash(fs.readFileSync(reportFile)), "Exception expired: audit evidence changed");
assert.equal(exception.publicTransactionsAuthorized, false);
assert.equal(exception.chainId, 5042002);
assert.equal(exception.mainnetApproved, false);
assert.equal(exception.realAssetsApproved, false);
console.log(JSON.stringify({ tests, audit: Object.fromEntries(Object.entries(audit).map(([k, v]) => [k, v.counts])), exception: exception.id, scope: "conditional Arc Testnet only; not clean audit or send authorization" }, null, 2));
