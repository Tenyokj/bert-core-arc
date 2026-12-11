import { expect, hre } from "./setup.js";
import { deploySystem } from "./helpers.js";
import "@nomicfoundation/hardhat-network-helpers";

describe("Slither High transferFrom authority boundaries", function () {
  it("rejects an untrusted caller even when the victim granted unlimited Pool allowance", async function () {
    const s = await deploySystem();
    const pool = s.fundingPool;
    await pool.unpause();
    const before = await s.usdc.balanceOf(s.user1.address);
    const allowance = await s.usdc.allowance(
      s.user1.address,
      await pool.getAddress()
    );
    expect(allowance).to.equal(s.ethers.MaxUint256);

    await expect(
      pool.connect(s.user2).depositAuthorStakeFrom(s.user1.address, 9001n, 10n)
    ).to.be.revertedWithCustomError(pool, "NotIdeaRegistry");
    await expect(
      pool.connect(s.user2).recordPledgeFrom(s.user1.address, 9001n, 1n, 10n)
    ).to.be.revertedWithCustomError(pool, "NotVotingSystem");

    expect(await s.usdc.balanceOf(s.user1.address)).to.equal(before);
    expect(await pool.totalPoolBalance()).to.equal(0n);
    expect(await pool.authorStakeByIdea(9001n)).to.equal(0n);
    expect((await pool.getPledge(9001n, s.user1.address))[1]).to.equal(0n);
  });

  it("exposes privileged role trust honestly: granted roles can debit approved users until revoked", async function () {
    const s = await deploySystem();
    const pool = s.fundingPool;
    await pool.unpause();
    const victimBefore = await s.usdc.balanceOf(s.user1.address);
    const operatorBefore = await s.usdc.balanceOf(s.user2.address);
    const registryRole = await s.roles.IREGISTRY_ROLE();
    const votingRole = await s.roles.VOTING_ROLE();

    await expect(
      s.roles.connect(s.user2).grantSystemRole(registryRole, s.user2.address)
    ).to.be.revertedWithCustomError(
      s.roles,
      "AccessControlUnauthorizedAccount"
    );

    // Test-only malicious role grant: this is a trust assumption, NOT a blocked path.
    await s.roles.grantSystemRole(registryRole, s.user2.address);
    await pool
      .connect(s.user2)
      .depositAuthorStakeFrom(s.user1.address, 9001n, 10n);
    await s.roles.grantSystemRole(votingRole, s.user2.address);
    await pool.connect(s.user2).openFundingRound(9001n);
    await pool
      .connect(s.user2)
      .recordPledgeFrom(s.user1.address, 9001n, 1n, 20n);

    expect(await s.usdc.balanceOf(s.user1.address)).to.equal(
      victimBefore - 30n
    );
    expect(await s.usdc.balanceOf(s.user2.address)).to.equal(operatorBefore);
    expect(await pool.donorBalances(s.user1.address)).to.equal(10n);
    expect(await pool.authorStakeByIdea(9001n)).to.equal(10n);
    expect((await pool.getPledge(9001n, s.user1.address))[1]).to.equal(20n);
    expect(await pool.totalPoolBalance()).to.equal(30n);

    await s.roles.revokeSystemRole(registryRole, s.user2.address);
    await s.roles.revokeSystemRole(votingRole, s.user2.address);
    await expect(
      pool.connect(s.user2).depositAuthorStakeFrom(s.user1.address, 9002n, 10n)
    ).to.be.revertedWithCustomError(pool, "NotIdeaRegistry");
    await expect(
      pool.connect(s.user2).recordPledgeFrom(s.user1.address, 9002n, 1n, 10n)
    ).to.be.revertedWithCustomError(pool, "NotVotingSystem");
    expect(await s.usdc.balanceOf(s.user1.address)).to.equal(
      victimBefore - 30n
    );
  });

  for (const [method, authority] of [
    ["depositMembershipStake", "membership"],
    ["depositProposalBond", "proposals"],
    ["depositVoteStake", "voting"],
    ["depositRoundVoteStake", "voting"],
  ] as const) {
    it(`restricts ${method} to its bound authority, with no outsider allowance theft`, async function () {
      const { ethers } = await hre.network.getOrCreate();
      const [owner, victim, outsider] = await ethers.getSigners();
      const token = await ethers.deployContract("MockUSDC");
      const verifier = await ethers.deployContract("MockHumanVerifier");
      const factory = await ethers.deployContract("MockV3CommunityFactory", [
        await verifier.getAddress(),
      ]);
      const hub = await ethers.deployContract("MockV3CommunityHub");
      const membership = await ethers.deployContract("MockV3TreasuryModule");
      const proposals = await ethers.deployContract("MockV3TreasuryModule");
      const voting = await ethers.deployContract("MockV3TreasuryModule");
      const treasury = await ethers.deployContract("CommunityTreasury", [
        await token.getAddress(),
        owner.address,
        await factory.getAddress(),
      ]);
      await factory.callTarget(
        await treasury.getAddress(),
        treasury.interface.encodeFunctionData("setCommunityHub", [
          await hub.getAddress(),
        ])
      );
      await factory.callTarget(
        await treasury.getAddress(),
        treasury.interface.encodeFunctionData("setV31Modules", [
          await membership.getAddress(),
          await proposals.getAddress(),
          await voting.getAddress(),
        ])
      );
      await verifier.setVerified(victim.address, true);
      await token.mint(victim.address, 100n);
      await token.connect(victim).getFunction("approve")(
        await treasury.getAddress(),
        ethers.MaxUint256
      );
      const args =
        method === "depositMembershipStake"
          ? [victim.address, 10n]
          : [1n, victim.address, 10n];
      const data = new ethers.Interface(
        treasury.interface.fragments
      ).encodeFunctionData(method, args);

      await expect(
        outsider.sendTransaction({ to: await treasury.getAddress(), data })
      ).to.be.revertedWithCustomError(treasury, "NotCommunityHub");
      const wrongModule = authority === "voting" ? membership : voting;
      await expect(
        wrongModule.callTarget(await treasury.getAddress(), data)
      ).to.be.revertedWithCustomError(treasury, "NotCommunityHub");
      expect(await token.balanceOf(victim.address)).to.equal(100n);
      expect(await token.balanceOf(await treasury.getAddress())).to.equal(0n);

      // The unrestricted relay is a test double; production modules bind actor to Hub msg.sender.
      const modules = { membership, proposals, voting };
      await modules[authority].callTarget(await treasury.getAddress(), data);
      expect(await token.balanceOf(victim.address)).to.equal(90n);
      expect(await token.balanceOf(await treasury.getAddress())).to.equal(10n);
      expect(await treasury.totalMembershipLocked()).to.equal(
        authority === "membership" ? 10n : 0n
      );
      expect(await treasury.totalProposalBondLocked()).to.equal(
        authority === "proposals" ? 10n : 0n
      );
      expect(await treasury.totalVoteEscrow()).to.equal(
        method === "depositVoteStake" ? 10n : 0n
      );
      expect(await treasury.totalRoundVoteEscrow()).to.equal(
        method === "depositRoundVoteStake" ? 10n : 0n
      );
    });
  }
});
