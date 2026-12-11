import type { MetadataRoute } from "next";
import { releases } from "@/content/releases";
import { site } from "@/content/site";

const base = site.url.startsWith("https://[") ? "https://ojujucalaba.vercel.app" : site.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/music", "/videos", "/about", "/press", "/live", "/bookings"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...releases.map((r) => ({ url: `${base}/music/${r.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
