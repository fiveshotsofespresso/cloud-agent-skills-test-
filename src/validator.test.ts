import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateEmail } from "./validator.js";

describe("validateEmail", () => {
  it("accepts a valid email", () => {
    const result = validateEmail("user@example.com");
    assert.deepStrictEqual(result, { success: true, value: "user@example.com" });
  });

  it("accepts emails with subdomains", () => {
    const result = validateEmail("alice@mail.example.co.uk");
    assert.equal(result.success, true);
  });

  it("accepts emails with plus addressing", () => {
    const result = validateEmail("user+tag@example.com");
    assert.equal(result.success, true);
  });

  it("returns EMPTY_EMAIL for empty string", () => {
    const result = validateEmail("");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "EMPTY_EMAIL");
    }
  });

  it("returns INVALID_FORMAT when missing @", () => {
    const result = validateEmail("userexample.com");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });

  it("returns INVALID_FORMAT when missing local part", () => {
    const result = validateEmail("@example.com");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });

  it("returns INVALID_FORMAT when missing domain", () => {
    const result = validateEmail("user@");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });

  it("returns INVALID_FORMAT when domain has no TLD", () => {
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

  it("returns INVALID_FORMAT for multiple @ signs", () => {
    const result = validateEmail("a@b@c.com");
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.error.code, "INVALID_FORMAT");
    }
  });
});
