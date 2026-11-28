import type { MetadataRoute } from "next";
import { URL_SITIO } from "~/sitio/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/dev/" },
    sitemap: new URL("/sitemap.xml", URL_SITIO).toString(),
  };
}
