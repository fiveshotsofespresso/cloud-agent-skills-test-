import { Result, ok, err } from "./result";

export interface UserConfig {
  name: string;
  email: string;
  maxRetries: number;
}

/** Parses a JSON string into a UserConfig, returning a Result. */
export function parseUserConfig(raw: string): Result<UserConfig, string> {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return err("invalid JSON");
  }

  if (typeof json !== "object" || json === null) {
    return err("input must be a JSON object");
  }

  const obj = json as Record<string, unknown>;

  if (typeof obj.name !== "string" || obj.name.length === 0) {
    return err("name is required and must be a non-empty string");
  }

  if (typeof obj.email !== "string" || !obj.email.includes("@")) {
    return err("email is required and must contain @");
  }

  const maxRetries =
    typeof obj.maxRetries === "number" ? obj.maxRetries : 3;

  if (maxRetries < 0 || maxRetries > 10) {
    return err("maxRetries must be between 0 and 10");
  }

  return ok({ name: obj.name, email: obj.email, maxRetries });
}

/** Extracts a port number (1–65535) from a string. */
export function parsePort(input: string): Result<number, string> {
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    return err("input must not be empty");
  }

  const parsed = Number(trimmed);
  if (!Number.isInteger(parsed)) {
    return err("input must be an integer");
  }

  if (parsed < 1 || parsed > 65535) {
    return err("port must be between 1 and 65535");
  }

  return ok(parsed);
}
