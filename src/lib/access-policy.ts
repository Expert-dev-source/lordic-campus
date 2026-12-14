const PUBLIC = ["/", "/courses", "/preview", "/runner/python", "/account", "/account/reset", "/help", "/getting-started", "/upcoming-courses", "/hero-path", "/privacy", "/terms", "/pricing", "/about"];
const KNOWN = [
  ...PUBLIC,
  "/dashboard", "/engineering", "/curriculum", "/lessons", "/tutor", "/notes", "/resources",
  "/ide", "/coding-lab", "/math-lab", "/projects", "/peer-review", "/community",
  "/assessments", "/classwork", "/assignments", "/exams", "/exams/foundation", "/revision",
  "/progress", "/grades", "/schedule", "/semester", "/career", "/settings", "/admin", "/certificates", "/portfolio",
];
const KNOWN_PATTERNS = [
  /^\/courses\/[^/]+$/, /^\/academic\/[^/]+$/, /^\/lessons\/[^/]+$/,
  /^\/coding-lab\/[^/]+$/, /^\/projects\/[^/]+$/, /^\/classwork\/[^/]+$/,
  /^\/assignments\/[^/]+$/, /^\/exams\/[^/]+$/, /^\/exams\/[^/]+\/attempt$/,
  /^\/exams\/[^/]+\/results\/[^/]+$/, /^\/admin\/[^/]+$/, /^\/verify\/[^/]+$/, /^\/portfolio\/[^/]+$/,
];
export const PROTECTED_PREFIXES = [
  "/dashboard", "/engineering", "/curriculum", "/academic", "/lessons", "/coding-lab",
  "/ide", "/math-lab", "/projects", "/peer-review", "/community", "/assessments",
  "/classwork", "/assignments", "/exams", "/revision", "/progress", "/grades",
  "/schedule", "/semester", "/notes", "/resources", "/career", "/settings", "/tutor", "/admin", "/certificates", "/portfolio",
];
const clean = (path: string) => path.replace(/\/$/, "") || "/";
export function publicPage(path: string) {
  const p = clean(path);
  return PUBLIC.includes(p) || /^\/courses\/[^/]+$/.test(p) || /^\/verify\/[^/]+$/.test(p) || /^\/portfolio\/[^/]+$/.test(p);
}
export function knownPage(path: string) {
  const p = clean(path);
  return KNOWN.includes(p) || KNOWN_PATTERNS.some((re) => re.test(p));
}
export function protectedPage(path: string) {
  const p = clean(path);
  if (/^\/portfolio\/[^/]+$/.test(p) || /^\/verify\/[^/]+$/.test(p)) return false;
  return PROTECTED_PREFIXES.some((prefix) => p === prefix || p.startsWith(prefix + "/"));
}
export function safeReturn(value: string | null | undefined) {
  if (!value || value.length > 1000 || !value.startsWith("/") || value.startsWith("//") || /[\\\u0000-\u001f]/.test(value)) return "/dashboard";
  try {
    const u = new URL(value, "https://campus.invalid");
    if (u.origin !== "https://campus.invalid" || u.pathname.startsWith("/api/") || u.pathname.startsWith("/_next/")) return "/dashboard";
    if (publicPage(u.pathname) && !/^\/courses\/[^/]+$/.test(clean(u.pathname))) return "/dashboard";
    if (!knownPage(u.pathname)) return "/dashboard";
    return u.pathname + u.search + u.hash;
  } catch { return "/dashboard"; }
}
export const SESSION_COOKIE = "campus_session_v1";
