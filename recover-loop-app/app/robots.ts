import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";

// Keep search engines on the public pages. Internal and demo screens stay out of results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/$", "/join"],
      disallow: ["/admin", "/screens", "/therapist", "/client", "/checkin", "/share", "/invite", "/consent", "/sign-in", "/features", "/employer", "/work", "/start", "/developers"],
    },
    host: brand.siteUrl,
  };
}
