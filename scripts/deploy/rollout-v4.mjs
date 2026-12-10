import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FetchRequest, JsonRpcProvider } from "ethers";
import { json, saveEvidence, withEvidenceLock } from "./lib/v2-4-rollout.mjs";
import { deployV4, guardV4Phase, loadV4Context, preflightV4, verifyV4 } from "./lib/v4-rollout.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));

export async function runV4Rollout(provider, getSigner) {
  const phase = process.env.V4_PHASE ?? "preflight";
  guardV4Phase(phase, process.env.V4_SEND);
  assert.equal(Number((await provider.getNetwork()).chainId), 5042002, "CLI only accepts Arc Testnet");
  const filename = process.env.V4_EVIDENCE;
  assert(filename && path.isAbsolute(filename), "Set an absolute persistent V4_EVIDENCE path");
  assert(path.relative(root, filename).startsWith(`..${path.sep}`), "Keep the operational journal outside the repository");
  const ctx = loadV4Context(provider);
  return withEvidenceLock(filename, async () => {
    let evidence;
    if (phase === "preflight") {
      assert(!fs.existsSync(filename), "Journal already exists: use verify/deploy with the SAME file, never overwrite it");
      evidence = await preflightV4(ctx);
    } else {
      evidence = JSON.parse(fs.readFileSync(filename, "utf8"));
      if (phase === "deploy") {
        assert(getSigner, "Send phases require the Hardhat wrapper");
        await deployV4(ctx, evidence, await getSigner(), () => saveEvidence(filename, evidence), process.env.V4_RECOVERY_TX);
      } else await verifyV4(ctx, evidence);
    }
    saveEvidence(filename, evidence);
    console.log(json({ phase, evidence: filename, status: evidence.status, verification: evidence.lastVerification ?? null,
      addresses: evidence.addresses, note: "Planned addresses are NOT deployment evidence. Old Factory/Pool not modified. Keep this journal." }));
    return evidence;
  });
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  let provider;
  try {
    assert((process.env.V4_PHASE ?? "preflight") !== "deploy", "Use Hardhat wrapper for writes");
    assert(process.env.ARC_TESTNET_RPC_URL, "Explicit ARC_TESTNET_RPC_URL required");
    const request = new FetchRequest(process.env.ARC_TESTNET_RPC_URL);
    request.timeout = 20_000;
    provider = new JsonRpcProvider(request, undefined, { cacheTimeout: -1 });
    await runV4Rollout(provider);
  } catch (error) {
    console.error(error.shortMessage ?? error.message);
    process.exitCode = 1;
  } finally { provider?.destroy(); }
}
