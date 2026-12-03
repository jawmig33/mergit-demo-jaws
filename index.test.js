import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { add, subtract } from "./index.js";

describe("Math helpers", () => {
  it("adds numbers", () => {
    assert.equal(add(2, 3), 5);
  });

  it("subtracts numbers", () => {
    assert.equal(subtract(5, 3), 2);
  });
});
