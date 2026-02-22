import { ok, err, type Result } from "./result.js";

export interface UserConfig {
  name: string;
  email: string;
  maxRetries: number;
}

export type ConfigError = {
  code: "INVALID_JSON" | "MISSING_NAME" | "MISSING_EMAIL" | "INVALID_RETRIES";
  message: string;
};

export function parseUserConfig(raw: string): Result<UserConfig, ConfigError> {
  let json: Record<string, unknown>;
  try {
    json = JSON.parse(raw);
  } catch {
    return err({ code: "INVALID_JSON", message: "Input is not valid JSON" });
  }

  if (typeof json.name !== "string" || json.name.length === 0) {
    return err({
      code: "MISSING_NAME",
      message: "name is required and must be a non-empty string",
    });
  }

  if (typeof json.email !== "string" || !json.email.includes("@")) {
    return err({
      code: "MISSING_EMAIL",
      message: "email is required and must contain @",
    });
  }

  const maxRetries =
    typeof json.maxRetries === "number" ? json.maxRetries : 3;

  if (maxRetries < 0 || maxRetries > 10) {
    return err({
      code: "INVALID_RETRIES",
      message: "maxRetries must be between 0 and 10",
    });
  }

  return ok({ name: json.name, email: json.email, maxRetries });
}
