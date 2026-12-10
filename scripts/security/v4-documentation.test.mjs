import assert from "node:assert/strict";
import test from "node:test";
import {
  solidityTokens,
  compiledOutput,
  documentationErrors,
  reviewedBaselinePath,
} from "./v4-documentation.mjs";

test("baseline transitions are explicit and preserve the original default", () => {
  assert(
    reviewedBaselinePath([]).endsWith(
      "v4-documentation-code-baseline-2026-12-03.json"
    )
  );
  assert.equal(
    reviewedBaselinePath(["--baseline", "/tmp/reviewed.json"]),
    "/tmp/reviewed.json"
  );
});

test("malformed baseline options cannot silently disable snapshot comparison", () => {
  for (const args of [
    ["--baseline"],
    ["--skip"],
    ["--baseline", ""],
    ["--baseline", "a", "b"],
  ])
    assert.throws(() => reviewedBaselinePath(args));
});

test("comment/format changes leave Solidity tokens unchanged", () => {
  assert.deepEqual(
    solidityTokens("uint x=1; // note\n x++;"),
    solidityTokens("/** docs */ uint x = 1;\nx ++ ;")
  );
});

test("token comparison detects actual operator, amount and identifier changes", () => {
  for (const [before, after] of [
    ["a++;", "a+ +b;"],
    ["x=300;", "x=301;"],
    ["credit[user]", "credit[caller]"],
  ]) {
    assert.notDeepEqual(solidityTokens(before), solidityTokens(after));
  }
});

test("strings preserve comment-looking text and escaped quote content", () => {
  assert.deepEqual(solidityTokens('"https://site/*content*/"; // comment'), [
    '"https://site/*content*/"',
    ";",
  ]);
  assert.notDeepEqual(solidityTokens('"a\\"b"'), solidityTokens('"ab"'));
});

test("unclosed comments or strings fail instead of hiding unreviewed content", () => {
  assert.throws(() => solidityTokens("/* unfinished"));
  assert.throws(() => solidityTokens('"unfinished'));
});

test("the actual compiled scoped declarations have complete documentation tags", () => {
  assert.deepEqual(documentationErrors(compiledOutput()).errors, []);
});

function changedEvent(change) {
  const output = structuredClone(compiledOutput());
  const contract = output.sources[
    "project/contracts/BERT/V4/interfaces/ISponsoredRequest.sol"
  ].ast.nodes.find((n) => n.nodeType === "ContractDefinition");
  const event = contract.nodes.find(
    (n) => n.nodeType === "EventDefinition" && n.name === "RequestFunded"
  );
  change(event);
  return documentationErrors(output).errors;
}

test("coverage rejects a missing event notice", () => {
  assert(
    changedEvent((event) => {
      event.documentation.text =
        "@param organizer Address.\n@param budget Amount.";
    }).some((message) => message.includes("RequestFunded: missing @notice"))
  );
});

test("coverage rejects omitted and misspelled parameter documentation", () => {
  assert(
    changedEvent((event) => {
      event.documentation.text = "@notice Funded.\n@param typo Wrong name.";
    }).some((message) => message.includes("missing @param budget"))
  );
  assert(
    changedEvent((event) => {
      event.documentation.text += "\n@param typo Wrong name.";
    }).some((message) => message.includes("unknown @param typo"))
  );
});

test("coverage resolves inherited documentation instead of accepting an arbitrary target", () => {
  const output = structuredClone(compiledOutput());
  const contract = output.sources[
    "project/contracts/BERT/V4/requests/SponsoredRequest.sol"
  ].ast.nodes.find((n) => n.nodeType === "ContractDefinition");
  contract.nodes.find(
    (n) => n.nodeType === "FunctionDefinition" && n.name === "fund"
  ).documentation.text = "@inheritdoc MissingInterface";
  assert(
    documentationErrors(output).errors.some((message) =>
      message.includes("unresolved or undocumented @inheritdoc target")
    )
  );
});
