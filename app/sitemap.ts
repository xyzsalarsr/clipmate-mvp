import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/podcast-clipping-service`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/compare/opus-clip-alternative`, lastModified: new Date("2026-12-12"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/podcast-clips-for-lead-generation`, lastModified: new Date("2026-12-14"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-clipper-vs-human-editor`, lastModified: new Date("2026-12-09"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/blog`, lastModified: new Date("2026-12-12"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/blog/podcast-clipping-services-compared`, lastModified: new Date("2026-12-12"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blog/what-is-a-clipping-agency`, lastModified: new Date("2026-12-12"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/work`, lastModified: new Date("2026-12-14"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: new Date("2026-12-09"), changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
