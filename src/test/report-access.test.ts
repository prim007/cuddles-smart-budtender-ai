import { describe, expect, it, vi } from "vitest";
import { authorizeReport } from "../../supabase/functions/monthly-insight-report/access";

const checks = (data: unknown = true) => ({
  verifyUser: vi.fn().mockResolvedValue({ userId: "verified-user", error: null }),
  checkAdmin: vi.fn().mockResolvedValue({ data, error: null }),
});

describe("admin-only chat trends", () => {
  it("rejects anonymous requests before checking roles", async () => {
    const c = checks();
    expect(await authorizeReport(null, c)).toBe(401);
    expect(c.verifyUser).not.toHaveBeenCalled();
    expect(c.checkAdmin).not.toHaveBeenCalled();
  });
  it("rejects an invalid session without checking roles", async () => {
    const c = checks();
    c.verifyUser.mockResolvedValue({ userId: null, error: new Error("invalid") });
    expect(await authorizeReport("Bearer invalid", c)).toBe(401);
    expect(c.checkAdmin).not.toHaveBeenCalled();
  });
  it("rejects a signed-in non-admin", async () => {
    expect(await authorizeReport("Bearer test-session", checks(false))).toBe(403);
  });
  it("checks the server-verified user and permits an admin", async () => {
    const c = checks();
    expect(await authorizeReport("Bearer test-session", c)).toBe(200);
    expect(c.checkAdmin).toHaveBeenCalledWith("verified-user");
  });
  it("denies access when the role lookup fails", async () => {
    const c = checks();
    c.checkAdmin.mockResolvedValue({ data: true, error: new Error("unavailable") });
    expect(await authorizeReport("Bearer test-session", c)).toBe(403);
  });
  it("requires explicit true rather than a truthy response", async () => {
    expect(await authorizeReport("Bearer test-session", checks("true"))).toBe(403);
  });
});