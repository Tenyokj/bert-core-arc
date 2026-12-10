import { expect, hre } from "../setup.js";

describe("New snapshot deployer birth records (not Community certification)", function () {
  async function fixture() {
    const { ethers } = await hre.network.getOrCreate();
    const [caller, hub, treasury, verifier, admin, validator, other] =
      await ethers.getSigners();
    const deployer = await ethers.deployContract(
      "CommunityMembershipSnapshotModuleDeployer"
    );
    const args = [
      hub.address,
      treasury.address,
      verifier.address,
      25n,
      10n,
      1n,
      [admin.address],
      [validator.address],
    ];
    const hash = (values: any[]) =>
      ethers.keccak256(
        ethers.AbiCoder.defaultAbiCoder().encode(
          [
            "address",
            "address",
            "address",
            "uint256",
            "uint256",
            "uint256",
            "address[]",
            "address[]",
          ],
          values
        )
      );
    return {
      ethers,
      caller,
      hub,
      admin,
      validator,
      other,
      deployer,
      args,
      hash,
    };
  }

  it("records the complete constructor hash only after an actual successful deployment", async function () {
    const s = await fixture();
    const predicted = await s.deployer.deploy.staticCall(...s.args);
    expect(await s.deployer.deploymentHash(predicted)).to.equal(
      s.ethers.ZeroHash
    );

    await expect(s.deployer.deploy(...s.args))
      .to.emit(s.deployer, "SnapshotMembershipDeployed")
      .withArgs(predicted, s.hub.address, s.caller.address, s.hash(s.args));
    expect(await s.deployer.deploymentHash(predicted)).to.equal(s.hash(s.args));
    const module = await s.ethers.getContractAt(
      "CommunityMembershipSnapshotModule",
      predicted
    );
    expect(await module.hub()).to.equal(s.hub.address);
    expect(await module.entryStakeUSDC()).to.equal(25n);
  });

  it("does not import direct deployments or modules born through another deployer", async function () {
    const s = await fixture();
    const direct = await s.ethers.deployContract(
      "CommunityMembershipSnapshotModule",
      s.args
    );
    const otherDeployer = await s.ethers.deployContract(
      "CommunityMembershipSnapshotModuleDeployer"
    );
    const otherModule = await otherDeployer.deploy.staticCall(...s.args);
    await otherDeployer.deploy(...s.args);
    expect(await s.deployer.deploymentHash(await direct.getAddress())).to.equal(
      s.ethers.ZeroHash
    );
    expect(await s.deployer.deploymentHash(otherModule)).to.equal(
      s.ethers.ZeroHash
    );
    expect(await otherDeployer.deploymentHash(otherModule)).to.equal(
      s.hash(s.args)
    );

    const names: string[] = [];
    s.deployer.interface.forEachFunction((fn) => names.push(fn.name));
    expect(names.sort()).to.deep.equal(["deploy", "deploymentHash"]);
  });

  it("leaves no birth record or module code after a constructor failure", async function () {
    const s = await fixture();
    const predicted = await s.deployer.deploy.staticCall(...s.args);
    const invalid = [...s.args];
    invalid[6] = [];
    const moduleFactory = await s.ethers.getContractFactory(
      "CommunityMembershipSnapshotModule"
    );
    await expect(s.deployer.deploy(...invalid))
      .to.be.revertedWithCustomError(moduleFactory, "InvalidCommunityConfig")
      .withArgs("initialAdmins");
    expect(await s.deployer.deploymentHash(predicted)).to.equal(
      s.ethers.ZeroHash
    );
    expect(await s.ethers.provider.getCode(predicted)).to.equal("0x");
    expect(await s.deployer.deploy.staticCall(...s.args)).to.equal(predicted);
  });

  it("remains permissionless and records changed inputs without endorsing a Hub or caller", async function () {
    const s = await fixture();
    const changed = [...s.args];
    changed[3] = 26n;
    const deploy = s.deployer.connect(s.other).getFunction("deploy");
    const predicted = await deploy.staticCall(...changed);
    await expect(deploy(...changed))
      .to.emit(s.deployer, "SnapshotMembershipDeployed")
      .withArgs(predicted, s.hub.address, s.other.address, s.hash(changed));
    expect(await s.deployer.deploymentHash(predicted)).not.to.equal(
      s.hash(s.args)
    );
    expect(await s.deployer.deploymentHash(predicted)).to.equal(
      s.hash(changed)
    );
  });
});
