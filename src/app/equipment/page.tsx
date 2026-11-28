import { equipment, equipmentCategories } from "@/data/media";
import { MediaCatalog } from "@/components/catalog/media-catalog";
import { PageIntro, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "Equipment", href: "/equipment" }];
export const metadata = pageMetadata("Fabrication Equipment", "Explore the welding, cutting, drilling and plate rolling equipment listed in the Perfect Engineering company profile.", "/equipment", "structural-steel-welding");

export default function EquipmentPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Fabrication equipment." label="Equipment and infrastructure" description="Welding, cutting, drilling and plate-forming equipment from the Perfect Engineering company profile." crumbs={crumbs} image="structural-steel-welding" />
      <section className="section section-soft"><div className="wrap">
        <SectionHeading label="Equipment catalog" title="Browse fabrication equipment" />
        <MediaCatalog items={equipment} categories={equipmentCategories} kind="equipment" />
      </div></section>
      <QuoteCTA />
    </>
  );
}
