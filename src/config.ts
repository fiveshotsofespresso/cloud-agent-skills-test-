import { ok, err, type Result } from "./result.js";

export interface UserConfig {
  name: string;
  email: string;
  maxRetries: number;
}

export type ParseError = {
  code: "INVALID_JSON" | "MISSING_FIELD" | "INVALID_FIELD";
  message: string;
};

export function parseUserConfig(raw: string): Result<UserConfig, ParseError> {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return err({ code: "INVALID_JSON", message: "Input is not valid JSON" });
  }

  if (typeof json !== "object" || json === null || Array.isArray(json)) {
    return err({ code: "INVALID_JSON", message: "Input must be a JSON object" });
  }

  const obj = json as Record<string, unknown>;

  if (typeof obj.name !== "string" || obj.name.length === 0) {
    return err({ code: "MISSING_FIELD", message: "name is required and must be a non-empty string" });
  }

  if (typeof obj.email !== "string" || !obj.email.includes("@")) {
    return err({ code: "MISSING_FIELD", message: "email is required and must contain @" });
  }

  const maxRetries = typeof obj.maxRetries === "number" ? obj.maxRetries : 3;

  if (maxRetries < 0 || maxRetries > 10) {
    return err({ code: "INVALID_FIELD", message: "maxRetries must be between 0 and 10" });
  }

  return ok({ name: obj.name, email: obj.email, maxRetries });
}
