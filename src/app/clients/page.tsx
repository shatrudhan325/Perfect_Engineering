import { ClientGrid } from "@/components/shared/cards";
import { PageIntro, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "Clients", href: "/clients" }];
export const metadata = pageMetadata("Valued Clients", "View industrial clients identified in the Perfect Engineering company profile.", "/clients");

export default function ClientsPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Valued clients." label="Perfect Engineering" description="Client names and marks from our company profile." crumbs={crumbs} />
      <section className="section"><div className="wrap">
        <SectionHeading label="Company profile" title="Clients listed in our profile" />
        <ClientGrid />
      </div></section>
      <QuoteCTA />
    </>
  );
}
