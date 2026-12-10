import { expect, hre } from "../setup.js";

describe("Community origin immutable code containers", function () {
  it("rejects empty or oversized payloads even when coverage lifts network size limits", async function () {
    const { ethers } = await hre.network.getOrCreate();
    const factory = await ethers.getContractFactory("CommunityHubCreationCode");
    for (const payload of ["0x", `0x${"60".repeat(24_576)}`]) {
      await expect(factory.deploy(payload)).to.be.revertedWithCustomError(
        factory,
        "InvalidCommunityOrigin"
      );
    }
  });

  it("stores exact byte slices across word boundaries and the full EIP-170 payload boundary", async function () {
    const { ethers } = await hre.network.getOrCreate();
    const [caller] = await ethers.getSigners();
    for (const length of [1, 31, 32, 33, 24_574, 24_575]) {
      const payload = `0x${Array.from({ length }, (_, i) =>
        (i % 256).toString(16).padStart(2, "0")
      ).join("")}`;
      const container = await ethers.deployContract(
        "CommunityHubCreationCode",
        [payload]
      );
      const address = await container.getAddress();
      const expected = `0x00${payload.slice(2)}`;
      expect(await ethers.provider.getCode(address)).to.equal(expected);
      expect((expected.length - 2) / 2).to.be.at.most(24_576);
      await (
        await caller.sendTransaction({ to: address, data: "0xffffffff" })
      ).wait();
      expect(await ethers.provider.getCode(address)).to.equal(expected);
    }
  });
});
