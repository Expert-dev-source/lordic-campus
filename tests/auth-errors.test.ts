import { describe, it, expect } from "vitest";
import { authFailure } from "@/lib/auth-errors";

describe("campus auth errors", () => {
  it("names the real signup rejection instead of a generic message", () => {
    expect(authFailure("signup", 422, { error_code: "user_already_exists", msg: "User already registered" })).toMatchObject({ status: 409, code: "user_already_exists" });
    expect(authFailure("signup", 422, { error_code: "user_already_exists" }).error).toContain("already registered");
    expect(authFailure("signup", 400, { msg: "User already registered" }).error).toContain("already registered");
    expect(authFailure("signup", 422, { error_code: "weak_password", msg: "Password is too weak" }).error).toContain("password was rejected");
    expect(authFailure("signup", 400, { msg: "Password should be at least 6 characters" }).error).toContain("password was rejected");
    expect(authFailure("signup", 400, { error_code: "email_address_invalid", msg: "Unable to validate email address: invalid format" }).error).toContain("email address was rejected");
    expect(authFailure("signup", 403, { error_code: "signup_disabled", msg: "Signups not allowed for this instance" })).toMatchObject({ status: 503 });
    expect(authFailure("signup", 403, { error_code: "signup_disabled" }).error).toContain("Registration is paused");
  });
  it("separates email delivery and rate limits from student mistakes", () => {
    const smtp = authFailure("signup", 500, { msg: "Error sending confirmation email" });
    expect(smtp.status).toBe(502);
    expect(smtp.error).toContain("confirmation email failed to send");
    expect(authFailure("signup", 429, { error_code: "over_email_send_rate_limit" }).error).toContain("Too many confirmation emails");
    expect(authFailure("signup", 429, null).error).toContain("Too many attempts");
    expect(authFailure("login", 429, { error_code: "over_request_rate_limit" }).status).toBe(429);
  });
  it("is honest about captcha and unfinished accounts", () => {
    expect(authFailure("signup", 400, { error_code: "captcha_failed", msg: "captcha protection: request disallowed" }).error).toContain("security check");
    const unconfirmed = authFailure("login", 400, { error_code: "email_not_confirmed", msg: "Email not confirmed" });
    expect(unconfirmed.status).toBe(403);
    expect(unconfirmed.error).toContain("did not finish setup");
    expect(unconfirmed.error).not.toContain("inbox");
  });
  it("keeps login credential failures generic and never echoes provider text", () => {
    const bad = authFailure("login", 400, { error: "invalid_grant", error_description: "Invalid login credentials for secret@example.test" });
    expect(bad).toMatchObject({ status: 401, code: "invalid_grant" });
    expect(bad.error).toBe("Unable to sign in. Check your email and password.");
    const odd = authFailure("signup", 500, { msg: "internal detail secret@example.test" });
    expect(odd.error).not.toContain("secret@example.test");
    expect(odd.error).toContain("could not identify");
    expect(authFailure("signup", 400, "not json")).toMatchObject({ code: "unknown", status: 400 });
    expect(authFailure("signup", 400, { error_code: "Bad Code!" }).code).toBe("unknown");
  });
});
