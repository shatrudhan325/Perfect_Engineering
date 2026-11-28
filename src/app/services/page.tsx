import { services } from "@/data/services";
import { ServiceCard } from "@/components/shared/cards";
import { PageIntro, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "Services", href: "/services" }];
export const metadata = pageMetadata("Fabrication and Erection Services", "Explore steel fabrication, structural erection, tank fabrication, industrial piping and equipment erection services from Perfect Engineering.", "/services", "structural-steel-members");

export default function ServicesPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Fabrication and erection services." label="Core services" description="Industrial steel structures, tanks, pipework and equipment installation." crumbs={crumbs} image="structural-steel-members" />
      <section className="section section-soft"><div className="wrap">
        <SectionHeading label="What we do" title="Explore our services" />
        <div className="service-grid">{services.map((service) => <ServiceCard service={service} key={service.slug} />)}</div>
      </div></section>
      <QuoteCTA />
    </>
  );
}
