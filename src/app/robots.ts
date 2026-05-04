import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://sh4lu-z-tools.vercel.app/sitemap.xml",
    host: "https://sh4lu-z-tools.vercel.app",
  };
}
