import type { MetadataRoute } from "next";
import { nav } from "@/lib/site";

const SITE = "https://hangonyipizzeria.hu";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...nav.map((n) => n.href), "/oktatas", "/hazirend"].map((p) => ({
    url: `${SITE}${p === "/" ? "" : p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
