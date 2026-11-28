import { industries } from "@/data/industries";
import { IndustryCard } from "@/components/shared/cards";
import { PageIntro, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "Industries", href: "/industries" }];
export const metadata = pageMetadata("Industries Served", "Explore documented work in distillery, ethanol, sugar and boiler facilities, plus other solution categories listed by Perfect Engineering.", "/industries", "process-vessels-and-piping");

export default function IndustriesPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Engineering across industries." label="Industries served" description="Explore work in distillery, sugar and boiler facilities and the other industry categories listed in our profile." crumbs={crumbs} image="process-vessels-and-piping" />
      {[{ status: "documented", label: "Documented industrial work", title: "Work shown in the company profile" }, { status: "listed", label: "Other solution categories", title: "Additional industries listed in the profile" }].map(({ status, label, title }) => (
        <section key={status} className={`section ${status === "listed" ? "section-soft" : ""}`}><div className="wrap">
          <SectionHeading label={label} title={title} />
          <div className="industry-grid">{industries.filter((industry) => industry.status === status).map((industry) => <IndustryCard key={industry.slug} industry={industry} />)}</div>
        </div></section>
      ))}
      <QuoteCTA />
    </>
  );
}
