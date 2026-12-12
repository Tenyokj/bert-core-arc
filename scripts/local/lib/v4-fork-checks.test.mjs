import assert from "node:assert/strict";
import test from "node:test";
import { Interface } from "ethers";
import { FORK_BLOCK, FORK_HASH, LOCAL_RPC, assertTransfer, validateFork } from "./v4-fork-checks.mjs";

const valid = () => ({ endpoint: LOCAL_RPC, chainId: 31337n,
  info: { network: "arc", forkConfig: { forkBlockNumber: FORK_BLOCK, forkUrl: "https://arc-testnet.drpc.org" } },
  blockHash: FORK_HASH });

test("accept only the pinned disposable native Arc fork", () => validateFork(valid()));

test("reject public/non-owned RPC, real chain IDs, wrong execution and unpinned forks", () => {
  for (const change of [
    { endpoint: "https://arc-testnet.drpc.org" },
    { endpoint: "http://localhost:19550" },
    { chainId: 5042002n }, { chainId: 1n }, { blockHash: "0xwrong" },
    { info: { network: "ethereum", forkConfig: valid().info.forkConfig } },
    { info: { network: "arc", forkConfig: { ...valid().info.forkConfig, forkBlockNumber: 1 } } },
    { info: { network: "arc", forkConfig: { ...valid().info.forkConfig, forkUrl: "https://unreviewed.invalid" } } },
    { info: { network: "arc" } },
  ]) assert.throws(() => validateFork({ ...valid(), ...change }));
});

const iface = new Interface(["event Transfer(address indexed from,address indexed to,uint256 amount)"]);
const token = { target: "0x3600000000000000000000000000000000000000", interface: iface };
const from = "0x1111111111111111111111111111111111111111";
const to = "0x2222222222222222222222222222222222222222";
const log = (address, amount, recipient = to) => ({ address, ...iface.encodeEventLog(iface.getEvent("Transfer"), [from, recipient, amount]) });

test("native mirror logs do not double count a payout", () => {
  assertTransfer({ logs: [log(token.target, 485000n), log("0xfffffffffffffffffffffffffffffffffffffffe", 485000000000000000n)] }, token, from, to, 485000n);
});

test("missing, misdirected and incorrect ERC-20 payments fail even with a native mirror", () => {
  for (const logs of [[], [log("0xfffffffffffffffffffffffffffffffffffffffe", 485000n)],
    [log(token.target, 485000n, from)], [log(token.target, 484999n)]]) {
    assert.throws(() => assertTransfer({ logs }, token, from, to, 485000n));
  }
});
