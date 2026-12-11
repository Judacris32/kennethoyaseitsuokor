import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const base = site.url.startsWith("https://[") ? "https://ojujucalaba.vercel.app" : site.url;

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${base}/sitemap.xml` };
}
