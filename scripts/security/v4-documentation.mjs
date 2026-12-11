import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../../", import.meta.url));
const digest = (value) => createHash("sha256").update(value).digest("hex");

// Strings and compound operators are tokens: comments must not hide a code change.
export function solidityTokens(source) {
  const tokens = [];
  let i = 0;
  while (i < source.length) {
    if (/\s/.test(source[i])) {
      i++;
      continue;
    }
    if (source.startsWith("//", i)) {
      const end = source.indexOf("\n", i + 2);
      i = end < 0 ? source.length : end + 1;
      continue;
    }
    if (source.startsWith("/*", i)) {
      const end = source.indexOf("*/", i + 2);
      if (end < 0) throw new Error("Unclosed Solidity comment");
      i = end + 2;
      continue;
    }
    if (source[i] === '"' || source[i] === "'") {
      const start = i,
        quote = source[i++];
      let closed = false;
      while (i < source.length) {
        if (source[i] === "\\") {
          i += 2;
          continue;
        }
        if (source[i++] === quote) {
          closed = true;
          break;
        }
      }
      if (!closed) throw new Error("Unclosed Solidity string");
      tokens.push(source.slice(start, i));
      continue;
    }
    const token = source
      .slice(i)
      .match(
        /^(?:[A-Za-z_$][\w$]*|[0-9][\w.]*|<<=|>>=|\*\*|=>|:=|->|\+\+|--|<<|>>|&&|\|\||==|!=|<=|>=|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|.)/s
      )?.[0];
    if (!token) throw new Error("Cannot tokenize Solidity");
    tokens.push(token);
    i += token.length;
  }
  return tokens;
}

export function scopeFiles() {
  function walk(dir) {
    return fs
      .readdirSync(path.join(root, dir), { withFileTypes: true })
      .flatMap((entry) => {
        const name = `${dir}/${entry.name}`;
        return entry.isDirectory()
          ? walk(name)
          : name.endsWith(".sol")
          ? [name]
          : [];
      });
  }
  return [
    ...walk("contracts/BERT/V4"),
    "contracts/BERT/V3/modules/CommunityMembershipSnapshotModule.sol",
    "contracts/BERT/V3/modules/deployers/CommunityMembershipSnapshotModuleDeployer.sol",
    "contracts/BERT/V3/community/CommunitySnapshotHubDeployer.sol",
    "contracts/BERT/V3/interfaces/ICommunityMembershipSnapshot.sol",
    "contracts/BERT/V3/interfaces/ICommunityMembershipSnapshotProvenance.sol",
    "contracts/BERT/V3/interfaces/ICommunitySnapshotHubDeployer.sol",
    "contracts/BERT/V3/utils/CommunitySnapshotErrors.sol",
    "contracts/BERT/V3/utils/CommunityOriginErrors.sol",
  ].sort();
}

export function compiledOutput() {
  const files = fs
    .readdirSync(path.join(root, "artifacts/build-info"))
    .filter((f) => f.endsWith(".output.json"));
  if (files.length !== 1)
    throw new Error(
      "Run a clean compile first; expected one build-info output"
    );
  return JSON.parse(
    fs.readFileSync(path.join(root, "artifacts/build-info", files[0]), "utf8")
  ).output;
}

export function codeSnapshot(output = compiledOutput()) {
  return Object.fromEntries(
    scopeFiles().map((file) => {
      const contracts = output.contracts[`project/${file}`] ?? {};
      return [
        file,
        {
          tokensSha256: digest(
            JSON.stringify(
              solidityTokens(fs.readFileSync(path.join(root, file), "utf8"))
            )
          ),
          abiSha256: Object.fromEntries(
            Object.entries(contracts).map(([name, value]) => [
              name,
              digest(JSON.stringify(value.abi)),
            ])
          ),
        },
      ];
    })
  );
}

export function documentationErrors(output) {
  const errors = [],
    all = new Map();
  for (const source of Object.values(output.sources)) {
    for (const node of source.ast.nodes)
      if (node.nodeType === "ContractDefinition") all.set(node.name, node);
  }
  const counts = {};
  const add = (file, node, message) =>
    errors.push(`${file}:${node.name || node.kind}: ${message}`);
  function check(file, node, parent) {
    counts[node.nodeType] = (counts[node.nodeType] ?? 0) + 1;
    // solc omits struct-member comments from the AST, although they are present
    // in the source. Check the immediately attached field comment in that case.
    let text = node.documentation?.text ?? "";
    if (!text && parent?.nodeType === "StructDefinition") {
      const start = Number(node.src.split(":")[0]);
      const prefix = fs
        .readFileSync(path.join(root, file))
        .subarray(0, start)
        .toString("utf8");
      text = prefix.match(/\/\/\/[ \t]*(@notice[^\n]+)\r?\n[ \t]*$/)?.[1] ?? "";
    }
    const inherited = text.match(/@inheritdoc\s+(\w+)/)?.[1];
    if (inherited) {
      const member = all
        .get(inherited)
        ?.nodes.find(
          (n) => n.nodeType === "FunctionDefinition" && n.name === node.name
        );
      if (!member || !member.documentation?.text?.includes("@notice"))
        add(file, node, "unresolved or undocumented @inheritdoc target");
      return;
    }
    const privateNode =
      (node.nodeType === "FunctionDefinition" &&
        ["internal", "private"].includes(node.visibility)) ||
      (node.nodeType === "VariableDeclaration" &&
        !["public", "external"].includes(node.visibility) &&
        parent?.nodeType !== "StructDefinition");
    if (!text.includes(privateNode ? "@dev" : "@notice"))
      add(file, node, privateNode ? "missing @dev" : "missing @notice");
    if (node.nodeType === "ContractDefinition" && !text.includes("@title"))
      add(file, node, "missing @title");
    const params = node.parameters?.parameters ?? [];
    const tags = [...text.matchAll(/@param\s+(\w+)/g)].map((m) => m[1]);
    for (const param of params)
      if (param.name && !tags.includes(param.name))
        add(file, node, `missing @param ${param.name}`);
    for (const tag of tags)
      if (!params.some((p) => p.name === tag))
        add(file, node, `unknown @param ${tag}`);
    const returns = node.returnParameters?.parameters ?? [];
    if ((text.match(/@return\b/g) ?? []).length < returns.length)
      add(file, node, "missing @return descriptions");
    for (const param of returns)
      if (param.name && !new RegExp(`@return\\s+${param.name}\\b`).test(text))
        add(file, node, `missing named @return ${param.name}`);
    if (node.nodeType === "StructDefinition")
      for (const member of node.members) check(file, member, node);
  }
  for (const file of scopeFiles()) {
    const ast = output.sources[`project/${file}`]?.ast;
    if (!ast) throw new Error(`Missing compiled source ${file}`);
    for (const node of ast.nodes) {
      if (node.nodeType === "ContractDefinition") {
        check(file, node);
        for (const member of node.nodes)
          if (
            [
              "FunctionDefinition",
              "EventDefinition",
              "ErrorDefinition",
              "VariableDeclaration",
              "StructDefinition",
              "EnumDefinition",
              "ModifierDefinition",
            ].includes(member.nodeType)
          )
            check(file, member, node);
      } else if (["ErrorDefinition", "EnumDefinition"].includes(node.nodeType))
        check(file, node);
    }
  }
  return { errors, counts };
}

export function reviewedBaselinePath(args) {
  if (args.length === 0)
    return path.join(
      root,
      "docs/security-reports/v4-documentation-code-baseline-2026-12-03.json"
    );
  if (args.length !== 2 || args[0] !== "--baseline" || !args[1])
    throw new Error(
      "Usage: node scripts/security/v4-documentation.mjs [--baseline /path/to/reviewed-baseline.json]"
    );
  return path.resolve(args[1]);
}

export function main(args = process.argv.slice(2)) {
  const output = compiledOutput();
  const baselinePath = reviewedBaselinePath(args);
  const baseline = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
  const current = codeSnapshot(output);
  const result = documentationErrors(output);
  if (JSON.stringify(current) !== JSON.stringify(baseline.sources))
    result.errors.push(
      "Solidity tokens or ABI changed since the explicitly selected reviewed snapshot"
    );
  console.log(
    JSON.stringify(
      { baseline: baselinePath, files: Object.keys(current).length, ...result },
      null,
      2
    )
  );
  if (result.errors.length) process.exitCode = 1;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  main();
