import type { MetadataRoute } from "next";

const baseUrl = "https://www.ecmoveauto.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/contact", "/devis", "/jobs", "/faq", "/mentions-legales", "/confidentialite", "/cgv"];
  const serviceRoutes = [
    "/prestations/convoyage-automobile-luxembourg",
    "/prestations/convoyage-vehicules-encheres",
    "/prestations/livraison-voiture-domicile",
    "/prestations/convoyage-automobile-europe"
  ];
  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : serviceRoutes.includes(route) ? 0.85 : 0.65
  }));
}
