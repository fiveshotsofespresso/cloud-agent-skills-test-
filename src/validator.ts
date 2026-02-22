import { ok, err, type Result } from "./result.js";

export type EmailValidationError = {
  code: "EMPTY_EMAIL" | "INVALID_FORMAT" | "INVALID_LOCAL" | "INVALID_DOMAIN";
  message: string;
};

export function validateEmail(
  email: string
): Result<string, EmailValidationError> {
  if (email.length === 0) {
    return err({ code: "EMPTY_EMAIL", message: "email must not be empty" });
  }

  const atIndex = email.indexOf("@");
  if (atIndex === -1) {
    return err({
      code: "INVALID_FORMAT",
      message: "email must contain @",
    });
  }

  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);

  if (local.length === 0) {
    return err({
      code: "INVALID_LOCAL",
      message: "email local part (before @) must not be empty",
    });
  }

  if (domain.length === 0 || !domain.includes(".")) {
    return err({
      code: "INVALID_DOMAIN",
      message: "email domain must contain at least one dot",
    });
  }

  const dotIndex = domain.indexOf(".");
  const tld = domain.slice(dotIndex + 1);
  if (tld.length === 0) {
    return err({
      code: "INVALID_DOMAIN",
      message: "email domain must have a non-empty TLD after the dot",
    });
  }

  return ok(email);
}
