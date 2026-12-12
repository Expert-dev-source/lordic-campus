import { describe, it, expect } from "vitest";
import { DEVICES, previewScale } from "@/lib/device-preview";
import { WIDGETS, widgetsFor } from "@/lib/widget-placement";

describe("device viewports", () => {
  it("preserves target CSS widths while scaling to narrow panels", () => {
    expect(DEVICES.find((d) => d.id === "desktop")?.width).toBe(1440);
    expect(previewScale(1440, 360, false)).toBe(.25);
    expect(previewScale(768, 360, true)).toBe(1);
    expect(previewScale(390, 800, false)).toBe(1);
  });
});

describe("widget route scoping", () => {
  it("keeps one help entry point and signed-in feedback only", () => {
    expect(widgetsFor("/help", false)).toEqual([WIDGETS.help]);
    expect(widgetsFor("/help", true)).toEqual([WIDGETS.help]);
    for (const path of ["/", "/courses", "/upcoming-courses", "/getting-started", "/privacy", "/pricing", "/about", "/terms", "/preview"]) {
      expect(widgetsFor(path, false)).toEqual([]);
      expect(widgetsFor(path, true)).toEqual([]);
    }
    expect(widgetsFor("/dashboard", true)).toEqual([WIDGETS.feedback]);
    expect(widgetsFor("/courses/dbms", true)).toEqual([WIDGETS.feedback]);
    expect(widgetsFor("/academic/dbms-1", true)).toEqual([WIDGETS.feedback]);
    expect(widgetsFor("/lessons/intro", true)).toEqual([WIDGETS.feedback]);
    expect(widgetsFor("/courses/dbms", false)).toEqual([]);
    for (const path of ["/ide", "/account", "/account/reset", "/admin", "/community", "/exams/foundation"]) {
      expect(widgetsFor(path, true)).toEqual([]);
    }
  });
});
