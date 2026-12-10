import hre from "hardhat";
import "@nomicfoundation/hardhat-ethers";
import { runV4Rollout } from "./rollout-v4.mjs";

async function main() {
  const { ethers } = await hre.network.getOrCreate();
  await runV4Rollout(ethers.provider, async () => {
    const [signer] = await ethers.getSigners();
    if (!signer) throw new Error("No configured deployment signer");
    return signer;
  });
}

main().catch((error) => {
  console.error(error.shortMessage ?? error.message);
  process.exitCode = 1;
});
