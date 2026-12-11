import fs from "node:fs";
import { expect, hre } from "../setup.js";
import { deploymentArtifact } from "../deployment-artifacts.js";
import { deployV4, loadV4Context, preflightV4, verifyV4, V4_COMPONENTS } from "../../scripts/deploy/lib/v4-rollout.mjs";
import { buildV4ClientRelease, renderV4ClientRelease } from "../../scripts/deploy/export-v4-client-release.mjs";

describe("V4 guarded new infrastructure rollout (local only)", function () {
  this.timeout(180_000);

  async function fixture() {
    const { ethers } = await hre.network.getOrCreate();
    const [deployer, payee, owner, other] = await ethers.getSigners();
    const token = await ethers.deployContract("MockUSDC");
    const verifier = await ethers.deployContract("MockHumanVerifier");
    const reserve = await ethers.deployContract("MockV4RevenuePool", [await token.getAddress()]);
    const legacy = await ethers.deployContract("MockCommunityFactoryRegistry");
    const treasury = await ethers.deployContract("ProtocolRevenueTreasury", [
      await reserve.getAddress(), await token.getAddress(), [payee.address], [10_000],
    ]);
    const config = {
      ...JSON.parse(fs.readFileSync("release-config/arc-testnet-v4.candidate.json", "utf8")),
      chainId: 31337, expectedDeployer: deployer.address, factoryProxyAdminOwner: owner.address,
      asset: await token.getAddress(), treasury: await treasury.getAddress(), humanVerifier: await verifier.getAddress(),
      fundingPool: await reserve.getAddress(), legacyFactory: await legacy.getAddress(),
      expectedPayees: [{ address: payee.address, shareBps: 10_000 }],
    };
    // Coverage measures instrumented test contracts, never production initcode.
    await deploymentArtifact("SponsoredFeeRouter");
    const ctx = loadV4Context(ethers.provider, { config, allowLocal: true,
      artifactDirectory: hre.globalOptions.coverage ? ".artifacts-deployment-size" : "artifacts" });
    const evidence = await preflightV4(ctx);
    return { ethers, deployer, payee, owner, other, token, treasury, legacy, ctx, evidence };
  }

  it("deploys all 14 components with exact pins and new ProxyAdmin; never mutates old contracts or duplicates a send", async function () {
    const s = await fixture();
    const before = await s.ethers.provider.getCode(await s.legacy.getAddress());
    let saves = 0;
    await deployV4(s.ctx, s.evidence, s.deployer, () => { saves++; });
    expect(s.evidence.status).to.equal("infrastructure-verified-not-public-client-release");
    expect(s.evidence.lastVerification.deployed).to.equal(14);
    expect(Object.keys(s.evidence.operations)).to.have.length(14);
    expect(Object.keys(s.evidence.runtimeHashes)).to.have.length(14);
    expect(saves).to.be.greaterThan(14);
    const nonce = await s.ethers.provider.getTransactionCount(s.deployer.address);
    await deployV4(s.ctx, s.evidence, s.deployer, () => {});
    expect(await s.ethers.provider.getTransactionCount(s.deployer.address)).to.equal(nonce);
    expect(await s.ethers.provider.getCode(await s.legacy.getAddress())).to.equal(before);
    expect(await s.token.balanceOf(await s.treasury.getAddress())).to.equal(0n);
    for (const [name, operation] of Object.entries(s.evidence.operations) as any) {
      expect(operation.intent.to).to.equal(null);
      expect(operation.receipt.contractAddress).to.equal(s.evidence.addresses[name]);
    }
    const admin = new s.ethers.Contract(s.evidence.factoryProxyAdmin,
      ["function owner() view returns(address)"], s.ethers.provider);
    expect(await admin.owner()).to.equal(s.owner.address);
    const manifest = await buildV4ClientRelease(s.ctx, s.evidence);
    expect(manifest.publicWritesApproved).to.equal(false);
    expect(Object.keys(manifest.components)).to.have.length(14);
    expect(manifest.proxyAdmin.owner).to.equal(s.owner.address);
    expect(manifest.proxyAdmin.runtimeHash).to.equal(s.ethers.keccak256(await s.ethers.provider.getCode(s.evidence.factoryProxyAdmin)));
    for (const name of V4_COMPONENTS) {
      const pin = manifest.components[name];
      expect(pin.address).to.equal(s.evidence.addresses[name]);
      expect(pin.runtimeHash).to.equal(s.evidence.runtimeHashes[name]);
      expect(pin.transactionHash).to.equal(s.evidence.operations[name].hash);
      expect((await s.ethers.provider.getBlock(pin.blockNumber))!.hash).to.equal(pin.blockHash);
    }
    expect(renderV4ClientRelease(manifest)).to.include('"publicWritesApproved": false');
    expect(() => renderV4ClientRelease({ ...manifest, publicWritesApproved: true })).to.throw("cannot approve");
    expect(await s.ethers.provider.getTransactionCount(s.deployer.address)).to.equal(nonce);
    // Reconcile a mined final send after the process lost its receipt write.
    const last = s.evidence.operations[V4_COMPONENTS.at(-1)!];
    last.status = "submitted";
    delete last.receipt;
    await deployV4(s.ctx, s.evidence, s.deployer, () => {});
    expect(await s.ethers.provider.getTransactionCount(s.deployer.address)).to.equal(nonce);
    const tampered = structuredClone(s.evidence);
    tampered.runtimeHashes.SponsoredFeeRouter = s.ethers.ZeroHash;
    await expect(verifyV4(s.ctx, tampered)).to.be.rejectedWith("Runtime changed");
    const changed = structuredClone(s.evidence);
    changed.fingerprint = s.ethers.ZeroHash;
    await expect(verifyV4(s.ctx, changed)).to.be.rejectedWith("Source/config/toolchain changed");
  });

  it("does not resend an unknown result and recovers only the exact original creation transaction", async function () {
    const s = await fixture();
    let hash: string | undefined;
    const losingSigner = {
      getAddress: () => s.deployer.getAddress(),
      sendTransaction: async (request: any) => {
        const tx = await s.deployer.sendTransaction(request);
        await tx.wait();
        hash = tx.hash;
        throw new Error("Deliberately lost local RPC result");
      },
    };
    await expect(deployV4(s.ctx, s.evidence, losingSigner, () => {})).to.be.rejectedWith("V4_RECOVERY_TX");
    const nonce = await s.ethers.provider.getTransactionCount(s.deployer.address);
    await expect(deployV4(s.ctx, s.evidence, s.deployer, () => {})).to.be.rejectedWith("automatic resend is forbidden");
    expect(await s.ethers.provider.getTransactionCount(s.deployer.address)).to.equal(nonce);
    await expect(deployV4(s.ctx, s.evidence, s.deployer, () => {}, s.token.deploymentTransaction()!.hash))
      .to.be.rejectedWith("Recovery transaction does not match");
    await deployV4(s.ctx, s.evidence, s.deployer, () => {}, hash);
    expect(s.evidence.lastVerification.deployed).to.equal(14);
    expect(await s.ethers.provider.getTransactionCount(s.deployer.address)).to.equal(s.evidence.initialNonce + 14);
  });

  it("refuses another signer, external nonce consumption, changed dependencies and false deployment receipts", async function () {
    const s = await fixture();
    await expect(buildV4ClientRelease(s.ctx, s.evidence)).to.be.rejectedWith("All 14 creations");
    await expect(deployV4(s.ctx, s.evidence, s.other, () => {})).to.be.rejectedWith("Unexpected deployment signer");
    await (await s.deployer.sendTransaction({ to: s.other.address, value: 0n })).wait();
    await expect(deployV4(s.ctx, s.evidence, s.deployer, () => {})).to.be.rejectedWith("nonce changed outside this rollout");
    const pins = structuredClone(s.evidence);
    pins.dependencies.hashes.treasury = s.ethers.ZeroHash;
    await expect(verifyV4(s.ctx, pins)).to.be.rejectedWith("Existing dependency code/proxy configuration changed");
    const fake = structuredClone(s.evidence);
    fake.operations.CommunityAdminActions = { status: "confirmed", hash: s.token.deploymentTransaction()!.hash,
      receipt: { blockHash: (await s.token.deploymentTransaction()!.wait())!.blockHash } };
    await expect(verifyV4(s.ctx, fake)).to.be.rejected;
  });
});
