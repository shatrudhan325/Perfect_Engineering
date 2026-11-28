import type { Metadata } from "next";
import { company } from "@/data/company";
import { getImage, type ImageKey } from "@/data/images";
import { breadcrumbRoot, type BreadcrumbItem } from "@/components/shared/primitives";

function configuredOrigin() {
  for (const candidate of [process.env.SITE_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`]) {
    if (!candidate) continue;
    try {
      const url = new URL(candidate);
      if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) return url.origin;
    } catch {}
  }
  return undefined;
}

export const siteOrigin = configuredOrigin();
export const indexingEnabled = Boolean(siteOrigin && process.env.SITE_INDEXABLE === "1" && process.env.VERCEL_ENV !== "preview");
export const absolute = (path: string) => siteOrigin ? new URL(path, siteOrigin).href : path;

const socialDefault: ImageKey = "industrial-storage-tank-cover";

export function pageMetadata(title: string, description: string, path: string, image: ImageKey = socialDefault): Metadata {
  const photo = getImage(image);
  return {
    title,
    description,
    alternates: siteOrigin ? { canonical: absolute(path) } : undefined,
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      type: "website",
      siteName: company.name,
      ...(siteOrigin ? {
        url: absolute(path),
        images: [{ url: absolute(photo.filename), width: photo.width, height: photo.height, alt: photo.alt }],
      } : {}),
    },
    twitter: {
      card: "summary_large_image", title, description,
      ...(siteOrigin ? { images: [absolute(photo.filename)] } : {}),
    },
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absolute("/#organization"),
  name: company.name,
  url: absolute("/"),
  logo: absolute(getImage("perfect-engineering-wordmark").filename),
  description: company.overview,
  email: company.email,
  telephone: company.phoneUri,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bhore Road, Near Bharat Petroleum Pump",
    addressLocality: company.locality,
    addressRegion: company.region,
    postalCode: company.postalCode,
    addressCountry: company.countryCode,
  },
};

export function breadcrumbSchema(crumbs: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [breadcrumbRoot, ...crumbs].map((crumb, index) => ({
      "@type": "ListItem", position: index + 1, name: crumb.label, item: absolute(crumb.href),
    })),
  };
}
