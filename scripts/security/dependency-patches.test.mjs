import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { once } from "node:events";
import test from "node:test";
import { WebSocketProvider } from "ethers";
import { createPublicClient, webSocket } from "viem";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const lock = JSON.parse(readFileSync(new URL("../../package-lock.json", import.meta.url)));

test("official Mocha 12 parallel runner serializes a worker result successfully", () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const output = execFileSync(process.execPath, ["node_modules/mocha/bin/mocha.js", "--parallel", "--jobs", "2", "scripts/security/fixtures/mocha-parallel.cjs"], { cwd: root, encoding: "utf8", timeout: 15000 });
  assert.match(output, /1 passing/);
});

test("lockfile and installed command/transport packages retain reviewed patched versions", () => {
  for (const [name, entry] of Object.entries(lock.packages)) {
    if (name.endsWith("node_modules/cross-spawn")) assert.equal(entry.version, "7.1.1", name);
    if (name.endsWith("node_modules/ws")) assert.equal(entry.version, "8.23.1", name);
    if (name.endsWith("node_modules/viem")) assert.equal(entry.version, "2.58.11", name);
  }
  assert.equal(require("ws/package.json").version, "8.23.1");
  assert.equal(require("mocha/package.json").version, "12.0.3");
  assert.equal(require("@nomicfoundation/hardhat-mocha/package.json").peerDependencies.mocha, "^12.0.0");
  for (const [name, entry] of Object.entries(lock.packages)) {
    if (name.endsWith("node_modules/serialize-javascript")) assert.equal(entry.version, "7.1.3", name);
  }
});

test("official Mocha migration removes the Core cross-spawn dependency entirely", () => {
  assert.equal(Object.keys(lock.packages).some((name) => name.endsWith("node_modules/cross-spawn")), false);
  assert.throws(() => require.resolve("cross-spawn"), { code: "MODULE_NOT_FOUND" });
});

test("actual ethers and viem WebSocket clients work with the same-major ws patch", { timeout: 15000 }, async (t) => {
  const { WebSocketServer } = require("ws");
  const server = new WebSocketServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  let rpc;
  const ethers = new WebSocketProvider(`ws://127.0.0.1:${server.address().port}`);
  t.after(async () => {
    rpc?.close();
    await ethers.destroy();
    for (const socket of server.clients) socket.terminate();
    await new Promise((resolve) => server.close(resolve));
  });
  server.on("connection", (socket) => socket.on("message", (bytes) => {
    const respond = ({ id, method }) => ({ jsonrpc: "2.0", id, result: method === "eth_chainId" ? "0x7a69" : "0x2a" });
    const request = JSON.parse(bytes.toString());
    socket.send(JSON.stringify(Array.isArray(request) ? request.map(respond) : respond(request)));
  }));
  const viem = createPublicClient({ transport: webSocket(`ws://127.0.0.1:${server.address().port}`, { retryCount: 0 }) });
  rpc = await viem.transport.getRpcClient();
  assert.equal(await ethers.getBlockNumber(), 42);
  assert.equal(await viem.getBlockNumber(), 42n);
});
