import { ok, err, type Result } from "./result.js";

export type ValidationError = {
  code: "EMPTY_EMAIL" | "INVALID_FORMAT";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(
  email: string,
): Result<string, ValidationError> {
  if (email.length === 0) {
    return err({ code: "EMPTY_EMAIL", message: "Email must not be empty" });
  }

  if (!EMAIL_RE.test(email)) {
    return err({
      code: "INVALID_FORMAT",
      message: "Email must be in the format user@domain.tld",
    });
  }

  return ok(email);
}
