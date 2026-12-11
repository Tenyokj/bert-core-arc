import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  assessHighReport,
  findingFingerprint,
  collectSourceHashes,
  sha256,
} from "./lib/slither-high.mjs";

function fixture() {
  const finding = {
    id: "a".repeat(64),
    check: "reentrancy-balance",
    impact: "High",
    confidence: "Medium",
    description: "guarded transfer",
  };
  const sourceHashes = {
    "contracts/Guard.sol": sha256("guard source"),
    "test/Guard.ts": sha256("callback test"),
  };
  const baseline = {
    schemaVersion: 1,
    sourceSha256: sourceHashes,
    groups: [
      {
        id: "H1",
        status: "reviewed-with-assumptions",
        rationale: "guard and fixed payee",
        evidence: ["test/Guard.ts#callback regression"],
      },
    ],
    findings: [
      {
        id: finding.id,
        impact: "High",
        group: "H1",
        fingerprint: findingFingerprint(finding),
      },
    ],
  };
  return {
    report: { success: true, error: null, results: { detectors: [finding] } },
    baseline,
    sourceHashes,
  };
}

test("passes reviewed exact High without deleting it from the output", () => {
  const f = fixture();
  const r = assessHighReport(f.report, f.baseline, f.sourceHashes);
  assert.deepEqual(r.errors, []);
  assert.equal(r.counts.High, 1);
  assert.equal(r.reviewed.length, 1);
});

test("blocks new High, even of the same reviewed detector category", () => {
  const f = fixture();
  f.report.results.detectors.push({
    ...f.report.results.detectors[0],
    id: "b".repeat(64),
  });
  assert.match(
    assessHighReport(f.report, f.baseline, f.sourceHashes).errors.join(),
    /New or changed High/
  );
});

for (const field of ["description", "check", "confidence"]) {
  test(`blocks changed ${field} even when the detector identity is reused`, () => {
    const f = fixture();
    f.report.results.detectors[0][field] = "changed";
    assert.ok(
      assessHighReport(f.report, f.baseline, f.sourceHashes).errors.length
    );
  });
}

test("blocks changed or missing source and guard dependencies", () => {
  const f = fixture();
  assert.ok(assessHighReport(f.report, f.baseline, {}).errors.length);
  assert.ok(
    assessHighReport(f.report, f.baseline, {
      "contracts/Guard.sol": sha256("changed guard"),
    }).errors.length
  );
});

test("blocks unsuccessful, empty, missing and malformed reports", () => {
  const f = fixture();
  for (const report of [
    null,
    {},
    { success: false },
    { ...f.report, error: "analysis failed" },
    { ...f.report, results: { detectors: [] } },
    { ...f.report, results: { detectors: [null] } },
  ]) {
    assert.ok(
      assessHighReport(report, f.baseline, f.sourceHashes).errors.length
    );
  }
});

test("blocks disappeared, downgraded and duplicate High until explicitly reviewed", () => {
  const f = fixture();
  const original = structuredClone(f.report);
  f.report.results.detectors[0].impact = "Medium";
  assert.ok(
    assessHighReport(f.report, f.baseline, f.sourceHashes).errors.length
  );
  original.results.detectors.push(original.results.detectors[0]);
  assert.ok(
    assessHighReport(original, f.baseline, f.sourceHashes).errors.length
  );
});

test("Critical always blocks and non-High remain visible but not security-cleared", () => {
  const f = fixture();
  f.report.results.detectors.push({
    ...f.report.results.detectors[0],
    id: "b".repeat(64),
    impact: "Medium",
  });
  let r = assessHighReport(f.report, f.baseline, f.sourceHashes);
  assert.deepEqual(r.errors, []);
  assert.equal(r.counts.Medium, 1);
  f.report.results.detectors[1].impact = "Critical";
  assert.match(
    assessHighReport(f.report, f.baseline, f.sourceHashes).errors.join(),
    /Critical/
  );
});

test("rejects empty baselines and unresolved review statuses", () => {
  const f = fixture();
  assert.ok(assessHighReport(f.report, {}, f.sourceHashes).errors.length);
  f.baseline.groups[0].status = "open";
  assert.ok(
    assessHighReport(f.report, f.baseline, f.sourceHashes).errors.length
  );
});

test("hashes imported local and package guard sources, not just the entry contract", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "bert-high-gate-test-"));
  try {
    fs.mkdirSync(path.join(root, "contracts"));
    fs.mkdirSync(path.join(root, "node_modules/pkg"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "contracts/Entry.sol"),
      'import {Guard} from "./Guard.sol"; import "pkg/Lib.sol";'
    );
    fs.writeFileSync(path.join(root, "contracts/Guard.sol"), "guard");
    fs.writeFileSync(path.join(root, "node_modules/pkg/Lib.sol"), "library");
    assert.deepEqual(
      Object.keys(collectSourceHashes(root, ["contracts/Entry.sol"])),
      ["contracts/Entry.sol", "contracts/Guard.sol", "node_modules/pkg/Lib.sol"]
    );
    assert.throws(
      () => collectSourceHashes(root, ["../escape.sol"]),
      /Unsafe source path/
    );
  } finally {
    fs.rmSync(root, { recursive: true });
  }
});
