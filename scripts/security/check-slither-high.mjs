import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { assessHighReport, readSourceHashes } from "./lib/slither-high.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const baselinePath = path.join(
  root,
  "docs/security-reports/slither-high-baseline-2026-12-02.json"
);

function command(program, args, allowed = [0]) {
  const result = spawnSync(program, args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  if (result.error || result.signal || !allowed.includes(result.status)) {
    throw new Error(
      `${program} failed: ${
        result.error?.message ?? result.signal ?? result.status
      }\n${result.stderr ?? ""}`
    );
  }
  return result;
}

export function main(args = process.argv.slice(2)) {
  if (args.length && (args.length !== 2 || args[0] !== "--report")) {
    throw new Error(
      "Usage: node scripts/security/check-slither-high.mjs [--report /path/to/slither.json]"
    );
  }
  const baseline = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
  let reportPath;
  if (args.length) {
    reportPath = path.resolve(args[1]);
    console.log(
      "Checking a supplied report; this mode does NOT rerun Slither."
    );
  } else {
    const binary = process.env.SLITHER_BIN || "slither";
    const version = command(binary, ["--version"]).stdout.trim();
    if (version !== baseline.slitherVersion)
      throw new Error(
        `Review needs Slither ${baseline.slitherVersion}, found ${version}`
      );
    console.log(
      "Clean compiling before Slither (no detector exclusion or suppression database)."
    );
    command("npx", ["hardhat", "clean"]);
    command("npx", ["hardhat", "compile"]);
    reportPath = path.join(
      fs.mkdtempSync(path.join(os.tmpdir(), "bert-slither-high-")),
      "slither.json"
    );
    command(
      binary,
      [
        ".",
        "--ignore-compile",
        "--filter-paths",
        "node_modules|test|legacy|contracts/Mocks",
        "--json",
        reportPath,
      ],
      [0, 255]
    );
  }
  const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  const hashes = readSourceHashes(root, Object.keys(baseline.sourceSha256));
  const result = assessHighReport(report, baseline, hashes);
  console.log(
    JSON.stringify(
      {
        report: reportPath,
        counts: result.counts,
        reviewedHigh: result.reviewed.length,
        errors: result.errors,
      },
      null,
      2
    )
  );
  console.log(
    "High-only review gate: Medium/Low/Informational are NOT cleared by a passing result. Not an independent audit."
  );
  if (result.errors.length) process.exitCode = 1;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
