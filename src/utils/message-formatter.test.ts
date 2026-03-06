import { describe, it, expect } from "vitest";
import { formatMessage, sanitizeInput } from "./message-formatter";

describe("message-formatter", () => {
  it("should format a basic message", () => {
    const result = formatMessage("Hello world");
    expect(result).toBe("Hello world");
  });

  it("should sanitize input", () => {
    const result = sanitizeInput("test");
    expect(result).toBeDefined();
  });
});
