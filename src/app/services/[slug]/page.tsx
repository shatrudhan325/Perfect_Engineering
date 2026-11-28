import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { DetailPhotos, FAQs, IndustrySites } from "@/components/shared/detail";
import { IndustryCard } from "@/components/shared/cards";
import { CheckList, PageIntro, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { absolute, breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => services.find((service) => service.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const service = find((await params).slug);
  if (!service) return {};
  return pageMetadata(service.title, service.description, `/services/${service.slug}`, service.image);
}

export default async function ServicePage({ params }: Props) {
  const service = find((await params).slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  const crumbs = [{ label: "Services", href: "/services" }, { label: service.title, href: path }];
  const sectors = industries.filter((industry) => service.industrySlugs.includes(industry.slug));

  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <StructuredData data={{
        "@context": "https://schema.org", "@type": "Service", name: service.title, serviceType: service.title,
        description: service.description, url: absolute(path), provider: { "@id": absolute("/#organization") },
      }} />
      <PageIntro title={service.title} label="Engineering services" description={service.description} crumbs={crumbs} image={service.image} />
      <section className="section"><div className="wrap detail-split">
        <SectionHeading label="Service overview" title="Work scope and capabilities" description={service.overview} />
        <div className="detail-stack">
          <article><h3>Scope of work</h3><CheckList entries={service.scope} /></article>
          <article><h3>Technical capabilities</h3><CheckList entries={service.capabilities} /></article>
        </div>
      </div></section>
      <DetailPhotos assets={service.photos} />
      <section className="section"><div className="wrap">
        <SectionHeading label="Industry applications" title="Related industries" />
        <div className="industry-grid">{sectors.map((industry) => <IndustryCard key={industry.slug} industry={industry} />)}</div>
      </div></section>
      <IndustrySites industry={service.industrySlugs[0]} />
      <FAQs items={service.faq} />
      <QuoteCTA service={service.slug} />
    </>
  );
}
