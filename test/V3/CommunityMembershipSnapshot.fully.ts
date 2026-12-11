import { expect, hre } from "../setup.js";
import { createRequire } from "node:module";
import "@nomicfoundation/hardhat-network-helpers";
import type { CommunityMembershipSnapshotModule } from "../../types/ethers-contracts/BERT/V3/modules/CommunityMembershipSnapshotModule.js";

const require = createRequire(import.meta.url);
const proxyArtifact = require("@openzeppelin/contracts/build/contracts/TransparentUpgradeableProxy.json");

describe("New V3 membership full historical eligibility (V4 snapshot foundation)", function () {
  async function fixture() {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const [deployer, admin, validator, alice, bob, carol, outsider] =
      await ethers.getSigners();
    const token = await ethers.deployContract("MockV4TransferToken");
    const verifier = await ethers.deployContract("MockHumanVerifier");
    const factory = await ethers.deployContract("MockV3CommunityFactory", [
      await verifier.getAddress(),
    ]);
    const hub = await ethers.deployContract("MockSnapshotLifecycleHub");
    const treasury = await ethers.deployContract("CommunityTreasury", [
      await token.getAddress(),
      deployer.address,
      await factory.getAddress(),
    ]);
    const proposal = await ethers.deployContract("MockV3TreasuryModule");
    const voting = await ethers.deployContract("MockV3TreasuryModule");
    const args = [
      await hub.getAddress(),
      await treasury.getAddress(),
      await verifier.getAddress(),
      25n,
      10n,
      1n,
      [admin.address],
      [validator.address],
    ];
    const membership = (await ethers.deployContract(
      "CommunityMembershipSnapshotModule",
      args
    )) as unknown as CommunityMembershipSnapshotModule;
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
        await proposal.getAddress(),
        await voting.getAddress(),
      ])
    );

    for (const member of [alice, bob, carol]) {
      await token.mint(member.address, 100n);
      await token.connect(member).getFunction("approve")(
        await treasury.getAddress(),
        ethers.MaxUint256
      );
      await verifier.setVerified(member.address, true);
    }

    const call = (name: string, values: readonly unknown[]) =>
      hub.callTarget(
        membership.getAddress(),
        new ethers.Interface(membership.interface.fragments).encodeFunctionData(
          name,
          values
        )
      );
    const blockOf = async (tx: any) =>
      BigInt((await (await tx).wait()).blockNumber);
    const seal = () => networkHelpers.mine();
    return {
      ethers,
      networkHelpers,
      deployer,
      admin,
      validator,
      alice,
      bob,
      carol,
      outsider,
      token,
      verifier,
      factory,
      hub,
      treasury,
      membership,
      args,
      call,
      blockOf,
      seal,
    };
  }

  it("starts with all eligible members counted from deployment, without a supplied list or opt-in", async function () {
    const s = await fixture();
    expect(await s.membership.eligibleMemberCount()).to.equal(0n);
    const start = await s.membership.snapshotStartBlock();
    expect(await s.membership.getPastEligibleMemberCount(start - 1n)).to.equal(
      0n
    );
    expect(
      await s.membership.getPastEligibleMember(s.alice.address, start - 1n)
    ).to.equal(false);
    expect(await s.membership.snapshotSchema()).to.equal(
      s.ethers.id("BERT_ELIGIBILITY_ACTIVE_MEMBER_WITHOUT_PENDING_EXIT_V1")
    );

    const joined = await s.blockOf(s.call("join", [s.alice.address, 100n]));
    await s.call("join", [s.bob.address, 101n]);
    await s.seal();
    expect(await s.membership.eligibleMemberCount()).to.equal(2n);
    expect(await s.membership.getPastEligibleMemberCount(joined)).to.equal(1n);
    expect(
      await s.membership.getPastEligibleMember(s.alice.address, joined)
    ).to.equal(true);
    expect(
      await s.membership.getPastEligibleMember(s.bob.address, joined)
    ).to.equal(false);
    expect(await s.treasury.totalMembershipLocked()).to.equal(50n);
  });

  it("rejects current/future block lookups so same-block writes cannot alter an accepted historical read", async function () {
    const s = await fixture();
    const current = BigInt(await s.ethers.provider.getBlockNumber());
    for (const block of [current, current + 1n, 2n ** 256n - 1n]) {
      await expect(
        s.membership.getPastEligibleMemberCount(block)
      ).to.be.revertedWithCustomError(s.membership, "SnapshotBlockNotPast");
      await expect(
        s.membership.getPastEligibleMember(s.alice.address, block)
      ).to.be.revertedWithCustomError(s.membership, "SnapshotBlockNotPast");
    }
  });

  it("removes pending exits from NEW snapshots immediately but preserves the previous electorate", async function () {
    const s = await fixture();
    const joined = await s.blockOf(s.call("join", [s.alice.address, 100n]));
    const exitRequested = await s.blockOf(
      s.call("requestExit", [s.alice.address, 200n])
    );
    await s.seal();
    expect(await s.membership.isActiveMember(s.alice.address)).to.equal(true);
    expect(await s.membership.hasPendingExit(s.alice.address)).to.equal(true);
    expect(await s.membership.isEligibleMember(s.alice.address)).to.equal(
      false
    );
    expect(
      await s.membership.getPastEligibleMember(s.alice.address, joined)
    ).to.equal(true);
    expect(await s.membership.getPastEligibleMemberCount(joined)).to.equal(1n);
    expect(
      await s.membership.getPastEligibleMemberCount(exitRequested)
    ).to.equal(0n);
    await s.call("finalizeExit", [s.alice.address, 210n, false]);
    await s.seal();
    expect(await s.membership.eligibleMemberCount()).to.equal(0n);
    expect(await s.token.balanceOf(s.alice.address)).to.equal(100n);
  });

  it("preserves both past join and exit history when the same wallet rejoins", async function () {
    const s = await fixture();
    const first = await s.blockOf(s.call("join", [s.alice.address, 100n]));
    const exit = await s.blockOf(
      s.call("requestExit", [s.alice.address, 200n])
    );
    await s.call("finalizeExit", [s.alice.address, 210n, false]);
    const second = await s.blockOf(s.call("join", [s.alice.address, 300n]));
    await s.seal();
    expect((await s.membership.getMember(s.alice.address)).joinedAt).to.equal(
      300n
    );
    for (const [block, expected] of [
      [first, true],
      [exit, false],
      [second, true],
    ] as const) {
      expect(
        await s.membership.getPastEligibleMember(s.alice.address, block)
      ).to.equal(expected);
      expect(await s.membership.getPastEligibleMemberCount(block)).to.equal(
        expected ? 1n : 0n
      );
    }
  });

  it("coalesces repeated same-block transitions for BOTH the account and complete denominator", async function () {
    const s = await fixture();
    const encode = (name: string, args: any[]) =>
      new s.ethers.Interface(
        s.membership.interface.fragments
      ).encodeFunctionData(name, args);
    const block = await s.blockOf(
      s.hub.batch(await s.membership.getAddress(), [
        encode("join", [s.alice.address, 100n]),
        encode("join", [s.bob.address, 100n]),
        encode("requestExit", [s.alice.address, 110n]),
        encode("finalizeExit", [s.alice.address, 120n, false]),
        encode("join", [s.alice.address, 130n]),
        encode("requestExit", [s.bob.address, 140n]),
      ])
    );
    await s.seal();
    expect(await s.membership.getPastEligibleMemberCount(block)).to.equal(1n);
    expect(
      await s.membership.getPastEligibleMember(s.alice.address, block)
    ).to.equal(true);
    expect(
      await s.membership.getPastEligibleMember(s.bob.address, block)
    ).to.equal(false);
    expect(await s.membership.getPastEligibleMemberCount(block - 1n)).to.equal(
      0n
    );
  });

  it("cannot fabricate history via direct calls and does not checkpoint failed joins or exits", async function () {
    const s = await fixture();
    await expect(
      s.membership.join(s.alice.address, 100n)
    ).to.be.revertedWithCustomError(s.membership, "NotCommunityHub");
    await s.verifier.setVerified(s.alice.address, false);
    await expect(
      s.call("join", [s.alice.address, 100n])
    ).to.be.revertedWithCustomError(s.membership, "HumanVerificationRequired");
    expect(await s.membership.eligibleMemberCount()).to.equal(0n);
    await s.verifier.setVerified(s.alice.address, true);
    await s.token.configure(0, await s.treasury.getAddress());
    await expect(s.call("join", [s.alice.address, 100n])).to.be.revertedWith(
      "blocked payee"
    );
    expect(await s.membership.isEligibleMember(s.alice.address)).to.equal(
      false
    );
    await s.token.configure(0, s.ethers.ZeroAddress);
    await s.call("join", [s.alice.address, 100n]);
    await expect(
      s.call("join", [s.alice.address, 101n])
    ).to.be.revertedWithCustomError(s.membership, "AlreadyCommunityMember");
    expect(await s.membership.eligibleMemberCount()).to.equal(1n);
    await s.call("requestExit", [s.alice.address, 200n]);
    await s.token.configure(0, s.alice.address);
    await expect(
      s.call("finalizeExit", [s.alice.address, 210n, false])
    ).to.be.revertedWith("blocked payee");
    expect(await s.membership.isActiveMember(s.alice.address)).to.equal(true);
    expect(await s.membership.isEligibleMember(s.alice.address)).to.equal(
      false
    );
    expect(await s.membership.eligibleMemberCount()).to.equal(0n);
  });

  it("keeps V3 obligations/cooldown and historical eligibility separate", async function () {
    const s = await fixture();
    const joined = await s.blockOf(s.call("join", [s.alice.address, 100n]));
    await s.call("addObligation", [s.alice.address]);
    await s.call("requestExit", [s.alice.address, 200n]);
    await expect(
      s.call("finalizeExit", [s.alice.address, 201n, false])
    ).to.be.revertedWithCustomError(s.membership, "ExitCooldownNotFinished");
    await expect(
      s.call("finalizeExit", [s.alice.address, 210n, false])
    ).to.be.revertedWithCustomError(s.membership, "MembershipExitBlocked");
    await s.call("clearObligation", [s.alice.address]);
    await s.call("finalizeExit", [s.alice.address, 210n, false]);
    await s.seal();
    expect(
      await s.membership.getPastEligibleMember(s.alice.address, joined)
    ).to.equal(true);
    expect(await s.membership.eligibleMemberCount()).to.equal(0n);
  });

  it("never counts Admin/Validator roles and does not rewrite old membership when roles change", async function () {
    const s = await fixture();
    for (const account of [s.admin.address, s.validator.address]) {
      await expect(
        s.call("join", [account, 100n])
      ).to.be.revertedWithCustomError(
        s.membership,
        "HumanVerificationRequired"
      );
      await s.verifier.setVerified(account, true);
      await expect(
        s.call("join", [account, 100n])
      ).to.be.revertedWithCustomError(
        s.membership,
        "AdminValidatorRoleConflict"
      );
    }
    const joined = await s.blockOf(s.call("join", [s.alice.address, 100n]));
    await s.call("requestExit", [s.alice.address, 200n]);
    await s.call("finalizeExit", [s.alice.address, 210n, false]);
    await s.call("awardProposalPoint", [1n, s.alice.address]);
    await s.call("addValidator", [s.alice.address]);
    await s.call("removeValidator", [s.alice.address]);
    await s.call("addAdmin", [s.alice.address]);
    await s.seal();
    expect(await s.membership.eligibleMemberCount()).to.equal(0n);
    expect(
      await s.membership.getPastEligibleMember(s.alice.address, joined)
    ).to.equal(true);
  });

  it("uses block numbers, not supplied pause-adjusted timestamps, as the snapshot clock", async function () {
    const s = await fixture();
    const joined = await s.blockOf(s.call("join", [s.alice.address, 5000n]));
    await s.call("requestExit", [s.alice.address, 5001n]);
    await s.seal();
    expect(
      await s.membership.getPastEligibleMember(s.alice.address, joined)
    ).to.equal(true);
    expect(await s.membership.eligibleMemberCount()).to.equal(0n);
  });

  it("preserves archived exit and obligation rules without inventing a second electorate removal", async function () {
    const s = await fixture();
    const joined = await s.blockOf(s.call("join", [s.alice.address, 100n]));
    await s.call("requestExit", [s.alice.address, 200n]);
    await s.call("addObligation", [s.alice.address]);
    await expect(
      s.call("finalizeExit", [s.alice.address, 200n, true])
    ).to.be.revertedWithCustomError(s.membership, "MembershipExitBlocked");

    await s.call("clearObligation", [s.alice.address]);
    await s.call("finalizeExit", [s.alice.address, 200n, true]);
    await s.seal();

    expect(await s.membership.eligibleMemberCount()).to.equal(0n);
    expect(await s.membership.isActiveMember(s.alice.address)).to.equal(false);
    expect(
      await s.membership.getPastEligibleMember(s.alice.address, joined)
    ).to.equal(true);
    expect(await s.token.balanceOf(s.alice.address)).to.equal(100n);
  });

  it("matches the complete cohort model across 48 repeated join/exit/rejoin transitions", async function () {
    const s = await fixture();
    const accounts = [s.alice, s.bob, s.carol];
    const active = [false, false, false];
    const history: { block: bigint; values: boolean[] }[] = [];
    let clock = 100n;
    for (let i = 0; i < 48; i++) {
      const index = (i * 7 + Math.floor(i / 3)) % 3;
      clock += 20n;
      if (active[index]) {
        const block = await s.blockOf(
          s.call("requestExit", [accounts[index].address, clock])
        );
        active[index] = false;
        history.push({ block, values: [...active] });
        await s.call("finalizeExit", [
          accounts[index].address,
          clock + 10n,
          false,
        ]);
      } else {
        const block = await s.blockOf(
          s.call("join", [accounts[index].address, clock])
        );
        active[index] = true;
        history.push({ block, values: [...active] });
      }
      expect(await s.membership.eligibleMemberCount()).to.equal(
        BigInt(active.filter(Boolean).length)
      );
    }
    await s.seal();
    for (const entry of history) {
      expect(
        await s.membership.getPastEligibleMemberCount(entry.block)
      ).to.equal(BigInt(entry.values.filter(Boolean).length));
      for (let i = 0; i < 3; i++)
        expect(
          await s.membership.getPastEligibleMember(
            accounts[i].address,
            entry.block
          )
        ).to.equal(entry.values[i]);
    }
  });

  it("keeps legacy deployments without history and uses a separate optional deploy selector", async function () {
    const s = await fixture();
    const legacy = await s.ethers.deployContract(
      "CommunityMembershipModule",
      s.args
    );
    const snapshotInterface = new s.ethers.Interface(
      (await hre.artifacts.readArtifact("ICommunityMembershipSnapshot")).abi
    );
    await expect(
      s.ethers.provider.call({
        to: await legacy.getAddress(),
        data: snapshotInterface.encodeFunctionData(
          "getPastEligibleMemberCount",
          [1]
        ),
      })
    ).to.revert(s.ethers);
    const helper = await s.ethers.deployContract(
      "CommunityMembershipSnapshotModuleDeployer"
    );
    const legacyHelper = await s.ethers.deployContract(
      "CommunityMembershipModuleDeployer"
    );
    expect(helper.interface.getFunction("deploy")!.selector).to.equal(
      legacyHelper.interface.getFunction("deploy")!.selector
    );
    const predicted = await helper.deploy.staticCall(...s.args);
    await helper.deploy(...s.args);
    const optional = (await s.ethers.getContractAt(
      "CommunityMembershipSnapshotModule",
      predicted
    )) as unknown as CommunityMembershipSnapshotModule;
    expect(await optional.snapshotSchema()).to.equal(
      await s.membership.snapshotSchema()
    );
    const artifact = await hre.artifacts.readArtifact(
      "CommunityMembershipSnapshotModuleDeployer"
    );
    expect((artifact.deployedBytecode.length - 2) / 2).to.be.lessThan(24576);
    expect((artifact.bytecode.length - 2) / 2 + 1024).to.be.lessThan(49152);
  });

  it("wires the new helper into a fresh real Factory/Hub without migrating any older Community", async function () {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const [creator, validator, alice] = await ethers.getSigners();
    const token = await ethers.deployContract("MockV4TransferToken");
    const reserve = await ethers.deployContract("MockV3GlobalBertReserve", [
      await token.getAddress(),
    ]);
    const verifier = await ethers.deployContract("MockHumanVerifier");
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
    const implementation = await ethers.deployContract("CommunityFactory");
    const initArgs = [
      await helpers[0].getAddress(),
      await verifier.getAddress(),
      ...(await Promise.all(helpers.slice(1).map((h) => h.getAddress()))),
    ];
    const proxyFactory = new ethers.ContractFactory(
      proxyArtifact.abi,
      proxyArtifact.bytecode,
      creator
    );
    const proxy = await proxyFactory.deploy(
      await implementation.getAddress(),
      creator.address,
      implementation.interface.encodeFunctionData("initialize", initArgs)
    );
    const factory = await ethers.getContractAt(
      "CommunityFactory",
      await proxy.getAddress()
    );
    const config = {
      name: "Snapshot foundation - LOCAL ONLY",
      metadataURI: "ipfs://local-snapshot",
      usdc: await token.getAddress(),
      globalBertReserve: await reserve.getAddress(),
      initialAdmins: [creator.address],
      initialValidators: [validator.address],
      entryStakeUSDC: 10n,
      proposalBondUSDC: 5n,
      voteMinStakeUSDC: 1n,
      membershipExitCooldown: 1n,
      validatorApprovalThreshold: 1n,
      adminApprovalThreshold: 1n,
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
    await verifier.setVerified(alice.address, true);
    const [id, treasury] = await factory.createCommunity.staticCall(config);
    await factory.createCommunity(config);
    const actions = await ethers.deployContract("CommunityAdminActions");
    const Hub = await ethers.getContractFactory("CommunityHub", {
      libraries: { CommunityAdminActions: await actions.getAddress() },
    });
    const hub = await Hub.deploy(config, treasury, creator.address);
    await factory.activateCommunity(id, await hub.getAddress());
    const membership = (await ethers.getContractAt(
      "CommunityMembershipSnapshotModule",
      await hub.membershipModule()
    )) as unknown as CommunityMembershipSnapshotModule;
    await token.mint(alice.address, 10n);
    await token.connect(alice).getFunction("approve")(treasury, 10n);
    const reentry = hub.interface.encodeFunctionData("joinCommunity");
    const guard = ethers.id("ReentrancyGuardReentrantCall()").slice(0, 10);
    await token.configureCallback(await hub.getAddress(), reentry, true);

    const receipt = await (
      await hub.connect(alice).getFunction("joinCommunity")()
    ).wait();
    expect(await token.callbackAttempted()).to.equal(true);
    expect(await token.lastCallbackSucceeded()).to.equal(false);
    expect(await token.callbackResult()).to.equal(guard);

    const joined = BigInt(receipt!.blockNumber);
    await networkHelpers.mine();
    expect(await membership.getPastEligibleMemberCount(joined)).to.equal(1n);
    await hub.connect(alice).getFunction("requestMembershipExit")();
    await networkHelpers.time.increase(2);
    await token.configureCallback(await hub.getAddress(), reentry, false);
    await hub.connect(alice).getFunction("finalizeMembershipExit")();
    await networkHelpers.mine();
    expect(await token.callbackAttempted()).to.equal(true);
    expect(await token.lastCallbackSucceeded()).to.equal(false);
    expect(await token.callbackResult()).to.equal(guard);
    expect(await membership.eligibleMemberCount()).to.equal(0n);
    expect(
      await membership.getPastEligibleMember(alice.address, joined)
    ).to.equal(true);
    expect(await token.balanceOf(alice.address)).to.equal(10n);
  });
});
