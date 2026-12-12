import type { MetadataRoute } from "next";
import { COURSES } from "@/data/courses";

const BASE = "https://lordic-campus.vercel.app";
const PUBLIC = ["", "/courses", "/preview", "/about", "/pricing", "/privacy", "/terms", "/help", "/getting-started", "/upcoming-courses"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PUBLIC.map((path) => ({ url: BASE + path, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.8 })),
    ...COURSES.map((c) => ({ url: `${BASE}/courses/${c.id}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
