import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const date = process.argv[2], check = process.argv.includes("--check");
assert(/^\d{4}-\d{2}-\d{2}$/.test(date ?? ""), "Pass candidate date YYYY-MM-DD");
const output = `release-config/v4-pr-candidate-${date}.json`;
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const git = (cwd, args) => execFileSync("git", args, { cwd, encoding: "utf8" });
const repositories = {};
assert.match(fs.readFileSync(path.resolve(root, "../bert-landing-preview/src/lib/v4-release-manifest.ts"), "utf8"), /export const v4ArcRelease: unknown = null;/, "This predeployment PR freeze requires public writes OFF");
for (const [name, directory, allowed] of [
  ["core", root, /^(contracts\/|docs\/|test\/|scripts\/|release-config\/|README\.md$|package(?:-lock)?\.json$|\.gitignore$|hardhat\.deployment-size\.config\.ts$)/],
  ["frontend", path.resolve(root, "../bert-landing-preview"), /^(src\/|public\/docs\/|scripts\/|subgraph-v4\/|subgraph\/(?:package(?:-lock)?\.json$|scripts\/toolchain-security\.test\.mjs$)|README\.md$|DEPENDENCY-SECURITY\.md$|V4-CLIENT-INTEGRATION\.md$|\.env\.example$|\.gitignore$|next\.config\.ts$|tsconfig\.json$|package(?:-lock)?\.json$)/],
  ["console", path.resolve(root, "../bert-console"), /^(src\/|scripts\/|README\.md$|\.env\.example$|package(?:-lock)?\.json$)/],
]) {
  const changed = git(directory, ["diff", "HEAD", "--name-only", "-z"]);
  const untracked = git(directory, ["ls-files", "--others", "--exclude-standard", "-z"]);
  const names = [...new Set(`${changed}${untracked}`.split("\0").filter(Boolean))].sort();
  const files = {}, excluded = [];
  for (const relative of names) {
    if (path.basename(relative) === ".DS_Store") { excluded.push(relative); continue; }
    if (name === "core" && relative === output) continue;
    assert(allowed.test(relative), `Review unexpected candidate path: ${name}/${relative}`);
    assert(!relative.split("/").some((part) => part === ".." || part === "node_modules" || part === ".git"), `Unsafe candidate path: ${relative}`);
    const basename = path.basename(relative);
    assert(!/^\.env(?:\.|$)/.test(basename) || basename === ".env.example", `Private env is not a PR input: ${relative}`);
    assert(!/\.(?:pem|key|p12|pfx)$/i.test(basename), `Private key container is not a PR input: ${relative}`);
    const filename = path.join(directory, relative);
    const stat = fs.lstatSync(filename, { throwIfNoEntry: false });
    if (!stat) { files[relative] = { deleted: true }; continue; }
    assert(stat.isFile() && !stat.isSymbolicLink(), `Machine-local symlink/directory is not a PR input: ${name}/${relative}`);
    files[relative] = { sha256: sha256(fs.readFileSync(filename)), bytes: stat.size };
  }
  repositories[name] = { branch: git(directory, ["branch", "--show-current"]).trim(), baseCommit: git(directory, ["rev-parse", "HEAD"]).trim(), files, excluded };
}
const candidate = {
  schemaVersion: 1, date, status: "local-candidate-not-public-release", repositories,
  publicManifestInstalled: false, publicTransactionsSent: false,
  note: "Worktree file commitments, not signed deployment evidence or permission to push/merge/deploy. Recheck before staging; commit only enumerated files plus this manifest, never machine-local exclusions. Dependency findings remain open in the final acceptance report.",
};
const filename = path.join(root, output);
if (check) assert.deepEqual(candidate, JSON.parse(fs.readFileSync(filename, "utf8")), "Candidate changed after freeze; review and regenerate before publication");
else fs.writeFileSync(filename, `${JSON.stringify(candidate, null, 2)}\n`);
console.log(JSON.stringify({ output, check, files: Object.fromEntries(Object.entries(repositories).map(([name, value]) => [name, Object.keys(value.files).length])) }, null, 2));
