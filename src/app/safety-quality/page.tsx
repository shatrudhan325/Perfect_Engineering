import { company, safetyTopics } from "@/data/company";
import { Eyebrow, PageIntro, ProfileLink, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "Safety & Quality", href: "/safety-quality" }];
export const metadata = pageMetadata("Safety and Quality", "Read how Perfect Engineering approaches worker health and safety, fabrication quality, structural erection and project requirements.", "/safety-quality", "crane-assisted-steel-erection");

export default function SafetyPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Safety First. Quality at Every Stage." label="Safety and quality" description="Worker well-being, durable fabrication and responsible on-site erection." crumbs={crumbs} image="crane-assisted-steel-erection" />
      <section className="section"><div className="wrap detail-split">
        <div><Eyebrow>Company profile</Eyebrow><h2>Workplace safety philosophy.</h2></div>
        <div className="detail-box"><p>{company.safetyStatement}</p><ProfileLink className="button button-outline" /></div>
      </div></section>
      <section className="section section-soft"><div className="wrap">
        <SectionHeading label="Industrial execution" title="Safety and quality considerations" />
        <div className="info-grid">{safetyTopics.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div></section>
      <QuoteCTA />
    </>
  );
}
