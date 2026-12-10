import type { HardhatUserConfig } from "hardhat/config";
import base from "./hardhat.config.js";

// Reuse deployment compiler settings, never instrument or overwrite the active
// coverage artifacts. No network or signer is needed for this compile-only job.
const config: HardhatUserConfig = {
  solidity: base.solidity,
  paths: {
    ...base.paths,
    artifacts: ".artifacts-deployment-size",
    cache: ".cache-deployment-size",
  },
};

export default config;
