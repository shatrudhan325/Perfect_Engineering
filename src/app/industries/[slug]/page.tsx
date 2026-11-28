import { notFound } from "next/navigation";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/shared/cards";
import { IndustrySites } from "@/components/shared/detail";
import { CheckList, PageIntro, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => industries.find((industry) => industry.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() { return industries.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props) {
  const industry = find((await params).slug);
  if (!industry) return {};
  return pageMetadata(industry.title, industry.description, `/industries/${industry.slug}`, industry.image);
}

export default async function IndustryPage({ params }: Props) {
  const industry = find((await params).slug);
  if (!industry) notFound();
  const crumbs = [{ label: "Industries", href: "/industries" }, { label: industry.title, href: `/industries/${industry.slug}` }];
  const relevant = services.filter((service) => service.industrySlugs.includes(industry.slug));

  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title={industry.title} label={industry.status === "documented" ? "Documented industrial work" : "Profile-listed category"}
        description={industry.description} crumbs={crumbs} image={industry.image} />
      <section className="section"><div className="wrap detail-split">
        <SectionHeading label="Industry overview" title={industry.scope ? "Work in this sector" : "Discuss your requirements"} description={industry.overview} />
        {industry.scope && <article className="detail-box"><h3>Documented areas of work</h3><CheckList entries={industry.scope} /></article>}
      </div></section>
      {relevant.length > 0 && <section className="section section-soft"><div className="wrap">
        <SectionHeading label="Engineering services" title="Services for this industry" />
        <div className="service-grid">{relevant.map((service) => <ServiceCard service={service} key={service.slug} />)}</div>
      </div></section>}
      <IndustrySites industry={industry.slug} />
      <QuoteCTA industry={industry.slug} />
    </>
  );
}
