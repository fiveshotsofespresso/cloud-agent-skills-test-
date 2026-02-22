import { ok, err, type Result } from "./result.js";

export interface UserConfig {
  name: string;
  email: string;
  maxRetries: number;
}

export type ParseUserConfigError = {
  code: "INVALID_JSON" | "MISSING_FIELD" | "INVALID_FIELD";
  message: string;
};

export function parseUserConfig(
  raw: string
): Result<UserConfig, ParseUserConfigError> {
  let json: Record<string, unknown>;
  try {
    json = JSON.parse(raw);
  } catch {
    return err({ code: "INVALID_JSON", message: "input is not valid JSON" });
  }

  if (typeof json.name !== "string" || json.name.length === 0) {
    return err({
      code: "MISSING_FIELD",
      message: "name is required and must be a non-empty string",
    });
  }

  if (typeof json.email !== "string" || json.email.length === 0) {
    return err({
      code: "MISSING_FIELD",
      message: "email is required and must be a non-empty string",
    });
  }

  if (!json.email.includes("@")) {
    return err({
      code: "INVALID_FIELD",
      message: "email must contain @",
    });
  }

  const maxRetries =
    typeof json.maxRetries === "number" ? json.maxRetries : 3;

  if (maxRetries < 0 || maxRetries > 10) {
    return err({
      code: "INVALID_FIELD",
      message: "maxRetries must be between 0 and 10",
    });
  }

  return ok({ name: json.name, email: json.email, maxRetries });
}
