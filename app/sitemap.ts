import type { MetadataRoute } from "next";
export const dynamic = "force-static";

const BASE_URL = "https://strikebull.ch";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/`,
    },
    {
      url: `${BASE_URL}/more-info`,
    },
  ];
}
