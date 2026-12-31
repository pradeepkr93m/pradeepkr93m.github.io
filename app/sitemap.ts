import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: absolute("/"), lastModified, priority: 1 },
    ...projects.map((p) => ({ url: absolute(`/projects/${p.slug}/`), lastModified, priority: 0.7 })),
  ];
}
