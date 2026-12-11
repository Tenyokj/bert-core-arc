import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { guardV4Phase, planV4Addresses, validateV4Config, V4_COMPONENTS, V4_SEND_ACK } from "./lib/v4-rollout.mjs";

const config = JSON.parse(fs.readFileSync(new URL("../../release-config/arc-testnet-v4.candidate.json", import.meta.url), "utf8"));

test("preflight/verify are read-only; deploy needs exact acknowledgment and unknown phases fail", () => {
  guardV4Phase("preflight");
  guardV4Phase("verify");
  assert.throws(() => guardV4Phase("deploy"), /acknowledgment/);
  assert.throws(() => guardV4Phase("deploy", "true"), /acknowledgment/);
  guardV4Phase("deploy", V4_SEND_ACK);
  assert.throws(() => guardV4Phase("upgrade", V4_SEND_ACK), /Unknown/);
});

test("owner-approved config never permits mainnet, existing upgrades, fee or payee drift", () => {
  validateV4Config(config);
  for (const change of [{ chainId: 1 }, { chainId: 31337 }, { mainnetApproved: true },
    { modifyExistingContracts: true }, { feeBps: 500 }, { applicationFee: 1 }, { refundFee: 1 },
    { treasuryFeeShareBps: 2000 }, { expectedPayees: [] }, { revenueRegistry: config.treasury },
    { factoryProxyAdminOwner: "0x0000000000000000000000000000000000000000" }]) {
    assert.throws(() => validateV4Config({ ...config, ...change }));
  }
  validateV4Config({ ...config, chainId: 31337 }, true);
});

test("future registry binding is fixed by the complete initial nonce plan", () => {
  const plan = planV4Addresses(config.expectedDeployer, 10);
  assert.equal(Object.keys(plan).length, 14);
  assert.equal(new Set(Object.values(plan)).size, 14);
  assert.equal(V4_COMPONENTS.indexOf("SponsoredRevenueRequestRegistry"), V4_COMPONENTS.indexOf("SponsoredFeeRouter") + 1);
  assert.notDeepEqual(plan, planV4Addresses(config.expectedDeployer, 11));
  assert.throws(() => planV4Addresses(config.expectedDeployer, -1));
});
