import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FetchRequest, JsonRpcProvider, keccak256 } from "ethers";
import { withEvidenceLock } from "./lib/v2-4-rollout.mjs";
import { loadV4Context, verifyV4, V4_COMPONENTS } from "./lib/v4-rollout.mjs";

/** Read-only export, never a deployment command or permission to enable signatures. */
export async function buildV4ClientRelease(ctx, evidence) {
  await verifyV4(ctx, evidence);
  assert.equal(evidence.lastVerification.deployed, V4_COMPONENTS.length, "All 14 creations must be confirmed before client export");
  const { blockNumber, blockHash } = evidence.lastVerification;
  const components = {};
  for (const name of V4_COMPONENTS) {
    const operation = evidence.operations[name];
    // Use the canonical receipt again, not a possibly incomplete journal summary.
    const receipt = await ctx.provider.getTransactionReceipt(operation.hash);
    assert(receipt?.status === 1 && receipt.blockNumber <= blockNumber, `Creation receipt unavailable: ${name}`);
    components[name] = { address: evidence.addresses[name], runtimeHash: evidence.runtimeHashes[name],
      transactionHash: receipt.hash, blockNumber: receipt.blockNumber, blockHash: receipt.blockHash };
  }
  const code = await ctx.provider.getCode(evidence.factoryProxyAdmin, blockNumber);
  assert(code !== "0x", "New ProxyAdmin code unavailable");
  assert.equal((await ctx.provider.getBlock(blockNumber))?.hash, blockHash, "Client export block reorganized");
  assert.equal(Number((await ctx.provider.getNetwork()).chainId), ctx.config.chainId, "Client export network changed");
  return { schemaVersion: 1, chainId: ctx.config.chainId, publicWritesApproved: false,
    fingerprint: evidence.fingerprint,
    token: { address: ctx.config.asset, runtimeHash: evidence.dependencies.hashes.asset },
    treasury: { address: ctx.config.treasury, runtimeHash: evidence.dependencies.hashes.treasury },
    components, proxyAdmin: { address: evidence.factoryProxyAdmin, runtimeHash: keccak256(code), owner: ctx.config.factoryProxyAdminOwner } };
}

export function renderV4ClientRelease(manifest) {
  assert.equal(manifest.publicWritesApproved, false, "Exporter cannot approve public signatures");
  return `/** Generated from verified creation receipts. Review before enabling public writes. */\nexport const v4ArcRelease: unknown = ${JSON.stringify(manifest, null, 2)};\n`;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  let provider;
  try {
    assert(!process.env.V4_SEND, "Read-only exporter does not accept a send acknowledgment");
    assert(process.env.ARC_TESTNET_RPC_URL, "Explicit ARC_TESTNET_RPC_URL required");
    const filename = process.env.V4_EVIDENCE, output = process.env.V4_CLIENT_OUTPUT;
    assert(filename && path.isAbsolute(filename), "Absolute persistent V4_EVIDENCE required");
    assert(output && path.isAbsolute(output) && path.basename(output) === "v4-release-manifest.ts", "Explicit absolute V4_CLIENT_OUTPUT ending in v4-release-manifest.ts required");
    const root = fileURLToPath(new URL("../../", import.meta.url));
    assert(path.relative(root, filename).startsWith(`..${path.sep}`), "Keep the operational journal outside Core");
    const request = new FetchRequest(process.env.ARC_TESTNET_RPC_URL); request.timeout = 20_000;
    provider = new JsonRpcProvider(request, undefined, { cacheTimeout: -1 });
    assert.equal(Number((await provider.getNetwork()).chainId), 5042002, "Exporter CLI only accepts Arc Testnet");
    await withEvidenceLock(filename, async () => {
      const evidence = JSON.parse(fs.readFileSync(filename, "utf8"));
      const manifest = await buildV4ClientRelease(loadV4Context(provider), evidence);
      // Exclusive output: cannot replace an already approved source or an earlier export.
      fs.writeFileSync(output, renderV4ClientRelease(manifest), { flag: "wx" });
      console.log(JSON.stringify({ output, components: V4_COMPONENTS.length, publicWritesApproved: false,
        note: "No sends or automatic UI activation. Review this candidate before installing it in the frontend." }, null, 2));
    });
  } catch (error) {
    console.error(error.shortMessage ?? error.message); process.exitCode = 1;
  } finally { provider?.destroy(); }
}
