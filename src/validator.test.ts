import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateEmail } from "./validator.js";

describe("validateEmail", () => {
  it("accepts a valid email", () => {
    const result = validateEmail("alice@example.com");
    assert.deepStrictEqual(result, {
      success: true,
      value: "alice@example.com",
    });
  });

  it("accepts an email with subdomains", () => {
    const result = validateEmail("user@mail.example.co.uk");
    assert.equal(result.success, true);
  });

  it("returns EMPTY_EMAIL for empty string", () => {
    const result = validateEmail("");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "EMPTY_EMAIL");
    }
  });

  it("returns INVALID_FORMAT when @ is missing", () => {
    const result = validateEmail("no-at-sign");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });

  it("returns INVALID_LOCAL when local part is empty", () => {
    const result = validateEmail("@example.com");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_LOCAL");
    }
  });

  it("returns INVALID_DOMAIN when domain has no dot", () => {
    const result = validateEmail("alice@localhost");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_DOMAIN");
    }
  });

  it("returns INVALID_DOMAIN when domain is empty", () => {
    const result = validateEmail("alice@");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_DOMAIN");
    }
  });

  it("returns INVALID_DOMAIN when TLD is empty (trailing dot)", () => {
    const result = validateEmail("alice@example.");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_DOMAIN");
    }
  });

  it("accepts plus-addressing in local part", () => {
    const result = validateEmail("alice+tag@example.com");
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.value, "alice+tag@example.com");
    }
  });
});
