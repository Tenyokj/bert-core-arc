import { expect, hre } from "../setup.js";
import "@nomicfoundation/hardhat-network-helpers";
import { deployRevenueRoot } from "./revenue-fixture.js";

describe("V4 ultimate revenue-beneficiary review conflicts", function () {
  async function fixture(payeeIndices = [2, 3], shares?: number[]) {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const signers = await ethers.getSigners();
    const token = await ethers.deployContract("MockUSDC");
    const payees = payeeIndices.map((i) => signers[i].address);
    const root = await deployRevenueRoot(ethers, token, payees, shares);
    const now = BigInt(await networkHelpers.time.latest());
    const terms = {
      token: await token.getAddress(),
      feeReceiver: await root.router.getAddress(),
      feeBps: 300n,
      briefHash: ethers.id("review conflicts"),
      mode: 1,
      budget: 100n,
      applicationDeadline: now + 1000n,
      selectionDeadline: now + 2000n,
      acceptanceWindow: 200n,
      reviewWindow: 100n,
      reviewGraceWindow: 50n,
      correctionWindow: 80n,
      nextMilestoneStartWindow: 200n,
    };
    const jurors = signers.slice(5, 8);
    return {
      ...root,
      ethers,
      networkHelpers,
      signers,
      token,
      payees,
      terms,
      jurors,
    };
  }

  it("captures every actual Treasury payee and share in the immutable policy commitment", async function () {
    const s = await fixture([2, 3], [9999, 1]);
    expect(await s.router.beneficiaryCount()).to.equal(2n);
    expect(await s.registry.reviewConflictCount()).to.equal(2n);
    for (let i = 0; i < 2; i++) {
      expect(await s.router.beneficiaryAt(i)).to.equal(s.payees[i]);
      expect(await s.registry.reviewConflictAt(i)).to.equal(s.payees[i]);
      expect(await s.router.isRevenueBeneficiary(s.payees[i])).to.equal(true);
    }
    expect(await s.router.isRevenueBeneficiary(s.signers[0].address)).to.equal(
      false
    );
    expect(await s.router.beneficiaryHash()).to.equal(
      s.ethers.keccak256(
        s.ethers.AbiCoder.defaultAbiCoder().encode(
          ["address[]", "uint256[]"],
          [s.payees, [9999, 1]]
        )
      )
    );
    await expect(s.router.beneficiaryAt(2)).to.revert(s.ethers);
    await expect(s.registry.reviewConflictAt(2)).to.revert(s.ethers);
  });

  it("rejects every beneficiary in any proposed Jury position, including a one-bps payee", async function () {
    const s = await fixture([2, 3], [9999, 1]);
    const original = s.jurors.map((j) => j.address);
    for (const payee of s.payees)
      for (let position = 0; position < 3; position++) {
        const roster = [...original];
        roster[position] = payee;
        await expect(s.registry.createRequest(s.terms, roster, 2))
          .to.be.revertedWithCustomError(
            s.registry,
            "SponsoredRevenueReviewerConflict"
          )
          .withArgs(payee);
      }
    expect(await s.registry.requestCount()).to.equal(0n);
    await s.registry.createRequest(s.terms, original, 2);
    expect(await s.registry.requestCount()).to.equal(1n);
    const request = await s.ethers.getContractAt(
      "SponsoredRequest",
      await s.registry.requests(1)
    );
    expect(await request.threshold()).to.equal(2n);
    expect(await request.jurorCount()).to.equal(3n);
  });

  it("keeps an eligible beneficiary executor out of contest and delivery Jury self-review", async function () {
    const s = await fixture();
    await s.registry.createRequest(
      s.terms,
      s.jurors.map((j) => j.address),
      2
    );
    const request = await s.ethers.getContractAt(
      "SponsoredRequest",
      await s.registry.requests(1)
    );
    const executor = s.signers[2];
    await s.token.mint(s.signers[0].address, 100n);
    await s.token.approve(await request.getAddress(), 100n);
    await request.fund();
    await request.connect(executor).getFunction("submitApplication")(
      s.ethers.id("approach"),
      s.ethers.id("agreement"),
      [
        {
          requirementsHash: s.ethers.id("requirements"),
          grossAmount: 100n,
          deliveryWindow: 300n,
        },
      ]
    );
    await s.networkHelpers.time.increaseTo(s.terms.applicationDeadline);
    await expect(
      request.connect(executor).getFunction("castSelectionVote")(
        1,
        s.ethers.id("self")
      )
    ).to.be.revertedWithCustomError(request, "Unauthorized");
    for (const juror of s.jurors.slice(0, 2))
      await request.connect(juror).getFunction("castSelectionVote")(
        1,
        s.ethers.id("selection")
      );
    await request.executeSelection(1);
    const escrow = await s.ethers.getContractAt(
      "SponsoredMilestoneEscrow",
      await request.deliveryEscrow()
    );
    const jury = await s.ethers.getContractAt(
      "SponsoredJuryPolicy",
      await request.deliveryPolicy()
    );
    await escrow.connect(executor).getFunction("accept")(
      await escrow.configurationHash()
    );
    await escrow.connect(executor).getFunction("submitProof")(
      s.ethers.id("proof")
    );
    await expect(
      jury.connect(executor).getFunction("castVote")(
        0,
        1,
        0,
        s.ethers.id("self")
      )
    ).to.be.revertedWithCustomError(jury, "Unauthorized");
    await expect(
      escrow.connect(executor).getFunction("decide")(
        0,
        1,
        0,
        s.ethers.id("self")
      )
    ).to.be.revertedWithCustomError(escrow, "Unauthorized");
    for (const juror of s.jurors.slice(0, 2))
      await jury.connect(juror).getFunction("castVote")(
        0,
        1,
        0,
        s.ethers.id("review")
      );
    await jury.executeDecision(0, 1);
    await escrow.withdraw(executor.address);
    expect(await s.token.balanceOf(executor.address)).to.equal(97n);
  });

  it("does not silently impose independent-Jury rules on the explicit Organizer trust mode", async function () {
    const s = await fixture([0]);
    await s.registry.createRequest({ ...s.terms, mode: 0 }, [], 0);
    const request = await s.ethers.getContractAt(
      "SponsoredRequest",
      await s.registry.requests(1)
    );
    expect(await request.organizer()).to.equal(s.signers[0].address);
    expect(await request.jurorCount()).to.equal(0n);
  });

  it("bounds the full payee roster at sixteen and rejects an oversized proposed Jury", async function () {
    const s = await fixture(Array.from({ length: 16 }, (_, i) => i));
    expect(await s.router.beneficiaryCount()).to.equal(16n);
    expect(await s.registry.reviewConflictCount()).to.equal(16n);
    for (let i = 0; i < 16; i++)
      expect(await s.registry.reviewConflictAt(i)).to.equal(
        s.signers[i].address
      );
    await expect(
      s.registry.createRequest(
        s.terms,
        s.signers.slice(0, 17).map((j) => j.address),
        9
      )
    ).to.be.revertedWithCustomError(s.registry, "InvalidPolicy");
  });

  it("leaves the low-level generic registry explicitly empty, not falsely fee-certified", async function () {
    const s = await fixture();
    const generic = await s.ethers.deployContract("SponsoredRequestRegistry", [
      await s.escrowDeployer.getAddress(),
      await s.juryDeployer.getAddress(),
    ]);
    expect(await generic.reviewConflictCount()).to.equal(0n);
    await expect(generic.reviewConflictAt(0)).to.be.revertedWithCustomError(
      generic,
      "InvalidPolicy"
    );
  });

  it("fails closed on malformed complete beneficiary rosters", async function () {
    const { ethers } = await hre.network.getOrCreate();
    const signers = await ethers.getSigners();
    const token = await ethers.deployContract("MockUSDC");
    const source = await ethers.deployContract("MockV4BeneficiarySource", [
      await token.getAddress(),
    ]);
    const router = await ethers.getContractFactory("SponsoredFeeRouter");
    const a = signers[1].address,
      b = signers[2].address;
    const cases: [string[], number[]][] = [
      [[], []],
      [[ethers.ZeroAddress], [10000]],
      [
        [a, a],
        [5000, 5000],
      ],
      [[a], [0]],
      [[a], [9999]],
      [[a], [10001]],
      [
        [a, b],
        [9999, 2],
      ],
      [signers.slice(0, 17).map((s) => s.address), Array(17).fill(1)],
    ];
    for (const [payees, shares] of cases) {
      await source.setRoster(payees, shares);
      await expect(
        router.deploy(
          signers[18].address,
          await source.getAddress(),
          await token.getAddress(),
          300
        )
      ).to.be.revertedWithCustomError(
        router,
        "InvalidSponsoredRevenueConfiguration"
      );
    }
    // Missing roster getters do not degrade to an empty conflict list.
    const pool = await ethers.deployContract("MockV4RevenuePool", [
      await token.getAddress(),
    ]);
    await expect(
      router.deploy(
        signers[18].address,
        await pool.getAddress(),
        await token.getAddress(),
        300
      )
    ).to.revert(ethers);
  });

  it("never rewrites its conflict snapshot when a counterfeit getter source later changes", async function () {
    const { ethers } = await hre.network.getOrCreate();
    const [creator, alice, bob] = await ethers.getSigners();
    const token = await ethers.deployContract("MockUSDC");
    const source = await ethers.deployContract("MockV4BeneficiarySource", [
      await token.getAddress(),
    ]);
    await source.setRoster([alice.address], [10000]);
    const router = await ethers.deployContract("SponsoredFeeRouter", [
      creator.address,
      await source.getAddress(),
      await token.getAddress(),
      300,
    ]);
    const hash = await router.beneficiaryHash();
    await source.setRoster([bob.address], [10000]);
    expect(await router.isRevenueBeneficiary(alice.address)).to.equal(true);
    expect(await router.isRevenueBeneficiary(bob.address)).to.equal(false);
    expect(await router.beneficiaryAt(0)).to.equal(alice.address);
    expect(await router.beneficiaryHash()).to.equal(hash);
    // This test does not certify the mutable fake as an allowed public Treasury.
  });
});
