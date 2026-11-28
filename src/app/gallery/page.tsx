import { categories, gallery } from "@/data/media";
import { MediaCatalog } from "@/components/catalog/media-catalog";
import { PageIntro, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "Gallery", href: "/gallery" }];
export const metadata = pageMetadata("Industrial Photo Gallery", "Browse original Perfect Engineering company-profile photographs of steel fabrication, industrial piping, tank fabrication and structural erection.", "/gallery", "steel-tank-with-guardrail");

export default function GalleryPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Industrial photo gallery." label="Fabrication and erection" description="Explore photographs of steelwork, tanks, piping and industrial equipment from the Perfect Engineering company profile." crumbs={crumbs} image="steel-tank-with-guardrail" />
      <section className="section section-soft"><div className="wrap">
        <SectionHeading label="Project photography" title="Browse by work category" />
        <MediaCatalog items={gallery} categories={categories} kind="gallery" />
      </div></section>
      <QuoteCTA />
    </>
  );
}
