import { expect, hre } from "../setup.js";
import { deployTransparentUpgradeable } from "../helpers.js";
import "@nomicfoundation/hardhat-network-helpers";

describe("V4 consent with a real local Community (no Member ballots or Treasury spending)", function () {
  it("rechecks the actual Hub roster after quorum-approved removal and leaves custody unchanged", async function () {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const [creator, adminA, adminB, validator, member, consumer] =
      await ethers.getSigners();
    const token = await ethers.deployContract("MockV4TransferToken");
    const verifier = await ethers.deployContract("MockHumanVerifier");
    const reserve = await ethers.deployContract("MockV3GlobalBertReserve", [
      await token.getAddress(),
    ]);
    const helpers = [];

    for (const name of [
      "CommunityTreasuryDeployer",
      "CommunityMembershipSnapshotModuleDeployer",
      "CommunityProposalModuleDeployer",
      "CommunityVotingModuleDeployer",
      "CommunityMilestoneModuleDeployer",
    ]) {
      helpers.push(await ethers.deployContract(name));
    }

    const factory = await deployTransparentUpgradeable(
      ethers,
      creator,
      "CommunityFactory",
      [
        await helpers[0].getAddress(),
        await verifier.getAddress(),
        ...(await Promise.all(
          helpers.slice(1).map((helper) => helper.getAddress())
        )),
      ],
      creator.address
    );
    const config = {
      name: "Community consent - LOCAL ONLY",
      metadataURI: "ipfs://local-consent",
      usdc: await token.getAddress(),
      globalBertReserve: await reserve.getAddress(),
      initialAdmins: [creator.address, adminA.address, adminB.address],
      initialValidators: [validator.address],
      entryStakeUSDC: 10n,
      proposalBondUSDC: 5n,
      voteMinStakeUSDC: 1n,
      membershipExitCooldown: 1n,
      validatorApprovalThreshold: 1n,
      adminApprovalThreshold: 2n,
      binaryRejectionFeeBps: 0n,
      validatorRewardShareBps: 0n,
      validationWindow: 1n,
      binaryVotingDuration: 3600n,
      roundVotingDuration: 3600n,
      validatorRewardEpoch: 1n,
      validatorActiveThresholdBps: 5000n,
      validatorProposalPointsThreshold: 1n,
      executionRecipient: creator.address,
      milestoneReviewDuration: 3n * 86400n,
      milestoneProofDuration: 14n * 86400n,
    };

    await verifier.setVerified(creator.address, true);
    await verifier.setVerified(member.address, true);
    const [id, treasury] = await factory.createCommunity.staticCall(config);
    await factory.createCommunity(config);
    const actions = await ethers.deployContract("CommunityAdminActions");
    const Hub = await ethers.getContractFactory("CommunityHub", {
      libraries: { CommunityAdminActions: await actions.getAddress() },
    });
    const hub = await Hub.deploy(config, treasury, creator.address);
    await factory.activateCommunity(id, await hub.getAddress());
    const membership = await ethers.getContractAt(
      "CommunityMembershipSnapshotModule",
      await hub.membershipModule()
    );
    expect(
      await helpers[1].getFunction("deploymentHash")(
        await membership.getAddress()
      )
    ).not.to.equal(ethers.ZeroHash);

    await token.mint(member.address, 10n);
    await token.connect(member).getFunction("approve")(treasury, 10n);
    const joined = await (
      await hub.connect(member).getFunction("joinCommunity")()
    ).wait();
    const cutoff = BigInt(joined!.blockNumber);
    await networkHelpers.mine();
    expect(await membership.getPastEligibleMemberCount(cutoff)).to.equal(1n);

    const consent = await ethers.deployContract("SponsoredCommunityConsent", [
      await hub.getAddress(),
      consumer.address,
      ethers.id("exact request settings - no spending permission"),
      cutoff,
      BigInt(await networkHelpers.time.latest()) + 3600n,
    ]);
    for (const admin of [creator, adminA]) {
      await consent.connect(admin).getFunction("approve")();
    }

    // RemoveAdmin = 4; real Hub requires a separate two-Admin control-plane quorum.
    const actionId = await hub.createAdminActionRequest.staticCall(
      4,
      adminA.address,
      0n
    );
    await hub.createAdminActionRequest(4, adminA.address, 0n);
    await hub.connect(adminB).getFunction("approveAdminActionRequest")(
      actionId
    );
    await hub.executeAdminActionRequest(actionId);
    expect(await hub.isAdminAccount(adminA.address)).to.equal(false);

    const witness = (...addresses: string[]) =>
      addresses.sort((a, b) => (BigInt(a) < BigInt(b) ? -1 : 1));
    await expect(
      consent.connect(consumer).getFunction("consume")(
        witness(creator.address, adminA.address)
      )
    ).to.be.revertedWithCustomError(
      consent,
      "CommunityConsentQuorumUnavailable"
    );
    await consent.connect(adminB).getFunction("approve")();
    await consent.connect(consumer).getFunction("consume")(
      witness(creator.address, adminB.address)
    );

    expect(await consent.consumed()).to.equal(true);
    expect(await token.balanceOf(treasury)).to.equal(10n);
    expect(await token.balanceOf(await consent.getAddress())).to.equal(0n);
    expect(await membership.getPastEligibleMemberCount(cutoff)).to.equal(1n);
  });
});
