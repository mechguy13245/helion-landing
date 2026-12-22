import type { MetadataRoute } from "next";
import { PUBLIC_ORIGIN, PUBLIC_PAGES } from "./public-site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map((path) => ({ url: PUBLIC_ORIGIN + path }));
}
