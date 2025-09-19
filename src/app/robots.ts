import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/_next/", "/admin/"],
    },
    sitemap: "https://sugarology.com/sitemap.xml", // Replace with your actual domain
    host: "https://sugarology.com", // Replace with your actual domain
  };
}
