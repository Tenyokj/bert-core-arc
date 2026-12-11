import { expect, hre } from "../setup.js";

describe("V4 structure and pre-refactor public ABI", function () {
  it("preserves the original kernel and Jury function/event/error ABI", async function () {
    const { ethers } = await hre.network.getOrCreate();
    const baselines = {
      SponsoredMilestoneEscrow: "0x8e31e0433dedd7fd8ccfaa2e1fb7d8ebdd18b2054225407cff5790224f313a81",
      SponsoredJuryPolicy: "0x065a6ba6d60df182577d88b7a202db1b644d53409c7f49602dc7338f5850630d",
    };

    for (const [name, baseline] of Object.entries(baselines)) {
      const { abi } = await hre.artifacts.readArtifact(name);
      const surface = new ethers.Interface(abi).fragments
        .filter(fragment => fragment.type !== "constructor")
        .map(fragment => fragment.format("full"))
        .sort();

      expect(ethers.keccak256(ethers.toUtf8Bytes(JSON.stringify(surface))), name).to.equal(baseline);
    }
  });

  it("keeps V4 indexer events in the corresponding implemented interfaces", async function () {
    const { ethers } = await hre.network.getOrCreate();
    for (const name of ["SponsoredMilestoneEscrow", "SponsoredJuryPolicy", "SponsoredRequest", "SponsoredRequestRegistry"]) {
      const implementation = new ethers.Interface((await hre.artifacts.readArtifact(name)).abi);
      const surface = new ethers.Interface((await hre.artifacts.readArtifact(`I${name}`)).abi);
      const events = (iface: typeof surface) => iface.fragments
        .filter(fragment => fragment.type === "event")
        .map(fragment => fragment.format("full"))
        .sort();

      expect(events(implementation), name).to.deep.equal(events(surface));
    }
  });
});
