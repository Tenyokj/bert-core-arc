import { expect, hre } from "../setup.js";
import { deploymentArtifact } from "../deployment-artifacts.js";
import { deployTransparentUpgradeable } from "../helpers.js";
import "@nomicfoundation/hardhat-network-helpers";
import { deployRevenueRoot } from "./revenue-fixture.js";

describe("V4 real Community origin, complete electorate and sponsored delivery", function () {
  async function fixture(
    conflicts = false,
    revenue = false,
    payeeIndices = [0]
  ) {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const signers = await ethers.getSigners();
    const [
      creator,
      admin2,
      validator,
      organizer,
      fee,
      executor,
      loser,
      outsider,
      ...rest
    ] = signers;
    const voters = rest.slice(0, 8);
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
        ...(await Promise.all(helpers.slice(1).map((h) => h.getAddress()))),
      ],
      creator.address
    );
    const actions = await ethers.deployContract("CommunityAdminActions");
    const linked = {
      libraries: { CommunityAdminActions: await actions.getAddress() },
    };
    const Origin = await ethers.getContractFactory(
      "CommunitySnapshotHubDeployer",
      linked
    );
    const origin = await Origin.deploy(await factory.getAddress());
    const config = {
      name: "Community requests - LOCAL ONLY",
      metadataURI: "ipfs://local-community-requests",
      usdc: await token.getAddress(),
      globalBertReserve: await reserve.getAddress(),
      initialAdmins: [creator.address, admin2.address],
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
    const [communityId, treasury] = await factory.createCommunity.staticCall(
      config
    );
    await factory.createCommunity(config);
    const hubAddress = await origin.deployHub.staticCall(communityId, config);
    await origin.deployHub(communityId, config);
    const hub = await ethers.getContractAt("CommunityHub", hubAddress);
    await expect(origin.membershipOf(hubAddress)).to.be.revertedWithCustomError(
      origin,
      "CommunityOriginRequired"
    );
    await factory.activateCommunity(communityId, hubAddress);
    const membership = await ethers.getContractAt(
      "CommunityMembershipSnapshotModule",
      await origin.membershipOf(hubAddress)
    );

    const cohort = conflicts
      ? [...voters, organizer, fee, executor, loser]
      : voters;
    for (const voter of cohort) {
      await verifier.setVerified(voter.address, true);
      await token.mint(voter.address, 10n);
      await token.connect(voter).getFunction("approve")(treasury, 10n);
      await hub.connect(voter).getFunction("joinCommunity")();
    }
    const cutoff = BigInt(await ethers.provider.getBlockNumber());
    await networkHelpers.mine();

    const escrowDeployer = await ethers.deployContract(
      "SponsoredEscrowDeployer"
    );
    const juryDeployer = await ethers.deployContract("SponsoredJuryDeployer");
    const revenueRoot = revenue
      ? await deployRevenueRoot(
          ethers,
          token,
          payeeIndices.map((i) => signers[i].address)
        )
      : undefined;
    const baseRegistry =
      revenueRoot?.registry ??
      (await ethers.deployContract("SponsoredRequestRegistry", [
        await escrowDeployer.getAddress(),
        await juryDeployer.getAddress(),
      ]));
    const registry = await ethers.deployContract(
      "SponsoredCommunityRequestRegistry",
      [await baseRegistry.getAddress(), await origin.getAddress()]
    );
    const now = BigInt(await networkHelpers.time.latest());
    const terms = {
      token: await token.getAddress(),
      feeReceiver: revenueRoot
        ? await revenueRoot.router.getAddress()
        : fee.address,
      feeBps: 300n,
      briefHash: ethers.id("brief"),
      mode: 2,
      budget: 1000n,
      applicationDeadline: now + 2000n,
      selectionDeadline: now + 4000n,
      acceptanceWindow: 200n,
      reviewWindow: 100n,
      reviewGraceWindow: 50n,
      correctionWindow: 80n,
      nextMilestoneStartWindow: 200n,
    };
    const create = registry.connect(organizer).getFunction("createRequest");
    const expiry = now + 1500n;
    await create(hubAddress, cutoff, expiry, terms);
    const policy = await ethers.getContractAt(
      "SponsoredCommunityRequest",
      await registry.requests(1)
    );
    const request = await ethers.getContractAt(
      "SponsoredRequest",
      await policy.request()
    );
    const consent = await ethers.getContractAt(
      "SponsoredCommunityConsent",
      await policy.consent()
    );
    const approvals = [creator.address, admin2.address].sort((a, b) =>
      BigInt(a) < BigInt(b) ? -1 : 1
    );
    const reason = ethers.id("reason");
    const milestones = [200n, 300n, 300n].map((grossAmount, i) => ({
      requirementsHash: ethers.id(`stage-${i}`),
      grossAmount,
      deliveryWindow: 300n,
    }));
    await token.mint(organizer.address, 2000n);
    await token.connect(organizer).getFunction("approve")(
      await policy.getAddress(),
      ethers.MaxUint256
    );

    const fund = async () => {
      await consent.getFunction("approve")();
      await consent.connect(admin2).getFunction("approve")();
      await policy.connect(organizer).getFunction("fund")(approvals);
    };
    const apply = (who = executor, stages = milestones) =>
      request.connect(who).getFunction("submitApplication")(
        ethers.id("proposal"),
        ethers.id("agreement"),
        stages
      );
    const seal = async () => {
      await networkHelpers.time.increaseTo(terms.applicationDeadline);
      await policy.processApplications(64);
    };
    const voteSelection = async (id = 1n, accounts = voters.slice(0, 5)) => {
      for (const voter of accounts)
        await policy.connect(voter).getFunction("castSelectionVote")(
          id,
          reason
        );
    };
    const award = async () => {
      await fund();
      await apply();
      if (conflicts) await apply(loser);
      await seal();
      await voteSelection();
      await policy.executeSelection(1);
      const escrow = await ethers.getContractAt(
        "SponsoredMilestoneEscrow",
        await request.deliveryEscrow()
      );
      await escrow.connect(executor).getFunction("accept")(
        await escrow.configurationHash()
      );
      return escrow;
    };
    const voteReview = async (
      escrow: any,
      decision = 0,
      accounts = voters.slice(0, 5)
    ) => {
      const stage = await escrow.currentMilestone(),
        reviewId = await escrow.reviewId();
      for (const voter of accounts)
        await policy.connect(voter).getFunction("castMilestoneVote")(
          stage,
          reviewId,
          decision,
          reason
        );
    };
    const adminAction = async (action: number) => {
      const id = await hub.createAdminActionRequest.staticCall(
        action,
        ethers.ZeroAddress,
        0
      );
      await hub.createAdminActionRequest(action, ethers.ZeroAddress, 0);
      await hub.connect(admin2).getFunction("approveAdminActionRequest")(id);
      await hub.executeAdminActionRequest(id);
    };
    return {
      ethers,
      networkHelpers,
      creator,
      admin2,
      validator,
      organizer,
      fee,
      executor,
      loser,
      outsider,
      voters,
      token,
      verifier,
      factory,
      helpers,
      origin,
      Origin,
      linked,
      config,
      communityId,
      treasury,
      hub,
      hubAddress,
      membership,
      cutoff,
      baseRegistry,
      revenueRoot,
      registry,
      terms,
      expiry,
      policy,
      request,
      consent,
      approvals,
      reason,
      milestones,
      fund,
      apply,
      seal,
      voteSelection,
      award,
      voteReview,
      adminAction,
    };
  }

  it("excludes every eligible Treasury payee from selection and proof ballots, with the exact adjusted majority", async function () {
    const s = await fixture(false, true, [8, 9]);
    expect(await s.policy.originalPopulation()).to.equal(8n);
    expect(await s.policy.excludedPopulation()).to.equal(2n);
    expect(await s.policy.reviewConflictHash()).to.equal(
      s.ethers.keccak256(
        s.ethers.AbiCoder.defaultAbiCoder().encode(
          ["address[]"],
          [s.voters.slice(0, 2).map((v) => v.address)]
        )
      )
    );
    expect(await s.consent.requestCommitment()).to.equal(
      await s.policy.policyHash()
    );
    await s.fund();
    await s.apply();
    await s.seal();
    expect(await s.policy.eligiblePopulation()).to.equal(6n);
    expect(await s.policy.threshold()).to.equal(4n);
    for (const payee of s.voters.slice(0, 2)) {
      expect(await s.policy.isEligibleVoter(payee.address)).to.equal(false);
      await expect(
        s.policy.connect(payee).getFunction("castSelectionVote")(1, s.reason)
      ).to.be.revertedWithCustomError(s.policy, "CommunityVoterRequired");
    }
    const reviewers = s.voters.slice(2, 6);
    await s.voteSelection(1n, reviewers);
    await s.policy.executeSelection(1);
    const escrow = await s.ethers.getContractAt(
      "SponsoredMilestoneEscrow",
      await s.request.deliveryEscrow()
    );
    await escrow.connect(s.executor).getFunction("accept")(
      await escrow.configurationHash()
    );
    await escrow.connect(s.executor).getFunction("submitProof")(
      s.ethers.id("proof")
    );
    for (const payee of s.voters.slice(0, 2)) {
      await expect(
        s.policy.connect(payee).getFunction("castMilestoneVote")(
          0,
          1,
          0,
          s.reason
        )
      ).to.be.revertedWithCustomError(s.policy, "CommunityVoterRequired");
    }
    await s.voteReview(escrow, 0, reviewers.slice(0, 3));
    await expect(
      s.policy.executeMilestoneDecision(0, 1)
    ).to.be.revertedWithCustomError(s.policy, "QuorumNotReached");
    await s.voteReview(escrow, 0, reviewers.slice(3));
    await s.policy.executeMilestoneDecision(0, 1);
    expect(await escrow.credits(s.executor.address)).to.equal(194n);
    expect(await escrow.earnedFee()).to.equal(6n);
  });

  it("deduplicates Treasury payees overlapping the sponsor and withdrawn applicants without excluding non-member population twice", async function () {
    const s = await fixture(true, true, [3, 5, 6, 8]);
    expect(await s.policy.originalPopulation()).to.equal(12n);
    expect(await s.policy.excludedPopulation()).to.equal(4n);
    await s.fund();
    await s.apply();
    await s.apply(s.loser);
    await s.apply(s.organizer);
    await s.apply(s.outsider);
    await s.request.connect(s.loser).getFunction("withdrawApplication")(2);
    await s.seal();
    expect(await s.policy.excludedPopulation()).to.equal(4n);
    expect(await s.policy.eligiblePopulation()).to.equal(8n);
    expect(await s.policy.threshold()).to.equal(5n);
    for (const who of [
      s.organizer,
      s.executor,
      s.loser,
      s.voters[0],
      s.outsider,
    ])
      expect(await s.policy.isEligibleVoter(who.address)).to.equal(false);
  });

  it("rejects construction when payee exclusions leave fewer than three eligible Members", async function () {
    const { ethers } = await hre.network.getOrCreate();
    const Policy = await ethers.getContractFactory("SponsoredCommunityRequest");
    await expect(
      fixture(false, true, [8, 9, 10, 11, 12, 13])
    ).to.be.revertedWithCustomError(Policy, "InvalidCommunityPolicy");
  });

  it("never lowers the minimum quorum when later applications exhaust the payee-adjusted electorate", async function () {
    const s = await fixture(false, true, [8, 9, 10, 11, 12]);
    await s.fund();
    await s.apply(s.voters[5]);
    await s.seal();
    expect(await s.policy.eligiblePopulation()).to.equal(2n);
    expect(await s.policy.threshold()).to.equal(3n);
    await s.voteSelection(1n, s.voters.slice(6));
    await expect(s.policy.executeSelection(1)).to.be.revertedWithCustomError(
      s.policy,
      "QuorumNotReached"
    );
    await s.networkHelpers.time.increaseTo(s.terms.selectionDeadline);
    await s.request.expire();
    await s.policy.withdrawOrganizerRefund();
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(2000n);
    expect(await s.revenueRoot!.router.totalCollected()).to.equal(0n);
  });

  it("routes Community-approved milestone fees through the same fixed revenue root and Treasury", async function () {
    const s = await fixture(false, true);
    const { router, treasury: revenueTreasury, pool } = s.revenueRoot!;
    const escrow = await s.award();
    for (let i = 0; i < 3; i++) {
      await escrow.connect(s.executor).getFunction("submitProof")(
        s.ethers.id(`proof-${i}`)
      );
      await s.voteReview(escrow);
      await s.policy.executeMilestoneDecision(
        await escrow.currentMilestone(),
        await escrow.reviewId()
      );
      await router.collect(1);
      await escrow.withdraw(s.executor.address);
      if (i < 2)
        await escrow.connect(s.executor).getFunction("startNextMilestone")();
    }
    await s.policy.withdrawOrganizerRefund();
    await router.forward(24);
    await revenueTreasury.release(s.creator.address);
    expect(await s.token.balanceOf(s.executor.address)).to.equal(776n);
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(1200n);
    expect(await s.token.balanceOf(s.creator.address)).to.equal(24n);
    expect(await s.token.balanceOf(await pool.getAddress())).to.equal(0n);
    expect(await router.totalCollected()).to.equal(24n);
    expect(await router.pendingRevenue()).to.equal(0n);
  });

  it("records actual origin, rejects unrecorded getter lookalikes and preserves the reserved creator/config", async function () {
    const s = await fixture();
    expect(await s.origin.communityIdOf(s.hubAddress)).to.equal(s.communityId);
    expect(await s.origin.membershipOf(s.hubAddress)).to.equal(
      await s.membership.getAddress()
    );
    const fake = await s.ethers.deployContract("MockV3CommunityHub");
    await expect(
      s.origin.membershipOf(await fake.getAddress())
    ).to.be.revertedWithCustomError(s.origin, "CommunityOriginRequired");
    await expect(
      s.origin.deployHub(s.communityId, s.config)
    ).to.be.revertedWithCustomError(s.origin, "InvalidCommunityOrigin");
    const [id] = await s.factory.createCommunity.staticCall(s.config);
    await s.factory.createCommunity(s.config);
    await expect(
      s.origin.connect(s.outsider).getFunction("deployHub")(id, s.config)
    ).to.be.revertedWithCustomError(s.origin, "InvalidCommunityOrigin");
    await expect(
      s.origin.deployHub(id, { ...s.config, name: "changed" })
    ).to.be.revertedWithCustomError(s.origin, "InvalidCommunityOrigin");
    const originAbi = s.origin.interface.fragments
      .filter((f) => f.type === "function")
      .map((f) => f.format("sighash"));
    expect(
      originAbi.some((f) => /import|register|setOwner|upgrade/i.test(f))
    ).to.equal(false);
  });

  it("rejects a genuine directly constructed Hub not born through the pinned origin", async function () {
    const s = await fixture();
    const [id, treasury] = await s.factory.createCommunity.staticCall(s.config);
    await s.factory.createCommunity(s.config);
    const Hub = await s.ethers.getContractFactory("CommunityHub", s.linked);
    const direct = await Hub.deploy(s.config, treasury, s.creator.address);
    await s.factory.activateCommunity(id, await direct.getAddress());
    await expect(
      s.registry.createRequest(
        await direct.getAddress(),
        s.cutoff,
        s.expiry,
        s.terms
      )
    ).to.be.revertedWithCustomError(s.origin, "CommunityOriginRequired");
  });

  it("rejects infrastructure using legacy Membership rather than silently inventing history", async function () {
    const s = await fixture();
    const legacy = await s.ethers.deployContract(
      "CommunityMembershipModuleDeployer"
    );
    const legacyFactory = await deployTransparentUpgradeable(
      s.ethers,
      s.creator,
      "CommunityFactory",
      [
        await s.helpers[0].getAddress(),
        await s.verifier.getAddress(),
        await legacy.getAddress(),
        ...(await Promise.all(s.helpers.slice(2).map((h) => h.getAddress()))),
      ],
      s.creator.address
    );
    await expect(
      s.Origin.deploy(await legacyFactory.getAddress())
    ).to.be.revertedWithCustomError(
      s.origin,
      "CommunitySnapshotDeployerMismatch"
    );
  });

  it("requires exact Admin quorum before funding, binds canonical terms, and gives no EOA selection override", async function () {
    const s = await fixture();
    expect(await s.policy.organizer()).to.equal(s.organizer.address);
    expect(await s.request.organizer()).to.equal(await s.policy.getAddress());
    expect((await s.request.getTerms()).mode).to.equal(0n);
    expect(await s.consent.requestCommitment()).to.equal(
      await s.policy.policyHash()
    );
    expect(await s.consent.consumer()).to.equal(await s.policy.getAddress());
    await s.consent.approve();
    await expect(
      s.policy.connect(s.organizer).getFunction("fund")(s.approvals)
    ).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentQuorumUnavailable"
    );
    expect(await s.consent.consumed()).to.equal(false);
    await s.consent.connect(s.admin2).getFunction("approve")();
    await s.policy.connect(s.organizer).getFunction("fund")(s.approvals);
    expect(await s.token.balanceOf(await s.request.getAddress())).to.equal(
      1000n
    );
    expect(await s.token.balanceOf(await s.policy.getAddress())).to.equal(0n);
    expect(
      await s.token.allowance(
        await s.policy.getAddress(),
        await s.request.getAddress()
      )
    ).to.equal(0n);
    for (const who of [s.organizer, s.creator, s.outsider]) {
      await expect(
        s.request.connect(who).getFunction("selectApplication")(0, s.reason)
      ).to.be.revertedWithCustomError(s.request, "Unauthorized");
    }
  });

  it("rejects unsupported modes, missing history, future cutoffs and consent beyond intake", async function () {
    const s = await fixture();
    for (const [cutoff, expiry, terms] of [
      [s.cutoff, s.expiry, { ...s.terms, mode: 0 }],
      [0n, s.expiry, s.terms],
      [2n ** 256n - 1n, s.expiry, s.terms],
      [s.cutoff, s.terms.applicationDeadline + 1n, s.terms],
    ] as const) {
      await expect(
        s.registry.createRequest(s.hubAddress, cutoff, expiry, terms)
      ).to.be.revertedWithCustomError(s.policy, "InvalidCommunityPolicy");
    }
    expect(await s.registry.requestCount()).to.equal(1n);
  });

  it("rolls back consent and funded state on taxed/surcharged input, rather than consuming approval", async function () {
    const s = await fixture();
    await s.consent.approve();
    await s.consent.connect(s.admin2).getFunction("approve")();
    for (const mode of [1, 2]) {
      await s.token.configure(mode, s.ethers.ZeroAddress);
      await expect(
        s.policy.connect(s.organizer).getFunction("fund")(s.approvals)
      ).to.be.revertedWithCustomError(s.policy, "UnsupportedTransfer");
      expect(await s.consent.consumed()).to.equal(false);
      expect(await s.policy.funded()).to.equal(false);
      expect(await s.request.status()).to.equal(0n);
    }
  });

  it("blocks a token callback during funding with the real reentrancy guard", async function () {
    const s = await fixture();
    await s.token.configureCallback(
      await s.policy.getAddress(),
      s.policy.interface.encodeFunctionData("fund", [s.approvals]),
      true
    );
    await s.fund();
    expect(await s.token.callbackAttempted()).to.equal(true);
    expect(await s.token.lastCallbackSucceeded()).to.equal(false);
    expect(await s.token.callbackResult()).to.equal(
      s.ethers.id("ReentrancyGuardReentrantCall()").slice(0, 10)
    );
  });

  it("excludes every applicant, including withdrawn and non-members, with a complete deduplicated denominator", async function () {
    const s = await fixture(true);
    await s.fund();
    await s.apply();
    await s.apply(s.loser);
    await s.apply(s.outsider);
    await s.apply(s.organizer);
    await s.request.connect(s.loser).getFunction("withdrawApplication")(2);
    await expect(s.policy.processApplications(1)).to.be.revertedWithCustomError(
      s.policy,
      "DeadlineNotReached"
    );
    await s.networkHelpers.time.increaseTo(s.terms.applicationDeadline);
    await s.policy.processApplications(1);
    await expect(
      s.policy.connect(s.voters[0]).getFunction("castSelectionVote")(
        1,
        s.reason
      )
    ).to.be.revertedWithCustomError(s.policy, "CommunityElectorateNotSealed");
    await s.policy.processApplications(1);
    await s.policy.processApplications(1);
    await s.policy.processApplications(1);
    expect(await s.policy.originalPopulation()).to.equal(12n);
    expect(await s.policy.excludedPopulation()).to.equal(4n);
    expect(await s.policy.eligiblePopulation()).to.equal(8n);
    expect(await s.policy.threshold()).to.equal(5n);
    expect(await s.policy.processedApplications()).to.equal(4n);
    for (const who of [s.organizer, s.fee, s.executor, s.loser, s.outsider]) {
      expect(await s.policy.isEligibleVoter(who.address)).to.equal(false);
      await expect(
        s.policy.connect(who).getFunction("castSelectionVote")(1, s.reason)
      ).to.be.revertedWithCustomError(s.policy, "CommunityVoterRequired");
    }
    await expect(s.policy.processApplications(1)).to.be.revertedWithCustomError(
      s.policy,
      "CommunityElectorateAlreadySealed"
    );
    await expect(
      s.policy.connect(s.voters[0]).getFunction("castSelectionVote")(
        2,
        s.reason
      )
    ).to.be.revertedWithCustomError(s.policy, "InvalidApplication");
    await expect(
      s.policy.connect(s.voters[0]).getFunction("castSelectionVote")(
        4,
        s.reason
      )
    ).to.be.revertedWithCustomError(s.policy, "InvalidApplication");
  });

  it("keeps a past voter after exit/refund and rejects a new Member joining after the cutoff", async function () {
    const s = await fixture();
    await s.fund();
    await s.apply();
    const past = s.voters[0];
    await s.hub.connect(past).getFunction("requestMembershipExit")();
    await s.networkHelpers.time.increase(2);
    await s.hub.connect(past).getFunction("finalizeMembershipExit")();
    await s.verifier.setVerified(s.outsider.address, true);
    await s.token.mint(s.outsider.address, 10n);
    await s.token.connect(s.outsider).getFunction("approve")(s.treasury, 10n);
    await s.hub.connect(s.outsider).getFunction("joinCommunity")();
    await s.seal();
    expect(await s.policy.eligiblePopulation()).to.equal(8n);
    await s.policy.connect(past).getFunction("castSelectionVote")(1, s.reason);
    await expect(
      s.policy.connect(s.outsider).getFunction("castSelectionVote")(1, s.reason)
    ).to.be.revertedWithCustomError(s.policy, "CommunityVoterRequired");
  });

  it("uses the entire cohort majority, rejects duplicate ballots, and lets an outsider execute quorum", async function () {
    const s = await fixture();
    await s.fund();
    await s.apply();
    await s.seal();
    await s.voteSelection(1n, s.voters.slice(0, 3));
    await expect(s.policy.executeSelection(1)).to.be.revertedWithCustomError(
      s.policy,
      "QuorumNotReached"
    );
    await expect(
      s.policy.connect(s.voters[0]).getFunction("castSelectionVote")(
        0,
        s.reason
      )
    ).to.be.revertedWithCustomError(s.policy, "AlreadyVoted");
    await s.voteSelection(1n, s.voters.slice(3, 5));
    await s.policy.connect(s.outsider).getFunction("executeSelection")(1);
    const escrow = await s.ethers.getContractAt(
      "SponsoredMilestoneEscrow",
      await s.request.deliveryEscrow()
    );
    expect(await escrow.decisionAuthority()).to.equal(
      await s.policy.getAddress()
    );
    expect(await escrow.executor()).to.equal(s.executor.address);
    expect(await s.request.selectedApplication()).to.equal(1n);
    await expect(s.policy.executeSelection(1)).to.be.revertedWithCustomError(
      s.policy,
      "InvalidState"
    );
  });

  it("requires the minimum three even if the remaining full population is only three", async function () {
    const s = await fixture();
    await s.fund();
    for (const voter of s.voters.slice(3)) await s.apply(voter);
    await s.seal();
    expect(await s.policy.eligiblePopulation()).to.equal(3n);
    expect(await s.policy.threshold()).to.equal(3n);
    await s.voteSelection(0n, s.voters.slice(0, 2));
    await expect(s.policy.executeSelection(0)).to.be.revertedWithCustomError(
      s.policy,
      "QuorumNotReached"
    );
    await s.voteSelection(0n, [s.voters[2]]);
    await s.policy.executeSelection(0);
    expect(await s.request.status()).to.equal(3n);
    await s.policy.withdrawOrganizerRefund();
    expect(await s.policy.refundedToOrganizer()).to.equal(1000n);
  });

  it("never lowers the threshold below three or auto-pays after applicants exhaust the cohort", async function () {
    const s = await fixture();
    await s.fund();
    for (const voter of s.voters.slice(1)) await s.apply(voter);
    await s.seal();
    expect(await s.policy.eligiblePopulation()).to.equal(1n);
    expect(await s.policy.threshold()).to.equal(3n);
    await s.voteSelection(1n, [s.voters[0]]);
    await expect(s.policy.executeSelection(1)).to.be.revertedWithCustomError(
      s.policy,
      "QuorumNotReached"
    );
    await s.networkHelpers.time.increaseTo(s.terms.selectionDeadline);
    await s.request.expire();
    await s.policy.withdrawOrganizerRefund();
    expect(await s.policy.refundedToOrganizer()).to.equal(1000n);
    expect(await s.request.deliveryEscrow()).to.equal(s.ethers.ZeroAddress);
  });

  it("rejects zero/oversized conflict batches and permits a complete zero-application seal", async function () {
    const s = await fixture();
    await s.fund();
    await s.networkHelpers.time.increaseTo(s.terms.applicationDeadline);
    for (const n of [0, 65])
      await expect(
        s.policy.processApplications(n)
      ).to.be.revertedWithCustomError(s.policy, "InvalidCommunityBatch");
    await s.policy.processApplications(64);
    expect(await s.policy.electorateSealed()).to.equal(true);
    await s.voteSelection(0n);
    await s.policy.executeSelection(0);
  });

  it("processes more than one full batch without accepting a shortened electorate", async function () {
    const s = await fixture();
    await s.fund();
    for (let i = 0; i < 66; i++) {
      const address = s.ethers.getAddress(s.ethers.toBeHex(0x200000 + i, 20));
      await s.networkHelpers.impersonateAccount(address);
      await s.networkHelpers.setBalance(address, 10n ** 18n);
      const applicant = await s.ethers.getSigner(address);
      await s.apply(applicant);
      await s.networkHelpers.stopImpersonatingAccount(address);
    }
    await s.networkHelpers.time.increaseTo(s.terms.applicationDeadline);
    await s.policy.processApplications(64);
    expect(await s.policy.processedApplications()).to.equal(64n);
    expect(await s.policy.electorateSealed()).to.equal(false);
    await expect(
      s.policy.connect(s.voters[0]).getFunction("castSelectionVote")(
        1,
        s.reason
      )
    ).to.be.revertedWithCustomError(s.policy, "CommunityElectorateNotSealed");
    await s.policy.processApplications(64);
    expect(await s.policy.processedApplications()).to.equal(66n);
    expect(await s.policy.eligiblePopulation()).to.equal(8n);
    expect(await s.policy.threshold()).to.equal(5n);
  });

  it("does not turn a split vote or unexecuted majority into a winner after deadline", async function () {
    const s = await fixture();
    await s.fund();
    await s.apply();
    await s.seal();
    await s.voteSelection();
    await s.networkHelpers.time.increaseTo(s.terms.selectionDeadline);
    await expect(s.policy.executeSelection(1)).to.be.revertedWithCustomError(
      s.policy,
      "DeadlinePassed"
    );
    await s.request.expire();
    await s.request.withdrawRefund();
    await s.policy.withdrawOrganizerRefund();
    expect(await s.policy.refundedToOrganizer()).to.equal(1000n);
    await expect(
      s.policy.withdrawOrganizerRefund()
    ).to.be.revertedWithCustomError(s.policy, "NothingToWithdraw");
  });

  it("completes all three milestones with frozen Member review, exact net/fee credits and no Treasury spending", async function () {
    const s = await fixture();
    const escrow = await s.award();
    for (let stage = 0; stage < 3; stage++) {
      await escrow.connect(s.executor).getFunction("submitProof")(
        s.ethers.id(`proof-${stage}`)
      );
      await s.voteReview(escrow);
      await s.policy.executeMilestoneDecision(stage, await escrow.reviewId());
      await escrow.withdraw(s.executor.address);
      if (stage < 2)
        await escrow.connect(s.executor).getFunction("startNextMilestone")();
    }
    expect(await escrow.status()).to.equal(5n);
    expect(await s.token.balanceOf(s.executor.address)).to.equal(776n);
    expect(await escrow.credits(s.fee.address)).to.equal(24n);
    await escrow.withdraw(s.fee.address);
    await s.policy.withdrawOrganizerRefund();
    expect(await s.policy.refundedToOrganizer()).to.equal(200n);
    expect(await s.token.balanceOf(s.treasury)).to.equal(80n);
    expect(await s.token.balanceOf(await s.policy.getAddress())).to.equal(0n);
  });

  it("isolates correction ballots, denies self-review, and preserves earned credits on later timeout", async function () {
    const s = await fixture(true);
    const escrow = await s.award();
    await escrow.connect(s.executor).getFunction("submitProof")(s.reason);
    const first = await escrow.reviewId();
    for (const who of [s.organizer, s.executor, s.fee, s.loser]) {
      await expect(
        s.policy.connect(who).getFunction("castMilestoneVote")(
          0,
          first,
          0,
          s.reason
        )
      ).to.be.revertedWithCustomError(s.policy, "CommunityVoterRequired");
    }
    await s.voteReview(escrow, 1);
    await s.policy.executeMilestoneDecision(0, first);
    await escrow.connect(s.executor).getFunction("submitProof")(
      s.ethers.id("correction")
    );
    const corrected = await escrow.reviewId();
    await expect(
      s.policy.executeMilestoneDecision(0, first)
    ).to.be.revertedWithCustomError(s.policy, "InvalidReview");
    await expect(
      s.policy.executeMilestoneDecision(0, corrected)
    ).to.be.revertedWithCustomError(s.policy, "QuorumNotReached");
    await s.voteReview(escrow);
    await s.policy.executeMilestoneDecision(0, corrected);
    await escrow.withdraw(s.executor.address);
    await escrow.connect(s.executor).getFunction("startNextMilestone")();
    await escrow.connect(s.executor).getFunction("submitProof")(
      s.ethers.id("second stage")
    );
    await s.networkHelpers.time.increaseTo(await escrow.reviewDeadline());
    await escrow.expire();
    await s.request.collectDeliveryRefund();
    await s.request.withdrawRefund();
    await s.policy.withdrawOrganizerRefund();
    expect(await s.policy.refundedToOrganizer()).to.equal(800n);
    expect(await escrow.credits(s.fee.address)).to.equal(6n);
    expect(await escrow.approvedGross()).to.equal(200n);
  });

  it("keeps donations outside refund entitlement and blocks taxed/blocked refunds atomically", async function () {
    const s = await fixture();
    const escrow = await s.award();
    await expect(
      escrow.connect(s.executor).getFunction("decline")()
    ).to.be.revertedWithCustomError(escrow, "InvalidState");
    // Already accepted: expire proof delivery instead of treating decline as cancellation.
    await s.networkHelpers.time.increaseTo(await escrow.deliveryDeadline());
    await escrow.expire();
    await s.token.mint(await s.policy.getAddress(), 17n);
    await s.token.configure(0, s.organizer.address);
    await expect(s.policy.withdrawOrganizerRefund()).to.be.revertedWith(
      "blocked payee"
    );
    expect(await s.policy.refundedToOrganizer()).to.equal(0n);
    await s.token.configure(1, s.ethers.ZeroAddress);
    await expect(
      s.policy.withdrawOrganizerRefund()
    ).to.be.revertedWithCustomError(s.policy, "UnsupportedTransfer");
    expect(await s.policy.refundedToOrganizer()).to.equal(0n);
    await s.token.configure(0, s.ethers.ZeroAddress);
    await s.policy.connect(s.outsider).getFunction("withdrawOrganizerRefund")();
    expect(await s.policy.refundedToOrganizer()).to.equal(1000n);
    expect(await s.token.balanceOf(await s.policy.getAddress())).to.equal(17n);
    await expect(
      s.policy.withdrawOrganizerRefund()
    ).to.be.revertedWithCustomError(s.policy, "NothingToWithdraw");
  });

  it("blocks reentry during a refund without changing the fixed payee", async function () {
    const s = await fixture();
    await s.fund();
    await s.seal();
    await s.voteSelection(0n);
    await s.policy.executeSelection(0);
    await s.token.configureCallback(
      await s.policy.getAddress(),
      s.policy.interface.encodeFunctionData("withdrawOrganizerRefund"),
      false
    );
    await s.policy.withdrawOrganizerRefund();
    expect(await s.token.callbackAttempted()).to.equal(true);
    expect(await s.token.callbackResult()).to.equal(
      s.ethers.id("ReentrancyGuardReentrantCall()").slice(0, 10)
    );
    expect(await s.policy.refundedToOrganizer()).to.equal(1000n);
  });

  it("blocks Community decisions while paused but never blocks bounded expiry/refunds", async function () {
    const s = await fixture();
    await s.fund();
    await s.apply();
    await s.seal();
    await s.voteSelection();
    await s.adminAction(0);
    await expect(s.policy.executeSelection(1)).to.be.revertedWithCustomError(
      s.policy,
      "InvalidCommunityPolicy"
    );
    await s.networkHelpers.time.increaseTo(s.terms.selectionDeadline);
    await s.request.expire();
    await s.policy.withdrawOrganizerRefund();
    expect(await s.policy.refundedToOrganizer()).to.equal(1000n);
  });

  it("also blocks paused milestone votes/execution, without trapping earned credits or extending the clock", async function () {
    const s = await fixture();
    const escrow = await s.award();
    await escrow.connect(s.executor).getFunction("submitProof")(s.reason);
    const review = await escrow.reviewId();
    await s.voteReview(escrow);
    await s.adminAction(0);
    await expect(
      s.policy.executeMilestoneDecision(0, review)
    ).to.be.revertedWithCustomError(s.policy, "InvalidCommunityPolicy");
    await expect(
      s.policy.connect(s.voters[6]).getFunction("castMilestoneVote")(
        0,
        review,
        0,
        s.reason
      )
    ).to.be.revertedWithCustomError(s.policy, "InvalidCommunityPolicy");
    await s.networkHelpers.time.increaseTo(await escrow.reviewDeadline());
    await escrow.expire();
    await s.policy.withdrawOrganizerRefund();
    expect(await s.policy.refundedToOrganizer()).to.equal(1000n);
    expect(await escrow.approvedGross()).to.equal(0n);
  });

  it("cannot spend a new request using approvals from another request or fund after consent expiry", async function () {
    const s = await fixture();
    await s.consent.approve();
    await s.consent.connect(s.admin2).getFunction("approve")();
    await s.registry.connect(s.organizer).getFunction("createRequest")(
      s.hubAddress,
      s.cutoff,
      s.expiry,
      s.terms
    );
    const other = await s.ethers.getContractAt(
      "SponsoredCommunityRequest",
      await s.registry.requests(2)
    );
    const otherConsent = await s.ethers.getContractAt(
      "SponsoredCommunityConsent",
      await other.consent()
    );
    expect(await other.policyHash()).not.to.equal(await s.policy.policyHash());
    await expect(
      other.connect(s.organizer).getFunction("fund")(s.approvals)
    ).to.be.revertedWithCustomError(
      otherConsent,
      "CommunityConsentQuorumUnavailable"
    );
    await s.networkHelpers.time.increaseTo(s.expiry);
    await expect(
      s.policy.connect(s.organizer).getFunction("fund")(s.approvals)
    ).to.be.revertedWithCustomError(s.consent, "CommunityConsentExpired");
    expect(await s.policy.organizerRefundEntitlement()).to.equal(0n);
    expect(await s.token.balanceOf(await s.request.getAddress())).to.equal(0n);
  });

  for (const accepted of [0, 1, 2, 3]) {
    it(`conserves the full Community-sponsored budget through relays and donations after ${accepted} accepted stages`, async function () {
      const s = await fixture(false, true);
      const route = s.revenueRoot!;
      const escrow = await s.award();
      const policyAddress = await s.policy.getAddress();
      const requestAddress = await s.request.getAddress();
      const escrowAddress = await escrow.getAddress();
      const routerAddress = await route.router.getAddress();
      const treasuryAddress = await route.treasury.getAddress();
      for (const [address, amount] of [
        [policyAddress, 19n],
        [requestAddress, 7n],
        [escrowAddress, 11n],
        [routerAddress, 13n],
        [treasuryAddress, 17n],
      ] as const) {
        await s.token.mint(address, amount);
      }
      await s.policy
        .connect(s.outsider)
        .getFunction("withdrawOrganizerRefund")();

      let approved = 0n;
      for (let stage = 0; stage < accepted; stage++) {
        await escrow.connect(s.executor).getFunction("submitProof")(s.reason);
        await s.voteReview(escrow);
        await s.policy
          .connect(s.outsider)
          .getFunction("executeMilestoneDecision")(
          await escrow.currentMilestone(),
          await escrow.reviewId()
        );
        approved += s.milestones[stage].grossAmount;
        await escrow.connect(s.outsider).getFunction("withdraw")(
          s.executor.address
        );
        await escrow.connect(s.outsider).getFunction("withdraw")(routerAddress);
        // Underlying directory IDs, not Community directory IDs, are router input.
        await route.router.connect(s.outsider).getFunction("collect")(1);
        if (stage + 1 < accepted)
          await escrow.connect(s.executor).getFunction("startNextMilestone")();
      }

      if (accepted < s.milestones.length) {
        const deadline =
          accepted === 0
            ? await escrow.deliveryDeadline()
            : await escrow.nextMilestoneStartDeadline();
        await s.networkHelpers.time.increaseTo(deadline);
        await escrow.connect(s.outsider).getFunction("expire")();
        // Relay every intermediate fixed-payee transfer before the wrapper claim.
        await escrow.connect(s.outsider).getFunction("withdraw")(
          requestAddress
        );
        await s.request
          .connect(s.outsider)
          .getFunction("collectDeliveryRefund")();
        await s.request.connect(s.outsider).getFunction("withdrawRefund")();
        await s.policy
          .connect(s.outsider)
          .getFunction("withdrawOrganizerRefund")();
      }

      const fee = (approved * 300n) / 10_000n;
      const refund = 1000n - approved;
      const net = approved - fee;
      if (fee !== 0n)
        await route.router.connect(s.outsider).getFunction("forward")(fee);
      await route.treasury.connect(s.outsider).getFunction("release")(
        s.creator.address
      );
      expect(refund + net + fee).to.equal(1000n);
      expect(await s.policy.organizerRefundEntitlement()).to.equal(refund);
      expect(await s.policy.refundedToOrganizer()).to.equal(refund);
      expect(await s.token.balanceOf(s.organizer.address)).to.equal(
        1000n + refund
      );
      expect(await s.token.balanceOf(s.executor.address)).to.equal(net);
      expect(await s.token.balanceOf(s.creator.address)).to.equal(fee + 17n);
      for (const [address, surplus] of [
        [policyAddress, 19n],
        [requestAddress, 7n],
        [escrowAddress, 11n],
        [routerAddress, 13n],
      ] as const) {
        expect(await s.token.balanceOf(address)).to.equal(surplus);
      }
      expect(await route.router.totalCollected()).to.equal(fee);
      expect(await route.router.totalForwarded()).to.equal(fee);
      expect(await escrow.totalCredits()).to.equal(0n);
      expect(await s.token.allowance(policyAddress, requestAddress)).to.equal(
        0n
      );
      expect(await s.token.allowance(requestAddress, escrowAddress)).to.equal(
        0n
      );
      await expect(
        s.policy.withdrawOrganizerRefund()
      ).to.be.revertedWithCustomError(s.policy, "NothingToWithdraw");
      await expect(route.router.collect(1)).to.be.revertedWithCustomError(
        route.router,
        "NothingToCollect"
      );
    });
  }

  it("reconstructs exactly the compiler-linked Hub from bounded STOP-prefixed containers", async function () {
    const s = await fixture();
    const Hub = await s.ethers.getContractFactory("CommunityHub", s.linked);
    const code = Hub.bytecode.slice(2);
    const chunk = 24_575;
    const length = code.length / 2;
    expect(await s.origin.creationCodeLength()).to.equal(BigInt(length));
    const origin = await s.origin.getAddress();
    const first = s.ethers.getCreateAddress({ from: origin, nonce: 1 });
    const firstCode = await s.ethers.provider.getCode(first);
    expect(firstCode).to.equal(`0x00${code.slice(0, chunk * 2)}`);
    expect((firstCode.length - 2) / 2).to.be.at.most(24_576);
    if (length > chunk) {
      const tail = s.ethers.getCreateAddress({ from: origin, nonce: 2 });
      const tailCode = await s.ethers.provider.getCode(tail);
      expect(tailCode).to.equal(`0x00${code.slice(chunk * 2)}`);
      expect((tailCode.length - 2) / 2).to.be.at.most(24_576);
    }
    expect(s.hubAddress).to.equal(
      s.ethers.getCreateAddress({ from: origin, nonce: length > chunk ? 3 : 2 })
    );
    expect(await s.origin.membershipOf(s.hubAddress)).to.equal(
      await s.membership.getAddress()
    );
  });

  it("keeps events in interfaces and deployed/runtime/initcode sizes below actual EVM limits", async function () {
    const s = await fixture();
    for (const name of [
      "SponsoredCommunityRequest",
      "SponsoredCommunityRequestRegistry",
      "CommunitySnapshotHubDeployer",
    ]) {
      const artifact = await deploymentArtifact(name);
      const iface = new s.ethers.Interface(
        (await hre.artifacts.readArtifact(`I${name}`)).abi
      );
      const events = (a: any) =>
        a.fragments
          .filter((f: any) => f.type === "event")
          .map((f: any) => f.format("full"))
          .sort();
      expect(events(new s.ethers.Interface(artifact.abi))).to.deep.equal(
        events(iface)
      );
      expect((artifact.deployedBytecode.length - 2) / 2).to.be.lessThan(24576);
      expect((artifact.bytecode.length - 2) / 2 + 2048).to.be.lessThan(49152);
    }
  });
});
