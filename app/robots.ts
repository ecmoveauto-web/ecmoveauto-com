import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/carte/wallet/"]
    },
    sitemap: "https://www.ecmoveauto.com/sitemap.xml"
  };
}
