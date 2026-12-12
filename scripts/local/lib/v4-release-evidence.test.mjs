import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import test from "node:test";

const root = new URL("../../../", import.meta.url);
const json = (file) => JSON.parse(fs.readFileSync(new URL(file, root), "utf8"));
const sha = (file) => createHash("sha256").update(fs.readFileSync(new URL(file, root))).digest("hex");
const manifest = json("deployments/arc-testnet-v4.json");
const fork = json("docs/security-reports/v4-arc-fork-2026-12-12.json");
const pilot = json("docs/security-reports/v4-organizer-public-2026-12-12.json");

test("published manifest keeps all creation pins and separate Arc-only approval", () => {
  assert.equal(manifest.chainId, 5042002);
  assert.equal(manifest.publicWritesApproved, true);
  assert.equal(Object.keys(manifest.components).length, 14);
  for (const component of Object.values(manifest.components)) {
    assert.match(component.address, /^0x[0-9a-f]{40}$/i);
    assert.match(component.runtimeHash, /^0x[0-9a-f]{64}$/i);
    assert.match(component.transactionHash, /^0x[0-9a-f]{64}$/i);
    assert(component.blockNumber > 0);
    assert.match(component.blockHash, /^0x[0-9a-f]{64}$/i);
  }
  assert.equal(manifest.treasury.address, pilot.treasury);
});

test("fork evidence remains local and binds its reviewed harness bytes", () => {
  assert.equal(fork.status, "passed");
  assert.equal(fork.chainId, 31337);
  assert.equal(fork.publicTransactionsSent, 0);
  assert.equal(fork.receipts.length, 127);
  assert(fork.receipts.every((receipt) => receipt.status === 1));
  assert.equal(fork.checks.length, 39);
  assert.equal(fork.harnessSha256, sha("scripts/local/accept-v4-arc-fork.mjs"));
  assert.equal(fork.checksSha256, sha("scripts/local/lib/v4-fork-checks.mjs"));
  assert.equal(fork.manifestFingerprint, manifest.fingerprint);
});

test("public Organizer settlement conserves the gross and does not invent agent sends", () => {
  assert.equal(pilot.chainId, 5042002);
  assert.equal(pilot.transactionsSentByAgent, 0);
  assert.equal(pilot.releaseFingerprint, manifest.fingerprint);
  const amounts = Object.fromEntries(Object.entries(pilot.totals).map(([key, value]) => [key, BigInt(value)]));
  assert.equal(amounts.funded, 1000000n);
  assert.equal(amounts.executor, 776000n);
  assert.equal(amounts.treasury, 24000n);
  assert.equal(amounts.organizerRefund, 200000n);
  assert.equal(amounts.funded, amounts.executor + amounts.treasury + amounts.organizerRefund);
});
