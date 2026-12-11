import { expect, hre } from "../setup.js";
import "@nomicfoundation/hardhat-network-helpers";
import type { SponsoredMilestoneEscrow } from "../../types/ethers-contracts/BERT/V4/escrow/SponsoredMilestoneEscrow.js";
import type { SponsoredJuryPolicy } from "../../types/ethers-contracts/BERT/V4/policies/SponsoredJuryPolicy.js";

describe("V4 immutable jury delivery policy (not application selection)", function () {
  const hash = (n: number) => `0x${n.toString(16).padStart(64, "0")}`;

  async function fixture(options: { count?: number; threshold?: number; amounts?: bigint[] } = {}) {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const [sponsor, executor, feeReceiver, outsider, ...candidates] = await ethers.getSigners();
    const jurors = candidates.slice(0, options.count ?? 3);
    const roster = jurors.map(j => j.address);
    const threshold = options.threshold ?? 2;
    const token = await ethers.deployContract("MockUSDC");
    const terms = {
      sponsor: sponsor.address, executor: executor.address, feeReceiver: feeReceiver.address,
      decisionAuthority: ethers.ZeroAddress, feeBps: 300n, agreementHash: hash(1),
      acceptBy: BigInt(await networkHelpers.time.latest()) + 1000n,
      reviewWindow: 100n, reviewGraceWindow: 50n, correctionWindow: 80n,
      nextMilestoneStartWindow: 200n,
    };
    const milestones = (options.amounts ?? [200n, 400n, 400n]).map((grossAmount, i) => ({
      requirementsHash: hash(i + 10), grossAmount, deliveryWindow: 300n,
    }));
    const policy = await ethers.deployContract("SponsoredJuryPolicy", [await token.getAddress(), terms, milestones, roster, threshold]) as unknown as SponsoredJuryPolicy;
    const escrow = await ethers.getContractAt("SponsoredMilestoneEscrow", await policy.escrow()) as unknown as SponsoredMilestoneEscrow;
    const budget = milestones.reduce((sum, m) => sum + m.grossAmount, 0n);
    await token.mint(sponsor.address, budget);
    await token.approve(await escrow.getAddress(), budget);
    return { ethers, networkHelpers, sponsor, executor, feeReceiver, outsider, jurors, roster, threshold, token, terms, milestones, policy, escrow, budget };
  }

  type State = Awaited<ReturnType<typeof fixture>>;
  async function accepted(s: State) {
    await s.escrow.fund();
    await s.escrow.connect(s.executor).accept(await s.escrow.configurationHash());
  }
  async function proof(s: State) { await s.escrow.connect(s.executor).submitProof(hash(100)); }
  async function vote(s: State, juror = 0, decision = 0) {
    return s.policy.connect(s.jurors[juror]).castVote(await s.escrow.currentMilestone(), await s.escrow.reviewId(), decision, hash(200 + juror));
  }
  async function execute(s: State) {
    return s.policy.connect(s.outsider).executeDecision(await s.escrow.currentMilestone(), await s.escrow.reviewId());
  }
  async function invariant(s: State, withdrawn = 0n) {
    const [actual, reserved, claimable, surplus, shortfall] = await s.escrow.accounting();
    expect(reserved + claimable + withdrawn).to.equal(s.budget);
    expect(actual).to.equal(reserved + claimable);
    expect(surplus).to.equal(0n);
    expect(shortfall).to.equal(0n);
    expect(await s.token.balanceOf(await s.policy.getAddress())).to.equal(0n);
  }

  it("creates a uniquely bound escrow and commits the entire roster/threshold/configuration", async function () {
    const s = await fixture();
    expect(await s.escrow.decisionAuthority()).to.equal(await s.policy.getAddress());
    expect(await s.escrow.sponsor()).to.equal(s.sponsor.address);
    expect(await s.escrow.executor()).to.equal(s.executor.address);
    expect(await s.policy.jurorCount()).to.equal(3n);
    expect(await s.policy.threshold()).to.equal(2n);
    for (let i = 0; i < 3; i++) {
      expect(await s.policy.jurorAt(i)).to.equal(s.roster[i]);
      expect(await s.policy.isJuror(s.roster[i])).to.equal(true);
    }
    const network = await s.ethers.provider.getNetwork();
    const policyHash = s.ethers.keccak256(s.ethers.AbiCoder.defaultAbiCoder().encode(
      ["uint256", "address", "address", "bytes32", "address[]", "uint256"],
      [network.chainId, await s.policy.getAddress(), await s.escrow.getAddress(), await s.escrow.configurationHash(), s.roster, 2],
    ));
    expect(await s.policy.policyHash()).to.equal(policyHash);
    await accepted(s);
    expect(await s.token.balanceOf(s.executor.address)).to.equal(0n);
    await invariant(s);
  });

  it("rejects duplicate, conflicted, empty or undersized rosters and non-majority thresholds", async function () {
    const s = await fixture();
    const deploy = (roster: string[], threshold = 2, terms = s.terms) =>
      s.ethers.deployContract("SponsoredJuryPolicy", [s.token.getAddress(), terms, s.milestones, roster, threshold]);
    for (const roster of [[], s.roster.slice(0, 2), [s.roster[0], s.roster[0], s.roster[2]],
      ...[s.ethers.ZeroAddress, s.sponsor.address, s.executor.address, s.feeReceiver.address, await s.token.getAddress()].map(a => [a, ...s.roster.slice(1)])]) {
      await expect(deploy(roster)).to.be.revertedWithCustomError(s.policy, "InvalidPolicy");
    }
    for (const t of [0, 1, 4]) await expect(deploy(s.roster, t)).to.be.revertedWithCustomError(s.policy, "InvalidPolicy");
    await expect(deploy(s.roster, 2, { ...s.terms, decisionAuthority: s.sponsor.address })).to.be.revertedWithCustomError(s.policy, "InvalidPolicy");
    const signers = await s.ethers.getSigners();
    await expect(deploy(signers.slice(3).map(a => a.address), 9)).to.be.revertedWithCustomError(s.policy, "InvalidPolicy");
    const four = [...s.roster, s.outsider.address];
    await expect(deploy(four, 2)).to.be.revertedWithCustomError(s.policy, "InvalidPolicy");
    await expect(deploy(s.roster, 2, { ...s.terms, feeBps: 10001n })).to.be.revertedWithCustomError(s.escrow, "InvalidTerms");
  });

  it("rejects its own predicted policy and escrow addresses as jurors", async function () {
    const s = await fixture();
    for (const kind of ["policy", "escrow"]) {
      const nonce = await s.ethers.provider.getTransactionCount(s.sponsor.address);
      const policyAddress = s.ethers.getCreateAddress({ from: s.sponsor.address, nonce });
      const juror = kind === "policy" ? policyAddress : s.ethers.getCreateAddress({ from: policyAddress, nonce: 1 });
      await expect(s.ethers.deployContract("SponsoredJuryPolicy", [
        await s.token.getAddress(), s.terms, s.milestones, [juror, ...s.roster.slice(1)], 2,
      ])).to.be.revertedWithCustomError(s.policy, "InvalidPolicy");
    }
  });

  it("requires a fresh reviewing proof, authorized juror and nonzero reason", async function () {
    const s = await fixture();
    await expect(s.policy.connect(s.jurors[0]).castVote(0, 0, 0, hash(200))).to.be.revertedWithCustomError(s.policy, "InvalidReview");
    await accepted(s); await proof(s);
    for (const who of [s.sponsor, s.executor, s.feeReceiver, s.outsider]) {
      await expect(s.policy.connect(who).castVote(0, 1, 0, hash(200))).to.be.revertedWithCustomError(s.policy, "Unauthorized");
    }
    for (const who of [s.sponsor, s.executor, s.feeReceiver, s.outsider, ...s.jurors]) {
      await expect(s.escrow.connect(who).decide(0, 1, 0, hash(200))).to.be.revertedWithCustomError(s.escrow, "Unauthorized");
    }
    for (const [milestone, id] of [[1, 1], [0, 0], [0, 2]]) {
      await expect(s.policy.connect(s.jurors[0]).castVote(milestone, id, 0, hash(200))).to.be.revertedWithCustomError(s.policy, "InvalidReview");
      await expect(s.policy.executeDecision(milestone, id)).to.be.revertedWithCustomError(s.policy, "InvalidReview");
    }
    await expect(s.policy.connect(s.jurors[0]).castVote(0, 1, 0, hash(0))).to.be.revertedWithCustomError(s.policy, "InvalidReason");
    await expect(s.policy.connect(s.jurors[0]).castVote(0, 1, 2, hash(200))).to.revert(s.ethers);
    expect((await s.policy.tallies(1)).approvals).to.equal(0n);
    expect(await s.policy.ballots(1, s.roster[0])).to.equal(0n);
  });

  it("allows one irrevocable ballot, not switching sides or replaying a vote", async function () {
    const s = await fixture(); await accepted(s); await proof(s);
    await expect(vote(s)).to.emit(s.policy, "VoteCast").withArgs(0, 1, s.roster[0], 0, hash(200));
    await expect(vote(s)).to.be.revertedWithCustomError(s.policy, "AlreadyVoted");
    await expect(vote(s, 0, 1)).to.be.revertedWithCustomError(s.policy, "AlreadyVoted");
    expect(await s.policy.ballots(1, s.roster[0])).to.equal(1n);
    expect((await s.policy.tallies(1)).approvals).to.equal(1n);
    expect((await s.policy.tallies(1)).rejections).to.equal(0n);
    await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "QuorumNotReached");
    await invariant(s);
  });

  it("requires a majority of the fixed roster, not a majority of the votes cast", async function () {
    const s = await fixture({ count: 5, threshold: 3 }); await accepted(s); await proof(s);
    await vote(s); await vote(s, 1);
    await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "QuorumNotReached");
    await vote(s, 2, 1); await vote(s, 3, 1);
    await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "QuorumNotReached");
    expect(await s.escrow.status()).to.equal(3n);
    await vote(s, 4); await execute(s);
    expect(await s.escrow.approvedGross()).to.equal(200n);
    expect((await s.policy.tallies(1)).executed).to.equal(true);
    await invariant(s);
  });

  it("lets any relayer execute approval without a sponsor veto, recording the ballot commitment", async function () {
    const s = await fixture(); await accepted(s); await proof(s);
    await vote(s); await vote(s, 1);
    expect(await s.escrow.totalCredits()).to.equal(0n);
    const tally = await s.policy.tallies(1);
    const decisionHash = s.ethers.keccak256(s.ethers.AbiCoder.defaultAbiCoder().encode(
      ["bytes32", "uint256", "uint256", "bytes32", "uint8", "uint256", "uint256", "bytes32"],
      [await s.policy.policyHash(), 0, 1, hash(100), 0, 2, 0, tally.ballotDigest],
    ));
    await expect(execute(s)).to.emit(s.escrow, "ReviewDecided").withArgs(0, 1, await s.policy.getAddress(), 0, decisionHash)
      .and.to.emit(s.policy, "JudgmentExecuted").withArgs(0, 1, 0, decisionHash);
    expect(await s.escrow.credits(s.executor.address)).to.equal(194n);
    expect(await s.escrow.credits(s.feeReceiver.address)).to.equal(6n);
    expect(await s.token.balanceOf(s.executor.address)).to.equal(0n);
    await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "InvalidReview");
    await expect(vote(s, 2)).to.be.revertedWithCustomError(s.policy, "InvalidReview");
    await invariant(s);
  });

  it("completes all stages with independent review IDs and exact net/fee custody", async function () {
    const s = await fixture(); await accepted(s);
    let withdrawn = 0n;
    for (let stage = 0; stage < 3; stage++) {
      await proof(s); await vote(s); await vote(s, 1); await execute(s);
      expect((await s.policy.tallies(stage + 1)).approvals).to.equal(2n);
      const payment = await s.escrow.credits(s.executor.address);
      await s.escrow.withdraw(s.executor.address); withdrawn += payment;
      await invariant(s, withdrawn);
      if (stage < 2) await s.escrow.connect(s.executor).startNextMilestone();
    }
    expect(await s.escrow.status()).to.equal(5n);
    expect(await s.token.balanceOf(s.executor.address)).to.equal(970n);
    expect(await s.escrow.earnedFee()).to.equal(30n);
    await s.escrow.withdraw(s.feeReceiver.address);
    await invariant(s, s.budget);
  });

  it("gives corrected proofs new ballots, without inheriting votes or resetting the old tally", async function () {
    const s = await fixture(); await accepted(s); await proof(s);
    await vote(s, 0, 1); await vote(s, 1, 1); await execute(s);
    expect(await s.escrow.correctionUsed()).to.equal(true);
    expect(await s.escrow.status()).to.equal(2n);
    await proof(s);
    expect(await s.escrow.reviewId()).to.equal(2n);
    expect((await s.policy.tallies(2)).approvals).to.equal(0n);
    await expect(s.policy.executeDecision(0, 1)).to.be.revertedWithCustomError(s.policy, "InvalidReview");
    await expect(s.policy.connect(s.jurors[2]).castVote(0, 1, 0, hash(200))).to.be.revertedWithCustomError(s.policy, "InvalidReview");
    await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "QuorumNotReached");
    await vote(s); await vote(s, 1); await execute(s);
    expect((await s.policy.tallies(1)).rejections).to.equal(2n);
    expect((await s.policy.tallies(2)).approvals).to.equal(2n);
    expect(await s.escrow.credits(s.executor.address)).to.equal(194n);
    await invariant(s);
  });

  it("terminates on a second majority rejection without confiscating prior earned pay or fees", async function () {
    const s = await fixture(); await accepted(s); await proof(s);
    await vote(s); await vote(s, 1); await execute(s);
    await s.escrow.withdraw(s.executor.address);
    await s.escrow.connect(s.executor).startNextMilestone();
    for (let attempt = 0; attempt < 2; attempt++) {
      await proof(s); await vote(s, 0, 1); await vote(s, 1, 1); await execute(s);
    }
    expect(await s.escrow.status()).to.equal(6n);
    expect(await s.escrow.credits(s.sponsor.address)).to.equal(800n);
    expect(await s.escrow.credits(s.feeReceiver.address)).to.equal(6n);
    expect(await s.escrow.earnedFee()).to.equal(6n);
    await invariant(s, 194n);
    await s.escrow.withdraw(s.sponsor.address); await s.escrow.withdraw(s.feeReceiver.address);
    await invariant(s, 1000n);
  });

  it("uses the existing fixed review grace, permitting majority execution just before final expiry", async function () {
    const s = await fixture(); await accepted(s); await proof(s); await vote(s);
    const deadline = await s.escrow.reviewDeadline();
    await s.networkHelpers.time.setNextBlockTimestamp(await s.escrow.reviewDueAt());
    await vote(s, 1);
    await s.networkHelpers.time.setNextBlockTimestamp(deadline - 1n);
    await execute(s);
    expect(await s.escrow.approvedGross()).to.equal(200n);
    await invariant(s);
  });

  it("rejects voting exactly at the deadline and never approves silence or a tied ballot", async function () {
    const s = await fixture(); await accepted(s); await proof(s);
    await vote(s); await vote(s, 1, 1);
    await s.networkHelpers.time.setNextBlockTimestamp(await s.escrow.reviewDeadline());
    await expect(vote(s, 2)).to.be.revertedWithCustomError(s.policy, "DeadlinePassed");
    await s.escrow.connect(s.outsider).expire();
    expect(await s.escrow.credits(s.sponsor.address)).to.equal(1000n);
    expect(await s.escrow.earnedFee()).to.equal(0n);
    expect((await s.policy.tallies(1)).executed).to.equal(false);
    await invariant(s);
  });

  it("expires even a reached but unexecuted majority; votes do not silently extend the deadline", async function () {
    const s = await fixture(); await accepted(s); await proof(s);
    await vote(s); await vote(s, 1);
    await s.networkHelpers.time.setNextBlockTimestamp(await s.escrow.reviewDeadline());
    await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "DeadlinePassed");
    await s.escrow.expire();
    await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "InvalidReview");
    expect(await s.escrow.credits(s.sponsor.address)).to.equal(1000n);
    expect(await s.escrow.credits(s.executor.address)).to.equal(0n);
    await invariant(s);
  });

  it("supports the bounded 16-juror roster with a nine-vote majority", async function () {
    const s = await fixture({ count: 16, threshold: 9, amounts: [1000n] });
    await accepted(s); await proof(s);
    for (let i = 0; i < 8; i++) await vote(s, i);
    await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "QuorumNotReached");
    await vote(s, 8); await execute(s);
    expect(await s.escrow.status()).to.equal(5n);
    await invariant(s);
  });

  it("supports explicitly stricter unanimity without lowering quorum when jurors disappear", async function () {
    const s = await fixture({ threshold: 3 }); await accepted(s); await proof(s);
    await vote(s); await vote(s, 1);
    await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "QuorumNotReached");
    await vote(s, 2); await execute(s);
    expect(await s.escrow.approvedGross()).to.equal(200n);
    await invariant(s);
  });

  it("keeps two funded orders and identical proof IDs/rosters isolated", async function () {
    const a = await fixture();
    const policy = await a.ethers.deployContract("SponsoredJuryPolicy", [
      await a.token.getAddress(), a.terms, a.milestones, a.roster, a.threshold,
    ]) as unknown as SponsoredJuryPolicy;
    const escrow = await a.ethers.getContractAt("SponsoredMilestoneEscrow", await policy.escrow()) as unknown as SponsoredMilestoneEscrow;
    const b = { ...a, policy, escrow };
    await a.token.mint(a.sponsor.address, a.budget);
    await a.token.approve(await b.escrow.getAddress(), a.budget);
    await accepted(a); await accepted(b); await proof(a); await proof(b);
    expect(await a.policy.policyHash()).not.to.equal(await b.policy.policyHash());
    await vote(a); await vote(a, 1); await execute(a);
    await expect(execute(b)).to.be.revertedWithCustomError(b.policy, "QuorumNotReached");
    expect((await b.policy.tallies(1)).approvals).to.equal(0n);
    expect(await b.escrow.remainingBudget()).to.equal(1000n);
    await invariant(a); await invariant(b);
  });

  it("agrees with a strict-majority model for every three-juror outcome and ballot permutation", async function () {
    const permutations = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    for (let mask = 0; mask < 8; mask++) {
      for (const order of permutations) {
        const s = await fixture({ amounts: [1000n] }); await accepted(s); await proof(s);
        let approvals = 0; let rejections = 0;
        for (const juror of order) {
          const decision = (mask >> juror) & 1;
          await vote(s, juror, decision);
          if (decision === 0) approvals++; else rejections++;
          if (Math.max(approvals, rejections) < 2) {
            await expect(execute(s)).to.be.revertedWithCustomError(s.policy, "QuorumNotReached");
          }
        }
        await execute(s);
        expect(await s.escrow.status()).to.equal(approvals >= 2 ? 5n : 2n);
        expect(await s.escrow.approvedGross()).to.equal(approvals >= 2 ? 1000n : 0n);
        expect((await s.policy.tallies(1)).executed).to.equal(true);
        await invariant(s);
      }
    }
  });
});
