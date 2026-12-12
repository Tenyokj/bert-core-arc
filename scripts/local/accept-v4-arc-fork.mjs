import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { once } from "node:events";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Contract, FetchRequest, JsonRpcProvider, JsonRpcSigner, id, keccak256 } from "ethers";
import { FORK_BLOCK, FORK_HASH, LOCAL_RPC, assertTransfer as transfer, validateFork } from "./lib/v4-fork-checks.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const rpc = LOCAL_RPC;
const upstream = "https://arc-testnet.drpc.org";
const forkBlock = FORK_BLOCK;
const forkHash = FORK_HASH;
const anvil = process.env.ARC_ANVIL_BIN;
const manifestPath = path.resolve(process.env.V4_MANIFEST_SOURCE || path.join(root, "../bert-landing-preview/src/lib/v4-release-manifest.ts"));
const output = path.resolve(process.env.V4_FORK_REPORT || "/private/tmp/bert-v4-arc-fork-2026-12-12.json");
const poolAddress = "0x5eDdccd772a9E0F079cC6646b529C20e3D46e585";
const oldFactoryAddress = "0x23E023E0D8B3436319BC6e5e72615Bc7A0c6234E";
const authority = "0xA4B0a01dB1d68D4CDB007F78bAB63Cb4ebd814bF";
const report = {
  status: "started", recordedAt: new Date().toISOString(),
  scope: "Contract-only Jury and Community acceptance on a disposable native Arc fork; not public transactions, browser/MetaMask or live indexer acceptance",
  forkBlock, forkHash, chainId: 31337, publicTransactionsSent: 0,
  fixtureChanges: ["Disposable local development balances", "Local impersonation of the verifier administrator only to install a disposable attestation signer", "Local EIP-712 credentials are not proof of personhood", "Local time jumps do not satisfy public deadlines"],
  receipts: [], checks: [], scenarios: [],
};
const json = (value) => JSON.stringify(value, (_key, item) => typeof item === "bigint" ? item.toString() : item, 2);
const artifacts = new Map();
let node, provider, stage = "preflight";
let log = "";

function artifact(name) {
  if (!artifacts.size) {
    function scan(directory) {
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const target = path.join(directory, entry.name);
        if (entry.isDirectory()) scan(target);
        else if (entry.name.endsWith(".json") && !entry.name.endsWith(".dbg.json")) {
          const value = JSON.parse(fs.readFileSync(target, "utf8"));
          if (value.contractName && value.abi) artifacts.set(value.contractName, value);
        }
      }
    }
    scan(path.join(root, "artifacts/contracts"));
  }
  assert.ok(artifacts.has(name), `Compile Core first: ${name}`);
  return artifacts.get(name);
}

async function localOnly() {
  assert.equal((await provider.getNetwork()).chainId, 31337n, "Refuse public chain");
}

async function send(transaction, label) {
  await localOnly();
  const receipt = await (await transaction()).wait();
  assert.equal(receipt.status, 1, label);
  report.receipts.push({ label, hash: receipt.hash, blockNumber: receipt.blockNumber, blockHash: receipt.blockHash, status: receipt.status });
  return receipt;
}

async function rejected(action, label) {
  await assert.rejects(action, (error) => error.code === "CALL_EXCEPTION" &&
    typeof error.data === "string" && error.data.length >= 10, label);
  report.checks.push(label);
}

async function advanceTo(timestamp) {
  await localOnly();
  const now = BigInt((await provider.getBlock("latest")).timestamp);
  if (timestamp <= now) return;
  await provider.send("evm_setNextBlockTimestamp", [Number(timestamp)]);
  await provider.send("evm_mine", []);
}

try {
  assert.ok(anvil, "Set ARC_ANVIL_BIN to a checksum-verified circlefin/arc-foundry v0.8.0-4 executable");
  assert.ok(!fs.existsSync(output), "Report already exists; choose a NEW V4_FORK_REPORT, never overwrite evidence");
  const version = execFileSync(anvil, ["--version"], { encoding: "utf8" });
  assert.match(version, /3e95efaeaaaca64d6ac9c1ee988968683dbd0d22/, "Reviewed Arc Anvil commit required");
  report.toolchain = { version: version.trim(), executableSha256: createHash("sha256").update(fs.readFileSync(anvil)).digest("hex") };
  const source = fs.readFileSync(manifestPath, "utf8");
  const manifest = JSON.parse(source.slice(source.indexOf("{"), source.lastIndexOf("}") + 1));
  assert.equal(manifest.chainId, 5042002);
  assert.equal(manifest.fingerprint, "0x02d87331e7f68fe52aeb5439bf5eff40c743a37a4539d1440c2fb3d19d4d7b1a");
  assert.equal(Object.keys(manifest.components).length, 14);
  report.manifestFingerprint = manifest.fingerprint;
  report.manifestSha256 = createHash("sha256").update(source).digest("hex");

  const port = net.createServer();
  port.listen(19550, "127.0.0.1");
  await Promise.race([once(port, "listening"), once(port, "error").then(([error]) => { throw error; })]);
  await new Promise((resolve) => port.close(resolve));
  // Only this owned process accepts writes. The upstream URL is passed solely as a fork source.
  node = spawn(anvil, ["--network", "arc", "--fork-url", upstream, "--fork-block-number", String(forkBlock), "--chain-id", "31337", "--accounts", "20", "--host", "127.0.0.1", "--port", "19550", "--silent"], { env: { ...process.env, DEPLOYER_KEY: "", PRIVATE_KEY: "" }, stdio: ["ignore", "pipe", "pipe"] });
  node.stdout.on("data", (value) => { log += value; });
  node.stderr.on("data", (value) => { log += value; });
  const request = new FetchRequest(rpc); request.timeout = 20_000;
  provider = new JsonRpcProvider(request, undefined, { cacheTimeout: -1 });
  provider.pollingInterval = 30;
  let info;
  for (let attempt = 0; attempt < 120; attempt++) {
    assert.equal(node.exitCode, null, log.slice(-3000));
    try { info = await provider.send("anvil_nodeInfo", []); break; } catch { await new Promise((resolve) => setTimeout(resolve, 500)); }
  }
  assert.ok(info, "Owned fork failed to start");
  await localOnly();
  validateFork({ endpoint: rpc, chainId: (await provider.getNetwork()).chainId,
    info, blockHash: (await provider.getBlock(forkBlock)).hash });
  report.execution = { network: info.network, client: await provider.send("web3_clientVersion", []) };
  for (const [name, pin] of Object.entries({ ...manifest.components, token: manifest.token, treasury: manifest.treasury })) {
    assert.equal(keccak256(await provider.getCode(pin.address)), pin.runtimeHash, `${name} runtime mismatch`);
  }
  report.checks.push("All 14 installed V4 infrastructure runtimes, token and Treasury match the reviewed manifest at the pinned Arc block");
  const accounts = await provider.send("eth_accounts", []);
  assert.equal(accounts[0].toLowerCase(), "0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266");
  assert.equal(accounts.length, 20);
  const signer = (index) => provider.getSigner(accounts[index]);
  const contract = (name, address, actor) => new Contract(address, artifact(name).abi, actor || provider);
  const relayer = await signer(0), sponsor = await signer(3), executor = await signer(16);
  const awaitSigner2 = await signer(2), awaitSigner8 = await signer(8), awaitSigner17 = await signer(17);
  const token = new Contract(manifest.token.address, ["event Transfer(address indexed from,address indexed to,uint256 amount)", "function balanceOf(address) view returns(uint256)", "function decimals() view returns(uint8)", "function approve(address,uint256) returns(bool)", "function allowance(address,address) view returns(uint256)"], relayer);
  assert.equal(await token.decimals(), 6n);
  assert.equal(await token.balanceOf(accounts[0]), await provider.getBalance(accounts[0]) / 10n ** 12n);
  const rootRegistry = contract("SponsoredRevenueRequestRegistry", manifest.components.SponsoredRevenueRequestRegistry.address, relayer);
  const directory = contract("SponsoredCommunityRequestRegistry", manifest.components.SponsoredCommunityRequestRegistry.address, relayer);
  const router = contract("SponsoredFeeRouter", manifest.components.SponsoredFeeRouter.address, relayer);
  const treasury = manifest.treasury.address;
  const oldFactory = contract("CommunityFactory", oldFactoryAddress);
  const pool = contract("FundingPoolUpgradeable", poolAddress);
  const oldFactoryCode = await provider.getCode(oldFactoryAddress);
  assert.notEqual(oldFactoryCode, "0x", "Published V3.2.1 Factory must exist");
  const original = { poolCustody: await token.balanceOf(poolAddress), oldFactoryCodeHash: keccak256(oldFactoryCode),
    oldFactoryCommunityCount: await oldFactory.communityCount(),
    oldFactoryApproved: await pool.approvedCommunityFactories(oldFactoryAddress),
    snapshotFactoryApproved: await pool.approvedCommunityFactories(manifest.components.FactoryProxy.address),
    collected: await router.totalCollected(), forwarded: await router.totalForwarded(), treasuryCustody: await token.balanceOf(treasury) };
  report.original = original;
  assert.equal(await router.pendingRevenue(), 0n);
  assert.equal(await rootRegistry.protocolFeeBps(), 300n);
  const terms = async (mode, name) => {
    const now = BigInt((await provider.getBlock("latest")).timestamp);
    return { token: token.target, feeReceiver: router.target, feeBps: 300n, briefHash: id(name), mode, budget: 1_000_000n, applicationDeadline: now + 2000n, selectionDeadline: now + 4000n, acceptanceWindow: 1000n, reviewWindow: 1000n, reviewGraceWindow: 500n, correctionWindow: 1000n, nextMilestoneStartWindow: 1000n };
  };
  const milestones = [300_000n, 500_000n].map((grossAmount, index) => ({ requirementsHash: id(`Fork milestone ${index}`), grossAmount, deliveryWindow: 1000n }));
  const apply = async (request, actor = executor) => send(() => request.connect(actor).submitApplication(id("Fork approach"), id("Fork agreement"), milestones), "submit application");
  const fund = async (request) => {
    await send(() => token.connect(sponsor).approve(request.target, 1_000_000n), "exact request approval");
    await send(() => request.connect(sponsor).fund(), "prefund request");
    assert.equal(await token.allowance(sponsor.address, request.target), 0n);
  };
  // The three test jurors are distinct addresses, not independent human reviewers.
  const jurors = await Promise.all([4, 5, 6].map(signer));
  async function createJury(name) {
    const fixed = await terms(1, name);
    const requestId = await rootRegistry.requestCount() + 1n;
    await send(() => rootRegistry.connect(sponsor).createRequest(fixed, jurors.map((who) => who.address), 2), name);
    const request = contract("SponsoredRequest", await rootRegistry.requests(requestId), relayer);
    await fund(request); await apply(request);
    await advanceTo(fixed.applicationDeadline);
    return { request, requestId, fixed };
  }
  async function awardJury(order) {
    const { request } = order;
    await send(() => request.connect(jurors[0]).castSelectionVote(1, id("selection")), "Jury selection 1/2");
    await rejected(() => request.executeSelection.staticCall(1), "One of three jurors cannot select a winner");
    await send(() => request.connect(jurors[1]).castSelectionVote(1, id("selection")), "Jury selection 2/2");
    await send(() => request.executeSelection(1), "Jury quorum awards escrow");
    return contract("SponsoredMilestoneEscrow", await request.deliveryEscrow(), executor);
  }
  async function settle(order, escrow, communityPolicy) {
    const { request, requestId } = order;
    const policy = communityPolicy || contract("SponsoredJuryPolicy", await request.deliveryPolicy(), relayer);
    const electorate = communityPolicy ? await Promise.all([9, 10, 11, 12].map(signer)) : jurors.slice(0, 2);
    async function decide(decision) {
      const milestone = await escrow.currentMilestone(), reviewId = await escrow.reviewId();
      await rejected(() => escrow.connect(sponsor).decide.staticCall(milestone, reviewId, decision, id("bypass")), "Sponsor cannot bypass the configured review policy");
      const vote = (who) => communityPolicy ? policy.connect(who).castMilestoneVote(milestone, reviewId, decision, id("review")) : policy.connect(who).castVote(milestone, reviewId, decision, id("review"));
      for (const who of electorate.slice(0, -1)) await send(() => vote(who), "review ballot below quorum");
      const execute = () => communityPolicy ? policy.executeMilestoneDecision(milestone, reviewId) : policy.executeDecision(milestone, reviewId);
      await rejected(() => communityPolicy ? policy.executeMilestoneDecision.staticCall(milestone, reviewId) : policy.executeDecision.staticCall(milestone, reviewId), "Sub-quorum milestone ballots cannot approve or reject work");
      await send(() => vote(electorate.at(-1)), "review quorum ballot");
      await send(execute, "execute exact proof decision");
    }
    const configurationHash = await escrow.configurationHash();
    await send(() => escrow.accept(configurationHash), "executor accepts exact configuration");
    await send(() => escrow.submitProof(id("initial proof")), "submit initial proof");
    await decide(1);
    assert.equal(await escrow.correctionUsed(), true);
    await send(() => escrow.submitProof(id("corrected proof")), "submit corrected proof");
    await rejected(() => communityPolicy ? policy.executeMilestoneDecision.staticCall(0, 1) : policy.executeDecision.staticCall(0, 1), "Stale proof decisions cannot approve a corrected submission");
    await decide(0);
    const first = await send(() => escrow.connect(relayer).withdraw(executor.address), "relay first fixed-executor withdrawal");
    transfer(first, token, escrow.target, executor.address, 291_000n);
    await send(() => escrow.startNextMilestone(), "executor starts next stage after payment");
    await send(() => escrow.submitProof(id("final proof")), "submit second-stage proof");
    await decide(0);
    assert.equal(await escrow.status(), 5n);
    const second = await send(() => escrow.connect(relayer).withdraw(executor.address), "relay final fixed-executor withdrawal");
    transfer(second, token, escrow.target, executor.address, 485_000n);
    const collected = await send(() => router.collect(requestId), "collect only earned fee");
    transfer(collected, token, escrow.target, router.target, 24_000n);
    const forwarded = await send(() => router.forward(24_000n), "forward earned fee to immutable Treasury");
    transfer(forwarded, token, router.target, treasury, 24_000n);
    const refund = await send(() => communityPolicy ? policy.withdrawOrganizerRefund() : request.withdrawRefund(), "refund savings to original human sponsor");
    transfer(refund, token, communityPolicy ? policy.target : request.target, sponsor.address, 200_000n);
    for (const address of [request.target, escrow.target, ...(communityPolicy ? [policy.target] : [])]) assert.equal(await token.balanceOf(address), 0n);
    assert.equal(await escrow.totalCredits(), 0n);
    assert.equal(await escrow.remainingBudget(), 0n);
    assert.equal(await escrow.approvedGross(), 800_000n);
    assert.equal(await escrow.earnedFee(), 24_000n);
    await rejected(() => escrow.connect(relayer).withdraw.staticCall(executor.address), "Executor credits cannot be withdrawn twice");
    await rejected(() => router.collect.staticCall(requestId), "Earned fee cannot be collected twice");
    report.scenarios.push({ mode: communityPolicy ? "Community" : "Jury", outcome: "Completed and fully settled after one correction", requestId, request: request.target, escrow: escrow.target, policy: policy.target, funded: "1000000", executor: "776000", treasury: "24000", refund: "200000" });
  }

  stage = "Jury full delivery";
  console.log("[V4 Arc fork] Runtime pins and native USDC verified; running Jury.");
  const jury = await createJury("Fork-only Jury happy path");
  await settle(jury, await awardJury(jury));
  const silentJury = await createJury("Fork-only silent Jury");
  await send(() => silentJury.request.connect(jurors[0]).castSelectionVote(1, id("single vote")), "one ballot does not form quorum");
  await advanceTo(silentJury.fixed.selectionDeadline);
  await send(() => silentJury.request.expire(), "expire silent Jury selection");
  const silentRefund = await send(() => silentJury.request.withdrawRefund(), "full silent Jury refund");
  transfer(silentRefund, token, silentJury.request.target, sponsor.address, 1_000_000n);
  assert.equal(await token.balanceOf(silentJury.request.target), 0n);
  report.scenarios.push({ mode: "Jury", outcome: "No quorum: no award, full refund, zero fee", requestId: silentJury.requestId });

  stage = "new genuine snapshot Community";
  console.log("[V4 Arc fork] Jury settled; creating authenticated snapshot Community.");
  const factory = contract("CommunityFactory", manifest.components.FactoryProxy.address, relayer);
  const origin = contract("CommunitySnapshotHubDeployer", manifest.components.CommunitySnapshotHubDeployer.address, relayer);
  const verifier = contract("PoPVerifierUpgradeable", await factory.humanVerifier(), relayer);
  const previousSigner = await verifier.trustedSigner();
  await provider.send("anvil_impersonateAccount", [authority]);
  const localAdmin = new JsonRpcSigner(provider, authority);
  await send(() => verifier.connect(localAdmin).setTrustedSigner(accounts[0]), "LOCAL ONLY disposable attestation signer");
  const verifiedUntil = BigInt((await provider.getBlock("latest")).timestamp) + 30n * 86400n;
  const domain = { name: "BERT PoP Verifier", version: "1", chainId: 31337, verifyingContract: verifier.target };
  const types = { Verification: [{ name: "user", type: "address" }, { name: "verifiedUntil", type: "uint64" }, { name: "nonce", type: "uint256" }, { name: "provider", type: "bytes32" }, { name: "credentialHash", type: "bytes32" }] };
  const verify = async (who) => {
    const payload = { user: who.address, verifiedUntil, nonce: await verifier.latestNonce(who.address) + 1n, provider: id("LOCAL_ARC_FORK_ONLY"), credentialHash: id(who.address) };
    const signature = await relayer.signTypedData(domain, types, payload);
    await send(() => verifier.connect(who).submitVerification(verifiedUntil, payload.nonce, payload.provider, payload.credentialHash, signature), "local EIP-712 verification");
  };
  await verify(relayer);
  const config = { name: "V4 FORK ONLY", metadataURI: "ipfs://fork-only", usdc: token.target, globalBertReserve: poolAddress,
    initialAdmins: [accounts[0], accounts[2]], initialValidators: [accounts[7]], entryStakeUSDC: 10n, proposalBondUSDC: 5n, voteMinStakeUSDC: 1n,
    membershipExitCooldown: 1n, validatorApprovalThreshold: 1n, adminApprovalThreshold: 2n, binaryRejectionFeeBps: 0n, validatorRewardShareBps: 0n,
    validationWindow: 1n, binaryVotingDuration: 3600n, roundVotingDuration: 3600n, validatorRewardEpoch: 1n, validatorActiveThresholdBps: 5000n,
    validatorProposalPointsThreshold: 1n, executionRecipient: accounts[0], milestoneReviewDuration: 259200n, milestoneProofDuration: 1209600n };
  const communityId = await factory.communityCount() + 1n;
  await send(() => factory.createCommunity(config), "reserve new snapshot Community Treasury");
  await send(() => origin.deployHub(communityId, config), "construct genuine pinned snapshot Hub");
  const created = report.receipts.at(-1);
  const hubReceipt = await provider.getTransactionReceipt(created.hash);
  const hubEvent = hubReceipt.logs.filter((log) => log.address.toLowerCase() === origin.target.toLowerCase()).map((log) => origin.interface.parseLog(log)).find((event) => event?.name === "SnapshotHubDeployed");
  assert.ok(hubEvent);
  const hubAddress = hubEvent.args[1];
  await send(() => factory.activateCommunity(communityId, hubAddress), "activate exact new Community");
  const hub = contract("CommunityHub", hubAddress, relayer);
  const memberTreasury = (await factory.getCommunity(communityId)).treasury;
  const cohort = [...await Promise.all([3, 8, 9, 10, 11, 12, 13, 14, 15, 16].map(signer)), localAdmin];
  for (const who of cohort) {
    await verify(who);
    await send(() => token.connect(who).approve(memberTreasury, 10n), "approve exact membership stake");
    await send(() => hub.connect(who).joinCommunity(), "join snapshot cohort");
  }
  const cutoff = BigInt(await provider.getBlockNumber());
  await provider.send("evm_mine", []);
  const membership = contract("CommunityMembershipSnapshotModule", await origin.membershipOf(hubAddress), relayer);
  assert.equal(await membership.getPastEligibleMemberCount(cutoff), 11n);
  await verify(await signer(17));
  await send(() => token.connect(awaitSigner17).approve(memberTreasury, 10n), "late Member approval");

  async function createCommunityOrder(name) {
    const fixed = await terms(2, name);
    const directoryId = await directory.requestCount() + 1n;
    const requestId = await rootRegistry.requestCount() + 1n;
    await send(() => directory.connect(sponsor).createRequest(hubAddress, cutoff, fixed.applicationDeadline - 100n, fixed), name);
    const policy = contract("SponsoredCommunityRequest", await directory.requests(directoryId), relayer);
    const request = contract("SponsoredRequest", await policy.request(), relayer);
    assert.equal(await rootRegistry.requests(requestId), request.target);
    const consent = contract("SponsoredCommunityConsent", await policy.consent(), relayer);
    await send(() => token.connect(sponsor).approve(policy.target, fixed.budget), "Community exact funding allowance");
    await rejected(() => policy.connect(sponsor).fund.staticCall([accounts[0], accounts[2]].sort((a, b) => BigInt(a) < BigInt(b) ? -1 : 1)), "Community cannot be funded without current Admin consent");
    await send(() => consent.approve(), "Community Admin consent 1/2");
    await send(() => consent.connect(awaitSigner2).approve(), "Community Admin consent 2/2");
    const admins = [accounts[0], accounts[2]].sort((a, b) => BigInt(a) < BigInt(b) ? -1 : 1);
    await send(() => policy.connect(sponsor).fund(admins), "fund consented Community order");
    await apply(request, await signer(8));
    await send(() => request.connect(awaitSigner8).withdrawApplication(1), "withdraw application without restoring voting eligibility");
    await apply(request);
    await advanceTo(fixed.applicationDeadline);
    await send(() => policy.processApplications(1), "process first applicant batch");
    await rejected(() => policy.executeSelection.staticCall(2), "Incomplete applicant processing cannot select a winner");
    await send(() => policy.processApplications(1), "seal complete applicant exclusions");
    assert.equal(await policy.originalPopulation(), 11n);
    assert.equal(await policy.eligiblePopulation(), 7n);
    assert.equal(await policy.threshold(), 4n);
    for (const who of [sponsor, executor, await signer(8), localAdmin, await signer(17)]) {
      assert.equal(await policy.isEligibleVoter(who.address), false);
      await rejected(() => policy.connect(who).castSelectionVote.staticCall(2, id("conflict")), "Sponsor/applicant/withdrawn applicant/Treasury beneficiary/late Member cannot vote");
    }
    return { request, requestId, policy, fixed, directoryId };
  }
  await send(() => hub.connect(awaitSigner17).joinCommunity(), "join after historical cutoff");
  const community = await createCommunityOrder("Fork-only Community happy path");
  const voters = await Promise.all([9, 10, 11, 12].map(signer));
  for (const who of voters.slice(0, 3)) await send(() => community.policy.connect(who).castSelectionVote(2, id("selection")), "Community selection below full-roster majority");
  await rejected(() => community.policy.executeSelection.staticCall(2), "Three votes do not meet the four-of-seven threshold");
  await send(() => community.policy.connect(voters[3]).castSelectionVote(2, id("selection")), "Community fourth selection vote");
  await send(() => community.policy.executeSelection(2), "Community majority awards delivery");
  await settle(community, contract("SponsoredMilestoneEscrow", await community.request.deliveryEscrow(), executor), community.policy);
  const silentCommunity = await createCommunityOrder("Fork-only silent Community");
  await advanceTo(silentCommunity.fixed.selectionDeadline);
  await send(() => silentCommunity.request.expire(), "expire no-quorum Community selection");
  const communityRefund = await send(() => silentCommunity.policy.withdrawOrganizerRefund(), "refund silent Community to original human sponsor");
  transfer(communityRefund, token, silentCommunity.policy.target, sponsor.address, 1_000_000n);
  assert.equal(await token.balanceOf(silentCommunity.policy.target), 0n);
  assert.equal(await token.balanceOf(silentCommunity.request.target), 0n);
  report.scenarios.push({ mode: "Community", outcome: "No quorum: no award, full human sponsor refund, zero fee", requestId: silentCommunity.requestId });

  stage = "final conservation and isolation";
  await send(() => verifier.connect(localAdmin).setTrustedSigner(previousSigner), "restore fork verifier signer");
  await provider.send("anvil_stopImpersonatingAccount", [authority]);
  assert.equal(await verifier.trustedSigner(), previousSigner);
  assert.equal(await token.balanceOf(poolAddress), original.poolCustody);
  assert.equal(keccak256(await provider.getCode(oldFactoryAddress)), original.oldFactoryCodeHash);
  assert.equal(await oldFactory.communityCount(), original.oldFactoryCommunityCount);
  assert.equal(await pool.approvedCommunityFactories(oldFactoryAddress), original.oldFactoryApproved);
  assert.equal(await pool.approvedCommunityFactories(manifest.components.FactoryProxy.address), original.snapshotFactoryApproved);
  assert.equal(await router.pendingRevenue(), 0n);
  assert.equal(await router.totalCollected() - original.collected, 48_000n);
  assert.equal(await router.totalForwarded() - original.forwarded, 48_000n);
  assert.equal(await token.balanceOf(treasury) - original.treasuryCustody, 48_000n);
  assert.equal(await token.balanceOf(memberTreasury), 120n);
  report.checks.push("Original V2 FundingPool custody and old Factory runtime preserved", "New Community membership stakes remain isolated at 120 raw USDC", "Both completed orders conserved 1,000,000 = 776,000 executor + 24,000 Treasury + 200,000 refund", "Silent orders paid no fees; native mirror logs were not double-counted");
  report.final = { treasuryIncrease: "48000", pendingRevenue: "0", poolCustody: original.poolCustody, communityStakeCustody: "120", completedOrders: 2, refundedNoQuorumOrders: 2 };
  report.status = "passed";
  console.log("[V4 Arc fork] PASS: Jury + Community completed, silent orders refunded, custody conserved.");
} catch (error) {
  report.status = "failed";
  report.failure = { stage, message: error.message, nodeLog: log.slice(-2000) };
  console.error(`[V4 Arc fork] FAIL at ${stage}: ${error.stack}`);
  process.exitCode = 1;
} finally {
  if (provider) provider.destroy();
  if (node && node.exitCode === null) {
    node.kill("SIGTERM");
    await once(node, "exit");
  }
  report.harnessSha256 = createHash("sha256").update(fs.readFileSync(fileURLToPath(import.meta.url))).digest("hex");
  report.checksSha256 = createHash("sha256").update(fs.readFileSync(new URL("./lib/v4-fork-checks.mjs", import.meta.url))).digest("hex");
  if (!fs.existsSync(output)) fs.writeFileSync(output, `${json(report)}\n`, { flag: "wx", mode: 0o600 });
  console.log(output);
}
