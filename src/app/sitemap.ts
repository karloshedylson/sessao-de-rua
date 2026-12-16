import type { MetadataRoute } from "next";
import { CINEMAS } from "@/data/mock/cinemas";
import { CITY_IDS } from "@/features/cities/config";
import { cinemaPath, cityPath } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/cinemas`, changeFrequency: "weekly", priority: 0.9 },
    ...CITY_IDS.map((id) => ({ url: `${SITE_URL}${cityPath(id)}`, changeFrequency: "daily" as const, priority: 0.9 })),
    { url: `${SITE_URL}/sessoes`, changeFrequency: "daily", priority: 0.8 },
    ...CINEMAS.map((c) => ({ url: `${SITE_URL}${cinemaPath(c.id)}`, changeFrequency: "daily" as const, priority: 0.7 })),
  ];
}
