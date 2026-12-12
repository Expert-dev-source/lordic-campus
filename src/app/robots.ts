import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/courses", "/preview", "/about", "/pricing", "/privacy", "/terms", "/help", "/getting-started", "/upcoming-courses"],
      disallow: ["/api/", "/admin/", "/account", "/dashboard", "/community", "/ide", "/settings"],
    },
    sitemap: "https://lordic-campus.vercel.app/sitemap.xml",
  };
}
