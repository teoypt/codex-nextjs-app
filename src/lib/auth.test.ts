import { describe, expect, it } from "vitest";
import {
  createSessionToken,
  hashPassword,
  normalizeEmail,
  verifyPassword,
  verifySessionToken,
} from "./auth";

describe("auth helpers", () => {
  it("normalizes email addresses before lookup", () => {
    expect(normalizeEmail("  Demo.User@Example.COM  ")).toBe(
      "demo.user@example.com",
    );
  });

  it("hashes passwords without storing the plain text password", () => {
    const passwordHash = hashPassword("password123");

    expect(passwordHash).not.toContain("password123");
    expect(passwordHash.split(":")).toHaveLength(2);
  });

  it("verifies the original password and rejects wrong passwords", () => {
    const passwordHash = hashPassword("password123");

    expect(verifyPassword("password123", passwordHash)).toBe(true);
    expect(verifyPassword("wrong-password", passwordHash)).toBe(false);
    expect(verifyPassword("password123", "not-a-valid-hash")).toBe(false);
  });

  it("creates a signed session token that can be read back", () => {
    const token = createSessionToken({
      id: "user-1",
      email: "demo@example.com",
      name: "Demo User",
    });

    const session = verifySessionToken(token);

    expect(session).toMatchObject({
      sub: "user-1",
      email: "demo@example.com",
      name: "Demo User",
    });
    expect(session?.exp).toBeGreaterThan(Math.floor(Date.now() / 1000));
  });

  it("rejects tampered session tokens", () => {
    const token = createSessionToken({
      id: "user-1",
      email: "demo@example.com",
      name: "Demo User",
    });
    const tamperedToken = token.endsWith("a")
      ? `${token.slice(0, -1)}b`
      : `${token.slice(0, -1)}a`;

    expect(verifySessionToken(tamperedToken)).toBeNull();
    expect(verifySessionToken()).toBeNull();
  });
});
