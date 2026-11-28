import { siteOrigin } from "@/lib/seo";

export function StructuredData({ data }: { data: object }) {
  if (!siteOrigin) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
