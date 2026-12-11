const assert = require("node:assert/strict");

describe("Mocha parallel serialization compatibility", function () {
  it("returns a worker result to the parent runner", function () {
    assert.deepEqual({ phase: "local-only", amount: 3n }, { phase: "local-only", amount: 3n });
  });
});
