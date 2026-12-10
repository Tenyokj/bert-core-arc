import { expect, hre } from "../setup.js";
import { deploymentArtifact } from "../deployment-artifacts.js";
import "@nomicfoundation/hardhat-network-helpers";
import type { SponsoredRequest } from "../../types/ethers-contracts/BERT/V4/requests/SponsoredRequest.js";
import type { SponsoredRequestRegistry } from "../../types/ethers-contracts/BERT/V4/requests/SponsoredRequestRegistry.js";
import type { SponsoredMilestoneEscrow } from "../../types/ethers-contracts/BERT/V4/escrow/SponsoredMilestoneEscrow.js";
import type { SponsoredJuryPolicy } from "../../types/ethers-contracts/BERT/V4/policies/SponsoredJuryPolicy.js";

describe("V4 prefunded requests, applications and Organizer/Jury selection", function () {
  const hash = (n: number) => `0x${n.toString(16).padStart(64, "0")}`;

  async function fixture(mode = 0, tokenName = "MockUSDC") {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const [organizer, alice, bob, feeReceiver, outsider, ...jurors] =
      await ethers.getSigners();
    const token = await ethers.deployContract(tokenName);
    const escrowDeployer = await ethers.deployContract(
      "SponsoredEscrowDeployer"
    );
    const juryDeployer = await ethers.deployContract("SponsoredJuryDeployer");
    const registry = (await ethers.deployContract("SponsoredRequestRegistry", [
      await escrowDeployer.getAddress(),
      await juryDeployer.getAddress(),
    ])) as unknown as SponsoredRequestRegistry;
    const now = BigInt(await networkHelpers.time.latest());
    const terms = {
      token: await token.getAddress(),
      feeReceiver: feeReceiver.address,
      feeBps: 300n,
      briefHash: hash(1),
      mode,
      budget: 1000n,
      applicationDeadline: now + 1000n,
      selectionDeadline: now + 2000n,
      acceptanceWindow: 200n,
      reviewWindow: 100n,
      reviewGraceWindow: 50n,
      correctionWindow: 80n,
      nextMilestoneStartWindow: 200n,
    };
    const roster = mode === 1 ? jurors.slice(0, 3).map((j) => j.address) : [];
    const threshold = mode === 1 ? 2 : 0;
    await registry.createRequest(terms, roster, threshold);
    const request = (await ethers.getContractAt(
      "SponsoredRequest",
      await registry.requests(1)
    )) as unknown as SponsoredRequest;
    const milestones = [200n, 300n, 300n].map((grossAmount, i) => ({
      requirementsHash: hash(i + 10),
      grossAmount,
      deliveryWindow: 300n,
    }));
    await token.mint(organizer.address, 1100n);
    await token.approve(await request.getAddress(), 1000n);
    return {
      ethers,
      networkHelpers,
      organizer,
      alice,
      bob,
      feeReceiver,
      outsider,
      jurors,
      token,
      escrowDeployer,
      juryDeployer,
      registry,
      terms,
      roster,
      threshold,
      request,
      milestones,
    };
  }

  type State = Awaited<ReturnType<typeof fixture>>;
  async function funded(s: State) {
    return s.request.fund();
  }
  async function apply(s: State, who = s.alice, price?: bigint) {
    const milestones =
      price === undefined
        ? s.milestones
        : [{ ...s.milestones[0], grossAmount: price }];
    return s.request
      .connect(who)
      .submitApplication(hash(100), hash(101), milestones);
  }
  async function selectionTime(s: State) {
    await s.networkHelpers.time.increaseTo(s.terms.applicationDeadline);
  }
  async function award(s: State, id = 1) {
    if (s.terms.mode === 0) await s.request.selectApplication(id, hash(200));
    else {
      await s.request.connect(s.jurors[0]).castSelectionVote(id, hash(201));
      await s.request.connect(s.jurors[1]).castSelectionVote(id, hash(202));
      await s.request.connect(s.outsider).executeSelection(id);
    }
    return s.ethers.getContractAt(
      "SponsoredMilestoneEscrow",
      await s.request.deliveryEscrow()
    ) as unknown as Promise<SponsoredMilestoneEscrow>;
  }

  it("pins helper code, records a real organizer, and opens only a fully funded brief", async function () {
    const s = await fixture();
    expect(await s.registry.requestCount()).to.equal(1n);
    expect(await s.request.registry()).to.equal(await s.registry.getAddress());
    expect(await s.request.organizer()).to.equal(s.organizer.address);
    expect(await s.request.status()).to.equal(0n);
    await expect(apply(s)).to.be.revertedWithCustomError(
      s.request,
      "InvalidState"
    );
    await expect(
      s.request.connect(s.outsider).fund()
    ).to.be.revertedWithCustomError(s.request, "Unauthorized");
    await expect(funded(s))
      .to.emit(s.request, "RequestFunded")
      .withArgs(s.organizer.address, 1000n);
    expect(await s.request.reservedBudget()).to.equal(1000n);
    expect(await s.token.balanceOf(await s.registry.getAddress())).to.equal(0n);
    expect(await s.token.balanceOf(await s.request.getAddress())).to.equal(
      1000n
    );
    await expect(funded(s)).to.be.revertedWithCustomError(
      s.request,
      "InvalidState"
    );
    for (const pair of [
      [await s.juryDeployer.getAddress(), await s.escrowDeployer.getAddress()],
      [s.outsider.address, await s.juryDeployer.getAddress()],
    ]) {
      await expect(
        s.ethers.deployContract("SponsoredRequestRegistry", pair)
      ).to.be.revertedWithCustomError(s.registry, "InvalidPolicy");
    }
  });

  it("stores immutable application schedules and accepts multiple competing approaches without a submission fee", async function () {
    const s = await fixture();
    await funded(s);
    await apply(s);
    await apply(s, s.bob, 700n);
    expect(await s.request.applicationCount()).to.equal(2n);
    expect(await s.request.applicationOf(s.alice.address)).to.equal(1n);
    const application = await s.request.getApplication(1);
    expect(application.executor).to.equal(s.alice.address);
    expect(application.price).to.equal(800n);
    expect(application.scheduleHash).to.equal(
      s.ethers.keccak256(
        s.ethers.AbiCoder.defaultAbiCoder().encode(
          [
            "tuple(bytes32 requirementsHash,uint256 grossAmount,uint256 deliveryWindow)[]",
          ],
          [s.milestones]
        )
      )
    );
    expect((await s.request.getApplicationMilestones(1)).length).to.equal(3);
    expect(await s.token.balanceOf(s.alice.address)).to.equal(0n);
    await expect(apply(s)).to.be.revertedWithCustomError(
      s.request,
      "AlreadyApplied"
    );
    expect(await s.request.reservedBudget()).to.equal(1000n);
  });

  it("rejects conflicted applicants, empty hashes, overbudget and invalid schedules atomically", async function () {
    const s = await fixture(1);
    await funded(s);
    for (const who of [s.organizer, s.feeReceiver, s.jurors[0]]) {
      await expect(apply(s, who)).to.be.revertedWithCustomError(
        s.request,
        "Unauthorized"
      );
    }
    for (const milestones of [
      [],
      Array(9).fill(s.milestones[0]),
      [{ ...s.milestones[0], grossAmount: 1001n }],
      [{ ...s.milestones[0], grossAmount: 0n }],
      [{ ...s.milestones[0], requirementsHash: hash(0) }],
      [{ ...s.milestones[0], deliveryWindow: 0n }],
      [{ ...s.milestones[0], deliveryWindow: 90n * 86400n + 1n }],
    ]) {
      await expect(
        s.request
          .connect(s.alice)
          .submitApplication(hash(100), hash(101), milestones)
      ).to.be.revertedWithCustomError(s.request, "InvalidTerms");
    }
    for (const hashes of [
      [hash(0), hash(101)],
      [hash(100), hash(0)],
    ]) {
      await expect(
        s.request
          .connect(s.alice)
          .submitApplication(hashes[0], hashes[1], s.milestones)
      ).to.be.revertedWithCustomError(s.request, "InvalidEvidence");
    }
    expect(await s.request.applicationCount()).to.equal(0n);
    expect(await s.request.applicationOf(s.alice.address)).to.equal(0n);
    await apply(s);
  });

  it("allows withdrawal only by the applicant before selection, without reopening its slot", async function () {
    const s = await fixture();
    await funded(s);
    await apply(s);
    await apply(s, s.bob);
    await expect(
      s.request.connect(s.bob).withdrawApplication(1)
    ).to.be.revertedWithCustomError(s.request, "Unauthorized");
    await expect(
      s.request.withdrawApplication(0)
    ).to.be.revertedWithCustomError(s.request, "InvalidApplication");
    await s.request.connect(s.alice).withdrawApplication(1);
    await expect(apply(s)).to.be.revertedWithCustomError(
      s.request,
      "AlreadyApplied"
    );
    await selectionTime(s);
    await expect(
      s.request.selectApplication(1, hash(200))
    ).to.be.revertedWithCustomError(s.request, "InvalidApplication");
    await expect(
      s.request.connect(s.bob).withdrawApplication(2)
    ).to.be.revertedWithCustomError(s.request, "DeadlinePassed");
    await award(s, 2);
  });

  it("moves only the winner price into a funded Organizer escrow and preserves the cheaper-price refund", async function () {
    const s = await fixture();
    await funded(s);
    await apply(s);
    await apply(s, s.bob, 700n);
    await expect(
      s.request.selectApplication(1, hash(200))
    ).to.be.revertedWithCustomError(s.request, "DeadlineNotReached");
    await selectionTime(s);
    await expect(
      s.request.connect(s.outsider).selectApplication(1, hash(200))
    ).to.be.revertedWithCustomError(s.request, "Unauthorized");
    await expect(
      s.request.selectApplication(3, hash(200))
    ).to.be.revertedWithCustomError(s.request, "InvalidApplication");
    await expect(
      s.request.selectApplication(1, hash(0))
    ).to.be.revertedWithCustomError(s.request, "InvalidReason");
    const escrow = await award(s, 2);
    expect(await s.request.selectedApplication()).to.equal(2n);
    expect(await s.request.refundCredit()).to.equal(300n);
    expect(await s.request.reservedBudget()).to.equal(0n);
    expect(await escrow.sponsor()).to.equal(await s.request.getAddress());
    expect(await escrow.executor()).to.equal(s.bob.address);
    expect(await escrow.decisionAuthority()).to.equal(s.organizer.address);
    expect(await escrow.status()).to.equal(1n);
    expect(await s.token.balanceOf(await escrow.getAddress())).to.equal(700n);
    expect(await s.token.balanceOf(s.bob.address)).to.equal(0n);
    expect(
      await s.token.allowance(
        await s.request.getAddress(),
        await escrow.getAddress()
      )
    ).to.equal(0n);
    await s.request.connect(s.outsider).withdrawRefund();
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(400n);
    await expect(
      s.request.selectApplication(1, hash(200))
    ).to.be.revertedWithCustomError(s.request, "InvalidState");
    await expect(s.request.expire()).to.be.revertedWithCustomError(
      s.request,
      "InvalidState"
    );
    await escrow.connect(s.bob).accept(await escrow.configurationHash());
    await escrow.connect(s.bob).submitProof(hash(300));
    await escrow.decide(0, 1, 0, hash(301));
    expect(await escrow.credits(s.bob.address)).to.equal(679n);
  });

  it("uses the same fixed Jury roster and threshold for contest selection and delivery", async function () {
    const s = await fixture(1);
    await funded(s);
    await apply(s);
    await apply(s, s.bob);
    await selectionTime(s);
    await expect(
      s.request.selectApplication(1, hash(200))
    ).to.be.revertedWithCustomError(s.request, "Unauthorized");
    await expect(
      s.request.castSelectionVote(1, hash(200))
    ).to.be.revertedWithCustomError(s.request, "Unauthorized");
    await s.request.connect(s.jurors[0]).castSelectionVote(1, hash(200));
    await expect(
      s.request.connect(s.jurors[0]).castSelectionVote(2, hash(200))
    ).to.be.revertedWithCustomError(s.request, "AlreadyVoted");
    await expect(s.request.executeSelection(1)).to.be.revertedWithCustomError(
      s.request,
      "QuorumNotReached"
    );
    await s.request.connect(s.jurors[1]).castSelectionVote(1, hash(201));
    await s.request.connect(s.outsider).executeSelection(1);
    const jury = (await s.ethers.getContractAt(
      "SponsoredJuryPolicy",
      await s.request.deliveryPolicy()
    )) as unknown as SponsoredJuryPolicy;
    const escrow = (await s.ethers.getContractAt(
      "SponsoredMilestoneEscrow",
      await s.request.deliveryEscrow()
    )) as unknown as SponsoredMilestoneEscrow;
    expect(await jury.threshold()).to.equal(2n);
    for (let i = 0; i < 3; i++)
      expect(await jury.jurorAt(i)).to.equal(s.roster[i]);
    expect(await escrow.decisionAuthority()).to.equal(await jury.getAddress());
    await escrow.connect(s.alice).accept(await escrow.configurationHash());
    await escrow.connect(s.alice).submitProof(hash(300));
    await expect(
      escrow.decide(0, 1, 0, hash(301))
    ).to.be.revertedWithCustomError(escrow, "Unauthorized");
    await expect(jury.executeDecision(0, 1)).to.be.revertedWithCustomError(
      jury,
      "QuorumNotReached"
    );
    for (let i = 0; i < 2; i++)
      await jury.connect(s.jurors[i]).castVote(0, 1, 0, hash(301 + i));
    await jury.connect(s.outsider).executeDecision(0, 1);
    expect(await escrow.credits(s.alice.address)).to.equal(194n);
  });

  for (const mode of [0, 1]) {
    it(`supports explicit reject-all and a full refund in mode ${mode}`, async function () {
      const s = await fixture(mode);
      await funded(s);
      await apply(s);
      await selectionTime(s);
      if (mode === 0) await s.request.selectApplication(0, hash(200));
      else {
        for (let i = 0; i < 2; i++)
          await s.request
            .connect(s.jurors[i])
            .castSelectionVote(0, hash(201 + i));
        expect(await s.request.selectionBallots(s.roster[0])).to.equal(1n);
        await s.request.connect(s.outsider).executeSelection(0);
      }
      expect(await s.request.status()).to.equal(3n);
      expect(await s.request.refundCredit()).to.equal(1000n);
      expect(await s.request.deliveryEscrow()).to.equal(s.ethers.ZeroAddress);
      await s.request.connect(s.outsider).withdrawRefund();
      expect(await s.token.balanceOf(s.organizer.address)).to.equal(1100n);
    });
  }

  it("closes a split Jury at the fixed timeout without lowering quorum or paying a contractor", async function () {
    const s = await fixture(1);
    await funded(s);
    await apply(s);
    await apply(s, s.bob);
    await selectionTime(s);
    for (const [juror, id] of [
      [0, 0],
      [1, 1],
      [2, 2],
    ])
      await s.request
        .connect(s.jurors[juror])
        .castSelectionVote(id, hash(200 + id));
    for (const id of [0, 1, 2])
      await expect(
        s.request.executeSelection(id)
      ).to.be.revertedWithCustomError(s.request, "QuorumNotReached");
    await s.networkHelpers.time.increaseTo(s.terms.selectionDeadline);
    await expect(s.request.executeSelection(1)).to.be.revertedWithCustomError(
      s.request,
      "DeadlinePassed"
    );
    await s.request.connect(s.outsider).expire();
    await s.request.withdrawRefund();
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(1100n);
  });

  it("expires a reached but unexecuted selection majority, never stretching the selection window", async function () {
    const s = await fixture(1);
    await funded(s);
    await apply(s);
    await selectionTime(s);
    for (let i = 0; i < 2; i++)
      await s.request.connect(s.jurors[i]).castSelectionVote(1, hash(200 + i));
    await s.networkHelpers.time.increaseTo(s.terms.selectionDeadline);
    await expect(
      s.request.connect(s.jurors[2]).castSelectionVote(1, hash(202))
    ).to.be.revertedWithCustomError(s.request, "DeadlinePassed");
    await expect(s.request.executeSelection(1)).to.be.revertedWithCustomError(
      s.request,
      "DeadlinePassed"
    );
    await s.request.expire();
    expect(await s.request.refundCredit()).to.equal(1000n);
  });

  for (const relayed of [false, true]) {
    it(`collects only unapproved delivery refunds, including prior kernel relay = ${relayed}`, async function () {
      const s = await fixture();
      await funded(s);
      await apply(s);
      await selectionTime(s);
      const escrow = await award(s);
      await escrow.connect(s.alice).accept(await escrow.configurationHash());
      await escrow.connect(s.alice).submitProof(hash(300));
      await escrow.decide(0, 1, 0, hash(301));
      await s.networkHelpers.time.increaseTo(
        await escrow.nextMilestoneStartDeadline()
      );
      await escrow.connect(s.outsider).expire();
      if (relayed)
        await escrow.connect(s.outsider).withdraw(await s.request.getAddress());
      await s.token.transfer(await s.request.getAddress(), 17n);
      await s.request.connect(s.outsider).collectDeliveryRefund();
      expect(await s.request.refundCredit()).to.equal(800n);
      expect(await s.request.deliveryRefundRecorded()).to.equal(600n);
      await expect(
        s.request.collectDeliveryRefund()
      ).to.be.revertedWithCustomError(s.request, "NothingToWithdraw");
      await s.request.withdrawRefund();
      await escrow.withdraw(s.alice.address);
      await escrow.withdraw(s.feeReceiver.address);
      expect(await s.token.balanceOf(s.organizer.address)).to.equal(883n);
      expect(await s.token.balanceOf(s.alice.address)).to.equal(194n);
      expect(await s.token.balanceOf(s.feeReceiver.address)).to.equal(6n);
      expect(await s.token.balanceOf(await s.request.getAddress())).to.equal(
        17n
      );
    });
  }

  it("refunds an unaccepted or declined award without reselection or double spending", async function () {
    const s = await fixture();
    await funded(s);
    await apply(s);
    await selectionTime(s);
    const escrow = await award(s);
    await s.request.withdrawRefund();
    await escrow.connect(s.alice).decline();
    await s.request.collectDeliveryRefund();
    expect(await s.request.refundCredit()).to.equal(800n);
    await s.request.withdrawRefund();
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(1100n);
    await expect(
      s.request.selectApplication(1, hash(200))
    ).to.be.revertedWithCustomError(s.request, "InvalidState");
    await expect(s.request.withdrawRefund()).to.be.revertedWithCustomError(
      s.request,
      "NothingToWithdraw"
    );
  });

  for (const mode of [0, 1]) {
    it(`completes the full prefunding/selection/correction/payment flow in mode ${mode}`, async function () {
      const s = await fixture(mode);
      await funded(s);
      await apply(s);
      await apply(s, s.bob, 700n);
      await selectionTime(s);
      const escrow = await award(s);
      const jury =
        mode === 1
          ? ((await s.ethers.getContractAt(
              "SponsoredJuryPolicy",
              await s.request.deliveryPolicy()
            )) as unknown as SponsoredJuryPolicy)
          : undefined;

      await s.request.withdrawRefund();
      let withdrawn = 200n;
      await escrow.connect(s.alice).accept(await escrow.configurationHash());

      const decide = async (decision: number) => {
        const stage = await escrow.currentMilestone();
        const review = await escrow.reviewId();
        if (jury) {
          for (let i = 0; i < 2; i++)
            await jury
              .connect(s.jurors[i])
              .castVote(stage, review, decision, hash(400 + i));
          await jury.connect(s.outsider).executeDecision(stage, review);
        } else await escrow.decide(stage, review, decision, hash(400));
      };

      for (let stage = 0; stage < 3; stage++) {
        await escrow.connect(s.alice).submitProof(hash(300 + stage));
        if (stage === 0) {
          await decide(1);
          await escrow.connect(s.alice).submitProof(hash(310));
        }
        await decide(0);

        withdrawn +=
          (await escrow.credits(s.alice.address)) +
          (await escrow.credits(s.feeReceiver.address));
        await escrow.connect(s.outsider).withdraw(s.alice.address);
        await escrow.withdraw(s.feeReceiver.address);

        const accounting = await escrow.accounting();
        expect(accounting.reserved + accounting.claimable + withdrawn).to.equal(
          1000n
        );
        expect(accounting.actual).to.equal(
          accounting.reserved + accounting.claimable
        );
        expect(await s.token.balanceOf(await s.request.getAddress())).to.equal(
          0n
        );
        if (stage < 2) await escrow.connect(s.alice).startNextMilestone();
      }

      expect(await escrow.status()).to.equal(5n);
      expect(await s.token.balanceOf(s.organizer.address)).to.equal(300n);
      expect(await s.token.balanceOf(s.alice.address)).to.equal(776n);
      expect(await s.token.balanceOf(s.feeReceiver.address)).to.equal(24n);
      await expect(
        s.request.collectDeliveryRefund()
      ).to.be.revertedWithCustomError(s.request, "InvalidState");
    });
  }

  it("returns the selected price after acceptance timeout without creating earned fees", async function () {
    const s = await fixture();
    await funded(s);
    await apply(s);
    await selectionTime(s);
    const escrow = await award(s);
    await s.networkHelpers.time.increaseTo(await escrow.acceptBy());
    await escrow.connect(s.outsider).expire();
    await s.request.collectDeliveryRefund();
    await s.request.withdrawRefund();
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(1100n);
    expect(await escrow.earnedFee()).to.equal(0n);
  });

  it("does not block earned contractor/fee claims when the organizer refund is blacklisted", async function () {
    const s = await fixture(0, "MockV4TransferToken");
    await funded(s);
    await apply(s);
    await selectionTime(s);
    const escrow = await award(s);
    await escrow.connect(s.alice).accept(await escrow.configurationHash());
    await escrow.connect(s.alice).submitProof(hash(300));
    await escrow.decide(0, 1, 0, hash(301));
    await s.token.configure(0, s.organizer.address);
    await expect(s.request.withdrawRefund()).to.be.revertedWith(
      "blocked payee"
    );
    expect(await s.request.refundCredit()).to.equal(200n);
    await escrow.withdraw(s.alice.address);
    await escrow.withdraw(s.feeReceiver.address);
    expect(await s.token.balanceOf(s.alice.address)).to.equal(194n);
    await s.networkHelpers.time.increaseTo(
      await escrow.nextMilestoneStartDeadline()
    );
    await escrow.expire();
    await s.request.collectDeliveryRefund();
    expect(await s.request.refundCredit()).to.equal(800n);
    await s.token.configure(0, s.ethers.ZeroAddress);
    await s.request.withdrawRefund();
  });

  it("keeps applications open strictly before their deadline and expires unfunded drafts", async function () {
    const s = await fixture();
    await expect(s.request.expire()).to.be.revertedWithCustomError(
      s.request,
      "DeadlineNotReached"
    );
    await s.networkHelpers.time.setNextBlockTimestamp(
      s.terms.applicationDeadline
    );
    await expect(funded(s)).to.be.revertedWithCustomError(
      s.request,
      "DeadlinePassed"
    );
    await s.request.expire();
    expect(await s.request.refundCredit()).to.equal(0n);
    const t = await fixture();
    await funded(t);
    await t.networkHelpers.time.setNextBlockTimestamp(
      t.terms.applicationDeadline
    );
    await expect(apply(t)).to.be.revertedWithCustomError(
      t.request,
      "DeadlinePassed"
    );
    await expect(t.request.selectApplication(0, hash(200))).to.emit(
      t.request,
      "RequestClosed"
    );
  });

  it("keeps separately funded requests in the directory isolated, even with the same token", async function () {
    const s = await fixture();
    await funded(s);
    await apply(s);
    await s.registry.connect(s.bob).createRequest(s.terms, [], 0);
    const other = (await s.ethers.getContractAt(
      "SponsoredRequest",
      await s.registry.requests(2)
    )) as unknown as SponsoredRequest;
    expect(await other.organizer()).to.equal(s.bob.address);
    expect(await other.requestHash()).not.to.equal(
      await s.request.requestHash()
    );
    await s.token.mint(s.bob.address, 1000n);
    await s.token.connect(s.bob).getFunction("approve")(
      await other.getAddress(),
      1000n
    );
    await other.connect(s.bob).fund();
    await selectionTime(s);
    await award(s);
    expect(await other.reservedBudget()).to.equal(1000n);
    expect(await other.applicationCount()).to.equal(0n);
    expect(await s.token.balanceOf(await other.getAddress())).to.equal(1000n);
    await s.networkHelpers.time.increaseTo(s.terms.selectionDeadline);
    await other.expire();
    await other.withdrawRefund();
    expect(await s.token.balanceOf(s.bob.address)).to.equal(1000n);
  });

  for (const mode of [1, 2]) {
    it(`rolls back taxed/surcharged request funding, award and refund, token mode ${mode}`, async function () {
      const s = await fixture(0, "MockV4TransferToken");
      await s.token.configure(mode, s.ethers.ZeroAddress);
      await expect(funded(s)).to.be.revertedWithCustomError(
        s.request,
        "UnsupportedTransfer"
      );
      expect(await s.request.status()).to.equal(0n);
      await s.token.configure(0, s.ethers.ZeroAddress);
      await funded(s);
      await apply(s);
      await selectionTime(s);
      await s.token.configure(mode, s.ethers.ZeroAddress);
      // Revert from the constructor-created escrow unwinds the entire award/deployment.
      await expect(
        s.request.selectApplication(1, hash(200))
      ).to.be.revertedWithCustomError(s.request, "UnsupportedTransfer");
      expect(await s.request.status()).to.equal(1n);
      expect(await s.request.reservedBudget()).to.equal(1000n);
      expect(await s.request.deliveryEscrow()).to.equal(s.ethers.ZeroAddress);
      await s.networkHelpers.time.increaseTo(s.terms.selectionDeadline);
      await s.request.expire();
      await s.token.mint(await s.request.getAddress(), 10n);
      await expect(s.request.withdrawRefund()).to.be.revertedWithCustomError(
        s.request,
        "UnsupportedTransfer"
      );
      expect(await s.request.refundCredit()).to.equal(1000n);
      await s.token.configure(0, s.ethers.ZeroAddress);
      await s.request.withdrawRefund();
    });
  }

  it("blocks real callback reentry on funded custody and refund withdrawals", async function () {
    const s = await fixture(0, "MockV4TransferToken");
    const guard = s.ethers.id("ReentrancyGuardReentrantCall()").slice(0, 10);
    await s.token.configureCallback(
      await s.request.getAddress(),
      s.request.interface.encodeFunctionData("expire"),
      true
    );
    await funded(s);
    expect(await s.token.callbackResult()).to.equal(guard);
    await selectionTime(s);
    await s.request.selectApplication(0, hash(200));
    await s.token.configureCallback(
      await s.request.getAddress(),
      s.request.interface.encodeFunctionData("withdrawRefund"),
      false
    );
    await s.request.withdrawRefund();
    expect(await s.token.callbackResult()).to.equal(guard);
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(1100n);
  });

  it("blocks reentry during award funding and child-to-request refund collection", async function () {
    const s = await fixture(0, "MockV4TransferToken");
    await funded(s);
    await apply(s);
    await selectionTime(s);
    const guard = s.ethers.id("ReentrancyGuardReentrantCall()").slice(0, 10);
    await s.token.configureCallback(
      await s.request.getAddress(),
      s.request.interface.encodeFunctionData("selectApplication", [
        1,
        hash(200),
      ]),
      true
    );
    const escrow = await award(s);
    expect(await s.token.callbackResult()).to.equal(guard);
    await escrow.connect(s.alice).decline();
    await s.token.configureCallback(
      await s.request.getAddress(),
      s.request.interface.encodeFunctionData("collectDeliveryRefund"),
      false
    );
    await s.request.collectDeliveryRefund();
    expect(await s.token.callbackResult()).to.equal(guard);
    expect(await s.request.refundCredit()).to.equal(1000n);
    await s.request.withdrawRefund();
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(1100n);
  });

  it("reports custody loss by rejecting award and refund until the deficit is restored", async function () {
    const s = await fixture(0, "MockV4TransferToken");
    await funded(s);
    await apply(s);
    await selectionTime(s);
    await s.token.burn(await s.request.getAddress(), 1n);
    await expect(
      s.request.selectApplication(1, hash(200))
    ).to.be.revertedWithCustomError(s.request, "CustodyShortfall");
    await s.request.selectApplication(0, hash(200));
    await expect(s.request.withdrawRefund()).to.be.revertedWithCustomError(
      s.request,
      "CustodyShortfall"
    );
    expect(await s.request.refundCredit()).to.equal(1000n);
    await s.token.mint(await s.request.getAddress(), 1n);
    await s.request.withdrawRefund();
  });

  it("rejects unsupported Community, mutable/bad terms and conflicted Jury configuration", async function () {
    const s = await fixture();
    const create = (changes: any, roster: string[] = [], threshold = 0) =>
      s.registry.createRequest({ ...s.terms, ...changes }, roster, threshold);
    for (const changes of [
      { budget: 0n },
      { briefHash: hash(0) },
      { feeBps: 10001n },
      { feeReceiver: s.ethers.ZeroAddress },
      { applicationDeadline: 1n },
      { selectionDeadline: s.terms.applicationDeadline },
      { acceptanceWindow: 0n },
      { reviewWindow: 0n },
      { reviewGraceWindow: 0n },
      { correctionWindow: 0n },
      { nextMilestoneStartWindow: 0n },
      { token: s.outsider.address },
      { feeReceiver: await s.registry.getAddress() },
      { feeReceiver: await s.token.getAddress() },
      { feeReceiver: await s.escrowDeployer.getAddress() },
      { feeReceiver: await s.juryDeployer.getAddress() },
    ]) {
      await expect(create(changes)).to.be.revertedWithCustomError(
        s.request,
        "InvalidTerms"
      );
    }
    await expect(create({ mode: 2 })).to.be.revertedWithCustomError(
      s.request,
      "InvalidPolicy"
    );
    const roster = s.jurors.slice(0, 3).map((j) => j.address);
    await expect(create({}, roster, 2)).to.be.revertedWithCustomError(
      s.request,
      "InvalidPolicy"
    );
    await expect(create({ mode: 1 }, roster, 1)).to.be.revertedWithCustomError(
      s.request,
      "InvalidPolicy"
    );
    for (const addr of [
      s.organizer.address,
      s.feeReceiver.address,
      s.ethers.ZeroAddress,
      roster[1],
    ]) {
      await expect(
        create({ mode: 1 }, [addr, ...roster.slice(1)], 2)
      ).to.be.revertedWithCustomError(s.request, "InvalidPolicy");
    }
    expect(await s.registry.requestCount()).to.equal(1n);
    for (const id of [0, 2]) {
      await expect(s.request.getApplication(id)).to.be.revertedWithCustomError(
        s.request,
        "InvalidApplication"
      );
      await expect(
        s.request.getApplicationMilestones(id)
      ).to.be.revertedWithCustomError(s.request, "InvalidApplication");
    }
  });

  it("keeps all new runtime and creation bytecode below deployment limits", async function () {
    for (const name of [
      "SponsoredRequestRegistry",
      "SponsoredRequest",
      "SponsoredEscrowDeployer",
      "SponsoredJuryDeployer",
    ]) {
      const artifact = await deploymentArtifact(name);
      expect((artifact.deployedBytecode.length - 2) / 2).to.be.lessThan(24576);
      // Registry constructor adds two address words; other constructors are bounded separately.
      expect(
        (artifact.bytecode.length - 2) / 2 +
          (name === "SponsoredRequestRegistry" ? 64 : 0)
      ).to.be.lessThan(49152);
    }
  });
});
