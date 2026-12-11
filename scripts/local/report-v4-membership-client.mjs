import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const front = path.resolve(root, "../bert-landing-preview"), date = process.argv[2];
assert(/^\d{4}-\d{2}-\d{2}$/.test(date ?? ""), "Pass actual QA date YYYY-MM-DD");
const after = Date.parse(`${date}T00:00:00Z`), inputs = {};
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
function read(filename, label) {
  const stat = fs.statSync(filename); assert(stat.mtimeMs >= after, `Stale evidence: ${label}`);
  const bytes = fs.readFileSync(filename); inputs[label] = { sha256: digest(bytes), modifiedAt: stat.mtime.toISOString() };
  return bytes.toString();
}
const unit = read(`/tmp/bert-v4-membership-unit-${date}.log`, "frontend-tests");
assert.match(unit, /ℹ fail 0\b/);
const frontendTests = Number(unit.match(/ℹ tests (\d+)/)?.[1]); assert(frontendTests >= 321);
const membership = JSON.parse(read(path.join(front, ".e2e-results/v4-community/native-snapshot-membership-report.json"), "membership-browser"));
const setup = JSON.parse(read(path.join(front, ".e2e-results/v4-community/native-snapshot-creation-report.json"), "setup-browser"));
assert.deepEqual(membership.errors, []); assert.deepEqual(setup.errors, []);
assert.equal(setup.setupReceipts.length, 3); assert.equal(membership.receipts.length, 21);
assert.equal(membership.membersJoinedThroughUI, 8);
assert.equal(new Set(membership.receipts.map((r) => r.hash)).size, 21);
const sources = {};
for (const file of ["src/lib/v4-snapshot-create.ts", "src/lib/v4-snapshot-membership.ts", "src/components/v4/SnapshotMembership.tsx", "src/components/v4/SnapshotCommunityCreate.tsx", "src/components/v4/SponsoredCommunityCreate.tsx", "src/app/(dapp)/v4/community/[hub]/membership/page.tsx", "scripts/v4-snapshot-membership.test.mjs", "scripts/e2e/v4-community-local.mjs"]) sources[file] = digest(fs.readFileSync(path.join(front, file)));
const report = {
  date, scope: "Isolated production-browser snapshot setup and Member onboarding/exit; local 31337, real compiled contracts, MockUSDC, injected TEST wallet",
  frontendTests, setup, membership, inputs, sources,
  oldV3RoutingChanged: false, publicManifestInstalled: false, publicTransactionsSent: false,
  limitations: ["Minting, verification and infrastructure are local fixtures, not a faucet/backend or native Arc/MetaMask acceptance.",
    "This bounded run is not a fresh complete 42-action V4 order, full Core coverage, Slither or Graph/Console replay.",
    "Only future snapshots can include newly joined Members; existing order electorates are unchanged.",
    "Public deployment/manifest review, source verification, indexing and native-token pilot remain separate release gates."],
};
const filename = path.join(root, "docs/security-reports", `v4-membership-client-${date}.json`);
fs.writeFileSync(filename, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ filename, frontendTests, setupReceipts: 3, membershipReceipts: 21, publicTransactionsSent: false }, null, 2));
