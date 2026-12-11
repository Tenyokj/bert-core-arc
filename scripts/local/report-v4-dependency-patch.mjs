import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const front = path.resolve(root, "../bert-landing-preview");
const consoleRoot = path.resolve(root, "../bert-console");
assert.equal(JSON.parse(fs.readFileSync(path.join(root, "package.json"))).devDependencies.mocha, "11.8.0", "Historical Mocha 11 evidence generator; use report-v4-dependency-decisions.mjs for the later migration");
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const inputs = {};
function read(filename, label) {
  const bytes = fs.readFileSync(filename);
  inputs[label] = { sha256: hash(bytes), modifiedAt: fs.statSync(filename).mtime.toISOString() };
  return bytes.toString();
}
const log = (label) => read(`/tmp/bert-v4-security-${label}.log`, label);
const tests = {};
for (const [label, expected] of [["front", 322], ["console", 28], ["transport", 3], ["guards", 22], ["generator", 8], ["graph-tests", 8]]) {
  const value = log(label);
  assert.match(value, /ℹ fail 0\b/);
  assert.equal(Number(value.match(/ℹ tests (\d+)/)?.[1]), expected);
  tests[label] = expected;
}
assert.match(log("core"), /459 passing/); tests.core = 459;
assert.match(log("core-ci"), /added \d+ packages/);
assert.match(log("console-build"), /Compiled successfully/);
assert.match(log("graph-codegen"), /Types generated successfully/);
assert.match(log("graph-build"), /Build completed/);
assert.equal(log("front-lint").trim(), "");
assert.doesNotMatch(log("console-lint"), /error|warning/i);
const audit = {};
const before = JSON.parse(fs.readFileSync(path.join(root, "docs/security-reports/v4-final-candidate-2026-12-10.json")));
for (const [scope, directory] of [["core", root], ["front", front], ["console", consoleRoot], ["graph", path.join(front, "subgraph")]]) {
  const result = JSON.parse(read(`/tmp/bert-v4-security-audit-${scope}.json`, `audit-${scope}`));
  assert.equal(result.metadata.vulnerabilities.critical, 0, scope);
  assert(!result.vulnerabilities.ws && !result.vulnerabilities["cross-spawn"], scope);
  audit[scope] = { before: before.dependencyAudit[scope].counts, after: result.metadata.vulnerabilities, open: result.vulnerabilities };
  for (const file of ["package.json", "package-lock.json"]) read(path.join(directory, file), `${scope}/${file}`);
}
const browser = {};
for (const name of ["creation", "funding-applications", "contest", "delivery", "organizer-delivery"]) {
  const filename = path.join(front, `.e2e-results/v4-client/native-${name}-report.json`);
  assert(fs.statSync(filename).mtimeMs >= fs.statSync(path.join(front, "package-lock.json")).mtimeMs, `Stale browser result: ${name}`);
  browser[name] = JSON.parse(read(filename, `browser-${name}`));
  assert.deepEqual(browser[name].errors, []);
}
const previous = JSON.parse(fs.readFileSync(path.join(root, "release-config/v4-pr-candidate-2026-12-10.json")));
const unchangedContracts = {};
for (const [file, value] of Object.entries(previous.repositories.core.files)) {
  if (!file.startsWith("contracts/") || value.deleted) continue;
  const actual = hash(fs.readFileSync(path.join(root, file)));
  assert.equal(actual, value.sha256, file);
  unchangedContracts[file] = actual;
}
assert.match(fs.readFileSync(path.join(front, "src/lib/v4-release-manifest.ts"), "utf8"), /export const v4ArcRelease: unknown = null;/);
const report = {
  date: "2026-12-10", status: "compatible-patches-tested; critical-zero; residual-advisories-open",
  tests, audit, browser, unchangedContracts, inputs,
  publicManifestInstalled: false, publicTransactionsSent: false, gitPublicationPerformed: false,
  limits: ["Local injected TEST wallet and mock token; not native Arc/MetaMask acceptance.", "Coverage/Slither/full Community/live Graph replay were not repeated after this dependency patch; earlier same-day evidence is historical.", "Core/frontend/Graph High and Console Moderate findings remain open, not suppressed or accepted automatically.", "Benign spawn checks on macOS do not certify Windows exploit resistance."],
};
const output = path.join(root, "docs/security-reports/v4-dependency-patch-2026-12-10.json");
fs.writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ output, tests, audit: Object.fromEntries(Object.entries(audit).map(([k, v]) => [k, v.after])), unchangedContracts: Object.keys(unchangedContracts).length }, null, 2));
