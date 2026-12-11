import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const front = path.resolve(root, "../bert-landing-preview");
const date = process.argv[2];
assert(/^\d{4}-\d{2}-\d{2}$/.test(date ?? ""), "Pass actual setup QA date YYYY-MM-DD");
const after = Date.parse(`${date}T00:00:00Z`);
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const inputs = {};
function read(filename, label, fresh = false) {
  const stat = fs.statSync(filename);
  if (fresh) assert(stat.mtimeMs >= after, `Stale evidence: ${label}`);
  const bytes = fs.readFileSync(filename);
  inputs[label] = { sha256: digest(bytes), modifiedAt: stat.mtime.toISOString() };
  return bytes.toString();
}
const unit = read(`/tmp/bert-v4-snapshot-unit-${date}.log`, "frontend-tests", true);
assert.match(unit, /ℹ fail 0\b/);
const frontendTests = Number(unit.match(/ℹ tests (\d+)/)?.[1]);
assert(frontendTests >= 315);
const setup = JSON.parse(read(path.join(front, ".e2e-results/v4-community/native-snapshot-creation-report.json"), "setup-browser", true));
assert.deepEqual(setup.errors, []);
assert.deepEqual(setup.setupReceipts.map((r) => r.step), ["reserve", "hub", "activate"]);
assert.equal(new Set(setup.setupReceipts.map((r) => r.hash)).size, 3);
// Retain the earlier complete order's original timestamp; a setup rerun is not a full lifecycle rerun.
const lifecycle = JSON.parse(read(path.join(front, ".e2e-results/v4-community/native-community-setup-report.json"), "prior-complete-order"));
assert.deepEqual(lifecycle.errors, []);
assert.equal(lifecycle.receipts.length, 42);
assert.equal(lifecycle.settlement.gross, "800000000");
assert.equal(lifecycle.settlement.executor, "776000000");
assert.equal(lifecycle.settlement.treasury, "24000000");
assert.equal(lifecycle.settlement.sponsorRefund, "200000000");
assert.equal(lifecycle.settlement.existingMemberStakeCustody, "80");
const sources = {};
for (const file of ["src/lib/v4-snapshot-create.ts", "src/components/v4/SnapshotCommunityCreate.tsx",
  "src/app/(dapp)/v4/community/create/page.tsx", "src/abi/v4/snapshot.json",
  "scripts/sync-v4-snapshot-abis.mjs", "scripts/v4-snapshot-create.test.mjs", "scripts/e2e/v4-community-local.mjs"]) {
  sources[file] = digest(fs.readFileSync(path.join(front, file)));
}
const report = {
  date, scope: "Local chain 31337; real compiled contracts, MockUSDC and injected TEST wallet; no public sends",
  frontendTests, setup, priorCompleteOrder: lifecycle, inputs, sources,
  publicManifestInstalled: false, publicTransactionsSent: false,
  limitations: [
    "Only the three-step setup and complete frontend unit suite were rerun on this report date; the complete order retains its earlier input timestamp.",
    "Member joins and infrastructure are fixtures; authenticated new-Factory Member onboarding remains open.",
    "No fresh full Core coverage, Slither or Graph/Console replay; no real MetaMask or native Arc acceptance.",
    "Old Factories, existing Communities, Pool and reserve allowlist are not modified; this is not a public release or independent audit.",
  ],
};
const filename = path.join(root, "docs/security-reports", `v4-snapshot-client-${date}.json`);
fs.writeFileSync(filename, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ filename, frontendTests, setupReceipts: 3, priorOrderReceipts: 42, publicTransactionsSent: false }, null, 2));
