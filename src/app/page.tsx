import Link from "next/link";
import { Building2, DraftingCompass, Factory, HardHat, Map, ShieldCheck, Users } from "lucide-react";
import { company, capabilities } from "@/data/company";
import { categories, equipment, gallery } from "@/data/media";
import { industries } from "@/data/industries";
import { featuredProjects, projects } from "@/data/projects";
import { services } from "@/data/services";
import { MediaCatalog } from "@/components/catalog/media-catalog";
import { Photo } from "@/components/shared/photo";
import { CheckList, Eyebrow, ProfileLink, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { ClientGrid, IndustryCard, ProjectCard, ServiceCard } from "@/components/shared/cards";
import { Workflow } from "@/components/sections/workflow";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Industrial Steel Fabrication and Structural Erection", company.heroDescription, "/");

const statistics = [
  { value: `${company.workforce}+`, label: "Workforce", icon: Users },
  { value: String(projects.length), label: "Listed project sites", icon: Building2 },
  { value: String(industries.length), label: "Industry solution categories", icon: Factory },
  { value: "India & Nepal", label: "Project presence", icon: Map },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-image">
          <Photo asset="industrial-storage-tank-cover" fill sizes="(max-width: 680px) 100vw, 74vw" loading="eager" fetchPriority="high" />
        </div>
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap hero-content">
          <Eyebrow>Industrial Fabrication &amp; Erection</Eyebrow>
          <h1 id="home-title">Engineering<br className="desktop-break" /> Excellence.<br /><em>Building Industrial<br className="desktop-break" /> Strength.</em></h1>
          <p className="hero-description">{company.heroDescription}</p>
          <div className="hero-actions">
            <Button asChild><Link href="/projects" prefetch={false}>Explore Our Projects</Link></Button>
            <Button asChild variant="light"><Link href="/request-quote" prefetch={false}>Request a Quote</Link></Button>
          </div>
          <ProfileLink className="hero-download" />
        </div>
      </section>

      <section className="stat-strip" aria-label="Perfect Engineering at a glance">
        <dl className="wrap stat-grid">
          {statistics.map(({ value, label, icon: Icon }) => (
            <div key={label} className="stat">
              <dt><Icon strokeWidth={1.7} size={26} aria-hidden />{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className="wrap editorial">
          <figure className="editorial-figure">
            <div className="editorial-image"><Photo asset="crane-assisted-steel-erection" sizes="(max-width: 800px) 88vw, 48vw" fill /></div>
            <figcaption><HardHat size={21} aria-hidden /> Structural erection on site</figcaption>
          </figure>
          <div className="editorial-copy">
            <Eyebrow>About Perfect Engineering</Eyebrow>
            <h2>Built on Precision.<br />Driven by Engineering.</h2>
            <p>{company.overview}</p>
            <CheckList entries={["Skilled workforce", "Steel fabrication", "Structural erection", "Industrial engineering", "Quality control", "Safety commitment"]} />
            <Button asChild variant="secondary"><Link href="/about">More About Us</Link></Button>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <SectionHeading label="Core services" title="Fabrication to site erection." description="Steel structures, process equipment and pipework for industrial facilities." action={<Button asChild variant="outline"><Link href="/services">View All Services</Link></Button>} />
          <div className="service-grid">{services.map((service) => <ServiceCard key={service.slug} service={service} />)}</div>
        </div>
      </section>

      <section className="section section-navy blueprint">
        <div className="wrap">
          <SectionHeading label="Industries served" title="Solutions for industrial facilities." description="Six sectors appear in our company profile, with documented work in distillery, sugar and boiler facilities." action={<Button asChild variant="light"><Link href="/industries">Explore Industries</Link></Button>} />
          <div className="industry-grid">{industries.map((industry) => <IndustryCard key={industry.slug} industry={industry} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading label="Featured projects" title="Industrial project sites." description="Explore the facilities listed in our company profile, from ethanol plants to industrial heating installations." action={<Button asChild variant="outline"><Link href="/projects">View All Projects</Link></Button>} />
          <div className="project-grid">{featuredProjects.map((project) => <ProjectCard project={project} key={project.id} />)}</div>
          <p className="caption-note">Capacities shown are for the listed facilities.</p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap capabilities-layout">
          <div>
            <SectionHeading label="Engineering capabilities" title="Structural, storage and process work." description="From individual fabricated components to industrial equipment installation, our work spans mild steel and stainless steel applications." />
            <div className="capability-photos">
              <Photo asset="process-piping-assembly" sizes="(max-width: 800px) 55vw, 350px" />
              <Photo asset="stainless-fermentation-tanks" sizes="(max-width: 800px) 40vw, 230px" />
            </div>
          </div>
          <dl className="capability-list">{capabilities.map(([label, detail]) => <div key={label}><dt><DraftingCompass size={22} strokeWidth={1.6} aria-hidden />{label}</dt><dd>{detail}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading label="Project execution" title="From requirements to handover." description="Proposed workflow pending company approval." />
          <Workflow />
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <SectionHeading label="Equipment and infrastructure" title="Tools for industrial fabrication." description="Explore welding, cutting, drilling and plate-forming equipment from the company profile." action={<Button asChild variant="outline"><Link href="/equipment">Explore Our Equipment</Link></Button>} />
          <div className="equipment-teasers">
            {[equipment[0], equipment[2], equipment[4], equipment[7]].map((item) => (
              <figure key={item.image}>
                <Photo asset={item.image} sizes="(max-width: 650px) 40vw, 220px" />
                <figcaption><strong>{item.title}</strong><p>{item.description}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-navy safety-band blueprint">
        <div className="wrap editorial">
          <div className="editorial-copy">
            <Eyebrow>Safety &amp; quality</Eyebrow>
            <h2>Safety First.<br />Quality at Every Stage.</h2>
            <p>Worker well-being and responsible working practices guide our approach to durable fabrication and safe on-site erection.</p>
            <CheckList entries={["Worker health and workplace safety", "Fabrication quality and durability", "Safe structural erection", "Project specifications"]} />
            <Button asChild variant="light"><Link href="/safety-quality"><ShieldCheck size={18} aria-hidden /> Safety &amp; Quality</Link></Button>
          </div>
          <figure className="editorial-figure"><div className="editorial-image"><Photo asset="structural-steel-welding" sizes="(max-width: 800px) 90vw, 48vw" fill /></div></figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading label="Valued clients" title="Clients from our company profile." action={<Button asChild variant="outline"><Link href="/clients">View Clients</Link></Button>} />
          <ClientGrid />
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <SectionHeading label="Industrial gallery" title="In the fabrication yard and on site." action={<Button asChild variant="outline"><Link href="/gallery">Explore the Gallery</Link></Button>} />
          <MediaCatalog items={gallery} categories={categories} kind="bento" />
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}
