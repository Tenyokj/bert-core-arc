import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const sourceRoot = "contracts/BERT/";
const destination = "contracts/BERT/docs_contracts";
const check = process.argv.includes("--check");
const hash = (value) => crypto.createHash("sha256").update(value).digest("hex");
const walk = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) => {
  const file = `${dir}/${entry.name}`;
  return entry.isDirectory() ? walk(file) : file.endsWith(".sol") ? [file] : [];
});
const files = walk(sourceRoot.slice(0, -1)).sort();
const builds = fs.readdirSync(path.join(root, "artifacts/build-info"))
  .filter((name) => name.endsWith(".json") && !name.endsWith(".output.json"))
  .map((name) => {
    const input = JSON.parse(fs.readFileSync(path.join(root, "artifacts/build-info", name)));
    const output = JSON.parse(fs.readFileSync(path.join(root, "artifacts/build-info", name.replace(/\.json$/, ".output.json"))));
    const normalize = (entries) => Object.fromEntries(Object.entries(entries).map(([key, value]) => [key.replace(/^project\//, ""), value]));
    return { input: { sources: normalize(input.input.sources) }, output: { sources: normalize(output.output.sources), contracts: normalize(output.output.contracts) } };
  });
function docPath(file) {
  const local = file.slice(sourceRoot.length).replace(/\.sol$/, ".md");
  return `${destination}/${/^(V3|V4)\//.test(local) ? local : `V2/${local}`}`;
}
const relative = (from, to) => path.relative(path.dirname(from), to).split(path.sep).join("/");
const comment = (node) => typeof node.documentation === "string" ? node.documentation.trim() : node.documentation?.text?.trim() || "";
const code = (source, node) => {
  const [offset, length] = node.src.split(":").map(Number);
  return Buffer.from(source).subarray(offset, offset + length).toString();
};
let changes = 0;
function emit(file, content) {
  const target = path.join(root, file);
  if (fs.existsSync(target) && fs.readFileSync(target, "utf8") === content) return;
  if (check) throw new Error(`Contract reference is stale: ${file}. Compile, then regenerate.`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
  changes++;
}
const manifest = [];
for (const file of files) {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  const build = builds.find((candidate) => candidate.input.sources[file]?.content === source && candidate.output.sources[file]?.ast);
  if (!build) throw new Error(`No exact compiler source/AST for ${file}. Run npm run compile first.`);
  const ast = build.output.sources[file].ast;
  const target = docPath(file);
  const v4 = file.includes("/V4/");
  const snapshot = /Snapshot|Origin|ICommunityAdminNonce/.test(file);
  const boundary = v4
    ? "V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause."
    : snapshot
      ? "Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively."
      : "Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.";
  const sections = [
    `# ${path.basename(file, ".sol")}`,
    `> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.`,
    `[Source](${relative(target, file)}) · [Reference index](${relative(target, `${destination}/README.md`)}) · [Release status](${relative(target, "docs/CURRENT-RELEASE.md")})`,
    `## Version And Trust Boundary\n\n${boundary}\n\nSource SHA-256: \`${hash(source)}\`. This fingerprint checks documentation freshness, not deployed runtime identity or security.`,
  ];
  const imports = ast.nodes.filter((node) => node.nodeType === "ImportDirective");
  if (imports.length) sections.push(`## Dependencies\n\n${imports.map((node) => node.absolutePath?.replace(/^project\//, "").startsWith(sourceRoot)
    ? `- [${node.absolutePath.replace(/^project\//, "").slice(sourceRoot.length)}](${relative(target, docPath(node.absolutePath.replace(/^project\//, "")))})`
    : `- \`${node.file}\` (external dependency; see the pinned lockfile).`).join("\n")}`);
  for (const declaration of ast.nodes.filter((node) => node.nodeType !== "ImportDirective" && node.nodeType !== "PragmaDirective")) {
    if (declaration.nodeType !== "ContractDefinition") {
      sections.push(`## ${declaration.name || declaration.nodeType}\n\n${comment(declaration)}\n\n\`\`\`solidity\n${code(source, declaration)}\n\`\`\``);
      continue;
    }
    const parents = declaration.baseContracts.map((base) => base.baseName.name || base.baseName.namePath);
    sections.push(`## ${declaration.name}\n\nKind: **${declaration.abstract ? "abstract " : ""}${declaration.contractKind}**.${parents.length ? ` Inherits: ${parents.map((name) => `\`${name}\``).join(", ")}.` : ""}\n\n${comment(declaration) || "No declaration-level NatSpec is present; inspect the linked implementation and integration documentation."}`);
    for (const node of declaration.nodes) {
      if (node.nodeType === "VariableDeclaration") {
        sections.push(`### State: \`${node.name}\`\n\n\`\`\`solidity\n${code(source, node)}\n\`\`\`\n\n${comment(node) || `Visibility: ${node.visibility}. No field-level NatSpec is present.`}`);
      } else if (["FunctionDefinition", "ModifierDefinition", "EventDefinition", "ErrorDefinition", "StructDefinition", "EnumDefinition"].includes(node.nodeType)) {
        const full = code(source, node);
        const signature = node.body ? full.slice(0, full.indexOf("{" )).trim() + ";" : full;
        sections.push(`### ${node.nodeType.replace("Definition", "")}: \`${node.name || node.kind}\`\n\n\`\`\`solidity\n${signature}\n\`\`\`\n\n${comment(node) || "No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee."}`);
      }
    }
    const abi = build.output.contracts[file]?.[declaration.name]?.abi || [];
    const inherited = abi.filter((item) => item.type === "event" || item.type === "error");
    if (inherited.length) sections.push(`### Complete ABI Events And Errors\n\nIncludes inherited declarations; events are observable history, not proof that a later transfer has occurred.\n\n${inherited.map((item) => `- \`${item.type} ${item.name}(${item.inputs.map((input) => `${input.type}${input.indexed ? " indexed" : ""} ${input.name}`).join(", ")})\``).join("\n")}`);
  }
  emit(target, `${sections.join("\n\n")}\n`);
  manifest.push({ source: file, reference: target, sha256: hash(source) });
}
const index = [
  "# BERT Contract Reference",
  "This is the current **source** reference for every Solidity file under `contracts/BERT`, including interfaces, deployers, libraries, enums and custom errors. Mocks, third-party packages and historical build artifacts are deliberately excluded. V2 includes shared identity/roles/revenue infrastructure, not just funding contracts.",
  "## Start With The System",
  "- [Architecture](../../../docs/ARCHITECTURE.md)\n- [Current release / deployment boundary](../../../docs/CURRENT-RELEASE.md)\n- [Authority map](../../../docs/AUTHORITY-MAP.md)\n- [V2.4 revenue and custody](../../../docs/V2.4-PROTOCOL-REVENUE.md)\n- [V4 specification](../../../docs/V4-SPONSORED-REQUESTS-SPEC.md)",
  "## Reading This Reference",
  "Each page preserves the current NatSpec, exact function signatures/modifiers, state declarations, structs, enums, imports, and complete ABI events/errors. Private helpers are included. Missing NatSpec is marked explicitly, not filled with guessed behavior. Follow source links for function bodies, guards, state transitions and transfer order. An interface describes an API, not an independently deployed implementation. V2 proxy governance, immutable V3 generations, immutable V4 orders and external verification trust must not be conflated.",
  "## Keep It Current",
  "From Core: `npm run compile`, then `node scripts/docs/generate-contract-reference.mjs`. CI/local drift check: `node scripts/docs/generate-contract-reference.mjs --check`. Generation refuses compiler input that differs from the current source, including comments. A new source file without a matching build fails rather than disappearing from the index. This is documentation generation, not a fresh test, Slither run or independent audit.",
];
for (const layer of ["V2", "V3", "V4"]) {
  index.push(`## ${layer}\n\n${manifest.filter((entry) => entry.reference.startsWith(`${destination}/${layer}/`)).map((entry) => `- [${entry.source.slice(sourceRoot.length)}](${relative(`${destination}/README.md`, entry.reference)})`).join("\n")}`);
}
emit(`${destination}/README.md`, `${index.join("\n\n")}\n`);
emit(`${destination}/manifest.json`, `${JSON.stringify({ scope: sourceRoot, files: manifest }, null, 2)}\n`);
// Keep existing external links valid without maintaining a second stale description.
for (const name of fs.readdirSync(path.join(root, destination)).filter((name) => name.endsWith(".md") && name !== "README.md")) {
  const entry = manifest.find((entry) => path.basename(entry.reference) === name && entry.reference.includes("/V2/"));
  if (!entry) throw new Error(`Unknown legacy reference: ${name}`);
  emit(`${destination}/${name}`, `# ${name.slice(0, -3)}\n\nThis reference moved to the organized current-source catalogue.\n\n[Open the current contract reference](${relative(`${destination}/${name}`, entry.reference)}).\n\n[Browse all BERT contracts](README.md).\n`);
}
console.log(`${files.length} Solidity source references ${check ? "verified" : "generated"}; ${changes} files updated.`);
