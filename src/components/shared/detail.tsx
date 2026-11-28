import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { featuredProjects, projects, type Project } from "@/data/projects";
import type { ImageKey } from "@/data/images";
import { Photo } from "./photo";
import { ProjectCard } from "./cards";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./primitives";

export function RelatedSites({ sites, description }: { sites: Project[]; description?: string }) {
  if (!sites.length) return null;
  return (
    <section className="section section-soft">
      <div className="wrap">
        <SectionHeading label="Project portfolio" title="Related project sites" description={description}
          action={<Button asChild variant="outline"><Link href="/projects">All Projects</Link></Button>} />
        <div className="project-grid">{sites.map((site) => <ProjectCard project={site} key={site.id} />)}</div>
      </div>
    </section>
  );
}

export function IndustrySites({ industry, exclude }: { industry: string; exclude?: string }) {
  const preferred = [...featuredProjects, ...projects.filter((project) => !project.featured)];
  const sites = preferred.filter((project) => project.industry === industry && project.slug !== exclude).slice(0, 3);
  return <RelatedSites sites={sites} description="Facilities in this industry listed in the Perfect Engineering company profile." />;
}

export function DetailPhotos({ assets, title = "Related photographs" }: { assets: ImageKey[]; title?: string }) {
  if (!assets.length) return null;
  return (
    <section className="section section-soft">
      <div className="wrap">
        <SectionHeading label="Industrial photographs" title={title} />
        <div className="detail-photos">{assets.map((asset) => <Photo key={asset} asset={asset} sizes="(max-width: 650px) 92vw, 400px" />)}</div>
      </div>
    </section>
  );
}

export function FAQs({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <section className="section">
      <div className="wrap detail-split">
        <SectionHeading label="Frequently asked questions" title="Planning your enquiry" />
        <div className="accordion">
          {items.map(({ question, answer }) => <details key={question}><summary>{question}<ChevronDown size={19} aria-hidden /></summary><p>{answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}
