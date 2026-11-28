import { company } from "@/data/company";
import { PageIntro } from "./primitives";
import { StructuredData } from "./structured-data";
import { breadcrumbSchema } from "@/lib/seo";

export function LegalPage({ title, path, sections }: { title: string; path: string; sections: readonly (readonly [string, string])[] }) {
  const crumbs = [{ label: title, href: path }];
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title={title} crumbs={crumbs} />
      <section className="section">
        <div className="wrap legal-copy">
          {sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
          <section><h2>Contact</h2><p>Contact Perfect Engineering at <a href={`mailto:${company.email}`}>{company.email}</a> with any questions.</p></section>
        </div>
      </section>
    </>
  );
}
