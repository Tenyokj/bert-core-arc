import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

export const sha256 = (value) =>
  createHash("sha256").update(value).digest("hex");
export const findingFingerprint = (finding) =>
  sha256(
    JSON.stringify([
      finding.check,
      finding.impact,
      finding.confidence,
      finding.description,
    ])
  );

function localPath(root, relative) {
  if (
    typeof relative !== "string" ||
    path.isAbsolute(relative) ||
    relative.split(/[\\/]/).includes("..")
  ) {
    throw new Error(`Unsafe source path: ${relative}`);
  }
  return path.join(root, relative);
}

export function readSourceHashes(root, names) {
  return Object.fromEntries(
    names.map((name) => [name, sha256(fs.readFileSync(localPath(root, name)))])
  );
}

// Review covers local import dependencies too: a changed guard must invalidate the review.
export function collectSourceHashes(root, roots) {
  const found = new Set();
  function visit(name) {
    if (found.has(name)) return;
    const source = fs.readFileSync(localPath(root, name), "utf8");
    found.add(name);
    if (!name.endsWith(".sol")) return;
    const imports =
      /import\s+(?:(?:\{[^}]*\}|\*\s+as\s+\w+|\w+)\s+from\s+)?["']([^"']+)["']\s*;/g;
    for (const match of source.matchAll(imports)) {
      const imported = match[1].startsWith(".")
        ? path.posix.normalize(
            path.posix.join(path.posix.dirname(name), match[1])
          )
        : `node_modules/${match[1]}`;
      visit(imported);
    }
  }
  roots.forEach(visit);
  return readSourceHashes(root, [...found].sort());
}

export function assessHighReport(report, baseline, sourceHashes) {
  const errors = [];
  const counts = {};
  const reviewed = [];
  if (
    !report ||
    report.success !== true ||
    report.error ||
    !Array.isArray(report.results?.detectors)
  ) {
    return {
      errors: ["Missing or unsuccessful Slither analysis"],
      counts,
      reviewed,
    };
  }
  if (
    baseline?.schemaVersion !== 1 ||
    !baseline.findings?.length ||
    !Object.keys(baseline.sourceSha256 ?? {}).length
  ) {
    return { errors: ["Invalid or empty review baseline"], counts, reviewed };
  }
  const groups = new Map(
    (baseline.groups ?? []).map((group) => [group.id, group])
  );
  const expected = new Map();
  for (const finding of baseline.findings) {
    const group = groups.get(finding.group);
    if (
      expected.has(finding.id) ||
      !group ||
      !group.rationale ||
      !group.evidence?.length ||
      !group.evidence.every(
        (reference) =>
          typeof reference === "string" &&
          baseline.sourceSha256[reference.split("#")[0]]
      ) ||
      !["reviewed-with-assumptions", "privileged-trust-boundary"].includes(
        group.status
      ) ||
      finding.impact !== "High"
    ) {
      errors.push(`Invalid/unreviewed baseline entry: ${finding.id}`);
    }
    expected.set(finding.id, finding);
  }
  for (const [name, hash] of Object.entries(baseline.sourceSha256)) {
    if (!/^[a-f0-9]{64}$/.test(hash) || sourceHashes[name] !== hash) {
      errors.push(`Review invalidated by changed/missing source: ${name}`);
    }
  }

  const seen = new Set();
  const presentHigh = new Set();
  for (const finding of report.results.detectors) {
    if (
      !finding ||
      typeof finding.id !== "string" ||
      !finding.check ||
      typeof finding.description !== "string" ||
      ![
        "High",
        "Medium",
        "Low",
        "Informational",
        "Optimization",
        "Critical",
      ].includes(finding.impact)
    ) {
      errors.push("Malformed detector result");
      continue;
    }
    counts[finding.impact] = (counts[finding.impact] ?? 0) + 1;
    if (seen.has(finding.id))
      errors.push(`Duplicate detector identity: ${finding.id}`);
    seen.add(finding.id);
    if (finding.impact === "Critical") {
      errors.push(`Critical finding always blocks: ${finding.id}`);
      continue;
    }
    if (finding.impact !== "High") continue;
    presentHigh.add(finding.id);
    const entry = expected.get(finding.id);
    if (!entry || entry.fingerprint !== findingFingerprint(finding)) {
      errors.push(
        `New or changed High requires review: ${finding.check} ${finding.id}`
      );
    } else {
      reviewed.push({ id: finding.id, group: entry.group });
    }
  }
  for (const id of expected.keys()) {
    if (!presentHigh.has(id))
      errors.push(
        `Reviewed High missing/changed: ${id}; review the delta, do not auto-refresh`
      );
  }
  return { errors, counts, reviewed };
}
