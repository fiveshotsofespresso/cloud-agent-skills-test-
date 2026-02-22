import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseUserConfig } from "./config.js";

describe("parseUserConfig", () => {
  it("parses valid config with all fields", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Alice", email: "alice@example.com", maxRetries: 5 }),
    );
    assert.deepStrictEqual(result, {
      success: true,
      value: { name: "Alice", email: "alice@example.com", maxRetries: 5 },
    });
  });

  it("defaults maxRetries to 3 when omitted", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Bob", email: "bob@example.com" }),
    );
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.value.maxRetries, 3);
    }
  });

  it("returns INVALID_JSON for malformed input", () => {
    const result = parseUserConfig("not json");
    assert.deepStrictEqual(result, {
      success: false,
      error: { code: "INVALID_JSON", message: "Input is not valid JSON" },
    });
  });

  it("returns MISSING_NAME when name is missing", () => {
    const result = parseUserConfig(JSON.stringify({ email: "a@b.com" }));
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "MISSING_NAME");
    }
  });

  it("returns MISSING_NAME when name is empty string", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "", email: "a@b.com" }),
    );
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "MISSING_NAME");
    }
  });

  it("returns MISSING_EMAIL when email is missing", () => {
    const result = parseUserConfig(JSON.stringify({ name: "Alice" }));
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "MISSING_EMAIL");
    }
  });

  it("returns MISSING_EMAIL when email lacks @", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Alice", email: "no-at-sign" }),
    );
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "MISSING_EMAIL");
    }
  });

  it("returns INVALID_RETRIES when maxRetries is negative", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Alice", email: "a@b.com", maxRetries: -1 }),
    );
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_RETRIES");
    }
  });

  it("returns INVALID_RETRIES when maxRetries exceeds 10", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Alice", email: "a@b.com", maxRetries: 11 }),
    );
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_RETRIES");
    }
  });

  it("accepts boundary values for maxRetries (0 and 10)", () => {
    const r0 = parseUserConfig(
      JSON.stringify({ name: "A", email: "a@b.com", maxRetries: 0 }),
    );
    assert.equal(r0.success, true);

    const r10 = parseUserConfig(
      JSON.stringify({ name: "A", email: "a@b.com", maxRetries: 10 }),
    );
    assert.equal(r10.success, true);
  });
});
