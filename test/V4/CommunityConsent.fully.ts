import { expect, hre } from "../setup.js";
import "@nomicfoundation/hardhat-network-helpers";

describe("V4 current-Admin request consent primitive (not complete Community policy)", function () {
  async function fixture(threshold = 2n) {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();
    const [creator, a, b, c, outsider, consumer] = await ethers.getSigners();
    const hub = await ethers.deployContract("MockV3CommunityHub");
    await hub.setAdminApprovalThreshold(threshold);
    for (const admin of [a, b, c]) await hub.setAdmin(admin.address, true);
    const cutoff = BigInt(await ethers.provider.getBlockNumber()) - 1n;
    const expires = BigInt(await networkHelpers.time.latest()) + 1000n;
    const commitment = ethers.id(
      "full request and Community settings - LOCAL ONLY"
    );
    const args = [
      await hub.getAddress(),
      consumer.address,
      commitment,
      cutoff,
      expires,
    ];
    const consent = await ethers.deployContract(
      "SponsoredCommunityConsent",
      args
    );
    const approve = async (...accounts: (typeof a)[]) => {
      for (const account of accounts)
        await consent.connect(account).getFunction("approve")();
    };
    const witness = (...accounts: (typeof a)[]) =>
      accounts
        .map((a) => a.address)
        .sort((a, b) => (BigInt(a) < BigInt(b) ? -1 : 1));
    const consume = (accounts: string[]) =>
      consent.connect(consumer).getFunction("consume")(accounts);
    return {
      ethers,
      networkHelpers,
      creator,
      a,
      b,
      c,
      outsider,
      consumer,
      hub,
      cutoff,
      expires,
      commitment,
      args,
      consent,
      approve,
      witness,
      consume,
    };
  }

  it("commits the exact domain, contract, request, cutoff, consumer, deadline and Admin threshold", async function () {
    const s = await fixture();
    const expected = s.ethers.keccak256(
      s.ethers.AbiCoder.defaultAbiCoder().encode(
        [
          "uint256",
          "address",
          "address",
          "address",
          "bytes32",
          "uint256",
          "uint256",
          "uint256",
        ],
        [
          (await s.ethers.provider.getNetwork()).chainId,
          await s.consent.getAddress(),
          await s.hub.getAddress(),
          s.consumer.address,
          s.commitment,
          s.cutoff,
          s.expires,
          2n,
        ]
      )
    );
    expect(await s.consent.consentHash()).to.equal(expected);
    expect(await s.consent.requestCommitment()).to.equal(s.commitment);
    expect(await s.consent.snapshotBlock()).to.equal(s.cutoff);
    expect(await s.consent.requiredApprovals()).to.equal(2n);
    expect(await s.consent.consumed()).to.equal(false);
  });

  it("allows only actual current Admins to approve and rejects duplicate approval", async function () {
    const s = await fixture();
    await expect(
      s.consent.connect(s.outsider).getFunction("approve")()
    ).to.be.revertedWithCustomError(s.consent, "CommunityAdminRequired");
    await s.approve(s.a);
    await expect(
      s.consent.connect(s.a).getFunction("approve")()
    ).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentAlreadyApproved"
    );
    expect(await s.consent.approved(s.a.address)).to.equal(true);
    expect(await s.consent.approved(s.b.address)).to.equal(false);
  });

  it("cannot consume without the exact independent current-Admin quorum", async function () {
    const s = await fixture();
    await s.approve(s.a);
    for (const accounts of [
      [],
      [s.a.address],
      [s.a.address, s.a.address],
      s.witness(s.a, s.b),
      s.witness(s.a, s.outsider),
      s.witness(s.a, s.b, s.c),
    ]) {
      await expect(s.consume(accounts)).to.be.revertedWithCustomError(
        s.consent,
        "CommunityConsentQuorumUnavailable"
      );
    }
    expect(await s.consent.consumed()).to.equal(false);
  });

  it("rejects unsorted and zero-address witnesses without consuming valid approvals", async function () {
    const s = await fixture();
    await s.approve(s.a, s.b);
    await expect(
      s.consume(s.witness(s.a, s.b).reverse())
    ).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentQuorumUnavailable"
    );
    await expect(
      s.consume([s.ethers.ZeroAddress, s.a.address])
    ).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentQuorumUnavailable"
    );
    expect(await s.consent.consumed()).to.equal(false);
    await s.consume(s.witness(s.a, s.b));
  });

  it("lets only the fixed consumer consume once; no relayer or Admin override exists", async function () {
    const s = await fixture();
    await s.approve(s.a, s.b);
    for (const caller of [s.outsider, s.a, s.creator]) {
      await expect(
        s.consent.connect(caller).getFunction("consume")(s.witness(s.a, s.b))
      ).to.be.revertedWithCustomError(
        s.consent,
        "CommunityConsentConsumerRequired"
      );
    }
    await expect(s.consume(s.witness(s.a, s.b))).to.emit(
      s.consent,
      "CommunityConsentUsed"
    );
    expect(await s.consent.consumed()).to.equal(true);
    await expect(s.consume(s.witness(s.a, s.b))).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentConsumed"
    );
    await expect(
      s.consent.connect(s.c).getFunction("approve")()
    ).to.be.revertedWithCustomError(s.consent, "CommunityConsentConsumed");
    await expect(
      s.consent.connect(s.a).getFunction("revoke")()
    ).to.be.revertedWithCustomError(s.consent, "CommunityConsentConsumed");
  });

  it("honors revocation before consumption and permits explicit reapproval", async function () {
    const s = await fixture();
    await s.approve(s.a, s.b);
    await s.consent.connect(s.a).getFunction("revoke")();
    await expect(s.consume(s.witness(s.a, s.b))).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentQuorumUnavailable"
    );
    await expect(
      s.consent.connect(s.a).getFunction("revoke")()
    ).to.be.revertedWithCustomError(s.consent, "CommunityConsentNotApproved");
    await s.approve(s.a);
    await s.consume(s.witness(s.a, s.b));
  });

  it("does not count former Admins, but accepts a newly approved current replacement", async function () {
    const s = await fixture();
    await s.approve(s.a, s.b);
    await s.hub.setAdmin(s.a.address, false);
    await expect(s.consume(s.witness(s.a, s.b))).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentQuorumUnavailable"
    );
    await s.consent.connect(s.a).getFunction("revoke")();
    await s.approve(s.c);
    await s.consume(s.witness(s.b, s.c));
  });

  it("invalidates an old approval after Admin removal/readdition until explicit fresh consent", async function () {
    const s = await fixture();
    await s.approve(s.a, s.b);
    const oldNonce = await s.consent.approvalRoleNonce(s.a.address);
    await s.hub.setAdmin(s.a.address, false);
    await s.hub.setAdmin(s.a.address, true);
    expect(await s.hub.adminRoleNonce(s.a.address)).not.to.equal(oldNonce);
    await expect(s.consume(s.witness(s.a, s.b))).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentQuorumUnavailable"
    );
    await s.approve(s.a);
    await s.consume(s.witness(s.a, s.b));
  });

  it("fails closed if a supplied Hub changes its threshold after deployment", async function () {
    const s = await fixture();
    await s.approve(s.a, s.b);
    await s.hub.setAdminApprovalThreshold(1n);
    await expect(s.consume(s.witness(s.a, s.b))).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentUnavailable"
    );
    await expect(
      s.consent.connect(s.c).getFunction("approve")()
    ).to.be.revertedWithCustomError(s.consent, "CommunityConsentUnavailable");
  });

  for (const status of [1, 2]) {
    it(`blocks approval/consumption for non-active Community status ${status}, but allows revocation`, async function () {
      const s = await fixture();
      await s.approve(s.a, s.b);
      await s.hub.setCommunityStatus(status);
      await expect(
        s.consume(s.witness(s.a, s.b))
      ).to.be.revertedWithCustomError(s.consent, "CommunityConsentUnavailable");
      await expect(
        s.consent.connect(s.c).getFunction("approve")()
      ).to.be.revertedWithCustomError(s.consent, "CommunityConsentUnavailable");
      await s.consent.connect(s.a).getFunction("revoke")();
      expect(await s.consent.approved(s.a.address)).to.equal(false);
    });
  }

  it("expires exactly at the fixed deadline, without auto-consumption", async function () {
    const s = await fixture();
    await s.approve(s.a, s.b);
    await s.networkHelpers.time.increaseTo(s.expires);
    await expect(s.consume(s.witness(s.a, s.b))).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentExpired"
    );
    await expect(
      s.consent.connect(s.c).getFunction("approve")()
    ).to.be.revertedWithCustomError(s.consent, "CommunityConsentExpired");
    expect(await s.consent.consumed()).to.equal(false);
    await s.consent.connect(s.a).getFunction("revoke")();
  });

  it("does not replay approvals into another consent contract or changed request commitment", async function () {
    const s = await fixture();
    await s.approve(s.a, s.b);
    for (const args of [
      s.args,
      [
        s.args[0],
        s.args[1],
        s.ethers.id("different request"),
        s.cutoff,
        s.expires,
      ],
    ]) {
      const other = await s.ethers.deployContract(
        "SponsoredCommunityConsent",
        args
      );
      expect(await other.consentHash()).not.to.equal(
        await s.consent.consentHash()
      );
      await expect(
        other.connect(s.consumer).getFunction("consume")(s.witness(s.a, s.b))
      ).to.be.revertedWithCustomError(
        other,
        "CommunityConsentQuorumUnavailable"
      );
    }
    await s.consume(s.witness(s.a, s.b));
  });

  it("rejects malformed configuration and unsupported Admin thresholds", async function () {
    const s = await fixture();
    for (const [index, value] of [
      [0, s.ethers.ZeroAddress],
      [1, s.ethers.ZeroAddress],
      [2, s.ethers.ZeroHash],
      [3, 2n ** 256n - 1n],
      [4, 1n],
      [4, s.expires + 91n * 86400n],
    ] as const) {
      const args = [...s.args];
      args[index] = value;
      await expect(
        s.ethers.deployContract("SponsoredCommunityConsent", args)
      ).to.be.revertedWithCustomError(s.consent, "InvalidCommunityConsent");
    }
    for (const threshold of [0n, 65n]) {
      await s.hub.setAdminApprovalThreshold(threshold);
      await expect(
        s.ethers.deployContract("SponsoredCommunityConsent", s.args)
      ).to.be.revertedWithCustomError(s.consent, "InvalidCommunityConsent");
    }
    await s.hub.setAdminApprovalThreshold(2n);
    await s.hub.setCommunityStatus(1);
    await expect(
      s.ethers.deployContract("SponsoredCommunityConsent", s.args)
    ).to.be.revertedWithCustomError(s.consent, "InvalidCommunityConsent");
  });

  it("supports the technical upper bound without confusing it with Member voting quorum", async function () {
    const s = await fixture(64n);
    expect(await s.consent.requiredApprovals()).to.equal(64n);
    await s.approve(s.a, s.b, s.c);
    await expect(
      s.consume(s.witness(s.a, s.b, s.c))
    ).to.be.revertedWithCustomError(
      s.consent,
      "CommunityConsentQuorumUnavailable"
    );
    expect(await s.consent.consumed()).to.equal(false);
  });

  it("uses the Community's Admin threshold, not the separate minimum of three Member votes", async function () {
    const s = await fixture(1n);
    await s.approve(s.a);
    await s.consume([s.a.address]);
    expect(await s.consent.consumed()).to.equal(true);
  });

  it("consumes the full bounded witness of 64 distinct current approved Admins", async function () {
    const s = await fixture(64n);
    const addresses: string[] = [];
    for (let i = 0; i < 64; i++) {
      const address = s.ethers.getAddress(s.ethers.toBeHex(0x1000 + i, 20));
      await s.hub.setAdmin(address, true);
      await s.networkHelpers.impersonateAccount(address);
      await s.networkHelpers.setBalance(address, 10n ** 18n);
      const admin = await s.ethers.getSigner(address);
      await s.consent.connect(admin).getFunction("approve")();
      await s.networkHelpers.stopImpersonatingAccount(address);
      addresses.push(address);
    }
    const receipt = await (await s.consume(addresses)).wait();
    expect(await s.consent.consumed()).to.equal(true);
    expect(receipt!.gasUsed).to.be.lessThan(1_000_000n);
  });

  it("keeps all events in its interface and exposes no token withdrawal or arbitrary execution", async function () {
    const s = await fixture();
    const surface = new s.ethers.Interface(
      (await hre.artifacts.readArtifact("ISponsoredCommunityConsent")).abi
    );
    const events = (iface: typeof surface) =>
      iface.fragments
        .filter((fragment) => fragment.type === "event")
        .map((fragment) => fragment.format("full"))
        .sort();
    expect(events(s.consent.interface)).to.deep.equal(events(surface));
    const writers: string[] = [];
    s.consent.interface.forEachFunction((fn) => {
      if (!["view", "pure"].includes(fn.stateMutability)) writers.push(fn.name);
    });
    expect(writers.sort()).to.deep.equal(["approve", "consume", "revoke"]);
    const artifact = await hre.artifacts.readArtifact(
      "SponsoredCommunityConsent"
    );
    expect((artifact.deployedBytecode.length - 2) / 2).to.be.lessThan(24576);
  });
});
