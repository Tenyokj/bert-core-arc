import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Contract, ContractFactory, Interface, ZeroAddress, getAddress,
  getCreateAddress, id, keccak256, toBeHex, toUtf8Bytes } from "ethers";
import { journalTransaction, json, stripImmutables } from "./v2-4-rollout.mjs";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
const same = (a, b) => a?.toLowerCase() === b?.toLowerCase();
const slot = (name) => toBeHex(BigInt(id(`eip1967.proxy.${name}`)) - 1n, 32);
const addressIn = (word) => getAddress(`0x${word.slice(-40)}`);

export const V4_SEND_ACK = "I_UNDERSTAND_PUBLIC_TRANSACTIONS";
export const V4_COMPONENTS = [
  "CommunityAdminActions", "CommunityTreasuryDeployer",
  "CommunityMembershipSnapshotModuleDeployer", "CommunityProposalModuleDeployer",
  "CommunityVotingModuleDeployer", "CommunityMilestoneModuleDeployer",
  "CommunityFactory", "FactoryProxy", "CommunitySnapshotHubDeployer",
  "SponsoredEscrowDeployer", "SponsoredJuryDeployer", "SponsoredFeeRouter",
  "SponsoredRevenueRequestRegistry", "SponsoredCommunityRequestRegistry",
];

export function guardV4Phase(phase, acknowledgment) {
  assert(["preflight", "deploy", "verify"].includes(phase), "Unknown V4 phase");
  if (phase === "deploy") assert.equal(acknowledgment, V4_SEND_ACK, "Explicit V4_SEND acknowledgment required");
}

export function validateV4Config(config, allowLocal = false) {
  assert(config.chainId === 5042002 || (allowLocal && config.chainId === 31337), "Arc Testnet only; no mainnet");
  assert.equal(config.mainnetApproved, false);
  assert.equal(config.modifyExistingContracts, false, "Existing contracts must not be changed");
  for (const key of ["expectedDeployer", "factoryProxyAdminOwner", "asset", "treasury",
    "humanVerifier", "fundingPool", "legacyFactory"]) {
    assert(getAddress(config[key]) !== ZeroAddress, `Invalid ${key}`);
  }
  assert.equal(config.feeBps, 300, "Owner-approved V4 fee is 3%");
  assert.equal(config.treasuryFeeShareBps, 10_000, "All V4 earned fees go to Treasury");
  assert.equal(config.applicationFee, 0);
  assert.equal(config.refundFee, 0);
  assert.equal(config.expectedPayees.length, 1, "Review any beneficiary change separately");
  assert.equal(config.expectedPayees[0].shareBps, 10_000);
  assert(getAddress(config.expectedPayees[0].address) !== ZeroAddress);
  for (const key of ["revenueRegistry", "feeRouter", "communityRegistry", "communityOrigin"]) {
    assert.equal(config[key], null, "Candidate roots must be new deployments, never imported");
  }
  return config;
}

export function planV4Addresses(deployer, nonce) {
  assert(Number.isSafeInteger(nonce) && nonce >= 0, "Invalid initial nonce");
  return Object.fromEntries(V4_COMPONENTS.map((name, offset) => [name,
    getCreateAddress({ from: deployer, nonce: nonce + offset })]));
}

function artifactFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? artifactFiles(file) : file.endsWith(".json") ? [file] : [];
  });
}

/** Load actual deployment artifacts, reject stale sources and instrumented coverage builds. */
export function loadV4Context(provider, { config = read("release-config/arc-testnet-v4.candidate.json"),
  allowLocal = false, artifactDirectory = "artifacts" } = {}) {
  validateV4Config(config, allowLocal);
  const files = artifactFiles(path.join(root, artifactDirectory, "contracts/BERT"));
  const artifacts = {};
  const builds = new Set();
  for (const name of V4_COMPONENTS.filter((value) => value !== "FactoryProxy")) {
    const matches = files.filter((file) => path.basename(file) === `${name}.json`);
    assert.equal(matches.length, 1, `Compile an unambiguous ${name} artifact first`);
    const artifact = JSON.parse(fs.readFileSync(matches[0], "utf8"));
    const build = read(`${artifactDirectory}/build-info/${artifact.buildInfoId}.json`);
    const output = read(`${artifactDirectory}/build-info/${artifact.buildInfoId}.output.json`)
      .output.contracts[artifact.inputSourceName][name];
    assert.equal(`0x${output.evm.bytecode.object}`, artifact.bytecode, `Creation artifact mismatch: ${name}`);
    assert.equal(`0x${output.evm.deployedBytecode.object}`, artifact.deployedBytecode, `Runtime artifact mismatch: ${name}`);
    assert.deepEqual(output.abi, artifact.abi, `ABI artifact mismatch: ${name}`);
    assert.deepEqual(output.evm.bytecode.linkReferences ?? {}, artifact.linkReferences ?? {});
    assert.deepEqual(output.evm.deployedBytecode.linkReferences ?? {}, artifact.deployedLinkReferences ?? {});
    assert.deepEqual(output.evm.deployedBytecode.immutableReferences ?? {}, artifact.immutableReferences ?? {});
    assert(artifact.deployedBytecode.length <= 2 + 24_576 * 2, `EIP-170 runtime too large: ${name}`);
    if (!builds.has(artifact.buildInfoId)) {
      assert(!Object.values(build.input.sources).some((source) => source.content.includes("__NomicFoundationCoverage")),
        "Coverage artifacts must never be deployed; clean and compile the normal build first");
      for (const [source, input] of Object.entries(build.userSourceNameMap)) {
        if (source.startsWith("contracts/")) assert.equal(fs.readFileSync(path.join(root, source), "utf8"),
          build.input.sources[input].content, `Stale compiled source: ${source}`);
      }
      builds.add(artifact.buildInfoId);
    }
    artifacts[name] = artifact;
  }
  // Use the packaged, pinned OZ creation artifact. Its complete transaction is
  // journaled; EIP-1967 slots, generated ProxyAdmin ownership and runtime pin
  // are checked below rather than guessing its compiler's immutable offsets.
  artifacts.FactoryProxy = read("node_modules/@openzeppelin/contracts/build/contracts/TransparentUpgradeableProxy.json");
  const tools = ["scripts/deploy/lib/v4-rollout.mjs", "scripts/deploy/rollout-v4.mjs",
    "scripts/deploy/rollout-v4.ts", "scripts/deploy/lib/v2-4-rollout.mjs", "hardhat.config.ts", "package-lock.json"]
    .map((file) => [file, keccak256(fs.readFileSync(path.join(root, file)))]);
  const fingerprint = keccak256(toUtf8Bytes(json({ config, artifacts, tools })));
  return { provider, config, artifacts, fingerprint };
}

function linkedCode(artifact, field, libraries) {
  let code = artifact[field];
  const references = field === "bytecode" ? artifact.linkReferences : artifact.deployedLinkReferences;
  for (const file of Object.values(references ?? {})) {
    for (const [name, ranges] of Object.entries(file)) {
      assert(libraries[name], `Missing linked library: ${name}`);
      for (const { start, length } of ranges) {
        assert.equal(length, 20, "Expected address-sized library reference");
        code = code.slice(0, 2 + start * 2) + libraries[name].slice(2) + code.slice(2 + (start + length) * 2);
      }
    }
  }
  assert(/^0x[0-9a-f]*$/i.test(code), "Unresolved library references");
  return code;
}

export async function v4DeploymentRequest(ctx, evidence, name) {
  assert(V4_COMPONENTS.includes(name), "Unknown component");
  const p = evidence.addresses, c = ctx.config;
  const initializer = new Interface(ctx.artifacts.CommunityFactory.abi).encodeFunctionData("initialize", [
    p.CommunityTreasuryDeployer, c.humanVerifier, p.CommunityMembershipSnapshotModuleDeployer,
    p.CommunityProposalModuleDeployer, p.CommunityVotingModuleDeployer, p.CommunityMilestoneModuleDeployer,
  ]);
  const argumentsByName = {
    FactoryProxy: [p.CommunityFactory, c.factoryProxyAdminOwner, initializer],
    CommunitySnapshotHubDeployer: [p.FactoryProxy],
    SponsoredFeeRouter: [p.SponsoredRevenueRequestRegistry, c.treasury, c.asset, c.feeBps],
    SponsoredRevenueRequestRegistry: [p.SponsoredEscrowDeployer, p.SponsoredJuryDeployer, p.SponsoredFeeRouter],
    SponsoredCommunityRequestRegistry: [p.SponsoredRevenueRequestRegistry, p.CommunitySnapshotHubDeployer],
  };
  const a = ctx.artifacts[name];
  const code = linkedCode(a, "bytecode", { CommunityAdminActions: p.CommunityAdminActions });
  const request = await new ContractFactory(a.abi, code).getDeployTransaction(...(argumentsByName[name] ?? []));
  assert((request.data.length - 2) / 2 <= 49_152, `EIP-3860 initcode too large: ${name}`);
  return request;
}

async function dependencies(ctx, blockTag) {
  const c = ctx.config, p = ctx.provider, at = { blockTag };
  assert.equal(Number((await p.getNetwork()).chainId), c.chainId, "RPC network changed");
  const hashes = {};
  for (const key of ["asset", "treasury", "humanVerifier", "fundingPool", "legacyFactory"]) {
    const code = await p.getCode(c[key], blockTag);
    assert(code !== "0x", `Missing configured dependency: ${key}`);
    hashes[key] = keccak256(code);
  }
  const token = new Contract(c.asset, ["function decimals() view returns(uint8)"], p);
  assert.equal(await token.decimals(at), 6n, "Expected ERC-20 USDC with six decimals");
  const treasury = new Contract(c.treasury, ["function usdc() view returns(address)",
    "function fundingPool() view returns(address)", "function payeeCount() view returns(uint256)",
    "function payeeAt(uint256) view returns(address)", "function shares(address) view returns(uint256)"], p);
  assert(same(await treasury.usdc(at), c.asset), "Treasury token mismatch");
  assert(same(await treasury.fundingPool(at), c.fundingPool), "Treasury Pool mismatch");
  assert.equal(await treasury.payeeCount(at), 1n, "Treasury beneficiary count changed");
  assert(same(await treasury.payeeAt(0, at), c.expectedPayees[0].address), "Unexpected Treasury beneficiary");
  assert.equal(await treasury.shares(c.expectedPayees[0].address, at), 10_000n);
  const protectedSlots = {};
  for (const key of ["fundingPool", "legacyFactory"]) {
    protectedSlots[key] = {};
    for (const field of ["implementation", "admin"]) {
      const word = await p.getStorage(c[key], slot(field), blockTag);
      protectedSlots[key][field] = word;
      if (field === "implementation" && addressIn(word) !== ZeroAddress) {
        protectedSlots[key].implementationHash = keccak256(await p.getCode(addressIn(word), blockTag));
      }
    }
  }
  return { hashes, protectedSlots };
}

export async function preflightV4(ctx) {
  const p = ctx.provider, c = ctx.config;
  const checkpoint = await p.getBlock("latest");
  assert(checkpoint?.hash, "No canonical checkpoint");
  const before = await dependencies(ctx, checkpoint.number);
  const nonce = await p.getTransactionCount(c.expectedDeployer, "latest");
  assert.equal(await p.getTransactionCount(c.expectedDeployer, "pending"), nonce, "Resolve pending deployer transactions first");
  const addresses = planV4Addresses(c.expectedDeployer, nonce);
  for (const address of Object.values(addresses)) assert.equal(await p.getCode(address), "0x", "Planned address is already occupied");
  assert.equal((await p.getBlock(checkpoint.number))?.hash, checkpoint.hash, "Preflight checkpoint reorganized");
  return { schemaVersion: 1, kind: "v4-new-infrastructure-only", chainId: c.chainId,
    fingerprint: ctx.fingerprint, initialNonce: nonce, addresses, operations: {}, runtimeHashes: {},
    checkpoint: { number: checkpoint.number, hash: checkpoint.hash }, dependencies: before,
    createdAt: new Date().toISOString(), status: "preflight-only-not-deployed",
    limitations: "No existing upgrade/allowlist change, wallet UI activation, explorer verification, public Graph deployment or public pilot is performed by this script." };
}

async function verifyWiring(ctx, evidence, at) {
  const p = evidence.addresses, c = ctx.config;
  const complete = (name) => evidence.operations[name]?.status === "confirmed";
  const contract = (name, address = p[name]) => new Contract(address, ctx.artifacts[name].abi, ctx.provider);
  const addressGetter = async (target, getter, expected) => assert(same(await target[getter](at), expected), `Wrong ${getter} binding`);
  if (complete("FactoryProxy")) {
    assert.equal(addressIn(await ctx.provider.getStorage(p.FactoryProxy, slot("implementation"), at.blockTag)), p.CommunityFactory);
    const adminAddress = addressIn(await ctx.provider.getStorage(p.FactoryProxy, slot("admin"), at.blockTag));
    assert(adminAddress !== ZeroAddress && await ctx.provider.getCode(adminAddress, at.blockTag) !== "0x", "Missing new ProxyAdmin");
    const admin = new Contract(adminAddress, ["function owner() view returns(address)"], ctx.provider);
    await addressGetter(admin, "owner", c.factoryProxyAdminOwner);
    const factory = contract("CommunityFactory", p.FactoryProxy);
    for (const [getter, expected] of [["humanVerifier", c.humanVerifier], ["communityTreasuryDeployer", p.CommunityTreasuryDeployer],
      ["membershipModuleDeployer", p.CommunityMembershipSnapshotModuleDeployer], ["proposalModuleDeployer", p.CommunityProposalModuleDeployer],
      ["votingModuleDeployer", p.CommunityVotingModuleDeployer], ["milestoneModuleDeployer", p.CommunityMilestoneModuleDeployer]]) {
      await addressGetter(factory, getter, expected);
    }
    evidence.factoryProxyAdmin = adminAddress;
  }
  if (complete("CommunitySnapshotHubDeployer")) {
    const origin = contract("CommunitySnapshotHubDeployer");
    await addressGetter(origin, "factory", p.FactoryProxy);
    await addressGetter(origin, "snapshotDeployer", p.CommunityMembershipSnapshotModuleDeployer);
  }
  if (complete("SponsoredFeeRouter")) {
    const router = contract("SponsoredFeeRouter");
    for (const [getter, expected] of [["registry", p.SponsoredRevenueRequestRegistry], ["treasury", c.treasury], ["usdc", c.asset]]) {
      await addressGetter(router, getter, expected);
    }
    assert.equal(await router.feeBps(at), 300n);
    assert.equal(await router.beneficiaryCount(at), 1n);
    assert(same(await router.beneficiaryAt(0, at), c.expectedPayees[0].address));
  }
  if (complete("SponsoredRevenueRequestRegistry")) {
    const registry = contract("SponsoredRevenueRequestRegistry");
    for (const [getter, expected] of [["feeRouter", p.SponsoredFeeRouter], ["usdc", c.asset],
      ["escrowDeployer", p.SponsoredEscrowDeployer], ["juryDeployer", p.SponsoredJuryDeployer]]) {
      await addressGetter(registry, getter, expected);
    }
    assert.equal(await registry.protocolFeeBps(at), 300n);
    assert.equal(await registry.reviewConflictCount(at), 1n);
    assert(same(await registry.reviewConflictAt(0, at), c.expectedPayees[0].address));
  }
  if (complete("SponsoredCommunityRequestRegistry")) {
    const directory = contract("SponsoredCommunityRequestRegistry");
    await addressGetter(directory, "requestsRegistry", p.SponsoredRevenueRequestRegistry);
    await addressGetter(directory, "origin", p.CommunitySnapshotHubDeployer);
  }
}

/** Recheck receipts, actual code and reciprocal wiring. Getters alone are not deployment evidence. */
export async function verifyV4(ctx, evidence) {
  assert.equal(evidence.kind, "v4-new-infrastructure-only");
  assert.equal(evidence.schemaVersion, 1);
  assert.equal(evidence.chainId, ctx.config.chainId);
  assert.equal(evidence.fingerprint, ctx.fingerprint, "Source/config/toolchain changed; stop for review, never start a fresh journal to bypass this");
  assert.deepEqual(evidence.addresses, planV4Addresses(ctx.config.expectedDeployer, evidence.initialNonce));
  assert.equal((await ctx.provider.getBlock(evidence.checkpoint.number))?.hash, evidence.checkpoint.hash, "Checkpoint reorganized");
  const header = await ctx.provider.getBlock("latest");
  assert(header?.hash, "No verification block");
  assert.deepEqual(await dependencies(ctx, header.number), evidence.dependencies, "Existing dependency code/proxy configuration changed");
  let seenGap = false;
  for (const name of V4_COMPONENTS) {
    const operation = evidence.operations[name];
    if (operation?.status !== "confirmed") { seenGap = true; continue; }
    assert(!seenGap, "Out-of-order confirmed deployment");
    const receipt = await ctx.provider.getTransactionReceipt(operation.hash);
    assert(receipt?.status === 1 && receipt.blockHash === operation.receipt.blockHash, `Missing/reverted receipt: ${name}`);
    assert.equal((await ctx.provider.getBlock(receipt.blockNumber))?.hash, receipt.blockHash, `Reorganized receipt: ${name}`);
    assert.equal(receipt.contractAddress, evidence.addresses[name]);
    const tx = await ctx.provider.getTransaction(operation.hash);
    const expected = await v4DeploymentRequest(ctx, evidence, name);
    assert(tx && tx.to === null && same(tx.from, ctx.config.expectedDeployer)
      && tx.chainId === BigInt(evidence.chainId) && tx.value === 0n
      && tx.nonce === evidence.initialNonce + V4_COMPONENTS.indexOf(name) && same(tx.data, expected.data), `Wrong creation transaction: ${name}`);
    const code = await ctx.provider.getCode(evidence.addresses[name], header.number);
    assert(code !== "0x", `Missing runtime: ${name}`);
    if (name !== "FactoryProxy") {
      const a = ctx.artifacts[name];
      let expectedCode = linkedCode(a, "deployedBytecode", { CommunityAdminActions: evidence.addresses.CommunityAdminActions });
      if (name === "CommunityAdminActions") {
        // Solidity's library constructor substitutes its own address into the
        // first PUSH20 guard. This is not listed as an immutable reference.
        assert(expectedCode.startsWith(`0x73${"0".repeat(40)}`), "Unexpected library self-address layout");
        expectedCode = `0x73${evidence.addresses[name].slice(2)}${expectedCode.slice(44)}`;
      }
      assert.equal(keccak256(stripImmutables(code, a.immutableReferences ?? {})),
        keccak256(stripImmutables(expectedCode, a.immutableReferences ?? {})), `Unreviewed runtime: ${name}`);
    }
    if (evidence.runtimeHashes[name]) assert.equal(keccak256(code), evidence.runtimeHashes[name], `Runtime changed: ${name}`);
    evidence.runtimeHashes[name] = keccak256(code);
  }
  await verifyWiring(ctx, evidence, { blockTag: header.number });
  assert.equal((await ctx.provider.getBlock(header.number))?.hash, header.hash, "Verification block reorganized");
  const deployed = V4_COMPONENTS.filter((name) => evidence.operations[name]?.status === "confirmed").length;
  evidence.lastVerification = { blockNumber: header.number, blockHash: header.hash, deployed, total: V4_COMPONENTS.length };
  evidence.status = deployed === V4_COMPONENTS.length ? "infrastructure-verified-not-public-client-release" : "partial-infrastructure";
  return evidence;
}

export async function deployV4(ctx, evidence, signer, save, recoveryHash) {
  assert(same(await signer.getAddress(), ctx.config.expectedDeployer), "Unexpected deployment signer");
  await verifyV4(ctx, evidence);
  for (const name of V4_COMPONENTS) {
    if (evidence.operations[name]?.status === "confirmed") continue;
    const index = V4_COMPONENTS.indexOf(name);
    if (!evidence.operations[name]) {
      assert.equal(await ctx.provider.getTransactionCount(ctx.config.expectedDeployer, "latest"), evidence.initialNonce + index,
        "Deployer nonce changed outside this rollout. Stop; fixed future registry binding must not be repredicted");
    }
    await journalTransaction({ provider: ctx.provider, signer, evidence, save, name,
      request: await v4DeploymentRequest(ctx, evidence, name), recoveryHash, recoveryVariable: "V4_RECOVERY_TX",
      expectedNonce: evidence.initialNonce + index });
    await verifyV4(ctx, evidence);
    save();
  }
  return evidence;
}
