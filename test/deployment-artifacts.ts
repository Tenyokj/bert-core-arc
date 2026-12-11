import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import assert from "node:assert/strict";
import { hre } from "./setup.js";

let compiled = false;

// Instrumented bytecode measures the test harness, not a deployable release.
// Still run every size assertion: obtain a fresh isolated uninstrumented build.
export async function deploymentArtifact(name: string) {
  const active = await hre.artifacts.readArtifact(name);
  if (!hre.globalOptions.coverage) return active;

  if (!compiled) {
    const packagePath = fileURLToPath(
      import.meta.resolve("hardhat/package.json")
    );
    const cli = path.join(path.dirname(packagePath), "dist/src/cli.js");
    // Mocha exports CLI globals as HARDHAT_* variables, including coverage.
    // A child compile must not inherit that instrumentation or a selected network.
    const env = Object.fromEntries(
      Object.entries(process.env).filter(([key]) => !key.startsWith("HARDHAT_"))
    );
    // Cached build-info can retain unrelated old compiler inputs after a
    // comment/source-only change. Provenance checks need a fresh whole build.
    execFileSync(
      process.execPath,
      [cli, "clean", "--config", "hardhat.deployment-size.config.ts"],
      {
        cwd: hre.config.paths.root,
        stdio: "pipe",
        timeout: 120_000,
        env: { ...env, HARDHAT_COVERAGE: "false" },
      }
    );
    execFileSync(
      process.execPath,
      [cli, "compile", "--config", "hardhat.deployment-size.config.ts"],
      {
        cwd: hre.config.paths.root,
        stdio: "pipe",
        timeout: 120_000,
        env: { ...env, HARDHAT_COVERAGE: "false" },
      }
    );
    compiled = true;
  }

  const file = path.join(
    hre.config.paths.root,
    ".artifacts-deployment-size",
    active.sourceName,
    `${active.contractName}.json`
  );
  const artifact = JSON.parse(readFileSync(file, "utf8"));
  const build = JSON.parse(
    readFileSync(
      path.join(
        hre.config.paths.root,
        ".artifacts-deployment-size/build-info",
        `${artifact.buildInfoId}.json`
      ),
      "utf8"
    )
  );
  assert(
    !Object.values(build.input.sources).some((source: any) =>
      source.content.includes("__NomicFoundationCoverage")
    ),
    "Deployment-size artifacts must not contain coverage instrumentation"
  );
  assert.deepEqual(
    artifact.abi,
    active.abi,
    "Coverage and deployment ABI diverged"
  );
  return artifact;
}
