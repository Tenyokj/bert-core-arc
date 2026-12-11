import { expect, hre } from "../setup.js";
import "@nomicfoundation/hardhat-network-helpers";
import type { SponsoredMilestoneEscrow } from "../../types/ethers-contracts/BERT/V4/escrow/SponsoredMilestoneEscrow.js";

describe("V4 local milestone escrow kernel (not selection adapters)", function () {
  const hash = (n: number) => `0x${n.toString(16).padStart(64, "0")}`;

  async function fixture(options: any = {}) {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const [sponsor, executor, feeReceiver, outsider, jury] = await ethers.getSigners();
    const token = await ethers.deployContract(options.token ?? "MockUSDC");
    const now = BigInt(await networkHelpers.time.latest());
    const terms = {
      sponsor: sponsor.address, executor: executor.address,
      decisionAuthority: sponsor.address, feeReceiver: feeReceiver.address,
      feeBps: options.feeBps ?? 300n, agreementHash: hash(1), acceptBy: now + 1000n,
      reviewWindow: 100n, reviewGraceWindow: 50n, correctionWindow: 80n,
      nextMilestoneStartWindow: 200n, ...options.terms,
    };
    const milestones = (options.amounts ?? [200n, 400n, 400n]).map((grossAmount: bigint, i: number) => ({
      requirementsHash: hash(i + 10), grossAmount, deliveryWindow: 300n,
    }));
    const escrow = await ethers.deployContract("SponsoredMilestoneEscrow", [await token.getAddress(), terms, milestones]) as unknown as SponsoredMilestoneEscrow;
    const budget = milestones.reduce((sum: bigint, m: any) => sum + m.grossAmount, 0n);
    await token.mint(sponsor.address, budget + 100n);
    await token.approve(await escrow.getAddress(), budget);
    return { ethers, networkHelpers, sponsor, executor, feeReceiver, outsider, jury, token, escrow, terms, milestones, budget };
  }

  async function funded(s: any) { await s.escrow.fund(); }
  async function accepted(s: any) {
    await funded(s);
    await s.escrow.connect(s.executor).accept(await s.escrow.configurationHash());
  }
  async function proof(s: any) { await s.escrow.connect(s.executor).submitProof(hash(100)); }
  async function approve(s: any) {
    await s.escrow.decide(await s.escrow.currentMilestone(), await s.escrow.reviewId(), 0, hash(200));
  }
  async function reject(s: any) {
    await s.escrow.decide(await s.escrow.currentMilestone(), await s.escrow.reviewId(), 1, hash(201));
  }
  async function invariant(s: any, withdrawals = 0n, surplus = 0n) {
    const [actual, reserved, claimable, extra, shortfall] = await s.escrow.accounting();
    expect(reserved + claimable + withdrawals).to.equal(s.budget);
    expect(actual).to.equal(reserved + claimable + surplus);
    expect(extra).to.equal(surplus);
    expect(shortfall).to.equal(0n);
    expect(claimable).to.equal(
      await s.escrow.credits(s.sponsor.address) + await s.escrow.credits(s.executor.address) + await s.escrow.credits(s.feeReceiver.address),
    );
  }

  it("pins the entire configuration, requires full funding and explicit acceptance, and pays no advance", async function () {
    const s = await fixture();
    await expect(s.escrow.connect(s.executor).accept(await s.escrow.configurationHash())).to.be.revertedWithCustomError(s.escrow, "InvalidState");
    await expect(s.escrow.connect(s.outsider).fund()).to.be.revertedWithCustomError(s.escrow, "Unauthorized");
    await funded(s);
    await expect(s.escrow.fund()).to.be.revertedWithCustomError(s.escrow, "InvalidState");
    await expect(s.escrow.connect(s.outsider).accept(await s.escrow.configurationHash())).to.be.revertedWithCustomError(s.escrow, "Unauthorized");
    await expect(s.escrow.connect(s.executor).accept(hash(1))).to.be.revertedWithCustomError(s.escrow, "InvalidTerms");
    await s.escrow.connect(s.executor).accept(await s.escrow.configurationHash());
    expect(await s.escrow.status()).to.equal(2n);
    expect(await s.escrow.milestoneCount()).to.equal(3n);
    expect((await s.escrow.getMilestone(0)).requirementsHash).to.equal(hash(10));
    expect(await s.token.balanceOf(s.executor.address)).to.equal(0n);
    expect(await s.escrow.earnedFee()).to.equal(0n);
    await invariant(s);
  });

  it("completes three stages with irrevocable credits and separate permissionless fixed-payee withdrawals", async function () {
    const s = await fixture();
    await accepted(s);
    let withdrawn = 0n;
    for (let i = 0; i < 3; i++) {
      await proof(s); await approve(s);
      const executorCredit = await s.escrow.credits(s.executor.address);
      const feeCredit = await s.escrow.credits(s.feeReceiver.address);
      await invariant(s, withdrawn);
      if (i < 2) await expect(s.escrow.connect(s.executor).startNextMilestone()).to.be.revertedWithCustomError(s.escrow, "PreviousPaymentUnclaimed");
      await s.escrow.connect(s.outsider).withdraw(s.executor.address);
      await s.escrow.connect(s.outsider).withdraw(s.feeReceiver.address);
      withdrawn += executorCredit + feeCredit;
      await invariant(s, withdrawn);
      if (i < 2) await s.escrow.connect(s.executor).startNextMilestone();
    }
    expect(await s.escrow.status()).to.equal(5n);
    expect(await s.token.balanceOf(s.executor.address)).to.equal(970n);
    expect(await s.token.balanceOf(s.feeReceiver.address)).to.equal(30n);
    await expect(s.escrow.expire()).to.be.revertedWithCustomError(s.escrow, "InvalidState");
    await expect(s.escrow.withdraw(s.executor.address)).to.be.revertedWithCustomError(s.escrow, "NothingToWithdraw");
  });

  for (const order of [["sponsor", "executor", "feeReceiver"], ["feeReceiver", "sponsor", "executor"], ["executor", "feeReceiver", "sponsor"]]) {
    it(`preserves earned-but-unclaimed pay after next-start expiry; claims ${order.join("/")}`, async function () {
      const s: any = await fixture();
      await accepted(s); await proof(s); await approve(s);
      await s.networkHelpers.time.increaseTo(await s.escrow.nextMilestoneStartDeadline());
      await s.escrow.connect(s.outsider).expire();
      expect(await s.escrow.credits(s.sponsor.address)).to.equal(800n);
      expect(await s.escrow.credits(s.executor.address)).to.equal(194n);
      expect(await s.escrow.credits(s.feeReceiver.address)).to.equal(6n);
      let withdrawn = 0n;
      for (const name of order) {
        const amount = await s.escrow.credits(s[name].address);
        await s.escrow.connect(s.outsider).withdraw(s[name].address);
        withdrawn += amount;
        await invariant(s, withdrawn);
      }
      await expect(s.escrow.expire()).to.be.revertedWithCustomError(s.escrow, "InvalidState");
    });
  }

  it("reserves a fresh proof window only when the paid executor explicitly starts the next stage", async function () {
    const s = await fixture();
    await accepted(s); await proof(s); await approve(s);
    await s.networkHelpers.time.increase(100);
    await expect(s.escrow.connect(s.executor).submitProof(hash(101))).to.be.revertedWithCustomError(s.escrow, "InvalidState");
    await s.escrow.withdraw(s.executor.address);
    await s.escrow.connect(s.executor).startNextMilestone();
    expect(await s.escrow.deliveryDeadline()).to.equal(BigInt(await s.networkHelpers.time.latest()) + 300n);
    await s.networkHelpers.time.increaseTo(await s.escrow.deliveryDeadline());
    await s.escrow.expire();
    expect(await s.escrow.credits(s.sponsor.address)).to.equal(800n);
    await invariant(s, 194n);
  });

  it("allows one correction with a deadline based on rejection, not the original delivery deadline", async function () {
    const s = await fixture();
    await accepted(s);
    await s.networkHelpers.time.setNextBlockTimestamp((await s.escrow.deliveryDeadline()) - 1n);
    await proof(s);
    await s.networkHelpers.time.increaseTo((await s.escrow.reviewDeadline()) - 2n);
    await reject(s);
    expect(await s.escrow.correctionUsed()).to.equal(true);
    expect(await s.escrow.deliveryDeadline()).to.equal(BigInt(await s.networkHelpers.time.latest()) + 80n);
    await proof(s);
    await expect(s.escrow.decide(0, 1, 0, hash(200))).to.be.revertedWithCustomError(s.escrow, "StaleReview");
    await reject(s);
    expect(await s.escrow.status()).to.equal(6n);
    expect(await s.escrow.credits(s.sponsor.address)).to.equal(1000n);
    expect(await s.escrow.earnedFee()).to.equal(0n);
    await expect(s.escrow.connect(s.executor).submitProof(hash(102))).to.be.revertedWithCustomError(s.escrow, "InvalidState");
    await invariant(s);
  });

  it("terminates an abandoned correction without a reopen transaction", async function () {
    const s = await fixture();
    await accepted(s); await proof(s); await reject(s);
    await s.networkHelpers.time.increaseTo(await s.escrow.deliveryDeadline());
    await s.escrow.expire(); await invariant(s);
    expect(await s.escrow.credits(s.sponsor.address)).to.equal(1000n);
  });

  it("does not turn a fixed review grace period into an indefinitely extendable timeout", async function () {
    const s = await fixture();
    await accepted(s); await proof(s);
    const due = await s.escrow.reviewDueAt();
    const final = await s.escrow.reviewDeadline();
    expect(final - due).to.equal(50n);
    await s.networkHelpers.time.increaseTo(due);
    await expect(s.escrow.expire()).to.be.revertedWithCustomError(s.escrow, "DeadlineNotReached");
    await s.networkHelpers.time.increaseTo(final + 1_000_000n);
    await expect(approve(s)).to.be.revertedWithCustomError(s.escrow, "DeadlinePassed");
    await s.escrow.expire();
    expect(await s.escrow.reviewDeadline()).to.equal(final);
    expect(await s.escrow.credits(s.executor.address)).to.equal(0n);
    await invariant(s);
  });

  it("accepts a decision during the fixed grace period", async function () {
    const s = await fixture();
    await accepted(s); await proof(s);
    await s.networkHelpers.time.increaseTo(await s.escrow.reviewDueAt());
    await approve(s);
    expect(await s.escrow.credits(s.executor.address)).to.equal(194n);
  });

  for (const step of ["fund", "accept", "proof", "decide", "start"]) {
    it(`rejects ${step} exactly at its deadline and permits expiry`, async function () {
      const s = await fixture();
      if (step !== "fund") await funded(s);
      if (["proof", "decide", "start"].includes(step)) await s.escrow.connect(s.executor).accept(await s.escrow.configurationHash());
      if (["decide", "start"].includes(step)) await proof(s);
      if (step === "start") { await approve(s); await s.escrow.withdraw(s.executor.address); }
      const deadline = step === "fund" || step === "accept" ? await s.escrow.acceptBy()
        : step === "proof" ? await s.escrow.deliveryDeadline()
        : step === "decide" ? await s.escrow.reviewDeadline() : await s.escrow.nextMilestoneStartDeadline();
      await s.networkHelpers.time.setNextBlockTimestamp(deadline);
      const action = step === "fund" ? () => s.escrow.fund()
        : step === "accept" ? async () => s.escrow.connect(s.executor).accept(await s.escrow.configurationHash())
        : step === "proof" ? () => proof(s)
        : step === "decide" ? () => approve(s) : () => s.escrow.connect(s.executor).startNextMilestone();
      await expect(action()).to.be.revertedWithCustomError(s.escrow, "DeadlinePassed");
      await s.escrow.connect(s.outsider).expire();
      expect(await s.escrow.status()).to.equal(6n);
    });
  }

  it("only accepts current, nonzero evidence from the executor and decisions from the fixed authority", async function () {
    const s = await fixture(); await accepted(s);
    await expect(s.escrow.connect(s.sponsor).submitProof(hash(100))).to.be.revertedWithCustomError(s.escrow, "Unauthorized");
    await expect(s.escrow.connect(s.executor).submitProof(hash(0))).to.be.revertedWithCustomError(s.escrow, "InvalidEvidence");
    await proof(s);
    await expect(proof(s)).to.be.revertedWithCustomError(s.escrow, "InvalidState");
    await expect(s.escrow.connect(s.executor).decide(0, 1, 0, hash(200))).to.be.revertedWithCustomError(s.escrow, "Unauthorized");
    await expect(s.escrow.decide(1, 1, 0, hash(200))).to.be.revertedWithCustomError(s.escrow, "StaleReview");
    await expect(s.escrow.decide(0, 1, 0, hash(0))).to.be.revertedWithCustomError(s.escrow, "InvalidEvidence");
    await approve(s);
    await expect(approve(s)).to.be.revertedWithCustomError(s.escrow, "InvalidState");
  });

  it("keeps a contract authority separate from the escrow; the test relay is NOT real Jury/Community governance", async function () {
    const { ethers } = await hre.network.getOrCreate();
    const relay = await ethers.deployContract("MockV4DecisionAuthority");
    const s = await fixture({ terms: { decisionAuthority: await relay.getAddress() } });
    await accepted(s); await proof(s);
    await expect(approve(s)).to.be.revertedWithCustomError(s.escrow, "Unauthorized");
    await relay.decide(await s.escrow.getAddress(), 0, 1, 0, hash(200));
    expect(await s.escrow.credits(s.executor.address)).to.equal(194n);
  });

  it("refunds an explicit decline without earning a fee", async function () {
    const s = await fixture(); await funded(s);
    await s.escrow.connect(s.executor).decline();
    expect(await s.escrow.credits(s.sponsor.address)).to.equal(1000n);
    expect(await s.escrow.earnedFee()).to.equal(0n);
    await invariant(s);
  });

  for (const feeBps of [0n, 3333n, 10000n]) {
    it(`uses cumulative fee rounding for tiny stages at ${feeBps} bps (test parameter, not release policy)`, async function () {
      const s = await fixture({ feeBps, amounts: [1n, 2n, 4n] }); await accepted(s);
      let approved = 0n;
      for (let i = 0; i < 3; i++) {
        await proof(s); await approve(s); approved += s.milestones[i].grossAmount;
        expect(await s.escrow.earnedFee()).to.equal(approved * feeBps / 10000n);
        if (await s.escrow.credits(s.executor.address)) await s.escrow.withdraw(s.executor.address);
        if (i < 2) await s.escrow.connect(s.executor).startNextMilestone();
      }
      expect(await s.escrow.approvedGross()).to.equal(7n);
      expect(await s.token.balanceOf(s.executor.address)).to.equal(7n - 7n * feeBps / 10000n);
    });
  }

  it("allows an explicitly shared sponsor/fee beneficiary without losing refund or fee credits", async function () {
    const { ethers } = await hre.network.getOrCreate(); const [sponsor] = await ethers.getSigners();
    const s = await fixture({ terms: { feeReceiver: sponsor.address } });
    await accepted(s); await proof(s); await approve(s);
    await s.networkHelpers.time.increaseTo(await s.escrow.nextMilestoneStartDeadline()); await s.escrow.expire();
    expect(await s.escrow.credits(sponsor.address)).to.equal(806n);
    expect(await s.escrow.totalCredits()).to.equal(1000n);
    await s.escrow.withdraw(sponsor.address); await s.escrow.withdraw(s.executor.address);
    expect((await s.escrow.accounting()).actual).to.equal(0n);
  });

  it("treats direct deposits as surplus and keeps separately funded orders isolated", async function () {
    const s = await fixture(); await funded(s);
    await s.token.transfer(await s.escrow.getAddress(), 17n);
    await invariant(s, 0n, 17n);
    const other = await s.ethers.deployContract("SponsoredMilestoneEscrow", [await s.token.getAddress(), s.terms, s.milestones]) as unknown as SponsoredMilestoneEscrow;
    await expect(other.connect(s.executor).accept(await other.configurationHash())).to.be.revertedWithCustomError(other, "InvalidState");
    expect(await other.configurationHash()).not.to.equal(await s.escrow.configurationHash());
    await s.token.mint(s.sponsor.address, s.budget);
    await s.token.approve(await other.getAddress(), s.budget);
    await other.fund();
    await s.networkHelpers.time.increaseTo(s.terms.acceptBy); await s.escrow.expire();
    await s.escrow.withdraw(s.sponsor.address); await invariant(s, 1000n, 17n);
    expect(await other.totalCredits()).to.equal(0n);
    expect(await other.remainingBudget()).to.equal(1000n);
    expect(await s.token.balanceOf(await other.getAddress())).to.equal(1000n);
    await other.expire(); await other.withdraw(s.sponsor.address);
    expect(await s.token.balanceOf(await other.getAddress())).to.equal(0n);
    expect(await s.token.balanceOf(await s.escrow.getAddress())).to.equal(17n);
  });

  for (const mode of [1, 2]) {
    it(`rejects ${mode === 1 ? "recipient-taxed" : "sender-surcharged"} funding and withdrawals atomically`, async function () {
      const s = await fixture({ token: "MockV4TransferToken" });
      await s.token.configure(mode, s.ethers.ZeroAddress);
      await expect(s.escrow.fund()).to.be.revertedWithCustomError(s.escrow, "UnsupportedTransfer");
      expect(await s.escrow.status()).to.equal(0n);
      expect(await s.escrow.remainingBudget()).to.equal(0n);
      expect(await s.token.balanceOf(s.sponsor.address)).to.equal(1100n);
      await s.token.configure(0, s.ethers.ZeroAddress); await accepted(s); await proof(s); await approve(s);
      await s.token.configure(mode, s.ethers.ZeroAddress);
      await expect(s.escrow.withdraw(s.executor.address)).to.be.revertedWithCustomError(s.escrow, "UnsupportedTransfer");
      expect(await s.escrow.credits(s.executor.address)).to.equal(194n);
      await invariant(s);
    });
  }

  it("isolates a blocked executor claim from earned fee/refund claims and preserves the blocked credit", async function () {
    const s = await fixture({ token: "MockV4TransferToken" });
    await accepted(s); await proof(s); await approve(s);
    await s.networkHelpers.time.increaseTo(await s.escrow.nextMilestoneStartDeadline()); await s.escrow.expire();
    await s.token.configure(0, s.executor.address);
    await expect(s.escrow.withdraw(s.executor.address)).to.be.revertedWith("blocked payee");
    await s.escrow.withdraw(s.sponsor.address); await s.escrow.withdraw(s.feeReceiver.address);
    expect(await s.escrow.credits(s.executor.address)).to.equal(194n);
    await invariant(s, 806n);
    await s.token.configure(0, s.ethers.ZeroAddress); await s.escrow.withdraw(s.executor.address);
    await invariant(s, 1000n);
  });

  it("reports custody loss and prevents first-claimant priority over the aggregate liabilities", async function () {
    const s = await fixture({ token: "MockV4TransferToken" });
    await accepted(s); await proof(s); await approve(s);
    await s.token.burn(await s.escrow.getAddress(), 1);
    expect((await s.escrow.accounting()).shortfall).to.equal(1n);
    await expect(s.escrow.withdraw(s.feeReceiver.address)).to.be.revertedWithCustomError(s.escrow, "CustodyShortfall");
    expect(await s.escrow.credits(s.feeReceiver.address)).to.equal(6n);
  });

  it("rejects callback reentry on deposit and permissionless withdrawals", async function () {
    const s = await fixture({ token: "MockV4TransferToken" });
    await s.token.configureCallback(await s.escrow.getAddress(), s.escrow.interface.encodeFunctionData("expire"), true);
    await accepted(s);
    expect(await s.token.callbackAttempted()).to.equal(true);
    expect(await s.token.lastCallbackSucceeded()).to.equal(false);
    const guardSelector = s.ethers.id("ReentrancyGuardReentrantCall()").slice(0, 10);
    expect(await s.token.callbackResult()).to.equal(guardSelector);
    await proof(s); await approve(s);
    // A different beneficiary really has claimable money: failure must be the guard,
    // not the already-consumed executor credit or an unrelated state check.
    await s.token.configureCallback(await s.escrow.getAddress(), s.escrow.interface.encodeFunctionData("withdraw", [s.feeReceiver.address]), false);
    await s.escrow.withdraw(s.executor.address);
    expect(await s.token.callbackAttempted()).to.equal(true);
    expect(await s.token.lastCallbackSucceeded()).to.equal(false);
    expect(await s.token.callbackResult()).to.equal(guardSelector);
    expect(await s.escrow.credits(s.feeReceiver.address)).to.equal(6n);
    await invariant(s, 194n);
  });

  it("conserves liabilities through deterministic mixed multi-stage lifecycles", async function () {
    let seed = 7463;
    const next = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed; };
    for (let run = 0; run < 24; run++) {
      const amounts = Array.from({ length: 1 + next() % 8 }, () => BigInt(1 + next() % 10000));
      const s: any = await fixture({ amounts, feeBps: BigInt(next() % 10001) });
      await accepted(s);
      let withdrawn = 0n;
      for (let stage = 0; stage < amounts.length; stage++) {
        const path = next() % 5;
        if (path === 0) {
          await s.networkHelpers.time.increaseTo(await s.escrow.deliveryDeadline());
          await s.escrow.expire(); break;
        }
        await proof(s);
        if (path === 1) {
          await s.networkHelpers.time.increaseTo(await s.escrow.reviewDeadline());
          await s.escrow.expire(); break;
        }
        if (path === 2 || path === 3) {
          await reject(s); await proof(s);
          if (path === 2) { await reject(s); break; }
        }
        await approve(s); await invariant(s, withdrawn);
        if (stage + 1 < amounts.length) {
          const amount = await s.escrow.credits(s.executor.address);
          if (amount) { await s.escrow.withdraw(s.executor.address); withdrawn += amount; }
          await s.escrow.connect(s.executor).startNextMilestone();
        }
        await invariant(s, withdrawn);
      }
      for (const role of ["feeReceiver", "sponsor", "executor"]) {
        const amount = await s.escrow.credits(s[role].address);
        if (amount) { await s.escrow.connect(s.outsider).withdraw(s[role].address); withdrawn += amount; }
        await invariant(s, withdrawn);
      }
      expect(withdrawn).to.equal(s.budget);
      expect(await s.token.balanceOf(await s.escrow.getAddress())).to.equal(0n);
    }
  });

  it("rejects invalid addresses, missing terms, fee overflow and unbounded/empty milestone schedules", async function () {
    const s = await fixture();
    const deploy = (changes: any = {}, milestones = s.milestones, token = s.token.getAddress()) =>
      s.ethers.deployContract("SponsoredMilestoneEscrow", [token, { ...s.terms, ...changes }, milestones]);
    for (const changes of [
      { sponsor: s.ethers.ZeroAddress }, { executor: s.ethers.ZeroAddress }, { executor: s.sponsor.address },
      { decisionAuthority: s.executor.address }, { decisionAuthority: s.ethers.ZeroAddress },
      { feeReceiver: s.executor.address }, { feeReceiver: s.ethers.ZeroAddress },
      { feeBps: 10001n }, { agreementHash: hash(0) }, { reviewWindow: 0n },
      { reviewGraceWindow: 90n * 86400n + 1n }, { correctionWindow: 0n },
      { nextMilestoneStartWindow: 0n }, { acceptBy: 1n },
      { acceptBy: BigInt(await s.networkHelpers.time.latest()) + 91n * 86400n },
    ]) await expect(deploy(changes)).to.be.revertedWithCustomError(s.escrow, "InvalidTerms");

    for (const role of ["sponsor", "executor", "decisionAuthority", "feeReceiver"]) {
      const self = s.ethers.getCreateAddress({
        from: s.sponsor.address,
        nonce: await s.sponsor.getNonce("pending"),
      });
      await expect(deploy({ [role]: self })).to.be.revertedWithCustomError(s.escrow, "InvalidTerms");
    }

    for (const window of ["reviewWindow", "reviewGraceWindow", "correctionWindow", "nextMilestoneStartWindow"]) {
      for (const value of [0n, 90n * 86400n + 1n]) {
        await expect(deploy({ [window]: value })).to.be.revertedWithCustomError(s.escrow, "InvalidTerms");
      }
    }
    await expect(deploy({}, [])).to.be.revertedWithCustomError(s.escrow, "InvalidTerms");
    await expect(deploy({}, Array(9).fill(s.milestones[0]))).to.be.revertedWithCustomError(s.escrow, "InvalidTerms");
    for (const changes of [{ grossAmount: 0n }, { requirementsHash: hash(0) }, { deliveryWindow: 0n }]) {
      await expect(deploy({}, [{ ...s.milestones[0], ...changes }])).to.be.revertedWithCustomError(s.escrow, "InvalidTerms");
    }
    await expect(deploy({}, s.milestones, Promise.resolve(s.outsider.address))).to.be.revertedWithCustomError(s.escrow, "InvalidTerms");
  });
});
