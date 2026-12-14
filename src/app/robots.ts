import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/courses", "/preview", "/about", "/pricing", "/privacy", "/terms", "/help", "/getting-started", "/upcoming-courses", "/hero-path", "/verify/"],
      disallow: ["/api/", "/admin/", "/account", "/dashboard", "/community", "/ide", "/settings", "/progress", "/grades", "/notes", "/schedule", "/semester", "/peer-review", "/revision", "/tutor", "/exams", "/assignments", "/classwork", "/lessons", "/projects", "/coding-lab", "/certificates", "/portfolio", "/academic/", "/curriculum", "/engineering", "/math-lab", "/resources", "/career"],
    },
    sitemap: "https://lordic-campus.vercel.app/sitemap.xml",
  };
}
