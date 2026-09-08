import type { MetadataRoute } from "next";

const baseUrl = "https://alfirdaus.com.ng";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    {
      path: "",
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      path: "/solutions",
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      path: "/products/hifz",
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      path: "/products/eduhire",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      path: "/products/jamb-forge",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/solutions/school-websites",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      path: "/solutions/custom-software",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      path: "/solutions/scholar-websites",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      path: "/our-story",
      changeFrequency: "yearly" as const,
      priority: 0.7,
    },
    {
      path: "/contact",
      changeFrequency: "yearly" as const,
      priority: 0.6,
    },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}