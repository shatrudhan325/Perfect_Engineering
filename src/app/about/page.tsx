import Link from "next/link";
import { company, qualities } from "@/data/company";
import { Photo } from "@/components/shared/photo";
import { DetailPhotos } from "@/components/shared/detail";
import { Eyebrow, PageIntro, ProfileLink, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { Button } from "@/components/ui/button";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "About", href: "/about" }];
export const metadata = pageMetadata("About Us", "Learn about Perfect Engineering’s workforce, fabrication capabilities, structural erection, mission and approach to worker safety.", "/about", "industrial-building-frame");

export default function AboutPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Built on Precision. Driven by Engineering." label="About Perfect Engineering" description={company.category} crumbs={crumbs} image="industrial-building-frame" />
      <section className="section">
        <div className="wrap editorial">
          <figure className="editorial-figure"><div className="editorial-image"><Photo asset="refinery-at-dusk" sizes="(max-width: 800px) 90vw, 48vw" fill /></div></figure>
          <div className="editorial-copy">
            <Eyebrow>Company overview</Eyebrow><h2>From steel components to site assembly.</h2>
            <p>{company.overview}</p>
            <p>Our work covers fabrication, equipment installation and structural assembly, with attention to safe working practices and the specifications of each project.</p>
            <ProfileLink className="button button-secondary" />
          </div>
        </div>
      </section>
      <section className="section section-navy blueprint">
        <div className="wrap half-grid mission-grid">
          <div><Eyebrow>Our mission</Eyebrow><h2>{company.mission}</h2><p>Our mission reflects the relationship between customers and the people who carry out the work.</p></div>
          <div><Eyebrow>Proposed vision</Eyebrow><h2>{company.proposedVision}</h2><p>Pending company approval.</p></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading label="Company values" title="The people and practices behind the work." />
          <div className="info-grid">{qualities.map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
        </div>
      </section>
      <DetailPhotos assets={["braced-steel-tower", "steel-tank-with-guardrail", "process-piping-assembly"]} title="Fabrication and erection photographs" />
      <section className="section compact-section"><div className="wrap"><Button asChild variant="outline"><Link href="/contact">Contact Our Team</Link></Button></div></section>
      <QuoteCTA />
    </>
  );
}
