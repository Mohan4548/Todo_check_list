import { USER_NAME_MAX_LENGTH } from "../constants/constants";

const USERNAME_PREFIXES = [
  "Spark",
  "Nova",
  "Pixel",
  "Focus",
  "Pilot",
  "Swift",
  "Zen",
  "Echo",
  "Orbit",
  "Sunny",
] as const;

/**
 * Generates a friendly default username within USER_NAME_MAX_LENGTH.
 */
export const generateDefaultUsername = (): string => {
  const prefix = USERNAME_PREFIXES[Math.floor(Math.random() * USERNAME_PREFIXES.length)];
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}_${suffix}`.slice(0, USER_NAME_MAX_LENGTH);
};
