// cloud-agent: generated
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseUserConfig } from "./config.js";

describe("parseUserConfig", () => {
  it("parses valid config with all fields", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Alice", email: "alice@example.com", maxRetries: 5 })
    );
    assert.deepStrictEqual(result, {
      success: true,
      value: { name: "Alice", email: "alice@example.com", maxRetries: 5 },
    });
  });

  it("defaults maxRetries to 3 when omitted", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Bob", email: "bob@example.com" })
    );
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.value.maxRetries, 3);
    }
  });

  it("returns INVALID_JSON for malformed JSON", () => {
    const result = parseUserConfig("not json");
    assert.deepStrictEqual(result, {
      success: false,
      error: { code: "INVALID_JSON", message: "Input is not valid JSON" },
    });
  });

  it("returns INVALID_JSON for non-object JSON values", () => {
    for (const input of ["[]", '"hello"', "42", "null"]) {
      const result = parseUserConfig(input);
      assert.equal(result.success, false);
      if (!result.success) {
        assert.equal(result.error.code, "INVALID_JSON");
      }
    }
  });

  it("returns MISSING_FIELD when name is missing", () => {
    const result = parseUserConfig(JSON.stringify({ email: "a@b.com" }));
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "MISSING_FIELD");
      assert.match(result.error.message, /name/);
    }
  });

  it("returns MISSING_FIELD when name is empty string", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "", email: "a@b.com" })
    );
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "MISSING_FIELD");
    }
  });

  it("returns MISSING_FIELD when email is missing", () => {
    const result = parseUserConfig(JSON.stringify({ name: "Alice" }));
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "MISSING_FIELD");
      assert.match(result.error.message, /email/);
    }
  });

  it("returns MISSING_FIELD when email lacks @", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Alice", email: "invalid" })
    );
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "MISSING_FIELD");
    }
  });

  it("returns INVALID_FIELD when maxRetries is negative", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Alice", email: "a@b.com", maxRetries: -1 })
    );
    assert.deepStrictEqual(result, {
      success: false,
      error: {
        code: "INVALID_FIELD",
        message: "maxRetries must be between 0 and 10",
      },
    });
  });

  it("returns INVALID_FIELD when maxRetries exceeds 10", () => {
    const result = parseUserConfig(
      JSON.stringify({ name: "Alice", email: "a@b.com", maxRetries: 11 })
    );
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FIELD");
    }
  });

  it("accepts maxRetries at boundary values 0 and 10", () => {
    for (const v of [0, 10]) {
      const result = parseUserConfig(
        JSON.stringify({ name: "A", email: "a@b.com", maxRetries: v })
      );
      assert.equal(result.success, true);
      if (result.success) {
        assert.equal(result.value.maxRetries, v);
      }
    }
  });
});
