import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const sandbox = readFileSync("public/ide-sandbox.html", "utf8");
const config = readFileSync("next.config.mjs", "utf8");
const idePage = readFileSync("src/app/ide/page.tsx", "utf8");

describe("IDE preview Widgetflow embed", () => {
  it("allows only the Widgetflow loader and API in preview CSP", () => {
    for (const source of [sandbox, config]) {
      expect(source).toContain("script-src 'unsafe-inline' 'unsafe-eval' https://widgetflow.co");
      expect(source).toContain("connect-src https://widgetflow.co");
      expect(source).toContain("frame-src https://widgetflow.co");
      expect(source).not.toContain("connect-src *");
      expect(source).not.toContain("script-src *");
    }
  });

  it("recreates only exact Widgetflow embeds with a plain widget id", () => {
    expect(sandbox).toContain("widget(\\.min)?\\.js");
    expect(sandbox).toContain("^[a-zA-Z0-9]{1,32}$");
    expect(sandbox).toContain("script.dataset.widgetId=embed.id");
  });

  it("keeps preview isolated from Campus origin and storage", () => {
    expect(idePage).toContain('sandbox="allow-scripts"');
    expect(idePage).not.toContain("allow-same-origin");
    expect(sandbox).toContain("memoryStorage");
    expect(config).toContain("sandbox allow-scripts;");
  });

  it("reports blocked resources in the editor console", () => {
    expect(sandbox).toContain("securitypolicyviolation");
    expect(sandbox).toContain("Blocked by preview security policy");
  });

  it("keeps the JavaScript logic runner fully offline", () => {
    const runner = config.split("/ide-sandbox.html")[0];
    expect(runner).toContain("connect-src 'none'");
    expect(runner).not.toContain("widgetflow.co");
  });
});
