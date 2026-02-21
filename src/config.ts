export interface UserConfig {
  name: string;
  email: string;
  maxRetries: number;
}

/**
 * Parse a JSON string into a UserConfig.
 * TODO: This function throws on bad input -- should use Result pattern per project conventions.
 */
export function parseUserConfig(raw: string): UserConfig {
  const json = JSON.parse(raw);

  if (typeof json.name !== "string" || json.name.length === 0) {
    throw new Error("name is required and must be a non-empty string");
  }

  if (typeof json.email !== "string" || !json.email.includes("@")) {
    throw new Error("email is required and must contain @");
  }

  const maxRetries =
    typeof json.maxRetries === "number" ? json.maxRetries : 3;

  if (maxRetries < 0 || maxRetries > 10) {
    throw new Error("maxRetries must be between 0 and 10");
  }

  return { name: json.name, email: json.email, maxRetries };
}
