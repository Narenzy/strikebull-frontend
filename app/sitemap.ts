import type { MetadataRoute } from "next";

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
