// cloud-agent: generated
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateEmail } from "./validator.js";

describe("validateEmail", () => {
  it("accepts a standard email address", () => {
    const result = validateEmail("user@example.com");
    assert.deepStrictEqual(result, { success: true, value: "user@example.com" });
  });

  it("accepts emails with subdomains", () => {
    const result = validateEmail("user@mail.example.co.uk");
    assert.equal(result.success, true);
  });

  it("accepts emails with plus tags", () => {
    const result = validateEmail("user+tag@example.com");
    assert.equal(result.success, true);
  });

  it("returns EMPTY_EMAIL for empty string", () => {
    const result = validateEmail("");
    assert.deepStrictEqual(result, {
      success: false,
      error: { code: "EMPTY_EMAIL", message: "Email must not be empty" },
    });
  });

  it("returns INVALID_FORMAT when @ is missing", () => {
    const result = validateEmail("userexample.com");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });

  it("returns INVALID_FORMAT when domain part is missing", () => {
    const result = validateEmail("user@");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });

  it("returns INVALID_FORMAT when local part is missing", () => {
    const result = validateEmail("@example.com");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });

  it("returns INVALID_FORMAT when domain lacks a dot", () => {
    const result = validateEmail("user@localhost");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });

  it("returns INVALID_FORMAT for emails with spaces", () => {
    const result = validateEmail("user @example.com");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });
});
