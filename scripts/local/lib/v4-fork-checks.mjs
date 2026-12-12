import assert from "node:assert/strict";

export const FORK_BLOCK = 76925409;
export const FORK_HASH = "0x01fd0a478c3d3bbaee91cebe0c4c2be571dd4692c16f9238133d5b830b2e9fc0";
export const LOCAL_RPC = "http://127.0.0.1:19550";

export function validateFork({ endpoint, chainId, info, blockHash }) {
  assert.equal(endpoint, LOCAL_RPC, "Only the owned loopback RPC is writable");
  assert.equal(BigInt(chainId), 31337n, "Refuse public chain");
  assert.equal(info.network, "arc", "Generic Ethereum emulation is not native Arc");
  assert.equal(Number(info.forkConfig?.forkBlockNumber), FORK_BLOCK, "Wrong fork block");
  assert.equal(info.forkConfig?.forkUrl, "https://arc-testnet.drpc.org", "Wrong upstream");
  assert.equal(blockHash, FORK_HASH, "Wrong canonical fork header");
}

export function assertTransfer(receipt, token, from, to, amount) {
  // Arc emits a native mirror too. Count only the six-decimal ERC-20 address.
  const transfers = receipt.logs
    .filter((log) => log.address.toLowerCase() === token.target.toLowerCase())
    .flatMap((log) => {
      try { return [token.interface.parseLog(log)]; } catch { return []; }
    })
    .filter((event) => event?.name === "Transfer" &&
      event.args[0].toLowerCase() === from.toLowerCase() &&
      event.args[1].toLowerCase() === to.toLowerCase());

  assert.equal(transfers.reduce((sum, event) => sum + event.args[2], 0n), amount,
    "Actual ERC-20 transfer must match the fixed recipient and exact amount");
}
