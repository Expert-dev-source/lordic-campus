import { describe, it, expect } from "vitest";
import { knownPage, protectedPage, publicPage, safeReturn } from "@/lib/access-policy";

describe("campus access", () => {
  it("keeps public pages explicit, including syllabuses and legal pages", () => {
    for (const p of ["/", "/courses", "/courses/dbms", "/preview", "/runner/python", "/account", "/account/reset", "/help", "/getting-started", "/upcoming-courses", "/privacy", "/terms", "/pricing", "/about"]) {
      expect(publicPage(p)).toBe(true);
    }
    for (const p of ["/ide", "/community", "/dashboard", "/lessons/x", "/academic/x", "/admin", "/exams", "/this-page-does-not-exist"]) {
      expect(publicPage(p)).toBe(false);
    }
  });
  it("separates protected routes from unknown routes", () => {
    for (const p of ["/ide", "/community", "/dashboard", "/lessons/x", "/academic/x", "/admin", "/exams/foundation", "/settings"]) {
      expect(protectedPage(p)).toBe(true);
      expect(knownPage(p)).toBe(true);
    }
    expect(protectedPage("/courses/dbms")).toBe(false);
    expect(knownPage("/courses/dbms")).toBe(true);
    expect(knownPage("/this-page-does-not-exist")).toBe(false);
    expect(protectedPage("/this-page-does-not-exist")).toBe(false);
  });
  it("only returns to internal known destinations", () => {
    expect(safeReturn("/ide")).toBe("/ide");
    expect(safeReturn("/community?channel=study")).toBe("/community?channel=study");
    expect(safeReturn("/courses/dbms")).toBe("/courses/dbms");
    expect(safeReturn("/academic/dbms-1")).toBe("/academic/dbms-1");
    for (const x of ["//evil.test", "https://evil.test", "/\\evil.test", "/account", "/privacy", "/api/account/session", "/nope", null]) {
      expect(safeReturn(x)).toBe("/dashboard");
    }
  });
});
