import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const front = path.resolve(root, "../bert-landing-preview");
const date = process.argv[2];
assert(/^\d{4}-\d{2}-\d{2}$/.test(date ?? ""), "Pass actual QA date YYYY-MM-DD");
const after = Date.parse(`${date}T00:00:00Z`), inputs = {};
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
function fresh(filename, label) {
  assert(fs.statSync(filename).mtimeMs >= after, `Stale evidence: ${label}`);
  const bytes = fs.readFileSync(filename); inputs[label] = digest(bytes); return bytes.toString();
}
const unit = fresh(`/tmp/bert-v4-release-unit-${date}.log`, "frontend-unit-log");
assert.match(unit, /ℹ fail 0\b/);
const tests = Number(unit.match(/ℹ tests (\d+)/)?.[1]);
assert(tests >= 309, "Expected full frontend suite including release guards");
const rollout = fresh(`/tmp/bert-v4-release-rollout-${date}.log`, "local-rollout-log");
assert.match(rollout, /3 passing \(3 mocha\)/);
assert(!/\d+ failing|Test run failed/.test(rollout));
const browsers = {};
for (const name of ["organizer", "community"]) {
  const log = fresh(`/tmp/bert-v4-release-${name}-${date}.log`, `${name}-browser-log`);
  assert(!/AssertionError|TimeoutError|Fixture production build failed/.test(log));
}
for (const relative of ["v4-client/native-delivery-report.json", "v4-client/native-organizer-delivery-report.json", "v4-community/native-community-setup-report.json"]) {
  const report = JSON.parse(fresh(path.join(front, ".e2e-results", relative), relative));
  assert.deepEqual(report.errors, [], `Browser errors: ${relative}`);
  browsers[relative] = report;
}
assert.equal(browsers["v4-community/native-community-setup-report.json"].receipts.length, 42);
const sources = {};
for (const [prefix, directory, files] of [
  ["frontend", front, ["src/lib/v4-release.ts", "src/lib/v4-release-manifest.ts", "src/lib/v4-create.ts", "src/lib/v4-actions.ts", "src/lib/v4-community.ts", "src/lib/v4-community-create.ts", "src/lib/v4-delivery.ts", "scripts/v4-release.test.mjs", "src/components/v4/SponsoredCreate.tsx", "src/components/v4/SponsoredRequestActions.tsx", "src/components/v4/SponsoredCommunityCreate.tsx", "src/components/v4/SponsoredCommunitySetup.tsx"]],
  ["core", root, ["scripts/deploy/export-v4-client-release.mjs", "scripts/deploy/lib/v4-rollout.mjs", "test/V4/Rollout.fully.ts"]],
]) for (const file of files) sources[`${prefix}/${file}`] = digest(fs.readFileSync(path.join(directory, file)));
const report = { date, scope: "Release guard and read-only manifest export; local/mock/injected-wallet browser regression only",
  frontendTests: tests, localRolloutScenarios: 3, browsers, inputs, sources,
  publicManifestInstalled: false, publicTransactionsSent: false,
  limitations: "Arc guard unit tests use test-only RPC/manifest injection, not a native Arc deployment. No fresh full Core coverage, Slither or Graph/Console replay in this narrower pass. Prior reports retain their original scope. Origin-Community setup UI and public pilot remain open." };
const filename = path.join(root, "docs/security-reports", `v4-release-guard-${date}.json`);
fs.writeFileSync(filename, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ filename, frontendTests: tests, localRolloutScenarios: 3, publicManifestInstalled: false }, null, 2));
