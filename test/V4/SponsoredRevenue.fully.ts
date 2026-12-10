import { expect, hre } from "../setup.js";
import { deploymentArtifact } from "../deployment-artifacts.js";
import "@nomicfoundation/hardhat-network-helpers";
import { deployRevenueRoot } from "./revenue-fixture.js";
import type { SponsoredRequest } from "../../types/ethers-contracts/BERT/V4/requests/SponsoredRequest.js";
import type { SponsoredMilestoneEscrow } from "../../types/ethers-contracts/BERT/V4/escrow/SponsoredMilestoneEscrow.js";
import type { SponsoredJuryPolicy } from "../../types/ethers-contracts/BERT/V4/policies/SponsoredJuryPolicy.js";

describe("V4 fixed revenue policy and isolated fee routing", function () {
  async function fixture(mode = 0, amounts = [200n, 300n, 300n]) {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const [organizer, executor, relayer, payee, ...jurors] =
      await ethers.getSigners();
    const token = await ethers.deployContract("MockV4TransferToken");
    const root = await deployRevenueRoot(ethers, token, payee.address);
    const now = BigInt(await networkHelpers.time.latest());
    const terms = {
      token: await token.getAddress(),
      feeReceiver: await root.router.getAddress(),
      feeBps: 300n,
      briefHash: ethers.id("brief"),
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
    await root.registry.createRequest(terms, roster, mode === 1 ? 2 : 0);
    const request = (await ethers.getContractAt(
      "SponsoredRequest",
      await root.registry.requests(1)
    )) as unknown as SponsoredRequest;
    const milestones = amounts.map((grossAmount, i) => ({
      requirementsHash: ethers.id(`stage-${i}`),
      grossAmount,
      deliveryWindow: 300n,
    }));
    await token.mint(organizer.address, 2000n);
    await token.approve(await request.getAddress(), 1000n);
    const award = async () => {
      await request.fund();
      await request
        .connect(executor)
        .submitApplication(
          ethers.id("proposal"),
          ethers.id("agreement"),
          milestones
        );
      await networkHelpers.time.increaseTo(terms.applicationDeadline);
      if (mode === 0)
        await request.selectApplication(1, ethers.id("selection"));
      else {
        for (const juror of jurors.slice(0, 2))
          await request
            .connect(juror)
            .castSelectionVote(1, ethers.id("selection"));
        await request.executeSelection(1);
      }
      const escrow = (await ethers.getContractAt(
        "SponsoredMilestoneEscrow",
        await request.deliveryEscrow()
      )) as unknown as SponsoredMilestoneEscrow;
      await escrow.connect(executor).accept(await escrow.configurationHash());
      return escrow;
    };
    const approve = async (escrow: any) => {
      await escrow.connect(executor).submitProof(ethers.id("proof"));
      const index = await escrow.currentMilestone(),
        review = await escrow.reviewId();
      if (mode === 0)
        await escrow.decide(index, review, 0, ethers.id("approved"));
      else {
        const jury = (await ethers.getContractAt(
          "SponsoredJuryPolicy",
          await request.deliveryPolicy()
        )) as unknown as SponsoredJuryPolicy;
        for (const juror of jurors.slice(0, 2))
          await jury
            .connect(juror)
            .castVote(index, review, 0, ethers.id("approved"));
        await jury.executeDecision(index, review);
      }
    };
    return {
      ...root,
      ethers,
      networkHelpers,
      organizer,
      executor,
      relayer,
      payee,
      jurors,
      token,
      terms,
      request,
      milestones,
      award,
      approve,
    };
  }

  it("fixes reciprocal registry, asset, fee and destination without silent term replacement", async function () {
    const s = await fixture();
    expect(await s.router.registry()).to.equal(await s.registry.getAddress());
    expect(await s.registry.feeRouter()).to.equal(await s.router.getAddress());
    expect(await s.registry.usdc()).to.equal(await s.token.getAddress());
    expect(await s.registry.protocolFeeBps()).to.equal(300n);
    for (const change of [
      { feeBps: 0n },
      { feeBps: 301n },
      { feeReceiver: s.payee.address },
      { token: s.payee.address },
    ]) {
      await expect(
        s.registry.createRequest({ ...s.terms, ...change }, [], 0)
      ).to.be.revertedWithCustomError(
        s.registry,
        "SponsoredRevenueTermsMismatch"
      );
    }
    expect(await s.registry.requestCount()).to.equal(1n);
  });

  it("rejects wrong reciprocal binding, invalid rates, receiver and mismatched asset", async function () {
    const s = await fixture();
    const args = [
      await s.escrowDeployer.getAddress(),
      await s.juryDeployer.getAddress(),
      await s.router.getAddress(),
    ];
    await expect(
      s.ethers.deployContract("SponsoredRevenueRequestRegistry", args)
    ).to.be.revertedWithCustomError(
      s.registry,
      "InvalidSponsoredRevenueConfiguration"
    );
    const other = await s.ethers.deployContract("MockUSDC");
    for (const [treasury, token, rate] of [
      [s.payee.address, await s.token.getAddress(), 300],
      [await s.treasury.getAddress(), await other.getAddress(), 300],
      [await s.treasury.getAddress(), await s.token.getAddress(), 10001],
    ])
      await expect(
        s.ethers.deployContract("SponsoredFeeRouter", [
          s.relayer.address,
          treasury,
          token,
          rate,
        ])
      ).to.be.revertedWithCustomError(
        s.router,
        "InvalidSponsoredRevenueConfiguration"
      );
    const inert = await s.ethers.deployContract("SponsoredFeeRouter", [
      s.relayer.address,
      await s.treasury.getAddress(),
      await s.token.getAddress(),
      300,
    ]);
    await expect(inert.collect(1)).to.be.revertedWithCustomError(
      inert,
      "SponsoredRevenueSourceUnavailable"
    );
  });

  for (const mode of [0, 1])
    it(`settles all milestones, refunds the unused budget and releases only earned fees in mode ${mode}`, async function () {
      const s = await fixture(mode);
      const escrow = await s.award();
      for (let i = 0; i < 3; i++) {
        await s.approve(escrow);
        await s.router.connect(s.relayer).collect(1);
        await escrow.connect(s.relayer).withdraw(s.executor.address);
        if (i < 2) await escrow.connect(s.executor).startNextMilestone();
      }
      expect(await escrow.approvedGross()).to.equal(800n);
      expect(await s.token.balanceOf(s.executor.address)).to.equal(776n);
      expect(await s.router.totalCollected()).to.equal(24n);
      await s.request.connect(s.relayer).withdrawRefund();
      expect(await s.token.balanceOf(s.organizer.address)).to.equal(1200n);
      await s.router.connect(s.relayer).forward(24);
      await s.treasury.connect(s.relayer).release(s.payee.address);
      expect(await s.token.balanceOf(s.payee.address)).to.equal(24n);
      expect(await s.token.balanceOf(await s.pool.getAddress())).to.equal(0n);
      expect(
        await s.pool.pendingRevenueByTreasury(await s.treasury.getAddress())
      ).to.equal(0n);
      await expect(s.treasury.collect(1)).to.be.revertedWith(
        "No V2 entitlement"
      );
      expect(await s.router.pendingRevenue()).to.equal(0n);
      expect(await s.token.balanceOf(await escrow.getAddress())).to.equal(0n);
    });

  it("never charges an application, a rejected contest or full refund", async function () {
    const s = await fixture();
    await expect(s.router.collect(0)).to.be.revertedWithCustomError(
      s.router,
      "InvalidSponsoredRevenueSource"
    );
    await expect(s.router.collect(999)).to.be.revertedWithCustomError(
      s.router,
      "InvalidSponsoredRevenueSource"
    );
    await expect(s.router.collect(1)).to.be.revertedWithCustomError(
      s.router,
      "InvalidSponsoredRevenueSource"
    );
    await s.request.fund();
    await s.request
      .connect(s.executor)
      .submitApplication(s.ethers.id("p"), s.ethers.id("a"), s.milestones);
    expect(await s.token.balanceOf(s.executor.address)).to.equal(0n);
    await s.networkHelpers.time.increaseTo(s.terms.applicationDeadline);
    await s.request.selectApplication(0, s.ethers.id("reject"));
    await s.request.withdrawRefund();
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(2000n);
    expect(await s.router.totalCollected()).to.equal(0n);
  });

  it("retains earned fees after timeout but refunds every unapproved unit", async function () {
    const s = await fixture();
    const escrow = await s.award();
    await s.approve(escrow);
    await s.networkHelpers.time.increaseTo(
      await escrow.nextMilestoneStartDeadline()
    );
    await escrow.expire();
    await s.request.collectDeliveryRefund();
    await s.request.withdrawRefund();
    await escrow.withdraw(s.executor.address);
    await s.router.collect(1);
    expect(await s.token.balanceOf(s.executor.address)).to.equal(194n);
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(1800n);
    expect(await s.router.totalCollected()).to.equal(6n);
    expect(await escrow.remainingBudget()).to.equal(0n);
  });

  it("uses cumulative floor rounding across tiny stages rather than charging each stage separately", async function () {
    const s = await fixture(0, [1n, 32n, 1n, 66n]);
    const escrow = await s.award();
    const fees = [0n, 0n, 1n, 3n];
    for (let i = 0; i < 4; i++) {
      await s.approve(escrow);
      expect(await escrow.earnedFee()).to.equal(fees[i]);
      if ((await escrow.credits(s.executor.address)) !== 0n)
        await escrow.withdraw(s.executor.address);
      if (i < 3) await escrow.connect(s.executor).startNextMilestone();
    }
    await s.router.collect(1);
    expect(await s.token.balanceOf(s.executor.address)).to.equal(97n);
    expect(await s.router.totalCollected()).to.equal(3n);
  });

  it("recognizes permissionless pre-relayed fee withdrawals once and only once", async function () {
    const s = await fixture();
    const escrow = await s.award();
    await s.approve(escrow);
    const router = await s.router.getAddress();
    await escrow.connect(s.relayer).withdraw(router);
    expect(await s.router.totalCollected()).to.equal(0n);
    await expect(s.router.collect(1))
      .to.emit(s.router, "SponsoredFeeCollected")
      .withArgs(1, await s.request.getAddress(), await escrow.getAddress(), 6);
    await s.router.forward(6);
    await expect(s.router.collect(1)).to.be.revertedWithCustomError(
      s.router,
      "NothingToCollect"
    );
    await escrow.withdraw(s.executor.address);
    await escrow.connect(s.executor).startNextMilestone();
    await s.approve(escrow);
    await s.router.collect(1);
    expect(await s.router.totalCollected()).to.equal(15n);
    expect(await s.router.pendingRevenue()).to.equal(9n);
    expect(
      await s.router.collectedFromEscrow(await escrow.getAddress())
    ).to.equal(15n);
  });

  it("does not turn direct donations into fees or a sweep allowance", async function () {
    const s = await fixture();
    const escrow = await s.award();
    await s.token.mint(await s.router.getAddress(), 100n);
    await s.token.mint(await escrow.getAddress(), 50n);
    await expect(s.router.collect(1)).to.be.revertedWithCustomError(
      s.router,
      "NothingToCollect"
    );
    await expect(s.router.forward(1)).to.be.revertedWithCustomError(
      s.router,
      "InvalidSponsoredRevenueAmount"
    );
    await s.approve(escrow);
    await s.router.collect(1);
    await s.router.forward(2);
    await s.router.forward(4);
    expect(await s.router.accounting()).to.deep.equal([100n, 0n, 100n, 0n]);
    await expect(s.router.forward(1)).to.be.revertedWithCustomError(
      s.router,
      "InvalidSponsoredRevenueAmount"
    );
    expect(await s.token.balanceOf(await s.treasury.getAddress())).to.equal(6n);
  });

  it("rejects zero/over-entitlement forwarding and cannot pull an escrow from a different registry", async function () {
    const s = await fixture();
    const foreign = await s.ethers.deployContract("SponsoredRequestRegistry", [
      await s.escrowDeployer.getAddress(),
      await s.juryDeployer.getAddress(),
    ]);
    await foreign.createRequest(s.terms, [], 0);
    const request = (await s.ethers.getContractAt(
      "SponsoredRequest",
      await foreign.requests(1)
    )) as unknown as SponsoredRequest;
    await s.token.approve(await request.getAddress(), 1000);
    await request.fund();
    await request
      .connect(s.executor)
      .submitApplication(s.ethers.id("p"), s.ethers.id("a"), s.milestones);
    await s.networkHelpers.time.increaseTo(s.terms.applicationDeadline);
    await request.selectApplication(1, s.ethers.id("award"));
    const escrow = (await s.ethers.getContractAt(
      "SponsoredMilestoneEscrow",
      await request.deliveryEscrow()
    )) as unknown as SponsoredMilestoneEscrow;
    await escrow.connect(s.executor).accept(await escrow.configurationHash());
    await s.approve(escrow);
    // ID 1 on the canonical root is still an unfunded draft, not this foreign order.
    await expect(s.router.collect(1)).to.be.revertedWithCustomError(
      s.router,
      "InvalidSponsoredRevenueSource"
    );
    await escrow.withdraw(await s.router.getAddress());
    expect(await s.router.accounting()).to.deep.equal([6n, 0n, 6n, 0n]);
    for (const amount of [0n, 1n, 7n])
      await expect(s.router.forward(amount)).to.be.revertedWithCustomError(
        s.router,
        "InvalidSponsoredRevenueAmount"
      );
  });

  it("aggregates distinct canonical escrows without double collection or cross-order debt", async function () {
    const s = await fixture();
    await s.registry.createRequest(s.terms, [], 0);
    const second = (await s.ethers.getContractAt(
      "SponsoredRequest",
      await s.registry.requests(2)
    )) as unknown as SponsoredRequest;
    await s.token.approve(await second.getAddress(), 1000);
    await second.fund();
    await second
      .connect(s.executor)
      .submitApplication(s.ethers.id("p2"), s.ethers.id("a2"), s.milestones);
    const first = await s.award();
    await second.selectApplication(1, s.ethers.id("award2"));
    const other = (await s.ethers.getContractAt(
      "SponsoredMilestoneEscrow",
      await second.deliveryEscrow()
    )) as unknown as SponsoredMilestoneEscrow;
    await other.connect(s.executor).accept(await other.configurationHash());
    for (const escrow of [first, other]) await s.approve(escrow);
    await other.withdraw(await s.router.getAddress());
    await s.router.collect(1);
    await s.router.collect(2);
    expect(await s.router.totalCollected()).to.equal(12n);
    expect(
      await s.router.collectedFromEscrow(await first.getAddress())
    ).to.equal(6n);
    expect(
      await s.router.collectedFromEscrow(await other.getAddress())
    ).to.equal(6n);
    await s.router.forward(7);
    expect(await s.router.pendingRevenue()).to.equal(5n);
    await expect(s.router.forward(6)).to.be.revertedWithCustomError(
      s.router,
      "InvalidSponsoredRevenueAmount"
    );
    await expect(s.router.collect(2)).to.be.revertedWithCustomError(
      s.router,
      "NothingToCollect"
    );
    await s.router.forward(5);
    expect(await s.treasury.releasable(s.payee.address)).to.equal(12n);
  });

  it("isolates a blocked fee receiver from acceptance, executor payout and remaining-budget refund", async function () {
    const s = await fixture();
    const escrow = await s.award();
    await s.token.configure(0, await s.router.getAddress());
    await s.approve(escrow);
    await expect(s.router.collect(1)).to.be.revertedWith("blocked payee");
    expect(await s.router.totalCollected()).to.equal(0n);
    expect(await escrow.credits(await s.router.getAddress())).to.equal(6n);
    await escrow.withdraw(s.executor.address);
    await s.networkHelpers.time.increaseTo(
      await escrow.nextMilestoneStartDeadline()
    );
    await escrow.expire();
    await s.request.collectDeliveryRefund();
    await s.request.withdrawRefund();
    expect(await s.token.balanceOf(s.executor.address)).to.equal(194n);
    expect(await s.token.balanceOf(s.organizer.address)).to.equal(1800n);
    await s.token.configure(0, s.ethers.ZeroAddress);
    await s.router.collect(1);
    expect(await s.router.totalCollected()).to.equal(6n);
  });

  it("isolates a blocked Treasury and rolls forwarding back for a later retry", async function () {
    const s = await fixture();
    const escrow = await s.award();
    await s.token.configure(0, await s.treasury.getAddress());
    await s.approve(escrow);
    await s.router.collect(1);
    await expect(s.router.forward(6)).to.be.revertedWith("blocked payee");
    expect(await s.router.totalForwarded()).to.equal(0n);
    expect(await s.router.pendingRevenue()).to.equal(6n);
    await escrow.withdraw(s.executor.address);
    await s.token.configure(0, s.ethers.ZeroAddress);
    await s.router.forward(6);
    expect(await s.treasury.releasable(s.payee.address)).to.equal(6n);
  });

  for (const mode of [1, 2])
    it(`rejects unsupported token accounting mode ${mode} on collection and forwarding`, async function () {
      const s = await fixture();
      const escrow = await s.award();
      await s.approve(escrow);
      await s.token.mint(await escrow.getAddress(), 1n);
      await s.token.configure(mode, s.ethers.ZeroAddress);
      await expect(s.router.collect(1)).to.be.revertedWithCustomError(
        escrow,
        "UnsupportedTransfer"
      );
      expect(await s.router.totalCollected()).to.equal(0n);
      await s.token.configure(0, s.ethers.ZeroAddress);
      await s.router.collect(1);
      await s.token.mint(await s.router.getAddress(), 1n);
      await s.token.configure(mode, s.ethers.ZeroAddress);
      await expect(s.router.forward(6)).to.be.revertedWithCustomError(
        s.router,
        "UnsupportedSponsoredRevenueTransfer"
      );
      expect(await s.router.totalForwarded()).to.equal(0n);
    });

  it("rejects collection and forwarding reentry while preserving exact outer payments", async function () {
    const s = await fixture();
    const escrow = await s.award();
    await s.approve(escrow);
    const guard = s.ethers.id("ReentrancyGuardReentrantCall()").slice(0, 10);
    await s.token.configureCallback(
      await s.router.getAddress(),
      s.router.interface.encodeFunctionData("collect", [1]),
      false
    );
    await s.router.collect(1);
    expect(await s.token.callbackAttempted()).to.equal(true);
    expect(await s.token.lastCallbackSucceeded()).to.equal(false);
    expect(await s.token.callbackResult()).to.equal(guard);
    await s.token.configureCallback(
      await s.router.getAddress(),
      s.router.interface.encodeFunctionData("forward", [6]),
      false
    );
    await s.router.forward(6);
    expect(await s.token.lastCallbackSucceeded()).to.equal(false);
    expect(await s.token.callbackResult()).to.equal(guard);
    expect(await s.router.totalForwarded()).to.equal(6n);
  });

  it("reports custody shortfall and refuses forwarding until existing liabilities are backed", async function () {
    const s = await fixture();
    const escrow = await s.award();
    await s.approve(escrow);
    await s.router.collect(1);
    await s.token.burn(await s.router.getAddress(), 1n);
    expect(await s.router.accounting()).to.deep.equal([5n, 6n, 0n, 1n]);
    await expect(s.router.forward(1)).to.be.revertedWithCustomError(
      s.router,
      "SponsoredRevenueCustodyShortfall"
    );
    expect(await s.router.totalForwarded()).to.equal(0n);
    await s.token.mint(await s.router.getAddress(), 1n);
    await s.router.forward(6);
  });

  for (const mode of [0, 1]) {
    for (const accepted of [0, 1, 2, 3]) {
      it(`conserves the complete budget across refunds, relays, donations and Treasury payout: mode ${mode}, ${accepted} accepted stages`, async function () {
        const amounts = [201n, 301n, 299n];
        const s = await fixture(mode, amounts);
        const escrow = await s.award();
        const requestAddress = await s.request.getAddress();
        const escrowAddress = await escrow.getAddress();
        const routerAddress = await s.router.getAddress();
        const treasuryAddress = await s.treasury.getAddress();

        // Unsolicited tokens never enlarge any request/escrow/router entitlement.
        for (const [address, amount] of [
          [requestAddress, 7n],
          [escrowAddress, 11n],
          [routerAddress, 13n],
          [treasuryAddress, 17n],
        ] as const) {
          await s.token.mint(address, amount);
        }
        await s.request.connect(s.relayer).withdrawRefund();

        let approved = 0n;
        for (let stage = 0; stage < accepted; stage++) {
          await s.approve(escrow);
          approved += amounts[stage];
          expect(await escrow.approvedGross()).to.equal(approved);
          expect(await escrow.earnedFee()).to.equal(
            (approved * 300n) / 10_000n
          );
          expect(await escrow.remainingBudget()).to.equal(801n - approved);
          await escrow.connect(s.relayer).withdraw(s.executor.address);
          // Recognize a pre-relayed fixed-router claim exactly once.
          await escrow.connect(s.relayer).withdraw(routerAddress);
          await s.router.connect(s.relayer).collect(1);
          const accounting = await escrow.accounting();
          expect(accounting.surplus).to.equal(11n);
          expect(accounting.shortfall).to.equal(0n);
          if (stage + 1 < accepted)
            await escrow.connect(s.executor).startNextMilestone();
        }

        if (accepted < amounts.length) {
          const deadline =
            accepted === 0
              ? await escrow.deliveryDeadline()
              : await escrow.nextMilestoneStartDeadline();
          await s.networkHelpers.time.increaseTo(deadline);
          await escrow.connect(s.relayer).expire();
          await escrow.connect(s.relayer).withdraw(requestAddress);
          await s.request.connect(s.relayer).collectDeliveryRefund();
          await s.request.connect(s.relayer).withdrawRefund();
        }

        const fee = (approved * 300n) / 10_000n;
        expect(await s.router.totalCollected()).to.equal(fee);
        if (fee !== 0n) await s.router.connect(s.relayer).forward(fee);
        await s.treasury.connect(s.relayer).release(s.payee.address);

        const refund = 1000n - approved;
        const net = approved - fee;
        expect(refund + net + fee).to.equal(1000n);
        expect(await s.token.balanceOf(s.organizer.address)).to.equal(
          1000n + refund
        );
        expect(await s.token.balanceOf(s.executor.address)).to.equal(net);
        expect(await s.token.balanceOf(s.payee.address)).to.equal(fee + 17n);
        expect(await s.token.balanceOf(requestAddress)).to.equal(7n);
        expect(await s.token.balanceOf(escrowAddress)).to.equal(11n);
        expect(await s.token.balanceOf(routerAddress)).to.equal(13n);
        expect(await s.router.accounting()).to.deep.equal([13n, 0n, 13n, 0n]);
        expect(await escrow.totalCredits()).to.equal(0n);
        expect(await s.token.allowance(requestAddress, escrowAddress)).to.equal(
          0n
        );
        await expect(s.router.collect(1)).to.be.revertedWithCustomError(
          s.router,
          "NothingToCollect"
        );
        await expect(s.request.withdrawRefund()).to.be.revertedWithCustomError(
          s.request,
          "NothingToWithdraw"
        );
      });
    }
  }

  it("keeps creation/runtime code within EVM limits and declares provenance events in interfaces", async function () {
    const s = await fixture();
    for (const [name, contract] of [
      ["SponsoredFeeRouter", s.router],
      ["SponsoredRevenueRequestRegistry", s.registry],
    ] as const) {
      const artifact = await deploymentArtifact(name);
      expect((artifact.deployedBytecode.length - 2) / 2).to.be.lessThanOrEqual(
        24576
      );
      const args =
        name === "SponsoredFeeRouter"
          ? [
              await s.registry.getAddress(),
              await s.treasury.getAddress(),
              await s.token.getAddress(),
              300,
            ]
          : [
              await s.escrowDeployer.getAddress(),
              await s.juryDeployer.getAddress(),
              await s.router.getAddress(),
            ];
      const factory = new s.ethers.ContractFactory(
        artifact.abi,
        artifact.bytecode
      );
      const transaction = await factory.getDeployTransaction(...args);
      expect((transaction.data.length - 2) / 2).to.be.lessThanOrEqual(49152);
      if (!hre.globalOptions.coverage) {
        const sent = await s.ethers.provider.getTransaction(
          contract.deploymentTransaction().hash
        );
        expect(sent.data).to.equal(transaction.data);
      }
      const abi = (await hre.artifacts.readArtifact(`I${name}`)).abi;
      const declared = new s.ethers.Interface(abi).fragments
        .filter((f: any) => f.type === "event")
        .map((f: any) => f.format("full"));
      if (name === "SponsoredRevenueRequestRegistry") {
        const base = (
          await hre.artifacts.readArtifact("ISponsoredRequestRegistry")
        ).abi;
        declared.push(
          ...new s.ethers.Interface(base).fragments
            .filter((f: any) => f.type === "event")
            .map((f: any) => f.format("full"))
        );
      }
      expect(
        contract.interface.fragments
          .filter((f: any) => f.type === "event")
          .map((f: any) => f.format("full"))
          .sort()
      ).to.deep.equal(declared.sort());
    }
  });
});
