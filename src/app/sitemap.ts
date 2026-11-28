import type { MetadataRoute } from "next";
import { absolute, siteOrigin } from "@/lib/seo";
import { industries } from "@/data/industries";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  const pages = ["/", "/about", "/services", "/industries", "/projects", "/equipment", "/safety-quality", "/clients", "/gallery", "/contact", "/request-quote", "/privacy-policy", "/terms"];
  return [
    ...pages,
    ...services.map(({ slug }) => `/services/${slug}`),
    ...industries.map(({ slug }) => `/industries/${slug}`),
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ].map((path) => ({ url: absolute(path) }));
}
